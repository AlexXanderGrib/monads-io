import { describe, expect, expectTypeOf, test, vi } from "vitest";
import * as E from "../either.exports";
import * as M from "../maybe.exports";

describe("Either.gen", () => {
  test("infers the union of unrelated errors and the plain return type", () => {
    const read = (): E.Either<"missing", string> => E.right("41");
    const parse = (s: string): E.Either<SyntaxError, number> =>
      E.right(Number(s));
    const result = E.gen(function* () {
      const text = yield* read();
      const n = yield* parse(text);
      return n + 1;
    });

    expectTypeOf(result).toEqualTypeOf<
      E.Either<"missing" | SyntaxError, number>
    >();
    expect(result.getRight()).toBe(42);
  });

  test("closes on the first Left and preserves its identity", () => {
    const error = E.left("denied" as const);
    const close = vi.fn();
    const result = E.gen(function* () {
      try {
        yield* E.right(0);
        yield* error;
        throw new Error("unreachable");
      } finally {
        close();
      }
    });

    expect(result).toBe(error);
    expect(close).toHaveBeenCalledOnce();
  });

  test("mixes sync and awaited steps and returns a Promise", async () => {
    const load = async (id: number): Promise<E.Either<"db", string>> =>
      E.right(String(id));
    const result = E.gen(async function* () {
      const id = yield* E.right<"invalid", number>(42);
      if (id === 0) return yield* E.left("zero" as const);
      const name = yield* await load(id);
      return name.toUpperCase();
    });

    expectTypeOf(result).toEqualTypeOf<
      Promise<E.Either<"invalid" | "zero" | "db", string>>
    >();
    const resolved = await result;
    expect(resolved.getRight()).toBe("42");
  });

  test("awaits cleanup on early return, even with another Left in finally", async () => {
    const events: string[] = [];
    const error = E.left("first");
    const result = await E.gen(async function* () {
      try {
        try {
          return yield* await Promise.resolve(error);
        } finally {
          events.push("inner");
          yield* E.left("second");
        }
      } finally {
        await Promise.resolve();
        events.push("outer");
      }
    });

    expect(result).toBe(error);
    expect(events).toEqual(["inner", "outer"]);
  });

  test("keeps a promise returned by a synchronous generator inside Right", () => {
    const promise = Promise.resolve(42);
    const result = E.gen(function* () {
      yield* E.right.void();
      return promise;
    });
    expectTypeOf(result).toEqualTypeOf<E.Either<never, Promise<number>>>();
    expect(result.getRight()).toBe(promise);
  });
});

describe("Maybe.gen", () => {
  test("preserves falsy values and wraps the return value once", () => {
    const result = M.gen(function* () {
      const n = yield* M.just(0);
      const s = yield* M.just("");
      const flag = yield* M.just(false);
      return [n, s, flag] as const;
    });

    expectTypeOf(result).toEqualTypeOf<
      M.Maybe<readonly [number, string, boolean]>
    >();
    expect(result.getValue()).toEqual([0, "", false]);
    expect(
      M.gen(function* () {
        const missing = undefined;
        return yield* M.just(missing);
      }).isJust()
    ).toBe(true);
  });

  test("stops at None and runs finally", () => {
    const close = vi.fn();
    const result = M.gen(function* () {
      try {
        yield* M.none();
        throw new Error("unreachable");
      } finally {
        close();
      }
    });
    expect(result).toBe(M.none());
    expect(close).toHaveBeenCalledOnce();
  });

  test("supports nested composition and asynchronous lookups", async () => {
    const result = M.gen(async function* () {
      const key = yield* M.gen(function* () {
        return (yield* M.just(" pen ")).trim();
      });
      const price = yield* await Promise.resolve(M.just(10));
      return key + price.toFixed(2);
    });
    expectTypeOf(result).toEqualTypeOf<Promise<M.Maybe<string>>>();
    const resolved = await result;
    expect(resolved.getValue()).toBe("pen10.00");
  });

  test("stops on an awaited None", async () => {
    const result = await M.gen(async function* () {
      yield* await Promise.resolve(M.none());
      throw new Error("unreachable");
    });
    expect(result).toBe(M.none());
  });
});

describe("gen protocol", () => {
  test("propagates thrown errors, rejections and cleanup errors", async () => {
    const error = new Error("failed");
    expect(() =>
      E.gen(function* () {
        yield* E.right(1);
        throw error;
      })
    ).toThrow(error);
    await expect(
      M.gen(async function* () {
        yield* await Promise.reject<M.Maybe<number>>(error);
      })
    ).rejects.toBe(error);
    await expect(
      E.gen(async function* () {
        try {
          yield* E.left("failed");
        } finally {
          await Promise.reject(error);
        }
      })
    ).rejects.toBe(error);
  });

  test("rejects invalid yielded values and mixed failure types", () => {
    expect(() =>
      // @ts-expect-error Either.gen cannot short-circuit with None.
      E.gen(function* () {
        yield* M.none();
      })
    ).toThrow(TypeError);
    expect(() =>
      // @ts-expect-error Maybe.gen cannot short-circuit with Left.
      M.gen(function* () {
        yield* E.left("error");
      })
    ).toThrow(TypeError);
    expect(() =>
      // @ts-expect-error Delegate with yield* instead of yielding a raw value.
      E.gen(function* () {
        yield 42;
      })
    ).toThrow(TypeError);
  });
});

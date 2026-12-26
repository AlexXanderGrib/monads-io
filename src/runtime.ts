import type {
  AnyParameters,
  Container,
  MaybePromiseLike,
  Mapper
} from "./types";

/** Return undefined. */
export function noop(): undefined {
  return undefined;
}

/** Return the input unchanged. */
export function identity<T>(value: T): T {
  return value;
}

/** Throw the supplied value. */
export function throwValue(value: unknown): never {
  throw value;
}

/** Bind the trailing arguments of a mapper, leaving its first argument open. */
export function bind<A, B, P extends AnyParameters>(
  map: (value: A, ...parameters: P) => B,
  parameters: P
): (input: A) => B {
  return (value) => map(value, ...parameters);
}

/** Apply the first function and pass its result to the second. */
export function combine<A, B, C>(
  map1: (value: A) => B,
  map2: (value: B) => C
): (value: A) => C {
  return (value) => map2(map1(value));
}

/** @internal */
export function isWrappedFunction<A, B, P extends AnyParameters>(
  value: MaybePromiseLike<A> | Mapper<A, MaybePromiseLike<B>, P>
): value is Mapper<A, B, P> {
  return typeof value === "function";
}

/** Extract the value using the container’s own `unwrap` method. */
export function unwrap<T>(container: Container<T>): T {
  return container.unwrap();
}

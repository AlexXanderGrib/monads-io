import { InvalidStateError } from "./errors";
import { bind, combine, identity, isWrappedFunction } from "./runtime";
import type {
  AnyParameters,
  AsyncMonad,
  AsyncTap,
  Container,
  Mapper,
  MaybePromiseLike,
  Pipe,
  Zip
} from "./types";

const name = "Identity";

/** A container that always holds one value. Every transformation runs on that value. */
class Identity<T>
  implements AsyncMonad<T>, Container<T>, AsyncTap<T>, Pipe, Zip<T>
{
  static from<T = never>(value: T): Identity<T> {
    return new Identity(value);
  }

  get [Symbol.toStringTag](): typeof name {
    return name;
  }

  get name(): typeof name {
    return name;
  }

  private constructor(public readonly value: T) {}

  //#region Functor

  /** Apply a function to the value and wrap the result in Identity. */
  map<A, P extends AnyParameters>(
    map: Mapper<T, A, P>,
    ...parameters: P
  ): Identity<A> {
    return this.fold(combine(bind(map, parameters), from));
  }

  async asyncMap<B, P extends AnyParameters>(
    map: Mapper<T, MaybePromiseLike<B>, P>,
    ...parameters: P
  ): Promise<Identity<B>> {
    return await this.map(map, ...parameters).await();
  }

  //#endregion

  //#region Applicative

  pure(value: T): Identity<T> {
    return new Identity(value);
  }

  apply<A, B, P extends AnyParameters>(
    this: Identity<Mapper<A, B, P>>,
    argument: Identity<A>,
    ...parameters: P
  ): Identity<B>;
  apply<A, B, P extends AnyParameters>(
    this: Identity<A>,
    map: Identity<Mapper<A, B, P>>,
    ...parameters: P
  ): Identity<B>;
  apply<A, B, P extends AnyParameters>(
    this: Identity<A | Mapper<A, B, P>>,
    argument: Identity<A | Mapper<A, B, P>>,
    ...parameters: P
  ): Identity<B> {
    return this.zip(argument).map(([current, argument]): B => {
      if (isWrappedFunction<A, B, P>(current)) {
        return current(argument as A, ...parameters);
      }

      if (isWrappedFunction<A, B, P>(argument)) {
        return argument(current as A, ...parameters);
      }

      throw new InvalidStateError(
        InvalidStateError.Messages.APPLY_SHOULD_BE_FUNCTION
      );
    });
  }

  asyncApply<A, B, P extends AnyParameters>(
    this: Identity<Mapper<A, MaybePromiseLike<B>, P>>,
    argument: Identity<A>,
    ...parameters: P
  ): Promise<Identity<B>>;
  asyncApply<A, B, P extends AnyParameters>(
    this: Identity<A>,
    map: Identity<Mapper<A, MaybePromiseLike<B>, P>>,
    ...parameters: P
  ): Promise<Identity<B>>;
  async asyncApply<A, B, P extends AnyParameters>(
    this: Identity<A | Mapper<A, MaybePromiseLike<B>, P>>,
    argument: Identity<A | Mapper<A, MaybePromiseLike<B>, P>>,
    ...parameters: P
  ): Promise<Identity<B>> {
    return await this.zip(argument)
      .map(([current, argument]): B => {
        if (isWrappedFunction<A, B, P>(current)) {
          return current(argument as A, ...parameters);
        }

        if (isWrappedFunction<A, B, P>(argument)) {
          return argument(current as A, ...parameters);
        }

        throw new InvalidStateError(
          InvalidStateError.Messages.APPLY_SHOULD_BE_FUNCTION
        );
      })
      .await();
  }

  //#endregion

  //#region Monad
  /** Return the Identity produced by the callback. */
  chain<B, P extends AnyParameters>(
    map: Mapper<T, Identity<B>, P>,
    ...parameters: P
  ): Identity<B> {
    return this.fold(bind(map, parameters));
  }

  async asyncChain<B, P extends AnyParameters>(
    map: Mapper<T, MaybePromiseLike<Identity<B>>, P>,
    ...parameters: P
  ): Promise<Identity<B>> {
    const result = await this.asyncMap<Identity<B>, P>(map, ...parameters);
    result.join();

    return result.join();
  }

  async await<X>(this: Identity<MaybePromiseLike<X>>): Promise<Identity<X>> {
    return await this.fold<MaybePromiseLike<Identity<X>>>(async (value) =>
      from(await value)
    );
  }

  join<A>(this: Identity<Identity<A>>): Identity<A> {
    return this.chain(identity);
  }

  //#endregion

  //#region Alternative
  //#endregion

  //#region Tap

  tap<P extends AnyParameters>(
    callback: Mapper<T, void, P>,
    ...parameters: P
  ): Identity<T> {
    this.map(callback, ...parameters);
    return this;
  }

  async asyncTap<P extends AnyParameters>(
    callback: Mapper<T, MaybePromiseLike<void>, P>,
    ...parameters: P
  ): Promise<Identity<T>> {
    await this.asyncMap(callback, ...parameters);
    return this;
  }

  //#endregion

  // Pipe
  pipe<A, P extends AnyParameters>(
    pipe: Mapper<Identity<T>, A, P>,
    ...parameters: P
  ): A {
    return bind(pipe, parameters)(this);
  }

  //#region Container
  /** Return the stored value if truthy, otherwise call the fallback. */
  unwrapOrElse<X>(fallback: () => X): X | T {
    return this.fold((value) => value || fallback());
  }

  /** Return the stored value if truthy, otherwise return the fallback. */
  unwrapOr<X>(value: X): X | T {
    return this.unwrapOrElse(() => value);
  }

  /** Return the stored value, including falsy values. */
  unwrap(): T {
    return this.value;
  }
  //#endregion

  // Zip
  zip<A>(other: Identity<A>): Identity<[T, A]> {
    return this.chain((value) => other.map((right) => [value, right]));
  }

  // Identity Specific

  fold<A>(mapper: Mapper<T, A>): A {
    return mapper(this.value);
  }

  getValue(): T {
    return this.value;
  }
}

Object.freeze(Identity);
Object.freeze(Identity.prototype);

export { type Identity };

/** Wrap one value in Identity. */
export const from = Identity.from;

export const isIdentity = <T>(
  value: unknown | Identity<T>
): value is Identity<T> => value instanceof Identity;

/** Create an asynchronous function that chains an Identity-returning computation. */
export function chain<A = never, B = never, P extends AnyParameters = []>(
  map: (value: A, ...parameters: P) => MaybePromiseLike<Identity<B>>,
  ...parameters: P
): (input: Identity<A>) => Promise<Identity<B>> {
  return (input) => input.asyncChain(bind(map, parameters));
}

/** Collect the values of several Identity instances in order. */
export function merge<V1>(values: [Identity<V1>]): Identity<[V1]>;
export function merge<V1, V2>(
  values: [Identity<V1>, Identity<V2>]
): Identity<[V1, V2]>;
export function merge<V1, V2, V3>(
  values: [Identity<V1>, Identity<V2>, Identity<V3>]
): Identity<[V1, V2, V3]>;
export function merge<V1, V2, V3, V4>(
  values: [Identity<V1>, Identity<V2>, Identity<V3>, Identity<V4>]
): Identity<[V1, V2, V3, V4]>;
export function merge<V1, V2, V3, V4, V5>(
  values: [Identity<V1>, Identity<V2>, Identity<V3>, Identity<V4>, Identity<V5>]
): Identity<[V1, V2, V3, V4, V5]>;
export function merge<V1, V2, V3, V4, V5, V6>(
  values: [
    Identity<V1>,
    Identity<V2>,
    Identity<V3>,
    Identity<V4>,
    Identity<V5>,
    Identity<V6>
  ]
): Identity<[V1, V2, V3, V4, V5, V6]>;
export function merge<T>(values: Identity<T>[]): Identity<T[]>;
export function merge(values: Identity<unknown>[]): Identity<unknown[]> {
  return from(values.map((value) => value.unwrap()));
}

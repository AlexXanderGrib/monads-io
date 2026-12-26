/**
 * Type-only imports for generic functions that work with multiple containers.
 * @module monads-io/types
 */

/* eslint-disable @typescript-eslint/consistent-type-definitions */
export type MaybePromise<T> = T | Promise<T>;
export type MaybePromiseLike<T> = T | PromiseLike<T>;
export type Nullable<T> = T | null | undefined;
export type Pair<A, B> = [first: A, second: B];
export type AnyParameters = readonly unknown[];

/**
 * Parameterized mapper
 * `(A, ...P) => B`
 */
export type Mapper<A, B, P extends AnyParameters = []> = (
  value: A,
  ...parameters: P
) => B;

/** Provide another container or a default value when the current one has no result. */
export interface Alternative<T> {
  or(alternative: Alternative<T>): Alternative<T>;
  default(value: T): Alternative<T>;
}

/** Map a function over a value while preserving its context. */
export interface Functor<A> {
  // Functor<A>.map = (A => B) => Functor<B>

  map<B, P extends AnyParameters>(
    map: Mapper<A, B, P>,
    ...parameters: P
  ): Functor<B>;
}

export interface AsyncFunctor<A> extends Functor<A> {
  asyncMap<B, P extends AnyParameters>(
    map: Mapper<A, B, P>,
    ...parameters: P
  ): Promise<Functor<B>>;
}

/** Wrap a value with `pure` or apply a wrapped function with `apply`. */
export interface Applicative<A> extends Functor<A> {
  pure(value: A): Applicative<A>;

  // Applicative<A>.apply = (A => B) => Applicative<B>
  // Applicative<A => B>.apply = (A) => Applicative<B>

  apply<A, B, P extends AnyParameters>(
    this: Applicative<Mapper<A, B, P>>,
    argument: Applicative<A>,
    ...parameters: P
  ): Applicative<B>;
  apply<A, B, P extends AnyParameters>(
    this: Applicative<A>,
    argument: Applicative<Mapper<A, B, P>>,
    ...parameters: P
  ): Applicative<B>;
}

export interface AsyncApplicative<A> extends Applicative<A> {
  asyncApply<A, B, P extends AnyParameters>(
    this: Applicative<Mapper<A, MaybePromiseLike<B>, P>>,
    argument: Applicative<MaybePromiseLike<A>>,
    ...parameters: P
  ): Promise<Applicative<B>>;
  asyncApply<A, B, P extends AnyParameters>(
    this: Applicative<MaybePromiseLike<A>>,
    argument: Applicative<Mapper<A, MaybePromiseLike<B>, P>>,
    ...parameters: P
  ): Promise<Applicative<B>>;
}

/** Sequence computations with `chain` and flatten one nested layer with `join`. */
export interface Monad<A> extends Applicative<A> {
  // Monad<A>.chain = (A => Monad<B>) => Monad<B>
  // Monad<Monad<A>>.join = () => Monad<A>

  chain<B, P extends AnyParameters>(
    map: Mapper<A, Monad<B>, P>,
    ...parameters: P
  ): Monad<B>;

  join<A>(this: Monad<Monad<A>>): Monad<A>;
}

export interface AsyncMonad<A> extends Monad<A>, AsyncApplicative<A> {
  asyncChain<B, P extends AnyParameters>(
    map: Mapper<A, MaybePromiseLike<AsyncMonad<B>>, P>,
    ...parameters: P
  ): Promise<AsyncMonad<B>>;

  await<A>(this: AsyncMonad<MaybePromiseLike<A>>): Promise<AsyncMonad<A>>;
}

/** Extract a value directly or supply a fallback. */
export interface Container<A> {
  unwrap(): A;
  unwrapOr<T>(value: T): T | A;
}

export interface Pipe {
  pipe<T, P extends AnyParameters>(
    callback: Mapper<Pipe, T, P>,
    ...parameters: P
  ): T;
}

/** Pair values from two containers. */
export interface Zip<T> {
  zip<A>(other: Zip<A>): Zip<Pair<T, A>>;
}

/** Observe a value without replacing the container. */
export interface Tap<T> {
  tap<P extends AnyParameters>(
    callback: Mapper<T, void, P>,
    ...parameters: P
  ): Tap<T>;
}

export interface AsyncTap<T> extends Tap<T> {
  asyncTap<P extends AnyParameters>(
    callback: Mapper<T, MaybePromiseLike<void>, P>,
    ...parameters: P
  ): Promise<Tap<T>>;
}

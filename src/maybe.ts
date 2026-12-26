import { runGen } from "./gen";
import {
  DeserializationError,
  InvalidStateError,
  UnwrapCustomError
} from "./errors";
import { bind, combine, identity, isWrappedFunction, noop } from "./runtime";
import type {
  MaybePromiseLike,
  Nullable,
  AnyParameters,
  Mapper,
  Pair,
  Alternative,
  Monad,
  Container,
  Pipe,
  AsyncTap,
  Zip
} from "./types";

/** Discriminant for a Maybe and its serialized form. */
export enum MaybeState {
  None = "None",
  Just = "Just"
}

const name = "Maybe";

/** Represent an absent value. */
export function none<T = never>(): Maybe<T> {
  return None.create();
}

/** Wrap a present value, including null or undefined. Also exported as `from`. */
export function just<T = never>(value: T): Maybe<T> {
  return Just.create(value);
}

export { just as from };

function cast<T>(constructor: MaybeConstructor<T>): Maybe<T> {
  if (isMaybe<T>(constructor)) {
    return constructor;
  }

  /* istanbul ignore next */
  throw new InvalidStateError();
}

/** Methods shared by both variants of a Maybe. */
class MaybeConstructor<Value>
  implements
    Monad<Value>,
    Alternative<Value>,
    Container<Value>,
    Pipe,
    AsyncTap<Value>,
    Zip<Value>
{
  /** Delegate with `yield* maybe` inside {@link gen}. Only a None suspends the caller. */
  *[Symbol.iterator](): Generator<None<never>, Value, unknown> {
    const result = cast(this);
    if (result.isJust()) return result.value;
    return (yield None.instance) as Value;
  }

  //#region Functor

  /** Apply a function to Just and wrap the result in Just. None skips the function. */
  map<V, P extends AnyParameters>(
    map: Mapper<Value, V, P>,
    ...parameters: P
  ): Maybe<V> {
    return this.chain(combine(bind(map, parameters), just));
  }

  /** Alias for `map`. */
  mapJust<V, P extends AnyParameters>(
    map: Mapper<Value, V, P>,
    ...parameters: P
  ): Maybe<V> {
    return this.chain(combine(bind(map, parameters), just));
  }

  /** Transform a Just value and convert a null or undefined result to None. */
  mapNullable<V, P extends AnyParameters>(
    map: Mapper<Value, V | null | undefined, P>,
    ...parameters: P
  ): Maybe<V> {
    return this.chain(combine(bind(map, parameters), fromNullable));
  }

  async asyncMap<T, P extends AnyParameters>(
    map: Mapper<Value, MaybePromiseLike<T>, P>,
    ...parameters: P
  ): Promise<Maybe<T>> {
    return await this.map(map, ...parameters).await();
  }
  //#endregion

  //#region Applicative

  pure(value: Value): Maybe<Value> {
    return just(value);
  }

  apply<A, B, P extends AnyParameters>(
    this: Maybe<Mapper<A, B, P>>,
    argument: Maybe<A>,
    ...parameters: P
  ): Maybe<B>;
  apply<A, B, P extends AnyParameters>(
    this: Maybe<A>,
    argument: Maybe<Mapper<A, B, P>>,
    ...parameters: P
  ): Maybe<B>;
  apply<A, B, P extends AnyParameters>(
    this: Maybe<A | Mapper<A, B, P>>,
    argument: Maybe<A | Mapper<A, B, P>>,
    ...parameters: P
  ): Maybe<B> {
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
    this: Maybe<Mapper<A, MaybePromiseLike<B>, P>>,
    argument: Maybe<A>,
    ...parameters: P
  ): Promise<Maybe<B>>;
  asyncApply<A, B, P extends AnyParameters>(
    this: Maybe<A>,
    map: Maybe<Mapper<A, MaybePromiseLike<B>, P>>,
    ...parameters: P
  ): Promise<Maybe<B>>;
  async asyncApply<A, B, P extends AnyParameters>(
    this: Maybe<A | Mapper<A, MaybePromiseLike<B>, P>>,
    argument: Maybe<A | Mapper<A, MaybePromiseLike<B>, P>>,
    ...parameters: P
  ): Promise<Maybe<B>> {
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

  /** Apply a Maybe-returning function to Just. None skips the function. */
  chain<V, P extends AnyParameters>(
    map: Mapper<Value, Maybe<V>, P>,
    ...parameters: P
  ): Maybe<V> {
    return this.fold<Maybe<V>>(none, bind(map, parameters));
  }

  /** Await a Maybe-returning computation for a Just value. */
  async asyncChain<T, P extends AnyParameters>(
    map: Mapper<Value, MaybePromiseLike<Maybe<T>>, P>,
    ...parameters: P
  ): Promise<Maybe<T>> {
    const result = await this.map(map, ...parameters).await();
    return result.join();
  }

  async await<T>(this: Maybe<MaybePromiseLike<T>>): Promise<Maybe<T>> {
    return await this.fold<MaybePromiseLike<Maybe<T>>>(none, async (value) =>
      just(await value)
    );
  }

  /** Flatten one layer of a nested Maybe. */
  join<V>(this: Maybe<Maybe<V>>): Maybe<V> {
    return this.chain(identity);
  }
  //#endregion

  //#region Alternative
  default(value: Value): Maybe<Value> {
    return this.or(just(value));
  }

  or(alternative: Maybe<Value>): Maybe<Value> {
    return this.orLazy(() => alternative);
  }

  orLazy(factory: () => Maybe<Value>): Maybe<Value> {
    return this.fold(factory, () => cast(this));
  }

  async orAsync(
    factory: () => MaybePromiseLike<Maybe<Value>>
  ): Promise<Maybe<Value>> {
    return await this.fold(factory, () => cast(this));
  }
  //#endregion

  //#region Tap
  tap<P extends AnyParameters>(
    callback: Mapper<Value, void, P>,
    ...parameters: P
  ): Maybe<Value> {
    this.map(callback, ...parameters);
    return cast(this);
  }

  async asyncTap<P extends AnyParameters>(
    callback: Mapper<Value, MaybePromiseLike<void>, P>,
    ...parameters: P
  ): Promise<Maybe<Value>> {
    await this.asyncMap(callback, ...parameters);
    return cast(this);
  }
  //#endregion

  // Pipe
  pipe<V, P extends AnyParameters>(
    pipe: Mapper<Maybe<Value>, V, P>,
    ...parameters: P
  ): V {
    return bind(pipe, parameters)(cast(this));
  }

  //#region Matching

  isJust<T extends Value>(
    predicate: (value: Value) => value is T
  ): this is Just<T>;
  isJust(predicate?: (value: Value) => boolean): this is Just<Value>;
  isJust(predicate?: (value: Value) => boolean): this is Just<Value> {
    return isJust<Value>(this) && (!predicate || predicate(this.value));
  }

  isNone(): this is None<Value> {
    return isNone(this);
  }

  /** Run the first callback on None or the second on Just. */
  fold<A, B = A>(mapNone: Mapper<void, B>, mapJust: Mapper<Value, A>): A | B {
    if (this.isJust()) {
      return mapJust(this.value);
    }

    if (this.isNone()) {
      return mapNone();
    }

    /* istanbul ignore next */
    throw new InvalidStateError();
  }

  /** Run the handler for the current variant and return its result. */
  match<A, B>(matcher: {
    readonly just: (value: Value) => A;
    readonly none: () => B;
  }): A | B {
    return this.fold(matcher.none, matcher.just);
  }
  //#endregion

  //#region Container
  /** Return the Just value or throw an {@link UnwrapCustomError} on None. */
  unwrap(message: string = UnwrapCustomError.Messages.MAYBE_IS_NONE): Value {
    return this.fold(() => UnwrapCustomError.inlineThrow(message), identity);
  }

  /** Return the Just value or the supplied fallback on None. */
  unwrapOr<T>(value: T): Value | T {
    return this.unwrapOrElse(() => value);
  }

  unwrapOrElse<T>(value: () => T): Value | T {
    return this.fold(value, identity);
  }
  //#endregion

  // Zip
  zip<T>(maybe: Maybe<T>): Maybe<Pair<Value, T>> {
    return this.chain((value) => maybe.map((right) => [value, right]));
  }

  // Maybe specific

  filter<T extends Value>(filter: (input: Value) => input is T): Maybe<T>;
  filter(filter: (input: Value) => boolean): Maybe<Value>;
  filter(filter: (input: Value) => boolean): Maybe<Value> {
    return this.chain((value) => (filter(value) ? just(value) : none()));
  }

  /** Return the callback result on Just or undefined on None. Use {@link chain} to keep a Maybe. */
  flatMap<T, P extends AnyParameters>(
    map: Mapper<Value, T, P>,
    ...parameters: P
  ): T | undefined {
    return this.fold(noop, bind(map, parameters));
  }
}

Object.freeze(MaybeConstructor);
Object.freeze(MaybeConstructor.prototype);

type SerializedJust<T> = Readonly<{
  name: typeof name;
  type: MaybeState.Just;
  value: T;
}>;

class Just<T> extends MaybeConstructor<T> implements SerializedJust<T> {
  static create<T = never>(value: T): Just<T> {
    return new Just(value);
  }

  get [Symbol.toStringTag](): MaybeState.Just {
    return MaybeState.Just;
  }

  get name(): typeof name {
    return name;
  }

  get type(): MaybeState.Just {
    return MaybeState.Just;
  }

  /**
   * @deprecated Use {@link getValue} to read the Just value.
   *
   * @type {T}
   */
  public readonly value: T;

  private constructor(value: T) {
    super();
    this.value = value;
    Object.freeze(this);
  }

  getValue(): T {
    return this.value;
  }

  toJSON(): SerializedJust<T> {
    return { name: this.name, type: this.type, value: this.value };
  }
}

Object.freeze(Just);
Object.freeze(Just.prototype);

type SerializedNone = { name: typeof name; type: MaybeState.None };

class None<T = unknown> extends MaybeConstructor<T> implements SerializedNone {
  static readonly instance = new None<never>();
  static create<T = never>(): None<T> {
    return None.instance;
  }

  get value(): undefined {
    return undefined;
  }

  getValue(): undefined {
    return;
  }

  get [Symbol.toStringTag](): MaybeState.None {
    return MaybeState.None;
  }

  get name(): typeof name {
    return name;
  }

  get type(): MaybeState.None {
    return MaybeState.None;
  }

  private constructor() {
    super();
    Object.freeze(this);
  }

  toJSON(): SerializedNone {
    return { name: this.name, type: this.type };
  }
}

Object.freeze(None);
Object.freeze(None.prototype);

/** An optional value. {@link Just} holds a value of type `T` and {@link None} represents absence. */
export type Maybe<T> = Just<T> | None<T>;
/** The tagged object produced by `Maybe.toJSON()`. */
export type SerializedMaybe<T> = SerializedJust<T> | SerializedNone;

export const isJust = <T>(value: unknown | Maybe<T>): value is Just<T> =>
  value instanceof Just;

export const isNone = <T>(value: unknown | Maybe<T>): value is None<T> =>
  // Better: value === None.instance
  value instanceof None;

export const isMaybe = <T>(value: unknown | Maybe<T>): value is Maybe<T> =>
  isJust(value) || isNone(value);

/**
 * Compose synchronous steps with `yield* maybe`. Return a plain value for Just.
 * The first None closes the generator and returns None.
 */
export function gen<T>(
  body: () => Generator<None<never>, T, unknown>
): Maybe<T>;
/** Compose asynchronous steps with `yield* await promise` and synchronous steps with `yield* maybe`. */
export function gen<T>(
  body: () => AsyncGenerator<None<never>, T, unknown>
): Promise<Maybe<T>>;
export function gen<T>(
  body: () =>
    Generator<None<never>, T, unknown> | AsyncGenerator<None<never>, T, unknown>
): Maybe<T> | Promise<Maybe<T>> {
  return runGen(body(), just<T>, isNone);
}

/** Create an asynchronous function that chains a computation on a Just value. */
export function chain<A = never, B = never, P extends AnyParameters = []>(
  map: (v: A, ...parameters: P) => MaybePromiseLike<Maybe<B>>,
  ...parameters: P
): (maybe: Maybe<A>) => Promise<Maybe<B>> {
  return (maybe) => maybe.asyncChain(bind(map, parameters));
}

/**
 * Rebuild a Maybe from its serialized form.
 * @throws A {@link DeserializationError} for an invalid name.
 */
export function fromJSON<T>(serialized: SerializedMaybe<T>): Maybe<T> {
  if (serialized.name !== name) {
    throw new DeserializationError(
      DeserializationError.Messages.EXPECTED_MAYBE
    );
  }

  if (serialized.type === MaybeState.Just) {
    return just(serialized.value);
  }

  return none();
}

/** Collect Just values in order, returning None if any input is None. */
export function merge<V1>(values: [Maybe<V1>]): Maybe<[V1]>;
export function merge<V1, V2>(values: [Maybe<V1>, Maybe<V2>]): Maybe<[V1, V2]>;
export function merge<V1, V2, V3>(
  values: [Maybe<V1>, Maybe<V2>, Maybe<V3>]
): Maybe<[V1, V2, V3]>;
export function merge<V1, V2, V3, V4>(
  values: [Maybe<V1>, Maybe<V2>, Maybe<V3>, Maybe<V4>]
): Maybe<[V1, V2, V3, V4]>;
export function merge<V1, V2, V3, V4, V5>(
  values: [Maybe<V1>, Maybe<V2>, Maybe<V3>, Maybe<V4>, Maybe<V5>]
): Maybe<[V1, V2, V3, V4, V5]>;
export function merge<V1, V2, V3, V4, V5, V6>(
  values: [Maybe<V1>, Maybe<V2>, Maybe<V3>, Maybe<V4>, Maybe<V5>, Maybe<V6>]
): Maybe<[V1, V2, V3, V4, V5, V6]>;
export function merge<T = never>(values: Maybe<T>[]): Maybe<T[]>;
export function merge(values: Maybe<unknown>[]): Maybe<unknown> {
  if (values.some((maybe) => maybe.isNone())) {
    return none();
  }

  return just([...filterMap(values, identity)]);
}

/** Return None for null or undefined. Preserve all other values, including zero and false. */
export function fromNullable<T = never>(value: Nullable<T>): Maybe<T> {
  return value !== null && value !== undefined ? just(value) : none();
}

/** Yield consecutive Just values until the callback returns None. */
export function* iterator<T>(
  callback: () => Maybe<T>
): Generator<T, void, void> {
  let result: Maybe<T>;

  while ((result = callback()).isJust()) {
    yield result.getValue();
  }
}

/** Await and yield consecutive Just values until the callback returns None. */
export async function* asyncIterator<T>(
  callback: () => MaybePromiseLike<Maybe<MaybePromiseLike<T>>>
): AsyncGenerator<T, void, void> {
  let result: Maybe<MaybePromiseLike<T>>;

  while ((result = await callback()).isJust()) {
    yield await result.getValue();
  }
}

/** Map each input to a Maybe and yield only the Just values. */
export function* filterMap<A, B>(
  iterable: Iterable<A>,
  filterMap: (value: A, index: number) => Maybe<B>
): Generator<B, void, void> {
  let index = 0;
  for (const value of iterable) {
    const processed = filterMap(value, index++);

    if (processed.isJust()) {
      yield processed.unwrap();
    }
  }
}

import { type Either, left, right } from "./either";
import { type Maybe, just, none } from "./maybe";

/** Turn Just into Right or use the supplied left value for None. */
export function maybeToEither<L, R>(
  maybe: Maybe<R>,
  leftValue: L
): Either<L, R> {
  return maybe.fold(() => left(leftValue), right);
}

/** Keep a Right value as Just and discard a Left as None. */
export function eitherRight<R>(either: Either<unknown, R>): Maybe<R> {
  return either.fold(none, just);
}

/** Keep a Left value as Just and discard a Right as None. */
export function eitherLeft<L>(either: Either<L, unknown>): Maybe<L> {
  return either.fold(just, none);
}

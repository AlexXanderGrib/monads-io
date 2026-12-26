// Generator.return requires an argument even when the completion value is discarded.
const closeValue = undefined;

// Successful delegations return directly to the body. Only a failure suspends it.
export function runGen<F, A, T>(
  iterator: Generator<F, A, unknown> | AsyncGenerator<F, A, unknown>,
  wrap: (value: A) => T,
  isFailure: (value: F) => boolean
): T | F | Promise<T | F> {
  if (Symbol.asyncIterator in iterator) {
    return runAsync(iterator, wrap, isFailure);
  }

  const step = iterator.next();
  if (step.done) return wrap(step.value);

  // Close suspended delegations, including any further failures in finally.
  const closing: Generator<F, unknown, unknown> = iterator;
  while (!closing.return(closeValue).done) {
    // Each return unwinds the next suspended cleanup block.
  }
  return failure(step.value, isFailure);
}

async function runAsync<F, A, T>(
  iterator: AsyncGenerator<F, A, unknown>,
  wrap: (value: A) => T,
  isFailure: (value: F) => boolean
): Promise<T | F> {
  const step = await iterator.next();
  if (step.done) return wrap(step.value);

  const closing: AsyncGenerator<F, unknown, unknown> = iterator;
  let cleanup;
  do {
    cleanup = await closing.return(closeValue);
  } while (!cleanup.done);
  return failure(step.value, isFailure);
}

function failure<F>(value: F, isFailure: (value: F) => boolean): F {
  if (!isFailure(value)) {
    throw new TypeError("Use yield* with a container from the same gen module");
  }
  return value;
}

import type { Either } from 'purify-ts';
import { Left, Right } from 'purify-ts';

const safeAwait = <T>(promise: Promise<T>): Promise<Either<Error, T>> =>
  promise
    .then((value) => Right(value))
    .catch((e: unknown) => Left(e instanceof Error ? e : new Error(String(e))));

/**
 * Creates a SafePromise from a standard Promise that may reject.
 * @param promise The promise to safely resolve.
 * @returns A SafePromise that resolves to an Either containing the value or an error.
 */
function safePromise<T>(promise: Promise<T>): Promise<Either<Error, T>> {
  return safeAwait(promise);
}

/**
 * Creates a function that returns a SafePromise from a standard Promise that may reject.
 * This is useful for lazy evaluation of promises.
 * @param promise The promise to safely resolve.
 * @returns A function that returns a SafePromise when called.
 */
function safePromiseLazy<T>(promise: Promise<T>): () => Promise<Either<Error, T>> {
  return () => safeAwait(promise);
}

/**
 * A collection of utility functions for creating and working with SafePromise objects.
 * This acts as a namespace, similar to `Either` or `Maybe` from purify-ts.
 */
export const Purify = { promise: safePromise, promiseLazy: safePromiseLazy };

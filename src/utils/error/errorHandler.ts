/**
 * Handles an error that the library reports without throwing.
 *
 * @param message - Human-readable description of the problem.
 * @param error - The underlying error or value.
 */
export type ErrorHandler = (message: string, error: unknown) => unknown;

export interface OnError {
  /**
   * Called when the library reports an error without throwing.
   * @see {@link ErrorHandler}
   */
  onError?: ErrorHandler;
}

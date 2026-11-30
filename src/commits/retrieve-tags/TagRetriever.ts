import type { ErrorHandler } from '../../utils/error/errorHandler.js';
import type { OnError } from '../../utils/error/errorHandler.js';
import { execFileSyncWrapper } from '../../utils/node/execFileSync.js';

import { type TagRetrieverOptions, tagRetrieverOptions } from './schemas/tagRetrieverOptions.js';

export const DEFAULT_REMOTE_SYMBOLIC_REF = 'refs/remotes/origin/HEAD';
export const FALLBACK_REMOTE_BRANCH = 'origin/main';

export class TagRetriever {
  readonly #cwd: string;
  readonly #remoteSymbolicRef: string;
  readonly #onError?: ErrorHandler | null;

  constructor({
    cwd,
    remoteSymbolicRef,
    onError,
  }: TagRetrieverOptions & OnError = {}) {
    const validatedOptions = this.#validateConstructorOptions({
      cwd,
      remoteSymbolicRef,
    });
    this.#cwd = validatedOptions.cwd ?? process.cwd();
    this.#remoteSymbolicRef = validatedOptions.remoteSymbolicRef ?? DEFAULT_REMOTE_SYMBOLIC_REF;
    this.#onError = onError;
  }

  getLatestTag(): string | null {
    const defaultRemoteBranch = this.#getDefaultRemoteBranch();
    return this.#getLatestRemoteTag(defaultRemoteBranch);
  }

  #getDefaultRemoteBranch(): string {
    try {
      return this.#execGit(['symbolic-ref', this.#remoteSymbolicRef]);
    } catch (err) {
      const warning
        = `[warn] No remote symbolic reference found; defaulting to ${FALLBACK_REMOTE_BRANCH}.`;
      console.warn(warning);
      this.#onError?.(warning, err);
      return FALLBACK_REMOTE_BRANCH;
    }
  }

  #getLatestRemoteTag(remoteBranch: string) {
    try {
      return this.#execGit([
        'describe',
        '--tags',
        '--abbrev=0',
        remoteBranch,
      ]);
    } catch (err) {
      const warning
        = '[warn] No tags found on the remote branch; retrieving full commit history.';
      console.warn(warning);
      this.#onError?.(warning, err);
      return null;
    }
  }

  #execGit(args: string[]): string {
    return execFileSyncWrapper('git', args, this.#cwd);
  }

  #validateConstructorOptions(options: TagRetrieverOptions): TagRetrieverOptions {
    try {
      return tagRetrieverOptions.parse(options);
    } catch (err) {
      throw new Error('Invalid TagRetriever options', { cause: err });
    }
  }
}

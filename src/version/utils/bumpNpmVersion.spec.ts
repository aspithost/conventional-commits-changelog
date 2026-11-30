import { execSync } from 'node:child_process';

import { bumpNpmVersion } from './bumpNpmVersion.js';

vi.mock('node:child_process', () => ({
  execSync: vi.fn(),
}));

vi.mock('@/shared/error/logError.js');

describe('bumpNpmVersion', () => {
  beforeEach(() => {
    vi.mocked(execSync);
  });

  it('should call npm version with correct arguments', () => {
    vi.mocked(execSync).mockReturnValue('v1.1.0\n');
    const RELEASE_TYPE = 'minor';
    bumpNpmVersion('/path/to/package', RELEASE_TYPE);

    expect(execSync).toHaveBeenCalledWith(
      `npm version ${RELEASE_TYPE} --no-git-tag-version`,
      {
        cwd: '/path/to/package',
        encoding: 'utf-8',
      },
    );
  });

  it('should return the bumped version without v prefix', () => {
    vi.mocked(execSync).mockReturnValue('v2.0.0\n');

    const result = bumpNpmVersion('/path/to/package', 'minor');

    expect(execSync).toHaveBeenCalledTimes(1);
    expect(result).toBe('2.0.0');
  });

  it('should ignore extra npm output after the version', () => {
    vi.mocked(execSync).mockReturnValue(
      'v0.1.1\n\nup to date in 394ms\n\n21 packages are looking for funding\n',
    );

    expect(bumpNpmVersion('/path/to/package', 'patch')).toBe('0.1.1');
  });

  it('should throw an error if the output contains no version', () => {
    vi.mocked(execSync).mockReturnValue('up to date in 394ms\n');

    expect(() => bumpNpmVersion('/path/to/package', 'patch')).toThrow(
      'Error bumping version in folder path: /path/to/package',
    );
  });

  it('should throw an error if npm version fails', () => {
    const ERROR = new Error('npm version failed');
    vi.mocked(execSync).mockImplementation(() => {
      throw ERROR;
    });

    expect(() => bumpNpmVersion('/path/to/package', 'minor'))
      .toThrow(expect.objectContaining({ cause: ERROR }));
    expect(execSync).toHaveBeenCalledTimes(1);
  });
});

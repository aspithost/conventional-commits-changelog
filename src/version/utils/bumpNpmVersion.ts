import { execSync } from 'node:child_process';

const SEMVER_LINE_REGEX = /^v?(\d+\.\d+\.\d+\S*)\s*$/m;

export function bumpNpmVersion(
  directoryPath: string,
  releaseType: string,
): string {
  try {
    const bumpVersionOutput = execSync(
      `npm version ${releaseType} --no-git-tag-version`,
      {
        cwd: directoryPath,
        encoding: 'utf-8',
      },
    );
    // npm may append extra output (install summary, funding notice) after the version
    const [, bumpedVersion] = SEMVER_LINE_REGEX.exec(bumpVersionOutput) ?? [];
    if (!bumpedVersion) {
      throw new Error(`Could not find a version in npm output: ${bumpVersionOutput}`);
    }
    return bumpedVersion;
  } catch (err) {
    throw new Error(`Error bumping version in folder path: ${directoryPath}`, { cause: err });
  }
}

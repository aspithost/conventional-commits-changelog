import { execSync } from 'node:child_process';

const SEMVER_LINE_REGEX = /^v?(\d+\.\d+\.\d+(?:[-+]\S*)?)$/;

function findBumpedVersion(output: string): string | undefined {
  for (const line of output.split('\n')) {
    const [, version] = SEMVER_LINE_REGEX.exec(line.trim()) ?? [];
    if (version) {
      return version;
    }
  }
  return undefined;
}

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
    const bumpedVersion = findBumpedVersion(bumpVersionOutput);
    if (!bumpedVersion) {
      throw new Error(`Could not find a version in npm output: ${bumpVersionOutput}`);
    }
    return bumpedVersion;
  } catch (err) {
    throw new Error(`Error bumping version in folder path: ${directoryPath}`, { cause: err });
  }
}

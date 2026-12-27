# @abelspithost/conventional-commits-changelog

![NPM Version](https://img.shields.io/npm/v/@abelspithost/conventional-commits-changelog)
![Build](https://img.shields.io/github/actions/workflow/status/aspithost/conventional-commits-changelog/cicd.yml)
[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=aspithost_conventional-commits-changelog&metric=alert_status&token=34d4ebaf9ae28eb47b597e65f2fec6d87871513f)](https://sonarcloud.io/summary/new_code?id=aspithost_conventional-commits-changelog)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=aspithost_conventional-commits-changelog&metric=security_rating&token=34d4ebaf9ae28eb47b597e65f2fec6d87871513f)](https://sonarcloud.io/summary/new_code?id=aspithost_conventional-commits-changelog)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=aspithost_conventional-commits-changelog&metric=coverage&token=34d4ebaf9ae28eb47b597e65f2fec6d87871513f)](https://sonarcloud.io/summary/new_code?id=aspithost_conventional-commits-changelog)

Turn your [Conventional Commits](https://www.conventionalcommits.org) history into version bumps and changelog entries. Comes with first-class monorepo support.
 
| Flow | Use it for |
| --- | --- |
| `release` (CLI: `release`) | One package |
| `releasePackages` (CLI: `release-packages`) | A monorepo, releasing each package from the commits with its scope |
 
The library only updates files. **It never commits, tags, or publishes.**
 
- [Requirements](#requirements)
- [Get started](#get-started)
- [How it works](#how-it-works)
- [Requirements](#requirements)
- [Release flows](#release-flows)
- [Specifications](#specifications)
- [Examples](#examples)

## Requirements
 
- Node.js `>=26`.
- See [Requirements](#requirements) for repository, package, commit, tag, and changelog requirements.

## Get started
 
1. Install the package.
 
   ```sh
   npm install --save-dev @abelspithost/conventional-commits-changelog
   ```
 
2. Create a changelog in each package you want to release.
 
   ```sh
   touch CHANGELOG.md
   ```

3. Create a file where you invoke the `release` or `releasePackages` function programmatically. See [examples](#examples).
   ```typescript
   import { release } from '@abelspithost/conventional-commits-changelog';

   await release({
     isDryRun: process.argv.includes('--dry-run'),
     changelogWriterOptions: {
       remoteRepositoryInformation: {
         host: 'https://github.com',
         owner: 'my-github-name',
         repository: 'my-github-repo',
       },
     },
   });
   ```

4. Add scripts to your root `package.json` to invoke the file, such as:
 
   ```json
   {
     "scripts": {
       "release": "node my-release-file.ts",
       "release:dry-run": "node my-release-file.ts --dry-run"
     }
   }
   ```
 
5. Preview the release. Use the command that matches your repository.
 
   ```sh
   npm run release -- --dry-run
   npm run release-packages -- --dry-run
   ```
 
6. Run it without `--dry-run`.
 
   ```sh
   npm run release
   # or
   npm run release-packages
   ```
 
7. Review the changes, then commit, tag and push them yourself. For a single package:
 
   ```sh
   git add .
   git commit -m "chore: release 1.3.0"
   git tag -a v1.3.0 -m "v1.3.0"
   git push --follow-tags
   ```
 
You can also use the CLI directly, without installing the library:
 
```sh
npx --package @abelspithost/conventional-commits-changelog release --dry-run
npx --package @abelspithost/conventional-commits-changelog release-packages --dry-run
```

## How it works
 
Both flows share the same pipeline:
 
1. Find the latest tag on the default remote branch.
2. Read the commits since that tag.
3. Parse and validate each commit. The validator skips invalid commits and reports them through `onError`. 
4. Determine the release type.
5. Bump the version in `package.json` (and optionally `README.md`).
6. Add the new entry to `CHANGELOG.md`, above the newest version heading.
 
| Commit | Release type |
| --- | --- |
| Uses `!` in the header (for example, `feat!:`) or has a `BREAKING CHANGE:` / `BREAKING-CHANGE:` footer | `major` |
| `feat` | `minor` |
| `fix` | `patch` |
 

## Requirements
 
> [!IMPORTANT]
> Read this before you run either flow.
 
### Write Conventional Commits
 
```text
<type>(<optional scope>): <subject>
 
<optional body>
 
BREAKING CHANGE: <what breaks>
```
 
Mark a breaking change with `!` before the colon (for example, `feat!:` or `feat(api)!:`), or add a `BREAKING CHANGE:` or `BREAKING-CHANGE:` footer.

A release may skip commits that do not follow this format. Use commitlint or a similar tool to enforce it; you can start with my [commitlint preset](https://github.com/aspithost/commitlint?tab=readme-ov-file#abelspithostcommitlint).
 
### Prepare package files
 
- Each target package needs a `package.json` with a `name` and `version`, plus an existing `CHANGELOG.md`. The library does not create the changelog.
- For `release`, keep `package.json` and `CHANGELOG.md` in the same directory. Git uses the current working directory by default; configure its working directory when the package lives elsewhere.
- `releasePackages` requires one repository with shared Git history. It searches below `packages/` by default; see [the `releasePackages` flow](#releasepackages) for package discovery and scope rules.
 
### Tag releases

- Make tags and the default remote branch available to Git. Without a reachable tag, the library reads the whole history.
- Tag and push every release commit. The latest tag marks where the next release starts; without a new tag, the next run processes the same commits again.

## Release flows

### `release`
 
Releases one package based on **every** commit since the latest tag, regardless of scope.
 
- Defaults to a `patch` release when no commit indicates a release type. See [How it works](#how-it-works) for the release-type rules.
- For release type and version overrides, see [programmatic options](#programmatic-options) and [CLI options](#cli).
 
### `releasePackages`
 
Finds packages under `packages/` by default (or under the directory you pass), reads commits once, and groups them by scope. It releases each package with a matching scope and a commit that indicates a release; it skips the others.
 
- The reader discovers packages from the `name` in each `package.json`, searches subdirectories, and ignores a `package.json` directly inside the packages directory.
- By default, the scope must match the package name without its npm scope: `feat(button): add an option` matches `@some-scope/button`. Give packages unique unscoped names; otherwise, one package can replace another in the mapping. For custom mappings, see [`packageNameToScope`](#map-package-names-to-scopes).
- Commits without a matching scope, including unscoped commits, release nothing. Use one package scope per commit; split changes across packages into separate commits.
- It does not default to `patch`, and you cannot force a type or version. It throws if it finds no packages.
 
All packages share the latest tag; the library does not use a separate tag baseline for each package.
 
> [!WARNING]
> Changelog write failures do not reject the `releasePackages` promise. The function passes them to `onError`. **If you do not declare an error handler for `onError`, programmatic calls silently ignore them.**

## Specifications
 
### Programmatic options
 
```ts
import { release, releasePackages } from '@abelspithost/conventional-commits-changelog';
import type {
  ReleaseOptions,
  ReleasePackagesOptions,
} from '@abelspithost/conventional-commits-changelog';
```
 
#### `release` only
 
| Option | Default | Description |
| --- | --- | --- |
| `directoryPath` | `process.cwd()` | Directory with `package.json` and `CHANGELOG.md`. |
| `releaseType` | From commits, else `patch` | `'major'`, `'minor'` or `'patch'`. |
| `releaseVersion` | None | Exact version. Takes precedence over `releaseType` when you provide both. |
| `commits` | Read from git | Validated commits to release. Pass an array, not a generator, because `release` can iterate it twice. |
 
#### `releasePackages` only
 
| Option | Default | Description |
| --- | --- | --- |
| `directoriesReaderOptions.directoryPath` | `packages` in `process.cwd()` | Directory to search for packages. |
| `directoriesReaderOptions.packageNameToScope` | None | Maps full package names to commit scopes. |
 
#### Both functions
 
| Option | Default | Description |
| --- | --- | --- |
| `isDryRun` | `false` | Log the planned release without changing files. |
| `isUpdateReadme` | `false` | Update the version in `README.md`. |
| `commitsRetrieverOptions.from` | Latest tag | Git ref to start from. |
| `commitsRetrieverOptions.to` | Library default | Git ref to stop at. |
| `commitsRetrieverOptions.cwd` | `process.cwd()` | Directory where git reads commits. |
| `commitsRetrieverOptions.commitFormat` | Library default | Git log format. Must keep the `hash\|\|message` layout and NUL terminator. |
| `tagRetrieverOptions.cwd` | `process.cwd()` | Directory where git looks up the tag. |
| `tagRetrieverOptions.remoteSymbolicRef` | Library default | Ref pointing to the default remote branch. |
| `commitsParserOptions.parserStreamOptions` | Built-in parser options | Replaces the defaults **as a whole**, so supply every option you need. |
| `changelogWriterOptions.remoteRepositoryInformation` | None | `host`, `owner` and `repository`, which the writer uses to build commit links. |
| `changelogWriterOptions.changelogWriterPreset` | Built-in preset | Custom `conventional-changelog-writer` preset. |
| `onError` | See note | Handles errors that the library reports without throwing. `null` opts out. |
 
The library rejects Git ref values that start with `-`.

### CLI
 
| Flag | `release` | `release-packages` | Description |
| --- | :---: | :---: | --- |
| `--cwd <path>` | ✓ | ✓ | `release`: package directory. `release-packages`: directory to search for packages. |
| `--dry-run` | ✓ | ✓ | Log the planned release without changing files. |
| `--update-readme` | ✓ | ✓ | Update the version in `README.md`. Off by default. |
| `-t, --type <major\|minor\|patch>` | ✓ | | Force the release type. |
| `-v, --version <version>` | ✓ | | Force the version. You cannot combine it with `--type`. |
 
```sh
npm run release -- --type minor
npm run release -- --version 2.0.0 --update-readme
npm run release-packages -- --cwd libs --dry-run
```
 
Both commands print the error and exit with code 1 when a release fails or you pass an unknown flag.

### Examples
 
#### Preview a release
 
```ts
await release({ isDryRun: true });
await releasePackages({ isDryRun: true });
```
 
#### Force a type or version
 
```ts
await release({ releaseType: 'minor' });
await release({ releaseVersion: '2.0.0' });
```
 
#### Release a package outside the current directory
 
```ts
const directoryPath = '/path/to/package';
 
await release({
  directoryPath,
  commitsRetrieverOptions: { cwd: directoryPath },
  tagRetrieverOptions: { cwd: directoryPath },
});
```
 
#### Choose the commit range
 
```ts
await release({
  commitsRetrieverOptions: { from: 'v1.2.0', to: 'HEAD' },
});
```
 
#### Add commit links
 
```ts
await release({
  changelogWriterOptions: {
    remoteRepositoryInformation: {
      host: 'https://github.com',
      owner: 'your-name',
      repository: 'your-repository',
    },
  },
});
```
 
#### Map package names to scopes
 
```ts
await releasePackages({
  directoriesReaderOptions: {
    directoryPath: 'libs',
    packageNameToScope: {
      '@some-scope/very-long-package-name': 'package',
      'button-components': 'button',
    },
  },
});
```
 
#### Handle errors
```ts
await releasePackages({
  onError(message: unknown, error: unknown) {
    handleErrorMyWay(message, error);
  },
});
```
 
This handler also fails the run on reported warnings, such as skipped commits.
 
### Version in the README
 
With `isUpdateReadme`, the library replaces the first `major.minor.patch` version in `README.md`. Put a version section, such as `## Latest version`, above any other version-like text.
 
## Experimental: `generateChangelog`
 
> [!WARNING]
> `generateChangelog` has experimental status. The maintainer does not support it or version it according to semver. It can change or disappear in any release.
 
It writes changelog entries for the version tags already in your history. Use it to backfill, then use `release` afterwards.
 
```ts
import { generateChangelog } from '@abelspithost/conventional-commits-changelog';
 
await generateChangelog({ isDryRun: true });
```
 
## License
 
ISC
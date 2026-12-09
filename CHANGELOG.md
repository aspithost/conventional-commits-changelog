

## 0.1.3 (2026-12-09)

### :bug: Bug Fixes

* set src in files to allow improved dx ([3b0d096](https://github.com/aspithost/conventional-commits-changelog/commit/3b0d096a014c04ce8a9d74db75eeeda63728521d))

## 0.1.2 (2026-12-08)

### :bug: Bug Fixes

* adds minimatch to overrides, fixes security issue ([4eab5f5](https://github.com/aspithost/conventional-commits-changelog/commit/4eab5f5600f83f3138853019294ade2170a7ff99))

### :books: Documentation

* adds src folder to files, improves dx ([5befdc2](https://github.com/aspithost/conventional-commits-changelog/commit/5befdc2e7007d7a2eaef3041c97e53dced196717))

## 0.1.1 (2026-12-01)

### :bug: Bug Fixes

* remove extra output after npm version command ([d9302e3](https://github.com/aspithost/conventional-commits-changelog/commit/d9302e32ccec0980a2a5bdf5472f95241af8a736))

## 0.1.0 (2026-11-30)

### :sparkles: Features

* allow custom mapping of package.json name to scope name for releasePackages ([e5af9f3](https://github.com/aspithost/conventional-commits-changelog/commit/e5af9f35607037e34f5ab41187b4e305c593140c))
* log warnings and messages to console, make error handler optional ([a6d9130](https://github.com/aspithost/conventional-commits-changelog/commit/a6d913013fe1f2ee6ad810a4e0f3b98d86f264c3))
* simplify package to scope mapping for consumers ([fc09e1c](https://github.com/aspithost/conventional-commits-changelog/commit/fc09e1c5f381cb27d43221f4bb3058dcf74028ae))

## 0.0.5 (2026-11-24)

### :bug: Bug Fixes

* improve logging when no remote tags found ([352ca2a](https://github.com/aspithost/conventional-commits-changelog/commit/352ca2ad2adadeaed07fcfd1e38082abc79db3b1))
* pass error handler to TagRetriever ([12ee173](https://github.com/aspithost/conventional-commits-changelog/commit/12ee173a9d3af9455509ccfb323fb10253859eb4))
* remove accidental stderr logging from execFileSync ([ed2718f](https://github.com/aspithost/conventional-commits-changelog/commit/ed2718f479096ca4c6d50cb03679481b08e0480b))

### :construction_worker: Continuous Integration

* updates sonar project properties ([58a7649](https://github.com/aspithost/conventional-commits-changelog/commit/58a7649d84e5596e88b938112eeb4c3381975b30))

### :books: Documentation

* update readme with no remote tags scenario ([3362eaf](https://github.com/aspithost/conventional-commits-changelog/commit/3362eaf56324ecf428a8548b5d7a9d70ab152aab))

## 0.0.4 (2026-11-09)

### :bug: Bug Fixes

* sets default directory path for release-packages to packages dir ([a86dfaf](https://github.com/aspithost/conventional-commits-changelog/commit/a86dfaf9b33f80d9d3b3b598afb932e43622fe91))

## 0.0.3 (2026-11-08)

### :bug: Bug Fixes

* move zod to dependencies ([8a34f95](https://github.com/aspithost/conventional-commits-changelog/commit/8a34f95b9bca1e3fcf06e6ca38a536aca3350ac8))

## 0.0.2 (2026-11-08)

### :bug: Bug Fixes

* only override formatCommitUrl when user specifies remote repo info ([e0491b7](https://github.com/aspithost/conventional-commits-changelog/commit/e0491b71365da04f4768305a26ab0983639e6307))

### :construction_worker: Continuous Integration

* enable dependency review on PR and merge to main ([2967eee](https://github.com/aspithost/conventional-commits-changelog/commit/2967eee29dc9316a545db8f2da8a86dc79ec790c))

## 0.0.1 (2026-11-08)

### :bug: Bug Fixes

* allow full commit history retrieval when specified by user ([5d38251](https://github.com/aspithost/conventional-commits-changelog/commit/5d382518ee8670956015ca92bcdf5e5a73a19ef9))
* release commands for local development ([c77d9dd](https://github.com/aspithost/conventional-commits-changelog/commit/c77d9dd34c2af266a55ad39d4db7e3f5ccd4b944))
* set default for updateReadme to false ([910e599](https://github.com/aspithost/conventional-commits-changelog/commit/910e59936565e735804a1109b30ec07e62399e20))

### :books: Documentation

* adds initital changelog ([f082e3d](https://github.com/aspithost/conventional-commits-changelog/commit/f082e3d2d5f6a850e74582dbf7b2b5f47fadfffa))
* improves readme ([fd20f43](https://github.com/aspithost/conventional-commits-changelog/commit/fd20f43173781c8e19a1523f022281468a6e57cf))

## 0.0.0 (2026-11-08)

### :sparkles: Features

* adds directories reader ([4d288b9](https://github.com/aspithost/conventional-commits-changelog/commit/4d288b9570a53f3ff57bc78f021935547f9ea5b0))
* adds initial release packages flow ([0d3fca4](https://github.com/aspithost/conventional-commits-changelog/commit/0d3fca44b6cd1eaa15cb0871604e7668658ab3b6))
* adds initial version of generateChangelog ([bd6a7df](https://github.com/aspithost/conventional-commits-changelog/commit/bd6a7df86eef13875d579742031950e9cbe730b9))
* adds lint command, updates rules, files ([f1c7b5a](https://github.com/aspithost/conventional-commits-changelog/commit/f1c7b5a4d16436a9b82b5e9d28317257b055b40e))
* adds release-packages cli script ([874db02](https://github.com/aspithost/conventional-commits-changelog/commit/874db02451e897b55c68436d762b2d5ad24bac08))
* adds releasePackages flow ([bf2e74c](https://github.com/aspithost/conventional-commits-changelog/commit/bf2e74c926cbaf7873663b73966568142fe6e283))
* adds releaseVersion param to release function ([c2b57e2](https://github.com/aspithost/conventional-commits-changelog/commit/c2b57e2c2a448f6c44f0291f7ce794e6e8fad545))
* adds zod validation to release function, dependencies ([d43bf5f](https://github.com/aspithost/conventional-commits-changelog/commit/d43bf5fd9b268996d17642abb1e848b0a4164b76))
* initial version cli release ([6c0c8a9](https://github.com/aspithost/conventional-commits-changelog/commit/6c0c8a97849af6031f71daa6a9d7451a9a2093d6))
* initial version of conventional-changelog-monorepo ([9299e23](https://github.com/aspithost/conventional-commits-changelog/commit/9299e237d07efa454f69cabedc475e74a29c5d53))
* initial version of VersionManager ([c72656d](https://github.com/aspithost/conventional-commits-changelog/commit/c72656de0b295dbb32fc9dc82749ea65bc769e5e))
* major version updates of core dependencies ([bce3591](https://github.com/aspithost/conventional-commits-changelog/commit/bce3591ebaf52d3181239b87a1ea2bae220d1e21))
* optional filtering out of scope from package name ([706cc3b](https://github.com/aspithost/conventional-commits-changelog/commit/706cc3bb8074cc1428ab12748d5371b083d1974b))

### :bug: Bug Fixes

* changelog writer insertion order ([b2229f5](https://github.com/aspithost/conventional-commits-changelog/commit/b2229f53ec3471d735bf2e87ffd9fb56e504e3c0))
* fixes commit retrieval, improves logic ([1055bb9](https://github.com/aspithost/conventional-commits-changelog/commit/1055bb993a56eaa7acc937dc528133de2c0517dc))
* handle nullish onError ([190e49a](https://github.com/aspithost/conventional-commits-changelog/commit/190e49a106ed02aee9b04cc2dc34d3d68d2e3084))

### :rewind: Reverts

* commit schema generic change ([d3357b9](https://github.com/aspithost/conventional-commits-changelog/commit/d3357b940f063c28a6779819708a73545824ddb6))

### :recycle: Code Refactoring

* class param ([37e9845](https://github.com/aspithost/conventional-commits-changelog/commit/37e984582aae5200e12c3f5b602a1a7576ed2c43))
* convert allowed scopes and types to sets ([f489eef](https://github.com/aspithost/conventional-commits-changelog/commit/f489eefb241eaeb27a38d07557a11a3ee975383d))
* convert to function ([84ada7a](https://github.com/aspithost/conventional-commits-changelog/commit/84ada7a8a84d3f87dc1750943718ce87b9bccbdf))
* convert to function instead ([750b293](https://github.com/aspithost/conventional-commits-changelog/commit/750b293cd8e6a5049173fee3b210ddc88be9ce72))
* converts private to #, adds try/catch ([236d2e7](https://github.com/aspithost/conventional-commits-changelog/commit/236d2e73153a209ff333f1d666690db8db8b38ab))
* converts ts private to class private ([8d85e8d](https://github.com/aspithost/conventional-commits-changelog/commit/8d85e8dd38298abe86a912db265a1a811ff55755))
* converts versionBumper to function instead, separates logic into utils ([fd2373b](https://github.com/aspithost/conventional-commits-changelog/commit/fd2373b4c08773d3f78f02975c8e8e4bfbe3fd86))
* execsync to execfilesync ([958d955](https://github.com/aspithost/conventional-commits-changelog/commit/958d9557a8c17f2aff65f56bc228fdc942652671))
* file and folder structure ([4cbd113](https://github.com/aspithost/conventional-commits-changelog/commit/4cbd113f95bcbc593a0ec38fcbd92f98ee74b475))
* from ts private to class private ([2a27c04](https://github.com/aspithost/conventional-commits-changelog/commit/2a27c04e7f4b16023415172862426ca41f87dff7))
* improves generics notation ([d482f3d](https://github.com/aspithost/conventional-commits-changelog/commit/d482f3df67f3d9fc01ca79f8340ce1660675b1f9))
* major change to almost everything ([69d75d1](https://github.com/aspithost/conventional-commits-changelog/commit/69d75d1490181365a86048cac6ba1bcbc6854431))
* major refactor ([c4567d1](https://github.com/aspithost/conventional-commits-changelog/commit/c4567d1cb3777563bf4523aad2c0125e9c11b82f))
* move validated commit reader into scoped commit reader ([0dd86a1](https://github.com/aspithost/conventional-commits-changelog/commit/0dd86a1fb37783da4e06f5b0815e2ca02997f7e3))
* new classes ([13dd31c](https://github.com/aspithost/conventional-commits-changelog/commit/13dd31cf7b4406624c022a913d5a092ea18922bc))
* numerous improvements ([46db672](https://github.com/aspithost/conventional-commits-changelog/commit/46db672db4eef2a408edfc71723484c52681985a))
* private instance vars ([dbc8092](https://github.com/aspithost/conventional-commits-changelog/commit/dbc8092b25463c5593f77e2d161386d0355a17b5))
* recursively find directories ([aa8f2f3](https://github.com/aspithost/conventional-commits-changelog/commit/aa8f2f3a0ebc1c7ac555b999a8c0ad0e396fab0f))
* reduce to only CommitsReader and ScopeReader ([ccbc9bc](https://github.com/aspithost/conventional-commits-changelog/commit/ccbc9bcdf0666200f9572e3425c10da3547f4a4d))
* refactored ([1a2743f](https://github.com/aspithost/conventional-commits-changelog/commit/1a2743f0c3214b51599bea49ac5d8ecd8cd88ebf))
* refactors changelog writer preset, removes handlebars dependency ([8b9fa6f](https://github.com/aspithost/conventional-commits-changelog/commit/8b9fa6fe96bd23196eb3ca43d209176a006e6ddc))
* refactors major parts of library, removes unnecessary logic ([3b5b974](https://github.com/aspithost/conventional-commits-changelog/commit/3b5b974e97e26034221875c6ee2b7c6cea3689f4))
* releasePackages options params ([355f78b](https://github.com/aspithost/conventional-commits-changelog/commit/355f78b4b4bfc9904ba02763c5665770096be9c7))
* retrieve commits by scope via generator ([494379f](https://github.com/aspithost/conventional-commits-changelog/commit/494379f59332bed8243f6a06f527c94856ac9aa9))
* retriever and parser ([267a963](https://github.com/aspithost/conventional-commits-changelog/commit/267a963581dcbd5a851449c52d364985ec387fb8))
* simplifies commitsgrouper ([fb3a1a0](https://github.com/aspithost/conventional-commits-changelog/commit/fb3a1a0f905c66b8ca63cc0f0a7876179469d0d4))
* update linting dep, apply linter preset changes ([daf684d](https://github.com/aspithost/conventional-commits-changelog/commit/daf684d30ef3698f2c081f1758b43e7af486bfe3))
* updates release, releasePackages ([4b89de2](https://github.com/aspithost/conventional-commits-changelog/commit/4b89de292887d2d84a9d2e87fff973071157d300))

### :rotating_light: Tests

* adds tests for CommitsRetriever, CommitsParser ([bd8ecba](https://github.com/aspithost/conventional-commits-changelog/commit/bd8ecba2609d1d9e6f9c108e1bc4fd3da5b2ae7e))
* improves test coverage, rearranges file structure ([1754373](https://github.com/aspithost/conventional-commits-changelog/commit/1754373fc3f5658ce35fd8365dac1b400af465eb))
* improves unit tests ([34c2505](https://github.com/aspithost/conventional-commits-changelog/commit/34c2505037e0229e423d4c0e3b5129f444a48e33))

### :construction_worker: Continuous Integration

* bumps node ci versions ([d623b03](https://github.com/aspithost/conventional-commits-changelog/commit/d623b03b46cdc43d4d2798f2fb5912ec74ff9637))
* bumps vitest dep to receive coverage report ([3aa081a](https://github.com/aspithost/conventional-commits-changelog/commit/3aa081a1a4b211f394bc944188849845b6756dc0))
* disable cd step until first publish ([568d4a1](https://github.com/aspithost/conventional-commits-changelog/commit/568d4a14870730de0d79200b37217a2accfd43af))
* disable dep review ([447fd68](https://github.com/aspithost/conventional-commits-changelog/commit/447fd68cd4db6d00916a04a7923d626856cc1a00))
* disable dep review ([c9a5934](https://github.com/aspithost/conventional-commits-changelog/commit/c9a5934e6974db08625ffa96d57ac12429982e0d))
* disable dependency review for now ([af18f7c](https://github.com/aspithost/conventional-commits-changelog/commit/af18f7c685d2e543790d9024dffe4b9962871eaa))
* enable dep review ([ea8074c](https://github.com/aspithost/conventional-commits-changelog/commit/ea8074c0e329d3390751b3a5a5d48c618c770bb5))
* exclude schemas folder from sonar scan ([12a9412](https://github.com/aspithost/conventional-commits-changelog/commit/12a9412531da3ba5ae7b244b97477bf93c8a3daa))
* opt in to dependency review ([988df2c](https://github.com/aspithost/conventional-commits-changelog/commit/988df2c72c15714c484ff486180c4ea92080aaee))
* run cicd pipeline on merge ([92ce3b2](https://github.com/aspithost/conventional-commits-changelog/commit/92ce3b206cc55553e1a59cf7b7a3ff482eae7122))
* temp disable of dependency review ([ad59bef](https://github.com/aspithost/conventional-commits-changelog/commit/ad59bef339e93d153aedcb817c9daa5d8ce29de9))
* updates ci logic ([440fb8e](https://github.com/aspithost/conventional-commits-changelog/commit/440fb8eeb657661fa1b48e851ba303e64b662d7b))

### :books: Documentation

* add skills ([a4c04f7](https://github.com/aspithost/conventional-commits-changelog/commit/a4c04f78e904224d9a6c32aeccf26adf293bb271))
* adds and updates copilot docs ([5b8b8fb](https://github.com/aspithost/conventional-commits-changelog/commit/5b8b8fb282419ffc232766348eee4729c7393d19))
* adds copilot architecture docs ([6b60848](https://github.com/aspithost/conventional-commits-changelog/commit/6b608485dc205f4d7c35a3c4d183f72ca2b3d66d))
* adds documentation, updates linting behavior ([f8d52eb](https://github.com/aspithost/conventional-commits-changelog/commit/f8d52eb932f1a37b7d92c395e53a1048fb22f5cd))
* adds readme and tsdoc skills ([3bd0ae5](https://github.com/aspithost/conventional-commits-changelog/commit/3bd0ae565eb49e298e3352f38cf36edf68b8258d))
* adds readme file ([1454882](https://github.com/aspithost/conventional-commits-changelog/commit/1454882bd8c65438d20efbc803d4b02ba75fc597))
* adds tsdoc document api skill ([30bd7d6](https://github.com/aspithost/conventional-commits-changelog/commit/30bd7d6789f33648879ff71396aa4bcb0b8b5cf5))
* tsdoc improvements for release, releasePackages ([9d8fc02](https://github.com/aspithost/conventional-commits-changelog/commit/9d8fc020c73006c61c02689f3dace089a6043f89))
* update readme ([a547d3f](https://github.com/aspithost/conventional-commits-changelog/commit/a547d3f91d0723105dababde110515fe73b01401))
* updates architecture docs ([acdbdfe](https://github.com/aspithost/conventional-commits-changelog/commit/acdbdfe9e6fe02ba87d6f1540474f65f85724651))
* updates instructions ([ba59ad7](https://github.com/aspithost/conventional-commits-changelog/commit/ba59ad795e790b0bbd86cd77d5b9872db1f3fdf5))
* updates skills, instructions ([cd8e799](https://github.com/aspithost/conventional-commits-changelog/commit/cd8e79978eedf9b2164e5c2dccde6179c9cd4e6b))
* updates tsdoc information for release function ([bde6c30](https://github.com/aspithost/conventional-commits-changelog/commit/bde6c30451129118ac6ba4482f81e4f02c912284))

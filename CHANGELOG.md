# [5.0.0](https://github.com/InnerOpen/marvin-cli/compare/v4.1.0...v5.0.0) (2026-12-15)


### Code Refactoring

* drop the legacy Forms management commands ([87ad63e](https://github.com/InnerOpen/marvin-cli/commit/87ad63e97f5017f3b0b407341e87291b8490f1d7))


### BREAKING CHANGES

* `platform forms list`, `get`, `create`, `update`, `delete`
and `submissions` are removed. `platform forms get-published` and `submit`
stay.

# [4.1.0](https://github.com/InnerOpen/marvin-cli/compare/v4.0.0...v4.1.0) (2026-11-13)


### Bug Fixes

* **workers:** setup says when a same-named record type does not fit and exits 1 ([#6](https://github.com/InnerOpen/marvin-cli/issues/6)) ([041f4ee](https://github.com/InnerOpen/marvin-cli/commit/041f4ee95429410c78db9c5a5b8779d6946188d5))


### Features

* **workflows:** run takes --input name=value (a [@file](https://github.com/file) value is read from the file) and --wait follows the worker job the run starts and prints its result ([#5](https://github.com/InnerOpen/marvin-cli/issues/5)) ([2a86e88](https://github.com/InnerOpen/marvin-cli/commit/2a86e883b8667b592ee0493c30759d88721ed5c1))

# [4.0.0](https://github.com/InnerOpen/marvin-cli/compare/v3.3.0...v4.0.0) (2026-11-04)


### Bug Fixes

* **assets:** upload sends the file's name so its type is detected ([#2](https://github.com/InnerOpen/marvin-cli/issues/2)) ([fb4e51d](https://github.com/InnerOpen/marvin-cli/commit/fb4e51d1fd1f809efc0bb6c84c2e94dd69abedc5))
* **cli:** commands send what the API takes ([f24c866](https://github.com/InnerOpen/marvin-cli/commit/f24c866f6908d1fcf663387620aef81831a680a0))
* **user:** tokens create sends the API's default integrationId ([65792d6](https://github.com/InnerOpen/marvin-cli/commit/65792d68c657f90cb97ec7d73927d3ba86ac3933))


### Features

* **admin:** groups delete sends confirm_name and supports --skip-backup ([aae1e3f](https://github.com/InnerOpen/marvin-cli/commit/aae1e3fe6d13076728791375851a6b5ded6c77c2))
* **admin:** maintenance cleanup runs as scheduled tasks; `run` takes a slug ([4846c83](https://github.com/InnerOpen/marvin-cli/commit/4846c83f64f2703029dc66b3e665a6471253e1d2))
* **publish:** collections --limit/--offset page on the server ([4ac2f50](https://github.com/InnerOpen/marvin-cli/commit/4ac2f507f5887af1590281715898b345f2c11a37))
* **publish:** move to SDK 6; drop publish assets and resources commands ([faa7121](https://github.com/InnerOpen/marvin-cli/commit/faa7121280e18f2985f71f7512a3101eb2cb84fd))
* **user:** tokens create --pin <workspace> pins a personal token to one workspace ([651f221](https://github.com/InnerOpen/marvin-cli/commit/651f221943df47bbc1f7a654a53c2c2d4559faa8))
* **workers:** marvin platform workers setup adds the record types workers use ([#3](https://github.com/InnerOpen/marvin-cli/issues/3)) ([6729fda](https://github.com/InnerOpen/marvin-cli/commit/6729fda401c4f564ca8bc07fc7c62d0d38c2d450))


### BREAKING CHANGES

* **publish:** `marvin publish assets`, `asset`, `resources`, `resource` and
`resource-entries` are removed. Read assets and resources from
`marvin publish entry <slug> --json`, or use `marvin platform assets|resources`.
* **admin:** `admin maintenance clean-temp`, `cleanup`, `clear-cache` and `optimize` are removed;
use `admin scheduled-tasks run cleanup_temp_files | prune_revoked_tokens | prune_event_logs |
optimize_database`.

# [3.3.0](https://github.com/InnerOpen/marvin-cli/compare/v3.2.0...v3.3.0) (2026-10-06)


### Bug Fixes

* exit quietly when stdout's reader hangs up (`| head`) ([866500a](https://github.com/InnerOpen/marvin-cli/commit/866500aad687165aacbe555387fdae110911c1cf))


### Features

* deprecate the `platform events` alias of `platform event-log` ([dafea28](https://github.com/InnerOpen/marvin-cli/commit/dafea287072288797b7a3d2491ff22cb0ab1fd4d))
* events list names every type ([10da0bf](https://github.com/InnerOpen/marvin-cli/commit/10da0bf550cfb91e887e35bb6688f9418374f161))
* marvin events list and show (the Events hub) ([013b6ba](https://github.com/InnerOpen/marvin-cli/commit/013b6bae7d937171899f1b10cfbf403d0247efce))

# [3.2.0](https://github.com/InnerOpen/marvin-cli/compare/v3.1.0...v3.2.0) (2026-10-06)


### Features

* **publish:** entry filters, --expand full and asset downloads ([0f550b4](https://github.com/InnerOpen/marvin-cli/commit/0f550b4d5ef9010e702b5338c60a56bbcd68d1c7))
* review queue, blueprints, incoming webhooks, tags and smart collections ([5a22515](https://github.com/InnerOpen/marvin-cli/commit/5a22515f86111a8637b457cd25442cadfbdca35b))

# [3.1.0](https://github.com/InnerOpen/marvin-cli/compare/v3.0.0...v3.1.0) (2026-10-05)


### Features

* marvin platform integrations and site rebuild ([4b5f2a9](https://github.com/InnerOpen/marvin-cli/commit/4b5f2a98d1023d55688b4e981fae56c3d43af948))
* marvin platform workflows ([483f13b](https://github.com/InnerOpen/marvin-cli/commit/483f13b989e3b6fd10ea3596d24d5a7237e8065c))
* script-safe output, --data/--out-file, paged lists and stdin secrets ([c980365](https://github.com/InnerOpen/marvin-cli/commit/c9803653a160c9db2da05f333ed08fc4f46e25d9))

# [3.0.0](https://github.com/InnerOpen/marvin-cli/compare/v2.7.0...v3.0.0) (2026-10-05)


### Bug Fixes

* **types,scripts:** clear type debt, tighten tsconfig, wire a generate concept ([410d1a9](https://github.com/InnerOpen/marvin-cli/commit/410d1a96e60a9a1bcc56e85eed77d356c9eceaf3))
* **workspace:** honour the output format in `workspace current` ([f7c9f83](https://github.com/InnerOpen/marvin-cli/commit/f7c9f836a9431486b2279bfbbe02809db9cfd8e5))


### chore

* prepare 3.0.0 ([0015881](https://github.com/InnerOpen/marvin-cli/commit/0015881a0aa3e242ef86a29b2efaa91c6e2b19e4))


### Features

* **errors:** explain a 403 as the workspace role the command needs ([4c519cd](https://github.com/InnerOpen/marvin-cli/commit/4c519cd131544d623a4c13c5566b1eb2fd407e50))
* **platform:** remove `platform notifications`; refresh backend operations from Marvin rc.189 ([11699b4](https://github.com/InnerOpen/marvin-cli/commit/11699b40b83d254973e6343224776ab8c35f2791))


### BREAKING CHANGES

* 3.0.0 requires @inneropen/marvin-sdk ^4.0.0 and Marvin
rc.189 or later. The SDK 4 line follows the backend's removal of the built-in
notifier, which is why `platform notifications` is gone, and newer backends
gate settings and content commands on workspace roles (ADMIN for settings,
entry types and forms; EDITOR for collections, resources and asset edits).
See MIGRATION.md.
* **errors:** a 403 is no longer reported as an authentication error. With
--json the error object changes from {"error": "Authentication failed:
Forbidden"} to {"error": "This needs the ADMIN role in workspace 'acme'.",
"status": 403, "requiredRole": "ADMIN", "workspace": "acme"}. Scripts should
check status 403 rather than the message text. The exit code is still 1.

Claude-Session: https://claude.ai/code/session_01UeEKnVMa6qqT12qPc6pzeD
* **platform:** the `marvin platform notifications` commands (list, get, create,
update, delete, test, log, logs) are removed. The server routes they called no
longer exist; configure notifications through the Apprise integration.

# [2.7.0](https://github.com/inneropen/marvin-cli/compare/v2.6.1...v2.7.0) (2026-07-19)


### Bug Fixes

* Add null check for collection.get() return value ([d362859](https://github.com/inneropen/marvin-cli/commit/d36285996b315c7d4e18433b99cf5025853cfab7))
* camelCase column specs in email-subscriptions list; default recipient_type to admins ([7b1d3d7](https://github.com/inneropen/marvin-cli/commit/7b1d3d7f6a5badbd51e283e3421e00ef8930706f))
* entry-types list — renderingJson/capabilitiesJson field names, add isSystem, empty when null ([ea2722c](https://github.com/inneropen/marvin-cli/commit/ea2722ca22f5dec4ad537359f310525f259cb41f))
* getOutputMode + handleCommandError across all 16 command files; fix camelCase column specs ([61d6838](https://github.com/inneropen/marvin-cli/commit/61d6838c79c9a6f93edc19d1bbd0cb1c410fffa2))
* global structured error output matching --json/--yaml/--csv flags; slug normalization ([9b77358](https://github.com/inneropen/marvin-cli/commit/9b7735844a3b39b2dc8c3a1ba4af61bfb3b8da4e))
* machine-mode errors to stdout (json/yaml/csv all pipe cleanly to jq/yq) ([4fdd3b6](https://github.com/inneropen/marvin-cli/commit/4fdd3b6f732bda2a5a731144261b7ce899c4810a))
* Properly type column specs and fix collection <slug> entries shape ([75ee703](https://github.com/inneropen/marvin-cli/commit/75ee703ff84df65382e0e32544ce2e0f15b30af8))
* **quality:** Pin SDK version and add token validation (LOW priority) ([cbd1579](https://github.com/inneropen/marvin-cli/commit/cbd157941119c4fbed3ad604d4a51a41fa804fc9)), closes [#11](https://github.com/inneropen/marvin-cli/issues/11) [#12](https://github.com/inneropen/marvin-cli/issues/12) [#4](https://github.com/inneropen/marvin-cli/issues/4) [#13](https://github.com/inneropen/marvin-cli/issues/13)
* **release:** parse gitmoji-prefixed commit subjects ([da9ee93](https://github.com/inneropen/marvin-cli/commit/da9ee933bfd2f4a852915e91a53255a75a3e27f4))
* Render single items as table rows, not raw JSON objects ([8bf2e8b](https://github.com/inneropen/marvin-cli/commit/8bf2e8bf80c7f2ac41bb0cd414266338bceab894))
* replace raw fetch in health command with SDK AppModule; fix schema type errors ([57103e9](https://github.com/inneropen/marvin-cli/commit/57103e9ce543dab0b4d66a87603678240edc2ec7))
* Return empty array instead of [null] when slug not found ([96cdb88](https://github.com/inneropen/marvin-cli/commit/96cdb88eb5deccfb71e8875d544a6f5800ed9ece))
* **security:** Add input validation and fix error handling (MEDIUM priority) ([f1cc4d6](https://github.com/inneropen/marvin-cli/commit/f1cc4d6c5c44e19047d95743ca11c80a2c3b863d))
* **security:** Eliminate critical credential exposure vulnerabilities ([a96a86a](https://github.com/inneropen/marvin-cli/commit/a96a86a4c7f4238828a14b6cbe05160daf5e0543)), closes [HI#priority](https://github.com/HI/issues/priority)
* Update marvin-sdk dependency to next.20 with renderers rename ([fe591f6](https://github.com/inneropen/marvin-cli/commit/fe591f687e79665f6ae4728bef8d09ea9e4d8ceb))
* Use PUBLISHING_TOKEN parameter name ([1596319](https://github.com/inneropen/marvin-cli/commit/15963195450f0f2658d169abc55b44b10dc16db5))


### Features

* Add publish entry-types command and update platform entry-types ([a11126b](https://github.com/inneropen/marvin-cli/commit/a11126be875fcd1d38286c8494112cc4f43c170d))
* Add workspace export command ([b6bce79](https://github.com/inneropen/marvin-cli/commit/b6bce79b592e36f556984b53d409b589604a74f8))
* Auth-aware CLI — site-token login, command visibility, credential precedence ([34dce56](https://github.com/inneropen/marvin-cli/commit/34dce565073f05742d5edac2dae6437aa89bbe58))
* centralized table-schemas.ts — single source of truth for column specs, typed against SDK schema ([a671164](https://github.com/inneropen/marvin-cli/commit/a671164bea234aa2bd06ec0f118bb7b5e52e60ae))
* cover all backend endpoints in the CLI ([99d9801](https://github.com/inneropen/marvin-cli/commit/99d98013722ae4306192c0ff93481ce7ef6e6045))
* fill all CLI gaps — secrets, variables, email-subscriptions, events, webhook logs, workspace import/prefs, entry-type write ops, entry collection ops ([650b265](https://github.com/inneropen/marvin-cli/commit/650b26550d6a67f937c5dc397e5363d45c8211d8))
* fill CLI gaps — secrets, variables, email-subscriptions, events, webhook logs, workspace import/prefs, entry-type write ops, entry collection membership ([59ec311](https://github.com/inneropen/marvin-cli/commit/59ec3110a89430952ac287dfd25e4ed43c2ffcc2))
* Persist apiUrl in credentials, consistent empty output across all modes ([97a27f0](https://github.com/inneropen/marvin-cli/commit/97a27f0fca9b5e00b4ecb9c2eb90c8f9d18b626e))
* Rename publish entry-types → publish renderers, add --all flag ([fdb6ba8](https://github.com/inneropen/marvin-cli/commit/fdb6ba8e040a4981cd12e9b6eadec2e7cf7594b1))

# [2.6.0-next.23](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.22...v2.6.0-next.23) (2026-07-18)


### Bug Fixes

* **release:** parse gitmoji-prefixed commit subjects ([da9ee93](https://github.com/inneropen/marvin-cli/commit/da9ee933bfd2f4a852915e91a53255a75a3e27f4))


### Features

* cover all backend endpoints in the CLI ([99d9801](https://github.com/inneropen/marvin-cli/commit/99d98013722ae4306192c0ff93481ce7ef6e6045))

# [2.6.0-next.22](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.21...v2.6.0-next.22) (2026-07-16)


### Features

* centralized table-schemas.ts — single source of truth for column specs, typed against SDK schema ([a671164](https://github.com/inneropen/marvin-cli/commit/a671164bea234aa2bd06ec0f118bb7b5e52e60ae))

# [2.6.0-next.21](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.20...v2.6.0-next.21) (2026-07-16)


### Bug Fixes

* getOutputMode + handleCommandError across all 16 command files; fix camelCase column specs ([61d6838](https://github.com/inneropen/marvin-cli/commit/61d6838c79c9a6f93edc19d1bbd0cb1c410fffa2))

# [2.6.0-next.20](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.19...v2.6.0-next.20) (2026-07-16)


### Bug Fixes

* entry-types list — renderingJson/capabilitiesJson field names, add isSystem, empty when null ([ea2722c](https://github.com/inneropen/marvin-cli/commit/ea2722ca22f5dec4ad537359f310525f259cb41f))

# [2.6.0-next.19](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.18...v2.6.0-next.19) (2026-07-16)


### Bug Fixes

* camelCase column specs in email-subscriptions list; default recipient_type to admins ([7b1d3d7](https://github.com/inneropen/marvin-cli/commit/7b1d3d7f6a5badbd51e283e3421e00ef8930706f))

# [2.6.0-next.18](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.17...v2.6.0-next.18) (2026-07-16)


### Bug Fixes

* machine-mode errors to stdout (json/yaml/csv all pipe cleanly to jq/yq) ([4fdd3b6](https://github.com/inneropen/marvin-cli/commit/4fdd3b6f732bda2a5a731144261b7ce899c4810a))

# [2.6.0-next.17](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.16...v2.6.0-next.17) (2026-07-16)


### Bug Fixes

* global structured error output matching --json/--yaml/--csv flags; slug normalization ([9b77358](https://github.com/inneropen/marvin-cli/commit/9b7735844a3b39b2dc8c3a1ba4af61bfb3b8da4e))
* Properly type column specs and fix collection <slug> entries shape ([75ee703](https://github.com/inneropen/marvin-cli/commit/75ee703ff84df65382e0e32544ce2e0f15b30af8))
* replace raw fetch in health command with SDK AppModule; fix schema type errors ([57103e9](https://github.com/inneropen/marvin-cli/commit/57103e9ce543dab0b4d66a87603678240edc2ec7))


### Features

* fill all CLI gaps — secrets, variables, email-subscriptions, events, webhook logs, workspace import/prefs, entry-type write ops, entry collection ops ([650b265](https://github.com/inneropen/marvin-cli/commit/650b26550d6a67f937c5dc397e5363d45c8211d8))
* fill CLI gaps — secrets, variables, email-subscriptions, events, webhook logs, workspace import/prefs, entry-type write ops, entry collection membership ([59ec311](https://github.com/inneropen/marvin-cli/commit/59ec3110a89430952ac287dfd25e4ed43c2ffcc2))

# [2.6.0-next.16](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.15...v2.6.0-next.16) (2026-07-14)


### Bug Fixes

* Render single items as table rows, not raw JSON objects ([8bf2e8b](https://github.com/inneropen/marvin-cli/commit/8bf2e8bf80c7f2ac41bb0cd414266338bceab894))

# [2.6.0-next.15](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.14...v2.6.0-next.15) (2026-07-14)


### Features

* Persist apiUrl in credentials, consistent empty output across all modes ([97a27f0](https://github.com/inneropen/marvin-cli/commit/97a27f0fca9b5e00b4ecb9c2eb90c8f9d18b626e))

# [2.6.0-next.14](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.13...v2.6.0-next.14) (2026-07-14)


### Features

* Auth-aware CLI — site-token login, command visibility, credential precedence ([34dce56](https://github.com/inneropen/marvin-cli/commit/34dce565073f05742d5edac2dae6437aa89bbe58))

# [2.6.0-next.13](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.12...v2.6.0-next.13) (2026-07-14)


### Bug Fixes

* Return empty array instead of [null] when slug not found ([96cdb88](https://github.com/inneropen/marvin-cli/commit/96cdb88eb5deccfb71e8875d544a6f5800ed9ece))

# [2.6.0-next.12](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.11...v2.6.0-next.12) (2026-07-12)


### Bug Fixes

* Update marvin-sdk dependency to next.20 with renderers rename ([fe591f6](https://github.com/inneropen/marvin-cli/commit/fe591f687e79665f6ae4728bef8d09ea9e4d8ceb))


### Features

* Add publish entry-types command and update platform entry-types ([a11126b](https://github.com/inneropen/marvin-cli/commit/a11126be875fcd1d38286c8494112cc4f43c170d))
* Rename publish entry-types → publish renderers, add --all flag ([fdb6ba8](https://github.com/inneropen/marvin-cli/commit/fdb6ba8e040a4981cd12e9b6eadec2e7cf7594b1))

# [2.6.0-next.11](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.10...v2.6.0-next.11) (2026-07-11)


### Bug Fixes

* Add null check for collection.get() return value ([d362859](https://github.com/inneropen/marvin-cli/commit/d36285996b315c7d4e18433b99cf5025853cfab7))


### Features

* Add workspace export command ([b6bce79](https://github.com/inneropen/marvin-cli/commit/b6bce79b592e36f556984b53d409b589604a74f8))

# [2.6.0-next.10](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.9...v2.6.0-next.10) (2026-07-11)


### Bug Fixes

* **quality:** Pin SDK version and add token validation (LOW priority) ([cbd1579](https://github.com/inneropen/marvin-cli/commit/cbd157941119c4fbed3ad604d4a51a41fa804fc9)), closes [#11](https://github.com/inneropen/marvin-cli/issues/11) [#12](https://github.com/inneropen/marvin-cli/issues/12) [#4](https://github.com/inneropen/marvin-cli/issues/4) [#13](https://github.com/inneropen/marvin-cli/issues/13)

# [2.6.0-next.9](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.8...v2.6.0-next.9) (2026-07-11)


### Bug Fixes

* **security:** Add input validation and fix error handling (MEDIUM priority) ([f1cc4d6](https://github.com/inneropen/marvin-cli/commit/f1cc4d6c5c44e19047d95743ca11c80a2c3b863d))

# [2.6.0-next.8](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.7...v2.6.0-next.8) (2026-07-11)


### Bug Fixes

* **security:** Eliminate critical credential exposure vulnerabilities ([a96a86a](https://github.com/inneropen/marvin-cli/commit/a96a86a4c7f4238828a14b6cbe05160daf5e0543)), closes [HI#priority](https://github.com/HI/issues/priority)

# [2.6.0-next.7](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.6...v2.6.0-next.7) (2026-07-10)


### Bug Fixes

* Use PUBLISHING_TOKEN parameter name ([1596319](https://github.com/inneropen/marvin-cli/commit/15963195450f0f2658d169abc55b44b10dc16db5))

# [2.6.0-next.6](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.5...v2.6.0-next.6) (2026-07-10)


### Bug Fixes

* Map INNEROPEN_IO_TOKEN to GITHUB_TOKEN parameter ([7f96be8](https://github.com/inneropen/marvin-cli/commit/7f96be883566fa00ee995e02b2846d5fa0825679))

# [2.6.0-next.5](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.4...v2.6.0-next.5) (2026-07-10)


### Features

* Add automatic publishing to inneropen.io ([4170b64](https://github.com/inneropen/marvin-cli/commit/4170b6479a97daa1bd9a83145df3e7f2ce205c76))

# [2.6.0-next.4](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.3...v2.6.0-next.4) (2026-07-10)


### Bug Fixes

* Adding deps to develop ([8a4fb5e](https://github.com/inneropen/marvin-cli/commit/8a4fb5ed2c35d568e4fc50b2720ab2375b865546))


### Features

* Add Forms module to Platform CLI ([d5f52ba](https://github.com/inneropen/marvin-cli/commit/d5f52bad7ec1766ef3531f6026f03945a24bb449))
* Add scheduled-tasks commands to platform CLI ([269523b](https://github.com/inneropen/marvin-cli/commit/269523b259e6161a5df11d755194792b6dc46fa5))

# [2.6.0-next.3](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.2...v2.6.0-next.3) (2026-07-10)


### Bug Fixes

* Update email templates commands to match CLI patterns and fix type errors ([0153166](https://github.com/inneropen/marvin-cli/commit/01531668691cc60f1610c728fe46c3594b79ca96))


### Features

* Add email templates commands to marvin-cli ([709097b](https://github.com/inneropen/marvin-cli/commit/709097b96aa8c38f6bfd4881286fb5e646a7c65e))

# [2.6.0-next.2](https://github.com/inneropen/marvin-cli/compare/v2.6.0-next.1...v2.6.0-next.2) (2026-07-09)


### Bug Fixes

* Call toJSON() on Collection objects before rendering ([c0942e6](https://github.com/inneropen/marvin-cli/commit/c0942e6d7d5ad56dda074c0bc411bebbea2cc6e7))
* Complete error handling migration in auth commands ([709ebce](https://github.com/inneropen/marvin-cli/commit/709ebce160f8af887e022f940ee18244d5749d4f))
* Correct SDK dependency format in CI workflows ([eeb2909](https://github.com/inneropen/marvin-cli/commit/eeb2909c539cb1386bf3b3cad271819c079a3ad6))
* Update error imports and collection entries display ([91da5ea](https://github.com/inneropen/marvin-cli/commit/91da5ea5a129b30c2b2f482c28a3de313a3661bf))
* Update GitHub Actions workflows to use published SDK ([f9e7c15](https://github.com/inneropen/marvin-cli/commit/f9e7c152d619a8c624fa0714ffc8f3cd22d6b87e))
* Use correct dist-tag format in CI workflows ([42fc506](https://github.com/inneropen/marvin-cli/commit/42fc506af94f33baf9422c1101f38600e1ab0ff8))


### Features

* Add collection entries and reorder commands ([1f63093](https://github.com/inneropen/marvin-cli/commit/1f630939e343535501162d87c52cb3d8376c4e58))
* Add comprehensive error handling for CLI commands ([b0f154b](https://github.com/inneropen/marvin-cli/commit/b0f154b13c04430609df410821b9c481dbd5dc65))
* Add event-log commands to Platform CLI ([c53b38a](https://github.com/inneropen/marvin-cli/commit/c53b38ad8eca2a9d0313467919b7ae737225bd6c))
* Add order column to collection-entries command output ([728fca3](https://github.com/inneropen/marvin-cli/commit/728fca38ff97685bd0ebf38506d07bee1d1416ec))
* Apply error handling to auth commands ([ce20a21](https://github.com/inneropen/marvin-cli/commit/ce20a2194f80117b002162912289e3b84f778ca8))

# [2.6.0-next.1](https://github.com/inneropen/marvin-cli/compare/v2.5.7...v2.6.0-next.1) (2026-07-08)


### Bug Fixes

* Add npm-production environment to release workflow ([c00de05](https://github.com/inneropen/marvin-cli/commit/c00de050fc79ae71d888a7c97fb1c58d1a180a96))
* Update Node.js version to 22.14 in release workflow ([d7247ed](https://github.com/inneropen/marvin-cli/commit/d7247ed92540196c9b529f08ca93b96ad333229f))


### Features

* Add semantic-release automation ([5f199fa](https://github.com/inneropen/marvin-cli/commit/5f199faba7dc72d8caa2800fba75f7200ade118b))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.6.0] - 2026-07-11

### 🔒 Security

**CRITICAL - Credential Exposure Eliminated (4 issues fixed)**

- **Fixed:** Passwords visible in shell history
  - `marvin user change-password` now uses secure interactive prompts
  - Passwords entered with hidden input (no echo)
  - Password confirmation prevents typos
  - No shell history or process listing exposure

- **Fixed:** Tokens visible in shell history and process listings
  - `marvin workspace token` now uses secure prompts or stdin
  - Removed positional token argument
  - Added `--from-stdin` flag for automation
  - No credential exposure in `ps aux` or shell history

- **Fixed:** Tokens logged to stdout in CI/CD environments
  - Created token masking utilities
  - Tokens shown in full only in interactive TTY sessions
  - Automatically masked in CI/CD logs (format: `site****xyz`)
  - Warning displayed when tokens are masked

- **Fixed:** Broken atomic write in credentials manager
  - Fixed non-atomic `writeFileSync` bug
  - Now uses `renameSync()` for true atomic operations
  - Prevents credential corruption on crash/interrupt
  - Temp file in same directory for atomic guarantee

**MEDIUM - Input Validation & Error Handling (6 issues fixed)**

- **Added:** Path validation on `--file` option
  - Validates file exists before reading
  - Warns when reading from sensitive paths (SSH keys, credentials, etc.)
  - Protection against reading `/etc/`, `~/.ssh/`, `~/.aws/`

- **Added:** JSON object validation
  - Validates input is an object (not array/primitive/null)
  - Defense-in-depth validation at CLI layer
  - Clear error messages with examples

- **Added:** Email validation (RFC 5322)
  - Validates email format before sending invites
  - Consistent with SDK email validation
  - Prevents invalid email API errors

- **Fixed:** Inconsistent `process.exit` usage (13 occurrences)
  - Replaced `process.exit(1)` with graceful shutdown
  - Allows cleanup handlers to execute
  - Prevents data loss on error

- **Added:** API URL validation (SSRF prevention)
  - Validates protocol (http/https only)
  - Warns on HTTP for non-localhost
  - Warns on private IP ranges

- **Removed:** `--user-token` flag for security
  - Flag was never functional
  - If implemented, would expose tokens in shell history
  - Use `MARVIN_USER_TOKEN` environment variable instead
  - Updated error messages with clear instructions

**LOW - Quality & Best Practices (5 issues fixed)**

- **Fixed:** SDK dependency pinned to stable version
  - Changed from `"develop"` branch to `"^2.0.1"`
  - Provides supply chain predictability
  - Allows semver patch/minor updates

- **Added:** Login token validation
  - Tokens validated before saving
  - Calls API to verify token works
  - Prevents saving invalid/expired tokens
  - Better user experience with immediate feedback

- **Fixed:** Directory and file permissions (already fixed in credentials manager)
  - Credentials directory: `0700` (user-only access)
  - Credentials file: `0600` (user read/write only)

- **Fixed:** `parseInt` radix parameter (2 occurrences)
  - Added explicit radix (base 10) to prevent parsing issues

- **Verified:** `dist/` not in git (already in `.gitignore`)

### ⚠️ BREAKING CHANGES

**1. Password Change Command**

```bash
# OLD (v2.5.x) - REMOVED
marvin user change-password --current old --new new

# NEW (v2.6.0) - SECURE
marvin user change-password  # prompts interactively
```

**2. Workspace Token Command**

```bash
# OLD (v2.5.x) - REMOVED
marvin workspace token <site-token>

# NEW (v2.6.0) - SECURE
marvin workspace token  # prompts interactively
# or
echo "$SITE_TOKEN" | marvin workspace token --from-stdin
```

**3. User Token Authentication**

```bash
# OLD (v2.5.x) - REMOVED (never worked)
marvin platform entries list --user-token "$USER_TOKEN"

# NEW (v2.6.0) - USE ENVIRONMENT VARIABLE
export MARVIN_USER_TOKEN="$USER_TOKEN"
marvin platform entries list
# or
marvin login  # save credentials
```

See [MIGRATION.md](MIGRATION.md) for complete migration guide.

### 📦 New Utilities

- `src/shared/prompt.ts` - Secure input prompting utilities
- `src/shared/security.ts` - Token masking functions
- `src/shared/validation.ts` - Comprehensive input validation

### 📚 Documentation

- Added [MIGRATION.md](MIGRATION.md) - Migration guide for v2.6.0
- Added [SECURITY.md](SECURITY.md) - Security best practices and features
- Added [SECURITY_AUDIT_COMPLETE.md](SECURITY_AUDIT_COMPLETE.md) - Complete audit report
- Added [SECURITY_FIXES_CRITICAL.md](SECURITY_FIXES_CRITICAL.md) - Critical fixes documentation
- Added [SECURITY_FIXES_MEDIUM.md](SECURITY_FIXES_MEDIUM.md) - Medium fixes documentation
- Added [SECURITY_FIXES_LOW.md](SECURITY_FIXES_LOW.md) - Low fixes documentation
- Updated [README.md](README.md) - Security features and examples

### 📊 Security Metrics

- **Issues Fixed:** 15 out of 17 (88% resolution)
- **Risk Reduction:** HIGH → LOW
- **Files Changed:** 21 (7 new, 14 modified)
- **Lines Added:** ~2,200
- **Security Posture:** Enterprise-grade

### 🔗 Commits

- `cbd1579` - fix(quality): Pin SDK version and add token validation (LOW priority)
- `f1cc4d6` - fix(security): Add input validation and fix error handling (MEDIUM priority)
- `a96a86a` - fix(security): Eliminate critical credential exposure vulnerabilities

---

## [1.1.0] - 2026-07-07

### ✨ Added
- **API Clients Commands** - Manage publishing API tokens via Platform API
  - `marvin platform api-clients list` - List all API clients
  - `marvin platform api-clients get <id>` - Get API client details
  - `marvin platform api-clients create` - Create new API client (returns token)
  - `marvin platform api-clients update <id>` - Update API client metadata
  - `marvin platform api-clients delete <id>` - Delete API client
  - `marvin platform api-clients rotate-token <id>` - Generate new token
  - `marvin platform api-clients preview <id>` - Preview token metadata (NEW)

- **Workspace Members Commands** - Manage workspace members and roles
  - `marvin platform workspace-members list <workspace-id>` - List workspace members
  - `marvin platform workspace-members get <workspace-id> <user-id>` - Get member details
  - `marvin platform workspace-members add <workspace-id>` - Add user to workspace
  - `marvin platform workspace-members update-role <workspace-id> <user-id>` - Update member role
  - `marvin platform workspace-members remove <workspace-id> <user-id>` - Remove member

### 🐛 Fixed
- Health check endpoint updated to `/api/app/health` (was `/health`)

### 🔧 Changed
- Updated SDK dependency to `^1.3.0` for workspace members support
- Platform commands now use generated OpenAPI types from SDK

### 📊 Statistics
- Total commands: 47 (was 41)
- Platform API commands: 34 (was 28)
- Publishing API commands: 11 (unchanged)
- System commands: 2 (unchanged)

## [1.0.3] - 2026-07-06

### 🎉 Initial public release
- Publishing API commands (read-only)
- Platform API commands (CRUD)
- Backward compatible root-level aliases
- Credential management with login/logout
- Zero direct HTTP calls (all via SDK)

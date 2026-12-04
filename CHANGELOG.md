## [2.0.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v2.0.0...v2.0.1) (2026-12-04)


### Bug Fixes

* **build:** keep react subpath imports external ([145746c](https://github.com/adrianomaringolo/buildgrid-ui/commit/145746c093f1b940bda5d201242df8aac666c76c))

# [2.0.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.23...v2.0.0) (2026-12-03)


* feat(date-picker)!: allow typing dates and picking month and year ([5a31b5c](https://github.com/adrianomaringolo/buildgrid-ui/commit/5a31b5c6f9c8678ffa3d6af77db564ee1bbedddc))


### BREAKING CHANGES

* the DatePicker trigger button is now a text input with a
calendar button. className applies to the wrapper, buttonVariant to the
calendar button, the default placeholder is the date format, and the
popover closes after a day is selected.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>

## [1.22.23](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.22...v1.22.23) (2026-06-10)


### Bug Fixes

* **storybook:** add dark mode theme switcher and dark mode tab styles ([de35653](https://github.com/adrianomaringolo/buildgrid-ui/commit/de35653bed1de9651be8743f808ccbb9bac108a2))

## [1.22.22](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.21...v1.22.22) (2026-06-10)


### Bug Fixes

* **tabs:** replace Radix UI with native accessible implementation ([aa77b6d](https://github.com/adrianomaringolo/buildgrid-ui/commit/aa77b6dc4e730979b2bb6cab3aac6d0d576ce61d))

## [1.22.21](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.20...v1.22.21) (2026-05-20)


### Bug Fixes

* **ci:** remove --omit=optional from npm ci in deploy workflow ([e7c3000](https://github.com/adrianomaringolo/buildgrid-ui/commit/e7c300003bbcee08c5f6f4fdeb80b85ca0353cad))

## [1.22.20](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.19...v1.22.20) (2026-05-20)


### Bug Fixes

* **website:** replace React.useState with useState in button-group.mdx ([765de72](https://github.com/adrianomaringolo/buildgrid-ui/commit/765de72077084175ef663d4cb499c120d8a61ce8))

## [1.22.19](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.18...v1.22.19) (2026-05-20)


### Bug Fixes

* **ci:** regenerate website package-lock.json on Linux to fix npm ci sync error ([53ebd70](https://github.com/adrianomaringolo/buildgrid-ui/commit/53ebd702b7a717fe7bee993b9686f01bbbc0634d))

## [1.22.18](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.17...v1.22.18) (2026-05-20)


### Bug Fixes

* **ci:** exchange OIDC token manually for npm Trusted Publisher auth ([ef27eb1](https://github.com/adrianomaringolo/buildgrid-ui/commit/ef27eb18087fb4f01bafdaf06f466c4d83e6db3e))

## [1.22.17](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.16...v1.22.17) (2026-05-20)


### Bug Fixes

* **ci:** restore registry-url and clear NODE_AUTH_TOKEN for OIDC publish ([4aecdc0](https://github.com/adrianomaringolo/buildgrid-ui/commit/4aecdc0e6b213aec188f022e2eddbda0e9fc380b))

## [1.22.16](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.15...v1.22.16) (2026-05-20)


### Bug Fixes

* upgrade @types/node to v25 and update lockfile ([700f9b0](https://github.com/adrianomaringolo/buildgrid-ui/commit/700f9b0c60f27799423fab2bbdd065d8c23c60a8))

## [1.22.15](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.14...v1.22.15) (2026-05-20)


### Bug Fixes

* **ci:** remove registry-url from setup-node to unblock npm OIDC auth ([4799c90](https://github.com/adrianomaringolo/buildgrid-ui/commit/4799c9069191476351021c12aece247473258e10))

## [1.22.14](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.13...v1.22.14) (2026-05-20)


### Bug Fixes

* **ts:** update tsconfig for TypeScript 5.x compatibility ([be48d2d](https://github.com/adrianomaringolo/buildgrid-ui/commit/be48d2d8b16e66c156d02ccb7f2e7f073c7a0be7))

## [1.22.13](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.12...v1.22.13) (2026-05-20)


### Bug Fixes

* upgrade typescript to 6.0.3 and tailwindcss to 4.3.0 ([d87e3c7](https://github.com/adrianomaringolo/buildgrid-ui/commit/d87e3c7c303fc58f28f97503b46730e16bc37337))

## [1.22.12](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.11...v1.22.12) (2026-05-20)


### Bug Fixes

* update radix-ui alert-dialog, aspect-ratio, and avatar deps ([bc2a81f](https://github.com/adrianomaringolo/buildgrid-ui/commit/bc2a81faa904aa4120b5a8f2df4bb4529e0d4d1d))

## [1.22.11](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.10...v1.22.11) (2026-05-20)


### Bug Fixes

* bump @radix-ui/react-accordion to ^1.2.12 ([c9a62a7](https://github.com/adrianomaringolo/buildgrid-ui/commit/c9a62a7b2d51ddf5119f0e2ed227abfde601531c))

## [1.22.10](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.9...v1.22.10) (2026-05-19)


### Bug Fixes

* **ci:** accept any 2xx status for npm OIDC exchange check ([1fbefc9](https://github.com/adrianomaringolo/buildgrid-ui/commit/1fbefc9b5d34d6d582eedcabf751774d5f347e61))
* **ci:** improve OIDC token exchange error handling in release workflow ([3bac1f3](https://github.com/adrianomaringolo/buildgrid-ui/commit/3bac1f3b8aa75ed2dda2d7163c3a80ef3a6f33ea))
* **ci:** use npm Trusted Publisher OIDC token exchange endpoint ([bb81c77](https://github.com/adrianomaringolo/buildgrid-ui/commit/bb81c77d2f9674ecaf4b1db0dee575c04c392b25))

## [1.22.9](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.8...v1.22.9) (2026-05-19)


### Bug Fixes

* use OIDC token for npm publish in release workflow ([ea76149](https://github.com/adrianomaringolo/buildgrid-ui/commit/ea7614942c0b37f8b983bd01a42c4d6dc546abb7))

## [1.22.8](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.7...v1.22.8) (2026-05-19)


### Bug Fixes

* use exec plugin for npm publish with provenance ([6bbf2fc](https://github.com/adrianomaringolo/buildgrid-ui/commit/6bbf2fc76958cc2cf7dc61b7a0a21b5e31bd86d8))

## [1.22.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.6...v1.22.7) (2026-05-19)


### Bug Fixes

* move npm provenance config from semantic-release to .npmrc ([5e1d12a](https://github.com/adrianomaringolo/buildgrid-ui/commit/5e1d12aa57c9f0a0c93efdd003515a70e96db287))

## [1.22.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.5...v1.22.6) (2026-05-19)


### Bug Fixes

* update radix-ui components and date-fns to latest versions ([111a61e](https://github.com/adrianomaringolo/buildgrid-ui/commit/111a61eea09cf9547595fef718f469d541ed1efc))

## [1.22.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.4...v1.22.5) (2026-05-19)


### Bug Fixes

* **ci:** pin release checkout to main branch ([d1b2431](https://github.com/adrianomaringolo/buildgrid-ui/commit/d1b243134561ea0e46533aff9d424cccde1035e1))

## [1.22.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.3...v1.22.4) (2026-05-19)


### Bug Fixes

* add new Radix UI component dependencies ([7918611](https://github.com/adrianomaringolo/buildgrid-ui/commit/7918611f1531416fd60ba0bbf7065fa0065c72b7))

## [1.22.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.2...v1.22.3) (2026-05-19)


### Bug Fixes

* **menubar:** add explicit TypeScript types to re-exported components ([72f96d9](https://github.com/adrianomaringolo/buildgrid-ui/commit/72f96d944b0d962e1a9f6412424e00e16e8b7553))

## [1.22.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.1...v1.22.2) (2026-05-19)


### Bug Fixes

* updating docs ([afb510e](https://github.com/adrianomaringolo/buildgrid-ui/commit/afb510e6ada806e77ff356daaaf5b4dad87ad765))

## [1.22.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.22.0...v1.22.1) (2026-05-19)


### Bug Fixes

* **wizard:** add Wizard block with progress stepper and useWizard hook ([68ae0f4](https://github.com/adrianomaringolo/buildgrid-ui/commit/68ae0f49323b9dfd32ccc41f105c5c75bbf92159))

# [1.22.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.21.0...v1.22.0) (2026-05-15)


### Features

* **components:** add 13 new shadcn-parity components with stories and tests ([8c975c4](https://github.com/adrianomaringolo/buildgrid-ui/commit/8c975c4d4674fb48e423167568faed95ba5cedbd))

# [1.21.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.20.0...v1.21.0) (2026-05-15)


### Bug Fixes

* **alert:** add dark mode support and per-variant stories ([8995786](https://github.com/adrianomaringolo/buildgrid-ui/commit/8995786956a87ef8ae8bf241d9f0a625afd5d206))


### Features

* **components:** add 13 new shadcn-parity components with stories and tests ([8ffa450](https://github.com/adrianomaringolo/buildgrid-ui/commit/8ffa450291f51210055e6d62edbf2de7d376d996))

# [1.20.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.7...v1.20.0) (2026-05-13)


### Features

* **blocks:** add MultiSelectList component with shift-click range support ([fb18710](https://github.com/adrianomaringolo/buildgrid-ui/commit/fb1871022167950dface2492f93abb56d3cec9b6))

## [1.19.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.6...v1.19.7) (2026-05-12)


### Bug Fixes

* cast toast object to SoonerToast type ([c910396](https://github.com/adrianomaringolo/buildgrid-ui/commit/c910396fcd8f88af64ae3326a88fa3951ed20251))

## [1.19.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.5...v1.19.6) (2026-05-12)


### Bug Fixes

* **update:** bump dependencies to latest versions ([4f6bf71](https://github.com/adrianomaringolo/buildgrid-ui/commit/4f6bf717ecc0430f08d66b46f707827b2ded34e8))

## [1.19.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.4...v1.19.5) (2026-05-12)


### Bug Fixes

* **alert:** add tip variant and multi-message navigation ([91d3d80](https://github.com/adrianomaringolo/buildgrid-ui/commit/91d3d80ccd3b2bf72f4383db16daf89ccf554675))
* **ci:** update package-lock.json ([1a9a0fd](https://github.com/adrianomaringolo/buildgrid-ui/commit/1a9a0fd6246ddb7d90e2b21aa0eb0edb6ea3465f))
* **ci:** updating packages ([4c1e883](https://github.com/adrianomaringolo/buildgrid-ui/commit/4c1e883a568ea7e15fdf452662563077c2baebbe))
* **ci:** upgrade Node.js version to 22 in release workflow ([d72be94](https://github.com/adrianomaringolo/buildgrid-ui/commit/d72be94951c26cd2f63c73cc318d280f20c3e922))
* **ci:** upgrade semantic-release and commitlint dependencies ([3bf2175](https://github.com/adrianomaringolo/buildgrid-ui/commit/3bf217594847bfdd3727ac2d8b8d46417870261a))
* improve gh actions release ([a09ff80](https://github.com/adrianomaringolo/buildgrid-ui/commit/a09ff805c4d9193ad322d27aad557fbe3374cbec))
* remove registry-url from Node.js setup in release workflow ([644a60c](https://github.com/adrianomaringolo/buildgrid-ui/commit/644a60caf0f0b3bb9816f271935c9c2d61837821))

## [1.19.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.3...v1.19.4) (2026-03-02)


### Bug Fixes

* **paginated-items:** add server-side pagination and localization support ([01e11d9](https://github.com/adrianomaringolo/buildgrid-ui/commit/01e11d965168b12bce8693f42387db025eb08683))

## [1.19.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.2...v1.19.3) (2026-03-02)


### Bug Fixes

* **data-table:** add i18n labels prop and server-side pagination ([3a307b7](https://github.com/adrianomaringolo/buildgrid-ui/commit/3a307b7e1f6571b8bca136ef9d0a48b5ad977f54))

## [1.19.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.1...v1.19.2) (2026-03-01)


### Bug Fixes

* **style:** add explicit paddingLeft to SearchInput for consistency ([2ebab7c](https://github.com/adrianomaringolo/buildgrid-ui/commit/2ebab7c1608f3e1f10301aedefd68a18787e72aa))

## [1.19.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.19.0...v1.19.1) (2026-02-09)


### Bug Fixes

* **deps:** Update React peer dependencies to support v18 and v19 ([532bcaf](https://github.com/adrianomaringolo/buildgrid-ui/commit/532bcaf46fca7a4921c43a14d2269803c37cb05a))

# [1.19.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.18.0...v1.19.0) (2026-01-22)


### Features

* **automation:** Add release date tracking to version and stats updates ([fcabeec](https://github.com/adrianomaringolo/buildgrid-ui/commit/fcabeec912c20de65f92620c20390667741086bd))

# [1.18.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.17.3...v1.18.0) (2026-01-22)


### Features

* **components:** Add DatePicker component with calendar integration ([7763bb4](https://github.com/adrianomaringolo/buildgrid-ui/commit/7763bb44f4c488549a6cf6e8b7471837312d2fcb))

## [1.17.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.17.2...v1.17.3) (2026-01-22)


### Bug Fixes

* **components:** Enhance accordion component with comprehensive storybook stories ([24d6274](https://github.com/adrianomaringolo/buildgrid-ui/commit/24d62747f2f42f1566ff1cd905892d479ed8b355))

## [1.17.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.17.1...v1.17.2) (2026-01-22)


### Bug Fixes

* **components:** Enhance card component with comprehensive storybook stories ([bef0627](https://github.com/adrianomaringolo/buildgrid-ui/commit/bef0627fd54725e2832436f90dc6bfccc8b6f9a9))

## [1.17.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.17.0...v1.17.1) (2025-12-22)


### Bug Fixes

* **website:** Add comprehensive blocks, components, and utilities documentation pages ([47c322b](https://github.com/adrianomaringolo/buildgrid-ui/commit/47c322b0225107430db918ddf34edcf9fbfaf80d))

# [1.17.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.16.0...v1.17.0) (2025-12-20)


### Features

* **html-text-editor:** Add HTML sanitization with DOMPurify integration ([0bfac62](https://github.com/adrianomaringolo/buildgrid-ui/commit/0bfac6223b2bae891506197fe1c026d5eea3d8f0))

# [1.16.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.32...v1.16.0) (2025-12-20)


### Bug Fixes

* **blocks:** Export navigable-list component from blocks module ([8e5d8be](https://github.com/adrianomaringolo/buildgrid-ui/commit/8e5d8be47c1dceaddd00f5680f274cddde00fe63))


### Features

* **storybook:** Integrate Storybook into documentation and update build configuration ([6d164ce](https://github.com/adrianomaringolo/buildgrid-ui/commit/6d164ce5d26555a3df31ab918e9fca9074d34a5b))

## [1.15.32](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.31...v1.15.32) (2025-10-24)


### Bug Fixes

* Add support for controlled value prop ([46128c0](https://github.com/adrianomaringolo/buildgrid-ui/commit/46128c09a5f2fe50de13c62cbdbdfac54e5c4895))

## [1.15.31](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.30...v1.15.31) (2025-10-19)


### Bug Fixes

* **number-stepper:** Improve input handling and value management ([199b92d](https://github.com/adrianomaringolo/buildgrid-ui/commit/199b92daddde9c0a5d4704080c6c864f31dab689))

## [1.15.30](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.29...v1.15.30) (2025-09-12)


### Bug Fixes

* button props and pagination links ([24c8397](https://github.com/adrianomaringolo/buildgrid-ui/commit/24c8397a1e07068e75f8d29a2320f909303913bd))

## [1.15.29](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.28...v1.15.29) (2025-09-12)


### Bug Fixes

* create new collapsible component ([d587657](https://github.com/adrianomaringolo/buildgrid-ui/commit/d587657a4d6ea312e7fbc17347cb8265ada0ab5a))

## [1.15.28](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.27...v1.15.28) (2025-09-12)


### Bug Fixes

* minor style issue on adaptative input ([b4f569b](https://github.com/adrianomaringolo/buildgrid-ui/commit/b4f569b014e6ab238959f9f48652009df197c20c))

## [1.15.27](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.26...v1.15.27) (2025-09-08)


### Bug Fixes

* add Carousel component with stories and integration ([c0594ff](https://github.com/adrianomaringolo/buildgrid-ui/commit/c0594ff6709ef0cbf0aac815e9f129b16a095ac2))

## [1.15.26](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.25...v1.15.26) (2025-09-05)


### Bug Fixes

* refactor Card component to use function syntax and improve readability ([0e39f0a](https://github.com/adrianomaringolo/buildgrid-ui/commit/0e39f0ad87468b5d4691efb22cbaee715e70ce3d))

## [1.15.25](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.24...v1.15.25) (2025-09-02)


### Bug Fixes

* allow custom helperText prop in TagInput component ([fd7fa26](https://github.com/adrianomaringolo/buildgrid-ui/commit/fd7fa260a2ffddba846942c426e613f351bbeeac))

## [1.15.24](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.23...v1.15.24) (2025-09-02)


### Bug Fixes

* add helperText prop to TagInput component for better user guidance ([6a78fbe](https://github.com/adrianomaringolo/buildgrid-ui/commit/6a78fbe9376878a4c838f3cd7b92ff032ad4c775))

## [1.15.23](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.22...v1.15.23) (2025-09-02)


### Bug Fixes

* add TagInput component with initial value handling and stories ([6321517](https://github.com/adrianomaringolo/buildgrid-ui/commit/6321517e9d85fdf9dc151c7217dab84f002359c9))

## [1.15.22](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.21...v1.15.22) (2025-08-25)


### Bug Fixes

* enhance PaginationControls component with improved rendering and props handling ([0e3e524](https://github.com/adrianomaringolo/buildgrid-ui/commit/0e3e52497123eb3b09a8a9e88436fa4d895f5cae))

## [1.15.21](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.20...v1.15.21) (2025-08-21)


### Bug Fixes

* paginated items ([275d2f7](https://github.com/adrianomaringolo/buildgrid-ui/commit/275d2f7b8d8d19feb81f6393392ab071e8302fbf))

## [1.15.20](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.19...v1.15.20) (2025-08-18)


### Bug Fixes

* add FileUploadDropzone component with upload functionality and stories ([5e98874](https://github.com/adrianomaringolo/buildgrid-ui/commit/5e988741f7d4f2e9c4326488ba3617f169a9b6c9))

## [1.15.19](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.18...v1.15.19) (2025-08-16)


### Bug Fixes

* enhance Tabs component with size variants and improve storybook integration ([c8ab3b8](https://github.com/adrianomaringolo/buildgrid-ui/commit/c8ab3b8ebfa3eca6e326ac4064a3d32b9b40464f))

## [1.15.18](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.17...v1.15.18) (2025-08-14)


### Bug Fixes

* adding sheet export to index ([7a56601](https://github.com/adrianomaringolo/buildgrid-ui/commit/7a56601a922e2c951c50bfbcf2d6c9919625fe26))

## [1.15.17](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.16...v1.15.17) (2025-08-13)


### Bug Fixes

* update package versions and add new dependencies ([8ede205](https://github.com/adrianomaringolo/buildgrid-ui/commit/8ede205d4e04167cf13e81b991aeb0792571b2a3))

## [1.15.16](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.15...v1.15.16) (2025-08-12)


### Bug Fixes

* adding theme export for css ([5cfd246](https://github.com/adrianomaringolo/buildgrid-ui/commit/5cfd2463f78dca69ffcd1807cc7913452da10597))

## [1.15.15](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.14...v1.15.15) (2025-08-12)


### Bug Fixes

* adding css bundle file to dist ([b3be8ee](https://github.com/adrianomaringolo/buildgrid-ui/commit/b3be8eefe0581d8b536980d128c6ddca71022e97))

## [1.15.14](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.13...v1.15.14) (2025-08-12)


### Bug Fixes

* update tailwind ([dad89dc](https://github.com/adrianomaringolo/buildgrid-ui/commit/dad89dccfd81d0ee0e765d19bf34c5b7f4cdab07))

## [1.15.13](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.12...v1.15.13) (2025-08-11)


### Bug Fixes

* adding slider component and moving number-input to a block as number-stepper ([34b70a9](https://github.com/adrianomaringolo/buildgrid-ui/commit/34b70a9ab11b44328062bcf24ae878a6036b5435))

## [1.15.12](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.11...v1.15.12) (2025-08-09)


### Bug Fixes

* sooner lib version ([c256298](https://github.com/adrianomaringolo/buildgrid-ui/commit/c256298538647d0f36345a57216ebda27c3fbefd))

## [1.15.11](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.10...v1.15.11) (2025-08-09)


### Bug Fixes

* update tabs component from shadcn ([5730aee](https://github.com/adrianomaringolo/buildgrid-ui/commit/5730aee878468850644ad500fbeb676bc65f593b))

## [1.15.10](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.9...v1.15.10) (2025-08-05)


### Bug Fixes

* adding sidebarBody component for composition ([3a0ccc1](https://github.com/adrianomaringolo/buildgrid-ui/commit/3a0ccc11afa4a29e173ff488ea1b262264f8bef9))

## [1.15.9](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.8...v1.15.9) (2025-08-05)


### Bug Fixes

* improve sidebar to have directions and blockClickOutside ([954b087](https://github.com/adrianomaringolo/buildgrid-ui/commit/954b087a033e871b529f29bf9aac5a5c3b05e861))

## [1.15.8](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.7...v1.15.8) (2025-08-04)


### Bug Fixes

* export number-input component ([46a12ca](https://github.com/adrianomaringolo/buildgrid-ui/commit/46a12ca8c47d796e42b0a9480a3e16a6b1805178))

## [1.15.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.6...v1.15.7) (2025-08-04)


### Bug Fixes

* add number input component and testing in pre-push hook ([79f9ea2](https://github.com/adrianomaringolo/buildgrid-ui/commit/79f9ea2f15811561ecd93402b995a37c04a45ac2))

## [1.15.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.5...v1.15.6) (2025-08-03)


### Bug Fixes

* update tooltip radix version and colors ([470d166](https://github.com/adrianomaringolo/buildgrid-ui/commit/470d166b4bfab8f9e14dd17b406763c0b2e91df4))

## [1.15.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.4...v1.15.5) (2025-08-02)


### Bug Fixes

* change tooltip background color ([c6214b8](https://github.com/adrianomaringolo/buildgrid-ui/commit/c6214b887a3b4672d864678a1370caf957440e8b))

## [1.15.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.3...v1.15.4) (2025-07-31)


### Bug Fixes

* add showCloseButton and blockOutsideClick to useDialog hook ([de052a6](https://github.com/adrianomaringolo/buildgrid-ui/commit/de052a67e5c53eade5e82c7e26b78ac91ee644be))
* package-lock.json ([37da2ad](https://github.com/adrianomaringolo/buildgrid-ui/commit/37da2ad5b14c743e22bf77e8c4e255f0bab81b77))

## [1.15.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.2...v1.15.3) (2025-07-31)


### Bug Fixes

* new alert variants ([a31c9bb](https://github.com/adrianomaringolo/buildgrid-ui/commit/a31c9bb3f5e4218c16b93a5801f144feb79b9fd2))

## [1.15.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.1...v1.15.2) (2025-07-31)


### Bug Fixes

* adding alert component ([2580148](https://github.com/adrianomaringolo/buildgrid-ui/commit/2580148d42bb37ef336a82bd4162d6e8c7ea75b6))
* changing documentation config ([6ff8e0a](https://github.com/adrianomaringolo/buildgrid-ui/commit/6ff8e0a9b4b3d9cc0a95a25f550883a16b4beb44))

## [1.15.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.15.0...v1.15.1) (2025-07-18)


### Bug Fixes

* add custom icon className for useDialog ([dc2841e](https://github.com/adrianomaringolo/buildgrid-ui/commit/dc2841ecf5d05725465e29a3032c3b0c7694eb7c))

# [1.15.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.10...v1.15.0) (2025-07-05)


### Features

* add support for individual component imports ([6f2b23a](https://github.com/adrianomaringolo/buildgrid-ui/commit/6f2b23a2a90695a9b69bb9b557ac976fd3755158))

## [1.14.10](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.9...v1.14.10) (2025-07-05)


### Bug Fixes

* change vite config ([6c192bf](https://github.com/adrianomaringolo/buildgrid-ui/commit/6c192bfb7f011359fe4498d5c110198a3600837a))

## [1.14.9](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.8...v1.14.9) (2025-07-03)


### Bug Fixes

* change package.json ([853f673](https://github.com/adrianomaringolo/buildgrid-ui/commit/853f6736e9ec997250cefda3d7ee0d0c7e60a36a))

## [1.14.8](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.7...v1.14.8) (2025-07-03)


### Bug Fixes

* export options ([cf56c11](https://github.com/adrianomaringolo/buildgrid-ui/commit/cf56c11541955cbde61d95ac10d05b3eeefec0d8))

## [1.14.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.6...v1.14.7) (2025-07-02)


### Bug Fixes

* improving library configuration and build ([60cc053](https://github.com/adrianomaringolo/buildgrid-ui/commit/60cc053f9cc88d16085428735e91eac4eae7adb2))

## [1.14.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.5...v1.14.6) (2025-06-24)


### Bug Fixes

* enhance data table column configuration with alignment and className options ([e56a42a](https://github.com/adrianomaringolo/buildgrid-ui/commit/e56a42aa9e9ee6f866cba7ab2d62ebbe7299a234))

## [1.14.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.4...v1.14.5) (2025-06-16)


### Bug Fixes

* change data-table to use default skeleton ([0cfd7a8](https://github.com/adrianomaringolo/buildgrid-ui/commit/0cfd7a8348b3ef3b1e18aec29ff2e65252010eea))

## [1.14.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.3...v1.14.4) (2025-06-13)


### Bug Fixes

* adding activeFilters for data-table ([dc1947c](https://github.com/adrianomaringolo/buildgrid-ui/commit/dc1947c7ec938dcb5fcfdd3b88f39f783f23d034))

## [1.14.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.2...v1.14.3) (2025-06-13)


### Bug Fixes

* adding configuration props for data table ([c2948e3](https://github.com/adrianomaringolo/buildgrid-ui/commit/c2948e39ad8d667d84de8dbf19da59139e13c9ed))

## [1.14.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.1...v1.14.2) (2025-06-12)


### Bug Fixes

* adding replaceTemplateWithVariables string helper function ([b744075](https://github.com/adrianomaringolo/buildgrid-ui/commit/b744075826113109a04a85ed39c3364f482744a0))

## [1.14.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.14.0...v1.14.1) (2025-06-12)


### Bug Fixes

* pagination controls for paginated items block ([4424787](https://github.com/adrianomaringolo/buildgrid-ui/commit/4424787bf05ebc97be9c18d37c97f5201d5479fe))

# [1.14.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.13.1...v1.14.0) (2025-06-12)


### Features

* adding data-table block ([be7aedc](https://github.com/adrianomaringolo/buildgrid-ui/commit/be7aedc689823b62abecbf85c3f4357dbc69b47b))

## [1.13.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.13.0...v1.13.1) (2025-06-03)


### Bug Fixes

* separate shimmer animation styles for better readability ([a8a15d5](https://github.com/adrianomaringolo/buildgrid-ui/commit/a8a15d598c8aa49511513f32c7b6f5114ef987f1))

# [1.13.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.12.3...v1.13.0) (2025-06-03)


### Features

* add shimmer animation to Tailwind configuration ([cb0974e](https://github.com/adrianomaringolo/buildgrid-ui/commit/cb0974eb3dabda2e89690bff185fb873b70285a0))

## [1.12.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.12.2...v1.12.3) (2025-06-02)


### Bug Fixes

* update Skeleton component to use shimmer animation for loading state ([d1efdb5](https://github.com/adrianomaringolo/buildgrid-ui/commit/d1efdb5a1a9de86ed05cd2777e78030e4860aade))

## [1.12.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.12.1...v1.12.2) (2025-05-17)


### Bug Fixes

* simplify useEffect to always update data and reset current page ([a60de4a](https://github.com/adrianomaringolo/buildgrid-ui/commit/a60de4af991952dad12d073270f0e604806e50f2))

## [1.12.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.12.0...v1.12.1) (2025-05-17)


### Bug Fixes

* add useEffect to update data when originalData changes ([f0ba8a3](https://github.com/adrianomaringolo/buildgrid-ui/commit/f0ba8a38c19e85b6dd2c3a599c60f80589d00a1e))

# [1.12.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.7...v1.12.0) (2025-05-11)


### Features

* add clear selection functionality to Autocomplete component ([ba83c3b](https://github.com/adrianomaringolo/buildgrid-ui/commit/ba83c3bbb9e5690ca96081a5ceebbb87991cfd46))

## [1.11.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.6...v1.11.7) (2025-05-09)


### Bug Fixes

* update .gitignore for environment files and bump version to 1.11.6 ([2f4f155](https://github.com/adrianomaringolo/buildgrid-ui/commit/2f4f1551554a098cb0ae6cfaceab08b35f74e104))

## [1.11.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.5...v1.11.6) (2025-05-09)


### Bug Fixes

* change autocomplete to highlight selection in options ([ab124e4](https://github.com/adrianomaringolo/buildgrid-ui/commit/ab124e444a1284cf877ef03d904997e550077711))

## [1.11.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.4...v1.11.5) (2025-03-11)


### Bug Fixes

* add button types to htmlEditorArea ([f386098](https://github.com/adrianomaringolo/buildgrid-ui/commit/f386098fbc16820443d4a0d0a83dd80d68683194))
* font size select width ([b1c7de2](https://github.com/adrianomaringolo/buildgrid-ui/commit/b1c7de2994c84b1f24adc93f1e24475c7dbb4878))

## [1.11.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.4...v1.11.5) (2025-03-11)


### Bug Fixes

* add button types to htmlEditorArea ([f386098](https://github.com/adrianomaringolo/buildgrid-ui/commit/f386098fbc16820443d4a0d0a83dd80d68683194))

## [1.11.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.3...v1.11.4) (2025-02-25)


### Bug Fixes

* adding year mode for month navigator block ([8acc0b4](https://github.com/adrianomaringolo/buildgrid-ui/commit/8acc0b4eecc093f8b1d175c6e1a2541aa12742ce))

## [1.11.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.2...v1.11.3) (2025-02-10)


### Bug Fixes

* adding className and onChange to autocomplete ([487c3c9](https://github.com/adrianomaringolo/buildgrid-ui/commit/487c3c98badd98ddab1258586d9587e34ababe44))
* package-lock update ([a7509d6](https://github.com/adrianomaringolo/buildgrid-ui/commit/a7509d69e49e8a19ccdb62054f21d2f834a50a61))

## [1.11.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.1...v1.11.2) (2025-02-05)


### Bug Fixes

* change close button for toast size ([5e3f275](https://github.com/adrianomaringolo/buildgrid-ui/commit/5e3f275fded3d75f7347b73a2dd81e852e7a9a8d))

## [1.11.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.11.0...v1.11.1) (2025-02-05)


### Bug Fixes

* add default close button to toast messages ([df0a952](https://github.com/adrianomaringolo/buildgrid-ui/commit/df0a95243d2244332a4a5f61f1c88a558a2f0a33))

# [1.11.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.10.0...v1.11.0) (2025-02-03)


### Bug Fixes

* dialog confirm onclick method call ([a41abe3](https://github.com/adrianomaringolo/buildgrid-ui/commit/a41abe3441918654697f710e476919b30931bd51))


### Features

* add command component and story ([0c7370d](https://github.com/adrianomaringolo/buildgrid-ui/commit/0c7370d3bbc0ca0b6d43bebb1675434cc2fa8c8f))
* add multiselect component and story ([f8e2a89](https://github.com/adrianomaringolo/buildgrid-ui/commit/f8e2a89474b76a1e12a3aecedc0e55b3413642e2))
* add separator component and story ([a5751f7](https://github.com/adrianomaringolo/buildgrid-ui/commit/a5751f76aeb29570d7586c4ff49b282607c6d8ba))

# [1.10.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.9.4...v1.10.0) (2025-02-03)


### Features

* adding more props to confirm and cancel buttons for dialogs ([8fa88d3](https://github.com/adrianomaringolo/buildgrid-ui/commit/8fa88d3adff70f5a21800d9861eee9b149faef95))

## [1.9.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.9.3...v1.9.4) (2025-02-03)


### Bug Fixes

* allow dialog message to receive a ReactNode ([b34cf70](https://github.com/adrianomaringolo/buildgrid-ui/commit/b34cf70e8a5252dceaf964b6733f6efcc8ac8212))

## [1.9.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.9.2...v1.9.3) (2025-02-02)


### Bug Fixes

* adjust resize-y for htmlTextEditor ([068bfa5](https://github.com/adrianomaringolo/buildgrid-ui/commit/068bfa592fe3501c308c0f57a8620996de193ed8))

## [1.9.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.9.1...v1.9.2) (2025-01-31)


### Bug Fixes

* text-editor initialValue and remove html view mode ([43477f3](https://github.com/adrianomaringolo/buildgrid-ui/commit/43477f39e418195f5704c74f7d295a0584e05384))

## [1.9.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.9.0...v1.9.1) (2025-01-31)


### Bug Fixes

* remove max width from html-text-editor ([8332c58](https://github.com/adrianomaringolo/buildgrid-ui/commit/8332c588a10205c723f863c4b291ca36ecbc80c5))

# [1.9.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.8.2...v1.9.0) (2025-01-31)


### Features

* add HtmlTextEditor and HtmlTextArea blocks and stories ([d0d90c7](https://github.com/adrianomaringolo/buildgrid-ui/commit/d0d90c7f9dbf28190a02d0e83118f5b9462c59ab))

## [1.8.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.8.1...v1.8.2) (2025-01-29)


### Bug Fixes

* button styles ([3cf755e](https://github.com/adrianomaringolo/buildgrid-ui/commit/3cf755ef24a24c5f20a2231cba690c575a5e57a6))

## [1.8.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.8.0...v1.8.1) (2025-01-29)


### Bug Fixes

* add default rounded variant to false ([991f66e](https://github.com/adrianomaringolo/buildgrid-ui/commit/991f66e29e1f1dfdc37739aa7cbe634cbc85d19f))

# [1.8.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.7.3...v1.8.0) (2025-01-29)


### Bug Fixes

* adding rounded prop to button ([571be59](https://github.com/adrianomaringolo/buildgrid-ui/commit/571be5984c5651cfb3e6f663292ca437f22c4ca0))


### Features

* add lazy image gallery and stories ([483614c](https://github.com/adrianomaringolo/buildgrid-ui/commit/483614cc66e2c6a471fc6c1db05b8abc85c84b26))

## [1.7.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.7.2...v1.7.3) (2025-01-28)


### Bug Fixes

* change accordion font-size ([8b0329a](https://github.com/adrianomaringolo/buildgrid-ui/commit/8b0329ad18d424c44d57e990a8bc725c3308a469))

## [1.7.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.7.1...v1.7.2) (2025-01-28)


### Bug Fixes

* change package.json config ([0273cc7](https://github.com/adrianomaringolo/buildgrid-ui/commit/0273cc7c62896f7fa9e7268209cd4531f3215891))

## [1.7.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.7.0...v1.7.1) (2025-01-28)


### Bug Fixes

* button types exports ([a3ae56b](https://github.com/adrianomaringolo/buildgrid-ui/commit/a3ae56b78efee958d7c0a12f2ef0a8d774f9fe3a))

# [1.7.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.6.0...v1.7.0) (2025-01-28)


### Features

* add bento grid component block and stories ([485d868](https://github.com/adrianomaringolo/buildgrid-ui/commit/485d8689a3f7e2e9a574fda86a728820d2d78e48))

# [1.6.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.5.2...v1.6.0) (2025-01-27)


### Features

* adding theme schema to Button ([62ab713](https://github.com/adrianomaringolo/buildgrid-ui/commit/62ab713ebee340f4002f5e47bcc048cfd4031a4f))

## [1.5.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.5.1...v1.5.2) (2025-01-26)


### Bug Fixes

* add default width and height to skeleton ([b90fd0c](https://github.com/adrianomaringolo/buildgrid-ui/commit/b90fd0cf4e435eba8baaa2e3292b1586375e8a33))

## [1.5.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.5.0...v1.5.1) (2025-01-26)


### Bug Fixes

* change module file in package.json ([42ea424](https://github.com/adrianomaringolo/buildgrid-ui/commit/42ea4241e5b5b4025a6c2b77019565e204a2302d))

# [1.5.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.4.3...v1.5.0) (2025-01-26)


### Features

* add accordion component and stories ([1bdecd5](https://github.com/adrianomaringolo/buildgrid-ui/commit/1bdecd51c1179c407d02bf9fda64f6b9fa4b73d4))

## [1.4.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.4.2...v1.4.3) (2025-01-23)


### Bug Fixes

* padString export ([f4c1482](https://github.com/adrianomaringolo/buildgrid-ui/commit/f4c1482adc153f4af924b07e0e3a9bbf49b1b980))

## [1.4.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.4.1...v1.4.2) (2025-01-23)


### Bug Fixes

* add string utilities ([869efc6](https://github.com/adrianomaringolo/buildgrid-ui/commit/869efc6c2f22d7addefc6a519283de5a544c6739))

## [1.4.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.4.0...v1.4.1) (2025-01-23)


### Bug Fixes

* add hooks exports to index.ts ([0a3bd6f](https://github.com/adrianomaringolo/buildgrid-ui/commit/0a3bd6fcdc53123ece4430c405a5046ee535f429))

# [1.4.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.6...v1.4.0) (2025-01-23)


### Features

* add empty message component ([968e01e](https://github.com/adrianomaringolo/buildgrid-ui/commit/968e01ebe903bea724acbc7120b79456bdd4ce6d))
* add string utils ([6596b16](https://github.com/adrianomaringolo/buildgrid-ui/commit/6596b161062244fd6b2ab74133a5c6207e920d9d))
* adding utility hooks ([c03c830](https://github.com/adrianomaringolo/buildgrid-ui/commit/c03c8301dd2169185f2849a98067b565d3456df8))
* **paginated-items:** add paginatedItems block and stories ([593e083](https://github.com/adrianomaringolo/buildgrid-ui/commit/593e083d80d9400c073cafa6008b8c6b1bf67438))
* **spinner:** add spinner component and stories ([b11e689](https://github.com/adrianomaringolo/buildgrid-ui/commit/b11e689a5e751c4abba6bcdb675ba3d7e6363bb1))

## [1.3.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.5...v1.3.6) (2025-01-18)


### Bug Fixes

* clear autocomplete selected option ([ba091f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/ba091f96155080b696da90efae68f8542e7090de))

## [1.3.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.4...v1.3.5) (2025-01-18)


### Bug Fixes

* add clear button for autocomplete ([24867a4](https://github.com/adrianomaringolo/buildgrid-ui/commit/24867a49d7647c92c4b8f4f85dafb13ba71a3c99))

## [1.3.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.3...v1.3.4) (2025-01-18)


### Bug Fixes

* autocomplete popover as modal ([011bab6](https://github.com/adrianomaringolo/buildgrid-ui/commit/011bab6320f2745957a012ef7b3d278401f9c5c3))
* improve autocomplete component ([48c3962](https://github.com/adrianomaringolo/buildgrid-ui/commit/48c39626392ff4c4109b1be824c3eb44f5bb07c3))

## [1.3.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.2...v1.3.3) (2025-01-15)


### Bug Fixes

* allow promises for onConfirm function in useDialog ([993b6c8](https://github.com/adrianomaringolo/buildgrid-ui/commit/993b6c8a3f3674c6529f0cbda2cae4f4677d6dfa))

## [1.3.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.1...v1.3.2) (2025-01-15)


### Bug Fixes

* onConfirm type in useDialog ([f4419bf](https://github.com/adrianomaringolo/buildgrid-ui/commit/f4419bf8d8dfea5085e90c4450ad4f331472caba))

## [1.3.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.3.0...v1.3.1) (2025-01-15)


### Bug Fixes

* disable cancel button when processing ([d1579f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/d1579f9fd57848e0f697461ebde4aeb3fc795383))

# [1.3.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.2.0...v1.3.0) (2025-01-15)


### Features

* allow onConfirm as Promise for useDialog ([a0fd1b0](https://github.com/adrianomaringolo/buildgrid-ui/commit/a0fd1b0ceb87cd6d255976dcc25040c3ca6fa744))

# [1.2.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0...v1.2.0) (2025-01-11)


### Features

* **date-formatters:** add date formatters functions for utilities ([1656a83](https://github.com/adrianomaringolo/buildgrid-ui/commit/1656a8325f8279f5a449800508ddedef835b2d53))

# [1.1.0](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.0.0...v1.1.0) (2025-01-11)


### Bug Fixes

* **input:** input width fix to assume full width ([a15cbfb](https://github.com/adrianomaringolo/buildgrid-ui/commit/a15cbfbbe4e18d298a9980799b1252a1ddb03c37))
* **sidebar:** add classname prop to sidebar composition components ([edd249d](https://github.com/adrianomaringolo/buildgrid-ui/commit/edd249d6926758f596817691ac3b763793763465))
* **sidebar:** add correct z-index to sidebar ([768b0f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/768b0f97e0fcebeae492d4201523704d712bd236))


### Features

* **adaptive-input:** add AdaptiveInput component with masking functionality and stories ([d2d9794](https://github.com/adrianomaringolo/buildgrid-ui/commit/d2d97944b150163d69342ddb68e6e188283f0348))
* add Badge component and related stories ([4106287](https://github.com/adrianomaringolo/buildgrid-ui/commit/41062872c2807cfa14494c9cab1f2b8fe506d246))
* add Checkbox component and related stories ([7e2d66b](https://github.com/adrianomaringolo/buildgrid-ui/commit/7e2d66b7a19f8ddb5a6a5e5f827f1df552977113))
* add new components ([acc2538](https://github.com/adrianomaringolo/buildgrid-ui/commit/acc253867cbadec11b61c3d9dcf1b5151ac3096b))
* adding shadcn configuration ([5841434](https://github.com/adrianomaringolo/buildgrid-ui/commit/584143402fad7aa19e477693d2a4727f5625e430))
* **alert-dialog:** add AlertDialog component with stories and update dependencies ([3e23c69](https://github.com/adrianomaringolo/buildgrid-ui/commit/3e23c692638f5f74e53ddd2af2a8fa2f77016176))
* **autocomplete:** add Autocomplete component with stories and functionality ([c35b4ae](https://github.com/adrianomaringolo/buildgrid-ui/commit/c35b4ae634654b1451ab0f3936f1d757ff70e122))
* **avatar:** add Avatar component with fallback and image support ([893a16e](https://github.com/adrianomaringolo/buildgrid-ui/commit/893a16e8c45a35f56f91d1a11e1615cb4fa35347))
* **calendar:** add calendar component and stories ([ea6adb3](https://github.com/adrianomaringolo/buildgrid-ui/commit/ea6adb333f94f55750cd4011bde529d6b7f1a4d8))
* **currency-input:** add CurrencyInput component with formatting and stories ([99adafa](https://github.com/adrianomaringolo/buildgrid-ui/commit/99adafaf98656aa2efe12d0e4dff8ded35523225))
* **dialog:** add Dialog component with stories and update package configuration ([da9b5f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/da9b5f91dd02da50b81c9270941e5badafae20e0))
* **dropdown-menu:** add DropdownMenu component with stories and functionality ([5006e9d](https://github.com/adrianomaringolo/buildgrid-ui/commit/5006e9dd4c41354cda4f664f2169b6fd77a75e87))
* enhance Button component stories with props and update export ([69292b3](https://github.com/adrianomaringolo/buildgrid-ui/commit/69292b3d467dd5ed8eacf521e9c5f89e465af323))
* **form:** add Form component to library ([090d2f1](https://github.com/adrianomaringolo/buildgrid-ui/commit/090d2f1166872032417d49b284afca55b23d4427))
* **formatters:** add utility functions for currency and date formatting ([2dbc4cc](https://github.com/adrianomaringolo/buildgrid-ui/commit/2dbc4cc36772ed3313d48b4e20557b7e24f932ed))
* **help-carousel:** add HelpCarousel block component with stories and update exports ([e99c9a4](https://github.com/adrianomaringolo/buildgrid-ui/commit/e99c9a4c1635c47cb222bd48876e15bbf940a15a))
* **help-carousel:** update button variant to 'ghost' in HelpCarousel component ([0e7765d](https://github.com/adrianomaringolo/buildgrid-ui/commit/0e7765dacbbbacff89a21e0ceced74b006775b83))
* **hooks:** add new hooks for mobile, media query and pwa features ([97c1ebb](https://github.com/adrianomaringolo/buildgrid-ui/commit/97c1ebb4786b7cf2a178b87df76460c036df6737))
* **input:** add Input component with stories ([8078ee7](https://github.com/adrianomaringolo/buildgrid-ui/commit/8078ee7c0e9b986007d89096d08065300c36b7c9))
* **label:** add Label component and stories ([82a15bc](https://github.com/adrianomaringolo/buildgrid-ui/commit/82a15bc466371e1113e7935923c9c8c2dcbeb27f))
* **monthNavigator:** add MonthNavigator block and stories ([ef99729](https://github.com/adrianomaringolo/buildgrid-ui/commit/ef99729b545bc23d9b2e93e22415cf668722ba1a))
* **navigation-menu:** add NavigationMenu component and stories ([ad7db5c](https://github.com/adrianomaringolo/buildgrid-ui/commit/ad7db5c5863437f4576b3ca5cb28218566eaf683))
* **pagination-controls:** add PaginationControls block component with stories and update exports ([f2fc558](https://github.com/adrianomaringolo/buildgrid-ui/commit/f2fc5588308e172d2cbe922c64fd4fba34b6e83b))
* **pagination:** add Pagination component with stories and update exports ([0585af4](https://github.com/adrianomaringolo/buildgrid-ui/commit/0585af4bcf8ad6eee33b4fe842b19ce415bb99c6))
* **password-input:** add PasswordInput component with strength meter and visibility toggle ([222e3d3](https://github.com/adrianomaringolo/buildgrid-ui/commit/222e3d3610d18cb59d7d7cd9a41bc03c36e7de08))
* **popover:** add Popover component with stories ([32373a1](https://github.com/adrianomaringolo/buildgrid-ui/commit/32373a13c235e0899b9c332f42b48f13c704f82c))
* **progress-switch:** add Progress and Switch components with stories ([9c496af](https://github.com/adrianomaringolo/buildgrid-ui/commit/9c496aff19bc42e1831d2ce99f59d08c9d5611c9))
* **progress:** add Progress component and stories; update exports ([4d849f7](https://github.com/adrianomaringolo/buildgrid-ui/commit/4d849f70baca326e556b4b81f1cd5005870fa292))
* **radio-group:** adding RadioGroup component and stories ([cbe1494](https://github.com/adrianomaringolo/buildgrid-ui/commit/cbe1494814db7d2e37ac03c31230ff42657efeeb))
* **select:** add select component and stories ([89f2776](https://github.com/adrianomaringolo/buildgrid-ui/commit/89f2776d3e0eb0498e670ef601c77d0ad75a9720))
* **sidebar:** add Sidebar component and stories ([1ee4db9](https://github.com/adrianomaringolo/buildgrid-ui/commit/1ee4db943eac673a047f732f291f2dabf0a4aa76))
* **table:** add table component ans story ([1599842](https://github.com/adrianomaringolo/buildgrid-ui/commit/1599842a1f076da48482b19c66180f9a716e33a6))
* **tabs:** add Tabs component with stories and update package configuration ([4de034d](https://github.com/adrianomaringolo/buildgrid-ui/commit/4de034dadca5d8830a969a05f9f3fa7fa2cb77e5))
* **textarea:** add textarea component and story ([2c12b28](https://github.com/adrianomaringolo/buildgrid-ui/commit/2c12b28446d972ba3719264b14e62c2ac961f52d))
* **toaster:** add toast component and stories ([869300f](https://github.com/adrianomaringolo/buildgrid-ui/commit/869300f7f4655e419da60521d89f6f322441af96))
* **toggle:** add toggle component ans stories ([f120713](https://github.com/adrianomaringolo/buildgrid-ui/commit/f120713db932e5bb7af6c68785700192e5aecbcd))
* **tooltip:** add tooltip component and story ([382db09](https://github.com/adrianomaringolo/buildgrid-ui/commit/382db09d8eb8c751eec12501c411f9935587c195))
* **useDialog:** add useDialog hook and provider with stories ([4e4cdf8](https://github.com/adrianomaringolo/buildgrid-ui/commit/4e4cdf887c46f4be49fbe47fcce3e90293c77714))

# [1.1.0-alpha.10](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.9...v1.1.0-alpha.10) (2025-01-11)


### Bug Fixes

* **sidebar:** add correct z-index to sidebar ([768b0f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/768b0f97e0fcebeae492d4201523704d712bd236))

# [1.1.0-alpha.9](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.8...v1.1.0-alpha.9) (2025-01-11)


### Bug Fixes

* **sidebar:** add classname prop to sidebar composition components ([edd249d](https://github.com/adrianomaringolo/buildgrid-ui/commit/edd249d6926758f596817691ac3b763793763465))

# [1.1.0-alpha.8](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.7...v1.1.0-alpha.8) (2025-01-11)


### Features

* **calendar:** add calendar component and stories ([ea6adb3](https://github.com/adrianomaringolo/buildgrid-ui/commit/ea6adb333f94f55750cd4011bde529d6b7f1a4d8))
* **form:** add Form component to library ([090d2f1](https://github.com/adrianomaringolo/buildgrid-ui/commit/090d2f1166872032417d49b284afca55b23d4427))
* **hooks:** add new hooks for mobile, media query and pwa features ([97c1ebb](https://github.com/adrianomaringolo/buildgrid-ui/commit/97c1ebb4786b7cf2a178b87df76460c036df6737))
* **label:** add Label component and stories ([82a15bc](https://github.com/adrianomaringolo/buildgrid-ui/commit/82a15bc466371e1113e7935923c9c8c2dcbeb27f))
* **monthNavigator:** add MonthNavigator block and stories ([ef99729](https://github.com/adrianomaringolo/buildgrid-ui/commit/ef99729b545bc23d9b2e93e22415cf668722ba1a))
* **navigation-menu:** add NavigationMenu component and stories ([ad7db5c](https://github.com/adrianomaringolo/buildgrid-ui/commit/ad7db5c5863437f4576b3ca5cb28218566eaf683))
* **radio-group:** adding RadioGroup component and stories ([cbe1494](https://github.com/adrianomaringolo/buildgrid-ui/commit/cbe1494814db7d2e37ac03c31230ff42657efeeb))
* **select:** add select component and stories ([89f2776](https://github.com/adrianomaringolo/buildgrid-ui/commit/89f2776d3e0eb0498e670ef601c77d0ad75a9720))
* **sidebar:** add Sidebar component and stories ([1ee4db9](https://github.com/adrianomaringolo/buildgrid-ui/commit/1ee4db943eac673a047f732f291f2dabf0a4aa76))
* **table:** add table component ans story ([1599842](https://github.com/adrianomaringolo/buildgrid-ui/commit/1599842a1f076da48482b19c66180f9a716e33a6))
* **textarea:** add textarea component and story ([2c12b28](https://github.com/adrianomaringolo/buildgrid-ui/commit/2c12b28446d972ba3719264b14e62c2ac961f52d))
* **toaster:** add toast component and stories ([869300f](https://github.com/adrianomaringolo/buildgrid-ui/commit/869300f7f4655e419da60521d89f6f322441af96))
* **toggle:** add toggle component ans stories ([f120713](https://github.com/adrianomaringolo/buildgrid-ui/commit/f120713db932e5bb7af6c68785700192e5aecbcd))
* **tooltip:** add tooltip component and story ([382db09](https://github.com/adrianomaringolo/buildgrid-ui/commit/382db09d8eb8c751eec12501c411f9935587c195))
* **useDialog:** add useDialog hook and provider with stories ([4e4cdf8](https://github.com/adrianomaringolo/buildgrid-ui/commit/4e4cdf887c46f4be49fbe47fcce3e90293c77714))

# [1.1.0-alpha.7](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.6...v1.1.0-alpha.7) (2025-01-04)


### Bug Fixes

* **input:** input width fix to assume full width ([a15cbfb](https://github.com/adrianomaringolo/buildgrid-ui/commit/a15cbfbbe4e18d298a9980799b1252a1ddb03c37))


### Features

* **alert-dialog:** add AlertDialog component with stories and update dependencies ([3e23c69](https://github.com/adrianomaringolo/buildgrid-ui/commit/3e23c692638f5f74e53ddd2af2a8fa2f77016176))
* **currency-input:** add CurrencyInput component with formatting and stories ([99adafa](https://github.com/adrianomaringolo/buildgrid-ui/commit/99adafaf98656aa2efe12d0e4dff8ded35523225))
* **dialog:** add Dialog component with stories and update package configuration ([da9b5f9](https://github.com/adrianomaringolo/buildgrid-ui/commit/da9b5f91dd02da50b81c9270941e5badafae20e0))
* **formatters:** add utility functions for currency and date formatting ([2dbc4cc](https://github.com/adrianomaringolo/buildgrid-ui/commit/2dbc4cc36772ed3313d48b4e20557b7e24f932ed))
* **help-carousel:** add HelpCarousel block component with stories and update exports ([e99c9a4](https://github.com/adrianomaringolo/buildgrid-ui/commit/e99c9a4c1635c47cb222bd48876e15bbf940a15a))
* **help-carousel:** update button variant to 'ghost' in HelpCarousel component ([0e7765d](https://github.com/adrianomaringolo/buildgrid-ui/commit/0e7765dacbbbacff89a21e0ceced74b006775b83))
* **pagination-controls:** add PaginationControls block component with stories and update exports ([f2fc558](https://github.com/adrianomaringolo/buildgrid-ui/commit/f2fc5588308e172d2cbe922c64fd4fba34b6e83b))
* **pagination:** add Pagination component with stories and update exports ([0585af4](https://github.com/adrianomaringolo/buildgrid-ui/commit/0585af4bcf8ad6eee33b4fe842b19ce415bb99c6))
* **password-input:** add PasswordInput component with strength meter and visibility toggle ([222e3d3](https://github.com/adrianomaringolo/buildgrid-ui/commit/222e3d3610d18cb59d7d7cd9a41bc03c36e7de08))
* **progress-switch:** add Progress and Switch components with stories ([9c496af](https://github.com/adrianomaringolo/buildgrid-ui/commit/9c496aff19bc42e1831d2ce99f59d08c9d5611c9))
* **progress:** add Progress component and stories; update exports ([4d849f7](https://github.com/adrianomaringolo/buildgrid-ui/commit/4d849f70baca326e556b4b81f1cd5005870fa292))
* **tabs:** add Tabs component with stories and update package configuration ([4de034d](https://github.com/adrianomaringolo/buildgrid-ui/commit/4de034dadca5d8830a969a05f9f3fa7fa2cb77e5))

# [1.1.0-alpha.6](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.5...v1.1.0-alpha.6) (2025-01-03)


### Features

* **avatar:** add Avatar component with fallback and image support ([893a16e](https://github.com/adrianomaringolo/buildgrid-ui/commit/893a16e8c45a35f56f91d1a11e1615cb4fa35347))
* **dropdown-menu:** add DropdownMenu component with stories and functionality ([5006e9d](https://github.com/adrianomaringolo/buildgrid-ui/commit/5006e9dd4c41354cda4f664f2169b6fd77a75e87))

# [1.1.0-alpha.5](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.4...v1.1.0-alpha.5) (2025-01-03)


### Features

* **adaptive-input:** add AdaptiveInput component with masking functionality and stories ([d2d9794](https://github.com/adrianomaringolo/buildgrid-ui/commit/d2d97944b150163d69342ddb68e6e188283f0348))
* **autocomplete:** add Autocomplete component with stories and functionality ([c35b4ae](https://github.com/adrianomaringolo/buildgrid-ui/commit/c35b4ae634654b1451ab0f3936f1d757ff70e122))
* **input:** add Input component with stories ([8078ee7](https://github.com/adrianomaringolo/buildgrid-ui/commit/8078ee7c0e9b986007d89096d08065300c36b7c9))
* **popover:** add Popover component with stories ([32373a1](https://github.com/adrianomaringolo/buildgrid-ui/commit/32373a13c235e0899b9c332f42b48f13c704f82c))

# [1.1.0-alpha.4](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.3...v1.1.0-alpha.4) (2025-01-02)


### Features

* add Checkbox component and related stories ([7e2d66b](https://github.com/adrianomaringolo/buildgrid-ui/commit/7e2d66b7a19f8ddb5a6a5e5f827f1df552977113))

# [1.1.0-alpha.3](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.2...v1.1.0-alpha.3) (2025-01-02)


### Features

* add new components ([acc2538](https://github.com/adrianomaringolo/buildgrid-ui/commit/acc253867cbadec11b61c3d9dcf1b5151ac3096b))

# [1.1.0-alpha.2](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.1.0-alpha.1...v1.1.0-alpha.2) (2025-01-02)


### Features

* add Badge component and related stories ([4106287](https://github.com/adrianomaringolo/buildgrid-ui/commit/41062872c2807cfa14494c9cab1f2b8fe506d246))

# [1.1.0-alpha.1](https://github.com/adrianomaringolo/buildgrid-ui/compare/v1.0.0...v1.1.0-alpha.1) (2025-01-02)


### Features

* adding shadcn configuration ([5841434](https://github.com/adrianomaringolo/buildgrid-ui/commit/584143402fad7aa19e477693d2a4727f5625e430))
* enhance Button component stories with props and update export ([69292b3](https://github.com/adrianomaringolo/buildgrid-ui/commit/69292b3d467dd5ed8eacf521e9c5f89e465af323))

# 1.0.0 (2025-01-02)


### Features

* add Button component with Storybook integration and initial configuration ([bbc4e9a](https://github.com/adrianomaringolo/buildgrid-ui/commit/bbc4e9a54e3ea295622c8598d51576f3cddd1b3d))

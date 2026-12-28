# Changelog

## [10.6.5](https://github.com/trycourier/courier-node/compare/v10.6.4...v10.6.5) (2026-12-28)


### Documentation

* **api:** remove the provider title from the API reference ([#376](https://github.com/trycourier/courier-node/issues/376)) ([794fb94](https://github.com/trycourier/courier-node/commit/794fb94186863b17b6c02def438a434264cabd04))

## [10.6.4](https://github.com/trycourier/courier-node/compare/v10.6.3...v10.6.4) (2026-12-28)


### Chores

* **deps:** security audit fixes ([#374](https://github.com/trycourier/courier-node/issues/374)) ([4f19d83](https://github.com/trycourier/courier-node/commit/4f19d8369197bc81f81f6993dd52f9fb7d94d8c4))

## [10.6.3](https://github.com/trycourier/courier-node/compare/v10.6.2...v10.6.3) (2026-12-15)


### Documentation

* **api:** list GPT-6.3 Astra in JourneyAINode model ids [C-23640] ([#372](https://github.com/trycourier/courier-node/issues/372)) ([7227c9e](https://github.com/trycourier/courier-node/commit/7227c9e352811d5d5db5072c5a8c3411e9848623))

## [10.6.2](https://github.com/trycourier/courier-node/compare/v10.6.1...v10.6.2) (2026-12-15)


### Bug Fixes

* **api:** document the 409 when another save changed the draft [C-23367] ([#370](https://github.com/trycourier/courier-node/issues/370)) ([d8bb0c3](https://github.com/trycourier/courier-node/commit/d8bb0c39125bc9824de07abf49ad744c18f590c1))

## [10.6.1](https://github.com/trycourier/courier-node/compare/v10.6.0...v10.6.1) (2026-12-11)


### Documentation

* **api:** describe Handlebars variables by content scope on Elemental fields ([#368](https://github.com/trycourier/courier-node/issues/368)) ([c4073b6](https://github.com/trycourier/courier-node/commit/c4073b65d6b89d7d85a836d11d080d77f1879b0b))

## [10.6.0](https://github.com/trycourier/courier-node/compare/v10.5.2...v10.6.0) (2026-12-10)


### Features

* **api:** add background_color to Elemental text runs ([#366](https://github.com/trycourier/courier-node/issues/366)) ([795afd6](https://github.com/trycourier/courier-node/commit/795afd6bc20beff8f2dd668bf7d79f4db9a88ce7))

## [10.5.2](https://github.com/trycourier/courier-node/compare/v10.5.1...v10.5.2) (2026-12-08)


### Bug Fixes

* **api:** accept full alignment on text elements ([#365](https://github.com/trycourier/courier-node/issues/365)) ([44fccbc](https://github.com/trycourier/courier-node/commit/44fccbcd37926195e3962cfadc795dab3203499b))
* **api:** match text element fields and list limits to what the API accepts ([#363](https://github.com/trycourier/courier-node/issues/363)) ([d0f9664](https://github.com/trycourier/courier-node/commit/d0f9664a0cead43e72c89667182943e70b9d0467))

## [10.5.1](https://github.com/trycourier/courier-node/compare/v10.5.0...v10.5.1) (2026-12-07)


### Bug Fixes

* **api:** require type on every Elemental node in requests ([#361](https://github.com/trycourier/courier-node/issues/361)) ([feefc78](https://github.com/trycourier/courier-node/commit/feefc782e304eea0c3321896bf18bdaf7ebc5823))


### Documentation

* **api:** correct wait_period and x-idempotency-expiration descriptions ([#362](https://github.com/trycourier/courier-node/issues/362)) ([ec62135](https://github.com/trycourier/courier-node/commit/ec621359211eca0389cb12123573d8a07237586c))
* **api:** re-adding a list subscriber keeps their preferences ([#359](https://github.com/trycourier/courier-node/issues/359)) ([6553208](https://github.com/trycourier/courier-node/commit/65532084bb9b1bed9a57a2ebccf14d69ab9efaf9))

## [10.5.0](https://github.com/trycourier/courier-node/compare/v10.4.3...v10.5.0) (2026-12-07)


### Features

* **api:** accept automation step conditions, Elemental text runs, typed audience values and JSON Patch values ([#358](https://github.com/trycourier/courier-node/issues/358)) ([63e90ef](https://github.com/trycourier/courier-node/commit/63e90efd726b42330adc633b01794b87b03da535))


### Bug Fixes

* **agent-tools:** keep slash ids in one path segment, drop null and empty query values, refuse misplaced arguments ([#354](https://github.com/trycourier/courier-node/issues/354)) ([dfa4971](https://github.com/trycourier/courier-node/commit/dfa49716b5013f5b44a36cd5f813b49e7a5dcc78))
* **api:** drop `if` from ElementalMetaNode [C-23114] ([#356](https://github.com/trycourier/courier-node/issues/356)) ([1edfc0f](https://github.com/trycourier/courier-node/commit/1edfc0fb240b973e391a9d954dcf8e74f4c3761c))
* **api:** tenant template published_at is null for a never-published draft [C-23174] ([#357](https://github.com/trycourier/courier-node/issues/357)) ([e6f0f3a](https://github.com/trycourier/courier-node/commit/e6f0f3a577ad3cf9eab8b17cf29d5f8f687231eb))

## [10.4.3](https://github.com/trycourier/courier-node/compare/v10.4.2...v10.4.3) (2026-12-03)


### Bug Fixes

* **api:** metrics take lookback or start/end, not both, and lookback has no default ([#353](https://github.com/trycourier/courier-node/issues/353)) ([0a4c114](https://github.com/trycourier/courier-node/commit/0a4c1141e0b479caf99aab713036dd4c5d9ae365))


### Chores

* **api:** regenerate SDK ([#351](https://github.com/trycourier/courier-node/issues/351)) ([8d478ce](https://github.com/trycourier/courier-node/commit/8d478ce25891bb11115a1a649a2b7eaa5ef30327))

## [10.4.2](https://github.com/trycourier/courier-node/compare/v10.4.1...v10.4.2) (2026-12-03)


### Chores

* **api:** regenerate SDK ([#346](https://github.com/trycourier/courier-node/issues/346)) ([750fc3d](https://github.com/trycourier/courier-node/commit/750fc3d4e891bb84ae2f12e691deea82c8a3c97a))


### Documentation

* **api:** say profile preferences are the legacy store and a replace keeps them [C-22760] ([#349](https://github.com/trycourier/courier-node/issues/349)) ([46f23c4](https://github.com/trycourier/courier-node/commit/46f23c45105f504fe77cfcdb5f16973b7a14acc1))
* **api:** say replaces start from the draft and rollbacks replace it; real tenant template versions [C-22756] ([#348](https://github.com/trycourier/courier-node/issues/348)) ([cca7f32](https://github.com/trycourier/courier-node/commit/cca7f32edf5514a594f9be95b9fc1d82df7881a9))
* **api:** say template name and tags aren't versioned, and tenant template reads report v0 [C-22756] ([#350](https://github.com/trycourier/courier-node/issues/350)) ([048a451](https://github.com/trycourier/courier-node/commit/048a45161dfbad1852085c60d3e5125f4e42768b))

## [10.4.1](https://github.com/trycourier/courier-node/compare/v10.4.0...v10.4.1) (2026-12-03)


### Bug Fixes

* **api:** say journey versions come back in one page, with the journey's created time ([#344](https://github.com/trycourier/courier-node/issues/344)) ([d80354f](https://github.com/trycourier/courier-node/commit/d80354f8ecc26aee61b96c89617b25a53f648a30))

## [10.4.0](https://github.com/trycourier/courier-node/compare/v10.3.0...v10.4.0) (2026-12-03)


### Features

* **api:** journey template versions, optional recipient _type, accurate descriptions ([#342](https://github.com/trycourier/courier-node/issues/342)) ([90c2d91](https://github.com/trycourier/courier-node/commit/90c2d9157b2973fe6b072293bac1593db76fde71))


### Bug Fixes

* **api:** content replace requires version ([#343](https://github.com/trycourier/courier-node/issues/343)) ([3888f90](https://github.com/trycourier/courier-node/commit/3888f909a25fd1637dd5308d152dfb7c5945852f))
* **api:** correct request shapes the MCP end-to-end run found ([#341](https://github.com/trycourier/courier-node/issues/341)) ([584315e](https://github.com/trycourier/courier-node/commit/584315e475614d8ecd7e521497f2c83b6605127f))
* **api:** say what deleting a provider does to routing strategies ([#286](https://github.com/trycourier/courier-node/issues/286)) ([#339](https://github.com/trycourier/courier-node/issues/339)) ([7666e9a](https://github.com/trycourier/courier-node/commit/7666e9a9692c53c7998a43534aa5e598d6190452))

## [10.3.0](https://github.com/trycourier/courier-node/compare/v10.2.0...v10.3.0) (2026-11-24)


### Features

* **api:** remove `scope` from v2 notification, journey and broadcast template content ([#337](https://github.com/trycourier/courier-node/issues/337)) ([0ab5127](https://github.com/trycourier/courier-node/commit/0ab5127a567d66e9aa477b32187aa82b12f388ea))

## [10.2.0](https://github.com/trycourier/courier-node/compare/v10.1.0...v10.2.0) (2026-11-23)


### Features

* **api:** document `scope` on Elemental content [C-23066] ([#335](https://github.com/trycourier/courier-node/issues/335)) ([b033f81](https://github.com/trycourier/courier-node/commit/b033f81b8d239b8b3447efd6aad9fc1f2afd0f87))

## [10.1.0](https://github.com/trycourier/courier-node/compare/v10.0.1...v10.1.0) (2026-11-19)


### Features

* **api:** add POST /feedback for agent and tool feedback [C-22903] ([#333](https://github.com/trycourier/courier-node/issues/333)) ([fb1af5f](https://github.com/trycourier/courier-node/commit/fb1af5f65bb8cd7e4885f7fc6cdd9554302df6a4))


### Documentation

* **api:** list GPT-6.2 Astra and Sol as JourneyAINode models [C-22881] ([#331](https://github.com/trycourier/courier-node/issues/331)) ([ab19193](https://github.com/trycourier/courier-node/commit/ab19193eab32dfc9581be3d1b398a4794d203b7e))

## [10.0.1](https://github.com/trycourier/courier-node/compare/v10.0.0...v10.0.1) (2026-11-17)


### Chores

* add context7.json to claim the Context7 library ([#328](https://github.com/trycourier/courier-node/issues/328)) ([ade9d1a](https://github.com/trycourier/courier-node/commit/ade9d1a2f1838d14de1e4333afb2a25bfa152c48))
* **api:** regenerate SDK ([#329](https://github.com/trycourier/courier-node/issues/329)) ([3b0eddc](https://github.com/trycourier/courier-node/commit/3b0eddc709996c1ed34b7b9ef212a834f2373e6a))


### Documentation

* **api:** add gpt-6.1-terra to AI node model ids [C-22053] ([#326](https://github.com/trycourier/courier-node/issues/326)) ([6a6eb5d](https://github.com/trycourier/courier-node/commit/6a6eb5d8dfc902d450d9165867d52d9b3d92eccd))
* **api:** list Claude Fable 5.2 as a JourneyAINode model [C-22567] ([#330](https://github.com/trycourier/courier-node/issues/330)) ([a7628af](https://github.com/trycourier/courier-node/commit/a7628af8bd117971ab5ae89955ecbfecbc7c3c17))

## [10.0.0](https://github.com/trycourier/courier-node/compare/v9.13.0...v10.0.0) (2026-10-29)


### ⚠ BREAKING CHANGES

* **api:** PATCH /providers/{id} takes JSON Patch operations [C-22022] ([#324](https://github.com/trycourier/courier-node/issues/324))

### Features

* **api:** PATCH /providers/{id} takes JSON Patch operations [C-22022] ([#324](https://github.com/trycourier/courier-node/issues/324)) ([f8c731e](https://github.com/trycourier/courier-node/commit/f8c731ef9f81b82203e82612107ced02958e8a78))

## [9.13.0](https://github.com/trycourier/courier-node/compare/v9.12.0...v9.13.0) (2026-10-23)


### Features

* **api:** journey run steps return error and skip_reason ([#321](https://github.com/trycourier/courier-node/issues/321)) ([c4fab44](https://github.com/trycourier/courier-node/commit/c4fab446d79b8f7729e14ab9d82db96e26a1e503))


### Chores

* **api:** regenerate SDK ([#323](https://github.com/trycourier/courier-node/issues/323)) ([9fe7784](https://github.com/trycourier/courier-node/commit/9fe7784d3ed17740f9fa3a5c92ff79c7172d0a14))

## [9.12.0](https://github.com/trycourier/courier-node/compare/v9.11.0...v9.12.0) (2026-10-21)


### Features

* **api:** add PATCH /providers/{id} for partial provider updates [C-21790] ([#320](https://github.com/trycourier/courier-node/issues/320)) ([70532c8](https://github.com/trycourier/courier-node/commit/70532c85ff5ec4ca604ef24f74dc9aff29935d28))
* **api:** expose email From, Reply-to, CC and BCC on notification templates [C-21709] ([#318](https://github.com/trycourier/courier-node/issues/318)) ([b4068f9](https://github.com/trycourier/courier-node/commit/b4068f9ec3c18c951632d3fe4d6c92e8f7cf5078))


### Chores

* **api:** regenerate SDK ([#319](https://github.com/trycourier/courier-node/issues/319)) ([018c568](https://github.com/trycourier/courier-node/commit/018c5683fb33b2e4a8c7536ab4d527d493adf592))


### Documentation

* **api:** describe the AI node model constraint [C-21614] ([#315](https://github.com/trycourier/courier-node/issues/315)) ([ab8f610](https://github.com/trycourier/courier-node/commit/ab8f610cc39ec6885bc4f0b7a1237ca1e7a68da6))
* **api:** document provider settings.rate_limit [C-21732] ([#317](https://github.com/trycourier/courier-node/issues/317)) ([a160750](https://github.com/trycourier/courier-node/commit/a16075030917981f5356fec8eb06d69339ee0c45))

## [9.11.0](https://github.com/trycourier/courier-node/compare/v9.10.0...v9.11.0) (2026-09-24)


### Features

* **api:** cross-client previews endpoints ([#313](https://github.com/trycourier/courier-node/issues/313)) ([53fafce](https://github.com/trycourier/courier-node/commit/53fafce9fc18508284096f7523c197799d984f76))

## [9.10.0](https://github.com/trycourier/courier-node/compare/v9.9.0...v9.10.0) (2026-09-24)


### Features

* **api:** add GET /preferences/logs [C-21018] ([de3e23f](https://github.com/trycourier/courier-node/commit/de3e23fe1de19f4ed4554ef554a0ca75c69c5604))

## [9.9.0](https://github.com/trycourier/courier-node/compare/v9.8.0...v9.9.0) (2026-09-23)


### Features

* **api:** filter notification templates by tag [C-21172] ([#309](https://github.com/trycourier/courier-node/issues/309)) ([9a06877](https://github.com/trycourier/courier-node/commit/9a06877b7f02389fb99f455b1c289e44a4c0d62d))

## [9.8.0](https://github.com/trycourier/courier-node/compare/v9.7.0...v9.8.0) (2026-09-23)


### Features

* **api:** publish the secondary and tertiary action styles [C-19961] ([#307](https://github.com/trycourier/courier-node/issues/307)) ([f7d8f60](https://github.com/trycourier/courier-node/commit/f7d8f606d37bb7e674c80a52fd1b06ce13d4665f))

## [9.7.0](https://github.com/trycourier/courier-node/compare/v9.6.0...v9.7.0) (2026-09-22)


### Features

* **api:** add cancelation_token to journey create, replace, and get ([#306](https://github.com/trycourier/courier-node/issues/306)) ([65e6c2d](https://github.com/trycourier/courier-node/commit/65e6c2d496065dfbf0a756222edb1a7357769859))


### Documentation

* **api:** correct the digest schedule contract, and make `schedules` optional ([#303](https://github.com/trycourier/courier-node/issues/303)) ([e0a29dc](https://github.com/trycourier/courier-node/commit/e0a29dc4f0f72aa724f1771034e7b676b12d2740))

## [9.6.0](https://github.com/trycourier/courier-node/compare/v9.5.0...v9.6.0) (2026-09-15)


### Features

* **api:** digest configuration, per-recipient schedules, and release ([#301](https://github.com/trycourier/courier-node/issues/301)) ([4c7a16c](https://github.com/trycourier/courier-node/commit/4c7a16c6a7c36a393263fbc6c2fd360a16a7bdfe))


### Documentation

* **api:** group the topic digest endpoints under Digests, and match the docs voice ([#302](https://github.com/trycourier/courier-node/issues/302)) ([88cf78d](https://github.com/trycourier/courier-node/commit/88cf78d7ccd0f9fc9e9710fa7e749cdc1e46bdf1))
* **api:** stop teaching an aud_ prefix that Courier does not issue ([#299](https://github.com/trycourier/courier-node/issues/299)) ([38e4cae](https://github.com/trycourier/courier-node/commit/38e4caeb028307e2f12f233293c5a4393f62cfa6))

## [9.5.0](https://github.com/trycourier/courier-node/compare/v9.4.4...v9.5.0) (2026-09-04)


### Features

* **api:** document the expiry_date contract and allow boolean patch values ([#295](https://github.com/trycourier/courier-node/issues/295)) ([382e122](https://github.com/trycourier/courier-node/commit/382e1229c1c8db4a993163f83b5fa420a92a532f))

## [9.4.4](https://github.com/trycourier/courier-node/compare/v9.4.3...v9.4.4) (2026-09-03)


### Documentation

* **api:** document the channel-block requirement on template creation ([#293](https://github.com/trycourier/courier-node/issues/293)) ([f1874d4](https://github.com/trycourier/courier-node/commit/f1874d418fb3cbe24a992ede68b9650bc109a8b6))

## [9.4.3](https://github.com/trycourier/courier-node/compare/v9.4.2...v9.4.3) (2026-08-29)


### Bug Fixes

* **api:** text content is not required ([#291](https://github.com/trycourier/courier-node/issues/291)) ([a02e2c0](https://github.com/trycourier/courier-node/commit/a02e2c054afd037af72b276afbeb8b10506cf40c))

## [9.4.2](https://github.com/trycourier/courier-node/compare/v9.4.1...v9.4.2) (2026-08-29)


### Bug Fixes

* **api:** correct two Elemental field names the REST API rejects ([#289](https://github.com/trycourier/courier-node/issues/289)) ([53635e6](https://github.com/trycourier/courier-node/commit/53635e6d62c945dcd5e319bdb31c5a424eff5669))

## [9.4.1](https://github.com/trycourier/courier-node/compare/v9.4.0...v9.4.1) (2026-08-28)


### Bug Fixes

* **api:** give Elemental nodes their properties in every SDK ([#287](https://github.com/trycourier/courier-node/issues/287)) ([4e997d7](https://github.com/trycourier/courier-node/commit/4e997d7b16925d77a85c235369185e97d4f62d69))

## [9.4.0](https://github.com/trycourier/courier-node/compare/v9.3.0...v9.4.0) (2026-08-28)


### Features

* **api:** document channel on journey send nodes [C-20309] ([#285](https://github.com/trycourier/courier-node/issues/285)) ([1cbeecf](https://github.com/trycourier/courier-node/commit/1cbeecf786c9bd2f4440e49a41bd9386b4d31b4f))

## [9.3.0](https://github.com/trycourier/courier-node/compare/v9.2.0...v9.3.0) (2026-08-27)


### Features

* **api:** document Slack and MS Teams on journey send nodes, and fix over-strict MsTeams tenant requirements [C-20302] ([#283](https://github.com/trycourier/courier-node/issues/283)) ([db4b250](https://github.com/trycourier/courier-node/commit/db4b250d416d9fadc8fff39d840c9d34d9ccc259))

## [9.2.0](https://github.com/trycourier/courier-node/compare/v9.1.0...v9.2.0) (2026-08-26)


### Features

* **api:** document the template send metrics endpoint ([#281](https://github.com/trycourier/courier-node/issues/281)) ([fbbead5](https://github.com/trycourier/courier-node/commit/fbbead59843c56447efe119ea802f2117b9a74c0))

## [9.1.0](https://github.com/trycourier/courier-node/compare/v9.0.0...v9.1.0) (2026-08-19)


### Features

* **api:** add automation and journey run log endpoints ([#280](https://github.com/trycourier/courier-node/issues/280)) ([0596a42](https://github.com/trycourier/courier-node/commit/0596a42ec1a57dbbfe025afaa1eb3a4c3851c6f3))
* **api:** document section_id and section_name on a user's topic preference ([#278](https://github.com/trycourier/courier-node/issues/278)) ([13b4415](https://github.com/trycourier/courier-node/commit/13b4415e8561b795c96aad3bc2b2956aa68503e2))

## [9.0.0](https://github.com/trycourier/courier-node/compare/v8.0.0...v9.0.0) (2026-08-17)


### ⚠ BREAKING CHANGES

* **api:** match the spec to the backend — apn/expo token types and the phantom notifications.duplicate ([#276](https://github.com/trycourier/courier-node/issues/276))

### Features

* **api:** match the spec to the backend — apn/expo token types and the phantom notifications.duplicate ([#276](https://github.com/trycourier/courier-node/issues/276)) ([a05784a](https://github.com/trycourier/courier-node/commit/a05784a72d2e012c9613555634b8f3cfaeb20de2))

## [8.0.0](https://github.com/trycourier/courier-node/compare/v7.25.2...v8.0.0) (2026-08-17)


### ⚠ BREAKING CHANGES

* **api:** nest the AWS SNS target_arn under aws_sns on the user profile ([#274](https://github.com/trycourier/courier-node/issues/274))

### Features

* **api:** nest the AWS SNS target_arn under aws_sns on the user profile ([#274](https://github.com/trycourier/courier-node/issues/274)) ([de8a002](https://github.com/trycourier/courier-node/commit/de8a002e31591798b3d264f42c673bb07b345272))

## [7.25.2](https://github.com/trycourier/courier-node/compare/v7.25.1...v7.25.2) (2026-08-13)


### Documentation

* **api:** say what the bulk job endpoints return ([#272](https://github.com/trycourier/courier-node/issues/272)) ([2fe1f1a](https://github.com/trycourier/courier-node/commit/2fe1f1aded29ca8f6d763d5afec3b45c4662aafe))

## [7.25.1](https://github.com/trycourier/courier-node/compare/v7.25.0...v7.25.1) (2026-08-13)


### Chores

* **api:** regenerate SDK ([#265](https://github.com/trycourier/courier-node/issues/265)) ([f6bbd97](https://github.com/trycourier/courier-node/commit/f6bbd973b5e1a99a13e8a31d3feae6bc0c7de246))


### Documentation

* **api:** give every request body an example, and correct the archive status code ([#270](https://github.com/trycourier/courier-node/issues/270)) ([08bd781](https://github.com/trycourier/courier-node/commit/08bd781ef024278f1412920df0e186dda11937dc))
* sync README from api-spec ([#261](https://github.com/trycourier/courier-node/issues/261)) ([2df6540](https://github.com/trycourier/courier-node/commit/2df6540cf3b895ce525ceaa5741dd8204ccea92a))

## 7.25.0 (2026-08-10)

Full Changelog: [v7.24.0...v7.25.0](https://github.com/trycourier/courier-node/compare/v7.24.0...v7.25.0)

### Features

* Merge pull request [#178](https://github.com/trycourier/courier-node/issues/178) from trycourier/geraldosilva/c-19484-elemental-formatting-controls ([a272181](https://github.com/trycourier/courier-node/commit/a272181d7181751595ede45757b302462f25f50b))
* Merge pull request [#185](https://github.com/trycourier/courier-node/issues/185) from trycourier/geraldosilva/c-19821-notifications-alias-v2 ([bcacb6b](https://github.com/trycourier/courier-node/commit/bcacb6b30a799c82522a62fdffee797eaac01f51))

## 7.24.0 (2026-08-03)

Full Changelog: [v7.23.0...v7.24.0](https://github.com/trycourier/courier-node/compare/v7.23.0...v7.24.0)

### Features

* Merge pull request [#183](https://github.com/trycourier/courier-node/issues/183) from trycourier/dantran/c-19684-api-spec-document-messagecontexttenant_id-on-journey-send ([1c54190](https://github.com/trycourier/courier-node/commit/1c5419068170f85ea9d166d836a20f8d6b570a95))
* spec: remove inbox message delete/restore endpoints for now (C-19268) ([#182](https://github.com/trycourier/courier-node/issues/182)) ([b39bd43](https://github.com/trycourier/courier-node/commit/b39bd435dee66814841cd8148b3f45eee8757302))
* spec: reorder API reference sections to match the Studio nav ([#180](https://github.com/trycourier/courier-node/issues/180)) ([836db11](https://github.com/trycourier/courier-node/commit/836db116517ec16538aef9431f57c874cd2c3dc5))

## 7.23.0 (2026-07-29)

Full Changelog: [v7.22.0...v7.23.0](https://github.com/trycourier/courier-node/compare/v7.22.0...v7.23.0)

### Features

* **broadcasts:** document Broadcasts CRUD REST API ([#170](https://github.com/trycourier/courier-node/issues/170)) ([381cf0d](https://github.com/trycourier/courier-node/commit/381cf0de43d27d651a6d5ea90ff7ed320733244e))

## 7.22.0 (2026-07-29)

Full Changelog: [v7.21.0...v7.22.0](https://github.com/trycourier/courier-node/compare/v7.21.0...v7.22.0)

### Features

* Document DELETE/PUT restore for inbox messages (C-19268) ([#175](https://github.com/trycourier/courier-node/issues/175)) ([ee6d6eb](https://github.com/trycourier/courier-node/commit/ee6d6eb05d7786f8c8566360a16d790ba9c2197f))
* spec: rename and reorder the API reference sections ([#179](https://github.com/trycourier/courier-node/issues/179)) ([c16092f](https://github.com/trycourier/courier-node/commit/c16092f56f3ef673f3695bd3f746915856645876))


### Documentation

* **openapi:** describe user topic-preference fields explicitly ([#172](https://github.com/trycourier/courier-node/issues/172)) ([dba1cfc](https://github.com/trycourier/courier-node/commit/dba1cfc46d8dd557223158758a77ca3fd5a8a03d))
* **openapi:** document Idempotency-Key header on idempotent POST endpoints ([#176](https://github.com/trycourier/courier-node/issues/176)) ([2c782b9](https://github.com/trycourier/courier-node/commit/2c782b93a3e7fbb5b01ff723987ff779c4d8476d))
* **openapi:** rewrite operation descriptions for agents and SEO ([#174](https://github.com/trycourier/courier-node/issues/174)) ([db95d94](https://github.com/trycourier/courier-node/commit/db95d94acdcfbf50bceb7282fc5cd393d539f7f9))

## 7.21.0 (2026-07-23)

Full Changelog: [v7.20.0...v7.21.0](https://github.com/trycourier/courier-node/compare/v7.20.0...v7.21.0)

### Features

* Remove /bulk endpoints from api-spec (C-19507) ([#171](https://github.com/trycourier/courier-node/issues/171)) ([aa3b3b2](https://github.com/trycourier/courier-node/commit/aa3b3b20653b8a12bdf2c7dc9727c8157201a7f0))

## 7.20.0 (2026-07-20)

Full Changelog: [v7.19.2...v7.20.0](https://github.com/trycourier/courier-node/compare/v7.19.2...v7.20.0)

### Features

* Document POST /notifications/{id}/duplicate [C-18607] ([#165](https://github.com/trycourier/courier-node/issues/165)) ([95d4344](https://github.com/trycourier/courier-node/commit/95d43441e10fa2537b4be6667dd1e0534c811182))
* Merge pull request [#149](https://github.com/trycourier/courier-node/issues/149) from trycourier/geraldosilva/c-19201-notification-template-subscription-topic-id ([7eae439](https://github.com/trycourier/courier-node/commit/7eae439cbfe287a079795e3e1954434ebf2baf82))
* Merge pull request [#168](https://github.com/trycourier/courier-node/issues/168) from trycourier/geraldosilva/c-19419-topic-id-notification-template-summary ([e3fd860](https://github.com/trycourier/courier-node/commit/e3fd860eddf428eca13868c8066d61ed6906b7cd))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([5bd81d3](https://github.com/trycourier/courier-node/commit/5bd81d353baecc24df27bdcfb7951657427a1230))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([d86d583](https://github.com/trycourier/courier-node/commit/d86d58376e67607a789c4961dba9cd011b093dfa))

## 7.19.2 (2026-07-10)

Full Changelog: [v7.19.1...v7.19.2](https://github.com/trycourier/courier-node/compare/v7.19.1...v7.19.2)

### Documentation

* **openapi:** canonical type-id prefixes across all examples ([#162](https://github.com/trycourier/courier-node/issues/162)) ([8e493e2](https://github.com/trycourier/courier-node/commit/8e493e2b8dc6d2d0eeccc3ca658dd5503c0028e1))
* **openapi:** use canonical type-id prefixes in id examples ([#160](https://github.com/trycourier/courier-node/issues/160)) ([5f3c839](https://github.com/trycourier/courier-node/commit/5f3c839c9aea887232c6ddc68db58654a01d7f1a))

## 7.19.1 (2026-07-09)

Full Changelog: [v7.19.0...v7.19.1](https://github.com/trycourier/courier-node/compare/v7.19.0...v7.19.1)

## 7.19.0 (2026-07-09)

Full Changelog: [v7.18.2...v7.19.0](https://github.com/trycourier/courier-node/compare/v7.18.2...v7.19.0)

### Features

* Add bulk user preference upsert and replace endpoints ([248b6a5](https://github.com/trycourier/courier-node/commit/248b6a5c477c4ca956fda150bb75d1acd6bd394f))
* Preferences v3 REST fields: section/topic description + publish body ([1fbb959](https://github.com/trycourier/courier-node/commit/1fbb959e19b9001c661faebf39bcc2bfbb811d28))

## 7.18.2 (2026-07-09)

Full Changelog: [v7.18.1...v7.18.2](https://github.com/trycourier/courier-node/compare/v7.18.1...v7.18.2)

### Chores

* update api-spec with new message resend endpoint ([dfb30cb](https://github.com/trycourier/courier-node/commit/dfb30cbbaee3748c1c93fe2545124b1a79672332))

## 7.18.1 (2026-07-07)

Full Changelog: [v7.18.0...v7.18.1](https://github.com/trycourier/courier-node/compare/v7.18.0...v7.18.1)

### Documentation

* **openapi:** document audiences filter combinator (SUP-686) ([d91894e](https://github.com/trycourier/courier-node/commit/d91894eff7728f9392cae4e774fd89f5e369d637))

## 7.18.0 (2026-07-06)

Full Changelog: [v7.17.1...v7.18.0](https://github.com/trycourier/courier-node/compare/v7.17.1...v7.18.0)

### Features

* **openapi:** Journeys cancel-by-token endpoint + send-node experiments (C-18986) ([01a28d4](https://github.com/trycourier/courier-node/commit/01a28d480692b8a16f3df3ce06dee140d53ea41d))


### Documentation

* **openapi:** reword Cancel journey runs 400 description (re-trigger deploy) ([8b9e40f](https://github.com/trycourier/courier-node/commit/8b9e40fbcf1529f188ddeffb037cb15b43c97591))
* **openapi:** reword Cancel journey runs description (re-trigger deploy) ([42868b7](https://github.com/trycourier/courier-node/commit/42868b725ef44da384bd440cfc6b9b6d420dfc1c))
* **openapi:** tighten Journeys cancel/experiment copy (C-19177) ([fa7d03e](https://github.com/trycourier/courier-node/commit/fa7d03e44ada1054ef6e4bbbfb4483e746e2fd0f))

## 7.17.1 (2026-06-25)

Full Changelog: [v7.17.0...v7.17.1](https://github.com/trycourier/courier-node/compare/v7.17.0...v7.17.1)

### Documentation

* **openapi:** add full response examples to every endpoint ([d8e02f0](https://github.com/trycourier/courier-node/commit/d8e02f0a78f297ee47c86f5f2d9c547d03f434b9))
* **openapi:** reword Cancel Submission description ([c8bad2f](https://github.com/trycourier/courier-node/commit/c8bad2f7d14b6dd136e3a0b3a3afa66a4e06f61a))
* **openapi:** reword Get Submission Checks description ([d9447c3](https://github.com/trycourier/courier-node/commit/d9447c3e56a8e7a0d3dc1618e46b21857238bc6d))
* **openapi:** reword Replace Submission Checks description ([dbe5be2](https://github.com/trycourier/courier-node/commit/dbe5be25aae296b5c957f3c25a307e1dac549e72))

## 7.17.0 (2026-06-24)

Full Changelog: [v7.16.0...v7.17.0](https://github.com/trycourier/courier-node/compare/v7.16.0...v7.17.0)

### Features

* **preferences:** workspace preference sections & nested topics endpoints ([9aa73c0](https://github.com/trycourier/courier-node/commit/9aa73c05af758bd71183ea108c0928a5d5ccc171))

## 7.16.0 (2026-06-23)

Full Changelog: [v7.15.0...v7.16.0](https://github.com/trycourier/courier-node/compare/v7.15.0...v7.16.0)

### Features

* **journeys:** add content + locale endpoints to journey-scoped templates ([c62a165](https://github.com/trycourier/courier-node/commit/c62a1651bc0c0cd9d230fcb5ea42a7630fd6148b))


### Documentation

* **journeys:** clarify checksum usage + re-trigger docs sync for journey content endpoints ([15da97d](https://github.com/trycourier/courier-node/commit/15da97de3b5a936117716452c6d396dbf7421f98))

## 7.15.0 (2026-06-17)

Full Changelog: [v7.14.0...v7.15.0](https://github.com/trycourier/courier-node/compare/v7.14.0...v7.15.0)

### Features

* **openapi:** add add-to-digest JourneyNode variant ([2ac5e99](https://github.com/trycourier/courier-node/commit/2ac5e991eec25a3bc775b7b51a1132af3c1140b3))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([1e9f14d](https://github.com/trycourier/courier-node/commit/1e9f14d398baeadc67ed54c1ea51fe3c0de7ff3b))

## 7.14.0 (2026-06-16)

Full Changelog: [v7.13.0...v7.14.0](https://github.com/trycourier/courier-node/compare/v7.13.0...v7.14.0)

### Features

* **openapi:** add DELETE /users/{id}/preferences/{topicId} ([e865950](https://github.com/trycourier/courier-node/commit/e865950d84085a7c46705d10b47d2d3c93f6edd6))

## 7.13.0 (2026-06-12)

Full Changelog: [v7.12.0...v7.13.0](https://github.com/trycourier/courier-node/compare/v7.12.0...v7.13.0)

### Features

* **digests:** document digest REST endpoints in OpenAPI spec ([97d733f](https://github.com/trycourier/courier-node/commit/97d733f3b6560055e08798f1a15aff74d7e1af94))

## 7.12.0 (2026-05-28)

Full Changelog: [v7.11.0...v7.12.0](https://github.com/trycourier/courier-node/compare/v7.11.0...v7.12.0)

### Features

* C-18612 Add Journeys `batch` node variant to OpenAPI spec ([65fb0be](https://github.com/trycourier/courier-node/commit/65fb0be53d35e01a4060f741b2b9db56f4adea72))
* Mark `settings` as required on POST /brands ([2aed30c](https://github.com/trycourier/courier-node/commit/2aed30c8f9c4f085ca777f6ee6dbc6dfbbd0dfd4))

## 7.11.0 (2026-05-19)

Full Changelog: [v7.10.2...v7.11.0](https://github.com/trycourier/courier-node/compare/v7.10.2...v7.11.0)

### Features

* [C-18380] Journeys API reference: copy + naming cleanup ([c9a62bf](https://github.com/trycourier/courier-node/commit/c9a62bfc0acd7ca403b5dac30872d8fbb1bd36e5))
* [SUP-607] Add DELETE endpoint for Courier Create tenant templates ([c5769b4](https://github.com/trycourier/courier-node/commit/c5769b4bfd047d0b3914f35403a2a6bac9a207c4))
* **api:** add journeys CRUD/publish/versioning, templates sub-resource, types ([297d6eb](https://github.com/trycourier/courier-node/commit/297d6eb106b494cb56f3722a124a096736f1f83a))
* support setting headers via env ([e7a078f](https://github.com/trycourier/courier-node/commit/e7a078f8e44790bf9332c5c06891d3fa9b148ee7))


### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([9bedc1a](https://github.com/trycourier/courier-node/commit/9bedc1a1c47359a0751e52f5f3c52592d7c896ed))


### Chores

* **format:** run eslint and prettier separately ([94cc158](https://github.com/trycourier/courier-node/commit/94cc1583b4dcfe832929c142efaf5bf8b371b42f))
* **formatter:** run prettier and eslint separately ([ee1ac34](https://github.com/trycourier/courier-node/commit/ee1ac34270e0607eb8f6f6ea884b37a7c9167e3d))
* **internal:** codegen related update ([6197029](https://github.com/trycourier/courier-node/commit/619702960b9076a75bc7138a5218d06f4b3c5dc3))
* **internal:** more robust bootstrap script ([1625ecf](https://github.com/trycourier/courier-node/commit/1625ecf85ab5a9550217acb1b6655c9ea5611fa3))
* redact api-key headers in debug logs ([ce91d48](https://github.com/trycourier/courier-node/commit/ce91d48d8a4be2500a03433a03bafd8142d78e08))
* **tests:** remove redundant File import ([2140f59](https://github.com/trycourier/courier-node/commit/2140f596a0a5436be9dceeac7d1ae40143ce12c7))

## 7.10.2 (2026-04-14)

Full Changelog: [v7.10.1...v7.10.2](https://github.com/trycourier/courier-node/compare/v7.10.1...v7.10.2)

### Bug Fixes

* **types:** flatten NotificationTemplateGetResponse, make note optional in notifications ([8d287be](https://github.com/trycourier/courier-node/commit/8d287bec01446125aaa799dad1e13f7f38785158))
* **types:** flatten NotificationTemplateResponse type structure ([238d48e](https://github.com/trycourier/courier-node/commit/238d48e57d6e3aef1d4c8fea868fd733b94fe259))

## 7.10.1 (2026-04-13)

Full Changelog: [v7.10.0...v7.10.1](https://github.com/trycourier/courier-node/compare/v7.10.0...v7.10.1)

### Bug Fixes

* **api:** correct providers update method, notifications/routing-strategies return types ([4f7a0ad](https://github.com/trycourier/courier-node/commit/4f7a0adc0e5e43847de7b26b97393f345301d03c))


### Chores

* **internal:** codegen related update ([87114df](https://github.com/trycourier/courier-node/commit/87114df9623e87b498bf9938b1d574b8ba723ea8))
* **internal:** codegen related update ([4844fd4](https://github.com/trycourier/courier-node/commit/4844fd47027894a23b3f4d3f4ab4db960c10f738))

## 7.10.0 (2026-04-08)

Full Changelog: [v7.9.0...v7.10.0](https://github.com/trycourier/courier-node/compare/v7.9.0...v7.10.0)

### Features

* **api:** add content endpoints, remove draft resource, update checks/types in notifications ([05fc09f](https://github.com/trycourier/courier-node/commit/05fc09f28ec2cd14e5dd3c5541e88274e82e416e))
* **api:** add listNotifications method to routing strategies ([0bc2d84](https://github.com/trycourier/courier-node/commit/0bc2d84d10b30e689ac7450b6b858c937e6862db))

## 7.9.0 (2026-04-01)

Full Changelog: [v7.8.0...v7.9.0](https://github.com/trycourier/courier-node/compare/v7.8.0...v7.9.0)

### Features

* **api:** add create/retrieve/archive/publish/replace methods to notifications ([7c8e91f](https://github.com/trycourier/courier-node/commit/7c8e91f69567f279fc2697b3b5e267cf4aa1c69f))
* **api:** add providers resource with CRUD and catalog endpoints ([a81a418](https://github.com/trycourier/courier-node/commit/a81a418a5f26c46dfb32f09d452f7c9d617226f8))
* **api:** add routing strategies resource ([2287006](https://github.com/trycourier/courier-node/commit/2287006e9f3a461db7063c908940a73879bc1418))
* **types:** add ElementalHTMLNodeWithType type ([e9bc05a](https://github.com/trycourier/courier-node/commit/e9bc05adea1f711c0a4d7460f91b27222119cbd2))
* **types:** add html node variant to ElementalNode ([d24c791](https://github.com/trycourier/courier-node/commit/d24c791ad66fca04c4af1c8533391c1fb1201d69))


### Chores

* **ci:** skip lint on metadata-only changes ([7ccbdd7](https://github.com/trycourier/courier-node/commit/7ccbdd751f8bf30339d38815f087c7eff977fc3e))
* **internal:** tweak CI branches ([9c79ef7](https://github.com/trycourier/courier-node/commit/9c79ef7bd1b804a9872c567e3f2aee93295805a9))
* **internal:** update gitignore ([843949b](https://github.com/trycourier/courier-node/commit/843949b7a9a0dfee2e6a5a8ab4cf8b734f40addf))


### Documentation

* add AGENTS.md for AI coding assistants ([#232](https://github.com/trycourier/courier-node/issues/232)) ([1f7de4d](https://github.com/trycourier/courier-node/commit/1f7de4d0b66be43ccfe8c7d4864fa73cb7a96e42))

## 7.8.0 (2026-03-12)

Full Changelog: [v7.7.1...v7.8.0](https://github.com/trycourier/courier-node/compare/v7.7.1...v7.8.0)

### Features

* **api:** add journeys resource with list and invoke methods ([fa91ce8](https://github.com/trycourier/courier-node/commit/fa91ce8ccf3dae80a6b6195ee2090d7c690352c3))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([4a5307f](https://github.com/trycourier/courier-node/commit/4a5307f2571ffebd68ee7fb92f776887cbb2f801))
* **types:** make timestamp fields optional in MessageDetails ([6cd35c3](https://github.com/trycourier/courier-node/commit/6cd35c3f9b8682077be6e7677e88e646d1a9b59a))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([982eea2](https://github.com/trycourier/courier-node/commit/982eea2623aed2b3f0657ddab135b5528361164e))
* **internal:** codegen related update ([4549f6e](https://github.com/trycourier/courier-node/commit/4549f6e148d525bf189113c50c840484e6718d62))
* **internal:** update dependencies to address dependabot vulnerabilities ([a69843f](https://github.com/trycourier/courier-node/commit/a69843f50b7d00a7ebde2061f923fc4be5f9e7c3))

## 7.7.1 (2026-03-03)

Full Changelog: [v7.7.0...v7.7.1](https://github.com/trycourier/courier-node/compare/v7.7.0...v7.7.1)

### Bug Fixes

* **api:** remove body_token parameter from tokens.addSingle method ([b8de6f7](https://github.com/trycourier/courier-node/commit/b8de6f7d6c936dce1b5e458b881635a4e0d920e4))
* **api:** remove brand field from ElementalContent ([2a3d25d](https://github.com/trycourier/courier-node/commit/2a3d25dac9b544179e928800dba0f53623cd3734))
* **docs/contributing:** correct pnpm link command ([d3b4a96](https://github.com/trycourier/courier-node/commit/d3b4a96b0d1112692832cff49bfd7897ec77df8c))


### Chores

* **internal/client:** fix form-urlencoded requests ([45deac0](https://github.com/trycourier/courier-node/commit/45deac06aa22be68b4ac57136d065dd85668901c))
* **internal:** avoid type checking errors with ts-reset ([88b8c18](https://github.com/trycourier/courier-node/commit/88b8c18a47ac0d71e5a58274eeb705b41dfb42c3))
* **internal:** codegen related update ([879dd2f](https://github.com/trycourier/courier-node/commit/879dd2f830081dd643bff1afafe1a4f3413f80c1))
* **internal:** remove mock server code ([cbd7d67](https://github.com/trycourier/courier-node/commit/cbd7d675567742542d481cf9275fa765524f2dae))
* update mock server docs ([f4a7c1f](https://github.com/trycourier/courier-node/commit/f4a7c1f3590b16463dd8edb1ef81a188ae276d06))


### Documentation

* add AUTO-GENERATED-OVERVIEW markers for README sync ([#228](https://github.com/trycourier/courier-node/issues/228)) ([63dc300](https://github.com/trycourier/courier-node/commit/63dc300ce3d67d339942446c86edeaa0f4aa69ee))
* sync README from mintlify-docs (2026-02-20 18:11 UTC) ([#229](https://github.com/trycourier/courier-node/issues/229)) ([f35a2aa](https://github.com/trycourier/courier-node/commit/f35a2aa144409b12c125a564a003421a9b8a7a5b))

## 7.7.0 (2026-02-06)

Full Changelog: [v7.6.3...v7.7.0](https://github.com/trycourier/courier-node/compare/v7.6.3...v7.7.0)

### Features

* **api:** add publish/replace methods to tenants.templates, versions sub-resource ([a479e13](https://github.com/trycourier/courier-node/commit/a479e1356e4c924dd93959faccc2f0bc5b220706))
* **api:** support array of recipients in send message to parameter ([e122396](https://github.com/trycourier/courier-node/commit/e1223964750961c6605fce9b5534b7f47c5912e4))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([456f32b](https://github.com/trycourier/courier-node/commit/456f32b5857119e3bce1b98d684452089f0dac25))
* **client:** avoid removing abort listener too early ([955a0ac](https://github.com/trycourier/courier-node/commit/955a0acd0c3562b8744f2d6ebcfc1a3afd3a81f0))


### Chores

* **client:** do not parse responses with empty content-length ([f6a0da2](https://github.com/trycourier/courier-node/commit/f6a0da2fc5de72f899350b471e635a26ae5fe22b))
* **client:** restructure abort controller binding ([ebbf307](https://github.com/trycourier/courier-node/commit/ebbf30710e44dfe85ffd89a021c102381210f61c))

## 7.6.3 (2026-01-27)

Full Changelog: [v7.6.2...v7.6.3](https://github.com/trycourier/courier-node/compare/v7.6.2...v7.6.3)

### Chores

* **ci:** upgrade `actions/github-script` ([9be20f2](https://github.com/trycourier/courier-node/commit/9be20f262f8e308e07f27d7f577c029a24a5729c))
* **internal:** update `actions/checkout` version ([ff49d84](https://github.com/trycourier/courier-node/commit/ff49d84985ceb2f0abd1a1672d060f171fb4773e))
* **internal:** upgrade babel, qs, js-yaml ([69281b2](https://github.com/trycourier/courier-node/commit/69281b23561b6dc18cf5da460a3cfc4dc3563936))


### Documentation

* **types:** clarify version field description in AutomationTemplate ([3b61dec](https://github.com/trycourier/courier-node/commit/3b61dec839fd7e97f8cb8877d045d2a53dcca809))

## 7.6.2 (2026-01-14)

Full Changelog: [v7.6.1...v7.6.2](https://github.com/trycourier/courier-node/compare/v7.6.1...v7.6.2)

### Chores

* fix typo in descriptions ([3e9304a](https://github.com/trycourier/courier-node/commit/3e9304abd0cb3ee2905a1c8ef2ca6add6de40d76))
* **internal:** regenerate SDK with no functional changes ([1eabb0d](https://github.com/trycourier/courier-node/commit/1eabb0d4747af6eb1077c56d0c701de3dfc4720d))
* **internal:** regenerate SDK with no functional changes ([fdf454c](https://github.com/trycourier/courier-node/commit/fdf454c4f56a9562eb4821d067a0dda22e8af4df))
* remove custom code ([68b45da](https://github.com/trycourier/courier-node/commit/68b45da055191f5b0a86995791dc5880dbed29e4))

## 7.6.1 (2026-01-12)

Full Changelog: [v7.6.0...v7.6.1](https://github.com/trycourier/courier-node/compare/v7.6.0...v7.6.1)

### Bug Fixes

* **types:** correct rules field type in NestedFilterConfig ([20636ec](https://github.com/trycourier/courier-node/commit/20636ecec7405c9c5370ac0842a8cf70a9cd16bc))


### Chores

* **internal:** regenerate SDK with no functional changes ([2230886](https://github.com/trycourier/courier-node/commit/22308868766859b3e40cf9854bec627a4a3680b1))

## 7.6.0 (2026-01-08)

Full Changelog: [v7.5.0...v7.6.0](https://github.com/trycourier/courier-node/compare/v7.5.0...v7.6.0)

### Features

* **api:** remove methods across audit-events/brands/bulk/automations/translations/tenants ([459d7de](https://github.com/trycourier/courier-node/commit/459d7deb6ec73b2f06de57c590b46f26b157f15b))


### Chores

* break long lines in snippets into multiline ([3c43d25](https://github.com/trycourier/courier-node/commit/3c43d2512f4bb4937fb40db54de74221d7d115ef))

## 7.5.0 (2025-12-29)

Full Changelog: [v7.4.0...v7.5.0](https://github.com/trycourier/courier-node/compare/v7.4.0...v7.5.0)

### Features

* **api:** add audience/slack/ms_teams/pagerduty/webhook recipient types to send.message ([236fa8b](https://github.com/trycourier/courier-node/commit/236fa8bfddfd5261c0058b78d7d44d0e060728e9))

## 7.4.0 (2025-12-16)

Full Changelog: [v7.3.0...v7.4.0](https://github.com/trycourier/courier-node/compare/v7.3.0...v7.4.0)

### Features

* Add timezone field to Delay schema ([30ff0dd](https://github.com/trycourier/courier-node/commit/30ff0dd269c78f2025c68c8ff161bb88027e381f))
* Update bulk API spec: make event required, document profile.email req… ([ec59104](https://github.com/trycourier/courier-node/commit/ec5910407ff2f6b5f7f11699ac4a275d0b6c9375))

## 7.3.0 (2025-12-08)

Full Changelog: [v7.2.0...v7.3.0](https://github.com/trycourier/courier-node/compare/v7.2.0...v7.3.0)

### Features

* Fix UsersGetAllTokensResponse to return object with tokens property i… ([18b27ab](https://github.com/trycourier/courier-node/commit/18b27abc52af02b8b50b8b87ea7edc51cd9f56c8))

## 7.2.0 (2025-12-08)

Full Changelog: [v7.1.1...v7.2.0](https://github.com/trycourier/courier-node/compare/v7.1.1...v7.2.0)

### Features

* Add event_ids field to Notification schema ([18c7b8b](https://github.com/trycourier/courier-node/commit/18c7b8bac4b0ced730b0e66dbaec51ceb2ce7664))


### Bug Fixes

* **client:** fix duplicate Go struct resulting from name derivations schema ([1160ef0](https://github.com/trycourier/courier-node/commit/1160ef07b47b8e8aae8d54cae4db64d3a12acd8b))
* **mcp:** correct code tool API endpoint ([72e7467](https://github.com/trycourier/courier-node/commit/72e74678aef30cfa05e1cc0693073c30288f98d7))
* **mcp:** return correct lines on typescript errors ([6529d6c](https://github.com/trycourier/courier-node/commit/6529d6ccacb21c8f578070c878a77325fc4450a5))


### Chores

* **internal:** codegen related update ([cc37d70](https://github.com/trycourier/courier-node/commit/cc37d7046f603f2cf299f305a6baa4c929dbc559))
* **internal:** codegen related update ([9a2a060](https://github.com/trycourier/courier-node/commit/9a2a06024865a3379eb9245e733f75a892606632))
* **internal:** upgrade eslint ([c6ecc47](https://github.com/trycourier/courier-node/commit/c6ecc47ba3f3dfcd12ecc9219b4d10b2aa380296))

## 7.1.1 (2025-12-02)

Full Changelog: [v7.1.0...v7.1.1](https://github.com/trycourier/courier-node/compare/v7.1.0...v7.1.1)

### Chores

* **client:** fix logger property type ([cca7ad7](https://github.com/trycourier/courier-node/commit/cca7ad7e5b118379ea12cdaac084cf8853e7aaec))

## 7.1.0 (2025-11-18)

Full Changelog: [v7.0.0...v7.1.0](https://github.com/trycourier/courier-node/compare/v7.0.0...v7.1.0)

### Features

* JWT scope updates ([d9fb88a](https://github.com/trycourier/courier-node/commit/d9fb88ad4c217438b599c7e9102fdaec3ae83602))
* Test ([3353a72](https://github.com/trycourier/courier-node/commit/3353a72311650979908b120068bbcd40328753c4))

## 7.0.0 (2025-11-12)

Full Changelog: [v6.7.0-alpha14...v7.0.0](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha14...v7.0.0)

### Features

* NPM enabled ([9ffc8b8](https://github.com/trycourier/courier-node/commit/9ffc8b87e88bbe42ddb638833f2d8729d0fb2fce))


### Chores

* update SDK settings ([c02aae7](https://github.com/trycourier/courier-node/commit/c02aae701bc83595cab3de554481d6adb478d815))
* update SDK settings ([b05f621](https://github.com/trycourier/courier-node/commit/b05f621c0fc674c0a251e245ba852cc4f297e26f))

## 6.7.0-alpha14 (2025-11-09)

Full Changelog: [v6.7.0-alpha13...v6.7.0-alpha14](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha13...v6.7.0-alpha14)

### Features

* **api:** api update ([d4f7b94](https://github.com/trycourier/courier-node/commit/d4f7b946b21ea9d2cc9eaabed2af2213fa096ee3))
* Spec Comment Change ([61b50d5](https://github.com/trycourier/courier-node/commit/61b50d5503ab1ea03d423b56b17f42cba389d538))
* Token Prop Description Change ([af719b7](https://github.com/trycourier/courier-node/commit/af719b77c1c96a6116d98bea350bdad94137d86c))

## 6.7.0-alpha13 (2025-11-07)

Full Changelog: [v6.7.0-alpha12...v6.7.0-alpha13](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha12...v6.7.0-alpha13)

### Features

* Attempt kick off again ([6d5c140](https://github.com/trycourier/courier-node/commit/6d5c140ba1d1e57556e4249399a3bbddaa967528))
* Organization update ([02a4c84](https://github.com/trycourier/courier-node/commit/02a4c84ab4741fdc2e32337d2adb0e1dc138e7e8))


### Bug Fixes

* Better Python Samples + Updates to naming ([1b35460](https://github.com/trycourier/courier-node/commit/1b35460ce29ddef34d784dfe19ec5650bf6bfda1))

## 6.7.0-alpha12 (2025-10-31)

Full Changelog: [v6.7.0-alpha11...v6.7.0-alpha12](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha11...v6.7.0-alpha12)

### Features

* Comment adjustment to kick of build ([81431dd](https://github.com/trycourier/courier-node/commit/81431dd1f1635329199f14ec897a78dffcab9147))


### Bug Fixes

* Comment to kick off build ([6ffb869](https://github.com/trycourier/courier-node/commit/6ffb869766427741d4afcf95f685ded65a87df6e))

## 6.7.0-alpha11 (2025-10-31)

Full Changelog: [v6.7.0-alpha10...v6.7.0-alpha11](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha10...v6.7.0-alpha11)

### Features

* Move UUID to top ([d40da56](https://github.com/trycourier/courier-node/commit/d40da56a362bbeef8c28d41e45d02611d812e0cd))

## 6.7.0-alpha10 (2025-10-18)

Full Changelog: [v6.7.0-alpha9...v6.7.0-alpha10](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha9...v6.7.0-alpha10)

### Chores

* update SDK settings ([ab6e7ec](https://github.com/trycourier/courier-node/commit/ab6e7ec94c6f910f15d712cb2b29bbcdf54401dc))
* update SDK settings ([43fbbdb](https://github.com/trycourier/courier-node/commit/43fbbdb2322c1e1287962a660187c8b6211510b4))

## 6.7.0-alpha9 (2025-10-17)

Full Changelog: [v6.7.0-alpha8...v6.7.0-alpha9](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha8...v6.7.0-alpha9)

## 6.7.0-alpha8 (2025-10-17)

Full Changelog: [v6.7.0-alpha7...v6.7.0-alpha8](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha7...v6.7.0-alpha8)

### Bug Fixes

* Dep Warning ([c38c270](https://github.com/trycourier/courier-node/commit/c38c27021d0ab20c5df419472bb3e62c4464c409))

## 6.7.0-alpha7 (2025-10-17)

Full Changelog: [v6.7.0-alpha6...v6.7.0-alpha7](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha6...v6.7.0-alpha7)

### Features

* More PHP and attempted node automerge ([ff08178](https://github.com/trycourier/courier-node/commit/ff0817814f05429a44e0035ffdf22ae1d8892a9f))


### Bug Fixes

* Updated paths for each model and go example updates ([cb651e0](https://github.com/trycourier/courier-node/commit/cb651e09153a1f366af64f6ef1c33865a80b2ad5))

## 6.7.0-alpha6 (2025-10-14)

Full Changelog: [v6.7.0-alpha5...v6.7.0-alpha6](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha5...v6.7.0-alpha6)

### Features

* Changes to spec, examples and scripts ([ab64e67](https://github.com/trycourier/courier-node/commit/ab64e6721b85ace43d4c0808b1b369488d86f5b3))

## 6.7.0-alpha5 (2025-10-10)

Full Changelog: [v6.7.0-alpha4...v6.7.0-alpha5](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha4...v6.7.0-alpha5)

### Features

* **api:** manual updates ([e471eac](https://github.com/trycourier/courier-node/commit/e471eaca1fa56158bb19c29d4ec605cc509874d2))
* Examples and ref polish ([1650602](https://github.com/trycourier/courier-node/commit/165060251b8db0303f94c0492a68cff5a087ae1a))
* Kick of merge attempt ([54184b4](https://github.com/trycourier/courier-node/commit/54184b4ba18a1ed6a02e3d98b12e6a5e36ca82e0))
* Model sync ([cb668d9](https://github.com/trycourier/courier-node/commit/cb668d9a149ba6b43dd7634c6e561dedc7bd4baf))
* Polish and Kick of Java Kit Gen ([4d53a63](https://github.com/trycourier/courier-node/commit/4d53a63b1da6c0b01b592bf37a14a48cfc0a7d7a))
* Template Id ([c6657b2](https://github.com/trycourier/courier-node/commit/c6657b2bf9516b860a68091094dbd84adc445cb5))
* Test Github Action ([c394568](https://github.com/trycourier/courier-node/commit/c394568b2ce593afd62c03905a781082b2ef222c))
* Test stainless open action ([d558f6a](https://github.com/trycourier/courier-node/commit/d558f6a5d01d1a870c13314bb5a682006bd51896))

## 6.7.0-alpha4 (2025-10-07)

Full Changelog: [v6.7.0-alpha3...v6.7.0-alpha4](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha3...v6.7.0-alpha4)

### Features

* **api:** manual updates ([af1faa3](https://github.com/trycourier/courier-node/commit/af1faa37d29198904c54f8bb67d8f216f8565b81))

## 6.7.0-alpha3 (2025-10-07)

Full Changelog: [v6.7.0-alpha2...v6.7.0-alpha3](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha2...v6.7.0-alpha3)

### Features

* **api:** manual updates ([3f504d0](https://github.com/trycourier/courier-node/commit/3f504d0ebc5973d4e6ccb9c093ff35e94e2c756a))
* **api:** manual updates ([4465a51](https://github.com/trycourier/courier-node/commit/4465a51c03ce22dc91bc97ade1d78d85c8a8cb45))

## 6.7.0-alpha2 (2025-10-07)

Full Changelog: [v6.7.0-alpha1...v6.7.0-alpha2](https://github.com/trycourier/courier-node/compare/v6.7.0-alpha1...v6.7.0-alpha2)

### Chores

* update SDK settings ([ed8785b](https://github.com/trycourier/courier-node/commit/ed8785b6c6e3478320d603c918cd8317a812c250))

## 6.7.0-alpha1 (2025-10-07)

Full Changelog: [v6.6.1-alpha0...v6.7.0-alpha1](https://github.com/trycourier/courier-node/compare/v6.6.1-alpha0...v6.7.0-alpha1)

### Features

* **api:** manual updates ([e02e62a](https://github.com/trycourier/courier-node/commit/e02e62a089b1a8e5274adb4bfdde8019bbd1f2c7))
* **api:** manual updates ([1aaa7ac](https://github.com/trycourier/courier-node/commit/1aaa7acdf5c31042ebada47380446f309a9c2b81))
* **api:** manual updates ([2fb74d6](https://github.com/trycourier/courier-node/commit/2fb74d6e51bf884d451990c8cf300e27fdec8023))
* **api:** manual updates ([ac55f5f](https://github.com/trycourier/courier-node/commit/ac55f5f3d6f155eb9e419e756a4d5781cfc62d0c))
* **api:** manual updates ([7e57c98](https://github.com/trycourier/courier-node/commit/7e57c98785f0bfb35879e670a286bae7571faf30))
* **api:** manual updates ([951f1c8](https://github.com/trycourier/courier-node/commit/951f1c8a7e1c04b90816ef76aa04be903fc37348))
* **api:** manual updates ([4f2884a](https://github.com/trycourier/courier-node/commit/4f2884a44ffff0919beaf864ee9780139216a851))
* **api:** manual updates ([69749b3](https://github.com/trycourier/courier-node/commit/69749b370052d0d94008b10d5d675b8a3efc26c0))
* **api:** manual updates ([1c6c779](https://github.com/trycourier/courier-node/commit/1c6c77995d137c0350152c90d379c6aa8f38c02e))
* **api:** manual updates ([d34383e](https://github.com/trycourier/courier-node/commit/d34383edcdc2f9d87c1cfc411865c39d5c061d59))
* **api:** manual updates ([0291b2c](https://github.com/trycourier/courier-node/commit/0291b2c4518c1ba14191e6b905e9c8fa5d34a6da))
* **api:** manual updates ([89ddc36](https://github.com/trycourier/courier-node/commit/89ddc36ae5f8531cc621beb27cbc475e1972f178))
* **api:** manual updates ([9f508fb](https://github.com/trycourier/courier-node/commit/9f508fb5cd0d7e5519110f4d70b9133b2780cb40))
* **api:** manual updates ([43c6aa3](https://github.com/trycourier/courier-node/commit/43c6aa3698462b549236718dd920ff733aa8ca90))
* **api:** manual updates ([73a3de4](https://github.com/trycourier/courier-node/commit/73a3de41aad159b4105931971ce0864d8cba91d2))
* **api:** manual updates ([6be37a8](https://github.com/trycourier/courier-node/commit/6be37a85b5105f6e3477b5333a15eda5a0b0c4b6))
* **api:** manual updates ([60035d6](https://github.com/trycourier/courier-node/commit/60035d6cac1b599e2d6d5d45cc77d120063cdb0d))
* **api:** manual updates ([252f56f](https://github.com/trycourier/courier-node/commit/252f56f49adb8a39b00fadddabc69159be6da627))
* **api:** manual updates ([cce8bd5](https://github.com/trycourier/courier-node/commit/cce8bd5741c59b4682113223e105534a86629dd7))
* **api:** manual updates ([60d1a06](https://github.com/trycourier/courier-node/commit/60d1a0669bbc66fc3d1e447aa5f1939cedb61a9f))
* **api:** manual updates ([df1dd2b](https://github.com/trycourier/courier-node/commit/df1dd2b21eb80517dadbba8cf1085da04e65f0a8))
* **api:** manual updates ([366dd66](https://github.com/trycourier/courier-node/commit/366dd66a42fd31469f11e43603a41a0887c9bc76))
* **api:** manual updates ([1b7c8d5](https://github.com/trycourier/courier-node/commit/1b7c8d502e1a11125dbd5bb087543a46c6770cc8))
* **api:** manual updates ([5830280](https://github.com/trycourier/courier-node/commit/5830280ec5dc225a9f047d4e93ebf626170edb1f))
* **api:** manual updates ([d028295](https://github.com/trycourier/courier-node/commit/d02829584be4e04a8fa691c0b09f27b15918a486))
* **api:** manual updates ([464de12](https://github.com/trycourier/courier-node/commit/464de12d2ecc8eac48e05d3feacd71b8b18fd8e1))
* **api:** manual updates ([683868e](https://github.com/trycourier/courier-node/commit/683868e931d3fd74f82e623cf53635dcd92a05c3))
* **api:** manual updates ([0308dd6](https://github.com/trycourier/courier-node/commit/0308dd6a0b2601a0094ea6e00918bd2588dd02cf))


### Chores

* **internal:** use npm pack for build uploads ([843bca4](https://github.com/trycourier/courier-node/commit/843bca44157f906c81d1a3f81d0b9f992b522620))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([c71601d](https://github.com/trycourier/courier-node/commit/c71601d31394b72672c573fa0c2e12146e3c5a13))
* update SDK settings ([1ee64cb](https://github.com/trycourier/courier-node/commit/1ee64cb8eb748ad440dbee2d359c30ed21c407c9))

## 6.6.1-alpha0 (2025-10-01)

Full Changelog: [v0.0.1...v6.6.1-alpha0](https://github.com/trycourier/courier-node/compare/v0.0.1...v6.6.1-alpha0)

### Features

* **api:** manual updates ([4c5fdd7](https://github.com/trycourier/courier-node/commit/4c5fdd78807bca7b83143688338fb4ade8ef1b90))
* **api:** manual updates ([241891d](https://github.com/trycourier/courier-node/commit/241891d442d8373a903cf352fc247a9778cd5dce))


### Performance Improvements

* faster formatting ([2b0c24f](https://github.com/trycourier/courier-node/commit/2b0c24f766a8d20e6696cb74c1b23e367c9f34f4))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([e650eb4](https://github.com/trycourier/courier-node/commit/e650eb427a5f01566c7237bdfc90ef5719951e63))
* **internal:** codegen related update ([5f99283](https://github.com/trycourier/courier-node/commit/5f9928367815efd4bb3e48d28f6548a67c623da1))
* **internal:** codegen related update ([46a0f07](https://github.com/trycourier/courier-node/commit/46a0f0729ab79994cfab403cf224c0782b17aa53))
* **internal:** fix incremental formatting in some cases ([051e283](https://github.com/trycourier/courier-node/commit/051e283756ac00d2dd223f0b5c65f1a96ed454b8))
* **internal:** ignore .eslintcache ([444019d](https://github.com/trycourier/courier-node/commit/444019dae3c4cbc301d780477dff473e0b592dd0))
* **internal:** remove .eslintcache ([5737d28](https://github.com/trycourier/courier-node/commit/5737d282f58611aa0985454eb84c4cdf31cc7f4a))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([77e2775](https://github.com/trycourier/courier-node/commit/77e27758f6ab272a9351e3ae4fd26d35046da588))
* update SDK settings ([9364adc](https://github.com/trycourier/courier-node/commit/9364adc8807a5485af7a21e1e52046daaf7f07e2))
* update SDK settings ([98acf77](https://github.com/trycourier/courier-node/commit/98acf7762fcd7c8a968dd8dfb9c1d3ab30fc6bb0))

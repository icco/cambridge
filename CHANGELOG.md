## [1.0.1](https://github.com/icco/cambridge/compare/v1.0.0...v1.0.1) (2027-01-02)

### Miscellaneous Chores

* **deps:** bump minimatch from 11.0.23 to 11.0.31 ([#55](https://github.com/icco/cambridge/issues/55)) ([d421d98](https://github.com/icco/cambridge/commit/d421d987f95819293c323f37305e7d07c1b4b701))

## 1.0.0 (2026-12-28)

### Features

* add author clock page ([#32](https://github.com/icco/cambridge/issues/32)) ([60dfb75](https://github.com/icco/cambridge/commit/60dfb75d0a798e85573b69abef9c00a99a455a3c))
* add social media image ([#34](https://github.com/icco/cambridge/issues/34)) ([5448d01](https://github.com/icco/cambridge/commit/5448d01e91d2bfe32104ec7493b205c7d92b3556))
* analog world clock wall ([#4](https://github.com/icco/cambridge/issues/4)) ([55af27e](https://github.com/icco/cambridge/commit/55af27e6c03cf71d06dcc93e3b6cabe5d53736d3))
* **author:** add real quotes from ebook library ([#33](https://github.com/icco/cambridge/issues/33)) ([c7363e5](https://github.com/icco/cambridge/commit/c7363e5c58e15e6f87b456f3ce6b933596973521))
* darken the backdrop with cambridge daylight ([#5](https://github.com/icco/cambridge/issues/5)) ([0a3b5d7](https://github.com/icco/cambridge/commit/0a3b5d7259ce588fb0a13af50a9e4bc7718bee80))
* flow the backdrop colour fields visibly ([#8](https://github.com/icco/cambridge/issues/8)) ([0810cbd](https://github.com/icco/cambridge/commit/0810cbd122221ca8783321aa79f3abac1e11ff1e))
* **quotes:** fill thin minutes from project gutenberg ([#37](https://github.com/icco/cambridge/issues/37)) ([90a466d](https://github.com/icco/cambridge/commit/90a466df23e9d472b5bc13bbdf30931c17906990))
* read zoned time with temporal ([#6](https://github.com/icco/cambridge/issues/6)) ([3bf148f](https://github.com/icco/cambridge/commit/3bf148f0213aa6aefef5907240835624e71d7f72))
* show celsius beside fahrenheit in smaller type ([#28](https://github.com/icco/cambridge/issues/28)) ([4bd532a](https://github.com/icco/cambridge/commit/4bd532a2484fc76f29bd30caa8f09b066521d773))
* show the next few hours of weather ([#29](https://github.com/icco/cambridge/issues/29)) ([0259bc0](https://github.com/icco/cambridge/commit/0259bc0ee3d0edb419812b53f4130a43a20b7ab0))
* written date with cambridge weather ([#9](https://github.com/icco/cambridge/issues/9)) ([5f93d37](https://github.com/icco/cambridge/commit/5f93d37c306540511b694346ddbd3f33bd641f8c))

### Bug Fixes

* **ci:** cut a daily release with semantic-release ([#53](https://github.com/icco/cambridge/issues/53)) ([70a6796](https://github.com/icco/cambridge/commit/70a67964e9f9a822cf9ead4b80fbbdd07d3c9b1b))
* **ci:** cut a major release for untyped breaking commits ([#54](https://github.com/icco/cambridge/issues/54)) ([0bcf2fd](https://github.com/icco/cambridge/commit/0bcf2fd90b194ea65697216a227f892dbce64769))
* **ci:** pin actions and match production versions ([#21](https://github.com/icco/cambridge/issues/21)) ([ac4650f](https://github.com/icco/cambridge/commit/ac4650f630023a2c12822cc934d0a1914dded59d))
* **deps:** hold eslint at 9 until next's plugins support 10 ([#10](https://github.com/icco/cambridge/issues/10)) ([78a6f7a](https://github.com/icco/cambridge/commit/78a6f7a49b86533832d7a65402ce2a632646de2e))
* draw the backdrop into one small canvas ([#11](https://github.com/icco/cambridge/issues/11)) ([d47961d](https://github.com/icco/cambridge/commit/d47961d5530b09ffe50d3c509378456e0ebf5396))
* drop the openssl ca workaround now that node 26.12.1 ships ([#18](https://github.com/icco/cambridge/issues/18)) ([d92fdcb](https://github.com/icco/cambridge/commit/d92fdcb8c8846884a2b976ce19dd86f96894bbe8)), closes [#17](https://github.com/icco/cambridge/issues/17)
* drop unsafe-inline from script-src ([#49](https://github.com/icco/cambridge/issues/49)) ([0b3afd8](https://github.com/icco/cambridge/commit/0b3afd8827eb30639c0cf922a888ed2fc0dc47dc)), closes [icco/nextjs-template#21](https://github.com/icco/nextjs-template/issues/21)
* fill the viewport with the backdrop on any aspect ratio ([#7](https://github.com/icco/cambridge/issues/7)) ([84a5973](https://github.com/icco/cambridge/commit/84a5973ec7dc0f525ee93a0557d598bd94f75769))
* incorrect npmrc ([c54f48a](https://github.com/icco/cambridge/commit/c54f48a1fed9716ea5a9dd1500ef9adc5c0eb594))
* polyfill temporal for safari ([#13](https://github.com/icco/cambridge/issues/13)) ([70b27a5](https://github.com/icco/cambridge/commit/70b27a5eb7174a37865d43bc714958c5dbef8e16))
* **quotes:** only show whole-sentence quotes on the author clock ([#35](https://github.com/icco/cambridge/issues/35)) ([941434f](https://github.com/icco/cambridge/commit/941434fb048d0cec3dfb98ab57cdddaa6845093c))
* **quotes:** regenerate author clock quotes with the whole-sentence extractor ([#36](https://github.com/icco/cambridge/issues/36)) ([871959e](https://github.com/icco/cambridge/commit/871959e7f021c0b8ff1e48a39efd3c453a7a2059))
* show a cloud and log an error for unknown weather codes ([#30](https://github.com/icco/cambridge/issues/30)) ([e6953b0](https://github.com/icco/cambridge/commit/e6953b0801cc38f7cd913e9133a403f4d6f5318e))
* stop the backdrop bleeding at the screen edges ([#14](https://github.com/icco/cambridge/issues/14)) ([05d9e34](https://github.com/icco/cambridge/commit/05d9e3427a192e21e4d594643b94607165b1dff8))
* use patched system ca store for node until emudhra fix ships ([#17](https://github.com/icco/cambridge/issues/17)) ([b059327](https://github.com/icco/cambridge/commit/b059327d72f0e4782ac471fdd5d1bb3d4b59bd5e))

### Documentation

* bring the readme up to date ([#12](https://github.com/icco/cambridge/issues/12)) ([94cff6c](https://github.com/icco/cambridge/commit/94cff6c518c3b97eb9d14322d18c512f53dcee2e))

### Miscellaneous Chores

* add docker config ([ccf95a8](https://github.com/icco/cambridge/commit/ccf95a84a688580ce08209daaefaf347b264bc1a))
* **build:** clean up pnpm minimum release age excludes ([#39](https://github.com/icco/cambridge/issues/39)) ([b1cdf80](https://github.com/icco/cambridge/commit/b1cdf8096d8eb3332ef3a630ebf9d3fc95db95aa))
* bump actions/setup-node from 7.0.0 to 7.1.0 ([#1](https://github.com/icco/cambridge/issues/1)) ([c63b31b](https://github.com/icco/cambridge/commit/c63b31bacf650599d3e83a12c8fb68a0ec4155d0))
* delete old plans ([d2d9eae](https://github.com/icco/cambridge/commit/d2d9eaeb74c4d44beed10ee733a70d2626b94c30))
* **deps:** bump actions/setup-node from 7.1.0 to 7.2.0 in the github-actions group ([#47](https://github.com/icco/cambridge/issues/47)) ([237825c](https://github.com/icco/cambridge/commit/237825cd245b6c3ff06eb6a3bfa4d47dbdb41c1e))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#43](https://github.com/icco/cambridge/issues/43)) ([e5bc9fb](https://github.com/icco/cambridge/commit/e5bc9fb8a63f2000486eb52c09dec84410354651))
* **deps:** bump docker/login-action from 4.7.0 to 4.8.0 in the github-actions group ([#25](https://github.com/icco/cambridge/issues/25)) ([90f91ec](https://github.com/icco/cambridge/commit/90f91ec7caf64350760f25301fcdb9ef8c5b723f))
* **deps:** bump minimatch from 11.0.8 to 11.0.10 ([#44](https://github.com/icco/cambridge/issues/44)) ([7da98de](https://github.com/icco/cambridge/commit/7da98de6fb9c94bf2138e0e5f429694596631b0d))
* **deps:** bump the github-actions group with 2 updates ([#16](https://github.com/icco/cambridge/issues/16)) ([6195d3e](https://github.com/icco/cambridge/commit/6195d3e9c44766d8b264a69f38696daf00591b87))
* **deps:** bump the github-actions group with 2 updates ([#19](https://github.com/icco/cambridge/issues/19)) ([4d17400](https://github.com/icco/cambridge/commit/4d174000e913bca58bb32f8e96f554c5b64feeed))
* **deps:** bump the github-actions group with 2 updates ([#20](https://github.com/icco/cambridge/issues/20)) ([9f7ec39](https://github.com/icco/cambridge/commit/9f7ec391b83e764e012552c6750a10df4427391f))
* **deps:** bump the github-actions group with 3 updates ([#41](https://github.com/icco/cambridge/issues/41)) ([9e3af4c](https://github.com/icco/cambridge/commit/9e3af4c557e5bd1f5cff694e04c526ba941ac70a))
* **deps:** bump the github-actions group with 3 updates ([#45](https://github.com/icco/cambridge/issues/45)) ([aff9a15](https://github.com/icco/cambridge/commit/aff9a150ca32f1263df6064d4f089e42febe91e1))
* **deps:** bump the github-actions group with 3 updates ([#50](https://github.com/icco/cambridge/issues/50)) ([1a1befb](https://github.com/icco/cambridge/commit/1a1befbcabfb83c8cf9dbc31f18d8eabab15fb2e))
* **deps:** bump the npm group across 1 directory with 8 updates ([#26](https://github.com/icco/cambridge/issues/26)) ([0735083](https://github.com/icco/cambridge/commit/0735083f1fa3062aa55deb22a17f3c0a9572d462))
* **deps:** bump the npm group with 2 updates ([#23](https://github.com/icco/cambridge/issues/23)) ([1dac4a1](https://github.com/icco/cambridge/commit/1dac4a1c81c480800a34673132423a77626f7033))
* **deps:** bump the npm group with 3 updates ([#42](https://github.com/icco/cambridge/issues/42)) ([79166e4](https://github.com/icco/cambridge/commit/79166e461974281bdbf1af9aa929d631954f1852))
* **deps:** bump the npm group with 4 updates ([#24](https://github.com/icco/cambridge/issues/24)) ([e75efb1](https://github.com/icco/cambridge/commit/e75efb15bde567a01831f9b04962b81202741074))
* **deps:** bump the npm group with 6 updates ([#22](https://github.com/icco/cambridge/issues/22)) ([24e205e](https://github.com/icco/cambridge/commit/24e205e5a3ca04a02a3048e32c4ab9b198789b25))
* **deps:** bump the npm group with 6 updates ([#48](https://github.com/icco/cambridge/issues/48)) ([9faf8ca](https://github.com/icco/cambridge/commit/9faf8caa70c54934ac6288188a881cf0caeb0d58))
* **deps:** bump the npm group with 7 updates ([#46](https://github.com/icco/cambridge/issues/46)) ([92de769](https://github.com/icco/cambridge/commit/92de769aebdf9d2ad3a3c9031b84d1c80e40f5e8))
* **deps:** bump the npm group with 9 updates ([#51](https://github.com/icco/cambridge/issues/51)) ([d5e5e57](https://github.com/icco/cambridge/commit/d5e5e57f004333fed27c6c431faee0c92438fa1b))
* **deps:** drop heroicons ([#40](https://github.com/icco/cambridge/issues/40)) ([9502c27](https://github.com/icco/cambridge/commit/9502c27e13614f535e30fc878efcaaa70f1f55c0))
* **deps:** group dependabot updates with a 7 day cooldown ([#15](https://github.com/icco/cambridge/issues/15)) ([7588cd9](https://github.com/icco/cambridge/commit/7588cd90a07e4f14a33480e19e99463c4a070674))
* **deps:** upgrade dependencies ([#52](https://github.com/icco/cambridge/issues/52)) ([85e2728](https://github.com/icco/cambridge/commit/85e27282d780fb754dcac2a6490a43233c0d6d44))
* pnpm upgrade ([b168a93](https://github.com/icco/cambridge/commit/b168a9351ccf6b7710257c5e8edeb2965772d68d))
* pnpm upgrade ([09c1691](https://github.com/icco/cambridge/commit/09c1691823be050e67f5f818d8ba8e5da604488d))
* **telemetry:** export opentelemetry traces ([#31](https://github.com/icco/cambridge/issues/31)) ([4407398](https://github.com/icco/cambridge/commit/44073981e373e0a09c3ff33998029df5870417b9))

### Other Changes

* Initial commit ([8514cc7](https://github.com/icco/cambridge/commit/8514cc7b90ace1afceed0d357225a15ba5e6c158))

# npm audit evidence — 18 December 2026

Scope: npm dependency lockfile; not an APK inventory. No legal verification or permissions implied.

## Review-required entries

- node_modules/@expo/fingerprint/node_modules/minimatch @ 10.2.6 — BlueOak-1.0.0
- node_modules/argparse @ 2.0.1 — Python-2.0
- node_modules/caniuse-lite @ 1.0.30001835 — CC-BY-4.0
- node_modules/chownr @ 3.0.0 — BlueOak-1.0.0
- node_modules/glob @ 13.0.7 — BlueOak-1.0.0
- node_modules/glob/node_modules/minimatch @ 10.2.6 — BlueOak-1.0.0
- node_modules/graceful-fs @ 4.2.12 — BlueOak-1.0.0
- node_modules/lightningcss @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-android-arm64 @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-darwin-arm64 @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-darwin-x64 @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-freebsd-x64 @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-linux-arm-gnueabihf @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-linux-arm64-gnu @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-linux-arm64-musl @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-linux-x64-gnu @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-linux-x64-musl @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-win32-arm64-msvc @ 1.33.0 — MPL-2.0
- node_modules/lightningcss-win32-x64-msvc @ 1.33.0 — MPL-2.0
- node_modules/minipass @ 7.1.3 — BlueOak-1.0.0
- node_modules/node-forge @ 1.4.5 — (BSD-3-Clause OR GPL-2.0)
- node_modules/path-scurry @ 2.0.2 — BlueOak-1.0.0
- node_modules/path-scurry/node_modules/lru-cache @ 11.6.0 — BlueOak-1.0.0
- node_modules/qrcode-terminal @ 0.11.0 — UNKNOWN
- node_modules/requireg @ 0.2.2 — UNKNOWN
- node_modules/sax @ 2.0.0 — BlueOak-1.0.0
- node_modules/tar @ 7.5.24 — BlueOak-1.0.0
- node_modules/tar/node_modules/yallist @ 5.0.0 — BlueOak-1.0.0

## Notice gaps (installed paths without matching top-level legal files)

- node_modules/@expo/cli
- node_modules/@expo/plist
- node_modules/@expo/ws-tunnel
- node_modules/@react-native/assets-registry
- node_modules/@react-native/babel-plugin-codegen
- node_modules/@react-native/babel-preset
- node_modules/@react-native/codegen
- node_modules/@react-native/community-cli-plugin
- node_modules/@react-native/debugger-frontend
- node_modules/@react-native/dev-middleware
- node_modules/@react-native/gradle-plugin
- node_modules/@react-native/js-polyfills
- node_modules/@react-native/normalize-colors
- node_modules/babel-plugin-react-compiler
- node_modules/babel-preset-expo
- node_modules/bplist-parser
- node_modules/expo
- node_modules/expo-asset
- node_modules/expo-camera
- node_modules/expo-constants
- node_modules/expo-file-system
- node_modules/expo-font
- node_modules/expo-keep-awake
- node_modules/expo-modules-autolinking
- node_modules/expo-modules-core
- node_modules/expo-server
- node_modules/imurmurhash
- node_modules/jimp-compact
- node_modules/metro
- node_modules/metro-babel-transformer
- node_modules/metro-cache
- node_modules/metro-cache-key
- node_modules/metro-config
- node_modules/metro-core
- node_modules/metro-file-map
- node_modules/metro-minify-terser
- node_modules/metro-resolver
- node_modules/metro-runtime
- node_modules/metro-source-map
- node_modules/metro-symbolicate
- node_modules/metro-transform-plugins
- node_modules/metro-transform-worker
- node_modules/ob1
- node_modules/react-devtools-core
- node_modules/react-native/node_modules/@react-native/virtualized-lists
- node_modules/simple-plist/node_modules/bplist-parser
- node_modules/stream-buffers
- node_modules/structured-headers

## Uninstalled optional/platform paths

- node_modules/fsevents
- node_modules/lightningcss-android-arm64
- node_modules/lightningcss-darwin-arm64
- node_modules/lightningcss-darwin-x64
- node_modules/lightningcss-freebsd-x64
- node_modules/lightningcss-linux-arm-gnueabihf
- node_modules/lightningcss-linux-arm64-gnu
- node_modules/lightningcss-linux-arm64-musl
- node_modules/lightningcss-linux-x64-musl
- node_modules/lightningcss-win32-arm64-msvc
- node_modules/lightningcss-win32-x64-msvc

Assessment test, scanner unit tests and JSX syntax parse passed. License gate failed (expected). npm ci completed with scripts disabled. Full native build and app behaviour unverified.

Local npm audit --omit=dev (registry results): 22 dependency findings, 19 moderate and 3 high, no critical. These counts include transitive affected packages and are not evidence of exploitability on device. Review each advisory and patch with Expo compatibility tests before release.

## Verification after commit
GitHub Actions run https://github.com/Shailesh-V8/truthlens-ai/actions/runs/50274016755: dependency installation and both test suites succeeded; final license step failed as expected. Local Expo public config resolved camera permission, RECORD_AUDIO blocked and allowBackup false. Metro Android export succeeded: 576 modules, 1.82 MB Hermes JavaScript bundle. This is not an APK/AAB or native device test. High npm audit findings: image-size, postcss and tar; investigate compatible patches and native exposure, not automatic major downgrade. No paid services activated.

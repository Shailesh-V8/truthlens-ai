# BehavIQ open-source register
Audit snapshot: 18 December 2026. Preliminary technical compliance review, not legal clearance.

## Direct packages resolved and inspected locally
| Package | Locked version | Package metadata | Evidence |
|---|---|---|---|
| expo | 54.0.38 | MIT | https://github.com/expo/expo/blob/main/LICENSE |
| expo-camera | 17.0.10 | MIT | Expo monorepo license above |
| react | 19.1.0 | MIT | https://github.com/react/react/blob/main/LICENSE |
| react-native | 0.81.5 | MIT | https://github.com/facebook/react-native/blob/main/packages/react-native/LICENSE |

The four installed package manifests agree with the lockfile. React and React Native include LICENSE files. Expo and expo-camera did not include a top-level LICENSE in the installed package; archive the exact version's upstream text, copyright and release mapping before distribution. Repository-level current licenses corroborate metadata, but do not substitute for the exact-version notice record.

expo-audio (~1.0.0) was declared in the old prototype and is now removed pending safe recording/deletion and Android tests.

## Candidate technology (not installed or approved)
| Component | Upstream core license indication | Authoritative source | Decision |
|---|---|---|---|
| MediaPipe | Apache-2.0 | https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE | Evaluate Android Tasks + exact models |
| OpenCV | Apache-2.0 current releases | https://github.com/opencv/opencv/blob/4.x/LICENSE | Defer; avoid redundant runtime |
| Whisper | MIT code and original weights | https://github.com/openai/whisper#license | Evaluate offline mobile port and exact model |
| Vosk | Apache-2.0 core | https://github.com/alphacep/vosk-api | Alternative; per-model review |
| ONNX Runtime | MIT | https://github.com/microsoft/onnxruntime/blob/main/LICENSE | Only if selected model needs it |
| LiteRT | Apache-2.0 | https://github.com/google-ai-edge/litert | Evaluate only if needed |
| SQLite | Public-domain core | https://www.sqlite.org/copyright.html | Evaluate exact mobile binding/extension |
| i18next | MIT | https://github.com/i18next/i18next/blob/master/LICENSE | Evaluate for translation |
| Apache ECharts | Apache-2.0 | https://github.com/apache/echarts/blob/master/LICENSE | Defer; native editable UI may suffice |

No external runtime API or hosted EAS service was activated. Free license does not imply free hosted usage.

## Automatic scan results
The npm v3 lockfile records 629 dependency paths, including optional and platform-specific entries; it is not a list of everything shipped in the APK. 28 entries flagged for review by the conservative allowlist. The issues include 12 MPL-2.0 paths (lightningcss and platform binaries), 11 BlueOak-1.0.0 paths, Python-2.0 (argparse), CC-BY-4.0 (caniuse-lite), a BSD/GPL dual expression (node-forge), and two unknown licenses (qrcode-terminal and requireg). These are review flags, not findings of infringement; build-only dependencies may never be distributed. Determine shipped versus build-only, then record exact license, copyright, obligations and disposition. The scanner also flags sources/integrity not matching its policy. Local installed-package notice inventory found 48 packages without matching top-level notice files and 11 lock paths not installed on this platform. Verify README notices and upstream archives, any nested notices, and the actual distribution.

MPL is not inherently incompatible with commercial distribution; review covered-file/source availability obligations if covered executable code is shipped (https://www.mozilla.org/en-US/MPL/2.0/FAQ/). Dual licenses require documented choice; no automatic blanket approval. MIT notice obligations: https://opensource.org/license/mit. Apache notice/modification requirements: https://www.apache.org/licenses/LICENSE-2.0.

## Gate
Run npm ci --ignore-scripts, npm test, npm run compliance:check -- --notices. The scan currently fails by design. No bypass or blanket exceptions. Re-evaluate the build graph and archive evidence. Generate a native Gradle/Maven dependency list and Android artifact inventory, and reconcile both with the npm SBOM. For each newly approved exact version, document path, source URL, license text, owner, distribution scope, obligations, reviewer/date and any exception.

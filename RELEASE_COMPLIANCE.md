# Release gates — no production distribution until cleared
Technical status as of 18 December 2026:
- [x] Resolve npm lockfile and generate preliminary npm-only SBOM
- [x] Assessment and scanner unit tests passed locally
- [x] Add automated conservative npm license gate
- [x] Disable unsafe prototype recording and configure microphone permission block, Android backup disablement
- [x] Verify GitHub workflow execution (test suites passed, licence gate intentionally failed)
- [x] Android JavaScript bundle exported via Metro (not an APK)
- [ ] Make compliance check required for release/branch protection; no paid service activation
- [ ] Resolve 28 npm license/provenance review flags; reconcile actual shipped dependencies
- [ ] Complete 48 installed-package notice gaps and any skipped platform paths; include exact full notices
- [ ] Inventory Gradle/Maven, native binaries, fonts, assets, model files and review their rights
- [ ] Check npm/native security advisories; upgrade or remediate where compatible
- [ ] Verify Expo-generated Android manifest and network traces on a signed release build
- [ ] Test 18+ user flow, camera denial/withdrawal, lifecycle, clearing session, legacy recording deletion guidance and backup
- [ ] Specify legal publisher/rights holder, privacy contact, effective date and jurisdiction; counsel review
- [ ] Trademark clearance for BehavIQ and package/store identifiers
- [ ] Original content expert review, cognitive interviews, pilot and independent validation before claims
- [ ] Approve and publish privacy notice, terms, final license notices; confirm compliance in relevant countries
- [ ] Check repository visibility and contributor rights; no assumption public content can be reclaimed
- [ ] Native build, device tests and signed APK/AAB review

AdMob and Google Play Console excluded per owner instruction. Future integration is a separate privacy, SDK and notice review; no sensitive assessment data for advertising. The workflow can flag issues but cannot itself certify legal compliance or stop a manual release until repository/production gates are enforced.

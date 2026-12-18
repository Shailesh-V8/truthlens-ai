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
- [x] Proposed legal publisher and intended owner designated by user: VionData Partners Pte Ltd, Singapore (19 December 2026)
- [ ] Verify ACRA profile, legal spelling, UEN, registered office, corporate authority and relevant business activities; obtain internal approvals
- [ ] Complete rights-chain review and signed assignments/licences where needed; verify corporate control of repository, developer accounts and signing keys
- [x] Owner approved a proposed common product contact: support@viondatapartners.com
- [ ] Confirm existing DPO or formally designate one; verify the proposed mailbox is delivered to and monitored by authorised staff, with confidential routing to DPO/security lead; publish appropriate business contact, approve data flow, retention, rights and breach processes
- [ ] Confirm jurisdiction, contact and effective date; approve final privacy policy and terms with legal reviewer; assess launch territories
- [ ] **BRAND HOLD:** exact/similar existing BehavIQ commercial products found; Viontive recommended after preliminary public screening; owner selection and formal similar-mark clearance remain pending, then check package/store identifiers (TRADEMARK_REVIEW.md). No public promotion under disputed name pending clearance.
- [ ] Original content expert review, cognitive interviews, pilot and independent validation before claims
- [ ] Approve and publish privacy notice, terms, final license notices; confirm compliance in relevant countries
- [ ] Check repository visibility and contributor rights; no assumption public content can be reclaimed
- [ ] Native build, device tests and signed APK/AAB review

AdMob and Google Play Console excluded per owner instruction. Future integration is a separate privacy, SDK and notice review; no sensitive assessment data for advertising. The workflow can flag issues but cannot itself certify legal compliance or stop a manual release until repository/production gates are enforced.


Ownership/compliance review 19 December 2026: documentation revised; proposed publisher confirmed by user, not an executed title transfer. Repository remains public. No regulator filing, trademark application, account transfer, name change or additional paid service was authorised or performed. Prior dependency and security findings remain open; no code changes in this revision.

Contact and naming review, 19 December 2026: draft contact standardised to support@viondatapartners.com and displayed in the development-build Privacy screen; no production build/device verification; no mailbox configuration or verification, DPO appointment, product rename, trademark filing, purchase, or platform change performed.

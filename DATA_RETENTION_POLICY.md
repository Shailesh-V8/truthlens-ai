# Data inventory and deletion controls — development policy
| Data | Current handling | Target and verification |
|---|---|---|
| Questionnaire answers / reports | In-memory state | Clear via Back, Clear session, or app process termination; test navigation and process death |
| Typed comparison input | In-memory state | Clear on home/reset; no external transfer |
| Age confirmation | In-memory boolean | No birth date; re-prompt after process restart |
| Live camera frames | Preview only | No capture or storage code; foreground only; test permission revocation and device lifecycle |
| Voice recording | Disabled; old prototype may have retained audio | No microphone permission; Android clear-storage guidance for prior builds; verify deletion before re-enabling |
| Logs / analytics / ad IDs | No intentional app collection or ad SDK | Verify SDK telemetry, generated app and network traffic; avoid personal data in logs |
| Optional future history | Not implemented | Explicit opt-in, local storage, deletion and backup exclusion before enabling |

Disable Android backup in configuration; verify final manifest and device behaviour. Local deletion is not guaranteed secure overwriting. Do not transmit or retain raw biometrics. If server features are proposed, require purpose/retention/deletion/processor review and new consent where applicable before activation. Never use assessment or camera/audio data for ad profiles.

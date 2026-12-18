# Model and dataset register
There are no integrated AI weights, training datasets, MediaPipe model assets, Whisper or Vosk model files in the current app. No model is approved for redistribution. Do not download or ship unidentified model files.

| Candidate | Preliminary evidence | Approval |
|---|---|---|
| MediaPipe face/hand/pose landmark tasks | Framework Apache-2.0; https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker ; https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker | Exact model card, model license, file/version, redistribution rights and checksum pending |
| OpenAI Whisper original weights | upstream documents MIT for code and weights: https://github.com/openai/whisper#license | Select exact model, size, hash, notice, mobile runtime/port, verify commercial distribution |
| Vosk model, Hindi/English candidates | per-model license varies, official catalog https://alphacephei.com/vosk/models | select exact model/zip and verify license; no blanket approval |
| ONNX / LiteRT | Runtime license is independent of the model run in it | no weights selected |

For each model record exact asset name + version + publisher + URL + SHA-256, full license and required notices, provenance, dataset disclosures where available, permissions for commercial use and redistribution, restrictions, mobile performance, intended purpose, evaluation and reviewer/date. Reject unknown, non-commercial, research-only or incompatible terms. Never infer model licensing from runtime licensing. Do not train on private recordings by default. Do not use speaker identification or biometric identity matching. No emotion, personality or deception inference from biometric signals.

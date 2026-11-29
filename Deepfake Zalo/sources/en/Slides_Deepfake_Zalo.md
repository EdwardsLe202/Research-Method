# Slide content
## Deepfake Detection and Warning Systems for Zalo Video Calls
### Part I: Introduction · Part II: Research Methodology

> 15 slides + 1 reference slide · 10 minutes
> Each slide: title, on-slide content, *visual suggestion*

---

## Slide 1: Title

**Deepfake Detection and Warning Systems for Zalo Video Calls**
*An on-device, default-on, privacy-preserving approach*

- Group: ……… · Members: ………
- Course: Research Method · Date: ………

*Visual: phone showing a Zalo-style call with a flashing red alert*

---

## Slide 2: Outline

**Part I: Introduction**
1. Background & motivation
2. Related work & research gap
3. Solution directions & our choice
4. Proposed approach
5. Research questions, objectives & hypotheses

**Part II: Research Methodology**
1. Research Approach
2. Data Collection Methods
3. Sampling Strategy
4. Data Analysis Techniques
5. Validity and Reliability
6. Justification of Methodology

**Summary, Contributions & Limitations**

---

# Part I: Introduction

## Slide 3: Background & Motivation

**"Seeing is no longer believing"**

- Deepfakes (AI-made fake faces and voices) now work **in real time** in live video calls
- Scam pattern in Vietnam: a fake "relative / boss / police officer" calls and asks for an urgent transfer; police have warned about it many times
- Zalo is the most-used messaging app in Vietnam (~70M+ monthly users*), so it is the **main target**
- Zalo already uses AI in calls (captions, translation) but has **no deepfake warning**
- "Video call to verify" **no longer works**: users need help **during** the call

<sub>*Verify with the latest VNG report</sub>

---

## Slide 4: Related Work & Research Gap

| Existing work | Examples | Limitation |
|---|---|---|
| Offline detectors | FaceForensics++, Celeb-DF, LipForensics, FakeAVCeleb | Accuracy drops on **compressed** calls and **unseen** fakes |
| Real-time, enterprise | Pindrop, Teams partners (e.g. Resemble Detect), Zoom RTMS | **Server-side**, for business meetings |
| Research prototypes | DeepSFU (CU Boulder, 2026), Fraunhofer SIT (2026) | Server or desktop **proof-of-concept**, not on phones |
| Consumer app | Trend Micro ScamCheck | **Manual start**, notification only |
| Built into the phone | Honor AI Deepfake Detection (Honor phones) | **Manual start** each call, **Honor phones only**, no public evaluation |

**Research gap:** real-time detection **exists**, but
1. little work on **on-device** detection for ordinary phone users
2. little evidence that it can stay **always on** in a phone (speed, call quality, battery)
3. no **Zalo-compressed Vietnamese** data

---

## Slide 5: Solution Directions & Our Choice

| Direction | Privacy | Real-time | Feasibility | Value for users |
|---|:-:|:-:|---|---|
| **1.** Upload a video, check on a server | ✗ | ✗ | ✓ | Low |
| **2.** Send live clips to a server | ⚠️ | ✓ | ✓ | Medium |
| **3.** Separate app capturing the screen | ✓ | ✓ | Android ✓, iOS ⚠️ | Medium: user must start it each time |
| **4.** **Built into Zalo, on the phone, on by default** | ✓ | ✓ | Needs Zalo | **High** |

**Why direction 4: like antivirus, protection should be on by default**
- Vulnerable users (older, less tech-savvy) do not know they need to switch it on; people rarely change defaults (Johnson & Goldstein, 2003)
- Zalo already has the decoded frames and call audio: no screen capture, no extra permission

**The price of being default:** light enough not to degrade the call, and rare false alarms → **RQ2**

**Stakeholder:** Zalo (VNG) · **Target users:** people in Zalo video calls

---

## Slide 6: Proposed Approach

**Phase 1: research prototype** (no Zalo cooperation needed)
Android app captures the call video on screen (with permission) and runs the detector on the phone · audio is tested on recorded clips, since Android blocks other apps from capturing call audio · model also benchmarked on an iPhone with recorded clips

**Phase 2: proposed Zalo-native architecture** (a design proposal only)
The same detector inside Zalo's call pipeline

```
Video 30 FPS → face tracking → sample 3–5 FPS
   ↓
Stage 1: tiny model, always on        (MobileNetV3-Small / EfficientNet-Lite0)
   ↓ only if suspicious
Stage 2: stronger model + audio model (MobileViT-XS + AASIST-L)
   ↓
Risk score over several seconds
   ↓
🟢 Normal → 🟡 Suspicious → 🔴 "This video may contain AI-manipulated media"
```

**The warning appears on the call screen itself**, on top of the video, while the user is still talking
🟢 small shield icon in the corner · 🟡 yellow banner at the top · 🔴 full-screen red overlay + vibration
*Visual: mock-up of a Zalo call screen with the yellow banner and the red overlay*

**Design targets:** < 20M parameters · INT8 · < 30 MB · < 100 ms per frame
**Scope:** impersonation only, not eavesdropping · the score is a risk level, not proof

---

## Slide 7: Research Questions, Objectives & Hypotheses

**Research problem:** Zalo users cannot tell a real-time deepfake call from a real one, and existing detectors run on servers, not on their phones.
**Research goal:** find out whether on-device deepfake detection can be built into Zalo calls and **switched on by default**.

| | Research question | Hypothesis |
|---|---|---|
| **Detection** | **RQ1:** How accurately can a lightweight model detect deepfakes in Zalo-compressed calls? | **H1:** Fine-tuning on Zalo-compressed Vietnamese data gives **higher recall** than training on public data only, **at the same false-alarm rate** (FPR = 1%) |
| **Default-on feasibility** | **RQ2:** Can the detector run in real time on ordinary phones, light enough to stay on by default? | **H2:** The two-stage detector uses **significantly less energy** per call than the full model, **without a significant drop in recall** |

*RQ2 is also described with measurements: alert delay, false alarms, call frame rate with the detector on vs off, CPU / RAM / heat.*

**Objectives:** (1) build a Zalo-compressed Vietnamese deepfake call dataset · (2) develop and compare lightweight models, incl. a two-stage design · (3) measure their cost on real phones · (4) propose a Zalo-native architecture
**Novelty:** detection runs **entirely on the phone** and is designed to be **on by default**, tested on **Zalo-compressed Vietnamese calls**

---

# Part II: Research Methodology

## Slide 8: 1. Research Approach (quantitative, experimental)

| Strand | What we do | Answers |
|---|---|---|
| **A. Detection experiment** | Train and compare models on labelled clips | RQ1 · H1 |
| **B. Device benchmark** | Replay test clips through a virtual camera into live Zalo calls to each phone, **60 s per call**; the same clip under each condition: detector off / full model / two-stage | RQ2 · H2 |
| **Phase 2 design** | Propose the Zalo architecture from A + B | Objective 4 |

- **Quantitative, deductive:** both RQs are about measurable performance
- Study type: **method development**, evaluated by experiments
- **Out of scope:** whether users obey the warning (future work with the stakeholder)

---

## Slide 9: 2. Data Collection Methods

| Data | Type | How |
|---|---|---|
| Public deepfake datasets | Secondary | FaceForensics++, Celeb-DF, DFDC, FakeAVCeleb |
| Real and deepfake Zalo calls | Primary | Volunteers call through Zalo (Wi-Fi / 4G); every call recorded on **both sides** |
| Device logs | Primary | Alert delay, CPU, RAM, energy, temperature, call frame rate |

**Creating fake calls** (needed to test the system), open-source tools:
face swap: Deep-Live-Cam, DeepFaceLive, FaceFusion · voice: RVC · lip-sync mismatch: Wav2Lip
Sender laptop → face-swap tool → virtual camera → Zalo PC call

**Recording both sides**
- **Sender side** (before Zalo): original video + audio → replayed in the benchmark, so each benchmark call is compressed by Zalo only once
- **Receiver side** (after Zalo compression): a second Zalo PC records screen + system audio; a phone records the video → training and test data

Faces and voices swapped **only between consenting volunteers**
**Steps:** decide what data to gather → set a deadline (4 months) → select the collection approach → examine the data

---

## Slide 10: 3. Sampling Strategy

| Sample | Population | Technique | Type | Size |
|---|---|---|---|---|
| Volunteers | Adult Zalo users in Vietnam | **Quota**, for each variable separately: gender, age group, skin tone, phone type | Non-probability | ~60 people → ~3,000 clips |
| Deepfake tools | Open-source real-time tools | **Judgmental**: popular, maintained | Non-probability | 3 face-swap (1 held out) + 1 voice + 1 lip-sync |
| Test phones | Phones sold in Vietnam | **Judgmental**: 3 price tiers | Non-probability | 5 Android + 1 iPhone |
| Dataset split | All collected clips | **Stratified** (real/fake, tool, age group), identity-disjoint, 70/15/15 | Probability | All ~3,000 clips |
| Benchmark clips | Clips in the test set | **Systematic**: every k-th clip from a random start | Probability | 100 per phone (50 real + 50 fake) |

*Non-probability samples risk bias and limited generalization (lecture p.59) → reduced by quotas and cross-dataset tests*

---

## Slide 11: 4. Data Analysis Techniques

**Data preparation:** validation (fraud, screening, procedure, completeness) → editing (outliers) → coding

**A. Detection:** supervised ML classification
- Recall, precision, F1, false-positive rate (FPR), ROC-AUC · trade-off: accuracy vs speed vs size
- **H0₁:** recall (fine-tuned) = recall (public data only), at FPR = 1% → **McNemar test** (same clips, paired)
- Held-out deepfake tool reported separately

**B. Device benchmark**
- Descriptive, per phone: alert delay = time from deepfake onset until the warning **appears on screen** (median, 95th percentile), false alarms, CPU / RAM / heat, frame rate on vs off
- **H0₂:** energy per call (two-stage) = energy (full model) → **paired t-test / Wilcoxon** (same clips, same phone); recall difference with 95% CI
- Price tiers: **descriptive comparison only** (exploratory): the unit is the phone, only 2 per tier

α = 0.05

---

## Slide 12: 5. Validity and Reliability

| Lecture criterion | Quantitative equivalent | How we ensure it |
|---|---|---|
| **Dependability** | Reliability | Fixed seeds, published protocol, each phone test repeated 3 times |
| **Confirmability** | Objectivity | Test set locked until the end; evaluator does not know which model is which; analysis plan fixed in advance |
| **Credibility** | Internal validity | Pilot test, real Zalo compression, the same clip in every condition |
| **Transferability** | External validity | Cross-dataset tests, held-out deepfake tool, 3 phone tiers, Android + iOS, Wi-Fi & 4G |

---

## Slide 13: 6. Justification of Methodology

- **Why experiments?** Both RQs ask how accurate, how fast, how much energy: these must be measured
- **Why our own deepfakes?** Real scam calls cannot be legally recorded
- **Why a standalone prototype?** No public Zalo API → Phase 1 proves feasibility, Phase 2 proposes the integration

| Alternative | Why rejected |
|---|---|
| Public datasets only | No Zalo compression, few Vietnamese faces → overestimates accuracy |
| Real scam calls | Illegal interception, no consent |
| User survey | Measures opinions, not performance |
| Build inside Zalo now | No access to Zalo's call pipeline |

**Ethics:** informed consent · no real calls intercepted · face swaps only between volunteers · clips shared only with separate consent, under controlled access; the rest deleted after 2 years · Personal Data Protection Law 91/2025/QH15

---

## Slide 14: Summary, Contributions & Limitations

| RQ | Approach | Data | Sampling | Analysis |
|---|---|---|---|---|
| RQ1 Detection | Lab experiment | Public datasets + our Zalo clips | Quota, judgmental, stratified | ML metrics, McNemar |
| RQ2 Feasibility | Device benchmark | Device logs | Judgmental, systematic | Paired tests, descriptive by tier |

**Expected contributions: knowledge, not a product**
1. A **Zalo-compressed Vietnamese** deepfake call dataset (controlled access, consenting volunteers only)
2. Evidence on whether on-device detection is **light enough to be on by default**
3. A **Zalo-native integration architecture** for the stakeholder

**Support requested from Zalo:** test devices and volunteers · call-pipeline access for Phase 2 · later, an opt-in beta to study user reactions (future work)

**Limitations:** screen capture ≠ native pipeline · on iOS the prototype can only warn by notification, not on the call screen · few phones per tier, so tier results are exploratory · lab-made deepfakes ≠ every real attack · deepfake tools evolve

---

## Slide 15: Conclusion & Q&A

> *Detect on the phone, on by default, and warn on the screen. Protect users without listening to them.*

**Thank you! Questions?**

---

## Slide 16: References (backup slide, shown after Q&A)

**Academic papers**
- Rössler, A. et al. (2019). FaceForensics++: Learning to detect manipulated facial images. *ICCV*.
- Li, Y. et al. (2020). Celeb-DF: A large-scale challenging dataset for DeepFake forensics. *CVPR*.
- Dolhansky, B. et al. (2020). The DeepFake Detection Challenge (DFDC) dataset. *arXiv:2006.07397*.
- Haliassos, A. et al. (2021). Lips don't lie: A generalisable and robust approach to face forgery detection (LipForensics). *CVPR*.
- Khalid, H. et al. (2021). FakeAVCeleb: A novel audio-video multimodal deepfake dataset. *NeurIPS Datasets & Benchmarks*.
- DeepSFU: Scalable deepfake detection for video conferencing (2026). University of Colorado Boulder. https://experts.colorado.edu/display/pubid_521639
- Johnson, E. J. & Goldstein, D. (2003). Do defaults save lives? *Science*, 302(5649), 1338–1339. https://doi.org/10.1126/science.1091721
- Howard, A. et al. (2019). Searching for MobileNetV3. *ICCV*.
- Tan, M. & Le, Q. (2019). EfficientNet: Rethinking model scaling for CNNs. *ICML*.
- Mehta, S. & Rastegari, M. (2022). MobileViT: Light-weight, general-purpose, and mobile-friendly vision transformer. *ICLR*.
- Jung, J. et al. (2022). AASIST: Audio anti-spoofing using integrated spectro-temporal graph attention networks. *ICASSP*.
- Prajwal, K. R. et al. (2020). A lip sync expert is all you need for speech to lip generation in the wild (Wav2Lip). *ACM Multimedia*.

**Industry, web and legal sources** (accessed 29/11/2026)
- Fraunhofer (Aug 2026). A real-time warning system for fake videoconferences. https://www.fraunhofer.de/en/press/research-news/2026/august-2026/a-real-time-warning-system-for-fake-videoconferences.html
- CU Boulder Today (Oct 2026). AI deepfakes are getting more realistic; CU scientists developed a better way to spot them. https://www.colorado.edu/today/2026/10/12/ai-deepfakes-are-getting-more-realistic-cu-scientists-developed-better-way-spot-them
- Pindrop. Pindrop Pulse for Meetings. https://www.pindrop.com/product/pindrop-pulse/meetings/
- Zoom Developers. Build real-time audio and video deepfake detection with Zoom RTMS. https://developers.zoom.us/blog/rtms-audio-video-deepfake-detection
- Resemble AI. Microsoft Teams certified deepfake detection partner. https://www.resemble.ai/resources/microsoft-teams-certified-deepfake-detection-partner
- Trend Micro Help Center. ScamCheck deepfake scan for video calls. https://helpcenter.trendmicro.com/en-us/article/tmka-01159
- Honor. Deepfake Detection (Honor 400 series user tips). https://www.honor.com/sg/phones/honor-400-series/tips/033/
- TechRadar. Worried about deepfakes? Honor has an AI-powered solution. https://techradar.com/phones/honor-phones/worried-about-deepfakes-you-should-be-but-honor-has-an-ai-powered-solution
- Android Developers. Media projection. https://developer.android.com/media/grow/media-projection
- Apple Developer. ReplayKit (screen broadcast). https://developer.apple.com/documentation/replaykit
- Open-source tools (GitHub): Deep-Live-Cam · DeepFaceLive · FaceFusion · RVC (Retrieval-based Voice Conversion)
- Law No. 91/2025/QH15 on Personal Data Protection (Vietnam), in force from 01/01/2026. https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx
- *To add:* source for Zalo's monthly users and AI-in-calls features (VNG / Zalo press releases).

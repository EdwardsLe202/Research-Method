# Quality-Aware Deepfake Detection for Zalo Video Calls

Research Methods presentation · 12 slides · approximately 15 minutes

## Slide 1 – Context and motivation

Can a phone detect deepfakes using face and voice while a call is in progress?

- **24,000+** reported online fraud cases in Vietnam in 2020–2025
- **Nearly VND 40 trillion** in reported losses from those cases
- **80+ million** monthly Zalo users in Q3 2026

Visual: an illustrative Zalo video call.

[Vietnam Government Portal, 2025](https://baochinhphu.vn/toi-pham-mang-gay-thiet-hai-gan-40000-ty-dong-giai-doan-2020-2025-102251229175200352.htm) and [VNG, Q3 2026](https://ir.vng.com.vn/vi/financials/earnings-release/q3-2026).

## Slide 2 – How does a deepfake detector work?

1. Train on genuine and manipulated faces and voices.
2. Learn cues in facial details, motion or speech.
3. Score how likely a new sample is to be fake.

Call compression can weaken those cues. The slide compares a clear frame with simulated quality loss. [Rössler et al., FaceForensics++](https://openaccess.thecvf.com/content_ICCV_2019/html/Rossler_FaceForensics_Learning_to_Detect_Manipulated_Facial_Images_ICCV_2019_paper.html).

## Slide 3 – Existing solutions

| Solution family | What it checks | Where or how it runs |
|---|---|---|
| Enterprise tools | Face, voice or both | Often cloud-based |
| Consumer phone tools | Mainly face | Users may need to start the check |
| Active detection | Facial response to a challenge | May require app cooperation |
| Research models | Face and voice | Mostly offline evaluation |

Existing models already combine face and voice. Performance under changing call quality remains an open question.

[RealMeeting](https://learn.microsoft.com/en-us/microsoft-365-app-certification/teams/reality-defender-realmeeting), [HONOR](https://iknow-dl.service.hihonor.com/ctkbfm/applet/simulator/en-us15880008/index.html), [GOTCHA](https://arxiv.org/abs/2210.06186) and [multimodal fusion research](https://arxiv.org/abs/2602.00209).

## Slide 4 – Quality-aware detection

### Research gaps

- **G1.** Detection accuracy as call quality changes
- **G2.** Whether face and voice help when one stream is degraded
- **G3.** Resource cost of continuous detection on a phone

### Proposed on-phone design

Estimate video and audio quality separately and give more weight to the clearer stream. The possible outputs are **Genuine**, **Suspicious** and **Cannot verify**. Use **Cannot verify** when both streams are too poor.

Visual: one Zalo call-flow mockup showing active protection, a verification check and a video manipulation warning.

## Slide 5 – Research questions and hypotheses

### RQ1 – Quality awareness

Does quality awareness improve face-based detection when video quality drops?

**H1.** The quality-aware detector catches more fake samples at the same 1% false-alarm rate. The gain increases as video quality drops.

### RQ2 – Face and voice fusion

Does fusion outperform the better single-stream detector when one stream is degraded?

**H2.** Fusion catches more fake samples. The largest gain occurs when one stream is poor and the other is clear.

Additional measurements include energy use, battery drain and device temperature.

## Slide 6 – Research approach and data collection

Quantitative experimental research has two strands.

- **A. Detection performance.** Evaluate face, voice and fused detectors offline on recorded calls to answer RQ1 and RQ2.
- **B. On-phone cost.** Compare detector off, a small model and a larger model during live Zalo calls. The Android test uses video only. Measure energy use, battery drain and temperature.

### Data sources

- **Secondary.** Public deepfake datasets and benchmarks.
- **Primary.** Controlled calls with about 60 consenting volunteers across Wi-Fi, 4G and slower connections. Simulated cases cover a fake face, a fake voice or both.

The sender recording is the original reference. The receiver recording captures the result of Zalo processing and compression.

## Slide 7 – Sampling strategy

The target population is Zalo users in Vietnam.

| Sample | Selection method |
|---|---|
| About 60 volunteers | Convenience and quota sampling across ages, genders and phone types |
| Smartphones | Purposive sampling |
| Deepfake tools | Purposive selection |
| Recordings and public clips | Predefined selection criteria |

Sampling bias limits how well the sample represents all Zalo users.

## Slide 8 – Data analysis and hypothesis testing

1. Validate the recordings.
2. Prepare the clips.
3. Label call quality and authenticity.
4. Evaluate the detectors.

| Hypothesis | Comparison |
|---|---|
| H1 | Quality-aware face detector vs. standard face detector |
| H2 | Face and voice fusion vs. best single-stream detector |

Use the same test clips and the same 1% false-alarm rate. Compare paired binary predictions with McNemar’s test and report participant-level cluster bootstrap confidence intervals.

Report energy use, battery drain and temperature with confidence intervals. Phone comparisons are descriptive.

## Slide 9 – Validity and reliability

| Criterion | How we address it |
|---|---|
| Dependability | Follow a fixed protocol and repeat experimental runs. |
| Confirmability | Lock the test set and predefine the metrics. |
| Credibility | Verify labels and compare detectors on the same clips. |
| Transferability | Test across phones, public datasets and tools held out of training. |

## Slide 10 – Methodological justification and ethics

### Why this methodology?

- Experiments measure accuracy and resource use.
- Controlled calls capture the effects of Zalo processing.
- An Android prototype measures on-phone cost.

### Ethical safeguards

- Informed consent from all volunteers
- Simulated study calls only
- Restricted access and secure storage
- Deletion under the approved retention plan

## Slide 11 – Expected contributions and generalization

### Expected contributions

- Evidence on quality-aware detection
- Evidence on face and voice fusion
- Measurements of on-phone resource use
- A design proposal for Zalo

### Limits on generalization

- Live tests cover video only.
- The study includes a limited set of phones and participants.
- The prototype operates outside Zalo’s internal call pipeline.
- Deepfake tools continue to evolve.

A reliable detector should know when it **cannot verify**.

## Slide 12 – Thank you

Questions?

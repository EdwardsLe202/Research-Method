# Quality-Aware Face-and-Voice Deepfake Detection on the Phone for Zalo Video Calls

**Research Methods Presentation | 11 Slides | Approximately 15 Minutes**

---

## Slide 1 – Context and Motivation

### On the slide
- **24,000+** online fraud cases since 2020
- **Nearly VND 40 trillion** in reported losses
- **80+ million** monthly Zalo users
- Research problem: Detect deepfakes during a live call, directly on the phone

*Visual: A simple Zalo video-call mock-up showing a suspicious call from an impersonated family member. Put the three statistics beside it. Add short source references at the bottom.*

### Speaking script

Good morning, professor and everyone. We are group 8. Today, we will present our research on detecting deepfakes in Zalo video calls.

Let me start with a simple situation. Imagine that your parents call you on Zalo. They sound worried and ask to to transfer money urgently. And they explain for some reason, they can't receive the money in their account, so they ask you to send it to someone else's account instead. You recognize their face, and you hear their voice. So you believe them.

But what if the person on the screen is not your parent? What if their face and voice have been generated or manipulated by AI?

This becomes a real concern in Vietnam. Police have reported more than 24,000 online fraud cases since 2020, with losses of nearly 40 trillion dong. At the same time, Zalo has more than 80 million monthly users, making it an important platform to study.

The key problem is that users need a way to check whether a call is genuine while they are talking, without having to send their private conversation to an external service.

So our main question is:

**How can we detect deepfakes during a live call, directly on the user's phone?**

---

## Slide 2 – How Does a Deepfake Detector Work?

### On the slide
A simple three-stage diagram:

1. **Real and fake examples**
2. **AI detector learns patterns**
3. **Real / Fake likelihood score**

Below the diagram:

**Call compression can weaken useful patterns.**

*Visual: Show a real face and a manipulated face entering an AI detector, followed by a likelihood score. Beside it, show a clear video becoming blurry or blocky after compression.*

### Speaking script

Before looking at existing solutions, let's understand how a deepfake detector works.

The basic idea is quite simple.

First, the detector learns from many real and fake examples.

During training, it learns patterns that help distinguish the two. For example, it may learn visual patterns in facial details or changes between video frames. For audio, it may learn patterns in the voice that are different from natural speech.

When it receives a new sample, it uses what it has learned to produce a score. This score indicates how likely the sample is to be fake.

However, there is a problem with video calls.

To reduce network traffic, Zalo compresses audio and video. This can weaken or remove some of the patterns that the detector has learned to recognize.

As a result, a detector that works well on a clear video may fail during a real call.

And this is the problem our research focuses on.

---

## Slide 3 – Existing Solutions



### Speaking script

Existing deepfake detection approaches can be divided into two main groups.

First, passive detection analyzes the audio and video streams of a call to identify signs of manipulation. It can be affected when stream's quality drops.

Second, active verification uses additional signals or actions to check whether a person is real. One example is eye reflection analysis.

In terms of deployment, some solutions run in the cloud, some directly on devices, and others are integrated into calling platforms.

---

## Slide 4 – Research Gap and Proposed Idea

### On the slide
**Three research gaps**

- **G1:** Detection accuracy under changing call quality
- **G2:** Whether face and voice help each other when one is degraded
- **G3:** The cost of continuous detection on a phone

**Our proposed idea**

1. Estimate the quality of each stream.
2. Give more weight to the clearer stream.
3. Show “Cannot verify” when both are poor.

*Visual: Two input streams, Face and Voice, each with a quality indicator. They enter a fusion module, which produces one of three outputs: Genuine, Suspicious, or Cannot verify.*

### Speaking script

Our research addresses three gaps: detection under changing call quality, the effectiveness of multimodal fusion under stream degradation, and phone efficiency in terms of energy and heat.

So, Our research focuses on combining quality-aware detection with on-device processing for Zalo calls.

To investigate these, we propose a quality-aware detection approach with three components:

First, quality-conditioned face detection.

Instead of only detecting whether a video is clear or degraded, we use a quality branch to estimate its quality level.

The quality information is then used to adjust the visual features through a mechanism called FiLM conditioning. This allows the detector to change how it processes visual information under different quality conditions before making a prediction.

Second, quality-aware audio-visual fusion.

We analyze face and voice separately. Each branch produces a prediction and an estimate of how reliable its input is.

The fusion module then gives more weights to the more reliable stream. If both streams are unreliable, the system returns "Cannot verify" instead of making an uncertain decision.

Third, on-device feasibility evaluation.

We measure the computing cost, and energy consumption.

The next step is to turn these ideas into questions that we can test.

---

## Slide 5 – Research Questions and Hypotheses

### On the slide
Use two short research-question blocks:

**RQ1 – Quality awareness**

Does quality awareness improve face-based detection when call quality drops?

**H1:** More fake calls detected at the same 1% false-alarm rate.

**RQ2 – Face and voice fusion**

Does combining face and voice outperform the better single-stream detector when one stream is degraded?

**H2:** The largest improvement occurs when one stream is poor and the other is clear.

At the bottom:

**Additional measurement:** Energy · Battery · Temperature

### Speaking script

We have two research questions.

**First, quality awareness:** Does quality-aware improve face detection?

H1 predicts that our proposed detector will catch more fake samples, especially as video quality drops.

**Second, multimodal detection:** Can combining face and voice outperform the better single-stream detector when one stream is degraded?

H2 predicts that it can, as the degrade stream can still contribute to the prediction.

We also measure smartphone energy use, battery consumption, and temperature.
---

## Slide 6 – Research Approach and Data Collection

### On the slide
**Quantitative experimental research**

Two parallel strands:

**A. Detection performance**
- Offline evaluation
- Face / Voice / Face + Voice
- Answers RQ1 and RQ2

**B. On-phone cost**
- Live Zalo calls
- Detector off / Small model / Large model
- Energy, battery, temperature

Below:

**Data sources**
- Secondary: Public deepfake datasets and benchmarks
- Primary: Calls recorded with approximately 60 volunteers

*Visual: A two-branch flow diagram. For the primary recordings, show sender-side original and receiver-side recording after Zalo compression.*

### Speaking script

Now let's move to the methodology.

We use a **quantitative experimental approach** to measure detection performance and phone resource usage.

Our experiments have two parts.

**First, detection performance:**

For RQ1, we compare 3 face detectors: standard detector, detector trained with compression-augmented training data ans our proposed quality-aware. All 3 use the same visual backbone so that we can compare the effect of quality conditioning.

For RQ2, we compare face-only, voice-only and combine audio-visual detection

**Second, phone efficiency:** We measure resource usage under three conditions: no detector, a small model, and a large model.

For data, we use both public datasets and our own recordings.

Public deepfake datasets provide the main source for model training and controlled compression experiments. We create versions of the same videos at different compression levels while keeping their real-or-fake labels unchanged.

For primary data, we collect recordings from around **60 volunteers** who agree to participate. 

We test three scenarios: fake face, fake voice, and both. We make these calls over Wi-Fi, 4G, and slower networks.

We record both sides of each call. The sender-side recording provides the original reference, while the receiver-side recording captures what actually arrives after Zalo processes and compresses the streams.
---

## Slide 7 – Sampling Strategy

### On the slide
A compact table:

| Sample | Selection method |
|---|---|
| Approximately 60 volunteers | Convenience and quota sampling |
| Smartphones | Purposive sampling |
| Deepfake tools | Purposive selection |
| Recordings and public clips | Predefined selection criteria |

Bottom note:

**The sample is not statistically representative of all Zalo users.**

### Speaking script

Our target population is Zalo users in Vietnam.

However, we do not have access to a complete list of all Zalo users. So we recruit approximately 60 volunteers using convenience and quota sampling.

This allows us to include people from different age groups, genders, and phone types.

We also select smartphones and deepfake tools purposively, based on their relevance to the study.

For recordings and public benchmarks, we use predefined selection criteria to make sure that the samples cover the conditions we want to test.

This approach is practical for a four-month study, but it may introduce sampling bias.

Therefore, we will not claim that our sample represents all Zalo users.

---

## Slide 8 – Data Analysis and Hypothesis Testing

### On the slide
**Analysis pipeline**

Validate → Prepare → Label → Evaluate

**H1:** Quality-aware face detector vs. standard face detector

**H2:** Face + Voice vs. best single-stream detector

**Evaluation**
- Same test clips
- Same 1% false-alarm rate
- Paired statistical comparison
- Participant-level confidence intervals

**Phone cost:** Energy · Battery · Temperature

### Speaking script

After collecting the data, we first check its quality.

We verify that the recordings are genuine study recordings, that they meet our selection criteria, that consent has been obtained, and that the required data is complete.

We then label the clips by their conditions, such as face quality, voice quality, and whether the sample is real or fake.

We define the quality levels and evaluation rules before testing. This helps prevent us from choosing conditions just because they produce better results.

For H1, we compare the quality-aware face detector with the standard face detector.

For H2, we compare the combined face-and-voice detector with the better single-stream detector.

In both cases, the detectors are evaluated on the same test clips. This is important because we want to compare their performance under exactly the same conditions.

We measure how many fake samples each detector catches while keeping the false-alarm rate at one percent.

Because the predictions are paired, we use a paired statistical comparison, including McNemar's test for binary predictions. We also use participant-level cluster bootstrap confidence intervals to account for the fact that multiple clips may come from the same person.

For the phone-cost experiment, we report energy consumption, battery use, and temperature with confidence intervals.

Since the number of phones in each price group is limited, we treat those results as descriptive measurements rather than making broad statistical claims about all smartphones.

---

## Slide 9 – Validity and Reliability

### On the slide
Four criteria from the course:

| Criterion | How we address it |
|---|---|
| Dependability | Fixed protocol, repeated runs |
| Confirmability | Locked test set, predefined metrics |
| Credibility | Verified labels, fair comparisons |
| Transferability | Different phones, datasets, tools |

### Speaking script

We also need to make sure that our findings are trustworthy.

We use the four criteria introduced in the course.

First, **dependability**. We follow a fixed experimental protocol and repeat the experiments, so that the procedure is consistent.

Second, **confirmability**. We lock the test set and define our evaluation metrics before testing. This reduces the chance of changing the evaluation to favor our expected results.

Third, **credibility**. We verify the labels and compare detectors using the same test clips and appropriate statistical methods.

Finally, **transferability**. We test different phone types, public datasets, and deepfake tools that were not used during training.

These steps help us understand not only whether the approach works, but also under which conditions the findings may apply.

---

## Slide 10 – Methodological Justification and Ethics

### On the slide
**Why this methodology?**
- Experiments measure accuracy and resource use.
- Controlled calls provide realistic Zalo recordings.
- An Android prototype measures on-phone cost.

**Ethical safeguards**
- Informed consent
- No real scam calls
- Restricted data access
- Secure storage and planned deletion

### Speaking script

Why did we choose this methodology?

A survey can tell us what users think about deepfakes, but it cannot tell us how accurate a detector is or how much energy it consumes.

That is why controlled experiments are more suitable for our research questions.

We also need recordings that reflect the processing of a real calling platform. Since we cannot directly modify Zalo's internal call pipeline, we use controlled calls and an Android prototype as a measurement tool.

The prototype helps us measure the cost of running detection on a phone. It is not a finished Zalo integration.

Ethics is also important in this study.

We only use volunteers who have given informed consent. The simulated deepfakes are created using participants who have agreed to take part. We do not use real scam calls or intercept private conversations.

The recordings are used only for this research. Access is restricted to the research team, and the data is stored securely and deleted according to the approved retention plan.

---

## Slide 11 – Expected Contributions and Generalization

### On the slide
**Expected contributions**
1. Evidence on quality-aware detection
2. Evidence on face-and-voice fusion
3. On-phone resource measurements
4. A design proposal for Zalo

**Limitations**
- Live test focuses on video
- Limited phone types and participants
- Prototype does not access Zalo's internal pipeline
- Deepfake tools continue to evolve

**Closing message:**
A reliable detector should know when it cannot verify.

### Speaking script

To conclude, this study aims to produce research evidence, not a finished product.

We expect four main contributions.

First, evidence about how changing call quality affects deepfake detection, and whether quality awareness can improve performance.

Second, evidence about whether combining face and voice provides an advantage when one stream is degraded.

Third, measurements of the energy, battery, and temperature costs of running detection on real phones.

And finally, a design proposal that could inform a future deepfake detection feature in Zalo.

The research questions may also be relevant to other calling applications and smartphone manufacturers.

However, we should be careful about generalization. Our results will come from Zalo, a limited number of phone types, and the deepfake tools included in our experiments. We cannot assume that the same results will automatically apply to every platform.

There are also practical limitations. Our live phone test focuses on video, our prototype does not access Zalo's internal call pipeline, and deepfake generation tools continue to change.

Let me return to the situation from the beginning.

When someone calls you, the quality of the video and voice may change from one moment to another. A detector should not simply make a decision when the evidence is unclear.

Sometimes, the most reliable response is to say: **Cannot verify.**

Thank you for listening. We welcome your questions.
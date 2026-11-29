# Presentation script
## Deepfake Detection and Warning Systems for Zalo Video Calls
### Part I: Introduction · Part II: Research Methodology

> **Total time:** 10 minutes (~1,250 spoken words, about 9 minutes at ~140 words/min, leaving time for pauses)
> **Notation:** `[Click]` = next slide

## Timing overview

| # | Slide | Time | Cumulative |
|---|---|---|---|
| 1 | Title | 0:10 | 0:10 |
| 2 | Outline | 0:10 | 0:20 |
| **Part I** | **Introduction** | **3:45** | |
| 3 | Background & motivation | 0:40 | 1:00 |
| 4 | Related work & gap | 0:40 | 1:40 |
| 5 | Solution directions & our choice | 0:50 | 2:30 |
| 6 | Proposed approach | 0:45 | 3:15 |
| 7 | RQs, objectives, hypotheses | 0:50 | 4:05 |
| **Part II** | **Research Methodology** | **4:10** | |
| 8 | 1. Research approach | 0:35 | 4:40 |
| 9 | 2. Data collection | 0:55 | 5:35 |
| 10 | 3. Sampling | 0:45 | 6:20 |
| 11 | 4. Data analysis | 0:55 | 7:15 |
| 12 | 5. Validity & reliability | 0:30 | 7:45 |
| 13 | 6. Justification | 0:30 | 8:15 |
| 14 | Summary, contributions & limitations | 0:35 | 8:50 |
| 15 | Conclusion | 0:10 | 9:00 |

---

## Slide 1: Title (0:10)

Good morning, teacher and everyone. Our topic is **deepfake detection and warning systems for Zalo video calls**: running on the phone, on by default, and privacy-preserving.

`[Click]`

## Slide 2: Outline (0:10)

We have two parts: the **Introduction**, ending with our research questions, and the **Research Methodology**, with its six decisions. Then a short summary.

`[Click]`

---

# Part I: Introduction

## Slide 3: Background & Motivation (0:40)

Imagine your mother video-calls you on Zalo and asks for money urgently. You see her face, you hear her voice, and you transfer. But it was a deepfake.

Today, fake faces and voices can be generated **in real time** during a live call. Scammers in Vietnam use this to pose as relatives, bosses or police. Zalo, with over seventy million monthly users, is the main target. It already uses AI in calls for captions and translation, but it has no deepfake warning. So users need help **during** the call itself. This is the territory of our study.

`[Click]`

## Slide 4: Related Work & Research Gap (0:40)

Offline detectors lose accuracy on compressed calls and on new kinds of fakes. Real-time detection **does exist**: Pindrop, Microsoft Teams partners and a Zoom blueprint. But these run **on servers**, for business meetings. Research prototypes from CU Boulder and Fraunhofer are still proof-of-concept and not on phones, and Trend Micro ScamCheck must be started by hand. Honor phones even have a built-in detector, but it must also be started on each call and exists only on Honor phones.

This is the niche our research targets: little work on **on-device** detection for ordinary phone users, little evidence that it can stay **on all the time**, and no Zalo-compressed Vietnamese data.

`[Click]`

## Slide 5: Solution Directions & Our Choice (0:50)

Now we occupy that niche. We considered **four directions**. One: upload a video to be checked, which is too late during a call. Two: send live clips to a server, so private call data leaves the phone. Three: a separate app that captures the screen. It works on Android, but the user must give permission every session, so they have to remember to start it. Four: detection **built into Zalo, on the phone, and on by default**.

We choose four. It is like **antivirus on a computer**: essential protection should not depend on the user, because the most vulnerable people do not know they need it. The price is that the detector must be **light** and **rarely raise false alarms**. That becomes our second research question, and our stakeholder is Zalo.

`[Click]`

## Slide 6: Proposed Approach (0:45)

We work in two phases. **Phase one** is a research prototype that needs no help from Zalo: an Android app captures the call video and runs the detector on the phone. **Phase two** is a proposed design that puts the same detector inside Zalo's own call pipeline.

The detector checks only three to five frames per second. A **tiny model** runs all the time, and a **stronger model** takes over only when something looks suspicious. The risk score builds up over several seconds. The warning appears **right on the call screen**, on top of the video, so the user sees it while still talking. It says the video *may* be manipulated, never that the person *is* fake.

`[Click]`

## Slide 7: Research Questions, Objectives & Hypotheses (0:50)

Our research goal is to find out whether this detection can be built into Zalo and switched on by default.

**RQ1:** how accurately can a lightweight model detect deepfakes in Zalo-compressed calls? **H1:** fine-tuning on Zalo-compressed Vietnamese data gives higher recall than public data alone, **at the same false-alarm rate**.

**RQ2:** can it run in real time on ordinary phones, light enough to stay on? **H2:** the two-stage design uses significantly less energy than the full model, **without a significant drop in recall**. We also measure alert delay, false alarms and the effect on call quality.

`[Click]`

---

# Part II: Research Methodology

## Slide 8: 1. Research Approach (0:35)

Our approach is **quantitative and experimental**, because both questions are about things we can measure. Strand A is a detection experiment for RQ1. Strand B is a benchmark for RQ2: we replay the same test clips through a virtual camera into live Zalo calls, **sixty seconds each**, with the detector off, with the full model, and with the two-stage design. Whether users obey the warning is **out of scope**.

`[Click]`

## Slide 9: 2. Data Collection Methods (0:55)

We combine **secondary data**, public deepfake datasets, with **primary data**: volunteers making real Zalo calls on Wi-Fi and 4G.

To test the system we need **fake calls**, so we create them ourselves, with consent. A laptop runs a real-time face-swap tool through a virtual camera, changes the voice with a voice-conversion tool, and calls through Zalo.

Every call is recorded on **both sides**. The sender side gives the original, which we replay in the benchmark, so each benchmark call is compressed by Zalo only once. The receiver side gives the version after Zalo compression, which we use for training and testing. Faces are swapped only between consenting volunteers.

`[Click]`

## Slide 10: 3. Sampling Strategy (0:45)

Our population is adult Zalo users in Vietnam. Three samples are **non-probability**: volunteers by **quota**, for each of gender, age group, skin tone and phone type; deepfake tools and phones by **judgment**. Their weakness is possible bias and limited generalization, which we reduce with the quotas and cross-dataset tests. Two samples are **probability** samples: the dataset split is **stratified**, and benchmark clips are chosen **systematically**, every k-th clip from a random start.

`[Click]`

## Slide 11: 4. Data Analysis Techniques (0:55)

All data first go through validation, outlier editing and coding.

For **detection**, we compare models on recall, precision and false-alarm rate. The null hypothesis for H1 is that both recalls are equal at a one-percent false-alarm rate. We test it with the **McNemar test**, because both models see the same clips, and we report the held-out deepfake tool separately.

For the **benchmark**, we describe each phone, and test H2 with a **paired t-test or Wilcoxon test** on energy per call. With only two phones per price tier, tiers are compared **descriptively**, not with a significance test.

`[Click]`

## Slide 12: 5. Validity and Reliability (0:30)

The lecture's four criteria map to quantitative terms. **Dependability**, or reliability: repeated tests and a published protocol. **Confirmability**, or objectivity: a locked test set and blind evaluation. **Credibility**, or internal validity: the same clip in every condition. **Transferability**, or external validity: different datasets, phones and an unseen deepfake tool.

`[Click]`

## Slide 13: 6. Justification of Methodology (0:30)

We chose experiments because surveys cannot measure accuracy or speed. Real scam calls cannot be legally recorded, so we create fakes with consent. And since Zalo has no public API, Phase 1 proves feasibility and Phase 2 proposes the integration. Clips are shared only with separate consent, under controlled access, following the **2025 Personal Data Protection Law**.

`[Click]`

## Slide 14: Summary, Contributions & Limitations (0:35)

To summarize, this study produces **knowledge, not a product**: a Zalo-compressed Vietnamese dataset, evidence on whether on-device detection is light enough to be on by default, and an architecture for Zalo. From Zalo we would ask for test devices and pipeline access. Limitations: screen capture is not the native pipeline, there are few phones per tier, and deepfake tools keep evolving.

`[Click]`

## Slide 15: Conclusion (0:10)

**Detect on the phone, on by default, and warn on the screen.** Thank you, and we welcome your questions.

---

## Q&A preparation

### A. Likely questions: novelty, motivation, method (practise these first)

| Question | Suggested answer |
|---|---|
| **What is new in your study?** | Three things. (1) **Context:** existing tools run on servers or desktops for business meetings, or must be switched on manually; ours runs **on the phone, on by default, inside a consumer app like Zalo**. (2) **Data:** we test on **Vietnamese faces and voices passed through real Zalo compression**; no such dataset exists. (3) **Evidence:** we measure whether detection is **light enough to stay on all the time**, which no one has reported for phones. In the lecture's terms, we *extend previous findings* to a new, practical context. |
| **The idea sounds simple. Why has nobody done it?** | The idea is simple; doing it well is hard. (1) **False alarms at scale:** with 70 million users, even 1% false alarms means hundreds of thousands of wrong warnings a day, so companies sell to enterprises, where a security team checks each alert. (2) **Responsibility:** a missed fake or a false accusation hurts trust, so platforms are cautious. (3) **Access:** only the platform owner can build it in. (4) **Phone limits:** battery, heat, and compression that hides deepfake traces. (5) **A new problem:** cheap real-time deepfakes only appeared in the last few years. These difficulties are exactly what our research questions test. |
| Isn't this already done (Pindrop, Teams, Zoom, Trend Micro, Honor)? | Real-time detection exists, but for business meetings on servers or desktops, or as an app the user must start manually (ScamCheck stops after 3 minutes). Honor has a built-in detector on its phones, but the user must start it on each call, it only exists on Honor phones, and no evaluation is published. None runs on every phone, on by default, in a consumer app. That is our gap. |
| Won't Android or iOS build this into the phone themselves? Then why Zalo? | Possibly, and Honor already has a first version. But the two layers complement each other, like spam filters at both the carrier and the app. (1) **Coverage:** a phone feature only reaches certain brands and newer models, while older Vietnamese users often have older, cheaper phones; a Zalo feature reaches every phone that runs Zalo. (2) **Context:** Zalo knows the call context, such as an account that just logged in on a new device or a money request in the chat; the phone only sees pixels. (3) **Our findings apply to both:** accuracy on compressed calls and the cost of staying on are questions any phone maker must answer too. |
| Is this research or just building a product? | The prototype is only a tool for measuring. What we produce is **knowledge**: how accurate a phone-sized model is on Zalo calls, and whether it is light enough to be on by default. Both are tested by experiments. The Zalo architecture is a proposal based on that evidence. |
| Isn't the topic too easy for a research project? | The depth is not in the idea but in the evidence: measuring the trade-off between accuracy, speed, energy and call quality under real conditions. The result is not known in advance; it could even be negative. |
| What if your results show it is not feasible? | That is still a useful finding. It would tell Zalo, for example, that the feature only works on mid- and high-end phones, or only inside Zalo's own pipeline. Our hypotheses can be rejected, and that is what makes them scientific. |
| Isn't H1 obvious? Training on Zalo data must help on Zalo data. | That is why we compare at the **same false-alarm rate** (otherwise recall can be raised just by lowering the threshold), and we report results on a **deepfake tool the model has never seen**. The size of the gain is also unknown: it may be too small to justify collecting new data. |
| Why collect your own deepfakes? Why not just take an existing detector and use it? | That is exactly our **baseline** in H1: a model trained only on public data, used as-is. But we cannot stop there, for two reasons. (1) **Existing detectors transfer poorly.** They learn tiny traces (face edges, noise, high-frequency detail) that Zalo's compression removes; they mostly know older fake methods, not today's real-time tools such as Deep-Live-Cam; public datasets have few Vietnamese faces; and accurate models are usually too heavy for a phone. Cross-dataset tests in the literature often drop from AUC above 0.9 to about 0.6–0.7, and the DFDC winner reached only about 65% accuracy on the hidden test set. (2) **Even without training, we need these clips to measure.** RQ1 asks how accurate detection is *on Zalo calls*; no Zalo-compressed deepfake dataset exists, so we must create one to test on. If the off-the-shelf model is already good enough, that is a useful finding too: no new data needed. |
| What are your null hypotheses? | H0₁: recall of the fine-tuned model = recall of the public-data model, at FPR = 1%. H0₂: energy per call of the two-stage detector = energy of the full model. |
| Why 60 volunteers and 100 clips per phone? | Chosen for feasibility in four months. 60 people give about 3,000 clips, enough to fine-tune a pretrained model; the test set (~450 clips) gives a recall estimate within about ±4–5%. 100 clips per phone give stable averages for delay and energy. We run a pilot first and report confidence intervals. |
| Why only a descriptive comparison of phone tiers? | Each phone is one independent unit, and we have only two per tier. Treating 100 calls as 100 independent samples would be pseudo-replication. So tier differences are exploratory. |
| Why must it be on by default? | Like antivirus: protection that depends on the user misses the most vulnerable people, such as older users. Most people never change default settings (Johnson & Goldstein, 2003). |
| Why not a cloud service or a separate app? | A cloud service sends private calls off the phone, which is not acceptable as a default. A separate app must be switched on every time, so it misses the users who need it most. |
| Why Zalo? | It is the most-used messaging app in Vietnam, the main channel for these scams, and it already runs AI in its calls. The method can later be applied to other apps. |
| Is the project feasible with your time and resources? | Yes for Phase 1: public datasets, free open-source tools, about 60 volunteers and 6 phones over 4 months. Phase 1 does not need Zalo; Zalo's support only matters for Phase 2. |
| Why quantitative, not a survey or interviews? | Our questions are "how accurate" and "how fast / how much energy". Those must be measured. A survey would only tell us what people think. |
| Why these sampling techniques? Why not random sampling? | There is no full list of Zalo users, so true random sampling of people is impossible. Quotas make sure different genders, ages and skin tones are included. Phones are chosen by judgment to cover price tiers. Where we do have a full list (our own clips), we use probability sampling: stratified split and systematic selection. |
| Is it ethical to create deepfakes of people? What happens to the data? | Only consenting volunteers' faces and voices are used. Clips are shared only if the volunteer gives separate consent, under controlled access; the rest is deleted after 2 years. No real calls are intercepted. We follow the Personal Data Protection Law 91/2025/QH15. |
| How do you make sure your results are reliable? | The lecture's four criteria, mapped to quantitative terms: repeated tests (reliability), a locked test set and blind evaluation (objectivity), the same clip in every condition (internal validity), and different datasets, phones and an unseen deepfake tool (external validity). |
| Will you test whether users obey the warning? | Out of scope. That would be future work with Zalo, for example through an opt-in beta. |
| Does it protect against eavesdropping? | No. It detects impersonation: a fake face or voice. "Privacy-preserving" means our detector itself sends nothing off the phone. |

### B. Backup: technical questions (unlikely, but be ready)

| Question | Suggested answer |
|---|---|
| Which model will you use? | Not fixed: a tiny model always on (e.g. MobileNetV3-Small) and a stronger model only when suspicious (e.g. MobileViT-XS plus an audio model). The final choice comes from the accuracy, speed and energy trade-off. |
| How big can the model be? | Design target: < 20M parameters, file < 30 MB, < 100 ms per frame. Memory, energy and heat matter too, so we measure all of them. |
| Why not check every frame? | Checking 30 frames per second is wasteful; we check 3–5 frames per second and build up a risk score over a few seconds. |
| Why no fixed thresholds like "alert within 3 seconds"? | Any number would be arbitrary now. Hypotheses are comparative; delay, false alarms and call quality are measured and reported. |
| How do you create the deepfake calls? Which models? | Three free, real-time, open-source face-swap tools that scammers can also easily get: **Deep-Live-Cam** (InsightFace "inswapper" model, needs only one photo), **FaceFusion** (several swap models) and **DeepFaceLive** (a face model trained in advance for one person). Voice: **RVC**, trained on a few minutes of the volunteer's voice. Two face tools are used for training; the third is held out. Everything goes through a virtual camera into a real Zalo call. |
| Doesn't replaying a clip compress it twice? | No: we replay the **sender-side original**, recorded before Zalo, so each benchmark call is compressed only once. |
| How can an app see another app's call? | On Android, with the user's permission (screen capture), video only: Android blocks other apps from capturing call audio. That is a worst case; a version built into Zalo would read frames and audio directly. |
| What about iOS? | We test the model on an iPhone with recorded clips. A live iOS prototype is limited by Apple's screen-sharing rules, another reason for building it into Zalo. |
| What if the alert is wrong? | The risk score is smoothed over time, yellow comes before red, and the user can continue the call. We measure false alarms directly. |

## Presenter tips
- Slide 5 answers "why this direction"; the antivirus analogy is the key sentence, so say it slowly.
- Slide 6: the model names are on the slide; just say "a tiny model" and "a stronger model".
- Suggested split for 4 speakers: Speaker 1 (slides 1–5), Speaker 2 (6–8), Speaker 3 (9–11), Speaker 4 (12–15 + Q&A).
- Verify the Zalo user figure and the references before presenting, especially the 2026 sources on Slide 4.
- Never claim "no solution exists": the gap is **on-device + default-on + consumer mobile + Zalo**.
- Never say "we will build it inside Zalo"; say "we **propose** an architecture for Zalo".

# Phase 2.4A — Narration Production Preparation

Date: 2026-12-15. Base: cb679a3250f014b45b94943a1dc43e09a340ee45. Review-only; no runtime changes, media generation, account or payment action, credits spent, merge, or deployment. Main remains 52b8d8456faadd7cec0422618741ed3fcd593194.

## Decision and rights gate
Jarnathan remains the previously selected creative reference; catalog confirms the name on speech/elevenlabs-v4. This does not establish usage eligibility or publishing rights. Production through Creative Claw/ElevenLabs is on hold: both services specify adult eligibility. Do not bypass age or account requirements. The workflow below is provider-independent, for appropriately licensed audio from an eligible source, local synthetic test audio, or original recording with informed permission. Do not publish anyone's identifiable voice without consent.

Creative Claw Terms updated 2026-12-14, sections 1 and 4, allow use of eligible outputs subject to conditions and restrict free-credit output to personal noncommercial evaluation. General commercial permission does not establish that specific stock speech can be distributed as isolated files under an open-source license. ElevenLabs non-EEA Terms §§1,4 and applicable creative/product terms must also be considered. Direct ElevenLabs free/paid rules cannot simply be assumed to apply identically through an intermediary. Public educational hosting, public Git audio redistribution and attribution require explicit applicable authorization; no provider-specific sign-off established. Keep raw voice assets out of public Git unless redistribution expressly permitted. No provider access or generation planned under this gate.

References (checked 2026-12-15):
- https://creativeclaw.co/terms/ (adult eligibility, free-credit output restriction, generated content)
- https://creativeclaw.co/pricing/ (public rate, reference estimate only)
- https://elevenlabs.io/terms-of-use (eligibility and content rights)
- https://elevenlabs.io/creative-terms (scope-dependent restrictions on standalone output; do not assume these terms apply to every route)

## Reference cost, not an authorized purchase or account quote
Exact editorial scripts in timeline.json and narration-final-ja/en.md: 771 and 1,697 characters respectively (JS string lengths), 2,468 total. English 272 whitespace/word-token matches. Public Creative Claw v4 rate: 20 credits / 1,000 characters. Nominal unrounded cost 49.36 credits (JA 15.42, EN 33.94); actual per-job rounding, minimum charges, voice modifiers, entitlement, taxes, and retries unverified. If each of 18 files were rounded up individually, arithmetic example totals 58 credits; this is not a provider quote or approved budget. No account-specific quote or balance retrieval after eligibility finding. No paid or free generation. An original local recording or existing permitted local TTS test requires no third-party generation credits (equipment/time not included).

## Timing audit
Current film 165 seconds, 9 scenes, 18 null source entries. Rates below use editorial cue windows, not measured spoken durations. Japanese counts include punctuation and are a rough indicator, not mora counts. English number normalization can increase spoken words.

| chapter | scene sec | cue sec | JA chars | EN chars | EN words | JA chars/min | EN words/min |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 12 | 9.9 | 42 | 65 | 12 | 255 | 73 |
| 2 | 14 | 13.2 | 60 | 142 | 28 | 273 | 127 |
| 3 | 21 | 20.2 | 83 | 187 | 33 | 247 | 98 |
| 4 | 17 | 16.3 | 78 | 191 | 28 | 287 | 103 |
| 5 | 24 | 23.6 | 112 | 260 | 43 | 285 | 109 |
| 6 | 19 | 18.5 | 85 | 178 | 27 | 276 | 88 |
| 7 | 27 | 26.6 | 173 | 367 | 61 | 390 | 138 |
| 8 | 22 | 19.8 | 116 | 265 | 34 | 352 | 103 |
| 9 | 9 | 4.4 | 22 | 42 | 6 | 300 | 82 |

Chapter 7 (107–134 s) and 8 (134–156 s) are highest priority. Chapter 7 Japanese 390 chars/min across cue windows; individual captions at 11–13.5 and 13.5–16 s demand about 552 and 576 displayed chars/min respectively. Chapter 8 Japanese 352 chars/min; initial cue about 504 displayed chars/min. Chapter 7's ring name cue only 1.5 s. Avoid mechanically accelerating speech. Retain scene lengths where possible by rephrasing/redistributing cue windows, then extend total if necessary with explicit approval. Use 250–330 JA characters/min and 120–150 EN words/min as project planning heuristics only, adjusted by actual reading, punctuation and pauses. In an approved future recording workflow, compare representative chapter 7 in both languages, listen to scientific pronunciations and determine actual timing before full production. No sample generated here.

## Pronunciation and scientific wording checklist
- 内在的曲率: ないざいてききょくりつ; 計量: けいりょう; 測地線: そくちせん; 光円錐: ひかりえんすい; 世界線: せかいせん; 双曲幾何学: そうきょくきかがく; 事象の地平面: じしょうのちへいめん; 重力波: じゅうりょくは. Verify naturally in context, not by spelling kana in on-screen captions.
- English: geodesic, curvature, meridian, hyperbolic, spacetime, Einstein ring, event horizon, gravitational wave; check pronunciation and semantic emphasis. Keep existing narrator identity only if lawful/eligible; do not assume accent quality from catalog.
- Caption numerals 180°, 270°, 2015; speech forms already separated in source. Clarify in chapter 3 that the two meridians are 90° apart and chapter 5 that the timelike worldline shown passes through the emission event. Chapter 7 ring requires an axisymmetric lens and exact alignment of source center, lens and observer; shadow differs from event horizon. Chapter 8 field equation couples geometry with stress-energy (not solely mass). These are editorial recommendations, not changes to the frozen scripts.

## Provider-independent synchronization design
1. Keep video timeline as authoritative scene index; for each licensed recording store local file reference, actual decoded duration, initial offset, end offset, transcript, per-phrase start/end, provenance and usage/redistribution status. Source text and visible captions remain separate. All 18 files currently absent. Work with local fixtures in tests; do not put restricted audio on public Git.
2. Prefer phrase alignment from verified timestamps or local manual alignment; compare actual spoken transcript, then map to existing caption cue IDs and regenerate WebVTT and timeline together. Timestamps from synthesis alone do not prove correct pronunciation. Handle Japanese punctuation and character-based alignment; normalize English numbers and contractions without changing caption text. Require monotonic starts/ends, no overlap and within scene; verify after encoding including padding. Keep language-specific cue arrays.
3. Use common monotonic playback clock and per-scene offset. On start, pause, seek, language switch, chapter jump and replay, update audio and video together. Buffer metadata before starting a segment, use per-request cancellation token and detach listeners on abort. Guard races: current audio.js shared HTMLAudioElement can pause newer playback when an older play resolves, activeKey can survive failure, timeout/listeners are not fully cancelled. Resolve errors without stale playback; do not force the film to continue silently unless user chooses it. Correct drift only when necessary; target absolute cue error <=150 ms at inspected anchors, no >250 ms sustained sync error; these are proposed targets not measured.
4. Test both languages at all chapter boundaries, pause/resume, random seek, language toggle during playback and pause, music/voice toggles independently, end/replay, background tab, loading errors, autoplay unlock, slow network and Safari/real mobile. Use local test tones and fixtures with no third-party credits.

## Audio architecture and mastering
Current audio.js uses HTMLAudioElement speech directly and routes synthesized instrument nodes to master -> compressor. New-note gain is multiplied by .45 when voice is active; existing sustained notes do not duck. Proposed graph:
    narration source -> voiceGain -> master
    score sources -> musicGain (ducking) -> master
    master -> limiter/compressor -> destination
Separate user voice/music mute state from ducking. Route all active score notes through musicGain, including existing sustained strings. Prefer a dialogue envelope from phrase timings with pre-roll, and ramp music gain rather than beat-stepped reduction. Starting tuning only: background gain 0.35 (about -9.1 dB), attack 120–200 ms, release 350–600 ms, bridge brief phrase pauses. Adjust by actual listening; no hard mute or pumping. Keep current original piano/string arrangement; no external track generated. For a rendered reference mix target about -16 LUFS integrated stereo and <= -1 dBTP true peak, test low-volume speech clarity and mobile speakers. Compressor alone is not a true-peak guarantee; measure an actual rendered mix, not inferred from gains. Ensure shared AudioContext unlock even when music initially disabled and handle CORS/local media constraints; test independently.

## Acceptance and next action
Preparation complete as a design document; recording eligibility/rights unresolved or restricted, actual pronunciation, timing, audio quality and cost quote unverified. No audio production approval. Next safe step: implement and test provider-independent audio buses and synchronization with original synthetic tone fixtures (no voice service), review chapter 7/8 wording and time allocation; preserve current Preview and main until approval. Production can proceed only with an age-appropriate, permitted audio source and verified rights.

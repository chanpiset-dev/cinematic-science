# Phase 2.3B — implementation and provisional QA

Source: f986515f79a04d14a389445981ebe094ad4840a5; main remains 52b8d8456faadd7cec0422618741ed3fcd593194. Preview: https://cinematic-science-ralxh29oz-piset.vercel.app (dpl_9zmYDY1kAxoBaNN5HuABdoeuWUFD, READY, target null; no production aliases).

## Before and after (source-level comparison, not a visual sign-off)
- 192 → 160 s (16.7% shorter), 9 chapters and 35 shot slots, revised bilingual captions.
- Wireframe sphere → opaque shaded sphere with back-side clipping and right-angle indicators. Fixed frontal plane with 45/45/90 triangle; comparison replaces rising grid.
- Decorative black-hole rings → backward null-geodesic integration in Schwarzschild spacetime (G=c=M=1, thin disk r=6..28M, distant observer, approximate emissivity and Doppler). Not Kerr, not observational imagery, no lensed background. Capture/escape checks at 5.1M and 5.3M passed; 1537 sampled rays: escape 818, disk 663, capture 56. Occlusion checks passed.
- Plain formula text → KaTeX 0.16.22 CDN with SRI and native MathML fallback. Einstein tensor indices and fraction represented structurally; angle-sum expressions likewise.
- Electronic tones → original additive piano/string-style music; not actual acoustic orchestral recording. Numerical sample peak ~0.309, initial 5 notes. Listening quality not verified.
- Jarnathan remains selected, but narration assets intentionally absent, no new credits used; captions provisional and not audio-synchronized.

## Verification
Exact Git blob hashes verified for 49 film files in a temporary sandbox. Node core and Schwarzschild tests passed. Source JavaScript syntax checks passed. Preview READY, 45 runtime files deployed. Live URL login-protected; local network DNS blocked, and installed Chromium failed to launch inside Vercel Sandbox. No actual browser screenshots or playback sign-off for desktop/mobile, no listening quality, FPS, loudness, or KaTeX CDN-render verification. Sandbox stopped. A remaining editorial defect is a Japanese caption containing punctuation alone in chapter 08 (Einstein); review caption line breaks and cue alignment before release. User-provided before screenshots remain reference only; no after screenshots obtained.

## Provisional self-review (implementation-based, not measured viewing quality)
- Artistry: 7.5/10
- Color and composition: 7.5/10
- Mathematics: 8.5/10
- Physics: 8/10
- Story: 8/10
- Visual realism: 6.5/10
- Camera: 6.5/10
- Dynamic impact: 7.5/10
- Tempo: 8.5/10
- Script: 7.5/10
- Voice: 0/10
- Sound: 6.5/10
- Immersion: 6.5/10
- UI: 7/10
- Maintainability: 8.5/10

Mean 7.0/10. Voice 0 denotes missing asset, not the voice's quality. No acceptance at 9/10. Next: actual Chromium/Safari desktop/mobile QA, caption editing, realistic artistic review, listening and synchronization, then user approval. No merge to main or production release.

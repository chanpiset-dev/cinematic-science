# THE SHAPE OF REALITY — Phase 2.2 production design

Date: 2026-12-15. Branch: feature/cinematic-v2. Scope: design only. Baseline original HTML is immutable at 52b8d8456faadd7cec0422618741ed3fcd593194, blob 23cc15b40c3bfc19e2db6c551554b94b89866d73; first commit because repository was empty. SHA-256 of local original: 5e411ee1e54f58ce49f70ba7e73d09b600e12184d81e3d5558ace914d8e87829. Original film 4:48, 9 chapters. No implementation or deployment in this phase.

## Intent and approved constraints
- A scientific short film, not a lecture, game or slide deck. Geometry → intrinsic curvature → spacetime → general relativity → observations. Visual-first, cinematic yet scientifically accurate, understandable to a curious viewer with high-school mathematics.
- 1.5x editorial pace (3:12 nominal). Not accelerated speech. Build impact with motion, editing, sound and compositional contrast, with black-hole scene as visual climax.
- Japanese default, English optional; localize naturally and use standard technical terminology. Jarnathan, ElevenLabs v4, voice ID c6SfcYrb2t09NHXiT80T, approved by user for both languages. Japanese audition completed; provider word-timing endpoint 18.08 s, user approved by ear. Use stability .5 / similarity .75, no unsupported speed/style/SSML controls. Speech is generated later only after script review and cost confirmation. Do not bake music in speech. Original script proposal and audition are distinct from full production draft.
- No runtime TTS, network API or secret keys in front end. Save final audio files locally in the repository (check provider redistribution rights first). Source provenance and licensing for every externally generated asset; no private audition CDN URL committed. No background jobs in player.

## Proposed file separation (not implemented)
```
films/the-shape-of-reality/
  index.html                  # accessible player shell
  css/player.css              # responsive interface / captions
  js/main.js                  # boot and composition
  js/core/timeline.js         # pure time/chapter/seek model
  js/core/player.js           # single playback state machine
  js/core/audio.js            # audio transport, gains and sync
  js/core/i18n.js             # language selection and UI strings
  js/core/renderer.js         # canvas DPR, resize, scene lifecycle
  js/core/camera.js           # easing, projection, keyframes
  scenes/00-prologue.js ... 08-epilogue.js
  data/timeline.json          # scene IDs, durations, shot cue times
  i18n/ja.json, en.json       # chapter titles/UI/accessible descriptions
  assets/narration/ja/00.mp3 ... 08.mp3
  assets/narration/en/00.mp3 ... 08.mp3
  assets/captions/ja/00.vtt ... 08.vtt
  assets/captions/en/00.vtt ... 08.vtt
  assets/music/               # original score
  assets/sfx/                 # non-diegetic cues
  assets/manifest.json        # origin, model, rights, hash, duration
  tests/                      # unit / browser / scientific fixtures
  README.md                   # run, publish, maintain
vercel.json                   # future static deploy, no build required
```
Current index.html stays byte-identical throughout Phase 2.2. In Phase 2.3 only, split modules in feature branch. Browser ES modules via HTTP static hosting, no build or external dependency required; local server e.g. python -m http.server. If root routing is needed, configure static redirect to film path in Phase 2.3; do not configure deployment now. Git main is baseline, review feature via diff and future Vercel preview. Preserve baseline commit as rollback point; no merge or production release until acceptance.

## Runtime design and interfaces
- Timeline data schema: version, totalDurationSec, scenes[{id,startSec,durationSec,shotCues[],narration:{ja:{src,captions,durationSec},en:{...}}}]. Validate 9 IDs, positive duration, contiguous starts, sum 192, both languages and local paths. Timing fields for speech remain pending until assets exist.
- Scene contract: render(ctx, localTimeSec, durationSec, viewport, quality), deterministic at any seek. No independent animation clocks, no frame-rate-dependent motion; shared clock drives shots and caption cues. Scene resources lazy initialized and disposed; seeded stars, adaptive DPR (cap e.g. 2), reduced motion. Target 60 fps desktop / 30 fps midrange phone; actual benchmark required.
- Playback states idle/playing/paused/ended/loading/error, one authoritative media clock, monotonic progress from audio time when playing or performance time for silent intervals. Pause/seek/next/prev/replay must stop stale sources; use generation token to discard old async loads. Use user gesture to unlock sound, buffer next chapter; show retry and caption-only mode if audio fails. Never silently fall back to robotic speech. Independent controls for narration, score, captions, mute. Keep fullscreen and keyboard controls, aria labels, visible focus, safe areas.
- Language selection default JA, persist choice in localStorage if allowed. Switching while playing: pause briefly, resolve target audio/captions, keep common scene position, seek to corresponding offset (clamp to duration or silence), resume if previously playing. Use per-language cue times; semantic phrase equivalence is not guaranteed mid-scene. If switching at exact chapter boundary use next chapter, not prior clip. All titles/labels/error messages/aria localized. Language change must not restart film or overlap voices.
- Caption cues from final spoken text + word timings, manually grouped by phrases; JA roughly <= 20–24 chars per line, EN <= 42, max two lines, adapt mobile wrap. Don't expose unspoken punctuation directions. Avoid captions covering geometric labels. Keep silence clean.
- Score and FX independent of language. Plan chapter stems or master with accurate seek, no drifting or overlapping. Gain envelopes and dynamics based on active voice, not fixed volume throughout.

## Scientific and visual quality gates
- Triangle: Euclidean 180°, selected great-circle spherical triangle 270° (not every spherical triangle); hyperbolic geodesic triangles <180° for constant negative curvature. Poincare disk angles are conformal, not Euclidean distances. Cylinder locally flat, embedding curvature not intrinsic curvature. Geodesics locally straight, not globally shortest in general; spacetime timelike geodesics extremize proper time, light follows null geodesics. Metric gives spacetime interval (not Euclidean length). Light cone depicts causal boundary, axes ct,x,y, suppressed z; massive paths timelike, light null.
- General relativity: stress-energy sources curvature through field equations, vacuum curvature can be nonzero. Free fall only for test bodies with negligible non-gravitational forces. Spatial orbit is projection of spacetime worldline, rubber-sheet metaphor is not spacetime or a derivation of gravity. No outside embedding dimension implied. Formula G_{μν}+Λg_{μν}=(8πG/c⁴)T_{μν}; labels explain G_{μν} geometrical Einstein tensor, Λ cosmological constant, g metric, T stress-energy, constants G and c. No pointwise claim that curvature vanishes in vacuum. Minkowski convention ds²=−c²dt²+dx²+dy²+dz²; on cone ds²=0. Do not confuse c with ct axis.
- Lensing: thin-lens point mass equation β=θ−θ_E²/θ, alignment β=0 yields ring; extended galaxies are illustrative, not actual survey data. Black hole shadow not event horizon; accretion disk not required for black hole; distinguish illustrative artwork from ray tracing. Strong lensing at horizon not modeled by weak lens equation. Avoid simulated observer crossing and returning. GW: plus-polarized weak wave transverse deformation, ring of free-falling test masses, exaggerated amplitude; not waves in material space; propagates at c. 2015 direct detection (announced 2016), no claim synthetic sound is observed data.
- Review both language scripts with glossary; no vague or over-poetic phrases, no unnecessary literal translations. Use math only where it improves understanding. Require on-screen model limitations where relevant, unobtrusive but accessible.

## Validation and acceptance (Phase 2.3–2.4)
1. Before generation: approve both scripts and estimate credits; recent JP audition 3 credits, EN 5, but provider billing may change; no blanket assurance balance sufficient. Generate chapter-sized takes, measure durations, transcript and cues, listen in JA/EN; do not regenerate without reason. Check usage rights before committing files, do not expose service credentials.
2. Technical tests: timeline sum and boundary tests; seek at 0, each chapter, end, replay; pause/resume; language switch while playing/paused/ended; no overlapping audio; synchronized captions in both languages (target phrase onset within ±0.25 s after actual measurement), missing audio graceful handling, muted mode, keyboard, fullscreen, mobile safe-area. Verify local HTTP and Vercel Preview when authorized. Browser matrix Chromium desktop/mobile, actual Safari/iOS if accessible; explicitly report untested. Capture representative frames all 9 chapters plus major transitions, sizes 1280x720, 390x844, 320px width; check overflow/contrast and frame timing. Full continuous playback for both languages if possible; note any evidence gaps.
3. Artistic review: use same 15 metrics as previous 6.4/10 self-rating (subjective, not independent measured score): artistry, color/composition, math, physics, story, visual realism, camera, dynamic impact, tempo, script, voice, sound, immersion, UI, maintainability. Target 9/10 overall, no scientific correctness below 8, no narration/tempo below 8; record evidence and remaining limitations, do not inflate. Compare baseline at same chapter beats. Full preview and user review before merge. Audio quality judged by actual listening, not metadata.
4. Release: Phase 2.3 feature implementation + preview only, no production. Phase 2.4 independent review, approval/gates, then merge and Vercel production. Record commit SHA, URL, evidence, unresolved items. Phase 2.2 creates no audio, no new executable files, no deploy.

# Phase 2.3F — Final Visual & Audio Review

Reviewed runtime commit: 0929bb4168b23222400c91c66e00bdc98860dfab. Preview: https://cinematic-science-ek3zwtgk5-piset.vercel.app (dpl_N6AwtQW3gJJVdkt246qmqi5op9Sk, READY, target null). Main before review: 52b8d8456faadd7cec0422618741ed3fcd593194. Review-only: no runtime modifications, no merge, no deployment, no new audio credits.

## Evidence and scope
- Reviewed all nine scene modules, timeline (165 s), both caption languages, formula, renderer, audio/score and asset manifest from the fixed commit; compared against prior user screenshots and four approved generated design references. The references are design directions, not scientific images or evidence of current appearance.
- Fresh public Git clone of feature branch verified at fixed SHA. Vercel sandbox first attempt failed transiently with 404, then second environment succeeded (sbx_CliM7uJKrjhz7J3UhvDyhRQXyIjG, cmd_571a82d3626d40c199053afce32a). Temporary package.json in sandbox only; node v24.24.0. All four existing core test groups passed: core, Schwarzschild, story timing, worldline/lens mapping.
- Real headless Chromium, local HTTP from cloned source (not authenticated deployed URL). Seek samples: 5,13,19,33,42,50,58,66,72,80,98,101,110,115,117,121,125,132,141,150,163 seconds. All nine chapters traversed, 21 samples per viewport, 63 total. No page errors or horizontal document overflow at these samples; language switch to en observed. Formula and caption DOM rectangle intersections: 1280x720 at 19,33,42s; 390x844 at 42s; 320x568 at 33,42s (6 viewport-time pairs). This is a failed layout gate, not a visual sign-off. Japanese sampled layout only; English switch tested but not full English layout. Canvas drawn objects cannot be checked using DOM rectangles alone. No screen captures retrieved, no human-style continuous viewing, no audible review, no Safari/device test, no deployed-page playback. Sandbox stopped. Initial sandbox became unavailable.
- Numerical tests establish specific invariants only, not full physical validity or cinematic quality.

## Chapter review
| chapter | provisional /10 | finding |
|---|---:|---|
| 1 Prologue | 7.5 | Galaxy-to-point/plane transition has narrative logic; crossfade still present. |
| 2 Euclidean | 8 | Edges grow in sequence; parallel lines interlude jumps back to complete triangle at local 11s. Define alpha/beta/gamma on vertices or use 45+45+90 first. Formula/caption rectangle intersection at 19s desktop. |
| 3 Non-Euclidean | 7.5 | Sphere and hyperbolic disk share palette; side-by-side comparison uses labels that can overlap; formula/caption intersections 33,42s. 270 degrees is for this special triangle, not all spherical triangles. |
| 4 Curvature/metric | 7 | Cylinder demonstrates intrinsic versus extrinsic geometry but caption does not state zero intrinsic curvature, and sphere replacement cuts abruptly. Explain that metric defines lengths in spatial geometry, spacetime metric defines intervals. |
| 5 Spacetime | 8 | Point pulse, wavefront stack, past/future cone and worldlines are staged. At 69s camera tilt/stack starts; explain suppressed spatial dimension and flat-spacetime assumption; light emitted at vertex follows future cone boundary, not arbitrary light anywhere. Last cone-to-grid is crossfade, not physical transformation. |
| 6 Gravity | 8 | Shared orbital phase and growing helix implemented, scaled time axis t; projected shapes differ intentionally. Time increases monotonically. Circular orbit is illustrative, not integrated geodesic. Add shared marker/timestamp, clarify same object at same time and spatial projection; avoid initial jump at 96s and final cut at 102s. |
| 7 Lensing | 7.5 | Thin lens mapping and two paths now support physical explanation. At 118–123s source moves toward alignment. Do not label Einstein ring before alignment; exact ring for ideal axisymmetric lens and aligned source center, near alignment produces arcs. 123–125.5s uses crossfade to black hole, which could imply the lens turns into a black hole. Explicitly frame as distinct stronger-field example; retain ring long enough. Shadow is not event horizon. |
| 8 Field equations | 7 | Left mesh/right mass correspond to annotated formula, but fixed generic paths and mass do not demonstrate a causal/parameter coupling. The arbitrary Gaussian height is not actual spacetime; T contains energy, momentum and stresses. Show linked qualitative mass/curvature changes with same color markers; distinct free-fall example. Binary merger and strain ring illustrative, not waveform simulation. |
| 9 Ending | 7.5 | No duplicate equation, title over black hole; wave-ring to black hole remains abrupt. Extend hold within existing duration if possible. |
 
## Design and release-blocking findings
P0 layout: reserve nonintersecting formula and caption areas responsive to actual caption height. Verify all six observed overlaps, both locales, 320/390/1280 widths plus desktop tall and mobile landscape. Use visual screenshots and Canvas safe-area measurement, not only DOM.
P0 science/story: ring label after alignment, explicit source/lens/observer and observer view, distinguish lens effect from black-hole shadow and horizon. Qualify educational renderings in a compact credits/info panel rather than repetitive overlays; do not present generated visuals as observation.
P1 motion: synchronized orbit marker/time, smooth purposeful transitions (parallel line→triangle, cone→gravity, lens→black hole, equation→wave→ending). Match cuts can be legitimate; no need for continuous literal morphs implying physical equivalence.
P1 visual style: reference shows dimensional lighting, depth, fine grid and coherent gold/blue emission. Current software projected Canvas2D and cached 480x280 Schwarzschild texture, not full 3D scene; no evidence of exact visual fidelity. Retain ray model; consider shared lighting and spatial cue, not wholesale engine migration unless required. Profile first black-hole texture generation and per-frame lens-image generation on mobile; no FPS measured.
P1 equation: corresponding visual positions anchored to term centers and common variable/markers; qualify stress-energy and simplified surface. Avoid unintroduced Greek symbols and unnecessary duplicate labels.
P2 captions: retain Arabic numeral display, spoken words in script; natural phrase boundaries; bilingual timing review and edit the dense short segments. Current 3者 should be explicit source/lens/observer. Maintain 165s as target, not at expense of natural speech.

## Audio integration gate
Manifest: Jarnathan ElevenLabs v4 selected; all 18 scene/language src are null, no recordings; 64 credits is old estimate, not verified cost. Before generating, confirm current plan eligibility, rights for stock voice and redistribution in public hosted film and Git, attribution/terms and exact final character-based or provider-quoted cost; do not spend credits or commit samples until verified. Reconfirm provider voice identity. Finalize scripts after visual/science corrections; test one representative dense scene in both languages with the selected voice, measure natural duration, pronunciation and pauses; adjust timing instead of forcing rate. Use scene audio and timestamp alignment, separate speech and captions, asset manifest (voice/model/version/duration/rights), verify no cue drift after pause/seek/language switch and replay. Test whole film in both languages. No audio generated in review.
Existing BGM is original synthesized piano/string additive instruments, not acoustic recording; source score has chapter intensity, 0.72s beat and 0.45 gain multiplier for new notes during voice. Already-sounding notes do not duck. Implement separate narration/music buses and smooth ducking for sustained notes; target dialogue intelligibility and measured integrated loudness around -16 LUFS stereo, true peak <= -1 dBTP as project targets, not measured values. Audition with real narration, test score toggle, audio unlock and mute, mobile Safari and interruptions. Consider pre-rendered original score only if needed for predictable timing; rights of any new asset must be recorded.

## 15-point provisional review
- Artistry: 7.5/10
- Color and composition: 7.5/10
- Mathematical accuracy: 8/10
- Physical accuracy: 7.5/10
- Story: 8/10
- Visual realism: 7/10
- Camera: 7/10
- Dynamic impact: 7.5/10
- Tempo: 7.5/10
- Bilingual script: 7.5/10
- Narration audio: 0/10
- Music and sound: 6.5/10
- Immersion: 7/10
- UI and responsive layout: 6.5/10
- Maintainability: 8.5/10
Mean 6.90/10 including absent narration (0 is missing asset, not voice quality); mean excluding voice 7.39/10. Scores are code/design-based assessments, not measured aesthetic or audio quality. Do not treat as release acceptance.

## Decision
Not ready for full narration or production. Next: focused P0/P1 correction batch; repeat same browser test with screenshot evidence and both locales, then approve final visuals/scripts; verify voice licensing/credits; trial and full audio integration only after approval. No changes to main or production.

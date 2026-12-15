# Phase 2.3D — Unified Cinematic Storytelling

Base: ddee4ad7a392ca73cc76c0efc798b784012ac3b2. Implementation: 696df3d130215b678f005bfe7c55b5ffc4ae97db. Preview https://cinematic-science-c3h3kkj1c-piset.vercel.app (dpl_5VhfmwFfEtjkKdPSJRNbJANjyDe4, READY, target null, alias []). Main verified unchanged at 52b8d8456faadd7cec0422618741ed3fcd593194.

## Implementation and editorial decisions
- 165 seconds, 9 chapters, 40 shot intervals. Chapter 5 expanded from 18 to 24 s; finale shortened from 15 to 9 s. No duration change to total. Japanese default and English retained. All caption cues rewritten to meaningful segments; displayed Japanese numeric values use Arabic numerals, separate from spoken scripts. No speech recordings.
- Plane triangle begins at one vertex, adds two vertices and successively grows 3 edges, closes the figure, reveals angle markers, then shows LaTeX sum in a separate strip. Plane-to-sphere projected edge interpolation is an editorial visual device, not physical deformation. Parallel-lines interlude remains a cut.
- Light cone (chapter 5): point pulse in vacuum, expanding circular wavefront, camera tilt and stacking, continuous cone envelope, past cone, light and massive-body worldlines and an outside event. ct uses length units; two spatial dimensions displayed. Future cone boundary r=ct; massive timelike example has transverse speed less than c. Final cut introduces a curvature schematic, not a coordinate-invariant depiction of actual curved-spacetime cones. 
- New software 3D projection and depth-sorted shaded mesh with spherical lighting, camera rotation and schematic ray. Retains Canvas2D; no hardware WebGL renderer or photorealistic GR metric visualization. Curvature mesh is explicitly schematic, not a physical embedding. Existing Schwarzschild thin-disk renderer retained; no new spin/background calculation.
- Chapter 8 introduces curvature schematic on left and representative mass source on right; aligned underbrace equation visible only in 138–146s. Removed interferometer; retained gravitational-wave ring and factual 2015 first direct detection. RHS is a representative mass source, not a full depiction of the stress–energy tensor (which includes stresses and momentum). No equation in finale, wave-ring motif and black-hole/title instead. Existing piano/string score unchanged. No new licensed assets or generation credits used.
- Shared palette, helpers, screen bounds and camera conventions; purposeful transitions added at several chapter boundaries. Some crossfades and cuts remain; do not claim every frame or boundary is seamless. Formula/graphics separation implemented as layout rules; visual fit remains unverified.

## Verification
- Exact Git blob verification for 50 files in the sandbox before unit tests. Node core, Schwarzschild and story timing tests passed. 720 mocked Canvas calls (40 shot intervals x 3 sample times x 2 languages x 3 viewport descriptions), 1,018,218 operations, no nonfinite or negative-radius argument exceptions. Black-hole draw stubbed; prior numerical core tests passed. Japanese caption numeric/punctuation checks and equation scope passed. Mock draw is not real rendering. Vercel 46 runtime files submitted, READY.
- Real browser: installation of Playwright and serverless Chromium attempted; module path corrected; missing libnspr4/libnss3 installed. Chromium launched. During seek checks page closed; sandbox stop reason timeout (300 s session). No full desktop/mobile pass, no saved after screenshots, no continuous playback or audible quality sign-off, no verified KaTeX CDN rendering or visual overlap check. No root cause of page close established beyond environment timeout. Sandbox stopped. User screenshots are before-state evidence only. Do not claim visual QA complete.

## Provisional 15-point review (source/implementation based)
- Artistry: 7/10
- Color and composition: 7.5/10
- Mathematics: 8.5/10
- Physics: 8/10
- Story: 8/10
- Visual realism: 6.5/10
- Camera: 7/10
- Dynamic impact: 8/10
- Tempo: 8/10
- Script: 8/10
- Voice: 0/10
- Sound: 6.5/10
- Immersion: 6.5/10
- UI: 7/10
- Maintainability: 8.5/10
Mean 7.0/10. Voice 0 means absent, not narrator quality. Aesthetic scores provisional: no real viewing sign-off. Major remaining limitations: 2.5D/3D mixed renderer, artistic realism, BGM synthetic, narration missing, transition and mobile visual fit unverified. Main merge and production release withheld.

# Phase 2.6 — Cinematic Continuity & Narrative Synchronization

Baseline a5e1685b226e9ed8e05f99db5ac7463a24c0114b. The 165 second, nine chapter film, 18 Kokoro WAVs, VTTs, scripts, measured cue timings and scientific model definitions remain unchanged. This is an editorial preview, not production.

## Changes
- Visual landmarks are mapped to each language's measured phrase starts using a monotone piecewise linear clock. Subtitle and audio clocks remain real time; only picture and formula timing changes. Existing morphs remain, with separately composited dissolves at all eight chapter boundaries and selected internal hard cuts.
- Stable title/subtitle safe areas and scene-level formula reserves remove zoom jumps when captions change. Formula and chapter titles fade; reduced-motion preference disables dissolves.
- Next narration is decoded during playback, current alternative language is warmed, and initial speech is prepared before transport starts; cache is bounded to eight clips, failed speculative loads can be retried, pause/seek cancellation remains. Music continues through chapter joins with interpolated gain intensity; the original composition is retained.
- New automated regression tests cover all 18 visual clocks, chapter joins, internal blend ranges, reduced motion, score intensity and deduplicated audio prefetch. Existing core/audio tests remain.

## Review
- Technical checks: Node tests; SHA-256 verification of 18 original WAV files.
- Human approval pending: perceived Japanese/English rhythm, actual audio quality/latency, responsive visual framing and smoothness at every transition. No production deployment or merge.

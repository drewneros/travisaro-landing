# GATES: LCP fix (Okara Page Speed)
G1 Baseline measured: Lighthouse mobile LCP on live page (3.7 s local run, LCP element = p.hero-sub, render delay 937 ms from fade animation).
G2 Hero text (h1, .hero-sub, .hero-ctas) has no opacity-0 start animation.
G3 No render-blocking third-party script: ck.5.js deferred, consent.min.js deferred.
G4 Pixel still only loads after Accept (consent.min.js loadMeta untouched).
G5 Visible-text ratio >= 15% (node okara-ratio.mjs).
G6 After: Lighthouse mobile LCP lower than baseline, measured, local and live.

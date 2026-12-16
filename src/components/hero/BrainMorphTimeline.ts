import { animate, createTimeline, stagger, svg } from "animejs";
import { clamp, mapRange, MOTION } from "@/lib/motion";

/**
 * Phase 1 intro animation: draws brain contours progressively, reveals internal
 * sulci with controlled stagger, and pulses synaptic nodes into place.
 */
export function playBrainIntro(container: HTMLElement) {
  const contourPaths = container.querySelectorAll<SVGGeometryElement>(
    ".brain-contour, .brain-contour-secondary"
  );
  const sulciPaths =
    container.querySelectorAll<SVGGeometryElement>(".brain-sulcus");
  const nodes = container.querySelectorAll<SVGCircleElement>(".brain-node");
  const bridge = container.querySelector<SVGGElement>(".brain-bridge");

  const tl = createTimeline({
    defaults: {
      ease: MOTION.easeDraw,
    },
  });

  if (contourPaths.length > 0) {
    tl.add(
      svg.createDrawable(contourPaths),
      {
        draw: ["0 0", "0 1"],
        duration: MOTION.narrative,
        delay: stagger(110),
      },
      0
    );
  }

  if (sulciPaths.length > 0) {
    tl.add(
      svg.createDrawable(sulciPaths),
      {
        draw: ["0 0", "0 1"],
        duration: 720,
        delay: stagger(55),
      },
      260
    );
  }

  if (nodes.length > 0) {
    tl.add(
      nodes,
      {
        opacity: [0, 1],
        scale: [0.4, 1],
        duration: 420,
        ease: MOTION.easeTransition,
        delay: stagger(35),
      },
      520
    );
  }

  if (bridge) {
    tl.add(
      bridge,
      {
        opacity: [0, 1],
        duration: 420,
        ease: MOTION.easeMicro,
      },
      640
    );
  }

  return tl;
}

/**
 * Deterministic, reversible scroll-driven interpolation for the Brain Anatomy
 * across normalized scroll progress [0..1]:
 *   0.00 - 0.24 : Phase 1 (The Whole Mind)
 *   0.24 - 0.68 : Phase 2 (Two Ways of Thinking — hemispheres separate & annotate)
 *   0.68 - 1.00 : Phase 3 (The Intersection — elements align into functional UI + Double Diamond)
 */
export function applyBrainScrollProgress(
  container: HTMLElement,
  rawProgress: number
): 0 | 1 | 2 {
  const p = clamp(rawProgress, 0, 1);

  const left = container.querySelector<SVGGElement>(".brain-left");
  const right = container.querySelector<SVGGElement>(".brain-right");
  const bridge = container.querySelector<SVGGElement>(".brain-bridge");
  const analyticalOverlay = container.querySelector<SVGGElement>(
    ".analytical-overlay"
  );
  const creativeOverlay =
    container.querySelector<SVGGElement>(".creative-overlay");
  const analyticalLabels =
    container.querySelector<SVGGElement>(".analytical-labels");
  const creativeLabels =
    container.querySelector<SVGGElement>(".creative-labels");
  const intersectionUi =
    container.querySelector<SVGGElement>(".intersection-ui");

  // Split curve: ramps up in Phase 2, eases back slightly as Phase 3 merges
  const splitIn = mapRange(p, 0.14, 0.44, 0, 1);
  const mergePhase = mapRange(p, 0.64, 0.92, 0, 1);

  const horizontalSplit = splitIn * (1 - mergePhase * 0.68) * 62;
  const hemisphereOpacity = 1 - mergePhase * 0.72;
  const hemisphereScale = 1 - mergePhase * 0.08;

  if (left) {
    left.style.transform = `translate3d(${-horizontalSplit.toFixed(2)}px, 0, 0) scale(${hemisphereScale.toFixed(3)})`;
    left.style.opacity = `${hemisphereOpacity.toFixed(3)}`;
  }

  if (right) {
    right.style.transform = `translate3d(${horizontalSplit.toFixed(2)}px, 0, 0) scale(${hemisphereScale.toFixed(3)})`;
    right.style.opacity = `${hemisphereOpacity.toFixed(3)}`;
  }

  // Bridge fades as hemispheres split
  const bridgeOpacity = 1 - mapRange(p, 0.12, 0.34, 0, 1);
  if (bridge) {
    bridge.style.opacity = `${bridgeOpacity.toFixed(3)}`;
  }

  // Overlays & labels appear prominently during Phase 2, then soften for Phase 3
  const overlayOpacity =
    mapRange(p, 0.18, 0.42, 0, 1) * (1 - mapRange(p, 0.66, 0.88, 0, 0.85));

  if (analyticalOverlay) {
    analyticalOverlay.style.opacity = `${overlayOpacity.toFixed(3)}`;
  }
  if (creativeOverlay) {
    creativeOverlay.style.opacity = `${overlayOpacity.toFixed(3)}`;
  }

  const labelsOpacity =
    mapRange(p, 0.24, 0.46, 0, 1) * (1 - mapRange(p, 0.68, 0.86, 0, 1));
  if (analyticalLabels) {
    analyticalLabels.style.opacity = `${labelsOpacity.toFixed(3)}`;
  }
  if (creativeLabels) {
    creativeLabels.style.opacity = `${labelsOpacity.toFixed(3)}`;
  }

  // Intersection UI & Double Diamond preview emerge cleanly in Phase 3
  const intersectionOpacity = mapRange(p, 0.64, 0.92, 0, 1);
  const intersectionScale = 0.92 + intersectionOpacity * 0.08;
  if (intersectionUi) {
    intersectionUi.style.opacity = `${intersectionOpacity.toFixed(3)}`;
    intersectionUi.style.transformOrigin = "460px 310px";
    intersectionUi.style.transform = `scale(${intersectionScale.toFixed(3)})`;
  }

  if (p < 0.26) return 0;
  if (p < 0.66) return 1;
  return 2;
}

/**
 * Discrete Anime.js v4 transition used on mobile / keyboard / manual stage toggles.
 */
export function animateBrainToStage(
  container: HTMLElement,
  stage: 0 | 1 | 2,
  reducedMotion: boolean
) {
  const targetProgress = stage === 0 ? 0 : stage === 1 ? 0.5 : 1;

  if (reducedMotion) {
    applyBrainScrollProgress(container, targetProgress);
    return;
  }

  const left = container.querySelector<SVGGElement>(".brain-left");
  const right = container.querySelector<SVGGElement>(".brain-right");
  const bridge = container.querySelector<SVGGElement>(".brain-bridge");
  const overlays = container.querySelectorAll<SVGGElement>(
    ".analytical-overlay, .creative-overlay"
  );
  const labels = container.querySelectorAll<SVGGElement>(
    ".analytical-labels, .creative-labels"
  );
  const intersectionUi =
    container.querySelector<SVGGElement>(".intersection-ui");

  const splitX = stage === 1 ? 58 : stage === 2 ? 18 : 0;
  const hemiOpacity = stage === 2 ? 0.28 : 1;
  const hemiScale = stage === 2 ? 0.92 : 1;

  if (left) {
    animate(left, {
      translateX: -splitX,
      scale: hemiScale,
      opacity: hemiOpacity,
      duration: MOTION.transition,
      ease: MOTION.easeTransition,
    });
  }
  if (right) {
    animate(right, {
      translateX: splitX,
      scale: hemiScale,
      opacity: hemiOpacity,
      duration: MOTION.transition,
      ease: MOTION.easeTransition,
    });
  }
  if (bridge) {
    animate(bridge, {
      opacity: stage === 0 ? 1 : 0,
      duration: MOTION.transitionFast,
      ease: MOTION.easeMicro,
    });
  }
  if (overlays.length > 0) {
    animate(overlays, {
      opacity: stage === 1 ? 1 : stage === 2 ? 0.18 : 0.15,
      duration: MOTION.transitionFast,
      ease: MOTION.easeMicro,
    });
  }
  if (labels.length > 0) {
    animate(labels, {
      opacity: stage === 1 ? 1 : 0,
      duration: MOTION.transitionFast,
      ease: MOTION.easeMicro,
    });
  }
  if (intersectionUi) {
    animate(intersectionUi, {
      opacity: stage === 2 ? 1 : 0,
      scale: stage === 2 ? 1 : 0.92,
      duration: MOTION.transition,
      ease: MOTION.easeTransition,
    });
  }
}

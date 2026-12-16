import { animate, stagger, svg } from "animejs";
import type { DiamondPhaseId } from "@/data/process";
import { MOTION } from "@/lib/motion";

export const PHASE_ORDER: DiamondPhaseId[] = [
  "discover",
  "define",
  "develop",
  "deliver",
];

// Target positions for the 8 conceptual design particles per phase inside 960x420 viewBox
const PARTICLE_COORDS: Record<DiamondPhaseId, Array<[number, number]>> = {
  // 01 Discover: particles expand outward across the left diverging wedge
  discover: [
    [136, 174],
    [164, 134],
    [214, 104],
    [252, 166],
    [144, 246],
    [186, 286],
    [234, 314],
    [262, 248],
  ],
  // 02 Define: particles converge tightly into prioritized clusters near the center vertex
  define: [
    [324, 152],
    [358, 174],
    [392, 192],
    [426, 204],
    [328, 268],
    [364, 244],
    [396, 224],
    [452, 210],
  ],
  // 03 Develop: particles branch into structured wireframe permutations inside the right diverging wedge
  develop: [
    [536, 154],
    [584, 118],
    [640, 108],
    [664, 172],
    [536, 266],
    [588, 298],
    [642, 312],
    [664, 244],
  ],
  // 04 Deliver: particles lock cleanly into a calm modular UI grid at the final vertex
  deliver: [
    [744, 178],
    [774, 178],
    [804, 178],
    [834, 178],
    [744, 242],
    [774, 242],
    [804, 242],
    [880, 210],
  ],
};

export function playDiamondEntryDraw(container: HTMLElement) {
  const outlines = container.querySelectorAll<SVGGeometryElement>(
    ".dd-outline-path"
  );
  const loops = container.querySelectorAll<SVGGeometryElement>(".dd-loop-path");

  if (outlines.length > 0) {
    animate(svg.createDrawable(outlines), {
      draw: ["0 0", "0 1"],
      duration: MOTION.narrative,
      delay: stagger(140),
      ease: MOTION.easeDraw,
    });
  }

  if (loops.length > 0) {
    animate(svg.createDrawable(loops), {
      draw: ["0 0", "0 1"],
      duration: 850,
      delay: stagger(160, { start: 420 }),
      ease: MOTION.easeDraw,
    });
  }
}

export function transitionDiamondPhase(
  container: HTMLElement,
  phase: DiamondPhaseId,
  reducedMotion: boolean
) {
  const coords = PARTICLE_COORDS[phase];
  const particles = container.querySelectorAll<SVGCircleElement>(".dd-particle");
  const morphShape = container.querySelector<SVGPathElement>(".dd-morph-live");
  const morphTarget = container.querySelector<SVGPathElement>(
    `#dd-morph-target-${phase}`
  );
  const wireframes = container.querySelector<SVGGElement>(".dd-develop-wireframes");
  const finalUi = container.querySelector<SVGGElement>(".dd-deliver-ui");
  const discoverWeb = container.querySelector<SVGGElement>(".dd-discover-web");
  const defineClusters = container.querySelector<SVGGElement>(".dd-define-clusters");

  particles.forEach((node, idx) => {
    const target = coords[idx];
    if (!target) return;
    if (reducedMotion) {
      node.setAttribute("cx", String(target[0]));
      node.setAttribute("cy", String(target[1]));
    } else {
      animate(node, {
        cx: target[0],
        cy: target[1],
        duration: MOTION.transition,
        delay: idx * 24,
        ease: MOTION.easeTransition,
      });
    }
  });

  if (morphShape && morphTarget) {
    const targetD = morphTarget.getAttribute("d") ?? "";
    if (reducedMotion) {
      if (targetD) morphShape.setAttribute("d", targetD);
    } else {
      animate(morphShape, {
        d: svg.morphTo(morphTarget, 0.35),
        duration: MOTION.transition,
        ease: MOTION.easeTransition,
      });
    }
  }

  const toggleGroup = (group: SVGGElement | null, active: boolean) => {
    if (!group) return;
    if (reducedMotion) {
      group.style.opacity = active ? "1" : "0.14";
    } else {
      animate(group, {
        opacity: active ? 1 : 0.14,
        duration: MOTION.transitionFast,
        ease: MOTION.easeMicro,
      });
    }
  };

  toggleGroup(discoverWeb, phase === "discover");
  toggleGroup(defineClusters, phase === "define");
  toggleGroup(wireframes, phase === "develop");
  toggleGroup(finalUi, phase === "deliver");
}

export function startDiamondTracer(container: HTMLElement) {
  const tracer = container.querySelector<SVGCircleElement>(".dd-tracer-dot");
  const track = container.querySelector<SVGPathElement>("#dd-tracer-track");
  if (!tracer || !track) return null;

  return animate(tracer, {
    duration: 7200,
    loop: true,
    ease: "linear",
    ...svg.createMotionPath(track),
  });
}

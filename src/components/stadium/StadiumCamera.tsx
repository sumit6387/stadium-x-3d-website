"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useFrame, useThree } from "@react-three/fiber";
import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { viewById } from "@/data/stadium";
import { cameraBridge, useStadium } from "@/store/stadiumStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const { ACTION } = CameraControlsImpl;

/**
 * Cinematic flights between presets: GSAP tweens t ∈ [0,1] along a quadratic Bézier
 * (lifted control point) and feeds camera-controls with setLookAt each tick.
 */
export function StadiumCamera({ mobile }: { mobile: boolean }) {
  const ref = useRef<CameraControls>(null);
  const view = useStadium((s) => s.view);
  const nonce = useStadium((s) => s.nonce);
  const exploring = useStadium((s) => s.exploring);
  const seatView = useStadium((s) => s.seatView);
  const reduced = useReducedMotion();
  const flying = useRef(false);
  const lastInput = useRef(0);
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const v = viewById(view);
    const f = (seatView && v.seat) || (mobile && v.mobileCamera) || v.camera;
    if (reduced) {
      c.setLookAt(...f.position, ...f.target, false);
      return;
    }
    const from = c.getPosition(new THREE.Vector3()), fromT = c.getTarget(new THREE.Vector3());
    const to = new THREE.Vector3(...f.position), toT = new THREE.Vector3(...f.target);
    const dist = from.distanceTo(to);
    const ctrl = from.clone().lerp(to, 0.5);
    ctrl.y = Math.max(from.y, to.y) + Math.min(dist * 0.22, 90);
    const pos = new THREE.Vector3(), tgt = new THREE.Vector3(), p = { t: 0 };
    flying.current = true;
    const tween = gsap.to(p, {
      t: 1,
      duration: gsap.utils.clamp(1.4, 2.6, 1.2 + dist / 260),
      ease: "power3.inOut",
      onUpdate: () => {
        const t = p.t, u = 1 - t;
        pos.copy(from).multiplyScalar(u * u).addScaledVector(ctrl, 2 * u * t).addScaledVector(to, t * t);
        tgt.copy(fromT).lerp(toT, t);
        c.setLookAt(pos.x, pos.y, pos.z, tgt.x, tgt.y, tgt.z, false);
      },
      onComplete: () => { flying.current = false; },
    });
    return () => { tween.kill(); flying.current = false; };
  }, [view, nonce, mobile, reduced, seatView]);

  // Only Explore mode may capture wheel / touch; otherwise the page must scroll normally.
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.mouseButtons.left = ACTION.ROTATE;
    c.mouseButtons.right = exploring ? ACTION.TRUCK : ACTION.NONE;
    c.mouseButtons.middle = exploring ? ACTION.DOLLY : ACTION.NONE;
    c.mouseButtons.wheel = exploring ? ACTION.DOLLY : ACTION.NONE;
    c.touches.one = exploring ? ACTION.TOUCH_ROTATE : ACTION.NONE;
    c.touches.two = exploring ? ACTION.TOUCH_DOLLY_TRUCK : ACTION.NONE;
    c.touches.three = ACTION.NONE;
    gl.domElement.style.touchAction = exploring ? "none" : "pan-y";
  }, [exploring, gl]);

  useEffect(() => {
    cameraBridge.zoom = (f) => { ref.current?.dolly(f, true); };
    return () => { cameraBridge.zoom = () => {}; };
  }, []);

  // Slow drift on the establishing shot while nobody is interacting.
  useFrame((_, dt) => {
    const c = ref.current;
    const s = useStadium.getState();
    if (!c || flying.current || reduced || s.exploring || s.hoveredStand || s.view !== "aerial") return;
    if (performance.now() - lastInput.current < 4000) return;
    c.rotate(dt * 0.018, 0, false);
  });

  return (
    <CameraControls
      ref={ref}
      makeDefault
      smoothTime={0.35}
      draggingSmoothTime={0.12}
      minDistance={3}
      maxDistance={720}
      maxPolarAngle={exploring ? 1.53 : 1.35}
      dollySpeed={0.6}
      truckSpeed={1.2}
      onControlStart={() => { lastInput.current = performance.now(); }}
      onControl={() => { lastInput.current = performance.now(); }}
    />
  );
}

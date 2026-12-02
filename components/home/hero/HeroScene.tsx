"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { DineshName } from "@/components/shared/dinesh-name/DineshName";

import sky from "@/assets/illustrations/hero/sky.webp";
import station from "@/assets/illustrations/hero/station.webp";
import anna from "@/assets/illustrations/hero/anna-memorial.webp";
import lighthouse from "@/assets/illustrations/hero/lighthouse.webp";
import cloudsMid from "@/assets/illustrations/hero/clouds-mid.webp";
import character from "@/assets/illustrations/hero/character.webp";
import waves from "@/assets/illustrations/hero/waves-front.webp";
import concourse from "@/assets/illustrations/works/concourse.webp";

/*
  HERO SCENE: Chennai Central at the Marina, and a walk into the station.

  How the scroll works (one pinned scene, two phases):
   1. Arrive (0 → ~46%): the waves, name, clouds and mist sink away (nearest first), revealing
      the forecourt and the path to the door. The character walks up the path with a small step
      bounce, stops on the threshold of the main entrance, then steps inside into the shade and is gone.
   2. Enter (12% → 100%, overlapping): a real camera push. Every layer scales around the SAME point (the arch),
      nearer layers faster than farther ones, so depth feels natural. The concourse is seen
      through the arch the whole time and grows until it fills the screen.
      At the very end the bottom of the concourse fades into crimson, and Works continues from there.

  The character lives inside a station-depth camera layer, so the camera can start moving while
  they walk and they always stay in proportion with the door.

  Ownership: GSAP sets transforms on the [data-cam] wrappers and phase-1 layers only.
  Never put a CSS translate on an element GSAP moves (GSAP folds it into x and the walk drifts).
  The images inside do the CSS load-in. Reduced motion: still composition, no pin.
  Layer positions live in hero.css.
*/

// Where the entrance arch sits inside station.webp (fractions of the image), measured from the artwork
const ARCH = { cx: 0.5025, cy: 0.865, l: 0.449, w: 0.107, t: 0.73, h: 0.265 };
// Depth of each camera layer: 1 = moves with the station; >1 nearer (rushes past faster); <1 farther
const DEPTH: Record<string, number> = { sky: 0.22, landmarks: 1.12, ground: 1, station: 1 };
const PORTAL_START = 0.42; // concourse scale when first seen through the arch

export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const stage = el.querySelector<HTMLDivElement>(".hero-stage")!;
      const stationBox = el.querySelector<HTMLDivElement>(".hero-l-station")!;
      const charBox = el.querySelector<HTMLDivElement>(".hero-l-character")!;
      const walker = el.querySelector<HTMLDivElement>(".hero-walker")!;
      const portal = el.querySelector<HTMLDivElement>(".hero-portal")!;
      const portalImg = el.querySelector<HTMLDivElement>(".hero-portal-img")!;
      const cams = gsap.utils.toArray<HTMLElement>("[data-cam]", el);

      const geo = { fx: 0, fy: 0, al: 0, ar: 0, at: 0, ab: 0, W: 0, H: 0, sEnd: 12, walk: { x: 0, y: 0, s: 0.3 } };
      let z = 0; // camera progress 0 → 1

      // Measure everything in stage coordinates (untransformed layout boxes)
      const measure = () => {
        const W = stage.offsetWidth, H = stage.offsetHeight;
        const sx = stationBox.offsetLeft, sy = stationBox.offsetTop, sw = stationBox.offsetWidth, sh = stationBox.offsetHeight;
        const fx = sx + sw * ARCH.cx, fy = sy + sh * ARCH.cy;
        const al = sx + sw * ARCH.l, ar = al + sw * ARCH.w, at = sy + sh * ARCH.t, ab = at + sh * ARCH.h;
        // the visible window inside the stage (stage is centred horizontally and anchored to the bottom)
        const vw = el.clientWidth, vh = el.clientHeight;
        const vl = (W - vw) / 2, vr = vl + vw, vt = H - vh, vb = H;
        const sEnd = Math.max((fx - vl) / (fx - al), (vr - fx) / (ar - fx), (fy - vt) / (fy - at), (vb - fy) / (ab - fy)) * 1.06;
        // the character walks to the doorstep and shrinks to door height (its box has zero width, so offsetLeft is its centre)
        const ch = charBox.offsetHeight, cl = charBox.offsetLeft, ct = charBox.offsetTop;
        Object.assign(geo, { fx, fy, al, ar, at, ab, W, H, sEnd, walk: { x: fx - cl, y: ab - (ct + ch), s: ((ab - at) * 0.66) / ch } });
        cams.forEach((c) => (c.style.transformOrigin = `${fx}px ${fy}px`));
        portalImg.style.transformOrigin = `${fx}px ${fy}px`;
      };

      // Apply the camera for progress z
      const render = () => {
        const { fx, fy, al, ar, at, ab, W, H, sEnd } = geo;
        const s = Math.pow(sEnd, z); // constant-feeling zoom speed
        cams.forEach((c) => gsap.set(c, { scale: Math.pow(s, DEPTH[c.dataset.cam!] ?? 1) }));
        // the portal is the arch opening, scaled by the camera; the station hides everything outside it
        const L = fx + (al - fx) * s, R = fx + (ar - fx) * s, T = fy + (at - fy) * s, B = fy + (ab - fy) * s;
        const r = (R - L) / 2;
        portal.style.clipPath = `inset(${T}px ${W - R}px ${H - B}px ${L}px round ${r}px ${r}px 0 0)`;
        gsap.set(portalImg, { scale: PORTAL_START * Math.pow(1 / PORTAL_START, z) });
      };

      const relayout = () => {
        measure();
        render();
      };
      relayout();

      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 767px)" }, (ctx) => {
        const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
        if (!motion) {
          window.addEventListener("resize", relayout);
          return () => window.removeEventListener("resize", relayout);
        }

        const cam = { z: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: mobile ? "+=170%" : "+=230%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: relayout,
          },
        });

        // Phase 1: arrive
        tl.to("[data-layer=waves]", { yPercent: 115, duration: 0.42, ease: "power1.in" }, 0)
          .to("[data-layer=name]", { yPercent: 70, autoAlpha: 0, duration: 0.3, ease: "power1.in" }, 0)
          .to("[data-layer=hint]", { autoAlpha: 0, duration: 0.08 }, 0)
          .to("[data-layer=clouds-front]", { y: () => geo.H * 0.8, duration: 0.42, ease: "power1.in" }, 0)
          .to("[data-layer=mist]", { y: () => geo.H * 0.8, duration: 0.46, ease: "power1.in" }, 0.02)
          .to("[data-layer=clouds-back]", { y: () => geo.H * 0.8, duration: 0.5, ease: "power1.in" }, 0.04)
          // the walk up the path to the threshold (slows as they arrive)
          .to(
            "[data-layer=character]",
            { x: () => geo.walk.x, y: () => geo.walk.y, scale: () => geo.walk.s, duration: 0.34, ease: "power1.out" },
            0,
          )
          // footsteps: a small bounce and sway while walking
          .to(walker, { yPercent: -2.5, rotation: 1.2, duration: 0.0283, repeat: 11, yoyo: true, ease: "sine.inOut" }, 0)
          // stepping in: further into the hall (smaller, slightly higher), into the shade, gone
          .to(
            "[data-layer=character]",
            { y: () => geo.walk.y - (geo.ab - geo.at) * 0.07, scale: () => geo.walk.s * 0.72, duration: 0.12, ease: "power1.in" },
            0.34,
          )
          .to(walker, { yPercent: -2, rotation: -1, duration: 0.03, repeat: 3, yoyo: true, ease: "sine.inOut" }, 0.34)
          .to(walker, { filter: "brightness(0.3)", duration: 0.08 }, 0.36)
          .to("[data-layer=character]", { autoAlpha: 0, duration: 0.05 }, 0.41)
          // Phase 2: enter (camera push into the arch). Starts gently during the walk, so there is no dead pause.
          .to(cam, { z: 1, duration: 0.88, ease: "power2.in", onUpdate: () => ((z = cam.z), render()) }, 0.12)
          // Exit: the concourse fades into crimson at the bottom, so Works continues seamlessly below
          .to("[data-layer=exit]", { autoAlpha: 1, duration: 0.12 }, 0.88);

        return () => {
          z = 0;
          render();
        };
      });
    },
    { scope: root },
  );

  const layer = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <div ref={root} className="hero-viewport">
      <div className="hero-stage">
        <div data-cam="sky" className="hero-cam">
          <div className="hero-l hero-l-sky">
            <Image src={sky} alt="" fill preload quality={85} sizes="(max-width: 767px) 180vw, 110vw" className="object-cover" />
          </div>
        </div>

        {/* The concourse, seen through the arch. Its clip follows the arch as the camera pushes in. */}
        <div className="hero-portal" aria-hidden>
          <div className="hero-portal-img">
            <Image src={concourse} alt="" fill quality={85} sizes="(max-width: 767px) 180vw, 110vw" className="object-cover" />
          </div>
        </div>

        <div data-cam="landmarks" className="hero-cam">
          <div className="hero-l hero-l-anna">
            <Image src={anna} alt="" quality={85} sizes="(max-width: 767px) 62vw, 31vw" className="hero-img" style={layer(1)} />
          </div>
          <div className="hero-l hero-l-lighthouse">
            <Image src={lighthouse} alt="" quality={85} sizes="(max-width: 767px) 30vw, 15vw" className="hero-img" style={layer(1)} />
          </div>
        </div>

        {/* The forecourt in front of the station, so it never floats on empty sky once the clouds clear */}
        <div data-cam="ground" className="hero-cam">
          <div className="hero-l hero-l-forecourt" />
          {/* the path that leads the eye (and the character) to the main entrance */}
          <div className="hero-l hero-l-path" />
        </div>

        <div data-cam="station" className="hero-cam">
          <div className="hero-l hero-l-station">
            <Image src={station} alt="" preload quality={85} sizes="(max-width: 767px) 300vw, 132vw" className="hero-img" style={layer(0)} />
          </div>
        </div>

        {/* Clouds and mist sink away in phase 1, clearing the way to the entrance */}
        <div data-layer="clouds-back" className="hero-l hero-l-clouds-back">
          <Image src={cloudsMid} alt="" quality={85} sizes="(max-width: 767px) 200vw, 110vw" className="hero-img" style={layer(2)} />
        </div>
        <div data-layer="mist" className="hero-l hero-l-mist" />
        <div data-layer="clouds-front" className="hero-l hero-l-clouds-front">
          <Image src={cloudsMid} alt="" quality={85} sizes="(max-width: 767px) 224vw, 116vw" className="hero-img" style={layer(2)} />
        </div>

        {/* The character moves with the station (same camera depth), so they stay in proportion with the door */}
        <div data-cam="station" className="hero-cam">
          <div data-layer="character" className="hero-l hero-l-character">
            <div className="hero-walker">
              <Image src={character} alt="" preload quality={85} sizes="(max-width: 767px) 60vw, 30vw" className="hero-img" style={layer(3)} />
            </div>
          </div>
        </div>

        <div data-layer="waves" className="hero-l hero-l-waves">
          <Image src={waves} alt="" quality={85} sizes="(max-width: 767px) 250vw, 108vw" className="hero-img" style={layer(4)} />
          <div className="hero-ground" />
        </div>
      </div>

      <div data-layer="exit" className="hero-exit" aria-hidden />

      <div data-layer="name" className="hero-name">
        <DineshName idPrefix="hero-name" />
      </div>
      <p data-layer="hint" className="hero-hint" aria-hidden>
        <span>Scroll to enter</span>
        <span className="hero-hint-line" aria-hidden />
      </p>
    </div>
  );
}

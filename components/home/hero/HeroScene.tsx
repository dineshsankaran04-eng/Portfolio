"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { NameLettering } from "@/components/shared/name-lettering/NameLettering";

import sky from "@/assets/illustrations/hero/sky.webp";
import station from "@/assets/illustrations/hero/station.webp";
import anna from "@/assets/illustrations/hero/anna-memorial.webp";
import lighthouse from "@/assets/illustrations/hero/lighthouse.webp";
import cloudsMid from "@/assets/illustrations/hero/clouds-mid.webp";
import character from "@/assets/illustrations/hero/character.webp";
import waves from "@/assets/illustrations/hero/waves-front.webp";
import concourse from "@/assets/illustrations/works/concourse.webp";

/*
  HERO SCENE: the layered illustration + scroll choreography.
  Layers (back → front): sky, Anna Memorial, lighthouse, station (with the concourse visible through its arch),
  mid clouds, character, front waves, DINESH name.

  Ownership rule: GSAP moves the outer [data-layer] wrappers. The images inside only do the CSS load-in.
  Scroll: the section pins, foreground layers fall away, and the camera zooms into the station's arch
  until the concourse fills the screen. Works then starts with the same concourse, so it feels continuous.
  Reduced motion: no pin, no zoom. A still composition.
  Positions live in hero.css (desktop canvas 16:9, mobile canvas 9:16).
*/
export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 767px)" },
        (ctx) => {
          const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
          if (!motion) return;

          const tl = gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: root.current,
              start: "top top+=64", // just under the sticky navigation
              end: mobile ? "+=110%" : "+=160%",
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
            },
          });

          tl.to("[data-layer=sky]", { scale: 1.12, yPercent: -3 }, 0)
            .to("[data-layer=anna]", { xPercent: -45, yPercent: 8, scale: 1.25, autoAlpha: 0 }, 0)
            .to("[data-layer=lighthouse]", { xPercent: 45, yPercent: 8, scale: 1.25, autoAlpha: 0 }, 0)
            .to("[data-layer=clouds]", { yPercent: 60, scale: 1.2, autoAlpha: 0 }, 0)
            .to("[data-layer=character]", { yPercent: 110, scale: 1.3 }, 0)
            .to("[data-layer=character]", { autoAlpha: 0, duration: 0.25 }, 0.5)
            .to("[data-layer=waves]", { yPercent: 120 }, 0)
            .to("[data-layer=name]", { yPercent: 140, autoAlpha: 0, duration: 0.5 }, 0)
            .to("[data-layer=hint]", { autoAlpha: 0, duration: 0.15 }, 0)
            // the walk-in: zoom into the arch
            .to("[data-layer=station]", { scale: mobile ? 9 : 12, ease: "power2.in" }, 0)
            // hand-off: the concourse takes over the screen
            .to("[data-layer=enter]", { autoAlpha: 1, duration: 0.3, ease: "power1.in" }, 0.62);
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="hero-viewport">
      <div className="hero-stage">
        <div data-layer="sky" className="hero-l hero-l-sky">
          <Image src={sky} alt="" fill preload quality={85} sizes="(max-width: 767px) 180vw, 100vw" className="hero-img object-cover" />
        </div>
        <div data-layer="anna" className="hero-l hero-l-anna">
          <Image src={anna} alt="" quality={85} sizes="(max-width: 767px) 60vw, 30vw" className="hero-img" style={{ "--i": 1 } as React.CSSProperties} />
        </div>
        <div data-layer="lighthouse" className="hero-l hero-l-lighthouse">
          <Image src={lighthouse} alt="" quality={85} sizes="(max-width: 767px) 30vw, 15vw" className="hero-img" style={{ "--i": 1 } as React.CSSProperties} />
        </div>
        <div data-layer="station" className="hero-l hero-l-station">
          <div className="hero-arch-view">
            <Image src={concourse} alt="" fill quality={75} sizes="60vw" className="object-cover" />
          </div>
          <Image src={station} alt="" preload quality={85} sizes="(max-width: 767px) 150vw, 66vw" className="hero-img relative" style={{ "--i": 0 } as React.CSSProperties} />
        </div>
        <div data-layer="clouds" className="hero-l hero-l-clouds">
          <Image src={cloudsMid} alt="" quality={85} sizes="(max-width: 767px) 220vw, 116vw" className="hero-img" style={{ "--i": 2 } as React.CSSProperties} />
        </div>
        <div data-layer="character" className="hero-l hero-l-character">
          <Image src={character} alt="" preload quality={85} sizes="(max-width: 767px) 60vw, 30vw" className="hero-img" style={{ "--i": 3 } as React.CSSProperties} />
        </div>
        <div data-layer="waves" className="hero-l hero-l-waves">
          <Image src={waves} alt="" quality={85} sizes="(max-width: 767px) 250vw, 108vw" className="hero-img" style={{ "--i": 4 } as React.CSSProperties} />
          <div className="hero-ground" />
        </div>
        <div data-layer="enter" className="hero-l hero-l-enter" aria-hidden>
          <Image src={concourse} alt="" fill quality={75} sizes="100vw" className="object-cover" />
        </div>
      </div>

      <div data-layer="name" className="hero-name">
        <NameLettering tone="light" teach id="hero-name" />
      </div>
      <p data-layer="hint" className="hero-hint" aria-hidden>
        Scroll to enter
      </p>
    </div>
  );
}

"use client";

/*
  GSAP SETUP: registers plugins once. Any scroll scene imports gsap from HERE, never from "gsap" directly,
  so plugins are always registered and nothing is set up twice.
  Rule: GSAP owns scroll scenes (hero, closing, pins). Motion owns UI motion. Never both on one element.
  Always animate inside useGSAP(), which cleans up automatically when the section unmounts.
*/
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

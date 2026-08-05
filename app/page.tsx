"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

const chapters = [
  "Inicio",
  "Primavera",
  "Verano",
  "Otoño",
  "Invierno",
  "Luna",
];

const rainDrops = Array.from({ length: 38 }, (_, index) => ({
  left: (index * 37) % 101,
  delay: -((index * 0.17) % 1.8),
  duration: 0.72 + (index % 7) * 0.055,
  length: 42 + (index % 5) * 12,
}));

const snowFlakes = Array.from({ length: 42 }, (_, index) => ({
  left: (index * 43) % 103,
  delay: -((index * 0.31) % 5.5),
  duration: 4.8 + (index % 8) * 0.55,
  size: 4 + (index % 5) * 2,
  drift: -55 + (index % 9) * 14,
}));

const leaves = Array.from({ length: 58 }, (_, index) => ({
  left: -4 + ((index * 47) % 109),
  delay: -((index * 0.37) % 8.4),
  duration: 5.4 + (index % 7) * 0.62,
  size: 7 + (index % 6) * 2.15,
  drift: -18 + ((index * 23) % 39),
  depth: index % 3,
  opacity: 0.48 + (index % 4) * 0.14,
}));

const windTrails = Array.from({ length: 20 }, (_, index) => ({
  top: 7 + ((index * 19) % 34),
  delay: -((index * 1.13) % 11),
  duration: 6.2 + (index % 6) * 0.95,
  length: 110 + (index % 6) * 48,
  opacity: 0.34 + (index % 4) * 0.1,
}));

const introStarGlints = Array.from({ length: 22 }, (_, index) => ({
  left: 49 + ((index * 31) % 48),
  top: 4 + ((index * 23) % 52),
  size: 3 + (index % 6) * 1.25,
  delay: -((index * 0.73) % 7.2),
  duration: 3.4 + (index % 7) * 0.62,
}));

const transitionClouds = Array.from({ length: 14 }, (_, index) => ({
  top: 5 + ((index * 17) % 38),
  start: 112 + index * 27,
  distance: -(500 + (index % 5) * 58),
  size: 8 + (index % 5) * 2.4,
  rise: -5 + (index % 4) * 3.5,
  rotate: -3 + (index % 5) * 1.5,
  sprite: (index % 6) + 1,
  spring: index >= 8,
}));

const timeSparks = Array.from({ length: 28 }, (_, index) => ({
  top: 6 + ((index * 29) % 52),
  start: 104 + index * 15,
  distance: -(360 + (index % 7) * 54),
  width: 34 + (index % 6) * 18,
  delay: -((index * 0.19) % 2.6),
}));

const ridgeBlossoms = Array.from({ length: 54 }, (_, index) => ({
  left: (index * 137) % 690,
  bottom: 8 + ((index * 47) % 68),
  size: 4 + (index % 4) * 1.5,
  delay: -((index * 0.23) % 4),
}));

const ridgeLeaves = Array.from({ length: 38 }, (_, index) => ({
  left: (index * 173) % 690,
  bottom: 7 + ((index * 31) % 64),
  size: 5 + (index % 5) * 1.4,
  rotate: (index * 47) % 180,
}));

const seasonBridgeMotes = Array.from({ length: 34 }, (_, index) => ({
  left: 4 + ((index * 31) % 104),
  top: 9 + ((index * 23) % 68),
  size: 3 + (index % 5) * 1.5,
  delay: -((index * 0.37) % 5.8),
  duration: 5.8 + (index % 7) * 0.72,
  lift: -18 + (index % 9) * 5,
  kind: index % 3,
}));

const clampRange = (value: number, start: number, end: number) =>
  Math.min(Math.max((value - start) / (end - start), 0), 1);

const smoothRange = (value: number, start: number, end: number) => {
  const ranged = clampRange(value, start, end);
  return ranged * ranged * (3 - 2 * ranged);
};

const segmentWeights = [5, 4, 4, 5, 5];
const totalSegmentWeight = segmentWeights.reduce(
  (total, weight) => total + weight,
  0,
);
const chapterAnchors = segmentWeights.reduce<number[]>(
  (anchors, weight) => [
    ...anchors,
    anchors[anchors.length - 1] + weight / totalSegmentWeight,
  ],
  [0],
);

const chapterProgress = (rawProgress: number) => {
  const segmentCount = chapters.length - 1;
  const totalWeight = totalSegmentWeight;

  if (rawProgress >= 1) {
    return {
      progress: 1,
      storyProgress: 1,
      travelIntensity: 0,
      holding: true,
      segment: segmentCount - 1,
      local: 1,
      routeProgress: 1,
    };
  }

  const weightedPosition = rawProgress * totalWeight;
  let segment = 0;
  let segmentStart = 0;

  while (
    segment < segmentCount - 1 &&
    weightedPosition >= segmentStart + segmentWeights[segment]
  ) {
    segmentStart += segmentWeights[segment];
    segment += 1;
  }

  const local = Math.min(
    Math.max(
      (weightedPosition - segmentStart) / segmentWeights[segment],
      0,
    ),
    1,
  );
  const travelShare =
    segment === 0
      ? 0.965
      : segment === 1
        ? 0.97
        : segment === 2
          ? 0.965
          : segment === 4
            ? 0.985
            : 0.94;
  const routeTravel = Math.min(local / travelShare, 1);
  const easedRoute = routeTravel * routeTravel * (3 - 2 * routeTravel);
  const storyTravel =
    segment === 0
      ? clampRange(local, 0.78, 0.95)
      : segment === 1
        ? clampRange(local, 0.58, 0.82)
        : segment === 2
          ? clampRange(local, 0.78, 0.95)
          : segment === 3
            ? clampRange(local, 0.16, 0.9)
            : clampRange(local, 0.78, 0.95);
  const easedStory = storyTravel * storyTravel * (3 - 2 * storyTravel);
  const holding = local >= travelShare;

  return {
    progress: (segment + easedRoute) / segmentCount,
    storyProgress: (segment + easedStory) / segmentCount,
    travelIntensity: holding ? 0 : Math.sin(routeTravel * Math.PI),
    holding,
    segment,
    local,
    routeProgress: easedRoute,
  };
};

export default function Home() {
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;

    let pointerFrame = 0;
    let scrollFrame = 0;
    let autoScrollFrame = 0;
    let snapTimer = 0;
    let measuredTravel = 1;
    let journeyTop = 0;
    let targetRawProgress = 0;
    let renderedRawProgress = 0;
    let previousFrameTime = 0;
    let hasRendered = false;
    let activeScene = -1;
    const supportsPointerParallax = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const readyFrame = requestAnimationFrame(() => journey.classList.add("is-ready"));

    const updatePointer = (event: PointerEvent) => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        journey.style.setProperty(
          "--mx",
          ((event.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
        );
        journey.style.setProperty(
          "--my",
          ((event.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
        );
      });
    };

    const resetPointer = () => {
      journey.style.setProperty("--mx", "0");
      journey.style.setProperty("--my", "0");
    };

    const measureJourney = () => {
      const bounds = journey.getBoundingClientRect();
      journeyTop = window.scrollY + bounds.top;
      measuredTravel = Math.max(journey.offsetHeight - window.innerHeight, 1);
    };

    const readRawProgress = () =>
      Math.min(
        Math.max((window.scrollY - journeyTop) / measuredTravel, 0),
        1,
      );

    const renderJourney = (rawProgress: number) => {
        const mapped = chapterProgress(rawProgress);
        const progress = mapped.progress;
        const storyProgress = mapped.storyProgress;
        const copyAlpha = Math.pow(1 - mapped.travelIntensity, 1.8);
        const rain =
          clampRange(progress, 0.45, 0.53) *
          (1 - clampRange(progress, 0.64, 0.72));
        const snow =
          clampRange(progress, 0.64, 0.73) *
          (1 - clampRange(progress, 0.82, 0.9));
        const leavesOpacity =
          clampRange(progress, 0.43, 0.52) *
          (1 - clampRange(progress, 0.64, 0.7));
        const night = clampRange(progress, 0.7, 0.88);
        const moon = clampRange(progress, 0.82, 1);
        const scene = Math.min(5, Math.max(0, Math.round(storyProgress * 5)));
        const scenePosition = progress * 5;
        const introSpring = mapped.segment === 0 ? mapped.routeProgress : 1;
        const springSummer =
          mapped.segment < 1 ? 0 : mapped.segment === 1 ? mapped.local : 1;
        const summerAutumn =
          mapped.segment < 2 ? 0 : mapped.segment === 2 ? mapped.local : 1;
        const autumnWinter =
          mapped.segment < 3 ? 0 : mapped.segment === 3 ? mapped.local : 1;
        const winterMoon =
          mapped.segment < 4 ? 0 : mapped.segment === 4 ? mapped.local : 1;
        const sceneWeights = chapters.map((_, index) =>
          Math.max(0, 1 - Math.abs(scenePosition - index)),
        );

        if (mapped.segment === 0) {
          sceneWeights[0] = 1 - smoothRange(introSpring, 0.38, 0.96);
          sceneWeights[1] = smoothRange(introSpring, 0.34, 0.94);
        }

        if (mapped.segment === 1) {
          sceneWeights[1] = 1 - smoothRange(springSummer, 0.62, 0.94);
          sceneWeights[2] = smoothRange(springSummer, 0.43, 0.93);
        }

        if (mapped.segment === 2) {
          sceneWeights[2] = 1 - smoothRange(summerAutumn, 0.76, 0.98);
          sceneWeights[3] = smoothRange(summerAutumn, 0.18, 0.95);
        }

        if (mapped.segment === 3) {
          sceneWeights[3] = 1 - smoothRange(autumnWinter, 0.72, 0.98);
          sceneWeights[4] = smoothRange(autumnWinter, 0.48, 0.64);
        }

        if (mapped.segment === 4) {
          sceneWeights[4] = 1 - smoothRange(winterMoon, 0.58, 0.82);
          sceneWeights[5] = smoothRange(winterMoon, 0.3, 0.82);
        }

        const springSceneWeight = sceneWeights[1];
        const springFar =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.48, 0.64)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.78, 0.91)
            : springSceneWeight;
        const springRear =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.59, 0.73)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.68, 0.84)
            : springSceneWeight;
        const springMid =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.69, 0.83)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.56, 0.73)
            : springSceneWeight;
        const springFront =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.79, 0.92)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.43, 0.61)
            : springSceneWeight;
        const springSkyAlpha =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.34, 0.84)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.58, 0.89)
            : springSceneWeight;
        const springCloudAlpha =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.58, 0.9)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.26, 0.7)
            : springSceneWeight;
        const springBirdAlpha =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.84, 0.96)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.04, 0.31)
            : springSceneWeight;
        const springLifeAlpha =
          mapped.segment === 0
            ? smoothRange(introSpring, 0.9, 0.99)
            : mapped.segment === 1
              ? 1 - smoothRange(springSummer, 0.03, 0.27)
            : springSceneWeight;
        const summerSceneWeight = sceneWeights[2];
        const summerSceneAlpha =
          mapped.segment < 1
            ? 0
            : mapped.segment === 1
              ? smoothRange(springSummer, 0.28, 0.43)
              : mapped.segment === 2
                ? 1 - smoothRange(summerAutumn, 0.82, 0.98)
              : summerSceneWeight;
        const summerBaseAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.32, 0.66)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.67, 0.94)
            : summerSceneWeight;
        const summerMidAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.47, 0.75)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.44, 0.72)
            : summerSceneWeight;
        const summerNearAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.57, 0.86)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.29, 0.58)
            : summerSceneWeight;
        const summerFrontAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.68, 0.94)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.14, 0.42)
            : summerSceneWeight;
        const summerWaterAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.42, 0.82)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.66, 0.91)
            : summerSceneWeight;
        const summerLifeAlpha =
          mapped.segment === 1
            ? smoothRange(springSummer, 0.84, 0.98)
            : mapped.segment === 2
              ? 1 - smoothRange(summerAutumn, 0.04, 0.24)
            : summerSceneWeight;
        const autumnSceneWeight = sceneWeights[3];
        const autumnSceneAlpha =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.16, 0.34)
              : autumnSceneWeight;
        const autumnBaseAlpha =
          mapped.segment === 2
            ? smoothRange(summerAutumn, 0.2, 0.48)
            : autumnSceneWeight;
        const autumnRearAlpha =
          mapped.segment === 2
            ? smoothRange(summerAutumn, 0.38, 0.64)
            : autumnSceneWeight;
        const autumnMidAlpha =
          mapped.segment === 2
            ? smoothRange(summerAutumn, 0.55, 0.78)
            : autumnSceneWeight;
        const autumnFrontAlpha =
          mapped.segment === 2
            ? smoothRange(summerAutumn, 0.7, 0.92)
            : autumnSceneWeight;
        const freezeBaseAlpha =
          smoothRange(autumnWinter, 0.46, 0.66) *
          (1 - smoothRange(autumnWinter, 0.86, 0.99));
        const autumnAnimalsExit = smoothRange(autumnWinter, 0.06, 0.22);
        const autumnBareAlpha =
          smoothRange(autumnWinter, 0.06, 0.22) *
          (1 - smoothRange(autumnWinter, 0.28, 0.46));
        const autumnFrostAlpha =
          smoothRange(autumnWinter, 0.28, 0.46) *
          (1 - smoothRange(autumnWinter, 0.52, 0.7));
        const autumnSnowBlend = smoothRange(autumnWinter, 0.52, 0.7);
        const winterFrontFusion = smoothRange(autumnWinter, 0.66, 0.8);
        const bridgeForestAlpha =
          autumnSnowBlend *
          (1 - winterFrontFusion);
        const leafStormAlpha =
          smoothRange(autumnWinter, 0.02, 0.16) *
          (1 - smoothRange(autumnWinter, 0.48, 0.7));
        const sleetAlpha =
          smoothRange(autumnWinter, 0.34, 0.52) *
          (1 - smoothRange(autumnWinter, 0.76, 0.9));
        const frostAlpha =
          smoothRange(autumnWinter, 0.3, 0.78) *
          (1 - smoothRange(autumnWinter, 0.88, 0.995));
        const autumnBaseExit = 1 - smoothRange(autumnWinter, 0.62, 0.9);
        const autumnRearExit = 1 - smoothRange(autumnWinter, 0.52, 0.8);
        const autumnMidExit = 1 - smoothRange(autumnWinter, 0.42, 0.72);
        const autumnFrontExit = 1 - autumnAnimalsExit;
        const winterFrontEnter = winterFrontFusion;
        const winterPinesEnter = smoothRange(autumnWinter, 0.66, 0.8);
        const winterBaseEnter = smoothRange(autumnWinter, 0.76, 0.89);
        const winterCabinEnter = smoothRange(autumnWinter, 0.85, 0.95);
        const winterLifeEnter = smoothRange(autumnWinter, 0.93, 0.985);
        const winterCopyEnter = smoothRange(autumnWinter, 0.965, 0.998);
        const winterMoonFrontExit = smoothRange(winterMoon, 0.05, 0.28);
        const winterMoonLifeExit = smoothRange(winterMoon, 0.12, 0.36);
        const winterMoonCabinExit = smoothRange(winterMoon, 0.18, 0.46);
        const winterMoonPinesExit = smoothRange(winterMoon, 0.28, 0.57);
        const winterMoonBaseExit = smoothRange(winterMoon, 0.38, 0.7);
        const winterMoonVeilAlpha =
          smoothRange(winterMoon, 0.16, 0.28) *
          (1 - smoothRange(winterMoon, 0.55, 0.7));
        const winterMoonDustAlpha =
          smoothRange(winterMoon, 0.1, 0.25) *
          (1 - smoothRange(winterMoon, 0.76, 0.9));
        const lunarSceneAlpha = smoothRange(winterMoon, 0.3, 0.64);
        const lunarStarsEnter = smoothRange(winterMoon, 0.34, 0.62);
        const lunarMoonEnter = smoothRange(winterMoon, 0.42, 0.76);
        const lunarFarEnter = smoothRange(winterMoon, 0.56, 0.74);
        const lunarMidEnter = smoothRange(winterMoon, 0.67, 0.84);
        const lunarFrontEnter = smoothRange(winterMoon, 0.76, 0.91);
        const lunarBoxEnter = smoothRange(winterMoon, 0.84, 0.965);
        const lunarBoxLandingPhase = clampRange(winterMoon, 0.9, 0.985);
        const lunarBoxBounce = Math.sin(lunarBoxLandingPhase * Math.PI) *
          (1 - lunarBoxLandingPhase) * 7;
        const lunarCopyEnter = smoothRange(winterMoon, 0.925, 0.995);
        const effectiveAutumnBaseAlpha =
          mapped.segment === 3 ? autumnBaseExit : autumnBaseAlpha;
        const effectiveAutumnRearAlpha =
          mapped.segment === 3 ? autumnRearExit : autumnRearAlpha;
        const effectiveAutumnMidAlpha =
          mapped.segment === 3 ? autumnMidExit : autumnMidAlpha;
        const effectiveAutumnFrontAlpha =
          mapped.segment === 3 ? autumnFrontExit : autumnFrontAlpha;
        const autumnLayerP = mapped.segment === 3 ? 0 : progress - 0.6;
        const autumnBaseMotionAlpha =
          mapped.segment === 3 ? 1 : effectiveAutumnBaseAlpha;
        const autumnRearMotionAlpha =
          mapped.segment === 3 ? 1 : effectiveAutumnRearAlpha;
        const autumnMidMotionAlpha =
          mapped.segment === 3 ? 1 : effectiveAutumnMidAlpha;
        const autumnFrontMotionAlpha =
          mapped.segment === 3 ? 1 : effectiveAutumnFrontAlpha;
        const summerMainExit =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.02, 0.15)
              : 1;
        const summerCardOneExit =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.08, 0.2)
              : 1;
        const summerCardTwoExit =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.12, 0.24)
              : 1;
        const summerCardThreeExit =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.16, 0.28)
              : 1;
        const autumnCopyEnter =
          mapped.segment < 2
            ? 0
            : mapped.segment === 2
              ? smoothRange(summerAutumn, 0.86, 0.98)
              : 1;
        const introCopyExit = smoothRange(introSpring, 0.02, 0.14);
        const boxExit = smoothRange(introSpring, 0.14, 0.38);
        const earthExit = smoothRange(introSpring, 0.22, 0.48);
        const horizonExit = smoothRange(introSpring, 0.36, 0.62);
        const islandCloudExit = smoothRange(introSpring, 0.44, 0.7);
        const moonExit = smoothRange(introSpring, 0.28, 0.58);
        const starExit = smoothRange(introSpring, 0.2, 0.74);
        const transitionCloudAlpha =
          smoothRange(introSpring, 0.07, 0.16) *
          (1 - smoothRange(introSpring, 0.84, 0.96));
        const timeSparkAlpha =
          smoothRange(introSpring, 0.2, 0.3) *
          (1 - smoothRange(introSpring, 0.76, 0.91));
        const boxAlpha = 1 - smoothRange(introSpring, 0.31, 0.41);

        journey.style.setProperty("--raw-p", rawProgress.toFixed(4));
        journey.style.setProperty("--p", progress.toFixed(4));
        journey.style.setProperty("--story-p", storyProgress.toFixed(4));
        journey.style.setProperty("--travel", mapped.travelIntensity.toFixed(4));
        journey.style.setProperty("--copy-alpha", copyAlpha.toFixed(4));
        journey.style.setProperty("--rain", rain.toFixed(4));
        journey.style.setProperty("--snow", snow.toFixed(4));
        journey.style.setProperty("--leaves", leavesOpacity.toFixed(4));
        journey.style.setProperty("--night", night.toFixed(4));
        journey.style.setProperty("--moon", moon.toFixed(4));
        journey.style.setProperty(
          "--spring-p",
          (mapped.segment === 0 ? progress - 0.2 : 0).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-p",
          (mapped.segment === 1 ? 0 : progress - 0.4).toFixed(4),
        );
        journey.style.setProperty("--autumn-p", (progress - 0.6).toFixed(4));
        journey.style.setProperty("--autumn-layer-p", autumnLayerP.toFixed(4));
        journey.style.setProperty("--autumn-base-motion-alpha", autumnBaseMotionAlpha.toFixed(4));
        journey.style.setProperty("--autumn-rear-motion-alpha", autumnRearMotionAlpha.toFixed(4));
        journey.style.setProperty("--autumn-mid-motion-alpha", autumnMidMotionAlpha.toFixed(4));
        journey.style.setProperty("--autumn-front-motion-alpha", autumnFrontMotionAlpha.toFixed(4));
        journey.style.setProperty("--winter-p", (progress - 0.8).toFixed(4));
        journey.style.setProperty("--spring-summer", springSummer.toFixed(4));
        journey.style.setProperty("--summer-autumn", summerAutumn.toFixed(4));
        journey.style.setProperty("--autumn-winter", autumnWinter.toFixed(4));
        journey.style.setProperty("--winter-moon", winterMoon.toFixed(4));
        journey.style.setProperty("--freeze-base-alpha", freezeBaseAlpha.toFixed(4));
        journey.style.setProperty("--autumn-bare-alpha", autumnBareAlpha.toFixed(4));
        journey.style.setProperty("--autumn-frost-alpha", autumnFrostAlpha.toFixed(4));
        journey.style.setProperty("--bridge-forest-alpha", bridgeForestAlpha.toFixed(4));
        journey.style.setProperty("--leaf-storm-alpha", leafStormAlpha.toFixed(4));
        journey.style.setProperty("--sleet-alpha", sleetAlpha.toFixed(4));
        journey.style.setProperty("--frost-alpha", frostAlpha.toFixed(4));
        journey.style.setProperty("--winter-base-enter", winterBaseEnter.toFixed(4));
        journey.style.setProperty("--winter-pines-enter", winterPinesEnter.toFixed(4));
        journey.style.setProperty("--winter-cabin-enter", winterCabinEnter.toFixed(4));
        journey.style.setProperty("--winter-front-enter", winterFrontEnter.toFixed(4));
        journey.style.setProperty("--winter-life-enter", winterLifeEnter.toFixed(4));
        journey.style.setProperty("--winter-copy-enter", winterCopyEnter.toFixed(4));
        journey.style.setProperty("--winter-moon-front-exit", winterMoonFrontExit.toFixed(4));
        journey.style.setProperty("--winter-moon-life-exit", winterMoonLifeExit.toFixed(4));
        journey.style.setProperty("--winter-moon-cabin-exit", winterMoonCabinExit.toFixed(4));
        journey.style.setProperty("--winter-moon-pines-exit", winterMoonPinesExit.toFixed(4));
        journey.style.setProperty("--winter-moon-base-exit", winterMoonBaseExit.toFixed(4));
        journey.style.setProperty("--winter-moon-veil-alpha", winterMoonVeilAlpha.toFixed(4));
        journey.style.setProperty("--winter-moon-dust-alpha", winterMoonDustAlpha.toFixed(4));
        journey.style.setProperty("--lunar-scene-alpha", lunarSceneAlpha.toFixed(4));
        journey.style.setProperty("--lunar-stars-enter", lunarStarsEnter.toFixed(4));
        journey.style.setProperty("--lunar-moon-enter", lunarMoonEnter.toFixed(4));
        journey.style.setProperty("--lunar-far-enter", lunarFarEnter.toFixed(4));
        journey.style.setProperty("--lunar-mid-enter", lunarMidEnter.toFixed(4));
        journey.style.setProperty("--lunar-front-enter", lunarFrontEnter.toFixed(4));
        journey.style.setProperty("--lunar-box-enter", lunarBoxEnter.toFixed(4));
        journey.style.setProperty("--lunar-box-bounce", `${lunarBoxBounce.toFixed(2)}vh`);
        journey.style.setProperty("--lunar-copy-enter", lunarCopyEnter.toFixed(4));
        journey.style.setProperty("--intro-spring", introSpring.toFixed(4));
        journey.style.setProperty(
          "--intro-copy-alpha",
          (1 - introCopyExit).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-copy-x",
          `${(-72 * introCopyExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--box-exit-x",
          `${(-138 * boxExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--box-exit-y",
          `${(8 * boxExit).toFixed(2)}vh`,
        );
        journey.style.setProperty(
          "--box-exit-scale",
          (1 - boxExit * 0.16).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-earth-x",
          `${(-148 * earthExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--intro-horizon-x",
          `${(-112 * horizonExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--intro-island-cloud-x",
          `${(-182 * islandCloudExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--intro-moon-x",
          `${(-96 * moonExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--intro-star-x",
          `${(-136 * starExit).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--transition-cloud-alpha",
          transitionCloudAlpha.toFixed(4),
        );
        journey.style.setProperty(
          "--time-spark-alpha",
          timeSparkAlpha.toFixed(4),
        );
        journey.style.setProperty(
          "--intro-sky-alpha",
          (1 - smoothRange(introSpring, 0.76, 0.99)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-stars-alpha",
          (1 - smoothRange(introSpring, 0.66, 0.88)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-horizon-alpha",
          (1 - smoothRange(introSpring, 0.58, 0.71)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-moon-alpha",
          (1 - smoothRange(introSpring, 0.46, 0.64)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-cloud-alpha",
          (1 - smoothRange(introSpring, 0.62, 0.74)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-earth-alpha",
          (1 - smoothRange(introSpring, 0.43, 0.56)).toFixed(4),
        );
        journey.style.setProperty(
          "--intro-moving-alpha",
          (1 - smoothRange(introSpring, 0.16, 0.42)).toFixed(4),
        );
        journey.style.setProperty("--spring-sky-alpha", springSkyAlpha.toFixed(4));
        journey.style.setProperty(
          "--spring-cloud-alpha",
          springCloudAlpha.toFixed(4),
        );
        journey.style.setProperty("--spring-far", springFar.toFixed(4));
        journey.style.setProperty("--spring-rear", springRear.toFixed(4));
        journey.style.setProperty("--spring-mid", springMid.toFixed(4));
        journey.style.setProperty("--spring-front", springFront.toFixed(4));
        journey.style.setProperty("--spring-bird-alpha", springBirdAlpha.toFixed(4));
        journey.style.setProperty("--spring-life-alpha", springLifeAlpha.toFixed(4));
        journey.style.setProperty(
          "--spring-cloud-exit-slow",
          `${(-34 * smoothRange(springSummer, 0.14, 0.7)).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--spring-cloud-exit-mid",
          `${(12 * smoothRange(springSummer, 0.11, 0.66)).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--spring-cloud-exit-fast",
          `${(46 * smoothRange(springSummer, 0.08, 0.61)).toFixed(2)}vw`,
        );
        journey.style.setProperty(
          "--spring-cloud-zoom",
          smoothRange(springSummer, 0.08, 0.7).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-far-dolly",
          smoothRange(springSummer, 0.42, 0.9).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-rear-dolly",
          smoothRange(springSummer, 0.32, 0.83).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-mid-dolly",
          smoothRange(springSummer, 0.22, 0.72).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-front-dolly",
          smoothRange(springSummer, 0.12, 0.61).toFixed(4),
        );
        journey.style.setProperty("--summer-scene-alpha", summerSceneAlpha.toFixed(4));
        journey.style.setProperty("--summer-base-alpha", summerBaseAlpha.toFixed(4));
        journey.style.setProperty("--summer-mid-alpha", summerMidAlpha.toFixed(4));
        journey.style.setProperty("--summer-near-alpha", summerNearAlpha.toFixed(4));
        journey.style.setProperty("--summer-front-alpha", summerFrontAlpha.toFixed(4));
        journey.style.setProperty("--summer-water-alpha", summerWaterAlpha.toFixed(4));
        journey.style.setProperty("--summer-life-alpha", summerLifeAlpha.toFixed(4));
        journey.style.setProperty(
          "--summer-base-dolly",
          smoothRange(summerAutumn, 0.12, 0.78).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-mid-dolly",
          smoothRange(summerAutumn, 0.28, 0.66).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-near-dolly",
          smoothRange(summerAutumn, 0.16, 0.52).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-front-dolly",
          smoothRange(summerAutumn, 0.05, 0.36).toFixed(4),
        );
        journey.style.setProperty("--autumn-scene-alpha", autumnSceneAlpha.toFixed(4));
        journey.style.setProperty("--autumn-base-alpha", effectiveAutumnBaseAlpha.toFixed(4));
        journey.style.setProperty("--autumn-rear-alpha", effectiveAutumnRearAlpha.toFixed(4));
        journey.style.setProperty("--autumn-mid-alpha", effectiveAutumnMidAlpha.toFixed(4));
        journey.style.setProperty("--autumn-front-alpha", effectiveAutumnFrontAlpha.toFixed(4));
        journey.style.setProperty(
          "--autumn-mist-alpha",
          smoothRange(summerAutumn, 0.43, 0.76).toFixed(4),
        );
        journey.style.setProperty("--summer-main-exit", summerMainExit.toFixed(4));
        journey.style.setProperty(
          "--summer-card-one-exit",
          summerCardOneExit.toFixed(4),
        );
        journey.style.setProperty(
          "--summer-card-two-exit",
          summerCardTwoExit.toFixed(4),
        );
        journey.style.setProperty(
          "--summer-card-three-exit",
          summerCardThreeExit.toFixed(4),
        );
        journey.style.setProperty("--autumn-copy-enter", autumnCopyEnter.toFixed(4));
        journey.style.setProperty(
          "--summer-sea-reveal-top",
          `${(54 - 66 * smoothRange(springSummer, 0.3, 0.67)).toFixed(2)}%`,
        );
        journey.style.setProperty(
          "--summer-mid-rise",
          smoothRange(springSummer, 0.47, 0.76).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-near-rise",
          smoothRange(springSummer, 0.57, 0.87).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-front-rise",
          smoothRange(springSummer, 0.68, 0.95).toFixed(4),
        );
        journey.style.setProperty(
          "--season-bridge-alpha",
          (
            smoothRange(springSummer, 0.1, 0.22) *
            (1 - smoothRange(springSummer, 0.84, 0.97))
          ).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-play-exit",
          smoothRange(springSummer, 0.03, 0.12).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-calm-exit",
          smoothRange(springSummer, 0.09, 0.18).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-curiosity-exit",
          smoothRange(springSummer, 0.15, 0.25).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-main-exit",
          smoothRange(springSummer, 0.24, 0.39).toFixed(4),
        );
        journey.style.setProperty(
          "--spring-rabbit-exit",
          smoothRange(springSummer, 0.05, 0.3).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-main-enter",
          smoothRange(springSummer, 0.77, 0.91).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-card-one-enter",
          smoothRange(springSummer, 0.82, 0.92).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-card-two-enter",
          smoothRange(springSummer, 0.86, 0.96).toFixed(4),
        );
        journey.style.setProperty(
          "--summer-card-three-enter",
          smoothRange(springSummer, 0.9, 0.99).toFixed(4),
        );
        journey.style.setProperty("--box-alpha", boxAlpha.toFixed(4));
        chapters.forEach((_, index) => {
          journey.style.setProperty(`--s${index}`, sceneWeights[index].toFixed(4));
        });
        journey.dataset.scene = String(scene);
        journey.dataset.segment = String(mapped.segment);
        journey.dataset.hold = String(mapped.holding);
        journey.dataset.traveling = String(mapped.travelIntensity > 0.02);

        if (scene !== activeScene) {
          activeScene = scene;
          journey
            .querySelectorAll<HTMLButtonElement>("[data-chapter-target]")
            .forEach((button, index) => {
              if (index === scene) {
                button.setAttribute("aria-current", "step");
              } else {
                button.removeAttribute("aria-current");
              }
            });
        }
    };

    const animateJourney = (time: number) => {
      scrollFrame = 0;
      const elapsed = Math.min(
        Math.max(time - (previousFrameTime || time), 0),
        48,
      );
      previousFrameTime = time;
      const ease = 1 - Math.exp(-elapsed / 78);
      renderedRawProgress +=
        (targetRawProgress - renderedRawProgress) * ease;

      if (Math.abs(targetRawProgress - renderedRawProgress) < 0.00004) {
        renderedRawProgress = targetRawProgress;
      }

      renderJourney(renderedRawProgress);

      if (renderedRawProgress !== targetRawProgress) {
        scrollFrame = requestAnimationFrame(animateJourney);
      } else {
        previousFrameTime = 0;
      }
    };

    const queueJourneyRender = () => {
      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(animateJourney);
      }
    };

    const updateJourney = (immediate = false) => {
      targetRawProgress = readRawProgress();

      if (immediate || !hasRendered) {
        renderedRawProgress = targetRawProgress;
        hasRendered = true;
        renderJourney(renderedRawProgress);
        return;
      }

      queueJourneyRender();
    };

    const settleAtChapter = () => {
      const rawProgress = readRawProgress();
      const nearestAnchor = chapterAnchors.reduce((nearest, anchor) =>
        Math.abs(anchor - rawProgress) < Math.abs(nearest - rawProgress)
          ? anchor
          : nearest,
      );
      const distance = Math.abs(nearestAnchor - rawProgress);

      if (distance > 0.00012 && distance < 0.016) {
        window.scrollTo({
          top: journeyTop + nearestAnchor * measuredTravel,
          behavior: "smooth",
        });
      }
    };

    const handleScroll = () => {
      updateJourney();
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(settleAtChapter, 130);
    };

    const handleResize = () => {
      measureJourney();
      updateJourney(true);
    };

    const cancelAutoScroll = () => {
      if (autoScrollFrame) {
        cancelAnimationFrame(autoScrollFrame);
        autoScrollFrame = 0;
      }
    };

    const navigateToChapter = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const button = target?.closest<HTMLButtonElement>("[data-chapter-target]");
      if (!button || !journey.contains(button)) return;

      const chapterIndex = Number(button.dataset.chapterTarget);
      const anchor = chapterAnchors[chapterIndex];
      if (!Number.isFinite(anchor)) return;

      cancelAutoScroll();
      window.clearTimeout(snapTimer);

      const startY = window.scrollY;
      const destinationY = journeyTop + anchor * measuredTravel;
      const rawDistance = Math.abs(destinationY - startY) / measuredTravel;

      if (
        Math.abs(destinationY - startY) < 2 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        window.scrollTo({ top: destinationY, behavior: "auto" });
        return;
      }

      const duration = Math.min(9000, Math.max(1800, 1800 + rawDistance * 9000));
      const startedAt = performance.now();

      const travelToChapter = (time: number) => {
        const elapsed = Math.min((time - startedAt) / duration, 1);
        const eased =
          elapsed < 0.5
            ? 4 * elapsed * elapsed * elapsed
            : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;

        window.scrollTo({
          top: startY + (destinationY - startY) * eased,
          behavior: "auto",
        });

        if (elapsed < 1) {
          autoScrollFrame = requestAnimationFrame(travelToChapter);
        } else {
          autoScrollFrame = 0;
          targetRawProgress = anchor;
          queueJourneyRender();
        }
      };

      autoScrollFrame = requestAnimationFrame(travelToChapter);
    };

    measureJourney();
    updateJourney(true);
    if (supportsPointerParallax) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
      window.addEventListener("pointerleave", resetPointer);
    } else {
      resetPointer();
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    journey.addEventListener("click", navigateToChapter);
    window.addEventListener("wheel", cancelAutoScroll, { passive: true });
    window.addEventListener("touchstart", cancelAutoScroll, { passive: true });
    window.addEventListener("keydown", cancelAutoScroll);

    return () => {
      if (supportsPointerParallax) {
        window.removeEventListener("pointermove", updatePointer);
        window.removeEventListener("pointerleave", resetPointer);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      journey.removeEventListener("click", navigateToChapter);
      window.removeEventListener("wheel", cancelAutoScroll);
      window.removeEventListener("touchstart", cancelAutoScroll);
      window.removeEventListener("keydown", cancelAutoScroll);
      window.clearTimeout(snapTimer);
      cancelAnimationFrame(readyFrame);
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(autoScrollFrame);
    };
  }, []);

  return (
    <main>
      <section
        ref={journeyRef}
        className="journey"
        data-scene="0"
        aria-label="Viaje horizontal de Magic Box por las estaciones"
      >
        <div className="journeyViewport">
          <div className="seasonAtmospheres" aria-hidden="true">
            <i className="seasonSky skyIntro" />
            <i className="seasonSky skySpring" />
            <i className="seasonSky skySummer" />
            <i className="seasonSky skyAutumn" />
            <i className="seasonSky skyWinter" />
            <i className="seasonSky skyNight" />
          </div>
          <div className="introSkyBackdrop" aria-hidden="true" />
          <div className="skyRail" aria-hidden="true" />
          <div className="introPanorama" aria-hidden="true">
            <img
              className="introPanoramaLayer introPanoramaSky"
              src="/assets/intro-panorama-sky-v2.png"
              alt=""
            />
            <div className="introStarGlints">
              {introStarGlints.map((star, index) => (
                <i
                  key={`intro-star-${index}`}
                  style={{
                    "--star-x": `${star.left}%`,
                    "--star-y": `${star.top}%`,
                    "--star-size": `${star.size}px`,
                    "--star-delay": `${star.delay}s`,
                    "--star-duration": `${star.duration}s`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="introPanoramaLayer introHorizonClouds"
              data-layer="CAPA_04_NUBES_HORIZONTE"
              src="/assets/intro-horizon-clouds-v3.png"
              alt=""
            />
            <img
              className="introPanoramaMoon"
              src="/assets/intro-panorama-moon-cutout-v2.png"
              alt=""
            />
            <img
              className="introPanoramaLayer introEarthUnified"
              src="/assets/intro-earth-island-original-v8.png"
              alt=""
            />
            <img
              className="introPanoramaLayer introPanoramaClouds"
              data-layer="CAPA_06_NUBES_ISLA"
              src="/assets/intro-panorama-clouds-v2.png"
              alt=""
            />
          </div>
          <div className="timePassage" aria-hidden="true">
            {timeSparks.map((spark, index) => (
              <i
                key={`time-spark-${index}`}
                style={{
                  "--time-top": `${spark.top}vh`,
                  "--time-start": `${spark.start}vw`,
                  "--time-distance": `${spark.distance}vw`,
                  "--time-width": `${spark.width}px`,
                  "--time-delay": `${spark.delay}s`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="transitionCloudStream" aria-hidden="true">
            {transitionClouds.map((cloud, index) => (
              <i
                key={`transition-cloud-${index}`}
                className={`transitionCloud transitionCloud${cloud.sprite} ${
                  cloud.spring ? "transitionCloudSpring" : "transitionCloudIntro"
                }`}
                style={{
                  "--tc-top": `${cloud.top}vh`,
                  "--tc-start": `${cloud.start}vw`,
                  "--tc-distance": `${cloud.distance}vw`,
                  "--tc-size": `${cloud.size}vw`,
                  "--tc-rise": `${cloud.rise}vh`,
                  "--tc-rotate": `${cloud.rotate}deg`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="sunGlow" aria-hidden="true" />
          <div className="sunOrb" aria-hidden="true">
            <i />
          </div>

          <div className="nightStars" aria-hidden="true">
            <img src="/assets/scene-stars-far-v4.png" alt="" />
            <img src="/assets/scene-stars-near-v4.png" alt="" />
          </div>
          <div className="passingPlanets" aria-hidden="true">
            <img src="/assets/scene-planets-v4.png" alt="" />
          </div>
          <div className="moonFocus" aria-hidden="true">
            <div className="moonHalo" />
            <img src="/assets/moon-v1.png" alt="" />
          </div>

          <div className="farLandscapeRail parallaxRail" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <img
                key={`far-${index}`}
                src="/assets/scene-far-hills-v3.png"
                alt=""
              />
            ))}
          </div>
          <div className="midLandscapeRail parallaxRail" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <img
                key={`mid-${index}`}
                src="/assets/scene-mid-hills-v3.png"
                alt=""
              />
            ))}
          </div>
          <div className="treeRail parallaxRail" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => (
              <img
                key={`trees-${index}`}
                src="/assets/scene-trees-v3.png"
                alt=""
              />
            ))}
          </div>
          <div className="nearLandscapeRail parallaxRail" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => (
              <img
                key={`near-${index}`}
                src="/assets/scene-near-ridges-v3.png"
                alt=""
              />
            ))}
          </div>
          <div className="springSkyBackdrop" aria-hidden="true" />
          <div className="springClouds" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <span
                key={`spring-cloud-${index}`}
                className={`springCloud springCloud${index + 1}`}
              />
            ))}
          </div>
          <div className="springAirLife" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <span
                key={`spring-bird-${index}`}
                className={`springBird springBird${index + 1}`}
              />
            ))}
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={`spring-butterfly-${index}`}
                className={`springButterfly springButterfly${index + 1}`}
              >
                <i />
              </span>
            ))}
            <span className="springAirActor springBee springBee1" />
            <span className="springAirActor springBee springBee2" />
            <span className="springAirActor springBee springBee3" />
            <span className="springAirActor springBee springBee4" />
          </div>
          <div className="springLandscape" aria-hidden="true">
            <div className="springDepthHills">
              {["far", "rear", "mid", "front"].map((layer, index) => (
                <img
                  key={`spring-depth-${layer}`}
                  className={`springDepthLayer springDepthLayer${index + 1}`}
                  src={`/assets/spring-ridge-${layer}-v5.png`}
                  alt=""
                />
              ))}
              <span className="springRabbit springRabbitA rabbitChapterOne" />
              <span className="springRabbit springRabbitB rabbitChapterTwo" />
              <span className="springRabbit springRabbitA rabbitPairLeft" />
              <span className="springRabbit springRabbitB rabbitPairRight" />
            </div>
          </div>
          <div className="seasonBridge" aria-hidden="true">
            {seasonBridgeMotes.map((mote, index) => (
              <i
                key={`season-bridge-${index}`}
                data-kind={mote.kind}
                style={{
                  "--bridge-left": `${mote.left}vw`,
                  "--bridge-top": `${mote.top}vh`,
                  "--bridge-size": `${mote.size}px`,
                  "--bridge-delay": `${mote.delay}s`,
                  "--bridge-duration": `${mote.duration}s`,
                  "--bridge-lift": `${mote.lift}px`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="summerSeascape" aria-hidden="true">
            <img
              className="summerSeaLayer summerSeaBase"
              src="/assets/summer-sea-base-v1.png"
              alt=""
            />
            <div className="summerHeatHaze" />
            <div className="summerWaterMotion">
              <i className="summerWaterBand summerWaterBandFar" />
              <i className="summerWaterBand summerWaterBandMid" />
              <i className="summerWaterBand summerWaterBandNear" />
            </div>
            <div className="summerSunReflection">
              <i />
              <i />
              <i />
            </div>
            <div className="summerDolphinStage">
              <i className="summerDolphinSplash summerDolphinSplashTakeoff" />
              <i className="summerDolphinSplash summerDolphinSplashLanding" />
              <img
                className="summerDolphin"
                src="/assets/summer-dolphin-v1.png"
                alt=""
              />
            </div>
            <div className="summerSeaGlints">
              {Array.from({ length: 18 }, (_, index) => (
                <i
                  key={`summer-glint-${index}`}
                  style={{
                    "--glint-x": `${8 + ((index * 29) % 86)}%`,
                    "--glint-y": `${39 + ((index * 17) % 42)}%`,
                    "--glint-size": `${18 + (index % 5) * 13}px`,
                    "--glint-delay": `${-((index * 0.37) % 3.8)}s`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="summerTideFoam">
              <i />
              <i />
              <i />
            </div>
            <img
              className="summerSeaLayer summerCliffsMid"
              src="/assets/summer-cliffs-mid-v1.png"
              alt=""
            />
            <div className="summerMidBeachLife">
              <span className="summerCrab summerCrabOne summerCrabMid">
                <img src="/assets/summer-crab-orange-v1.png" alt="" />
              </span>
            </div>
            <img
              className="summerSeaLayer summerCliffsNear"
              src="/assets/summer-cliffs-near-v1.png"
              alt=""
            />
            <div className="summerBeachLife">
              <span className="summerCrab summerCrabTwo">
                <img src="/assets/summer-crab-pink-v1.png" alt="" />
              </span>
              <img
                className="summerShellCluster"
                src="/assets/summer-shells-v1.png"
                alt=""
              />
            </div>
            <img
              className="summerSeaLayer summerCoastFront"
              src="/assets/summer-coast-front-v1.png"
              alt=""
            />
            <div className="summerBreezeLayer">
              <img
                className="summerBreezePatch summerBreezePatchLeft"
                src="/assets/summer-coast-front-v1.png"
                alt=""
              />
              <img
                className="summerBreezePatch summerBreezePatchRight"
                src="/assets/summer-coast-front-v1.png"
                alt=""
              />
            </div>
            <div className="summerBirds">
              <i className="summerBird summerBird1" />
              <i className="summerBird summerBird2" />
              <i className="summerBird summerBird3" />
            </div>
          </div>
          <div className="autumnForestScene" aria-hidden="true">
            <img
              className="autumnLayer autumnRiverBase"
              src="/assets/autumn-river-base-v1.png"
              alt=""
            />
            <div className="autumnMist autumnMistFar" />
            <div className="autumnRainDepth autumnRainFar">
              {rainDrops.slice(0, 22).map((drop, index) => (
                <i
                  key={`autumn-rain-far-${index}`}
                  style={{
                    "--left": `${drop.left}%`,
                    "--delay": `${drop.delay}s`,
                    "--duration": `${(drop.duration * 1.55).toFixed(2)}s`,
                    "--length": `${Math.round(drop.length * 0.58)}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="autumnLayer autumnForestRear"
              src="/assets/autumn-forest-rear-v1.png"
              alt=""
            />
            <div className="autumnMist autumnMistMid" />
            <div className="autumnRainDepth autumnRainMid">
              {rainDrops.slice(10, 38).map((drop, index) => (
                <i
                  key={`autumn-rain-mid-${index}`}
                  style={{
                    "--left": `${(drop.left + 17) % 100}%`,
                    "--delay": `${drop.delay - 0.7}s`,
                    "--duration": `${(drop.duration * 1.12).toFixed(2)}s`,
                    "--length": `${Math.round(drop.length * 0.82)}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="autumnRiverRipples">
              {Array.from({ length: 9 }, (_, index) => (
                <i
                  key={`autumn-ripple-${index}`}
                  style={{
                    "--ripple-x": `${37 + ((index * 17) % 31)}%`,
                    "--ripple-y": `${55 + ((index * 13) % 34)}%`,
                    "--ripple-delay": `${-((index * 0.47) % 3.4)}s`,
                    "--ripple-scale": `${0.72 + (index % 4) * 0.19}`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="autumnLayer autumnForestMid"
              src="/assets/autumn-forest-mid-v1.png"
              alt=""
            />
            <div className="autumnFoxTrail">
              <img src="/assets/autumn-fox-v1.png" alt="" />
            </div>
            <img
              className="autumnLayer autumnForestFront"
              src="/assets/autumn-forest-front-v1.png"
              alt=""
            />
            <div className="autumnForestLights">
              {Array.from({ length: 14 }, (_, index) => (
                <i
                  key={`autumn-light-${index}`}
                  style={{
                    "--light-x": `${4 + ((index * 29) % 92)}%`,
                    "--light-y": `${68 + ((index * 11) % 25)}%`,
                    "--light-delay": `${-((index * 0.61) % 5.2)}s`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="autumnRainDepth autumnRainNear">
              {rainDrops.slice(4, 34).map((drop, index) => (
                <i
                  key={`autumn-rain-near-${index}`}
                  style={{
                    "--left": `${(drop.left + 41) % 100}%`,
                    "--delay": `${drop.delay - 1.3}s`,
                    "--duration": `${(drop.duration * 0.78).toFixed(2)}s`,
                    "--length": `${Math.round(drop.length * 1.18)}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="autumnWinterBridge" aria-hidden="true">
            <img
              className="autumnWinterFreezeBase"
              src="/assets/autumn-winter-freeze-base-v1.png"
              alt=""
            />
            <div className="autumnWinterFrost">
              <i />
              <i />
              <i />
            </div>
            <img
              className="autumnWinterForest autumnWinterForestBare"
              src="/assets/autumn-forest-front-bare-v1.png"
              alt=""
            />
            <img
              className="autumnWinterForest autumnWinterForestFrost"
              src="/assets/autumn-forest-front-frost-v1.png"
              alt=""
            />
            <img
              className="autumnWinterForest autumnWinterForestSnow"
              src="/assets/autumn-forest-front-snow-v1.png"
              alt=""
            />
            <div className="autumnWinterWind">
              {Array.from({ length: 9 }, (_, index) => (
                <i
                  key={`freeze-wind-${index}`}
                  style={{
                    "--freeze-wind-y": `${12 + ((index * 13) % 66)}%`,
                    "--freeze-wind-delay": `${-index * 0.43}s`,
                    "--freeze-wind-width": `${120 + (index % 4) * 70}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="autumnWinterLeafStorm">
              {leaves.slice(0, 42).map((leaf, index) => (
                <i
                  key={`freeze-leaf-${index}`}
                  style={{
                    "--storm-left": `${leaf.left}%`,
                    "--storm-size": `${leaf.size * 1.18}px`,
                    "--storm-delay": `${leaf.delay}s`,
                    "--storm-duration": `${Math.max(2.8, leaf.duration * 0.72)}s`,
                    "--storm-drift": `${180 + index % 7 * 34}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="autumnWinterSleet">
              {snowFlakes.slice(0, 36).map((flake, index) => (
                <i
                  key={`freeze-sleet-${index}`}
                  style={{
                    "--sleet-left": `${(flake.left + index * 7) % 100}%`,
                    "--sleet-delay": `${flake.delay}s`,
                    "--sleet-duration": `${Math.max(1.6, flake.duration * 0.48)}s`,
                    "--sleet-size": `${Math.max(3, flake.size * 0.68)}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="winterCabinScene" aria-hidden="true">
            <img
              className="winterLayer winterCabinBase"
              src="/assets/winter-cabin-base-v1.png"
              alt=""
            />
            <div className="winterSnowDepth winterSnowFar">
              {snowFlakes.slice(0, 18).map((flake, index) => (
                <i
                  key={`winter-snow-far-${index}`}
                  style={{
                    "--left": `${flake.left}%`,
                    "--delay": `${flake.delay}s`,
                    "--duration": `${(flake.duration * 1.75).toFixed(2)}s`,
                    "--size": `${Math.max(2, flake.size * 0.42)}px`,
                    "--drift": `${flake.drift * 0.45}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="winterLayer winterPinesRear"
              src="/assets/winter-pines-rear-v1.png"
              alt=""
            />
            <div className="winterMistBand" />
            <div className="winterSnowDepth winterSnowMid">
              {snowFlakes.slice(10, 34).map((flake, index) => (
                <i
                  key={`winter-snow-mid-${index}`}
                  style={{
                    "--left": `${(flake.left + 13) % 100}%`,
                    "--delay": `${flake.delay - 0.8}s`,
                    "--duration": `${(flake.duration * 1.18).toFixed(2)}s`,
                    "--size": `${Math.max(3, flake.size * 0.72)}px`,
                    "--drift": `${flake.drift * 0.82}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="winterLayer winterCabinMid"
              src="/assets/winter-cabin-mid-v1.png"
              alt=""
            />
            <div className="winterWindowAura" />
            <div className="winterChimneySmoke">
              {Array.from({ length: 7 }, (_, index) => (
                <i
                  key={`winter-smoke-${index}`}
                  style={{
                    "--smoke-delay": `${-index * 1.08}s`,
                    "--smoke-drift": `${(index % 2 ? 1 : -1) * (12 + index * 4)}px`,
                    "--smoke-size": `${26 + (index % 3) * 12}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <div className="winterChimneySparks">
              {Array.from({ length: 8 }, (_, index) => (
                <i
                  key={`winter-spark-${index}`}
                  style={{
                    "--spark-delay": `${-index * 0.73}s`,
                    "--spark-x": `${(index % 4) * 9 - 12}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="winterAnimal winterCardinal"
              src="/assets/winter-cardinal-v2.png"
              alt=""
            />
            <img
              className="winterAnimal winterOwl"
              src="/assets/winter-owl-v1.png"
              alt=""
            />
            <img
              className="winterAnimal winterDeer"
              src="/assets/winter-deer-v1.png"
              alt=""
            />
            <div className="winterFootprints">
              {Array.from({ length: 8 }, (_, index) => <i key={`winter-step-${index}`} />)}
            </div>
            <img
              className="winterAnimal winterSnowman"
              src="/assets/winter-snowman-v1.png"
              alt=""
            />
            <img
              className="winterLayer winterSnowFront"
              src="/assets/winter-snow-front-v2.png"
              alt=""
            />
            <div className="winterSnowDepth winterSnowNear">
              {snowFlakes.slice(4, 38).map((flake, index) => (
                <i
                  key={`winter-snow-near-${index}`}
                  style={{
                    "--left": `${(flake.left + 37) % 100}%`,
                    "--delay": `${flake.delay - 1.6}s`,
                    "--duration": `${(flake.duration * 0.78).toFixed(2)}s`,
                    "--size": `${Math.max(5, flake.size * 1.12)}px`,
                    "--drift": `${flake.drift * 1.25}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="winterMoonPassage" aria-hidden="true">
            <div className="winterMoonCloudVeil">
              {Array.from({ length: 4 }, (_, index) => (
                <i key={`winter-moon-veil-${index}`} />
              ))}
            </div>
            <div className="winterMoonStardust">
              {Array.from({ length: 38 }, (_, index) => (
                <i
                  key={`winter-moon-dust-${index}`}
                  style={{
                    "--dust-x": `${3 + ((index * 29) % 95)}%`,
                    "--dust-y": `${5 + ((index * 17) % 88)}%`,
                    "--dust-size": `${2 + (index % 5) * 1.4}px`,
                    "--dust-delay": `${-((index * 0.31) % 4.8)}s`,
                    "--dust-drift": `${(index % 2 ? 1 : -1) * (18 + (index % 7) * 7)}px`,
                  } as CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="lunarScene" aria-hidden="true">
            <img
              className="lunarLayer lunarSky"
              src="/assets/lunar-sky-v2.png"
              alt=""
            />
            <span className="lunarComet"><i /></span>
            <div className="lunarMoonStage">
              <i className="lunarMoonHalo" />
              <img src="/assets/moon-v1.png" alt="" />
            </div>
            <div className="lunarStarGlints">
              {Array.from({ length: 18 }, (_, index) => (
                <i
                  key={`lunar-glint-${index}`}
                  style={{
                    "--lunar-glint-x": `${7 + ((index * 31) % 87)}%`,
                    "--lunar-glint-y": `${8 + ((index * 19) % 49)}%`,
                    "--lunar-glint-size": `${2 + (index % 4) * 2}px`,
                    "--lunar-glint-delay": `${-((index * 0.47) % 5.6)}s`,
                  } as CSSProperties}
                />
              ))}
            </div>
            <img
              className="lunarLayer lunarFarRidge"
              src="/assets/lunar-far-ridge-v1.png"
              alt=""
            />
            <img
              className="lunarLayer lunarMidCraters"
              src="/assets/lunar-mid-craters-v1.png"
              alt=""
            />
            <div className="lunarBoxStage">
              <i className="lunarBoxAura" />
              <img src="/assets/magic-box-v2.png" alt="" />
              <span className="lunarBoxSpark lunarBoxSpark1" />
              <span className="lunarBoxSpark lunarBoxSpark2" />
              <span className="lunarBoxSpark lunarBoxSpark3" />
              <span className="lunarBoxSpark lunarBoxSpark4" />
            </div>
            <img
              className="lunarLayer lunarForeground"
              src="/assets/lunar-foreground-v1.png"
              alt=""
            />
          </div>
          <div className="movingCloudLayer" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={`moving-cloud-${index}`}
                className={`movingCloud movingCloud${index + 1}`}
              >
                <i>
                  <img src="/assets/intro-clouds-v1.png" alt="" />
                </i>
              </span>
            ))}
          </div>
          <div className="introWind" aria-hidden="true">
            {windTrails.map((trail, index) => (
              <i
                key={`wind-${index}`}
                style={{
                  "--top": `${trail.top}%`,
                  "--delay": `${trail.delay}s`,
                  "--duration": `${trail.duration}s`,
                  "--length": `${trail.length}px`,
                  "--wind-opacity": trail.opacity,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="blossomRail mountainDetailRail" aria-hidden="true">
            {ridgeBlossoms.map((blossom, index) => (
              <i
                key={`blossom-${index}`}
                style={{
                  "--left": `${blossom.left}vw`,
                  "--bottom": `${blossom.bottom}%`,
                  "--size": `${blossom.size}px`,
                  "--delay": `${blossom.delay}s`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="ridgeLeafRail mountainDetailRail" aria-hidden="true">
            {ridgeLeaves.map((leaf, index) => (
              <i
                key={`ridge-leaf-${index}`}
                style={{
                  "--left": `${leaf.left}vw`,
                  "--bottom": `${leaf.bottom}%`,
                  "--size": `${leaf.size}px`,
                  "--rotate": `${leaf.rotate}deg`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="winterCapRail parallaxRail" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => (
              <img
                key={`winter-cap-${index}`}
                src="/assets/scene-near-ridges-v3.png"
                alt=""
              />
            ))}
          </div>
          <div className="cloudActors" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <span
                key={`cloud-actor-${index}`}
                className={`cloudActor cloudActor${index + 1}`}
              >
                <i>
                  <img src="/assets/weather-clouds-v1.png" alt="" />
                </i>
              </span>
            ))}
          </div>

          <header className="topbar shell">
            <a className="brand" href="#inicio" aria-label="Dulce Universo, inicio">
              <span className="brandMark">✦</span>
              <span>Dulce<br />Universo</span>
            </a>
            <p>Un viaje entre estaciones</p>
            <span className="weatherStatus" aria-live="polite">
              {chapters.map((chapter, index) => (
                <i key={chapter} data-index={index}>{chapter}</i>
              ))}
            </span>
          </header>

          <div className="storyRail">
            <article className="panel panelHero" id="inicio">
              <div className="panelCopy heroCopy">
                <p className="kicker">Dulce Universo presenta</p>
                <h1>MAGIC<br />BOX</h1>
                <p className="lead">Un viaje entre estaciones.</p>
                <p className="introNarrative">
                  Toda historia comienza con un poco de luz.
                </p>
                <div className="heroInstruction">
                  <span>Desliza para comenzar</span>
                  <i>→</i>
                </div>
              </div>
              <div className="heroProduct">
                <div className="productHalo" />
                <div className="boxLightCore" aria-hidden="true" />
                <div className="boxSparkles" aria-hidden="true">
                  {Array.from({ length: 22 }, (_, index) => (
                    <i
                      key={`box-spark-${index}`}
                      style={{
                        "--x": `${10 + ((index * 37) % 78)}%`,
                        "--delay": `${-((index * 0.31) % 3.8)}s`,
                        "--duration": `${2.6 + (index % 6) * 0.38}s`,
                        "--size": `${3 + (index % 5) * 1.5}px`,
                        "--drift": `${-34 + (index % 8) * 9}px`,
                      } as CSSProperties}
                    />
                  ))}
                </div>
                <img
                  src="/assets/intro-panorama-box-cutout-v2.png"
                  alt="Caja rosa Magic Box con lazo"
                  fetchPriority="high"
                />
              </div>
            </article>

            <article className="panel panelSpring">
              <div className="panelCopy compactCopy">
                <p className="kicker">01 · Primavera</p>
                <h2>Todo vuelve<br /><em>a florecer.</em></h2>
                <p className="bodyCopy">
                  Pequeños rituales para bajar el ruido, recuperar la curiosidad
                  y darle espacio a lo inesperado.
                </p>
                <p className="springNote">Respira. La historia acaba de despertar.</p>
              </div>
              <div className="featureCards">
                <div className="featureCard cardHigh springFeatureCuriosity">
                  <span>01</span>
                  <b>Curiosidad</b>
                  <p>Una sorpresa distinta en cada recorrido.</p>
                </div>
                <div className="featureCard springFeatureCalm">
                  <span>02</span>
                  <b>Calma</b>
                  <p>Texturas y colores diseñados para respirar.</p>
                </div>
                <div className="featureCard cardLow springFeaturePlay">
                  <span>03</span>
                  <b>Juego</b>
                  <p>Sin reglas. Sólo abre, combina y descubre.</p>
                </div>
              </div>
            </article>

            <article className="panel panelSummer">
              <div className="panelCopy collectionHeading">
                <p className="kicker">02 · Verano</p>
                <h2>Elige tu<br /><em>universo.</em></h2>
                <p className="bodyCopy">Tres atmósferas. La misma dosis de magia.</p>
              </div>
              <div className="productCards">
                <div className="productCard roseCard">
                  <span>01</span>
                  <img src="/assets/summer-card-aurora-v1.png" alt="" />
                  <div><b>Aurora</b><small>Suave · Floral</small></div>
                </div>
                <div className="productCard coralCard">
                  <span>02</span>
                  <img src="/assets/summer-card-solar-v1.png" alt="" />
                  <div><b>Solar</b><small>Cálida · Brillante</small></div>
                </div>
                <div className="productCard plumCard">
                  <span>03</span>
                  <img src="/assets/summer-card-midnight-v1.png" alt="" />
                  <div><b>Medianoche</b><small>Profunda · Cósmica</small></div>
                </div>
              </div>
            </article>

            <article className="panel panelAutumn">
              <div className="weatherWord" aria-hidden="true">LLUVIA</div>
              <div className="quoteBlock">
                <p className="kicker">03 · Otoño</p>
                <blockquote>
                  “Algunas cosas bonitas sólo aparecen cuando dejamos de
                  perseguirlas.”
                </blockquote>
                <span>— Manifiesto Dulce Universo</span>
              </div>
              <div className="storyCard">
                <span>Una pausa también es avanzar.</span>
                <p>
                  Por eso cada caja propone un momento sin pantalla, sin prisa y
                  sin una respuesta correcta.
                </p>
              </div>
            </article>

            <article className="panel panelWinter">
              <div className="panelCopy winterCopy">
                <p className="kicker">04 · Invierno</p>
                <h2>Baja el ritmo.<br /><em>Sube la magia.</em></h2>
              </div>
              <div className="ritualCard">
                <span className="ritualNumber">03</span>
                <div>
                  <b>Un refugio para volver</b>
                  <p>Entra. Respira. Quédate un momento.</p>
                </div>
              </div>
              <div className="testimonial">
                <p>“Afuera nieva. Adentro empieza otra historia.”</p>
                <span>Dulce Universo · Ritual de invierno</span>
              </div>
            </article>

            <article className="panel panelNight">
              <div className="nightCopy">
                <p className="kicker">05 · Destino final</p>
                <h2>Nos vemos<br />en la luna.</h2>
                <p>
                  La siguiente historia empieza dentro de tu propia Magic Box.
                </p>
                <a href="#inicio">
                  Volver al amanecer <span>↖</span>
                </a>
              </div>
            </article>
          </div>

          <div className="rainLayer weatherLayer" aria-hidden="true">
            {rainDrops.map((drop, index) => (
              <i
                key={`rain-${index}`}
                style={{
                  "--left": `${drop.left}%`,
                  "--delay": `${drop.delay}s`,
                  "--duration": `${drop.duration}s`,
                  "--length": `${drop.length}px`,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="leafLayer weatherLayer" aria-hidden="true">
            {leaves.map((leaf, index) => (
              <i
                key={`leaf-${index}`}
                data-depth={leaf.depth}
                style={{
                  "--left": `${leaf.left}%`,
                  "--delay": `${leaf.delay}s`,
                  "--duration": `${leaf.duration}s`,
                  "--size": `${leaf.size}px`,
                  "--drift": `${leaf.drift}vw`,
                  "--leaf-opacity": leaf.opacity,
                } as CSSProperties}
              />
            ))}
          </div>
          <div className="snowLayer weatherLayer" aria-hidden="true">
            {snowFlakes.map((flake, index) => (
              <i
                key={`snow-${index}`}
                style={{
                  "--left": `${flake.left}%`,
                  "--delay": `${flake.delay}s`,
                  "--duration": `${flake.duration}s`,
                  "--size": `${flake.size}px`,
                  "--drift": `${flake.drift}px`,
                } as CSSProperties}
              />
            ))}
          </div>

          <div className="foregroundCloudRail" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <img
                key={`cloud-${index}`}
                src="/assets/scene-clouds-v3.png"
                alt=""
              />
            ))}
          </div>

          <nav className="journeyProgress" aria-label="Progreso del viaje">
            <div className="progressLine"><i /></div>
            {chapters.map((chapter, index) => (
              <button
                type="button"
                key={chapter}
                data-index={index}
                data-chapter-target={index}
                aria-label={`Ir a ${chapter}`}
              >
                <b>{String(index + 1).padStart(2, "0")}</b>
                <small>{chapter}</small>
              </button>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}

import type { CSSProperties } from 'react';
import { DecorativeStar } from '../shared/DecorativeStar';
import { SkyLantern } from './SkyLantern';
import styles from './CelestialSky.module.css';

export type SkyMood = 'opening' | 'editorial' | 'calm' | 'surprise';

interface StarSpec {
  id: string;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  gold?: boolean;
}

const STARS: StarSpec[] = [
  { id: 's1', top: '6%', left: '8%', size: 2, delay: '0.2s', duration: '4.1s' },
  { id: 's2', top: '8%', left: '16%', size: 2.5, delay: '1.1s', duration: '4.8s', gold: true },
  { id: 's3', top: '12%', left: '25%', size: 1.8, delay: '2.4s', duration: '3.9s' },
  { id: 's4', top: '5%', left: '36%', size: 2, delay: '0.7s', duration: '5.2s' },
  { id: 's5', top: '9%', left: '47%', size: 2.2, delay: '1.8s', duration: '4.5s' },
  { id: 's6', top: '6%', left: '58%', size: 1.8, delay: '3.1s', duration: '4.0s' },
  { id: 's7', top: '11%', left: '68%', size: 2.5, delay: '0.4s', duration: '4.9s', gold: true },
  { id: 's8', top: '7%', left: '79%', size: 2, delay: '1.5s', duration: '3.7s' },
  { id: 's9', top: '10%', left: '91%', size: 2.5, delay: '2.7s', duration: '4.6s', gold: true },
  { id: 's10', top: '17%', left: '5%', size: 2, delay: '0.9s', duration: '4.4s' },
  { id: 's11', top: '20%', left: '14%', size: 1.8, delay: '2.0s', duration: '5.1s' },
  { id: 's12', top: '16%', left: '31%', size: 2, delay: '0.5s', duration: '4.3s' },
  { id: 's13', top: '22%', left: '42%', size: 1.6, delay: '2.9s', duration: '3.8s' },
  { id: 's14', top: '19%', left: '62%', size: 2, delay: '1.3s', duration: '4.7s' },
  { id: 's15', top: '17%', left: '75%', size: 2.2, delay: '2.2s', duration: '4.2s' },
  { id: 's16', top: '21%', left: '87%', size: 1.8, delay: '0.6s', duration: '5.0s' },
  { id: 's17', top: '28%', left: '9%', size: 2.5, delay: '1.7s', duration: '4.5s', gold: true },
  { id: 's18', top: '31%', left: '22%', size: 2, delay: '3.3s', duration: '4.1s' },
  { id: 's19', top: '29%', left: '79%', size: 2, delay: '0.8s', duration: '4.9s' },
  { id: 's20', top: '34%', left: '93%', size: 2.5, delay: '2.5s', duration: '4.3s', gold: true },
  { id: 's21', top: '40%', left: '6%', size: 1.8, delay: '1.4s', duration: '4.6s' },
  { id: 's22', top: '42%', left: '18%', size: 2, delay: '3.0s', duration: '5.3s' },
  { id: 's23', top: '39%', left: '84%', size: 2, delay: '1.0s', duration: '4.0s' },
  { id: 's24', top: '46%', left: '95%', size: 1.8, delay: '2.1s', duration: '4.8s' },
  { id: 's25', top: '53%', left: '12%', size: 2.2, delay: '0.3s', duration: '4.4s' },
  { id: 's26', top: '56%', left: '89%', size: 2.2, delay: '1.9s', duration: '4.7s', gold: true },
  { id: 's27', top: '25%', left: '53%', size: 1.6, delay: '2.6s', duration: '5.4s' },
  { id: 's28', top: '13%', left: '84%', size: 1.8, delay: '1.2s', duration: '3.9s' },
  { id: 's29', top: '48%', left: '3%', size: 2, delay: '0.9s', duration: '4.5s' },
  { id: 's30', top: '61%', left: '76%', size: 1.8, delay: '2.8s', duration: '4.2s' },
];

interface GlyphSpec {
  id: string;
  top: string;
  left: string;
  size: number;
  delay: string;
}

const GLYPHS: GlyphSpec[] = [
  { id: 'g1', top: '13%', left: '9%', size: 14, delay: '0s' },
  { id: 'g2', top: '18%', left: '88%', size: 13, delay: '1.4s' },
  { id: 'g3', top: '59%', left: '15%', size: 11, delay: '0.8s' },
  { id: 'g4', top: '55%', left: '84%', size: 12, delay: '2.1s' },
];

interface LanternSpec {
  id: string;
  layer: 'distant' | 'mid' | 'near';
  left: string;
  top: string;
  width: number;
  driftX: string;
  riseDur: string;
  riseDelay: string;
  swayDur: string;
  mobileVisible?: boolean;
}

/*
 * Lanterns sit along the outer left (2%-25%) and right (74%-94%) scenic lanes
 * so the centered title, countdown cards, parchment letters, and photos
 * remain completely unobstructed across viewports.
 */
const LANTERNS: LanternSpec[] = [
  // Layer 1/2 — Distant tiny lanterns
  { id: 'ld1', layer: 'distant', left: '8%', top: '12%', width: 16, driftX: '10px', riseDur: '58s', riseDelay: '-12s', swayDur: '9s', mobileVisible: true },
  { id: 'ld2', layer: 'distant', left: '14%', top: '27%', width: 19, driftX: '-8px', riseDur: '54s', riseDelay: '-30s', swayDur: '10s' },
  { id: 'ld3', layer: 'distant', left: '20%', top: '34%', width: 15, driftX: '7px', riseDur: '62s', riseDelay: '-22s', swayDur: '8.5s' },
  { id: 'ld4', layer: 'distant', left: '87%', top: '14%', width: 17, driftX: '-9px', riseDur: '56s', riseDelay: '-16s', swayDur: '9.5s', mobileVisible: true },
  { id: 'ld5', layer: 'distant', left: '82%', top: '24%', width: 16, driftX: '8px', riseDur: '60s', riseDelay: '-36s', swayDur: '10.5s' },
  { id: 'ld6', layer: 'distant', left: '74%', top: '57%', width: 15, driftX: '-7px', riseDur: '52s', riseDelay: '-8s', swayDur: '8s' },

  // Layer 2 — Midground lanterns
  { id: 'lm1', layer: 'mid', left: '14%', top: '40%', width: 32, driftX: '12px', riseDur: '44s', riseDelay: '-14s', swayDur: '7.5s' },
  { id: 'lm2', layer: 'mid', left: '20%', top: '53%', width: 24, driftX: '-10px', riseDur: '48s', riseDelay: '-28s', swayDur: '8.2s' },
  { id: 'lm3', layer: 'mid', left: '4%', top: '56%', width: 38, driftX: '14px', riseDur: '39s', riseDelay: '-6s', swayDur: '7s', mobileVisible: true },
  { id: 'lm4', layer: 'mid', left: '15%', top: '65%', width: 28, driftX: '-11px', riseDur: '46s', riseDelay: '-21s', swayDur: '8s' },
  { id: 'lm5', layer: 'mid', left: '88%', top: '48%', width: 28, driftX: '-12px', riseDur: '45s', riseDelay: '-11s', swayDur: '7.8s', mobileVisible: true },
  { id: 'lm6', layer: 'mid', left: '89%', top: '26%', width: 34, driftX: '10px', riseDur: '41s', riseDelay: '-24s', swayDur: '7.2s' },
  { id: 'lm7', layer: 'mid', left: '78%', top: '60%', width: 36, driftX: '-14px', riseDur: '42s', riseDelay: '-19s', swayDur: '7.6s' },

  // Layer 3 — Closer foreground lanterns near outer edges
  { id: 'ln1', layer: 'near', left: '0.5%', top: '22%', width: 72, driftX: '16px', riseDur: '34s', riseDelay: '-9s', swayDur: '6.8s' },
  { id: 'ln2', layer: 'near', left: '84%', top: '44%', width: 52, driftX: '-14px', riseDur: '36s', riseDelay: '-18s', swayDur: '7.2s' },
  { id: 'ln3', layer: 'near', left: '93%', top: '34%', width: 68, driftX: '-18px', riseDur: '32s', riseDelay: '-5s', swayDur: '6.4s' },
];

interface CelestialSkyProps {
  intensified?: boolean;
  mood?: SkyMood;
}

export function CelestialSky({
  intensified = false,
  mood = 'opening',
}: CelestialSkyProps) {
  return (
    <div
      className={[
        styles.sky,
        styles[`mood-${mood}`],
        intensified ? styles.intensified : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {/* ================================================================
          LAYER 1 — BACKGROUND (Deep emerald sky, twinkling stars, far peaks)
         ================================================================ */}
      <div className={styles.backgroundLayer}>
        <div className={styles.skyGradient} />
        <div className={styles.horizonGlow} />

        <div className={styles.starLayer}>
          {STARS.map((star) => (
            <span
              key={star.id}
              className={[styles.star, star.gold ? styles.starGold : '']
                .filter(Boolean)
                .join(' ')}
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}

          {GLYPHS.map((glyph) => (
            <span
              key={glyph.id}
              className={styles.starGlyph}
              style={{
                top: glyph.top,
                left: glyph.left,
                animationDelay: glyph.delay,
              }}
            >
              <DecorativeStar size={glyph.size} />
            </span>
          ))}
        </div>

        {/* Distant layered mountain silhouettes */}
        <svg
          className={styles.farMountains}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="farPeakGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A4D30" stopOpacity="0.88" />
              <stop offset="65%" stopColor="#0C2E1B" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#071D11" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0 320 L0 198 L95 160 L195 122 L285 164 L390 148 L485 190 L610 176 L725 186 L830 162 L940 178 L1060 132 L1170 156 L1275 118 L1375 148 L1440 132 L1440 320 Z"
            fill="url(#farPeakGrad)"
          />
          <path
            d="M0 198 L95 160 L195 122 L285 164 L390 148 L485 190 M1060 132 L1170 156 L1275 118 L1375 148"
            stroke="#9ED6A3"
            strokeOpacity="0.16"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </div>

      {/* ================================================================
          LAYER 2 — MIDDLE (Atmospheric mist, mid ridges, distant/mid lanterns)
         ================================================================ */}
      <div className={styles.middleLayer}>
        <div className={styles.mistBand} />

        {/* Midground forest mountain ridges */}
        <svg
          className={styles.midMountains}
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="midPeakGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#123922" stopOpacity="0.96" />
              <stop offset="75%" stopColor="#082012" stopOpacity="0.99" />
              <stop offset="100%" stopColor="#05170D" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0 260 L0 152 L115 116 L245 144 L365 174 L495 188 L640 196 L795 192 L935 176 L1085 140 L1215 164 L1340 118 L1440 142 L1440 260 Z"
            fill="url(#midPeakGrad)"
          />
          <path
            d="M0 152 L115 116 L245 144 L365 174 M1085 140 L1215 164 L1340 118 L1440 142"
            stroke="#A6C58B"
            strokeOpacity="0.15"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        {LANTERNS.filter((l) => l.layer !== 'near').map((lantern) => {
          const cssVars = {
            left: lantern.left,
            top: lantern.top,
            '--drift-x': lantern.driftX,
            '--rise-dur': lantern.riseDur,
            '--rise-delay': lantern.riseDelay,
            '--sway-dur': lantern.swayDur,
          } as CSSProperties;

          return (
            <div
              key={lantern.id}
              className={[
                styles.lanternWrap,
                lantern.layer === 'distant'
                  ? styles.lanternDistant
                  : styles.lanternMid,
                lantern.mobileVisible ? '' : styles.desktopOnly,
              ]
                .filter(Boolean)
                .join(' ')}
              style={cssVars}
            >
              <div className={styles.lanternSway}>
                <SkyLantern width={lantern.width} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ================================================================
          LAYER 3 — FOREGROUND (Calm reflective lake, pine edges, near lanterns)
         ================================================================ */}
      <div className={styles.foregroundLayer}>
        {/* Quiet dark emerald lake with subtle lantern reflections */}
        <div className={styles.lakeSurface}>
          <div className={styles.reflectionLeft} />
          <div className={styles.reflectionRight} />
          <div className={styles.waterRipples} />
        </div>

        {/* Left & right pine silhouettes framing the lake */}
        <svg
          className={styles.foregroundPines}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Far left shore & pine trees */}
          <path
            d="M0 220 L0 112 L18 112 L28 70 L38 112 L46 112 L58 58 L70 112 L84 112 L94 78 L104 112 L124 134 L152 126 L166 96 L180 128 L235 162 L270 168 L0 175 Z"
            fill="#04150C"
          />
          <path
            d="M0 220 L0 165 L265 168 L175 182 L0 186 Z"
            fill="#031109"
          />

          {/* Far right shore & pine trees */}
          <path
            d="M1440 220 L1440 108 L1422 108 L1410 56 L1398 108 L1384 108 L1372 72 L1360 108 L1340 122 L1328 84 L1316 122 L1275 144 L1264 112 L1252 146 L1185 168 L1440 176 Z"
            fill="#04150C"
          />
          <path
            d="M1440 220 L1440 166 L1178 168 L1272 182 L1440 186 Z"
            fill="#031109"
          />
        </svg>

        {LANTERNS.filter((l) => l.layer === 'near').map((lantern) => {
          const cssVars = {
            left: lantern.left,
            top: lantern.top,
            '--drift-x': lantern.driftX,
            '--rise-dur': lantern.riseDur,
            '--rise-delay': lantern.riseDelay,
            '--sway-dur': lantern.swayDur,
          } as CSSProperties;

          return (
            <div
              key={lantern.id}
              className={[
                styles.lanternWrap,
                styles.lanternNear,
                styles.desktopOnly,
              ].join(' ')}
              style={cssVars}
            >
              <div className={styles.lanternSway}>
                <SkyLantern width={lantern.width} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle reading contrast scrim + atmospheric grain + soft edge vignette */}
      <div className={styles.readingVeil} />
      <div className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  );
}

import type { ResolvedSeason } from '../utils/portfolio';

interface HeroSeasonalStageProps {
  season: ResolvedSeason;
  treeLightsBright: boolean;
  onToggleChristmasTree: () => void;
}

const CARD_SNOW_SPECS = [
  { left: '8%', delay: '0s', duration: '6.5s', size: 6 },
  { left: '20%', delay: '-2.1s', duration: '7.8s', size: 5 },
  { left: '34%', delay: '-4.2s', duration: '6.2s', size: 7 },
  { left: '52%', delay: '-1.4s', duration: '7.2s', size: 5 },
  { left: '70%', delay: '-3.6s', duration: '6.9s', size: 6 },
  { left: '84%', delay: '-0.8s', duration: '7.5s', size: 5 },
  { left: '93%', delay: '-5.1s', duration: '6.4s', size: 6 },
];

const FAIRY_BULBS = [
  { cx: 36, cy: 18, color: '#EF4444', delay: '0s' },
  { cx: 88, cy: 25, color: '#FACC15', delay: '0.35s' },
  { cx: 146, cy: 20, color: '#38BDF8', delay: '0.7s' },
  { cx: 205, cy: 26, color: '#FFFFFF', delay: '0.2s' },
  { cx: 264, cy: 19, color: '#EF4444', delay: '0.55s' },
  { cx: 324, cy: 25, color: '#FACC15', delay: '0.9s' },
  { cx: 382, cy: 17, color: '#38BDF8', delay: '0.4s' },
];

export function HeroSeasonalStage({
  season,
  treeLightsBright,
  onToggleChristmasTree,
}: HeroSeasonalStageProps) {
  if (season === 'off') {
    return null;
  }

  return (
    <>
      {/* Background Stage Behind Cutout Portrait */}
      <div
        aria-hidden="true"
        data-testid="hero-seasonal-stage"
        data-season={season}
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        {season === 'christmas' && (
          <>
            {/* Soft winter frost glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-200/35 via-transparent to-white/25" />

            {/* Draped string of warm fairy lights across top */}
            <svg
              viewBox="0 0 420 46"
              fill="none"
              className="absolute top-0 inset-x-0 w-full h-11"
              preserveAspectRatio="none"
            >
              <path
                d="M-6 8 Q55 32 115 16 T235 18 T355 15 T426 10"
                stroke="var(--vibe-border)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {FAIRY_BULBS.map((bulb) => (
                <g
                  key={bulb.cx}
                  className={treeLightsBright ? 'season-bulb-bright' : 'season-bulb'}
                  style={{ animationDelay: bulb.delay }}
                >
                  <circle
                    cx={bulb.cx}
                    cy={bulb.cy}
                    r={treeLightsBright ? 8 : 5}
                    fill={bulb.color}
                    opacity={treeLightsBright ? 0.42 : 0.18}
                  />
                  <circle
                    cx={bulb.cx}
                    cy={bulb.cy}
                    r="4"
                    fill={bulb.color}
                    stroke="var(--vibe-border)"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </svg>

            {/* Left sky snowflakes accent */}
            <svg
              viewBox="0 0 110 140"
              fill="none"
              className="absolute left-3 top-14 w-20 h-auto opacity-85"
            >
              {[
                { cx: 24, cy: 26, r: 9 },
                { cx: 66, cy: 52, r: 7 },
                { cx: 32, cy: 92, r: 6 },
              ].map((flake) => (
                <g
                  key={`${flake.cx}-${flake.cy}`}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1={flake.cx - flake.r} y1={flake.cy} x2={flake.cx + flake.r} y2={flake.cy} />
                  <line x1={flake.cx} y1={flake.cy - flake.r} x2={flake.cx} y2={flake.cy + flake.r} />
                  <line
                    x1={flake.cx - flake.r * 0.7}
                    y1={flake.cy - flake.r * 0.7}
                    x2={flake.cx + flake.r * 0.7}
                    y2={flake.cy + flake.r * 0.7}
                  />
                  <line
                    x1={flake.cx + flake.r * 0.7}
                    y1={flake.cy - flake.r * 0.7}
                    x2={flake.cx - flake.r * 0.7}
                    y2={flake.cy + flake.r * 0.7}
                  />
                </g>
              ))}
            </svg>

            {/* Full Indie Christmas Tree nestled openly beside Sovatra's right shoulder */}
            <svg
              viewBox="0 0 160 220"
              fill="none"
              className="absolute right-2.5 top-[48px] w-[34%] max-w-[155px] h-auto"
            >
              {/* Star glow when lit */}
              {treeLightsBright && (
                <circle cx="80" cy="24" r="22" fill="#FEF08A" opacity="0.48" />
              )}
              {/* Bottom tier */}
              <path
                d="M80 96 L142 184 H18 Z"
                fill="#15803D"
                stroke="var(--vibe-border)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Middle tier */}
              <path
                d="M80 62 L130 134 H30 Z"
                fill="#16A34A"
                stroke="var(--vibe-border)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Top tier */}
              <path
                d="M80 32 L116 90 H44 Z"
                fill="#22C55E"
                stroke="var(--vibe-border)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Snow frosting cap */}
              <path
                d="M68 51 Q80 60 92 51 L80 32 Z"
                fill="#FFFFFF"
                opacity="0.92"
              />
              {/* Tree pot / trunk */}
              <rect
                x="67"
                y="184"
                width="26"
                height="24"
                rx="5"
                fill="#B91C1C"
                stroke="var(--vibe-border)"
                strokeWidth="3"
              />
              {/* Star topper */}
              <path
                d="M80 8 L85 19 L97 20.5 L88 28.5 L90.5 40 L80 34.5 L69.5 40 L72 28.5 L63 20.5 L75 19 Z"
                fill="#FACC15"
                stroke="var(--vibe-border)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Festive Ornaments */}
              <circle cx="71" cy="76" r="4.8" fill="#EF4444" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="94" cy="80" r="4.5" fill="#FACC15" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="58" cy="120" r="5" fill="#38BDF8" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="102" cy="122" r="5" fill="#EF4444" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="80" cy="108" r="4.5" fill="#FFFFFF" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="48" cy="166" r="5.5" fill="#FACC15" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="114" cy="164" r="5.5" fill="#38BDF8" stroke="var(--vibe-border)" strokeWidth="2" />
              <circle cx="82" cy="158" r="5.5" fill="#EF4444" stroke="var(--vibe-border)" strokeWidth="2" />
            </svg>
          </>
        )}

        {season === 'spring' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-200/25 via-transparent to-pink-100/35" />
            <svg
              viewBox="0 0 180 150"
              fill="none"
              className="absolute top-0 right-0 w-44 h-auto"
            >
              <path
                d="M180 14 C135 28 102 44 58 76 M126 35 C108 18 92 14 78 12"
                stroke="#451A03"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {[
                { cx: 60, cy: 76, r: 9 },
                { cx: 92, cy: 48, r: 10 },
                { cx: 136, cy: 32, r: 11 },
                { cx: 82, cy: 15, r: 8 },
                { cx: 122, cy: 72, r: 7 },
              ].map((flower) => (
                <g key={`${flower.cx}-${flower.cy}`}>
                  <circle
                    cx={flower.cx}
                    cy={flower.cy}
                    r={flower.r}
                    fill="#FBCFE8"
                    stroke="var(--vibe-border)"
                    strokeWidth="2"
                  />
                  <circle cx={flower.cx} cy={flower.cy} r={flower.r * 0.34} fill="#F43F5E" />
                </g>
              ))}
            </svg>
          </>
        )}

        {season === 'khmer_new_year' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-amber-300/30 via-transparent to-orange-200/20" />
            <svg
              viewBox="0 0 420 50"
              fill="none"
              className="absolute top-0 inset-x-0 w-full h-12"
              preserveAspectRatio="none"
            >
              {[24, 90, 156, 222, 288, 354].map((x, idx) => (
                <path
                  key={x}
                  d={`M${x} 0 L${x + 28} 32 L${x + 56} 0 Z`}
                  fill={idx % 2 === 0 ? '#FACC15' : '#DC2626'}
                  stroke="var(--vibe-border)"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </>
        )}

        {season === 'monsoon' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 via-transparent to-teal-900/15" />
            <svg
              viewBox="0 0 420 260"
              fill="none"
              className="absolute inset-0 h-full w-full opacity-45"
              preserveAspectRatio="none"
            >
              {[
                [48, 34],
                [112, 72],
                [176, 28],
                [264, 54],
                [336, 40],
                [384, 88],
                [76, 140],
                [318, 160],
              ].map(([x, y]) => (
                <line
                  key={`${x}-${y}`}
                  x1={x}
                  y1={y}
                  x2={x - 10}
                  y2={y + 24}
                  stroke="var(--vibe-accent-ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </>
        )}

        {season === 'water_festival' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/35 via-transparent to-amber-500/20" />
            {/* Moonlit glow */}
            <svg viewBox="0 0 120 120" fill="none" className="absolute top-5 right-5 w-20 h-20">
              <circle cx="60" cy="60" r="38" fill="#FDE68A" opacity="0.22" />
              <circle
                cx="60"
                cy="60"
                r="24"
                fill="#FEF3C7"
                stroke="var(--vibe-border)"
                strokeWidth="2.5"
              />
            </svg>
            {/* Floating Paper Lantern */}
            <svg
              viewBox="0 0 100 120"
              fill="none"
              className="absolute left-3 top-14 w-16 h-20 opacity-95"
            >
              <rect
                x="30"
                y="24"
                width="36"
                height="46"
                rx="12"
                fill="#F59E0B"
                stroke="var(--vibe-border)"
                strokeWidth="2.5"
              />
              <line x1="48" y1="8" x2="48" y2="24" stroke="var(--vibe-border)" strokeWidth="2.2" />
              <circle cx="48" cy="48" r="7" fill="#FEF3C7" />
            </svg>
          </>
        )}
      </div>

      {/* Foreground Snow Flurries & Frosted Rim in Christmas Mode */}
      {season === 'christmas' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
          >
            {CARD_SNOW_SPECS.map((flake) => (
              <span
                key={flake.left}
                className="season-card-snow absolute -top-3 rounded-full bg-white/90 shadow-sm"
                style={{
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  animationDelay: flake.delay,
                  animationDuration: flake.duration,
                }}
              />
            ))}
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 420 26"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-5 z-15"
          >
            <path
              d="M0 14 Q95 2 200 14 T420 10 V26 H0 Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
            />
          </svg>
        </>
      )}

      {/* Interactive Christmas Tree Click Zone (Open Right Shoulder Area) */}
      {season === 'christmas' && (
        <button
          type="button"
          onClick={onToggleChristmasTree}
          data-testid="christmas-tree-button"
          aria-label="Toggle Christmas tree lights and snow flurry"
          aria-pressed={treeLightsBright}
          title="Click tree to twinkle lights & snow flurry"
          className="absolute right-2.5 top-[48px] z-20 w-[34%] max-w-[155px] h-[48%] rounded-2xl bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
        />
      )}
    </>
  );
}

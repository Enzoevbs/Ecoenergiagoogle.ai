import React from 'react';

// 1. Thermometer Earth SVG (Used in Header / Home / Welcome)
export const ThermometerEarthSVG: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Earth Globe */}
    <circle cx="58" cy="52" r="32" fill="#71C7EC" stroke="#000000" strokeWidth="3" />
    {/* Continents */}
    <path d="M42 38C40 45 46 52 52 50C58 48 60 40 52 35C46 32 43 33 42 38Z" fill="#88D43B" stroke="#000000" strokeWidth="2" />
    <path d="M60 55C66 53 74 58 76 65C78 72 70 78 62 76C56 74 58 66 60 55Z" fill="#88D43B" stroke="#000000" strokeWidth="2" />
    <path d="M45 68C48 72 52 78 48 82C44 84 40 76 45 68Z" fill="#88D43B" stroke="#000000" strokeWidth="2" />
    
    {/* Thermometer */}
    <g transform="translate(14, 18)">
      {/* Outer Glass */}
      <rect x="12" y="8" width="12" height="48" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="3" />
      <circle cx="18" cy="56" r="12" fill="#FFFFFF" stroke="#000000" strokeWidth="3" />
      {/* Red Fluid */}
      <circle cx="18" cy="56" r="8" fill="#FF3B30" />
      <rect x="15" y="22" width="6" height="34" fill="#FF3B30" />
      {/* Level Ticks */}
      <line x1="24" y1="18" x2="28" y2="18" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="26" x2="28" y2="26" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="34" x2="28" y2="34" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="42" x2="28" y2="42" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

// 2. Reader Earth Mascot (Image 5: Login screen bottom left)
export const ReaderEarthSVG: React.FC<{ className?: string }> = ({ className = "w-44 h-40" }) => (
  <svg viewBox="0 0 220 190" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Headphone Cord */}
    <path d="M 32 90 C 15 110, 10 135, 25 155" fill="none" stroke="#FF3B30" strokeWidth="3" strokeLinecap="round" />

    {/* Body - Earth Globe */}
    <circle cx="75" cy="110" r="58" fill="#36B3FF" stroke="#000000" strokeWidth="4" />

    {/* Continents (Green landmasses) */}
    <path d="M 28 85 C 20 65, 55 58, 85 65 C 98 68, 80 88, 52 92 Z" fill="#6AD624" stroke="#000000" strokeWidth="3" />
    <path d="M 85 82 C 96 78, 108 84, 102 96 C 90 102, 80 95, 85 82 Z" fill="#6AD624" stroke="#000000" strokeWidth="2.5" />
    <path d="M 35 125 C 25 130, 20 145, 32 152 C 45 155, 48 140, 35 125 Z" fill="#6AD624" stroke="#000000" strokeWidth="2.5" />

    {/* Headphones */}
    {/* Headband over top */}
    <path d="M 28 82 C 28 32, 108 35, 114 78" fill="none" stroke="#FFD600" strokeWidth="10" strokeLinecap="round" />
    <path d="M 28 82 C 28 32, 108 35, 114 78" fill="none" stroke="#000000" strokeWidth="12" strokeDasharray="3 10" strokeLinecap="round" />
    <path d="M 28 82 C 28 32, 108 35, 114 78" fill="none" stroke="#000000" strokeWidth="3" />

    {/* Left Earcup */}
    <rect x="18" y="70" width="18" height="30" rx="9" fill="#FFD600" stroke="#000000" strokeWidth="3.5" />
    <rect x="25" y="75" width="6" height="20" rx="3" fill="#222222" />

    {/* Right Earcup (partially visible) */}
    <rect x="106" y="68" width="16" height="26" rx="8" fill="#FFD600" stroke="#000000" strokeWidth="3.5" />

    {/* Retro Cute Face */}
    {/* Eyelashes & Eyes */}
    {/* Left Eye */}
    <g>
      <path d="M 67 82 L 64 78 M 72 80 L 71 75 M 77 82 L 78 78" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="72" cy="92" rx="7" ry="10" fill="#000000" />
      <circle cx="70" cy="88" r="2.5" fill="#FFFFFF" />
      <circle cx="74" cy="95" r="1.2" fill="#FFFFFF" />
    </g>

    {/* Right Eye */}
    <g>
      <path d="M 91 82 L 90 78 M 96 80 L 97 75 M 101 82 L 104 78" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="96" cy="90" rx="7" ry="10" fill="#000000" />
      <circle cx="94" cy="86" r="2.5" fill="#FFFFFF" />
      <circle cx="98" cy="93" r="1.2" fill="#FFFFFF" />
    </g>

    {/* Rosy Cheeks */}
    <ellipse cx="62" cy="100" rx="6" ry="4" fill="#FF8EA3" opacity="0.85" />
    <ellipse cx="104" cy="98" rx="6" ry="4" fill="#FF8EA3" opacity="0.85" />

    {/* Smile Mouth & Tongue */}
    <path d="M 78 102 Q 84 110 90 102" fill="none" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
    <path d="M 81 105 Q 84 110 87 105 Z" fill="#FF4D6D" stroke="#000000" strokeWidth="1.5" />

    {/* Open Yellow Book (Holding in front) */}
    <g transform="translate(15, 0)">
      {/* Book Back Cover Outer Layer (Yellow) */}
      <path d="M 82 122 Q 115 106, 134 115 L 128 162 Q 106 148, 80 165 Z" fill="#FFD600" stroke="#000000" strokeWidth="3.5" />
      <path d="M 134 115 Q 158 106, 188 122 L 178 165 Q 154 148, 128 162 Z" fill="#FFC700" stroke="#000000" strokeWidth="3.5" />

      {/* Book Pages (White) */}
      <path d="M 86 120 Q 114 108, 132 116 L 126 156 Q 106 146, 84 159 Z" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
      <path d="M 132 116 Q 154 108, 182 120 L 174 159 Q 154 146, 126 156 Z" fill="#F8F9FA" stroke="#000000" strokeWidth="2.5" />

      {/* Book Spine Center Line */}
      <line x1="132" y1="116" x2="126" y2="156" stroke="#000000" strokeWidth="2.5" />

      {/* Text lines on pages */}
      <line x1="96" y1="128" x2="122" y2="123" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="94" y1="135" x2="121" y2="130" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="92" y1="142" x2="120" y2="137" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />

      <line x1="138" y1="123" x2="170" y2="127" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="137" y1="130" x2="168" y2="134" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="136" y1="137" x2="166" y2="141" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />

      {/* Blue Arms & Hands holding book */}
      {/* Left arm */}
      <path d="M 48 132 C 40 145, 65 158, 82 146" fill="#36B3FF" stroke="#000000" strokeWidth="3.5" />
      {/* Left fingers */}
      <path d="M 80 142 C 84 140, 88 146, 84 150" fill="#36B3FF" stroke="#000000" strokeWidth="2.5" />

      {/* Right arm extending under book */}
      <path d="M 95 146 C 115 168, 155 166, 172 148" fill="#36B3FF" stroke="#000000" strokeWidth="3.5" />
      {/* Right fingers holding right page */}
      <path d="M 168 142 C 174 140, 178 147, 172 152" fill="#36B3FF" stroke="#000000" strokeWidth="2.5" />
    </g>

    {/* Feet / Yellow Sandals with White Star (Matching the picture!) */}
    <g transform="translate(138, 135)">
      {/* Blue Leg */}
      <path d="M 0 10 Q 15 25, 28 15" stroke="#36B3FF" strokeWidth="14" strokeLinecap="round" />
      <path d="M 0 10 Q 15 25, 28 15" stroke="#000000" strokeWidth="18" strokeDasharray="1 18" fill="none" />

      {/* Yellow Sandal / Flip Flop */}
      <path d="M 16 12 C 28 2, 48 8, 52 24 C 54 32, 38 38, 22 32 C 14 28, 10 20, 16 12 Z" fill="#FFD600" stroke="#000000" strokeWidth="3" />
      {/* Sandal Strap */}
      <path d="M 22 15 Q 36 12, 42 22" fill="none" stroke="#FFAB00" strokeWidth="4" strokeLinecap="round" />
      <path d="M 22 15 Q 36 12, 42 22" fill="none" stroke="#000000" strokeWidth="1" strokeLinecap="round" />

      {/* White Star Badge on Sandal Strap */}
      <g transform="translate(32, 14)">
        <polygon points="5,0 6.5,3.5 10,4 7.2,6.5 8,10 5,8 2,10 2.8,6.5 0,4 3.5,3.5" fill="#FFFFFF" stroke="#000000" strokeWidth="1.2" />
      </g>
    </g>
  </svg>
);

// 3. Cool Sun Mascot (Image 4: Calculator screen bottom left)
export const SunMascotSVG: React.FC<{ className?: string }> = ({ className = "w-36 h-48" }) => (
  <svg viewBox="0 0 160 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Sun Rays */}
    <g stroke="#000000" strokeWidth="3" fill="#FF9500">
      <polygon points="80,10 90,30 70,30" />
      <polygon points="120,20 118,42 102,32" />
      <polygon points="145,50 132,66 122,50" />
      <polygon points="155,90 135,92 135,76" />
      <polygon points="145,130 125,118 132,102" />
      <polygon points="120,160 105,140 118,130" />
      <polygon points="80,170 70,150 90,150" />
      <polygon points="40,160 42,138 58,148" />
      <polygon points="15,130 28,114 38,130" />
      <polygon points="5,90 25,88 25,104" />
      <polygon points="15,50 35,62 28,78" />
      <polygon points="40,20 58,32 42,42" />
    </g>

    {/* Sun Body Center */}
    <circle cx="80" cy="90" r="55" fill="#FFCC00" stroke="#000000" strokeWidth="4" />

    {/* Face Features: Winking / Cool Smile */}
    <ellipse cx="65" cy="80" rx="6" ry="10" fill="#000" />
    <circle cx="63" cy="77" r="2" fill="#FFF" />
    {/* Winking Eye */}
    <path d="M88 78 Q98 72 102 82" stroke="#000" strokeWidth="4" strokeLinecap="round" fill="none" />
    
    {/* Playful Grin with Teeth */}
    <path d="M58 98 Q80 120 102 98 Z" fill="#FFF" stroke="#000" strokeWidth="3" />
    <line x1="80" y1="102" x2="80" y2="112" stroke="#000" strokeWidth="2" />

    {/* Crossed Arms */}
    <path d="M35 110 Q80 145 125 110" fill="#FFCC00" stroke="#000" strokeWidth="4" />
    <path d="M45 120 Q80 135 115 120" stroke="#000" strokeWidth="3" fill="none" />

    {/* Legs with striped socks and Red Sneakers */}
    {/* Left Leg */}
    <rect x="58" y="140" width="12" height="35" fill="#FFF" stroke="#000" strokeWidth="3" />
    <line x1="58" y1="150" x2="70" y2="150" stroke="#000" strokeWidth="2" />
    <line x1="58" y1="158" x2="70" y2="158" stroke="#000" strokeWidth="2" />
    {/* Left Red Shoe */}
    <g transform="translate(38, 170)">
      <path d="M5 10 Q25 0 35 10 L35 22 Q15 26 5 22 Z" fill="#FF3B30" stroke="#000" strokeWidth="3" />
      <path d="M0 22 L38 22 C38 27 30 30 0 30 Z" fill="#FFF" stroke="#000" strokeWidth="3" />
      <circle cx="10" cy="14" r="3" fill="#FFF" stroke="#000" strokeWidth="1" />
      <path d="M12 8 L22 8" stroke="#FFF" strokeWidth="2" />
    </g>

    {/* Right Leg */}
    <rect x="90" y="140" width="12" height="35" fill="#FFF" stroke="#000" strokeWidth="3" />
    <line x1="90" y1="150" x2="102" y2="150" stroke="#000" strokeWidth="2" />
    <line x1="90" y1="158" x2="102" y2="158" stroke="#000" strokeWidth="2" />
    {/* Right Red Shoe */}
    <g transform="translate(85, 170)">
      <path d="M5 10 Q25 0 35 10 L35 22 Q15 26 5 22 Z" fill="#FF3B30" stroke="#000" strokeWidth="3" />
      <path d="M0 22 L38 22 C38 27 30 30 0 30 Z" fill="#FFF" stroke="#000" strokeWidth="3" />
      <circle cx="10" cy="14" r="3" fill="#FFF" stroke="#000" strokeWidth="1" />
      <path d="M12 8 L22 8" stroke="#FFF" strokeWidth="2" />
    </g>
  </svg>
);

// 4. Walking Earth Mascot (Image 3: Atendimento / Support bottom right)
export const WalkingEarthSVG: React.FC<{ className?: string }> = ({ className = "w-36 h-44" }) => (
  <svg viewBox="0 0 160 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Yellow Backpack on Back */}
    <rect x="35" y="65" width="25" height="40" rx="6" fill="#FFCC00" stroke="#000" strokeWidth="3" />
    <rect x="40" y="70" width="15" height="15" rx="3" fill="#FFE566" stroke="#000" strokeWidth="2" />

    {/* Blue Earth Body */}
    <circle cx="90" cy="70" r="45" fill="#71C7EC" stroke="#000" strokeWidth="4" />
    {/* Continents */}
    <path d="M70 50 C60 65, 80 80, 75 95" stroke="#000" strokeWidth="2" fill="#88D43B" />
    
    {/* Cute Face */}
    <ellipse cx="105" cy="62" rx="5" ry="9" fill="#000" />
    <ellipse cx="122" cy="62" rx="5" ry="9" fill="#000" />
    <circle cx="103" cy="59" r="2" fill="#FFF" />
    <circle cx="120" cy="59" r="2" fill="#FFF" />
    <path d="M108 75 Q115 82 122 75" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />

    {/* Drinking Juice Carton in Hand */}
    <g transform="translate(122, 70)">
      <rect x="0" y="0" width="20" height="28" rx="2" fill="#FF9500" stroke="#000" strokeWidth="2" />
      <path d="M5 -10 L10 2" stroke="#000" strokeWidth="3" />
      {/* Hand holding juice */}
      <circle cx="-2" cy="14" r="6" fill="#71C7EC" stroke="#000" strokeWidth="2" />
    </g>

    {/* Yellow Briefcase in left hand */}
    <g transform="translate(55, 115)">
      <rect x="0" y="8" width="45" height="30" rx="3" fill="#FFCC00" stroke="#000" strokeWidth="3" />
      <path d="M15 8 L15 2 C15 0, 30 0, 30 2 L30 8" fill="none" stroke="#000" strokeWidth="3" />
      <rect x="18" y="18" width="9" height="10" rx="1" fill="#FFF" stroke="#000" strokeWidth="2" />
    </g>

    {/* Legs & Shoes */}
    {/* Left Leg */}
    <path d="M75 110 L50 150" stroke="#71C7EC" strokeWidth="12" strokeLinecap="round" />
    <path d="M75 110 L50 150" stroke="#000000" strokeWidth="16" strokeDasharray="1 16" strokeLinecap="round" fill="none" />
    <g transform="translate(30, 145)">
      <path d="M5 10 Q25 0 35 10 L35 22 Q15 26 5 22 Z" fill="#FFE5B4" stroke="#000" strokeWidth="3" />
      <path d="M0 22 L38 22 C38 27 30 30 0 30 Z" fill="#FF6B35" stroke="#000" strokeWidth="3" />
    </g>

    {/* Right Leg */}
    <path d="M105 110 L130 150" stroke="#71C7EC" strokeWidth="12" strokeLinecap="round" />
    <g transform="translate(110, 145)">
      <path d="M5 10 Q25 0 35 10 L35 22 Q15 26 5 22 Z" fill="#FFE5B4" stroke="#000" strokeWidth="3" />
      <path d="M0 22 L38 22 C38 27 30 30 0 30 Z" fill="#FF6B35" stroke="#000" strokeWidth="3" />
    </g>
  </svg>
);

// 5. Gardener Earth Mascot (Image 6: Diversão bottom left)
export const GardenerEarthSVG: React.FC<{ className?: string }> = ({ className = "w-36 h-48" }) => (
  <svg viewBox="0 0 160 210" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Yellow Straw Hat */}
    <path d="M40 50 Q80 20 120 50 L135 55 Q80 40 25 55 Z" fill="#FFCC00" stroke="#000" strokeWidth="3" />
    <ellipse cx="80" cy="40" rx="30" ry="18" fill="#FFD633" stroke="#000" strokeWidth="3" />
    <path d="M52 44 Q80 35 108 44" stroke="#FF3B30" strokeWidth="4" fill="none" />

    {/* Earth Body */}
    <circle cx="80" cy="95" r="45" fill="#38B6FF" stroke="#000" strokeWidth="4" />
    <path d="M60 80 C50 95, 75 110, 70 125" stroke="#000" strokeWidth="2" fill="#72DB26" />

    {/* Cute Face */}
    <ellipse cx="92" cy="88" rx="5" ry="8" fill="#000" />
    <ellipse cx="108" cy="88" rx="5" ry="8" fill="#000" />
    <path d="M95 100 Q100 106 106 100" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />

    {/* Green Watering Can */}
    <g transform="translate(85, 110)">
      <rect x="10" y="10" width="35" height="25" rx="4" fill="#72DB26" stroke="#000" strokeWidth="3" />
      <path d="M45 18 L62 10" stroke="#000" strokeWidth="4" strokeLinecap="round" />
      <polygon points="62,5 68,12 58,15" fill="#72DB26" stroke="#000" strokeWidth="2" />
      <path d="M10 15 C 0 15, 0 30, 10 30" fill="none" stroke="#000" strokeWidth="3" />
      {/* Water Drops */}
      <circle cx="68" cy="22" r="2" fill="#38B6FF" />
      <circle cx="72" cy="28" r="2" fill="#38B6FF" />
      <circle cx="66" cy="32" r="2" fill="#38B6FF" />
    </g>

    {/* Flower Pot */}
    <g transform="translate(100, 145)">
      <polygon points="10,20 30,20 27,42 13,42" fill="#FFCC00" stroke="#000" strokeWidth="3" />
      <rect x="7" y="14" width="26" height="7" rx="2" fill="#FFE566" stroke="#000" strokeWidth="2" />
      {/* Flower Stem & Petals */}
      <path d="M20 14 L20 -5" stroke="#72DB26" strokeWidth="3" />
      <circle cx="20" cy="-12" r="5" fill="#FFCC00" stroke="#000" strokeWidth="2" />
      {/* White Petals */}
      <circle cx="20" cy="-20" r="4" fill="#FFF" stroke="#000" strokeWidth="1" />
      <circle cx="20" cy="-4" r="4" fill="#FFF" stroke="#000" strokeWidth="1" />
      <circle cx="12" cy="-12" r="4" fill="#FFF" stroke="#000" strokeWidth="1" />
      <circle cx="28" cy="-12" r="4" fill="#FFF" stroke="#000" strokeWidth="1" />
    </g>

    {/* Long Legs with Green Shoes */}
    <rect x="50" y="140" width="10" height="35" fill="#38B6FF" stroke="#000" strokeWidth="3" />
    <rect x="70" y="140" width="10" height="35" fill="#38B6FF" stroke="#000" strokeWidth="3" />
    <g transform="translate(35, 172)">
      <path d="M5 10 Q25 0 35 10 L35 22 Q15 26 5 22 Z" fill="#72DB26" stroke="#000" strokeWidth="3" />
      <rect x="0" y="20" width="38" height="8" rx="2" fill="#FFF" stroke="#000" strokeWidth="2" />
    </g>
  </svg>
);

// 6. Star Buddies Mascot (Image 7: Recompensas bottom)
export const StarBuddiesSVG: React.FC<{ className?: string }> = ({ className = "w-48 h-40" }) => (
  <svg viewBox="0 0 220 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Star Buddy */}
    <g transform="translate(20, 10)">
      <polygon points="50,10 62,38 92,38 68,56 78,85 50,66 22,85 32,56 8,38 38,38" fill="#FFCC00" stroke="#000" strokeWidth="3" />
      {/* Eyes winking */}
      <path d="M40 42 Q45 38 50 42" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="42" rx="3" ry="5" fill="#000" />
      <path d="M46 52 Q50 56 54 52" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Legs & Red Shoes */}
      <line x1="38" y1="80" x2="32" y2="120" stroke="#000" strokeWidth="3" />
      <line x1="62" y1="80" x2="68" y2="120" stroke="#000" strokeWidth="3" />
      <g transform="translate(15, 115)">
        <path d="M5 10 Q25 0 30 10 L30 20 Q15 24 5 20 Z" fill="#FF3B30" stroke="#000" strokeWidth="2" />
        <rect x="0" y="20" width="32" height="6" fill="#FFF" stroke="#000" strokeWidth="2" />
      </g>
      <g transform="translate(55, 115)">
        <path d="M5 10 Q25 0 30 10 L30 20 Q15 24 5 20 Z" fill="#FF3B30" stroke="#000" strokeWidth="2" />
        <rect x="0" y="20" width="32" height="6" fill="#FFF" stroke="#000" strokeWidth="2" />
      </g>
    </g>

    {/* Right Star Buddy */}
    <g transform="translate(110, 5)">
      <polygon points="50,10 62,38 92,38 68,56 78,85 50,66 22,85 32,56 8,38 38,38" fill="#FFD633" stroke="#000" strokeWidth="3" />
      <ellipse cx="40" cy="42" rx="3" ry="5" fill="#000" />
      <ellipse cx="60" cy="42" rx="3" ry="5" fill="#000" />
      <path d="M42 54 Q50 62 58 54 Z" fill="#FFF" stroke="#000" strokeWidth="2" />

      {/* Legs & Red Shoes */}
      <line x1="38" y1="80" x2="32" y2="125" stroke="#000" strokeWidth="3" />
      <line x1="62" y1="80" x2="68" y2="125" stroke="#000" strokeWidth="3" />
      <g transform="translate(15, 120)">
        <path d="M5 10 Q25 0 30 10 L30 20 Q15 24 5 20 Z" fill="#FF3B30" stroke="#000" strokeWidth="2" />
        <rect x="0" y="20" width="32" height="6" fill="#FFF" stroke="#000" strokeWidth="2" />
      </g>
      <g transform="translate(55, 120)">
        <path d="M5 10 Q25 0 30 10 L30 20 Q15 24 5 20 Z" fill="#FF3B30" stroke="#000" strokeWidth="2" />
        <rect x="0" y="20" width="32" height="6" fill="#FFF" stroke="#000" strokeWidth="2" />
      </g>
    </g>

    {/* Arms holding hands */}
    <path d="M70 60 Q110 80 135 55" stroke="#000" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);

// 7. Badge Ribbon SVG for Rankings (Image 1: 1º Gold, 2º Silver, 3º Bronze medals)
export const MedalRibbonBadge: React.FC<{ rank: 1 | 2 | 3; className?: string }> = ({ rank, className = "w-10 h-10" }) => {
  const bgColors = {
    1: "#FFB800", // Gold
    2: "#C0C0C0", // Silver
    3: "#CD7F32", // Bronze
  };

  const textColors = {
    1: "#8A5A00",
    2: "#4A4A4A",
    3: "#5C3106",
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 60 75" className="w-full h-full drop-shadow-md">
        {/* Red Ribbon Tails */}
        <path d="M18 42 L8 70 L25 60 L32 72 L32 42 Z" fill="#D32F2F" stroke="#000" strokeWidth="2" />
        <path d="M42 42 L52 70 L35 60 L28 72 L28 42 Z" fill="#B71C1C" stroke="#000" strokeWidth="2" />
        {/* Ribbon Fold Details */}
        <line x1="12" y1="65" x2="22" y2="58" stroke="#000" strokeWidth="1" />
        <line x1="48" y1="65" x2="38" y2="58" stroke="#000" strokeWidth="1" />

        {/* Circular Medal */}
        <circle cx="30" cy="30" r="24" fill={bgColors[rank]} stroke="#000000" strokeWidth="3" />
        <circle cx="30" cy="30" r="20" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />

        {/* Rank Number */}
        <text
          x="30"
          y="38"
          textAnchor="middle"
          fill={textColors[rank]}
          fontSize="24"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          {rank}
        </text>
      </svg>
    </div>
  );
};

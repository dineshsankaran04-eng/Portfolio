/*
  DINESH NAME: letter artwork and data.
  Ported from Dinesh's standalone component (dinesh-hero.html). The drawings are his and are kept as-is.
  Each letter: d = letter outline, bg = art clipped inside the letter, fg = the subject that pops out
  when active, fx = floating extras, cap = [title, caption] shown under the word.
  To change a caption, edit its cap: ["…", "…"].
*/

export type Letter = {
  k: string;
  sfx: string;
  sfxAt: [number, number, number];
  cap: [string, string];
  accent: string;
  rim: string;
  burst: string;
  d: string;
  burstAt: [number, number];
  burstDir: number;
  popY: number;
  pop: { fy: number; fs: number; fr: number };
  bg: string;
  fg: string;
  fx: string;
};

export const VB = "-20 -40 920 360";
const INK = 'stroke="#141414" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
const SKIN = "#f1ba8f", SKIN2 = "#d99668";

/* ---------- drawing helpers ---------- */
function rays(cx: number, cy: number, n: number, len: number, color: string, op = 1, rot = 0){
  let s = "";
  for(let i = 0; i < n; i++){
    const a = (i / n) * Math.PI * 2 + rot, w = Math.PI / n * .55;
    s += `M${cx} ${cy}L${(cx+Math.cos(a-w)*len).toFixed(1)} ${(cy+Math.sin(a-w)*len).toFixed(1)}L${(cx+Math.cos(a+w)*len).toFixed(1)} ${(cy+Math.sin(a+w)*len).toFixed(1)}Z`;
  }
  return `<path d="${s}" fill="${color}" opacity="${op}"/>`;
}
function streaks(x: number, y: number, w: number, h: number, color: string, n: number, seed: number){
  let s = "", r = seed;
  const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for(let i = 0; i < n; i++){
    const px = x + rnd() * w, py = y + rnd() * h, L = 18 + rnd() * 40;
    s += `M${px.toFixed(1)} ${py.toFixed(1)}l${(L*.9).toFixed(1)} ${(-L*.45).toFixed(1)}l2 3z`;
  }
  return `<path d="${s}" fill="${color}" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/>`;
}
export function star(cx: number, cy: number, n: number, R: number, r: number){
  let d = "";
  for(let i = 0; i < n * 2; i++){
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, rad = i % 2 ? r : R;
    d += (i ? "L" : "M") + (cx + Math.cos(a) * rad).toFixed(1) + " " + (cy + Math.sin(a) * rad).toFixed(1);
  }
  return d + "Z";
}
const sparkle = (x: number, y: number, s: number, c: string) =>
  `<path class="dn-spark" d="M${x} ${y-s}Q${x+s*.18} ${y-s*.18} ${x+s} ${y}Q${x+s*.18} ${y+s*.18} ${x} ${y+s}Q${x-s*.18} ${y+s*.18} ${x-s} ${y}Q${x-s*.18} ${y-s*.18} ${x} ${y-s}Z" fill="${c}" stroke="#141414" stroke-width="2" stroke-linejoin="round"/>`;
const note = (x: number, y: number, c: string) =>
  `<g class="dn-note"><g transform="translate(${x} ${y})" stroke="#141414" stroke-width="2.4" stroke-linejoin="round">
     <path d="M6 2 L6 -28 L22 -34 L22 -4" fill="none" stroke-width="7"/>
     <path d="M6 2 L6 -28 L22 -34 L22 -4" fill="none" stroke="${c}" stroke-width="3"/>
     <ellipse cx="0" cy="3" rx="8" ry="6" transform="rotate(-20 0 3)" fill="${c}"/>
     <ellipse cx="16" cy="-3" rx="8" ry="6" transform="rotate(-20 16 -3)" fill="${c}"/>
   </g></g>`;
const bean = (x: number, y: number, r: number, bx: number) =>
  `<g class="dn-bean" style="--bx:${bx}px"><g transform="translate(${x} ${y}) rotate(${r})" stroke="#141414" stroke-width="2.4">
     <ellipse rx="8" ry="11" fill="#6b3d1f"/><path d="M-1 -9 C4 -3 -4 3 1 9" fill="none" stroke-width="2"/>
     <path d="M-4 -6 Q-6 -2 -5 2" fill="none" stroke="#a7683c" stroke-width="2"/></g></g>`;
const token = (x: number, y: number, t: string, c: string, s = 18) =>
  `<g class="dn-tok"><text x="${x}" y="${y}" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="800" font-size="${s}"
     fill="${c}" stroke="#141414" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">${t}</text></g>`;

/* ---------- the six letters ----------
   bg  = clipped inside the letter
   fg  = the subject; it breaks out above `popY` when active
   fx  = free-floating extras (only visible while active)          */
export const LETTERS: Letter[] = [
  { k:"d", sfx:"HEY!", sfxAt:[6,96,-16],
    cap:["D · The person","Headphones on, world off. That's me, Dinesh."],
    accent:"#f26b1d", rim:"#ffb066", burst:"#ffd23f",
    d:"M44 62 L150 52 L196 82 L226 130 L232 182 L204 232 L130 262 L22 268 Z",
    burstAt:[52,52], burstDir:-1, popY:150, pop:{fy:-20,fs:1.16,fr:-5},
    bg:`<rect x="0" y="30" width="250" height="290" fill="#f26b1d"/>
        ${rays(150,130,22,240,"#ff9a3d",.9,.1)}
        <circle cx="150" cy="130" r="62" fill="#ffc07a" opacity=".5"/>
        <circle cx="150" cy="130" r="34" fill="#ffe0b0" opacity=".45"/>
        ${streaks(20,210,210,70,"#d2520c",10,7)}`,
    fg:`<g ${INK}>
        <g transform="translate(-10 4) rotate(-12 150 200) scale(1.1) translate(-12 -6)">
          <path d="M120 186 L162 194 L168 242 L124 242 Z" fill="${SKIN2}"/>
          <path d="M121 192 L163 200 L165 216 C148 216 132 210 121 202 Z" fill="#bf7e58" stroke="none"/>
          <path d="M102 146 C104 120 116 104 134 98 C150 92 168 98 178 108 C186 116 190 124 191 132 L203 142 C206 146 204 150 199 151 L195 152 C197 156 196 159 193 160 L191 163 C193 169 191 173 186 175 C181 187 167 197 150 200 C132 203 116 196 108 184 C100 172 99 160 102 146 Z" fill="${SKIN}"/>
          <path d="M108 150 C106 170 112 186 126 194 C118 178 117 162 122 148 Z" fill="#dc9c72" stroke="none"/>
          <ellipse cx="164" cy="148" rx="10" ry="5" fill="#f2876f" opacity=".5" stroke="none"/>
          <path d="M120 188 C132 197 150 202 168 195 C178 189 186 181 188 173 L177 170 C168 179 156 183 146 181 C136 179 127 182 120 188 Z" fill="#4a2c1d"/>
          <path d="M177 159 C184 156 190 158 194 161 C189 165 182 165 177 162 Z" fill="#4a2c1d"/>
          <path d="M170 165 Q181 178 192 165 Q181 169 170 165 Z" fill="#fff"/>
          <path d="M157 128 Q167 120 178 127" fill="none" stroke-width="3.4"/>
          <path d="M176 126 L181 123" fill="none" stroke-width="2"/>
          <path d="M153 114 Q166 105 181 112" fill="none" stroke="#2a1a12" stroke-width="5"/>
          <path d="M184 131 L193 139" fill="none" stroke-width="2"/>
          <path d="M100 160 C78 132 72 96 94 74 L84 56 L108 65 L111 45 L128 61 L142 43 L151 63 L170 54 L171 74 C187 80 197 94 195 113 C185 104 172 100 160 102 C150 94 138 94 128 100 C116 110 110 128 108 150 Z" fill="#33201a"/>
          <path d="M116 78 C126 72 138 72 147 79 M151 72 C161 74 169 80 173 89 M104 96 C110 90 116 88 122 88" fill="none" stroke="#6b4632" stroke-width="2.2"/>
          <path d="M98 140 C90 98 118 64 160 68 C176 70 188 78 194 90" fill="none" stroke="#141414" stroke-width="16"/>
          <path d="M98 140 C90 98 118 64 160 68 C176 70 188 78 194 90" fill="none" stroke="#e9e9ee" stroke-width="10"/>
          <path d="M104 116 C106 94 124 78 148 74" fill="none" stroke="#fff" stroke-width="3"/>
          <rect x="98" y="118" width="14" height="14" rx="3" fill="#cfcfd6" transform="rotate(-10 105 125)"/>
          <ellipse cx="110" cy="150" rx="25" ry="29" fill="#f2f2f5"/>
          <path d="M126 128 C138 140 138 162 126 174 C130 160 130 142 126 128 Z" fill="#c9c9d2" stroke="none"/>
          <ellipse cx="112" cy="150" rx="15" ry="19" fill="#bdbdc6"/>
          <ellipse cx="112" cy="150" rx="7.5" ry="10.5" fill="${'#f26b1d'}"/>
          <path d="M93 136 Q91 147 93 158" fill="none" stroke="#fff" stroke-width="3.5"/>
        </g>
        <path d="M-10 310 L4 286 C34 254 70 246 104 246 L190 248 C216 252 236 266 256 310 Z" fill="#3c3946"/>
        <path d="M104 246 C120 260 162 262 190 248" fill="#2c2a34"/>
        <path d="M60 266 C56 280 56 294 58 310 M206 262 C212 276 214 292 214 310" fill="none" stroke="#24222b" stroke-width="2.4"/>
      </g>`,
    fx:`${note(18,60,"#ffd23f")}${note(214,58,"#fff3c4")}${note(232,138,"#ffd23f")}`
  },
  { k:"i", sfx:"SIP!", sfxAt:[332,14,10],
    cap:["I · The fuel","Coffee in hand, curiosity on full."],
    accent:"#9b55d6", rim:"#d3a6ff", burst:"#c9a2ff",
    d:"M248 58 L306 52 L292 266 L236 270 Z",
    burstAt:[300,46], burstDir:1, popY:178, pop:{fy:-26,fs:1.22,fr:4},
    bg:`<rect x="220" y="30" width="110" height="290" fill="#9452d2"/>
        <path d="M220 120 L330 60 L330 90 L220 150Z M220 210 L330 150 L330 166 L220 226Z" fill="#b07ff0" opacity=".7"/>
        ${streaks(230,60,80,200,"#7a38b8",8,3)}
        <circle cx="258" cy="96" r="3" fill="#e8d6ff"/><circle cx="290" cy="150" r="2.4" fill="#e8d6ff"/>`,
    fg:`<g ${INK}>
        <g class="dn-steam">
          <path d="M260 166 C246 148 278 138 264 118 C252 102 276 90 266 70 C260 60 268 52 274 48" fill="none" stroke="#141414" stroke-width="9"/>
          <path d="M260 166 C246 148 278 138 264 118 C252 102 276 90 266 70 C260 60 268 52 274 48" fill="none" stroke="#fbf8ff" stroke-width="5"/>
        </g>
        <g class="dn-steam">
          <path d="M282 164 C274 150 292 140 283 124 C276 112 290 104 286 92" fill="none" stroke="#141414" stroke-width="7"/>
          <path d="M282 164 C274 150 292 140 283 124 C276 112 290 104 286 92" fill="none" stroke="#e8dcff" stroke-width="3.4"/>
        </g>
        <path d="M292 190 C312 188 314 224 290 226" fill="none" stroke="#141414" stroke-width="11"/>
        <path d="M292 190 C312 188 314 224 290 226" fill="none" stroke="#efeaf5" stroke-width="5.5"/>
        <path d="M242 176 L296 176 L291 240 Q268 250 247 240 Z" fill="#f6f2fa"/>
        <path d="M283 178 L296 176 L291 240 Q286 243 280 244 Z" fill="#cfc4de" stroke="none"/>
        <path d="M243 198 L295 198 L294 212 L244 212 Z" fill="#b98be8"/>
        <path d="M264 201 L268 209 L272 201" fill="none" stroke="#fff" stroke-width="2.2"/>
        <path d="M250 184 L249 194 M248 216 L247 230" fill="none" stroke="#fff" stroke-width="3.2"/>
        <ellipse cx="269" cy="176" rx="27" ry="7" fill="#f6f2fa"/>
        <ellipse cx="269" cy="177" rx="21" ry="4.5" fill="#3a2016"/>
        <ellipse cx="262" cy="176" rx="6" ry="1.5" fill="#8a5a3c" stroke="none"/>
        <path d="M228 310 L232 232 C236 218 254 216 260 228 L264 240 C268 233 282 235 282 246 L278 310 Z" fill="${SKIN}"/>
        <path d="M244 232 Q258 225 268 234 M246 245 Q260 240 272 248 M248 258 Q260 254 272 260" fill="none" stroke-width="2.2"/>
        <path d="M232 250 C236 270 236 290 234 310" fill="none" stroke="${SKIN2}" stroke-width="4"/>
      </g>`,
    fx:`${bean(220,170,-30,20)}${bean(322,138,25,-20)}${bean(316,212,60,-24)}`
  },
  { k:"n", sfx:"TAP TAP!", sfxAt:[492,10,8],
    cap:["N · The craft","I design and build for the web, one commit at a time."],
    accent:"#2b86e0", rim:"#9fd4ff", burst:"#8fd0ff",
    d:"M318 60 L370 56 L410 150 L414 58 L468 52 L452 266 L404 270 L366 176 L362 268 L310 272 Z",
    burstAt:[460,44], burstDir:1, popY:150, pop:{fy:-18,fs:1.16,fr:-4},
    bg:`<rect x="290" y="30" width="200" height="290" fill="#2a84dc"/>
        ${rays(390,160,26,240,"#7cc6ff",.85)}
        <circle cx="390" cy="160" r="52" fill="#e6f6ff" opacity=".7"/>`,
    fg:`<g ${INK}>
        <path d="M330 116 L418 98 L433 180 L345 198 Z" fill="#e3e8f0"/>
        <path d="M338 123 L412 108 L425 173 L351 189 Z" fill="#182848"/>
        <g transform="rotate(-11 382 148)" stroke="none">
          <rect x="352" y="118" width="20" height="5" rx="2.5" fill="#ff7ab6"/>
          <rect x="376" y="118" width="14" height="5" rx="2.5" fill="#ffd23f"/>
          <rect x="358" y="127" width="28" height="5" rx="2.5" fill="#6fe3c1"/>
          <text x="382" y="160" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="25" fill="#fff">&lt;/&gt;</text>
          <rect x="352" y="168" width="24" height="5" rx="2.5" fill="#8fd0ff"/>
          <rect x="380" y="168" width="10" height="5" rx="2.5" fill="#ff7ab6"/>
          <rect class="dn-blink" x="394" y="166" width="3" height="9" fill="#fff"/>
        </g>
        <path d="M341 120 L360 116 L346 140 Z" fill="#fff" opacity=".12" stroke="none"/>
        <path d="M345 198 L433 180 L466 216 L366 240 Z" fill="#c6cdd9"/>
        <path d="M356 204 L428 189 L448 210 L370 228 Z" fill="#7f8a9c"/>
        <path d="M362 210 L432 195 M366 216 L438 201 M368 222 L444 206 M380 202 L392 226 M398 198 L410 222 M416 194 L428 218" fill="none" stroke="#5f6a7c" stroke-width="1.6"/>
        <path d="M392 230 L420 224 L424 232 L396 238 Z" fill="#a7b0be"/>
        <path d="M366 240 L466 216 L468 226 L370 251 Z" fill="#9aa3b2"/>
        <path d="M296 252 C318 232 346 232 362 242 L376 234 C383 231 388 238 381 243 L368 254 L346 280 L340 310 L290 310 Z" fill="${SKIN}"/>
        <path d="M350 246 L362 254 M330 252 C326 266 320 286 318 310" fill="none" stroke-width="2.2"/>
      </g>`,
    fx:`${token(316,44,"{ }","#ffd23f",22)}${token(480,92,"&lt;/&gt;","#ff7ab6",20)}${token(470,190,";","#6fe3c1",26)}${token(300,140,"01","#8fd0ff",18)}`
  },
  { k:"e", sfx:"DING!", sfxAt:[600,16,10],
    cap:["E · The spark","Every project starts with a good idea."],
    accent:"#f5c21b", rim:"#fff19a", burst:"#ffd93b",
    d:"M482 66 L578 58 L572 104 L530 108 L528 138 L566 136 L560 178 L524 180 L522 216 L568 212 L562 262 L470 270 Z",
    burstAt:[566,48], burstDir:1, popY:160, pop:{fy:-24,fs:1.22,fr:6},
    bg:`<rect x="455" y="40" width="130" height="280" fill="#f4bf16"/>
        ${rays(524,128,22,200,"#ffe26a",.95,.2)}
        ${streaks(470,190,100,80,"#d99a00",7,11)}`,
    fg:`<g ${INK}>
        <circle class="dn-pulse" cx="524" cy="128" r="44" fill="#fffbe0" opacity=".75" stroke="none"/>
        <path d="M497 128 A27 27 0 1 1 551 128 C551 140 542 146 538 156 L510 156 C506 146 497 140 497 128 Z" fill="#fff8d4"/>
        <path d="M540 112 A20 20 0 0 1 544 136 C540 142 537 146 535 152 L530 152 C533 140 542 132 540 112 Z" fill="#ffe58a" stroke="none"/>
        <path d="M506 118 A18 18 0 0 1 520 104" fill="none" stroke="#fff" stroke-width="4.5"/>
        <path d="M516 154 L516 136 L520 128 L524 136 L528 128 L532 136 L532 154" fill="none" stroke="#f08a00" stroke-width="2.4"/>
        <rect x="510" y="156" width="28" height="18" rx="3" fill="#a3a3a8"/>
        <path d="M510 162 L538 162 M510 168 L538 168" fill="none" stroke-width="1.8"/>
        <path d="M514 174 L534 174 L529 182 L519 182 Z" fill="#555"/>
        <path d="M462 310 L470 240 C476 228 492 224 502 228 L510 210 C514 203 522 206 520 213 L515 230 C524 230 529 240 525 248 L520 310 Z" fill="${SKIN}"/>
        <path d="M498 238 Q506 236 512 240 M500 250 Q510 248 518 252 M502 262 Q512 260 520 264" fill="none" stroke-width="2.2"/>
        <path d="M470 250 C468 270 468 290 470 310" fill="none" stroke="${SKIN2}" stroke-width="4"/>
      </g>`,
    fx:`<g class="dn-flick" stroke="#141414" stroke-width="7" stroke-linecap="round" fill="none">
          <path d="M476 74 L488 84 M470 104 L484 106 M572 74 L560 84 M580 104 L566 106 M524 34 L524 50 M494 46 L502 60 M554 46 L546 60"/>
        </g>
        <g class="dn-flick" stroke="#fff6b0" stroke-width="3.4" stroke-linecap="round" fill="none">
          <path d="M476 74 L488 84 M470 104 L484 106 M572 74 L560 84 M580 104 L566 106 M524 34 L524 50 M494 46 L502 60 M554 46 L546 60"/>
        </g>
        ${sparkle(470,148,9,"#fff6b0")}${sparkle(586,150,8,"#ffd93b")}${sparkle(586,20,7,"#fff6b0")}`
  },
  { k:"s", sfx:"SNAP!", sfxAt:[722,14,8],
    cap:["S · The eye","I see the world in frames. Photography keeps me looking closer."],
    accent:"#e8579b", rim:"#ffa6cf", burst:"#ff8cc0",
    d:"M592 68 L690 58 L684 106 L634 110 L636 132 L686 138 L698 184 L686 248 L584 268 L590 220 L640 214 L638 190 L592 184 L580 140 Z",
    burstAt:[688,46], burstDir:1, popY:172, pop:{fy:-22,fs:1.2,fr:8},
    bg:`<rect x="565" y="40" width="145" height="280" fill="#e5549a"/>
        <path d="M565 100 L710 40 L710 70 L565 130Z M565 240 L710 180 L710 196 L565 256Z" fill="#f78cbe" opacity=".75"/>
        <path d="M600 80 L620 96 L612 112 M660 74 L650 92 M676 236 L662 250 L670 262" fill="none" stroke="#a8306a" stroke-width="2"/>`,
    fg:`<defs><radialGradient id="dn-lens" cx=".35" cy=".35" r=".8">
          <stop offset="0" stop-color="#7d7fd6"/><stop offset=".45" stop-color="#2e2f6a"/><stop offset="1" stop-color="#0c0c18"/>
        </radialGradient></defs>
        <g transform="rotate(-12 638 192)" ${INK}>
          <path d="M620 160 L627 144 L661 144 L668 160 Z" fill="#f7eaf1"/>
          <rect x="634" y="148" width="20" height="7" rx="1.5" fill="#3b3b44"/>
          <rect x="594" y="150" width="15" height="10" rx="2" fill="#e8577f"/>
          <rect x="578" y="170" width="10" height="12" rx="2" fill="#bbb"/>
          <rect x="688" y="170" width="10" height="12" rx="2" fill="#bbb"/>
          <rect x="586" y="158" width="104" height="72" rx="10" fill="#f7eaf1"/>
          <path d="M586 176 H690 V214 H586 Z" fill="#2b2a30"/>
          <path d="M590 184 L600 184 M590 194 L600 194 M590 204 L600 204 M676 184 L686 184 M676 194 L686 194 M676 204 L686 204" fill="none" stroke="#4a4952" stroke-width="1.5"/>
          <path d="M592 162 H684" fill="none" stroke="#fff" stroke-width="2.4"/>
          <rect x="667" y="163" width="16" height="9" rx="1.5" fill="#fff6d0"/>
          <circle cx="638" cy="196" r="32" fill="#d8c8d2"/>
          <circle cx="638" cy="196" r="25" fill="#1a1a1f"/>
          <circle cx="638" cy="196" r="17" fill="url(#dn-lens)" stroke="#55557a"/>
          <circle cx="638" cy="196" r="7" fill="#08080f"/>
          <circle cx="631" cy="189" r="4.5" fill="#fff" stroke="none"/>
          <circle cx="645" cy="203" r="2" fill="#fff" stroke="none" opacity=".8"/>
          <path d="M614 182 A28 28 0 0 1 626 172" fill="none" stroke="#fff" stroke-width="2.4"/>
        </g>`,
    fx:`<g class="dn-flash"><path d="${star(676,128,8,40,12)}" fill="#fffbe6" stroke="#141414" stroke-width="2.4" stroke-linejoin="round"/><circle cx="676" cy="128" r="10" fill="#fff"/></g>
        ${sparkle(580,120,9,"#fff")}${sparkle(708,200,8,"#ff8cc0")}${sparkle(604,40,7,"#fff")}`
  },
  { k:"h", sfx:"CLIMB!", sfxAt:[836,-6,8],
    cap:["H · The drive","Always chasing the next summit, on the trail and at work."],
    accent:"#38c6b2", rim:"#a6fff0", burst:"#4fe0cb",
    d:"M704 62 L756 58 L752 134 L798 132 L802 54 L858 48 L846 266 L794 270 L796 186 L750 188 L746 268 L692 272 Z",
    burstAt:[856,36], burstDir:1, popY:128, pop:{fy:-16,fs:1.12,fr:0},
    bg:`<defs><linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#31bfae"/><stop offset=".55" stop-color="#7fe3d4"/><stop offset="1" stop-color="#d8fbf5"/>
        </linearGradient></defs>
        <rect x="680" y="30" width="190" height="290" fill="url(#dn-sky)"/>
        <circle cx="722" cy="96" r="18" fill="#fff6c8" opacity=".9"/>
        <g fill="#fff" opacity=".95">
          <path d="M690 182 C690 170 704 166 712 172 C716 160 736 160 740 172 C752 168 762 178 756 188 L690 190Z"/>
          <path d="M812 168 C812 156 826 152 834 158 C840 146 860 148 862 160 C874 158 880 170 872 178 L812 178Z"/>
        </g>`,
    fg:`<g ${INK}>
        <path d="M650 320 L822 92 L910 320 Z" fill="#2f5a6b"/>
        <path d="M822 92 L910 320 L826 320 L846 190 Z" fill="#1d3c4a"/>
        <path d="M770 170 L790 186 M730 230 L756 246 M800 220 L784 256 M712 262 L740 250 M860 210 L872 240" fill="none" stroke="#4f7e8e" stroke-width="2.2"/>
        <path d="M822 92 L796 128 L809 124 L818 138 L830 122 L844 134 Z" fill="#fbfeff"/>
        <path d="M822 92 L830 122 L844 134 Z" fill="#cfe8ef"/>
        <path d="M822 92 L822 56" fill="none" stroke-width="3.2"/>
        <path class="dn-flag" d="M822 56 L848 63 L822 73 Z" fill="#f58a2c"/>
        <g fill="#fff" stroke="none" opacity=".95">
          <path d="M676 240 C678 226 696 224 704 232 C712 220 734 224 736 238 C750 236 756 252 744 258 L676 260Z"/>
          <path d="M816 232 C820 220 838 220 844 228 C854 222 868 232 862 244 L816 246Z"/>
        </g>
      </g>`,
    fx:`<g stroke="#141414" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g class="dn-bird"><path d="M720 52 Q727 44 734 52 Q741 44 748 52"/></g>
          <g class="dn-bird"><path d="M754 30 Q759 24 764 30 Q769 24 774 30"/></g>
        </g>`
  }
];

export function burst(x: number, y: number, dir: number){
  const angles = dir < 0 ? [-62,-36,-12] : [12,36,62], lens = [42,56,42];
  return `<g class="dn-burst" transform="translate(${x} ${y})">` + angles.map((a,i) =>
    `<g transform="rotate(${a})"><path d="M-2.5 -10 L2.5 -10 L8 ${-10-lens[i]} L-8 ${-10-lens[i]} Z"/></g>`).join("") + `</g>`;
}


/* Builds the inner SVG markup for one letter. `p` prefixes every id so several instances can share a page. */
export function letterMarkup(L: Letter, p: string) {
  const html = `
      <defs>
        <clipPath id="dn-clip-${L.k}"><path d="${L.d}"/></clipPath>
        <clipPath id="dn-popclip-${L.k}"><path d="${L.d}"/><rect x="-60" y="-120" width="1040" height="${L.popY + 120}"/></clipPath>
        <g id="dn-bg-${L.k}">${L.bg}</g>
        <g id="dn-fg-${L.k}">${L.fg}</g>
      </defs>
      <g class="dn-star"><path d=""/></g>
      <circle class="dn-ring" r="10"/>
      <path class="dn-shadow" d="${L.d}" transform="translate(6 8)"/>
      <path class="dn-outline" d="${L.d}"/>
      <g clip-path="url(#dn-clip-${L.k})">
        <g class="dn-gray" filter="url(#dn-idle)"><use href="#dn-bg-${L.k}"/><use href="#dn-fg-${L.k}"/></g>
        <g class="dn-colorbg"><use href="#dn-bg-${L.k}"/></g>
        <rect class="dn-dots" x="-20" y="-40" width="920" height="360" fill="url(#dn-halftone)"/>
        <rect class="dn-grain" x="-20" y="-40" width="920" height="360" filter="url(#dn-grunge)"/>
      </g>
      <path class="dn-rim" d="${L.d}"/>
      <path class="dn-hit" d="${L.d}"/>
      <g class="dn-pop" clip-path="url(#dn-popclip-${L.k})">
        <g filter="url(#dn-popshadow)"><g class="dn-fgm"><use href="#dn-fg-${L.k}"/></g></g>
      </g>
      <g class="dn-fx" aria-hidden="true">${L.fx}</g>
      ${burst(L.burstAt[0], L.burstAt[1], L.burstDir)}
      <g class="dn-sfx" aria-hidden="true"><g><text x="${L.sfxAt[0]}" y="${L.sfxAt[1]}" text-anchor="middle" transform="rotate(${L.sfxAt[2]} ${L.sfxAt[0]} ${L.sfxAt[1]})">${L.sfx}</text></g></g>`;
  return prefixIds(html, p);
}

/* Shared filters/patterns used by every letter */
export function sharedDefs(p: string) {
  return prefixIds(`
      <filter id="dn-idle" filterUnits="userSpaceOnUse" x="-80" y="-80" width="1080" height="500" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncR type="linear" slope=".36" intercept=".09"/>
          <feFuncG type="linear" slope=".36" intercept=".09"/>
          <feFuncB type="linear" slope=".36" intercept=".09"/>
        </feComponentTransfer>
      </filter>
      <filter id="dn-grunge" filterUnits="userSpaceOnUse" x="-80" y="-80" width="1080" height="500">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/>
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.05"/>
      </filter>
      <filter id="dn-popshadow" filterUnits="userSpaceOnUse" x="-80" y="-120" width="1080" height="560">
        <feDropShadow dx="4" dy="7" stdDeviation="0" flood-color="#000" flood-opacity=".6"/>
      </filter>
      <pattern id="dn-halftone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="3.5" cy="3.5" r="1.1" fill="#000" fill-opacity=".35"/>
      </pattern>`, p);
}

function prefixIds(html: string, p: string) {
  return html.replace(/(id="|url\(#|href="#)dn-/g, `$1${p}-`);
}

// Original drawings, made for this site. Each stands on y = 220 in a 300 x 240 box.
const INK = '#14273d';

export function DogShape({ refs = {} }) {
  const leg = (name, x, fill) => (
    <g ref={refs[name]}>
      <rect x={x - 9} y="130" width="18" height="90" rx="9" fill={fill} />
      <rect x={x - 9} y="207" width="26" height="13" rx="6.5" fill={fill} />
    </g>
  );
  return (
    <g>
      {leg('backFar', 98, '#cfc3b4')}
      {leg('frontFar', 212, '#cfc3b4')}
      <g ref={refs.tail}>
        <path d="M72 116C46 108 36 88 40 60" fill="none" stroke="#f7f1e8" strokeWidth="13" strokeLinecap="round" />
      </g>
      <path d="M62 128C62 98 84 92 118 94L176 96C194 92 202 74 210 54L252 66C250 92 240 112 234 134C228 160 212 168 190 164L104 160C78 162 62 152 62 128Z" fill="#f7f1e8" />
      <path d="M92 95C112 92 142 94 156 95C160 118 146 132 124 130C102 128 88 114 92 95Z" fill="#a8492c" />
      {leg('backNear', 80, '#f7f1e8')}
      {leg('frontNear', 200, '#f7f1e8')}
      <path d="M205 82L248 92L245 103L200 93Z" fill="#e4503a" />
      <circle cx="225" cy="104" r="6" fill="#ffd9a0" />
      <path d="M204 52C204 28 224 18 242 24C256 28 262 38 268 44L290 50C298 53 298 68 288 70L256 74C232 80 206 74 204 52Z" fill="#f7f1e8" />
      <path d="M206 34C218 18 236 20 240 30C242 52 230 76 214 82C202 74 198 48 206 34Z" fill="#a8492c" />
      <circle cx="254" cy="44" r="4" fill={INK} />
      <ellipse cx="291" cy="54" rx="7" ry="6" fill={INK} />
    </g>
  );
}

function CatShape() {
  return (
    <g>
      <path d="M196 206C240 210 252 178 236 150" fill="none" stroke="#39485c" strokeWidth="17" strokeLinecap="round" />
      <path d="M96 220C88 164 104 112 150 112S212 164 204 220Z" fill="#4d5f76" />
      <path d="M128 122C126 156 136 172 150 172S174 156 172 122Z" fill="#f7f1e8" />
      <rect x="121" y="168" width="25" height="52" rx="12" fill="#f7f1e8" />
      <rect x="154" y="168" width="25" height="52" rx="12" fill="#f7f1e8" />
      <path d="M106 76L108 26L142 52ZM194 76L192 26L158 52Z" fill="#4d5f76" />
      <path d="M115 60L116 41L130 52ZM185 60L184 41L170 52Z" fill="#eaa99a" />
      <ellipse cx="150" cy="84" rx="50" ry="40" fill="#4d5f76" />
      <path d="M150 74C140 90 126 98 130 110C138 124 162 124 170 110C174 98 160 90 150 74Z" fill="#f7f1e8" />
      <path d="M118 84Q127 92 136 84M164 84Q173 92 182 84" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M144 99H156L150 106Z" fill="#e4503a" />
    </g>
  );
}

function RabbitShape() {
  return (
    <g>
      <circle cx="62" cy="178" r="17" fill="#fffaf2" />
      <ellipse cx="204" cy="66" rx="11" ry="46" transform="rotate(-14 204 66)" fill="#a98163" />
      <path d="M60 196C54 140 96 116 140 122C174 126 200 146 206 176C210 204 200 220 180 220H86C70 220 62 212 60 196Z" fill="#c49a78" />
      <path d="M98 214C92 178 112 158 138 164" fill="none" stroke="#a98163" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="222" cy="64" rx="12" ry="47" transform="rotate(4 222 64)" fill="#c49a78" />
      <ellipse cx="222" cy="66" rx="5" ry="33" transform="rotate(4 222 66)" fill="#eab8a6" />
      <path d="M182 128C182 104 204 96 224 100C246 104 256 122 254 138C252 156 232 164 212 162C194 160 182 148 182 128Z" fill="#c49a78" />
      <circle cx="226" cy="124" r="5" fill={INK} />
      <path d="M247 128L256 131L249 138Z" fill="#e4503a" />
      <rect x="112" y="205" width="66" height="15" rx="7.5" fill="#dcbb9f" />
      <rect x="180" y="205" width="40" height="15" rx="7.5" fill="#dcbb9f" />
    </g>
  );
}

function BirdShape() {
  return (
    <g>
      <path d="M124 150L92 238L118 236L156 164Z" fill="#2f6b8a" />
      <rect x="50" y="184" width="200" height="11" rx="5.5" fill="#8a5b3c" />
      <path d="M116 100C112 62 136 36 164 38C194 40 206 66 200 98C196 140 180 182 150 184C124 180 118 138 116 100Z" fill="#4f9fbe" />
      <path d="M120 78C116 56 138 36 164 38C190 40 202 58 201 80C180 94 142 94 120 78Z" fill="#ffd9a0" />
      <path d="M116 104C112 140 118 168 142 176C156 152 152 116 116 104Z" fill="#2f6b8a" />
      <circle cx="176" cy="66" r="5" fill={INK} />
      <path d="M196 64C212 66 214 80 206 90C200 88 194 82 193 76Z" fill="#e4503a" />
      <path d="M146 180V196M162 180V196" stroke="#e4503a" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function TortoiseShape() {
  return (
    <g>
      <path d="M206 176C222 172 226 150 238 140C252 130 274 138 276 154C278 170 262 176 250 180L214 200Z" fill="#a7a566" />
      <circle cx="260" cy="150" r="4.5" fill={INK} />
      <path d="M264 164Q270 165 274 161" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 196L30 206L54 208Z" fill="#a7a566" />
      <rect x="68" y="180" width="34" height="40" rx="13" fill="#a7a566" />
      <rect x="182" y="180" width="34" height="40" rx="13" fill="#a7a566" />
      <path d="M44 194C44 130 88 92 138 92S232 130 232 194Z" fill="#7a5a34" />
      <path d="M112 108H164L178 146L138 168L98 146ZM88 152L126 175V190H62C64 174 74 160 88 152ZM188 152L150 175V190H214C212 174 202 160 188 152Z" fill="#c79a52" />
      <rect x="38" y="186" width="200" height="15" rx="7.5" fill="#5f4526" />
    </g>
  );
}

const shapes = { dog: DogShape, cat: CatShape, rabbit: RabbitShape, bird: BirdShape, tortoise: TortoiseShape };

export function Animal({ id, className }) {
  const Shape = shapes[id];
  return (
    <svg className={className} viewBox="0 0 300 240" aria-hidden="true">
      <Shape />
    </svg>
  );
}

import type { ReactNode } from 'react';
import type { Product } from '@/lib/firebase';
import type { Stage } from '@/lib/traceability';

const INK = '#173f33';
const GREEN = '#235a49';
const PAPER = '#fffdf5';

export interface ProductTheme {
  // Customer ko dikhne wali category. Na ho to product ki apni category dikhti hai.
  label?: string;
  hero: string; // upar ka coloured hissa
  tint: string; // table ke label column ka halka shade
  art: ReactNode;
}

function Leaf({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 12C-12 4 -10 -10 0 -16C10 -10 12 4 0 12Z" fill="#7fb069" />
      <path d="M0 16V-6" />
    </g>
  );
}

function Steam() {
  return <path d="M48 40C43 34 53 29 48 21M72 40C67 34 77 29 72 21" />;
}

function Bowl({ fill, lumpy, children }: { fill: string; lumpy?: boolean; children?: ReactNode }) {
  return (
    <>
      <path
        d={
          lumpy
            ? 'M17 98C15 82 27 79 32 72C37 60 51 64 60 55C69 64 83 60 88 72C93 79 105 82 103 98Z'
            : 'M18 98C28 74 44 56 60 56S92 74 102 98Z'
        }
        fill={fill}
      />
      {children}
      <path d="M12 96H108C108 128 88 148 60 148S12 128 12 96Z" fill={PAPER} />
      <path d="M23 110H97" stroke={GREEN} strokeWidth={6} />
      <path d="M42 150H78" />
    </>
  );
}

function Jar({ fill, children }: { fill: string; children: ReactNode }) {
  return (
    <>
      <rect x="18" y="42" width="84" height="108" rx="18" fill={fill} />
      <rect x="18" y="70" width="84" height="50" fill={PAPER} />
      {children}
      <rect x="24" y="20" width="72" height="23" rx="6" fill={GREEN} />
      <path d="M30 55V61M30 128V134" stroke={PAPER} strokeWidth={5} />
    </>
  );
}

const PLATE = <path d="M8 134H112L99 150H21Z" fill={PAPER} />;

function Biscuits({ fill, children }: { fill: string; children: (x: number, y: number) => ReactNode }) {
  return (
    <>
      {[
        [38, 110],
        [82, 110],
        [60, 78],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="24" fill={fill} />
          {children(x, y)}
        </g>
      ))}
      {PLATE}
    </>
  );
}

const SEEDS = [
  [42, 84], [54, 72], [66, 74], [78, 86], [60, 88], [48, 92], [72, 93], [33, 91], [88, 92],
];

const dots = (points: number[][], fill: string, r = 2.6) =>
  points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} stroke="none" />);

const SWEET = { label: 'Sweets', hero: '#f6b9bd', tint: '#fde9ea' };
const SNACK = { label: 'Snacks', hero: '#f8b873', tint: '#fdecd8' };
const HONEY = { label: 'Honey', hero: '#f9c45e', tint: '#fdf0d2' };
const SEED = { label: 'Seeds', hero: '#c9dba0', tint: '#f0f6e1' };
const SPICE = { label: 'Spices', hero: '#f7ae5d', tint: '#fdebd5' };
const SUGAR = { label: 'Jaggery and sugar', hero: '#e3b98f', tint: '#f8ebdf' };
const WELLNESS = { hero: '#bddc9d', tint: '#ebf5de' };

const OIL: ProductTheme = {
  hero: '#f5c542',
  tint: '#fdf1c8',
  art: (
    <>
      <path d="M50 24V42C50 56 26 60 26 82V140a12 12 0 0 0 12 12H82a12 12 0 0 0 12-12V82C94 60 70 56 70 42V24Z" fill={PAPER} />
      <path d="M27.5 84C38 77 50 90 61 84S84 79 92.5 84V140a10.5 10.5 0 0 1-10.5 10.5H38A10.5 10.5 0 0 1 27.5 140Z" fill="#dd9a12" stroke="none" />
      <rect x="26" y="98" width="68" height="36" fill={PAPER} />
      <Leaf x={60} y={118} scale={0.75} />
      <rect x="45" y="7" width="30" height="18" rx="4" fill={GREEN} />
      <path d="M36 76C38 72 42 69 46 66" opacity={0.35} />
    </>
  ),
};

const GHEE: ProductTheme = {
  hero: '#ffdf85',
  tint: '#fff4d3',
  art: (
    <Jar fill="#f2ae2b">
      <path d="M60 78C68 88 72 93 72 99a12 12 0 0 1-24 0C48 93 52 88 60 78Z" fill="#f2ae2b" />
    </Jar>
  ),
};

const ATTA: ProductTheme = {
  hero: '#eccb9f',
  tint: '#f9eddd',
  art: (
    <>
      <path d="M26 42C17 72 15 112 24 150H96C105 112 103 72 94 42Z" fill={PAPER} />
      <rect x="22" y="22" width="76" height="21" rx="5" fill={GREEN} />
      <path d="M32 32H88" stroke={PAPER} strokeDasharray="5 6" />
      <path d="M60 138V74" />
      {[112, 97, 82].map((y) => (
        <g key={y} fill="#e3a63a">
          <ellipse cx="50" cy={y} rx="6" ry="10" transform={`rotate(-32 50 ${y})`} />
          <ellipse cx="70" cy={y} rx="6" ry="10" transform={`rotate(32 70 ${y})`} />
        </g>
      ))}
      <ellipse cx="60" cy="66" rx="6" ry="11" fill="#e3a63a" />
    </>
  ),
};

const GIFT: ProductTheme = {
  hero: '#f4ab93',
  tint: '#fde5dd',
  art: (
    <>
      <rect x="18" y="80" width="84" height="70" rx="5" fill={PAPER} />
      <rect x="11" y="58" width="98" height="24" rx="5" fill="#d9583b" />
      <rect x="51" y="58" width="18" height="92" fill={GREEN} />
      <path d="M60 57C44 58 28 52 31 38C34 26 54 34 60 57Z" fill={GREEN} />
      <path d="M60 57C76 58 92 52 89 38C86 26 66 34 60 57Z" fill={GREEN} />
    </>
  ),
};

const DEFAULT: ProductTheme = {
  ...WELLNESS,
  art: (
    <>
      <Leaf x={44} y={66} scale={1.5} />
      <Leaf x={78} y={62} scale={1.7} />
      <path d="M12 96H108C108 128 88 148 60 148S12 128 12 96Z" fill={PAPER} />
      <path d="M23 110H97" stroke={GREEN} strokeWidth={6} />
      <path d="M42 150H78" />
    </>
  ),
};

// Product ke NAAM se pehchaan, kyunki category me "Others" / "Gifting" ke andar
// halwa, laddu, achaar, shahad sab ek saath hain. Upar wala rule pehle lagta hai:
// "Ghee Cinnamon Jaggery Bites" ko sweets banna hai, ghee ya jaggery nahi.
const RULES: [RegExp, ProductTheme][] = [
  [/gift\s*box/i, GIFT],
  [
    /halwa/i,
    {
      ...SWEET,
      art: (
        <>
          <Steam />
          <Bowl fill="#dd9136" lumpy>
            <g strokeWidth={2}>
              <ellipse cx="46" cy="78" rx="4" ry="8" transform="rotate(50 46 78)" fill="#fff1d6" />
              <ellipse cx="72" cy="74" rx="4" ry="8" transform="rotate(-40 72 74)" fill="#fff1d6" />
              <ellipse cx="60" cy="87" rx="3.5" ry="6" transform="rotate(80 60 87)" fill="#8cba66" />
              <ellipse cx="85" cy="86" rx="3.5" ry="6" transform="rotate(20 85 86)" fill="#8cba66" />
              <ellipse cx="33" cy="87" rx="3.5" ry="6" transform="rotate(-20 33 87)" fill="#8cba66" />
            </g>
          </Bowl>
        </>
      ),
    },
  ],
  [
    /laddu|laddoo|ladoo/i,
    {
      ...SWEET,
      art: (
        <Biscuits fill="#efa035">
          {(x, y) => (
            <>
              {dots([[x - 9, y - 7], [x + 3, y - 12], [x + 11, y - 1], [x - 2, y + 2], [x - 12, y + 6], [x + 6, y + 11]], '#b96a12')}
              <path d={`M${x - 3} ${y - 18}L${x + 5} ${y - 16}`} stroke="#8cba66" strokeWidth={5} />
            </>
          )}
        </Biscuits>
      ),
    },
  ],
  [
    /thekua/i,
    {
      ...SWEET,
      art: (
        <Biscuits fill="#cf8743">
          {(x, y) => (
            <path
              d={`M${x} ${y - 15}V${y + 15}M${x - 11} ${y - 7}L${x} ${y}L${x + 11} ${y - 7}M${x - 11} ${y + 4}L${x} ${y + 11}L${x + 11} ${y + 4}`}
              strokeWidth={2.2}
            />
          )}
        </Biscuits>
      ),
    },
  ],
  [
    /\bpaa?k\b|barfi|bites/i,
    {
      ...SWEET,
      art: (
        <>
          {[
            [14, 94],
            [64, 94],
            [39, 54],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="42" height="40" rx="5" fill="#d9964a" />
              <path d={`M${x} ${y + 13}H${x + 42}`} />
              {dots([[x + 11, y + 22], [x + 30, y + 24], [x + 20, y + 31]], '#fff1d6', 3)}
              {dots([[x + 13, y + 7], [x + 27, y + 7]], '#6f9f4a', 2.8)}
            </g>
          ))}
          {PLATE}
        </>
      ),
    },
  ],
  [
    /chakli/i,
    {
      ...SNACK,
      art: (
        <>
          {[
            { stroke: INK, strokeWidth: 16 },
            { stroke: '#e2a03f', strokeWidth: 10 },
            { stroke: '#a8671a', strokeWidth: 3, strokeDasharray: '0.1 7' },
          ].map((line, i) => (
            <path key={i} {...line} d="M58 109a8 8 0 0 1 16 0a16 16 0 0 1-32 0a24 24 0 0 1 48 0a32 32 0 0 1-64 0a40 40 0 0 1 40-40" />
          ))}
        </>
      ),
    },
  ],
  [
    /mathri/i,
    {
      ...SNACK,
      art: (
        <Biscuits fill="#eec074">
          {(x, y) => dots([[x, y], [x - 10, y - 5], [x + 10, y - 5], [x - 6, y + 9], [x + 6, y + 9], [x, y - 12]], '#a8671a', 2.4)}
        </Biscuits>
      ),
    },
  ],
  [
    /chivda|namkeen|\bsev\b|mixture/i,
    {
      ...SNACK,
      art: (
        <Bowl fill="#eec074" lumpy>
          <g strokeWidth={2}>
            <ellipse cx="44" cy="80" rx="7" ry="4" transform="rotate(-25 44 80)" fill={PAPER} />
            <ellipse cx="74" cy="76" rx="7" ry="4" transform="rotate(30 74 76)" fill={PAPER} />
            <ellipse cx="60" cy="69" rx="6" ry="4" fill="#cf8743" />
            <ellipse cx="59" cy="89" rx="6" ry="4" transform="rotate(15 59 89)" fill="#cf8743" />
            <ellipse cx="86" cy="89" rx="6" ry="4" transform="rotate(-20 86 89)" fill="#8cba66" />
            <ellipse cx="32" cy="90" rx="6" ry="4" transform="rotate(20 32 90)" fill="#8cba66" />
          </g>
        </Bowl>
      ),
    },
  ],
  [
    /pickle|achaa?r/i,
    {
      label: 'Pickle',
      hero: '#d3df86',
      tint: '#f4f8dd',
      art: (
        <Jar fill="#93ab3d">
          <path d="M44 84C44 102 60 112 80 106C70 102 60 96 57 82C54 77 46 78 44 84Z" fill="#5f9a3c" />
          <path d="M50 79C50 75 47 74 44 74" />
        </Jar>
      ),
    },
  ],
  [
    /honey/i,
    {
      ...HONEY,
      art: (
        <Jar fill="#e0900f">
          <g fill="#f5b73a" strokeWidth={2.5}>
            <path d="M60 74L69 79V89L60 94L51 89V79Z" />
            <path d="M51 89L60 94V104L51 109L42 104V94Z" />
            <path d="M69 89L78 94V104L69 109L60 104V94Z" />
          </g>
        </Jar>
      ),
    },
  ],
  [/\boil\b/i, OIL],
  [/\bghee\b/i, GHEE],
  [/\ba+tt?a\b/i, ATTA],
  [
    /pumpkin seed/i,
    {
      ...SEED,
      art: (
        <Bowl fill="#8fae5a">
          {SEEDS.map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="3.5" ry="6.5" transform={`rotate(${i * 47} ${x} ${y})`} fill="#d5e2a8" strokeWidth={2} />
          ))}
        </Bowl>
      ),
    },
  ],
  [/seeds?\b/i, { ...SEED, art: <Bowl fill="#5a5149">{dots(SEEDS, '#d8cdbd')}</Bowl> }],
  [
    /latte/i,
    {
      ...WELLNESS,
      hero: '#f9cf6a',
      tint: '#fdf2d5',
      art: (
        <>
          <Steam />
          <path d="M82 86H92a13 13 0 0 1 13 13v12a13 13 0 0 1-13 13H82" strokeWidth={9} />
          <path d="M82 86H92a13 13 0 0 1 13 13v12a13 13 0 0 1-13 13H82" stroke={PAPER} />
          <path d="M18 72C22 58 34 64 42 58S62 60 68 60 82 62 82 72Z" fill="#f2b632" />
          <path d="M16 70H84V138a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12Z" fill={PAPER} />
          <path d="M16 96H84V122H16Z" fill="#f2b632" />
        </>
      ),
    },
  ],
  [
    /saffron|kesar/i,
    {
      ...SPICE,
      art: (
        <Jar fill="#f3d9a6">
          <path d="M46 106C50 96 45 90 51 79M60 108C58 97 64 91 60 77M74 106C70 96 75 90 69 79" stroke="#cf3a1e" strokeWidth={5} />
        </Jar>
      ),
    },
  ],
  [/turmeric|haldi|masala/i, { ...SPICE, art: <Bowl fill="#eda41c" /> }],
  [/jaggery|\bgur\b|sugar/i, { ...SUGAR, art: <Bowl fill="#b8743a">{dots(SEEDS, '#e0a871', 2)}</Bowl> }],
  [/kha+nd/i, { ...SUGAR, art: <Bowl fill="#efd9a8">{dots(SEEDS, '#c79a55', 2)}</Bowl> }],
  [
    /gulkand/i,
    {
      hero: '#f3b3c3',
      tint: '#fde8ee',
      art: (
        <Jar fill="#b93a5c">
          <circle cx="60" cy="95" r="17" fill="#e57391" />
          <path d="M60 95a4 4 0 0 1 8 0a8 8 0 0 1-16 0a11 11 0 0 1 11-11" strokeWidth={2.5} />
        </Jar>
      ),
    },
  ],
  [
    /prash/i,
    {
      ...WELLNESS,
      art: (
        <Jar fill="#6f4126">
          <circle cx="60" cy="97" r="15" fill="#c3d766" />
          <path d="M60 82V112M52 85C48 92 48 102 52 109M68 85C72 92 72 102 68 109" strokeWidth={2} />
        </Jar>
      ),
    },
  ],
  [
    /sattu|health mix/i,
    {
      ...WELLNESS,
      art: (
        <Bowl fill="#d9bb84">
          <Leaf x={60} y={80} scale={0.85} />
        </Bowl>
      ),
    },
  ],
  [
    /gond/i,
    {
      ...WELLNESS,
      art: (
        <Bowl fill="#ecd3a0" lumpy>
          <path d="M40 92L46 78L56 84L54 94ZM58 78L68 66L78 76L70 86ZM74 94L82 82L92 90L88 96Z" fill="#f8ebcd" strokeWidth={2} />
        </Bowl>
      ),
    },
  ],
];

// Naam se kuch na mile to category ka default.
const BY_CATEGORY: Record<string, ProductTheme> = { oil: OIL, ghee: GHEE, atta: ATTA, gifting: GIFT };

export function themeFor(product: Product): ProductTheme {
  const byName = RULES.find(([pattern]) => pattern.test(product.productName ?? ''));
  return byName?.[1] ?? BY_CATEGORY[(product.category ?? '').trim().toLowerCase()] ?? DEFAULT;
}

export function ProductArt({ theme, className }: { theme: ProductTheme; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 158"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {theme.art}
    </svg>
  );
}

const STAGE_ICONS: Record<Stage, ReactNode> = {
  manufactured: (
    <>
      <rect x="42" y="10" width="9" height="28" fill="#d9583b" />
      <path d="M8 54V30L22 21V30L36 21V30H56V54Z" fill={PAPER} />
      <path d="M16 39H22M30 39H36M44 39H50" />
      <rect x="27" y="45" width="10" height="9" fill={GREEN} />
    </>
  ),
  imported: (
    <>
      <rect x="17" y="27" width="13" height="12" fill="#f5c542" />
      <rect x="30" y="27" width="13" height="12" fill="#d9583b" />
      <rect x="23" y="15" width="13" height="12" fill={PAPER} />
      <path d="M7 39H57L50 53H15Z" fill={GREEN} />
      <path d="M8 58C12 55 16 61 20 58S28 55 32 58 40 61 44 58 52 55 56 58" />
    </>
  ),
  packed: (
    <>
      <path d="M10 24L32 14L54 24V46L32 56L10 46Z" fill="#e3b27a" />
      <path d="M10 24L32 34L54 24M32 34V56" />
      <path d="M21 19L43 29V37" stroke={PAPER} strokeWidth={5} />
    </>
  ),
};

export function StageIcon({ stage, className }: { stage: Stage; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke={INK}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {STAGE_ICONS[stage]}
    </svg>
  );
}

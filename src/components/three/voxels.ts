/**
 * Voxel shapes for the “building blocks” 3D system.
 * Every sculpture is a list of unit cubes; scenes morph between shapes cube-by-cube.
 */

export const COLORS = {
  b: "#1B78B3", // FE blue (official)
  g: "#239847", // FE green (official)
  n: "#0c1e31", // ink
  l: "#9cc6e6", // light blue
  s: "#cfd8e3", // slate
  y: "#c9a24a", // gold (Sovereign Gold Bonds only)
} as const;

export type ColorKey = keyof typeof COLORS;
export type Voxel = { x: number; y: number; z: number; c: ColorKey };
export type Shape = Voxel[];

type CellSpec = { color: ColorKey; depth?: number; front?: number };

/**
 * Builds a shape from rows of characters (top row first). Characters map to colours;
 * `depth` stacks cubes backwards, `front` pushes cubes towards the viewer (for embossed details).
 */
export function fromBitmap(rows: string[], spec: Record<string, CellSpec>, defaultDepth = 2): Shape {
  const out: Shape = [];
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  rows.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const s = spec[ch];
      if (!s) return;
      const depth = s.depth ?? defaultDepth;
      for (let d = 0; d < depth; d++) {
        out.push({ x: c - (w - 1) / 2, y: h - 1 - r, z: -d + (s.front ?? 0), c: s.color });
      }
    });
  });
  return out;
}

/* ------------------------------------------------------------------ */
/* FE logo — sampled from the official logo geometry (22 × 15 grid)    */
/* ------------------------------------------------------------------ */
const F_POLY = [[0, 0], [111, 0], [111, 30], [38, 30], [38, 66], [96, 66], [96, 95], [38, 95], [38, 156], [0, 156]];
const E_POLY = [[111, 0], [223, 0], [223, 30], [148, 30], [148, 62], [207, 62], [207, 95], [148, 95], [148, 126], [223, 126], [223, 156], [111, 156]];

function inside(poly: number[][], x: number, y: number) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export function feLogoShape(cols = 22, rows = 15): Shape {
  const cw = 223 / cols;
  const ch = 156 / rows;
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = "";
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) * cw;
      const y = (r + 0.5) * ch;
      line += inside(F_POLY, x, y) ? "b" : inside(E_POLY, x, y) ? "g" : ".";
    }
    lines.push(line);
  }
  return fromBitmap(lines, { b: { color: "b" }, g: { color: "g" } });
}

/** Four bars, one per membership milestone (NSE CM 1995, BSE CM 2005, NSE F&O 2006, CDSL DP), on a baseline. */
export function milestoneChartShape(): Shape {
  const heights = [6, 9, 12, 15];
  const colors: ColorKey[] = ["b", "b", "b", "g"];
  const width = 22;
  const rows: string[] = [];
  for (let r = 15; r >= 1; r--) {
    let line = "";
    for (let c = 0; c < width; c++) {
      const bar = Math.floor((c - 1) / 5);
      const inBar = c >= 1 && (c - 1) % 5 < 4 && bar < 4;
      line += inBar && heights[bar] >= r ? (colors[bar] === "g" ? "g" : "b") : ".";
    }
    rows.push(line);
  }
  rows.push("s".repeat(width)); // baseline
  return fromBitmap(rows, { b: { color: "b" }, g: { color: "g" }, s: { color: "s" } });
}

/* ------------------------------------------------------------------ */
/* Inner-page sculptures                                               */
/* ------------------------------------------------------------------ */
const DIGITS: Record<string, string[]> = {
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "0": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
};

/** Milestone years from the About timeline, ending on the FE logo (“today”). */
export const TIMELINE_YEARS = ["1995", "2005", "2006", "2016", "2022"] as const;

/** “1995” in a 5 × 7 pixel face: 19 in FE blue, 95 in FE green. */
export function yearShape(year = "1995"): Shape {
  const rows: string[] = Array.from({ length: 7 }, () => "");
  [...year].forEach((d, i) => {
    const key = i < 2 ? "b" : "g";
    DIGITS[d].forEach((line, r) => {
      rows[r] += line.replace(/#/g, key) + (i < year.length - 1 ? "." : "");
    });
  });
  return fromBitmap(rows, { b: { color: "b" }, g: { color: "g" } });
}

/** A short run of candlesticks: bodies are 3 wide, wicks 1 wide. */
export function candlesShape(): Shape {
  const candles = [
    { low: 1, open: 3, close: 7, high: 9, up: true },
    { low: 4, open: 8, close: 5, high: 10, up: false },
    { low: 4, open: 6, close: 11, high: 12, up: true },
    { low: 8, open: 12, close: 9, high: 13, up: false },
    { low: 8, open: 10, close: 15, high: 17, up: true },
  ];
  const width = candles.length * 5 - 1;
  const height = 17;
  const grid: string[][] = Array.from({ length: height }, () => Array(width).fill("."));
  candles.forEach((k, i) => {
    const x0 = i * 5;
    const lo = Math.min(k.open, k.close);
    const hi = Math.max(k.open, k.close);
    const key = k.up ? "g" : "b";
    for (let y = k.low; y <= k.high; y++) {
      const row = height - y;
      if (y >= lo && y <= hi) {
        grid[row][x0] = grid[row][x0 + 1] = grid[row][x0 + 2] = key;
      } else {
        grid[row][x0 + 1] = "w";
      }
    }
  });
  return fromBitmap(
    grid.map((r) => r.join("")),
    { g: { color: "g" }, b: { color: "b" }, w: { color: "n", depth: 1 } },
  );
}

/** Shield with an embossed check mark. */
export function shieldShape(): Shape {
  const rows = [
    "..###########..",
    ".#############.",
    "###############",
    "###############",
    "###########gg##",
    "##########gg###",
    "#########gg####",
    "##gg####gg#####",
    "###gg##gg######",
    ".###gggg######.",
    ".####gg#######.",
    "..###########..",
    "...#########...",
    "....#######....",
    ".....#####.....",
    "......###......",
    ".......#.......",
  ];
  return fromBitmap(rows, { "#": { color: "b" }, g: { color: "g", depth: 3, front: 1 } });
}

/** Map pin with a green marker in its centre. */
export function pinShape(): Shape {
  const rows = [
    "....#####....",
    "..#########..",
    ".###########.",
    ".####...####.",
    "####.ggg.####",
    "####.ggg.####",
    "####.ggg.####",
    ".####...####.",
    ".###########.",
    "..#########..",
    "...#######...",
    "....#####....",
    ".....###.....",
    ".....###.....",
    "......#......",
  ];
  return fromBitmap(rows, { "#": { color: "b" }, g: { color: "g", depth: 1, front: 1 } });
}

/* ------------------------------------------------------------------ */
/* Page sculptures: one simple, readable object per page topic          */
/* ------------------------------------------------------------------ */

const STD = { "#": { color: "b" as ColorKey }, b: { color: "b" as ColorKey }, g: { color: "g" as ColorKey }, l: { color: "l" as ColorKey }, n: { color: "n" as ColorKey }, s: { color: "s" as ColorKey }, y: { color: "y" as ColorKey } };
const EMBOSS = (c: ColorKey) => ({ color: c, depth: 1, front: 1 });

/** Document with a folded corner, text lines and a green signature line. */
export function docShape(): Shape {
  return fromBitmap(
    [
      "lllllllllll....",
      "lllllllllllb...",
      "lllllllllllbb..",
      "lllllllllllbbb.",
      "lllllllllllllll",
      "lnnnnnnnnnnnlll",
      "lllllllllllllll",
      "lnnnnnnnnnnnnnl",
      "lllllllllllllll",
      "lnnnnnnnnnlllll",
      "lllllllllllllll",
      "lnnnnnnnnnnnnnl",
      "lllllllllllllll",
      "lllllllllgggggl",
      "lllllllllllllll",
    ],
    { ...STD, n: EMBOSS("b"), g: EMBOSS("g") },
  );
}

/** Balance scale: fairness for the investor charter. */
export function scaleShape(): Shape {
  return fromBitmap(
    [
      ".......g.......",
      "......ggg......",
      "bbbbbbbbbbbbbbb",
      ".b.....n.....b.",
      ".b.....n.....b.",
      "b.b....n....b.b",
      "b..b...n...b..b",
      "ggggg..n..ggggg",
      ".ggg...n...ggg.",
      ".......n.......",
      ".......n.......",
      ".......n.......",
      "....nnnnnnn....",
      "...bbbbbbbbb...",
    ],
    { ...STD, b: { color: "b", depth: 1 } },
  );
}

/** Warning triangle with an exclamation mark. */
export function alertShape(): Shape {
  return fromBitmap(
    [
      "........b........",
      ".......bbb.......",
      "......bbbbb......",
      "......bbnbb......",
      ".....bbbnbbb.....",
      "....bbbbnbbbb....",
      "....bbbbnbbbb....",
      "...bbbbbnbbbbb...",
      "..bbbbbbbbbbbbb..",
      "..bbbbbbnbbbbbb..",
      ".bbbbbbbbbbbbbbb.",
      "ggggggggggggggggg",
    ],
    { ...STD, n: EMBOSS("g") },
  );
}

/** Notification bell. */
export function bellShape(): Shape {
  return fromBitmap(
    [
      "......g......",
      ".....bbb.....",
      "....bbbbb....",
      "...bbbbbbb...",
      "...bbbbbbb...",
      "...bbbbbbb...",
      "..bbbbbbbbb..",
      "..bbbbbbbbb..",
      ".bbbbbbbbbbb.",
      "bbbbbbbbbbbbb",
      "ggggggggggggg",
      ".....ggg.....",
      "......g......",
    ],
    STD,
  );
}

/** Padlock: privacy. */
export function lockShape(): Shape {
  return fromBitmap(
    [
      "...nnnnnnn...",
      "..nn.....nn..",
      "..n.......n..",
      "..n.......n..",
      "..n.......n..",
      "bbbbbbbbbbbbb",
      "bbbbbbbbbbbbb",
      "bbbbbgggbbbbb",
      "bbbbbgggbbbbb",
      "bbbbbbgbbbbbb",
      "bbbbbbgbbbbbb",
      "bbbbbbbbbbbbb",
      "bbbbbbbbbbbbb",
    ],
    { ...STD, n: { color: "s", depth: 1 }, g: EMBOSS("g") },
  );
}

/** A small pyramid of gold bars. */
export function goldShape(): Shape {
  const w = 21;
  const h = 9;
  const grid: string[][] = Array.from({ length: h }, () => Array(w).fill("."));
  const bar = (x0: number, yTop: number) => {
    // 3 rows: narrow top, wider middle, widest base (9 wide)
    [2, 1, 0].forEach((inset, r) => {
      for (let x = x0 + inset; x < x0 + 9 - inset; x++) grid[yTop + r][x] = r === 0 ? "l" : "y";
    });
  };
  bar(6, 0);
  bar(1, 3);
  bar(11, 3);
  bar(1, 6);
  bar(11, 6);
  return fromBitmap(grid.map((r) => r.join("")), { y: { color: "y", depth: 3 }, l: { color: "y", depth: 3 } });
}

/** Rocket: initial public offers. */
export function rocketShape(): Shape {
  return fromBitmap(
    [
      "......b......",
      ".....bbb.....",
      "....bbbbb....",
      "....bbbbb....",
      "....blllb....",
      "....blllb....",
      "....bbbbb....",
      "...bbbbbbb...",
      "..g.bbbbb.g..",
      ".gg.bbbbb.gg.",
      "ggg.bbbbb.ggg",
      "gg...n.n...gg",
      ".....y.y.....",
      "......y......",
    ],
    { ...STD, b: { color: "b", depth: 3 }, l: EMBOSS("l") },
  );
}

/** Safe with a dial: depository services. */
export function vaultShape(): Shape {
  return fromBitmap(
    [
      "bbbbbbbbbbbbbbb",
      "bllllllllllllnb",
      "blllllgggllllnb",
      "bllllgllglllllb",
      "bllllglnglllllb",
      "bllllgllglllllb",
      "blllllgggllllnb",
      "bllllllllllllnb",
      "bbbbbbbbbbbbbbb",
      ".bb.........bb.",
    ],
    { ...STD, b: { color: "b", depth: 3 }, g: EMBOSS("g"), n: EMBOSS("n") },
  );
}

/** Briefcase: portfolio management. */
export function briefcaseShape(): Shape {
  return fromBitmap(
    [
      ".....nnnnn.....",
      ".....n...n.....",
      "bbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbb",
      "ggggggggggggggg",
      "bbbbbbyyybbbbbb",
      "bbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbb",
    ],
    { ...STD, b: { color: "b", depth: 4 }, g: { color: "g", depth: 4, front: 1 }, y: { color: "s", depth: 1, front: 1 }, n: { color: "n", depth: 1 } },
  );
}

/** Percent sign: fee calculator. */
export function percentShape(): Shape {
  return fromBitmap(
    [
      ".gg.......bb",
      "gggg.....bbb",
      "gggg....bbb.",
      ".gg....bbb..",
      "......bbb...",
      ".....bbb....",
      "....bbb.....",
      "...bbb......",
      "..bbb....gg.",
      ".bbb....gggg",
      "bbb.....gggg",
      "bb.......gg.",
    ],
    { ...STD, b: { color: "b", depth: 3 }, g: { color: "g", depth: 3 } },
  );
}

/** Envelope: feedback. */
export function envelopeShape(): Shape {
  return fromBitmap(
    [
      "bbbbbbbbbbbbbbbbb",
      "bgbbbbbbbbbbbbbgb",
      "bbgbbbbbbbbbbbgbb",
      "bbbgbbbbbbbbbgbbb",
      "bbbbgbbbbbbbgbbbb",
      "bbbbbgbbbbbgbbbbb",
      "bbbbbbgggggbbbbbb",
      "bbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbb",
    ],
    { ...STD, g: EMBOSS("g") },
  );
}

/** Bank building: client bank accounts. */
export function bankShape(): Shape {
  return fromBitmap(
    [
      "......gg......",
      "....gggggg....",
      "..gggggggggg..",
      "gggggggggggggg",
      "bbbbbbbbbbbbbb",
      ".ll.ll..ll.ll.",
      ".ll.ll..ll.ll.",
      ".ll.ll..ll.ll.",
      ".ll.ll..ll.ll.",
      ".ll.ll..ll.ll.",
      "bbbbbbbbbbbbbb",
      "nnnnnnnnnnnnnn",
    ],
    { ...STD, l: { color: "l", depth: 2 } },
  );
}

/** ID card: opening an account and KYC. */
export function idCardShape(): Shape {
  return fromBitmap(
    [
      "bbbbbbbbbbbbbbbbb",
      "bllllbbbbbbbbbbbb",
      "bllllbnnnnnnnnnbb",
      "bllllbbbbbbbbbbbb",
      "bllllbnnnnnnbbbbb",
      "bbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbb",
      "ggggggggggggggggg",
      "bbbbbbbbbbbbbbbbb",
    ],
    { ...STD, l: EMBOSS("l"), n: EMBOSS("s") },
  );
}

/** Folder: links and downloads. */
export function folderShape(): Shape {
  return fromBitmap(
    [
      "gggggg..........",
      "ggggggg.........",
      "gggggggggggggggg",
      "glllllllllllllll",
      "bbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbb",
    ],
    { ...STD, b: { color: "b", depth: 3 }, g: { color: "g", depth: 3 }, l: { color: "l", depth: 1, front: 1 } },
  );
}

/** Calendar with published months: monthly complaint data. */
export function calendarShape(): Shape {
  return fromBitmap(
    [
      "..n.......n..",
      "bbbbbbbbbbbbb",
      "bbbbbbbbbbbbb",
      "sssssssssssss",
      "sggsggsggsggs",
      "sssssssssssss",
      "sggsggsggsggs",
      "sssssssssssss",
      "sggsggsllsllz",
      "sssssssssssss",
    ].map((r) => r.replace("z", "s")),
    { ...STD, g: EMBOSS("g"), l: EMBOSS("l"), n: { color: "n", depth: 1, front: 1 } },
  );
}

/** Round badge with a check mark. */
export function checkShape(): Shape {
  return fromBitmap(
    [
      "....bbbbb....",
      "..bbbbbbbbb..",
      ".bbbbbbbbbbb.",
      ".bbbbbbbbggb.",
      "bbbbbbbbggbbb",
      "bbbbbbbggbbbb",
      "bbggbbggbbbbb",
      "bbbggggbbbbbb",
      "bbbbggbbbbbbb",
      ".bbbbbbbbbbb.",
      ".bbbbbbbbbbb.",
      "..bbbbbbbbb..",
      "....bbbbb....",
    ],
    { ...STD, b: { color: "b", depth: 2 }, g: EMBOSS("g") },
  );
}

export type Preset =
  | "fe-chart"
  | "fe"
  | "year"
  | "years"
  | "candles"
  | "shield"
  | "pin"
  | "bars"
  | "doc"
  | "scale"
  | "alert"
  | "bell"
  | "lock"
  | "gold"
  | "rocket"
  | "vault"
  | "briefcase"
  | "percent"
  | "envelope"
  | "bank"
  | "idcard"
  | "folder"
  | "calendar"
  | "check";

export function presetShapes(preset: Preset): Shape[] {
  switch (preset) {
    case "fe-chart":
      return [feLogoShape(), milestoneChartShape()];
    case "fe":
      return [feLogoShape()];
    case "year":
      return [yearShape()];
    case "years":
      return [...TIMELINE_YEARS.map((y) => yearShape(y)), feLogoShape()];
    case "candles":
      return [candlesShape()];
    case "shield":
      return [shieldShape()];
    case "pin":
      return [pinShape()];
    case "bars":
      return [milestoneChartShape()];
    case "doc":
      return [docShape()];
    case "scale":
      return [scaleShape()];
    case "alert":
      return [alertShape()];
    case "bell":
      return [bellShape()];
    case "lock":
      return [lockShape()];
    case "gold":
      return [goldShape()];
    case "rocket":
      return [rocketShape()];
    case "vault":
      return [vaultShape()];
    case "briefcase":
      return [briefcaseShape()];
    case "percent":
      return [percentShape()];
    case "envelope":
      return [envelopeShape()];
    case "bank":
      return [bankShape()];
    case "idcard":
      return [idCardShape()];
    case "folder":
      return [folderShape()];
    case "calendar":
      return [calendarShape()];
    case "check":
      return [checkShape()];
  }
}

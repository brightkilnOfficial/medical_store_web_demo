/**
 * Dependency-free QR Code generator (ISO/IEC 18004), byte mode, error correction
 * level M, versions 1-20. Produces an immutable boolean matrix (row-major) that
 * can be rendered as crisp SVG without any runtime dependency or external service.
 */

interface VersionSpec {
  /** ECC codewords per block. */
  eccPerBlock: number;
  /** Number of blocks in group 1. */
  group1Blocks: number;
  /** Data codewords in each group 1 block. */
  group1Data: number;
  /** Number of blocks in group 2. */
  group2Blocks: number;
  /** Data codewords in each group 2 block. */
  group2Data: number;
}

/** Version 1-20, error correction level M (~15% recovery). */
const VERSIONS: readonly VersionSpec[] = [
  { eccPerBlock: 10, group1Blocks: 1, group1Data: 16, group2Blocks: 0, group2Data: 0 }, // 1
  { eccPerBlock: 16, group1Blocks: 1, group1Data: 28, group2Blocks: 0, group2Data: 0 }, // 2
  { eccPerBlock: 26, group1Blocks: 1, group1Data: 44, group2Blocks: 0, group2Data: 0 }, // 3
  { eccPerBlock: 18, group1Blocks: 2, group1Data: 32, group2Blocks: 0, group2Data: 0 }, // 4
  { eccPerBlock: 24, group1Blocks: 2, group1Data: 43, group2Blocks: 0, group2Data: 0 }, // 5
  { eccPerBlock: 16, group1Blocks: 4, group1Data: 27, group2Blocks: 0, group2Data: 0 }, // 6
  { eccPerBlock: 18, group1Blocks: 4, group1Data: 31, group2Blocks: 0, group2Data: 0 }, // 7
  { eccPerBlock: 22, group1Blocks: 2, group1Data: 38, group2Blocks: 2, group2Data: 39 }, // 8
  { eccPerBlock: 22, group1Blocks: 3, group1Data: 36, group2Blocks: 2, group2Data: 37 }, // 9
  { eccPerBlock: 26, group1Blocks: 4, group1Data: 43, group2Blocks: 1, group2Data: 44 }, // 10
  { eccPerBlock: 30, group1Blocks: 1, group1Data: 50, group2Blocks: 4, group2Data: 51 }, // 11
  { eccPerBlock: 22, group1Blocks: 6, group1Data: 36, group2Blocks: 2, group2Data: 37 }, // 12
  { eccPerBlock: 22, group1Blocks: 8, group1Data: 37, group2Blocks: 1, group2Data: 38 }, // 13
  { eccPerBlock: 24, group1Blocks: 4, group1Data: 40, group2Blocks: 5, group2Data: 41 }, // 14
  { eccPerBlock: 24, group1Blocks: 5, group1Data: 41, group2Blocks: 5, group2Data: 42 }, // 15
  { eccPerBlock: 28, group1Blocks: 7, group1Data: 45, group2Blocks: 3, group2Data: 46 }, // 16
  { eccPerBlock: 28, group1Blocks: 10, group1Data: 46, group2Blocks: 1, group2Data: 47 }, // 17
  { eccPerBlock: 26, group1Blocks: 9, group1Data: 43, group2Blocks: 4, group2Data: 44 }, // 18
  { eccPerBlock: 26, group1Blocks: 3, group1Data: 44, group2Blocks: 11, group2Data: 45 }, // 19
  { eccPerBlock: 26, group1Blocks: 3, group1Data: 41, group2Blocks: 13, group2Data: 42 }, // 20
];

/** Alignment pattern center coordinates (1-based version index). */
const ALIGNMENT_CENTERS: readonly (readonly number[])[] = [
  [], // 1
  [6, 18], // 2
  [6, 22], // 3
  [6, 26], // 4
  [6, 30], // 5
  [6, 34], // 6
  [6, 22, 38], // 7
  [6, 24, 42], // 8
  [6, 26, 46], // 9
  [6, 28, 50], // 10
  [6, 30, 54], // 11
  [6, 32, 58], // 12
  [6, 34, 62], // 13
  [6, 26, 46, 66], // 14
  [6, 26, 48, 70], // 15
  [6, 26, 50, 74], // 16
  [6, 30, 54, 78], // 17
  [6, 30, 56, 82], // 18
  [6, 30, 58, 86], // 19
  [6, 34, 62, 90], // 20
];

const EXP_TABLE = new Uint8Array(512);
const LOG_TABLE = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP_TABLE[i] = x;
    LOG_TABLE[x] = i;
    x <<= 1;
    if (x >= 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP_TABLE[i] = EXP_TABLE[i - 255];
})();

function gfMultiply(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : EXP_TABLE[LOG_TABLE[a] + LOG_TABLE[b]];
}

function rsGenerator(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = EXP_TABLE[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMultiply(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: Uint8Array, degree: number): Uint8Array {
  const generator = rsGenerator(degree);
  const remainder = new Uint8Array(degree);
  for (const byte of data) {
    const factor = byte ^ remainder[0];
    remainder.copyWithin(0, 1);
    remainder[degree - 1] = 0;
    for (let i = 0; i < degree; i++) {
      remainder[i] ^= gfMultiply(generator[i + 1], factor);
    }
  }
  return remainder;
}

class BitBuffer {
  private readonly bytes: number[] = [];
  private bitLength = 0;

  appendBits(value: number, length: number) {
    for (let i = length - 1; i >= 0; i--) {
      if (this.bitLength % 8 === 0) this.bytes.push(0);
      if ((value >>> i) & 1) this.bytes[this.bytes.length - 1] |= 1 << (7 - (this.bitLength % 8));
      this.bitLength++;
    }
  }

  appendBytes(bytes: Uint8Array) {
    for (const byte of bytes) this.appendBits(byte, 8);
  }

  get lengthInBytes(): number {
    return Math.ceil(this.bitLength / 8);
  }

  toUint8Array(): Uint8Array {
    return Uint8Array.from(this.bytes);
  }
}

function dataCapacity(spec: VersionSpec): number {
  return spec.group1Blocks * spec.group1Data + spec.group2Blocks * spec.group2Data;
}

function buildCodewords(text: string, version: number): Uint8Array {
  const spec = VERSIONS[version - 1];
  const bytes = new TextEncoder().encode(text);
  const countBits = version <= 9 ? 8 : 16;
  const capacityBytes = dataCapacity(spec);

  if (bytes.length >= 1 << countBits) {
    throw new Error("QR payload exceeds character count field for this version");
  }
  if (4 + countBits + bytes.length * 8 > capacityBytes * 8) {
    throw new Error("QR payload does not fit in supported versions");
  }

  const bits = new BitBuffer();
  bits.appendBits(0b0100, 4); // Byte mode
  bits.appendBits(bytes.length, countBits);
  bits.appendBytes(bytes);
  bits.appendBits(0, Math.min(4, capacityBytes * 8 - bits.lengthInBytes * 8));
  while (bits.lengthInBytes < capacityBytes) {
    bits.appendBits(bits.lengthInBytes % 2 === 0 ? 0xec : 0x11, 8);
  }

  const data = bits.toUint8Array();
  const blocks: Uint8Array[] = [];
  const eccBlocks: Uint8Array[] = [];
  let offset = 0;
  for (let i = 0; i < spec.group1Blocks + spec.group2Blocks; i++) {
    const size = i < spec.group1Blocks ? spec.group1Data : spec.group2Data;
    const block = data.subarray(offset, offset + size);
    offset += size;
    blocks.push(block);
    eccBlocks.push(rsRemainder(block, spec.eccPerBlock));
  }

  const maxDataLength = Math.max(...blocks.map((b) => b.length));
  const interleaved: number[] = [];
  for (let i = 0; i < maxDataLength; i++) {
    for (const block of blocks) if (i < block.length) interleaved.push(block[i]);
  }
  for (let i = 0; i < spec.eccPerBlock; i++) {
    for (const ecc of eccBlocks) interleaved.push(ecc[i]);
  }
  return Uint8Array.from(interleaved);
}

function bitLength(value: number): number {
  return value === 0 ? 0 : Math.floor(Math.log2(value)) + 1;
}

function formatBits(mask: number): number {
  // Error correction level M has 5-bit format indicator 00.
  const data = (0b00 << 3) | mask;
  let remainder = data << 10;
  while (bitLength(remainder) >= 11) {
    remainder ^= 0x537 << (bitLength(remainder) - 11);
  }
  return ((data << 10) | remainder) ^ 0x5412;
}

function versionBits(version: number): number {
  let remainder = version << 12;
  while (bitLength(remainder) >= 13) {
    remainder ^= 0x1f25 << (bitLength(remainder) - 13);
  }
  return (version << 12) | remainder;
}

function maskCondition(mask: number, x: number, y: number): boolean {
  switch (mask) {
    case 0:
      return (x + y) % 2 === 0;
    case 1:
      return y % 2 === 0;
    case 2:
      return x % 3 === 0;
    case 3:
      return (x + y) % 3 === 0;
    case 4:
      return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
    case 5:
      return ((x * y) % 2) + ((x * y) % 3) === 0;
    case 6:
      return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0;
    case 7:
      return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0;
    default:
      throw new Error(`Invalid QR mask: ${mask}`);
  }
}

function createBaseMatrix(version: number): {
  modules: boolean[][];
  isFunction: boolean[][];
} {
  const size = version * 4 + 17;
  const modules: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const isFunction: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false),
  );

  function setFunction(x: number, y: number, dark: boolean) {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    modules[y][x] = dark;
    isFunction[y][x] = true;
  }

  // Finder patterns and separators.
  for (const [cx, cy] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setFunction(cx + dx, cy + dy, dist !== 2 && dist !== 4);
      }
    }
  }

  // Timing patterns.
  for (let i = 8; i < size - 8; i++) {
    setFunction(i, 6, i % 2 === 0);
    setFunction(6, i, i % 2 === 0);
  }

  // Alignment patterns (skip positions overlapping finder patterns).
  const centers = ALIGNMENT_CENTERS[version - 1];
  for (const cy of centers) {
    for (const cx of centers) {
      if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) {
        continue;
      }
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunction(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }
  }

  // Reserve format information areas.
  for (let i = 0; i < 9; i++) {
    if (!isFunction[8][i]) setFunction(i, 8, false);
    if (!isFunction[i][8]) setFunction(8, i, false);
  }
  for (let i = 0; i < 8; i++) {
    if (!isFunction[8][size - 1 - i]) setFunction(size - 1 - i, 8, false);
    if (!isFunction[size - 1 - i][8]) setFunction(8, size - 1 - i, false);
  }

  // Dark module.
  setFunction(8, size - 8, true);

  // Version information (version >= 7).
  if (version >= 7) {
    const bits = versionBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = ((bits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunction(a, b, bit);
      setFunction(b, a, bit);
    }
  }

  return { modules, isFunction };
}

function placeFormatInfo(modules: boolean[][], mask: number) {
  const size = modules.length;
  const bits = formatBits(mask);
  const bit = (i: number) => ((bits >>> i) & 1) === 1;

  for (let i = 0; i <= 5; i++) modules[i][8] = bit(i);
  modules[7][8] = bit(6);
  modules[8][8] = bit(7);
  modules[8][7] = bit(8);
  for (let i = 9; i < 15; i++) modules[8][14 - i] = bit(i);

  for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = bit(i);
  for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = bit(i);
  modules[size - 8][8] = true;
}

function applyDataAndMask(
  base: { modules: boolean[][]; isFunction: boolean[][] },
  codewords: Uint8Array,
  mask: number,
): boolean[][] {
  const { modules, isFunction } = base;
  const size = modules.length;
  let bitIndex = 0;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      // Vertical direction alternates per column pair, starting upwards at bottom-right.
      const upward = ((right + 1) & 2) === 0;
      const y = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        if (!isFunction[y][x]) {
          let dark = false;
          if (bitIndex < codewords.length * 8) {
            dark = ((codewords[Math.floor(bitIndex / 8)] >>> (7 - (bitIndex % 8))) & 1) === 1;
          }
          bitIndex++;
          if (maskCondition(mask, x, y)) dark = !dark;
          modules[y][x] = dark;
        }
      }
    }
  }

  placeFormatInfo(modules, mask);
  return modules;
}

function penaltyScore(modules: boolean[][]): number {
  const size = modules.length;
  let penalty = 0;

  // Rule 1: adjacent modules in a row/column with the same color.
  for (const line of [...modules, ...Array.from({ length: size }, (_, x) => modules.map((row) => row[x]))]) {
    let run = 1;
    for (let i = 1; i < size; i++) {
      if (line[i] === line[i - 1]) {
        run++;
      } else {
        if (run >= 5) penalty += 3 + (run - 5);
        run = 1;
      }
    }
    if (run >= 5) penalty += 3 + (run - 5);
  }

  // Rule 2: 2x2 blocks of the same color.
  for (let y = 0; y < size - 1; y++) {
    for (let x = 0; x < size - 1; x++) {
      const c = modules[y][x];
      if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: finder-like patterns 10111010000 / 00001011101.
  const patternA = [true, false, true, true, true, false, true, false, false, false, false];
  const patternB = [false, false, false, false, true, false, true, true, true, false, true];
  const matchesPattern = (line: boolean[], start: number, pattern: boolean[]) =>
    pattern.every((bit, i) => line[start + i] === bit);
  for (const line of [...modules, ...Array.from({ length: size }, (_, x) => modules.map((row) => row[x]))]) {
    for (let i = 0; i <= size - 11; i++) {
      if (matchesPattern(line, i, patternA) || matchesPattern(line, i, patternB)) penalty += 40;
    }
  }

  // Rule 4: deviation from 50% dark modules.
  let dark = 0;
  for (const row of modules) for (const cell of row) if (cell) dark++;
  const percent = (dark * 100) / (size * size);
  penalty += 10 * Math.floor(Math.abs(percent - 50) / 5);

  return penalty;
}

/** Returns the QR matrix (row-major boolean[][]) for the given text. */
export function generateQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  if (bytes.length === 0) throw new Error("QR payload must not be empty");

  let version = 0;
  for (let v = 1; v <= VERSIONS.length; v++) {
    const countBits = v <= 9 ? 8 : 16;
    if (4 + countBits + bytes.length * 8 <= dataCapacity(VERSIONS[v - 1]) * 8) {
      version = v;
      break;
    }
  }
  if (version === 0) throw new Error("QR payload is too long for supported versions");

  const codewords = buildCodewords(text, version);
  const base = createBaseMatrix(version);

  let bestMask = 0;
  let bestScore = Infinity;
  let bestMatrix: boolean[][] | undefined;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = applyDataAndMask(
      { modules: base.modules.map((row) => [...row]), isFunction: base.isFunction },
      codewords,
      mask,
    );
    const score = penaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMask = mask;
      bestMatrix = candidate;
    }
  }

  return bestMatrix ?? applyDataAndMask(base, codewords, bestMask);
}

/** Builds an SVG path string for dark modules, including the required quiet zone. */
export function buildQrSvgPath(matrix: boolean[][], quietZone = 4): {
  path: string;
  viewBoxSize: number;
} {
  const size = matrix.length;
  const viewBoxSize = size + quietZone * 2;
  const parts: string[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (matrix[y][x]) {
        parts.push(`M${x + quietZone} ${y + quietZone}h1v1h-1z`);
      }
    }
  }
  return { path: parts.join(""), viewBoxSize };
}

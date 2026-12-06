/**
 * Deterministic temporary/invalid PDF417 vector path following:
 * 1. PDF417 (ISO/IEC 15438) stacked 2D barcode structure
 *    (17-module start pattern 81111113, 14 stacked rows of 17-module 4-bar/4-space codewords,
 *    and 18-module stop pattern 711311121).
 */

const buildPdf417Path = (): string => {
  const rows = 14;
  const rowHeight = 2;
  const totalHeight = rows * rowHeight;
  const cmds: string[] = [];

  const appendRuns = (runs: number[], xStart: number, y: number, h: number): number => {
    let x = xStart;
    for (let i = 0; i < runs.length; i++) {
      const w = runs[i];
      if (i % 2 === 0) {
        cmds.push(`M${x} ${y}h${w}v${h}h-${w}z`);
      }
      x += w;
    }
    return x;
  };

  // PDF417 Start Pattern: 81111113 (17 modules)
  const startPattern = [8, 1, 1, 1, 1, 1, 1, 3];
  // PDF417 Stop Pattern: 711311121 (18 modules)
  const stopPattern = [7, 1, 1, 3, 1, 1, 1, 2, 1];

  // Valid 17-module (4-bar, 4-space) dummy codeword patterns
  const dummyCodewords: number[][] = [
    [3, 1, 2, 2, 1, 3, 3, 2],
    [2, 2, 3, 1, 2, 2, 2, 3],
    [4, 1, 1, 2, 3, 1, 2, 3],
    [1, 3, 2, 1, 4, 2, 2, 2],
    [2, 1, 4, 2, 1, 2, 3, 2],
    [3, 2, 1, 3, 2, 1, 2, 3],
    [1, 2, 3, 2, 2, 3, 1, 3],
    [2, 3, 1, 1, 3, 2, 3, 2],
  ];

  // Full-height start pattern at x=0
  appendRuns(startPattern, 0, 0, totalHeight);

  // 3 columns of 17-module stacked codewords (x = 17..68)
  for (let r = 0; r < rows; r++) {
    let x = 17;
    const y = r * rowHeight;
    for (let c = 0; c < 3; c++) {
      const cw = dummyCodewords[(r * 3 + c * 5 + r) % dummyCodewords.length];
      x = appendRuns(cw, x, y, rowHeight);
    }
  }

  // Full-height stop pattern at x=68 (68 + 18 = 86 total width)
  appendRuns(stopPattern, 68, 0, totalHeight);

  return cmds.join("");
};

export const PDF417_VIEWBOX = "0 0 86 28";
export const PDF417_PATH = buildPdf417Path();

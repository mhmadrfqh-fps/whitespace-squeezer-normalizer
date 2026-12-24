// Whitespace Squeezer: squeeze/trim runs of spaces and tabs per line.
//
// One pass over the input bytes, in place: the output is never longer
// than the input and the write cursor never passes the read cursor, so
// no second buffer is allocated. Only 0x20 (space) and 0x09 (tab) are
// blanks and only 0x0A ends a line; every other byte is ordinary
// content. Working on raw bytes is exact for valid UTF-8, because no
// multi-byte sequence contains a byte below 0x80: accented letters,
// other scripts, emoji, VT/FF, Unicode spaces and a BOM all pass
// through unchanged, and a blank beside any of them is squeezed like a
// blank between two words.
//
// State: 0 = at a line start (no content yet), 1 = after content,
// 2 = after content and a blank run (one space is owed if more content
// follows on this line; an LF or the end of file drops it, which trims
// the line end). Content bytes above 0x20 are copied in a tight inner
// loop; blank runs are skipped whole, however long they are.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);
const n = buf.length;

let r = 0;
let w = 0;
let state = 0;
while (r < n) {
  const c = buf[r];
  if (c > 32) {
    if (state === 2) buf[w++] = 32;
    state = 1;
    do {
      buf[w++] = buf[r++];
    } while (r < n && buf[r] > 32);
  } else if (c === 32 || c === 9) {
    do {
      r++;
    } while (r < n && (buf[r] === 32 || buf[r] === 9));
    if (state === 1) state = 2;
  } else if (c === 10) {
    buf[w++] = 10;
    r++;
    state = 0;
  } else {
    // A control byte other than tab/LF (VT, FF, ...) is content.
    if (state === 2) buf[w++] = 32;
    state = 1;
    buf[w++] = c;
    r++;
  }
}

const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync(outDir + "/" + outName, buf.subarray(0, w));

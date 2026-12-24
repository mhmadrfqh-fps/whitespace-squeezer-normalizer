# Whitespace Squeezer

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/mhmadrfqh-fps/whitespace-squeezer-normalizer/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/mhmadrfqh-fps/whitespace-squeezer-normalizer/reward.svg)

Entry for the make.fun bounty
[Whitespace Squeezer: fastest Node 22 normalizer](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36).

`main.ts` reads the single file in `/input`, squeezes every run of
spaces/tabs inside a line to one space, trims blank runs at line starts
and ends, keeps every LF and every other byte exactly as read, and
writes the result to `/output` under the same id. It works in one pass
over the raw bytes, in place, with no second buffer: only space (0x20)
and tab (0x09) are blanks and only LF (0x0A) ends a line, so UTF-8
text, Unicode spaces, VT/FF and a byte-order mark pass through
unchanged. An empty input produces an empty output file.

Node.js 22, standard library only, no network.

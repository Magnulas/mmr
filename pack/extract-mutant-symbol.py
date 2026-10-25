"""Extract the sheet's U+0101 die. Run with fonttools[woff] installed; the font remains in use for lettering."""

import json
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
assets = root / "samples/docs/rpg/Mutant-Chronicles-III/assets"
font = TTFont(assets / "fonts/Mutant-Chronicles-III.woff2")
glyphs = font.getGlyphSet()
glyph_name = font.getBestCmap()[0x0101]
pen = SVGPathPen(glyphs)
glyphs[glyph_name].draw(pen)
advance = font["hmtx"][glyph_name][0]
ascent, descent = font["hhea"].ascent, font["hhea"].descent
bounds = BoundsPen(glyphs)
glyphs[glyph_name].draw(bounds)
x_min, y_min, x_max, y_max = bounds.bounds
left, right = min(0, x_min), max(advance, x_max)
bottom, top = min(descent, y_min), max(ascent, y_max)
svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{left} {-top} {right - left} {top - bottom}">'
    f'<path fill="#644423" transform="scale(1 -1)" d="{pen.getCommands()}"/>'
    '</svg>'
)
(assets / "images/dark-symmetry-die.svg").write_text(svg + "\n")
# Kept with the migration so an old saved sheet needs no network request or site asset path.
library = {
    "version": 1,
    "library": "mutant-chronicles-iii",
    "symbols": [{"id": "dark-symmetry-die", "label": "Dark Symmetry dice", "shortcodes": ["ds"], "svg": svg}],
}
(root / "mmr/src/migrations/mutant-symbol-data.ts").write_text(
    '// Extracted from U+0101 in Mutant-Chronicles-III.woff2 by pack/extract-mutant-symbol.py.\n'
    '// Unofficial fan content; the glyph belongs to the Mutant Chronicles rights holders.\n'
    'export const mutantSymbolLibrary = ' + json.dumps(library, ensure_ascii=True, indent=4) + ' as const\n'
)

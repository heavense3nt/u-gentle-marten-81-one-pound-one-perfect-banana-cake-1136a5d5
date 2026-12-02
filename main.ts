import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `ONE POUND BANANA CAKE

Heat oven to 175°C (350°F); butter a 9×5-inch loaf pan.

Cream 1 lb (454 g) butter with 1 lb (454 g) sugar 3 min until pale and fluffy. Beat in 1 lb (454 g) eggs, 8 large, one at a time. Mash 1 lb (454 g) very ripe, black-spotted bananas. Fold in 1 lb (454 g) flour, 1 tsp baking soda, 1 tsp salt in two parts, alternating with bananas, just until no streaks show.

Bake 55–65 min until deep golden; a skewer comes out with a few moist crumbs. Cool 15 min in pan, then lift out.

Dense, buttery, tender crumb; caramelised crust; deep toasty banana flavour, warm vanilla.

VARIATIONS: (1) Chocolate swirl: swap 3 tbsp flour for cocoa, marble through. (2) Cream-cheese ribbon: swirl in 150 g sweetened cream cheese.

TIPS: (1) Moist crumb: stop mixing once the flour disappears — overmixing toughens it. (2) Even rise: room-temperature eggs and butter; don't open oven before 40 min. (3) Banana flavour: only black-spotted, nearly overripe bananas — underripe ones bake bland.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");

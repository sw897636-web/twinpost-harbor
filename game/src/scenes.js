// scenes.js — the six postcards of Twinpost Harbor, easiest first.
// Each level names its painter, its difference list, and its time budget;
// difficulty rises by count, by smaller click radii, and by subtler changes.
import { paintHarbor, HARBOR_DIFFS } from './paint-harbor.js';
import { paintMarket, MARKET_DIFFS } from './paint-market.js';
import { paintGarden, GARDEN_DIFFS } from './paint-garden.js';
import { paintSnow, SNOW_DIFFS } from './paint-snow.js';
import { paintLibrary, LIBRARY_DIFFS } from './paint-library.js';

export const LEVELS = [
{
name: 'Harbor Dawn',
place: 'Twinpost Harbor · morning post',
blurb: 'Seven changes on the quay. Warm up your eyes.',
seconds: 150,
diffs: HARBOR_DIFFS.dawn,
paint: (c, variant) => paintHarbor(c, variant, 'dawn'),
accent: '#2a9d8f',
},
{
name: 'Lantern Market',
place: 'The night market · after dusk',
blurb: 'Eight changes among the stalls and lanterns.',
seconds: 165,
diffs: MARKET_DIFFS,
paint: paintMarket,
accent: '#f2a541',
},
{
name: 'Glasshouse Garden',
place: 'The glasshouse · late spring',
blurb: 'Nine changes, several of them very small.',
seconds: 180,
diffs: GARDEN_DIFFS,
paint: paintGarden,
accent: '#57b877',
},
{
name: 'Snowbell Village',
place: 'Snowbell · first snow',
blurb: 'Ten changes in the snow. Mind the snowman.',
seconds: 195,
diffs: SNOW_DIFFS,
paint: paintSnow,
accent: '#8ecae6',
},
{
name: 'Midnight Library',
place: 'The old library · midnight',
blurb: 'Eleven changes between the shelves.',
seconds: 210,
diffs: LIBRARY_DIFFS,
paint: paintLibrary,
accent: '#b565d8',
},
{
name: 'Harbor Dusk',
place: 'Twinpost Harbor · the last post',
blurb: 'Back to the harbor at dusk: twelve changes.',
seconds: 225,
diffs: HARBOR_DIFFS.dusk,
paint: (c, variant) => paintHarbor(c, variant, 'dusk'),
accent: '#e87a5d',
},
];
export const PANEL = { w: 600, h: 500, leftX: 24, rightX: 656, y: 104 };
export function starsFor(secondsLeft, secondsTotal, mistakes, hints) {
let stars = 1;
if (secondsLeft > secondsTotal * 0.25) stars++;
if (mistakes <= 2 && hints <= 1) stars++;
return stars;
}

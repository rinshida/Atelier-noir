import { constructionStages } from '../data/constructionStages'

// THE NAMING CONTRACT between a 3D model and the scroll animation.
// Any object in the model whose name STARTS with one of these prefixes belongs to that stage and is
// revealed while the visitor scrolls through that stage's range. The placeholder building and your
// own building.glb both follow this rule, so the same controller animates either one.
const prefixes = ['s1_foundation', 's2_structure', 's3_walls', 's4_facade', 's5_finish']

export const stages = prefixes.map((prefix, i) => ({ prefix, range: constructionStages[i].range }))

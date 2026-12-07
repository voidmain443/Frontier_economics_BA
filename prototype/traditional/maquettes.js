// Procedural 3Blue1Brown-style geometric agent glyphs for the WebGPU 3D space.
// Replaces heavy Blender plaster buildings with crisp, zero-fetch, low-poly
// color-coded mathematical glyphs that communicate each economic sector's role
// and individual-agent dynamics cleanly at minimal GPU cost.

import { prism, bipyramid, ring, box, merge } from './geo3d.js';

// Manim / 3Blue1Brown inspired luminous palette on deep obsidian space:
const CYAN = [0.35, 0.77, 0.87, 0.96];
const CYAN_RING = [0.58, 0.9, 0.98, 0.95];
const GREEN = [0.46, 0.78, 0.45, 0.96];
const GREEN_CAP = [0.7, 0.94, 0.65, 0.95];
const GOLD = [0.96, 0.78, 0.28, 0.96];
const GOLD_RING = [1.0, 0.9, 0.56, 0.96];
const VIOLET = [0.64, 0.52, 0.94, 0.96];
const VIOLET_CAP = [0.82, 0.74, 1.0, 0.95];
const CORAL = [0.98, 0.42, 0.36, 0.96];
const SKY = [0.48, 0.82, 0.98, 0.96];

const part = (node, geometry, color, glow = 0.22, spec = 0.45) => ({
  node,
  material: 'glyph',
  geometry,
  color,
  p: [spec, 1, glow, 0],
});

export async function loadAssets() {
  return {
    // Household: faceted diamond choice-node over an orbital budget ring
    household: [
      part('hh_core', bipyramid(6, 0.34, 0.26, 0.54, 0.1, Math.PI / 6), CYAN, 0.28, 0.6),
      part('hh_ring', ring(0.48, 0.39, 0.045, 18, 0.01), CYAN_RING, 0.48, 0.3),
    ],
    // Firm: terraced geometric production prism with a luminous output cap
    firm: [
      part('firm_base', merge(box(0.68, 0.24, 0.58, 0, 0, 0), box(0.46, 0.46, 0.42, -0.06, 0.24, 0)), GREEN, 0.2, 0.45),
      part('firm_cap', box(0.48, 0.06, 0.44, -0.06, 0.7, 0), GREEN_CAP, 0.52, 0.5),
    ],
    // Bank: twin balance-sheet columns bridged by a luminous liquidity ring
    bank: [
      part('bank_cols', merge(box(0.24, 0.68, 0.36, -0.2, 0.04, 0), box(0.24, 0.68, 0.36, 0.2, 0.04, 0), box(0.72, 0.05, 0.44, 0, 0, 0)), GOLD, 0.22, 0.5),
      part('bank_bridge', merge(box(0.72, 0.06, 0.42, 0, 0.72, 0), ring(0.46, 0.38, 0.04, 16, 0.36)), GOLD_RING, 0.5, 0.55),
    ],
    // Government: wide hexagonal fiscal plinth + policy crown
    government: [
      part('gov_plinth', merge(prism(6, 0.52, 0.46, 0.34, 0, 0), prism(6, 0.34, 0.3, 0.36, 0.34, 0)), VIOLET, 0.22, 0.4),
      part('gov_ring', ring(0.5, 0.42, 0.045, 12, 0.35), VIOLET_CAP, 0.45, 0.5),
    ],
    // Central bank: concentric anchor rings + coral policy-rate spire
    central_bank: [
      part('cb_anchor', merge(ring(0.52, 0.42, 0.06, 18, 0.01), ring(0.32, 0.23, 0.06, 16, 0.22)), GOLD_RING, 0.48, 0.5),
      part('cb_spire', prism(8, 0.2, 0.05, 0.82, 0.04, 0), CORAL, 0.36, 0.65),
    ],
    // Rest of world: octahedral open-economy node + equatorial exchange ring
    rest_of_world: [
      part('row_oct', bipyramid(8, 0.36, 0.34, 0.36, 0.14, 0), SKY, 0.28, 0.65),
      part('row_eq', ring(0.52, 0.45, 0.04, 20, 0.46), CYAN_RING, 0.52, 0.4),
    ],
    // Single person / agent pin: sleek 16-triangle luminous crystal
    person: [
      part('p_node', bipyramid(4, 0.16, 0.24, 0.68, 0.04, Math.PI / 4), CYAN, 0.35, 0.6),
    ],
    // Crowd of heterogeneous individuals (ultra-low poly for hundreds of instances)
    person_crowd: [
      part('pc_node', bipyramid(4, 0.14, 0.2, 0.72, 0.02, Math.PI / 4), CYAN, 0.38, 0.5),
    ],
    // Crowd of heterogeneous Zipf firms (clean geometric bar scaled dynamically by size)
    firm_crowd: [
      part('fc_bar', prism(4, 0.24, 0.21, 0.92, 0, Math.PI / 4), GREEN, 0.3, 0.45),
    ],
  };
}

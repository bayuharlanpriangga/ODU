import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_HD_CENTERS,
  ORIAS_HD_CENTER_POLYGONS,
  ORIAS_HD_CHANNELS,
  ORIAS_HD_GATE_BY_NUMBER,
  ORIAS_HD_GATE_POSITIONS,
  buildChannelHalves,
  computeHumanDesignChart,
  computeHumanDesignSynastry,
  type OriasHdActivation,
} from '../../../lib/utils/Metaphysics/humanDesign';

function pointInPolygon(
  x: number,
  y: number,
  poly: readonly (readonly [number, number])[]
): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function minDistanceToPolygonEdges(
  px: number,
  py: number,
  poly: readonly (readonly [number, number])[]
): number {
  let minD = Infinity;
  for (let i = 0; i < poly.length; i += 1) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    minD = Math.min(minD, distToSegment(px, py, x1, y1, x2, y2));
  }
  return minD;
}

describe('humanDesignUtils', () => {
  it('defines exactly 9 centers, 36 channels, and all 64 unique I-Ching gates', () => {
    assert.equal(ORIAS_HD_CENTERS.length, 9);
    assert.equal(ORIAS_HD_CHANNELS.length, 36);
    assert.equal(ORIAS_HD_GATE_POSITIONS.length, 64);

    const gateSet = new Set(ORIAS_HD_GATE_POSITIONS.map((g) => g.gate));
    assert.equal(gateSet.size, 64);
    for (let g = 1; g <= 64; g += 1) {
      assert.ok(gateSet.has(g), `Missing gate ${g}`);
      assert.ok(ORIAS_HD_GATE_BY_NUMBER[g], `Missing lookup for gate ${g}`);
    }

    // Verify center gate lists match gate positions 1-to-1
    const allCenterGates = ORIAS_HD_CENTERS.flatMap((c) => [...c.gates]);
    assert.equal(allCenterGates.length, 64);
    for (const c of ORIAS_HD_CENTERS) {
      for (const g of c.gates) {
        assert.equal(ORIAS_HD_GATE_BY_NUMBER[g].center, c.id);
      }
    }

    // Verify all 36 channels connect their declared centers accurately
    const chIds = new Set<string>();
    for (const ch of ORIAS_HD_CHANNELS) {
      assert.ok(!chIds.has(ch.id), `Duplicate channel ${ch.id}`);
      chIds.add(ch.id);
      const [g1, g2] = ch.gates;
      assert.equal(ORIAS_HD_GATE_BY_NUMBER[g1].center, ch.centers[0]);
      assert.equal(ORIAS_HD_GATE_BY_NUMBER[g2].center, ch.centers[1]);
      const geom = buildChannelHalves(ch);
      assert.ok(geom.fullPath.startsWith('M '));
      assert.ok(geom.halfAPath.startsWith('M '));
      assert.ok(geom.halfBPath.startsWith('M '));
    }
  });

  it('keeps all 64 gate badges strictly inside center borders with clean spacing and zero overlap', () => {
    const MIN_EDGE_CLEARANCE = 10.0; // pill outer radius (6.08px) + center stroke (0.9px) + luxury breathing room (>= 3.0px)
    const MIN_GATE_SPACING = 15.0;   // two pills (2 * 6.08px = 12.16px) + >= 2.84px clear gap

    for (const gp of ORIAS_HD_GATE_POSITIONS) {
      const poly = ORIAS_HD_CENTER_POLYGONS[gp.center];
      assert.ok(
        pointInPolygon(gp.x, gp.y, poly),
        `Gate ${gp.gate} (${gp.x},${gp.y}) is OUTSIDE center ${gp.center}!`
      );
      const edgeDist = minDistanceToPolygonEdges(gp.x, gp.y, poly);
      assert.ok(
        edgeDist >= MIN_EDGE_CLEARANCE,
        `Gate ${gp.gate} in ${gp.center} too close to border: ${edgeDist.toFixed(2)}px < ${MIN_EDGE_CLEARANCE}px`
      );
    }

    // Check pairwise spacing among all gates within each center
    for (const center of ORIAS_HD_CENTERS) {
      const gates = ORIAS_HD_GATE_POSITIONS.filter((g) => g.center === center.id);
      for (let i = 0; i < gates.length; i += 1) {
        for (let j = i + 1; j < gates.length; j += 1) {
          const d = Math.hypot(gates[i].x - gates[j].x, gates[i].y - gates[j].y);
          assert.ok(
            d >= MIN_GATE_SPACING,
            `Gates ${gates[i].gate} & ${gates[j].gate} in ${center.id} too close: ${d.toFixed(2)}px < ${MIN_GATE_SPACING}px`
          );
        }
      }
    }
  });

  it('classifies Reflector with 0 defined centers and Lunar authority', () => {
    const design: OriasHdActivation[] = [
      { planet: 'sun', gate: 64, line: 2 },
      { planet: 'earth', gate: 63, line: 2 },
      { planet: 'moon', gate: 15, line: 4 },
    ];
    const personality: OriasHdActivation[] = [
      { planet: 'sun', gate: 1, line: 6 },
      { planet: 'earth', gate: 2, line: 6 },
      { planet: 'venus', gate: 41, line: 1 },
    ];
    const res = computeHumanDesignChart(design, personality);
    assert.equal(res.type, 'Reflector');
    assert.equal(res.authority, 'Lunar');
    assert.equal(res.definition, 'No Definition');
    assert.equal(res.definedCenters.size, 0);
    assert.equal(res.definedChannels.length, 0);
    assert.equal(res.profile, '6/2');
  });

  it('classifies Manifesting Generator when Sacral is defined and motor connects to Throat', () => {
    const design: OriasHdActivation[] = [
      { planet: 'sun', gate: 34, line: 5 },
      { planet: 'earth', gate: 20, line: 5 }, // 20-34 directly connects Sacral to Throat
    ];
    const personality: OriasHdActivation[] = [
      { planet: 'sun', gate: 34, line: 3 }, // Gate 34 activated on BOTH sides!
      { planet: 'earth', gate: 57, line: 3 },
    ];
    const res = computeHumanDesignChart(design, personality);
    assert.equal(res.type, 'Manifesting Generator');
    assert.equal(res.authority, 'Sacral');
    assert.equal(res.definition, 'Single Definition');
    assert.equal(res.profile, '3/5');
    assert.equal(res.activeGates.get(34), 'both');
    assert.equal(res.activeGates.get(20), 'design');
    assert.equal(res.activeGates.get(57), 'personality');
  });

  it('classifies Generator when Sacral is defined without motor-to-Throat path, and detects Split Definition', () => {
    const design: OriasHdActivation[] = [
      { planet: 'sun', gate: 42, line: 4 },
      { planet: 'earth', gate: 53, line: 4 }, // Sacral-Root (component 1)
    ];
    const personality: OriasHdActivation[] = [
      { planet: 'sun', gate: 64, line: 2 },
      { planet: 'earth', gate: 47, line: 2 }, // Head-Ajna (component 2)
    ];
    const res = computeHumanDesignChart(design, personality);
    assert.equal(res.type, 'Generator');
    assert.equal(res.authority, 'Sacral');
    assert.equal(res.definition, 'Split Definition');
    assert.equal(res.profile, '2/4');
  });

  it('classifies Manifestor when Sacral is open and Heart/Solar Plexus connects to Throat', () => {
    const design: OriasHdActivation[] = [
      { planet: 'sun', gate: 21, line: 1 },
      { planet: 'earth', gate: 45, line: 1 }, // Heart -> Throat
      { planet: 'mars', gate: 35, line: 2 },
      { planet: 'venus', gate: 36, line: 2 }, // Solar Plexus -> Throat
    ];
    const personality: OriasHdActivation[] = [
      { planet: 'sun', gate: 21, line: 5 },
      { planet: 'earth', gate: 48, line: 5 },
    ];
    const res = computeHumanDesignChart(design, personality);
    assert.equal(res.type, 'Manifestor');
    assert.equal(res.authority, 'Emotional'); // Solar Plexus overrides Ego
    assert.equal(res.definition, 'Single Definition');
    assert.equal(res.profile, '5/1');
  });

  it('classifies Projector with Splenic authority when Sacral is open and no motor hits Throat', () => {
    const design: OriasHdActivation[] = [
      { planet: 'sun', gate: 16, line: 6 },
      { planet: 'earth', gate: 48, line: 6 }, // Throat - Spleen (Spleen is NOT a motor!)
    ];
    const personality: OriasHdActivation[] = [
      { planet: 'sun', gate: 13, line: 4 },
      { planet: 'earth', gate: 33, line: 4 }, // Throat - G
    ];
    const res = computeHumanDesignChart(design, personality);
    assert.equal(res.type, 'Projector');
    assert.equal(res.authority, 'Splenic');
    assert.equal(res.definition, 'Single Definition');
    assert.equal(res.profile, '4/6');
  });

  it('classifies Human Design synastry dynamics (Electromagnetic, Companionship, Dominance, Compromise) and connection theme', () => {
    const personA = {
      name: 'Bayu',
      designActivations: [
        { planet: 'sun' as const, gate: 64, line: 1 }, // Electromagnetic partner to B's 47 (Head-Ajna)
        { planet: 'earth' as const, gate: 20, line: 2 },
        { planet: 'moon' as const, gate: 34, line: 2 }, // Full 20-34 -> Companionship with B
        { planet: 'mars' as const, gate: 40, line: 3 },
        { planet: 'venus' as const, gate: 37, line: 3 }, // Full 40-37 -> Dominance (B has neither)
        { planet: 'jupiter' as const, gate: 42, line: 4 },
        { planet: 'saturn' as const, gate: 53, line: 4 }, // Full 42-53 -> Compromise (B has 53 only)
      ],
      personalityActivations: [{ planet: 'sun' as const, gate: 34, line: 3 }],
    };

    const personB = {
      name: 'Willy',
      designActivations: [
        { planet: 'sun' as const, gate: 47, line: 2 }, // Completes 64-47 Electromagnetically!
        { planet: 'earth' as const, gate: 20, line: 4 },
        { planet: 'moon' as const, gate: 34, line: 4 }, // Full 20-34 -> Companionship
        { planet: 'mars' as const, gate: 53, line: 5 }, // Holds 1 gate of A's 42-53 -> Compromise
      ],
      personalityActivations: [{ planet: 'sun' as const, gate: 47, line: 6 }],
    };

    const syn = computeHumanDesignSynastry(personA, personB);
    assert.equal(syn.electromagneticChannels.length, 1);
    assert.equal(syn.electromagneticChannels[0].channel.id, '64-47');
    assert.equal(syn.gateOwners.get(64), 'a');
    assert.equal(syn.gateOwners.get(47), 'b');
    assert.equal(syn.gateOwners.get(34), 'both');

    assert.ok(syn.companionshipChannels.some((c) => c.channel.id === '20-34'));
    assert.ok(
      syn.dominanceChannels.some((c) => c.channel.id === '40-37' && c.dominantOwner === 'a')
    );
    assert.ok(
      syn.compromiseChannels.some((c) => c.channel.id === '42-53' && c.dominantOwner === 'a')
    );
    assert.equal(syn.theme.definedCount, syn.combinedDefinedCenters.size);
    assert.equal(syn.theme.definedCount + syn.theme.openCount, 9);
  });
});

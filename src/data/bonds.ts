import { OfficerBond } from '../types/game';

/** Key officer bonds among off_001..off_015 */
export const INITIAL_BONDS: OfficerBond[] = [
  { officerA: 'off_001', officerB: 'off_009', affinity: 92, bondType: 'mentor' },   // 조조-순욱
  { officerA: 'off_001', officerB: 'off_008', affinity: 55, bondType: 'rival' },    // 조조-사마의 wary
  { officerA: 'off_001', officerB: 'off_013', affinity: 78, bondType: 'mentor' },   // 조조-곽가
  { officerA: 'off_005', officerB: 'off_003', affinity: 98, bondType: 'sworn' },     // 유비-관우
  { officerA: 'off_005', officerB: 'off_004', affinity: 96, bondType: 'sworn' },     // 유비-장비
  { officerA: 'off_003', officerB: 'off_004', affinity: 90, bondType: 'sworn' },   // 관우-장비 sworn brothers
  { officerA: 'off_002', officerB: 'off_015', affinity: 72, bondType: 'rival' },     // 제갈량-방통 peer/rival
  { officerA: 'off_005', officerB: 'off_002', affinity: 85, bondType: 'mentor' },    // 유비 trusts Zhuge
  { officerA: 'off_006', officerB: 'off_007', affinity: 88, bondType: 'mentor' },    // 손권-주유
  { officerA: 'off_006', officerB: 'off_014', affinity: 80, bondType: 'mentor' },    // 손권-육손
  { officerA: 'off_007', officerB: 'off_014', affinity: 65, bondType: 'rival' },     // 주유-육손 succession tension
  { officerA: 'off_010', officerB: 'off_001', affinity: 30, bondType: 'rival' },     // 여포-조조
  { officerA: 'off_010', officerB: 'off_005', affinity: 40, bondType: 'none' },
  { officerA: 'off_011', officerB: 'off_001', affinity: 25, bondType: 'rival' },       // 원소 vs 조조
  { officerA: 'off_012', officerB: 'off_005', affinity: 95, bondType: 'sworn' },     // 조운-유비
  { officerA: 'off_008', officerB: 'off_002', affinity: 48, bondType: 'rival' },       // 사마의-제갈량
  { officerA: 'off_009', officerB: 'off_013', affinity: 70, bondType: 'mentor' },
  { officerA: 'off_002', officerB: 'off_012', affinity: 75, bondType: 'none' },
  { officerA: 'off_003', officerB: 'off_012', affinity: 82, bondType: 'sworn' }
];

export function cloneInitialBonds(): OfficerBond[] {
  return JSON.parse(JSON.stringify(INITIAL_BONDS));
}

export function getBondsForOfficer(bonds: OfficerBond[], officerId: string): OfficerBond[] {
  return bonds.filter(b => b.officerA === officerId || b.officerB === officerId);
}

---
shortcode: bvcloak
name: {full: Beaver Cloak}
type: armorgear
description: "Dense beaver fur cloak providing exceptional warmth and opulent status marking."
tags: []
data:
  kind: clothing
  icon: sohl-none-icon-cloak
  templatePriority: 0
  packFolder: clothing
  pack: gear
sohl:
  craft: {skill: hide, secondary: []}
  kbcat: leather
  armorType: Cloak
  detailMaterial: Beaver
  system:
    weightBase: 4.2
    valueBase: 415
    durabilityBase: 9
    material: Leather
    locations:
      flexible:
        - lshldloc
        - rshldloc
        - thrxloc
        - abdmnloc
        - plvisloc
        - lthghloc
        - rthghloc
        - lkneeloc
        - rkneeloc
        - lcalfloc
        - rcalfloc
      rigid: []
      facing:
        - {location: thrxloc, side: back}
        - {location: abdmnloc, side: back}
        - {location: plvisloc, side: back}
        - {location: lthghloc, side: back}
        - {location: rthghloc, side: back}
        - {location: lkneeloc, side: back}
        - {location: rkneeloc, side: back}
        - {location: lcalfloc, side: back}
        - {location: rcalfloc, side: back}
    protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 1}
    encumbrance: 0
    perceptionPenaltyBase: 0
---

Dense beaver fur cloak providing exceptional warmth and opulent status marking.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

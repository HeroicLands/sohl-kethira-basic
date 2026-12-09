---
shortcode: ecloak
name: {full: Ermine Cloak}
type: armorgear
description: "White ermine cloak; status symbol of nobility and high prestige."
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
  detailMaterial: Ermine
  system:
    weightBase: 3.3
    valueBase: 830
    durabilityBase: 7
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
    protectionBase: {blunt: 0, edged: 1, piercing: 0, fire: 1}
    encumbrance: 0
    perceptionPenaltyBase: 0
---

White ermine cloak; status symbol of nobility and high prestige.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

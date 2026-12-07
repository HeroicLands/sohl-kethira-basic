---
shortcode: bclk
name: {full: Buckram Cloak}
type: armorgear
description: "Stiff, glue-stiffened cloth cloak providing structure and reliable durability."
tags: []
data:
  kind: armor
  icon: sohl-none-icon-cloak
  templatePriority: 0
  packFolder: armorarmor
  pack: gear
sohl:
  craft: {skill: txtl, secondary: []}
  kbcat: cloth
  armorType: Cloak
  detailMaterial: Buckram
  system:
    weightBase: 1.7
    valueBase: 35
    durabilityBase: 10
    material: Cloth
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

Stiff, glue-stiffened cloth cloak providing structure and reliable durability.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

---
shortcode: vclk
name: {full: Velvet Cloak}
type: armorgear
description: "Soft plush velvet cloak; opulent garment for nobility and grandeur."
tags: []
data:
  kind: clothing
  icon: sohl-none-icon-cloak
  templatePriority: 0
  packFolder: clothing
  pack: gear
sohl:
  craft: {skill: txtl, secondary: []}
  kbcat: cloth
  armorType: Cloak
  detailMaterial: Velvet
  system:
    weightBase: 1.7
    valueBase: 125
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

Soft plush velvet cloak; opulent garment for nobility and grandeur.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

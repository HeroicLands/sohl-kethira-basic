---
shortcode: lclk
name: {full: Linen Cloak}
type: armorgear
description: "Breathable outer garment protecting from sun without causing overheating."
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
  detailMaterial: Linen
  system:
    weightBase: 0.4
    valueBase: 18
    durabilityBase: 5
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
    protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
    encumbrance: 0
    perceptionPenaltyBase: 0
---

Breathable outer garment protecting from sun without causing overheating.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

---
shortcode: pdclk
name: {full: Padded Cloak}
type: armorgear
description: "Quilted and padded cloak; cheap protection that doubles as a warm travelling garment."
tags: []
data:
  kind: armor
  icon: sohl-none-icon-cloak
  templatePriority: 0
  packFolder: armorarmor
  pack: gear
sohl:
  craft: {skill: txtl, secondary: []}
  kbcat: padded
  armorType: Cloak
  detailMaterial: Padded
  system:
    weightBase: 2.8
    valueBase: 70
    durabilityBase: 10
    material: Padded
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
    protectionBase: {blunt: 2, edged: 2, piercing: 1, fire: 2}
    encumbrance: 0
    perceptionPenaltyBase: 0
---

Quilted and padded cloak; cheap protection that doubles as a warm travelling garment.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

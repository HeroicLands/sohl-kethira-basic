---
shortcode: rclk
name: {full: Russet Cloak}
type: armorgear
description: "Reddish-brown wool cloak; durable cold-weather outer garment."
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
  detailMaterial: Russet
  system:
    weightBase: 0.9
    valueBase: 45
    durabilityBase: 7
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

Reddish-brown wool cloak; durable cold-weather outer garment.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

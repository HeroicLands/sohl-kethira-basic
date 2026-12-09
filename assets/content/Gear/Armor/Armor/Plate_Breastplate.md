---
shortcode: plbreast
name: {full: Plate Breastplate}
type: armorgear
description: "Steel plate protecting torso; cornerstone of knightly armor."
tags: []
data:
  kind: armor
  icon: sohl-none-icon-breastplate
  templatePriority: 0
  packFolder: armorarmor
  pack: gear
sohl:
  craft: {skill: wpnc, secondary: [mtlc, mnrl]}
  kbcat: plate
  armorType: Breastplate
  detailMaterial: Plate
  system:
    weightBase: 4.6
    valueBase: 240
    durabilityBase: 14
    material: Plate
    locations:
      flexible: []
      rigid: [thrxloc, abdmnloc]
      facing: [{location: thrxloc, side: front}, {location: abdmnloc, side: front}]
    protectionBase: {blunt: 6, edged: 11, piercing: 9, fire: 5}
    encumbrance: 5
    perceptionPenaltyBase: 0
---

Steel plate protecting torso; cornerstone of knightly armor.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

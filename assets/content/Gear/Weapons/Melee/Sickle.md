---
shortcode: skl
name: {full: Sickle}
type: weapongear
description: "Curved harvest-tool-blade for slash and entangle; peasant levy's accessible reach."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-sickle
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: mtlc, secondary: [wood]}
  kbcat: axe
  weaponType: Axe
  system:
    weightBase: 1
    valueBase: 10
    durabilityBase: 9
    heftBase: 9
    strikeModes:
      - shortcode: cut
        type: melee
        name: Cut
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 6, modifier: 0}
        impactBase: {numDice: 1, die: 10, modifier: 2, aspect: edged}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 5
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: false
          long: false
          onlyInClose: false
          shieldMod: 0
          slow: false
          thrust: false
          swung: true
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 3
        defense: {block: {modifier: -5}, counterstrike: {modifier: -5}}
      - shortcode: pommel
        type: melee
        name: Pommel
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 4, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 0, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 3
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: false
          long: false
          onlyInClose: false
          shieldMod: 0
          slow: false
          thrust: false
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: true
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 3
        defense: {block: {modifier: -5}, counterstrike: {modifier: -5}}
---

Curved harvest-tool-blade for slash and entangle; peasant levy's accessible reach.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

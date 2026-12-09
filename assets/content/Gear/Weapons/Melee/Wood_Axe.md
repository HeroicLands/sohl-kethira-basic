---
shortcode: waxe
name: {full: Wood Axe}
type: weapongear
description: "Heavy felling tool; slow-swinging militia arm pressed into service."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-battleaxe
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: mtlc, secondary: [wood]}
  kbcat: axe
  weaponType: Axe
  system:
    weightBase: 5
    valueBase: 12
    durabilityBase: 9
    heftBase: 16
    strikeModes:
      - shortcode: cut
        type: melee
        name: Cut
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 8, modifier: 6, aspect: edged}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 6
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
        lengthBase: 5
        defense: {block: {modifier: -10}, counterstrike: {modifier: -10}}
      - shortcode: pommel
        type: melee
        name: Pommel
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 0, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 6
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
        lengthBase: 5
        defense: {block: {modifier: -10}, counterstrike: {modifier: -10}}
---

Heavy felling tool; slow-swinging militia arm pressed into service.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

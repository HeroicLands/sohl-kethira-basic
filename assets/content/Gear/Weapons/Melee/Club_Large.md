---
shortcode: clblg
name: {full: "Club, Large"}
type: weapongear
description: "Two-handed wooden bludgeon for shattering shields; giant's breach weapon."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-club
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wood, secondary: []}
  kbcat: club
  weaponType: Club
  system:
    weightBase: 5
    valueBase: 18
    durabilityBase: 9
    heftBase: 14
    strikeModes:
      - shortcode: crush
        type: melee
        name: Crush
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 2, aspect: blunt}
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
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: shaft
        type: melee
        name: Shaft
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 1, aspect: blunt}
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
          shaft: true
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 5
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
---

Two-handed wooden bludgeon for shattering shields; giant's breach weapon.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

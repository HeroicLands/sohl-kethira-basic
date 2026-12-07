---
shortcode: rndsh
name: {full: Roundshield}
type: weapongear
description: "Oak circular shield with iron-domed boss; common soldier's line-wall reliable."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-roundshield
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wpnc, secondary: [mtlc, mnrl]}
  kbcat: shield
  weaponType: Shield
  system:
    weightBase: 6
    valueBase: 50
    durabilityBase: 10
    heftBase: 10
    strikeModes:
      - shortcode: bash
        type: melee
        name: Bash
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 6, modifier: 0}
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
          shieldMod: 10
          slow: false
          thrust: false
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 1
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
---

Oak circular shield with iron-domed boss; common soldier's line-wall reliable.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

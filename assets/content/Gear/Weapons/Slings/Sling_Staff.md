---
shortcode: slngstf
name: {full: Sling Staff}
type: weapongear
description: "Pole-mounted sling multiplying range and power for peasant levy."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-sling
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: hide, secondary: [wood]}
  kbcat: sling
  weaponType: Sling
  system:
    weightBase: 0.1
    valueBase: 6
    durabilityBase: 9
    heftBase: 11
    strikeModes:
      - shortcode: crush
        type: melee
        name: Crush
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
          impTA: 0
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
      - shortcode: ranged
        type: missile
        name: Ranged
        assocSkillCode: slng
        minParts: 2
        attack: {spread: 0, modifier: 0}
        impactBase: {numDice: 1, die: 10, modifier: 0, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 0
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
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        projectileType: bullet
        maxVolleyMult: 3
        baseRangeBase: 240
        drawBase: 0
---

Pole-mounted sling multiplying range and power for peasant levy.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

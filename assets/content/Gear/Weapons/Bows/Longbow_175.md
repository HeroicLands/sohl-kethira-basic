---
shortcode: lbw175
name: {full: Longbow 175}
type: weapongear
description: "Hundred-seventy-five pound champion's warbow; childhood-trained terror of cavalry."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-pocketbow
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: fltch, secondary: [wood, timb]}
  kbcat: bow
  weaponType: Bow
  system:
    weightBase: 4
    valueBase: 85
    durabilityBase: 11
    heftBase: 14
    strikeModes:
      - shortcode: crush
        type: melee
        name: Crush
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 0, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: -5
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
        lengthBase: 7
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: ranged
        type: missile
        name: Ranged
        assocSkillCode: archery
        minParts: 2
        attack: {spread: 0, modifier: 0}
        impactBase: {numDice: 0, die: null, modifier: 6, aspect: piercing}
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
        projectileType: arrow
        maxVolleyMult: 4
        baseRangeBase: 300
        drawBase: 175
---

Hundred-seventy-five pound champion's warbow; childhood-trained terror of cavalry.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

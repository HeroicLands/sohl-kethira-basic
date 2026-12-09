---
shortcode: flch
name: {full: Fléchette}
type: weapongear
description: "Small aerodynamic dart thrown in volleys; skirmisher's ranged harassment."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-dart
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wpnc, secondary: [mtlc, mnrl]}
  kbcat: thrown
  weaponType: Special
  system:
    weightBase: 0.25
    valueBase: 3
    durabilityBase: 10
    heftBase: 3
    strikeModes:
      - shortcode: thrown
        type: missile
        name: Thrown
        assocSkillCode: thro
        minParts: 1
        attack: {spread: 6, modifier: 0}
        impactBase: {numDice: 1, die: 8, modifier: 1, aspect: piercing}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 2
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
          thrust: true
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        projectileType: none
        maxVolleyMult: 2
        baseRangeBase: 15
        drawBase: 0
---

Small aerodynamic dart thrown in volleys; skirmisher's ranged harassment.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

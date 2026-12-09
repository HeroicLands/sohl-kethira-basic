---
shortcode: onagr
name: {full: Onager}
type: weapongear
description: "Single-arm torsion stone-thrower; kicks like the wild ass it is named for."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-fallingboulder
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wood, secondary: []}
  kbcat: siege
  weaponType: Siege
  system:
    weightBase: 2000
    valueBase: 2000
    durabilityBase: 15
    heftBase: 0
    strikeModes:
      - shortcode: shoot
        type: missile
        name: Shoot
        assocSkillCode: slng
        minParts: 2
        attack: {spread: 0, modifier: 0}
        impactBase: {numDice: 0, die: null, modifier: 30, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 0
          AR: 0
          noAttack: false
          noBlock: true
          entangle: false
          envelop: false
          couched: false
          long: false
          onlyInClose: false
          shieldMod: 0
          slow: true
          thrust: false
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: true
          halfImpact: false
          lowAim: false
        projectileType: bullet
        maxVolleyMult: 4
        baseRangeBase: 175
        drawBase: 0
---

Single-arm torsion stone-thrower; kicks like the wild ass it is named for.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

---
shortcode: trebch
name: {full: Trebuchet}
type: weapongear
description: "Counterweight stone-thrower; the heaviest engine there is, and the only one that breaks a curtain wall."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-stonesphere
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wood, secondary: []}
  kbcat: siege
  weaponType: Siege
  system:
    weightBase: 12000
    valueBase: 5000
    durabilityBase: 17
    heftBase: 0
    strikeModes:
      - shortcode: shoot
        type: missile
        name: Shoot
        assocSkillCode: slng
        minParts: 2
        attack: {spread: 0, modifier: 0}
        impactBase: {numDice: 0, die: null, modifier: 45, aspect: blunt}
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
        baseRangeBase: 250
        drawBase: 0
---

Counterweight stone-thrower; the heaviest engine there is, and the only one that breaks a curtain wall.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

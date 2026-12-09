---
shortcode: ballsta
name: {full: Ballista}
type: weapongear
description: "Heavy torsion bolt-thrower; four-crew engine that spits a shaft through shield, mail and man."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-aerodynamicharpoon
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wood, secondary: []}
  kbcat: siege
  weaponType: Siege
  system:
    weightBase: 800
    valueBase: 1400
    durabilityBase: 16
    heftBase: 0
    strikeModes:
      - shortcode: shoot
        type: missile
        name: Shoot
        assocSkillCode: archery
        minParts: 2
        attack: {spread: 0, modifier: 0}
        impactBase: {numDice: 0, die: null, modifier: 22, aspect: piercing}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 0
          AR: 10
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
        projectileType: bolt
        maxVolleyMult: 4
        baseRangeBase: 200
        drawBase: 0
---

Heavy torsion bolt-thrower; four-crew engine that spits a shaft through shield, mail and man.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

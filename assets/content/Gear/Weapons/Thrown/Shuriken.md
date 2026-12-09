---
shortcode: shrkn
name: {full: Shuriken}
type: weapongear
description: "Iron star-spikes thrown for distraction and wound; assassin's surprise reach."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-shurikendrkz
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wpnc, secondary: [mtlc, mnrl]}
  kbcat: thrown
  weaponType: Knife
  system:
    weightBase: 0.3
    valueBase: 5
    durabilityBase: 11
    heftBase: 6
    strikeModes:
      - shortcode: cut
        type: melee
        name: Cut
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 4, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 2, aspect: edged}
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
        lengthBase: 3
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: thrown
        type: missile
        name: Thrown
        assocSkillCode: thro
        minParts: 1
        attack: {spread: 4, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 2, aspect: edged}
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
        projectileType: none
        maxVolleyMult: 2
        baseRangeBase: 25
        drawBase: 0
---

Iron star-spikes thrown for distraction and wound; assassin's surprise reach.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

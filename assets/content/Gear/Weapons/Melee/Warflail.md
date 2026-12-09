---
shortcode: wfl
name: {full: Warflail}
type: weapongear
description: "Spiked chain-joined heads bypassing guard; armor-defeating reach for professionals."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-flail
  templatePriority: 0
  packFolder: weapons
  pack: gear
sohl:
  craft: {skill: wpnc, secondary: [mtlc, mnrl]}
  kbcat: flail
  weaponType: Flail
  system:
    weightBase: 5
    valueBase: 60
    durabilityBase: 11
    heftBase: 17
    strikeModes:
      - shortcode: crush
        type: melee
        name: Crush
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 6, aspect: blunt}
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
        lengthBase: 6
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: pommel
        type: melee
        name: Pommel
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 4, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 0, aspect: blunt}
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
          shaft: false
          pommel: true
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 6
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
---

Spiked chain-joined heads bypassing guard; armor-defeating reach for professionals.

Please see _HârnMaster and the World of Kethira_ documentation for more information.

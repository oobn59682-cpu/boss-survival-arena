(() => {
  const LEADERBOARD_STORAGE_KEY = 'boss-survival-leaderboard-v2';
  const LEADERBOARD_API = {
    enabled: false,
    submitUrl: '',
    fetchUrl: '',
    token: ''
  };
  const BOSS_ATTACK_DELAY = 1.5;
  const BOSS_STUN_AFTER_ATTACK = 3;
  const BOSS_HEAL_ORB_INTERVAL_MIN = 5.4;
  const BOSS_HEAL_ORB_INTERVAL_MAX = 8.8;
  const BOSS_HEAL_ORB_MAX_ACTIVE = 4;
  const PICKUP_SPAWN_INTERVAL_MIN = 8.8;
  const PICKUP_SPAWN_INTERVAL_MAX = 15.4;
  const PICKUP_MAX_ACTIVE = 3;
  const PICKUP_LIFETIME = 18;
  const BOSS_HP_TIER_MULTIPLIERS = {
    low: 200,
    medium: 500,
    high: 1000
  };

  const CHARACTER_TYPES = {
    knight: {
      id: 'knight',
      name: 'Knight',
      blurb: 'Heavily armored striker with slower swings and huge damage.',
      color: '#f3b243',
      glow: '#ffd997',
      maxHp: 205,
      speed: 192,
      baseDamage: 56,
      attackRange: 74,
      attackCooldown: 0.7,
      critChance: 0.06,
      energyPower: 0.013,
      blockMultiplier: 0.34,
      blockDuration: 0.52,
      blockCooldown: 0.96,
      dashCooldown: 1.15,
      dashDuration: 0.15,
      dashSpeed: 760,
      attackKind: 'cleave',
      specialName: 'Aegis Quake',
      specialCooldown: 15,
      specialCost: 0
    },
    wizard: {
      id: 'wizard',
      name: 'Wizard',
      blurb: 'Arcane specialist with ranged bolts and wide pulse attacks.',
      color: '#72a9ff',
      glow: '#c9ddff',
      maxHp: 126,
      speed: 208,
      baseDamage: 22,
      attackRange: 88,
      attackCooldown: 0.56,
      critChance: 0.08,
      energyPower: 0.014,
      blockMultiplier: 0.55,
      blockDuration: 0.31,
      blockCooldown: 0.94,
      dashCooldown: 1.08,
      dashDuration: 0.16,
      dashSpeed: 790,
      attackKind: 'arcane',
      specialName: 'Starfall Orbit',
      specialCooldown: 15,
      specialCost: 0
    },
    rogue: {
      id: 'rogue',
      name: 'Rogue',
      blurb: 'Hyper-fast assassin with extreme crit chance and rapid strikes.',
      color: '#37d8b2',
      glow: '#a8ffe8',
      maxHp: 148,
      speed: 318,
      baseDamage: 23,
      attackRange: 68,
      attackCooldown: 0.16,
      critChance: 0.48,
      energyPower: 0.012,
      blockMultiplier: 0.62,
      blockDuration: 0.24,
      blockCooldown: 0.78,
      dashCooldown: 0.76,
      dashDuration: 0.14,
      dashSpeed: 980,
      attackKind: 'flurry',
      specialName: 'Shadow Frenzy',
      specialCooldown: 15,
      specialCost: 0
    }
  };

  const ENEMY_TYPES = {
    raider: {
      id: 'raider',
      name: 'Raider',
      unlockTime: 0,
      weight: 10,
      radius: 14,
      maxHp: 60,
      speed: 122,
      damage: 10,
      attackCooldown: 0.85,
      touchRange: 8,
      orbDropMin: 1,
      orbDropMax: 3,
      color: '#ff6a7f',
      accent: '#ffd1db'
    },
    brute: {
      id: 'brute',
      name: 'Brute',
      unlockTime: 24,
      weight: 5,
      radius: 20,
      maxHp: 140,
      speed: 76,
      damage: 19,
      attackCooldown: 1.25,
      touchRange: 10,
      orbDropMin: 2,
      orbDropMax: 5,
      color: '#ff8557',
      accent: '#ffd8a8'
    },
    stalker: {
      id: 'stalker',
      name: 'Stalker',
      unlockTime: 36,
      weight: 4,
      radius: 13,
      maxHp: 78,
      speed: 146,
      damage: 12,
      attackCooldown: 1.05,
      touchRange: 8,
      orbDropMin: 1,
      orbDropMax: 4,
      dashCooldown: 2.7,
      dashSpeed: 420,
      dashDuration: 0.3,
      color: '#d46dff',
      accent: '#f0c5ff'
    },
    arcanist: {
      id: 'arcanist',
      name: 'Arcanist',
      unlockTime: 46,
      weight: 3,
      radius: 16,
      maxHp: 96,
      speed: 88,
      damage: 14,
      attackCooldown: 0.95,
      touchRange: 6,
      orbDropMin: 2,
      orbDropMax: 4,
      shootCooldown: 1.9,
      projectileSpeed: 240,
      keepDistance: 220,
      color: '#78a9ff',
      accent: '#d6e4ff'
    },
    leech: {
      id: 'leech',
      name: 'Leech',
      unlockTime: 65,
      weight: 3,
      radius: 12,
      maxHp: 84,
      speed: 168,
      damage: 8,
      attackCooldown: 0.7,
      touchRange: 5,
      orbDropMin: 2,
      orbDropMax: 5,
      lifeSteal: 0.25,
      color: '#50e08f',
      accent: '#bfffd8'
    },
    sentinel: {
      id: 'sentinel',
      name: 'Sentinel',
      unlockTime: 78,
      weight: 2,
      radius: 18,
      maxHp: 178,
      speed: 84,
      damage: 15,
      attackCooldown: 1.15,
      touchRange: 8,
      orbDropMin: 3,
      orbDropMax: 6,
      shootCooldown: 2.5,
      projectileSpeed: 260,
      armorFacing: true,
      color: '#d3a56b',
      accent: '#ffe5c2'
    },
    splitter: {
      id: 'splitter',
      name: 'Splitter',
      unlockTime: 56,
      weight: 3,
      radius: 15,
      maxHp: 94,
      speed: 124,
      damage: 11,
      attackCooldown: 0.95,
      touchRange: 7,
      orbDropMin: 2,
      orbDropMax: 4,
      splitOnDeath: true,
      color: '#ff8bf7',
      accent: '#ffd4fb'
    }
  };

  const BOSS_TYPES = {
    iron_tyrant: {
      id: 'iron_tyrant',
      name: 'Iron Tyrant',
      color: '#e96458',
      accent: '#ffd2a4',
      bgMode: 'forge',
      spriteStyle: 'colossus',
      hpBias: 1.2,
      radius: 48,
      baseHp: 3000,
      hpPerRound: 720,
      speed: 94,
      contactDamage: 25,
      slamDamage: 42,
      chargeDamage: 52
    },
    void_weaver: {
      id: 'void_weaver',
      name: 'Void Weaver',
      color: '#7d7cff',
      accent: '#d6d4ff',
      bgMode: 'void',
      spriteStyle: 'sorcerer',
      hpBias: 1.08,
      radius: 46,
      baseHp: 2800,
      hpPerRound: 660,
      speed: 110,
      contactDamage: 22,
      boltDamage: 22,
      novaDamage: 33
    },
    thorn_hydra: {
      id: 'thorn_hydra',
      name: 'Thorn Hydra',
      color: '#46c776',
      accent: '#ccffd9',
      bgMode: 'thorns',
      spriteStyle: 'beast',
      hpBias: 1.28,
      radius: 52,
      baseHp: 3300,
      hpPerRound: 760,
      speed: 96,
      contactDamage: 26,
      spitDamage: 24,
      leapDamage: 40
    }
  };

  const EXTRA_BOSS_TYPES = {
    ember_colossus: {
      id: 'ember_colossus',
      name: 'Ember Colossus',
      color: '#ff7a5a',
      accent: '#ffd4a8',
      bgMode: 'forge',
      spriteStyle: 'colossus',
      hpBias: 1.18,
      radius: 50,
      baseHp: 3600,
      hpPerRound: 820,
      speed: 96,
      contactDamage: 28,
      abilities: [
        { name: 'Inferno Volley', kind: 'coneVolley', cooldown: 1.9, count: 7, spread: 0.14, speed: 340, damageMult: 1.08, color: '#ff9b70' },
        { name: 'Molten Rush', kind: 'dashStrike', cooldown: 3.5, duration: 0.72, speed: 372, damageMult: 1.68, color: '#ffb487' },
        { name: 'Cinder Nova', kind: 'radialBurst', cooldown: 4.8, count: 13, speed: 252, damageMult: 1.24, color: '#ff8264' }
      ]
    },
    frost_revenant: {
      id: 'frost_revenant',
      name: 'Frost Revenant',
      color: '#87c8ff',
      accent: '#e9f7ff',
      bgMode: 'frost',
      spriteStyle: 'wraith',
      hpBias: 1.12,
      radius: 47,
      baseHp: 3400,
      hpPerRound: 790,
      speed: 101,
      contactDamage: 25,
      abilities: [
        { name: 'Glacial Fan', kind: 'coneVolley', cooldown: 1.8, count: 8, spread: 0.11, speed: 330, damageMult: 1.02, color: '#a4ddff' },
        { name: 'Permafrost Slam', kind: 'targetSlam', cooldown: 3.6, radius: 116, windup: 0.58, damageMult: 1.6, color: '#bde8ff' },
        { name: 'Shard Cross', kind: 'crossShot', cooldown: 4.2, speed: 286, damageMult: 1.18, color: '#daf1ff' }
      ]
    },
    storm_juggernaut: {
      id: 'storm_juggernaut',
      name: 'Storm Juggernaut',
      color: '#6ba3ff',
      accent: '#dce6ff',
      bgMode: 'storm',
      spriteStyle: 'colossus',
      hpBias: 1.3,
      radius: 51,
      baseHp: 3900,
      hpPerRound: 860,
      speed: 108,
      contactDamage: 29,
      abilities: [
        { name: 'Thunder Pikes', kind: 'radialBurst', cooldown: 2.2, count: 14, speed: 272, damageMult: 1.14, color: '#88b6ff' },
        { name: 'Storm Crash', kind: 'dashStrike', cooldown: 3.4, duration: 0.7, speed: 392, damageMult: 1.72, color: '#aac7ff' },
        { name: 'Lightning Rain', kind: 'meteorRain', cooldown: 4.9, count: 5, radius: 78, windup: 0.46, damageMult: 1.27, color: '#c7d8ff' }
      ]
    },
    sand_wyrm: {
      id: 'sand_wyrm',
      name: 'Sand Wyrm',
      color: '#d7b468',
      accent: '#ffe8ba',
      bgMode: 'dune',
      spriteStyle: 'serpent',
      hpBias: 1.22,
      radius: 49,
      baseHp: 3650,
      hpPerRound: 840,
      speed: 102,
      contactDamage: 27,
      abilities: [
        { name: 'Dune Spiral', kind: 'spiralRing', cooldown: 2.5, count: 12, speed: 242, damageMult: 1.16, color: '#f2d79f' },
        { name: 'Quicksand Impact', kind: 'targetSlam', cooldown: 3.9, radius: 122, windup: 0.62, damageMult: 1.58, color: '#efd59d' },
        { name: 'Razor Grit', kind: 'coneVolley', cooldown: 1.95, count: 9, spread: 0.16, speed: 312, damageMult: 1.0, color: '#ffe4b0' }
      ]
    },
    plague_matriarch: {
      id: 'plague_matriarch',
      name: 'Plague Matriarch',
      color: '#6ba65a',
      accent: '#d6ffd0',
      bgMode: 'plague',
      spriteStyle: 'beast',
      hpBias: 1.16,
      radius: 48,
      baseHp: 3450,
      hpPerRound: 820,
      speed: 100,
      contactDamage: 26,
      abilities: [
        { name: 'Toxic Brood', kind: 'minefield', cooldown: 4.5, count: 6, radius: 84, windup: 0.58, damageMult: 1.24, color: '#b8ff9f' },
        { name: 'Bile Spray', kind: 'coneVolley', cooldown: 1.85, count: 8, spread: 0.15, speed: 300, damageMult: 1.05, color: '#b6f089' },
        { name: 'Spore Burst', kind: 'radialBurst', cooldown: 3.8, count: 12, speed: 228, damageMult: 1.2, color: '#d5ffc5' }
      ]
    },
    abyssal_knight: {
      id: 'abyssal_knight',
      name: 'Abyssal Knight',
      color: '#5a5d93',
      accent: '#d6d8ff',
      bgMode: 'abyss',
      spriteStyle: 'knight',
      hpBias: 1.34,
      radius: 50,
      baseHp: 4050,
      hpPerRound: 900,
      speed: 112,
      contactDamage: 31,
      abilities: [
        { name: 'Abyss Lunge', kind: 'dashStrike', cooldown: 3.1, duration: 0.76, speed: 408, damageMult: 1.78, color: '#a8abef' },
        { name: 'Night Lances', kind: 'crossShot', cooldown: 3.7, speed: 312, damageMult: 1.22, color: '#b3b8ff' },
        { name: 'Void Rupture', kind: 'blinkNova', cooldown: 5.1, count: 11, speed: 236, damageMult: 1.36, color: '#d2d5ff' }
      ]
    },
    sun_titan: {
      id: 'sun_titan',
      name: 'Sun Titan',
      color: '#f4ab4a',
      accent: '#ffe3aa',
      bgMode: 'solar',
      spriteStyle: 'angel',
      hpBias: 1.5,
      radius: 52,
      baseHp: 4300,
      hpPerRound: 940,
      speed: 99,
      contactDamage: 33,
      abilities: [
        { name: 'Solar Beam', kind: 'beamSweep', cooldown: 2.8, speed: 430, damageMult: 1.4, color: '#ffd27f' },
        { name: 'Flare Crown', kind: 'radialBurst', cooldown: 3.3, count: 15, speed: 280, damageMult: 1.2, color: '#ffd48f' },
        { name: 'Helios Crush', kind: 'targetSlam', cooldown: 4.6, radius: 132, windup: 0.64, damageMult: 1.66, color: '#ffbf68' }
      ]
    },
    moon_oracle: {
      id: 'moon_oracle',
      name: 'Moon Oracle',
      color: '#8f96e6',
      accent: '#edf0ff',
      bgMode: 'lunar',
      spriteStyle: 'sorcerer',
      hpBias: 1.1,
      radius: 45,
      baseHp: 3300,
      hpPerRound: 760,
      speed: 114,
      contactDamage: 24,
      abilities: [
        { name: 'Crescent Fan', kind: 'coneVolley', cooldown: 1.65, count: 9, spread: 0.12, speed: 338, damageMult: 1.04, color: '#d3d8ff' },
        { name: 'Moonstep', kind: 'blinkNova', cooldown: 4.3, count: 9, speed: 244, damageMult: 1.28, color: '#c9d0ff' },
        { name: 'Eclipse Spiral', kind: 'spiralRing', cooldown: 3.7, count: 11, speed: 250, damageMult: 1.18, color: '#f1f3ff' }
      ]
    },
    blood_harbinger: {
      id: 'blood_harbinger',
      name: 'Blood Harbinger',
      color: '#c74b66',
      accent: '#ffd0dc',
      bgMode: 'blood',
      spriteStyle: 'reaper',
      hpBias: 1.26,
      radius: 49,
      baseHp: 3800,
      hpPerRound: 870,
      speed: 106,
      contactDamage: 30,
      abilities: [
        { name: 'Hemorrhage Rain', kind: 'meteorRain', cooldown: 4.1, count: 6, radius: 82, windup: 0.48, damageMult: 1.3, color: '#ff8ea5' },
        { name: 'Sanguine Charge', kind: 'dashStrike', cooldown: 3.0, duration: 0.72, speed: 398, damageMult: 1.72, color: '#ffa7b8' },
        { name: 'Crimson Nova', kind: 'radialBurst', cooldown: 3.6, count: 13, speed: 246, damageMult: 1.24, color: '#ffc2d1' }
      ]
    },
    rune_guardian: {
      id: 'rune_guardian',
      name: 'Rune Guardian',
      color: '#6f8fd1',
      accent: '#d9e3ff',
      bgMode: 'rune',
      spriteStyle: 'knight',
      hpBias: 1.42,
      radius: 51,
      baseHp: 4200,
      hpPerRound: 930,
      speed: 98,
      contactDamage: 32,
      abilities: [
        { name: 'Rune Lattice', kind: 'crossShot', cooldown: 3.0, speed: 324, damageMult: 1.24, color: '#a5bcf2' },
        { name: 'Sigil Collapse', kind: 'targetSlam', cooldown: 4.2, radius: 126, windup: 0.62, damageMult: 1.7, color: '#c2d2ff' },
        { name: 'Glyph Cannon', kind: 'beamSweep', cooldown: 3.4, speed: 412, damageMult: 1.36, color: '#e4edff' }
      ]
    },
    thunder_seraph: {
      id: 'thunder_seraph',
      name: 'Thunder Seraph',
      color: '#83b8ff',
      accent: '#edf6ff',
      bgMode: 'storm',
      spriteStyle: 'angel',
      hpBias: 1.2,
      radius: 47,
      baseHp: 3600,
      hpPerRound: 840,
      speed: 118,
      contactDamage: 27,
      abilities: [
        { name: 'Volt Lance', kind: 'beamSweep', cooldown: 2.7, speed: 442, damageMult: 1.32, color: '#b7d5ff' },
        { name: 'Tempest Ring', kind: 'radialBurst', cooldown: 3.2, count: 14, speed: 266, damageMult: 1.2, color: '#cae0ff' },
        { name: 'Winged Blitz', kind: 'dashStrike', cooldown: 3.4, duration: 0.68, speed: 426, damageMult: 1.68, color: '#e0ecff' }
      ]
    },
    bone_leviathan: {
      id: 'bone_leviathan',
      name: 'Bone Leviathan',
      color: '#c6c4bc',
      accent: '#f8f6ef',
      bgMode: 'grave',
      spriteStyle: 'serpent',
      hpBias: 1.56,
      radius: 54,
      baseHp: 4500,
      hpPerRound: 980,
      speed: 94,
      contactDamage: 34,
      abilities: [
        { name: 'Ossuary Barrage', kind: 'coneVolley', cooldown: 2.0, count: 10, spread: 0.13, speed: 334, damageMult: 1.1, color: '#f1efe7' },
        { name: 'Marrow Quake', kind: 'targetSlam', cooldown: 4.5, radius: 136, windup: 0.66, damageMult: 1.74, color: '#e9e3d4' },
        { name: 'Gravewheel', kind: 'spiralRing', cooldown: 3.8, count: 12, speed: 256, damageMult: 1.22, color: '#fff8ef' }
      ]
    },
    magma_behemoth: {
      id: 'magma_behemoth',
      name: 'Magma Behemoth',
      color: '#e56845',
      accent: '#ffd2a8',
      bgMode: 'magma',
      spriteStyle: 'colossus',
      hpBias: 1.68,
      radius: 55,
      baseHp: 4700,
      hpPerRound: 1020,
      speed: 92,
      contactDamage: 36,
      abilities: [
        { name: 'Lava Rain', kind: 'meteorRain', cooldown: 3.9, count: 7, radius: 86, windup: 0.5, damageMult: 1.32, color: '#ff9e77' },
        { name: 'Mantle Rush', kind: 'dashStrike', cooldown: 3.1, duration: 0.8, speed: 404, damageMult: 1.82, color: '#ffc59e' },
        { name: 'Tectonic Burst', kind: 'radialBurst', cooldown: 4.4, count: 16, speed: 252, damageMult: 1.3, color: '#ffb17f' }
      ]
    },
    chrono_reaper: {
      id: 'chrono_reaper',
      name: 'Chrono Reaper',
      color: '#8a7ed1',
      accent: '#e7e1ff',
      bgMode: 'chrono',
      spriteStyle: 'reaper',
      hpBias: 1.32,
      radius: 48,
      baseHp: 3950,
      hpPerRound: 900,
      speed: 112,
      contactDamage: 29,
      abilities: [
        { name: 'Time Cleave', kind: 'beamSweep', cooldown: 2.9, speed: 426, damageMult: 1.34, color: '#beb2ff' },
        { name: 'Rewind Step', kind: 'blinkNova', cooldown: 4.1, count: 10, speed: 248, damageMult: 1.3, color: '#d6ceff' },
        { name: 'Age Spike', kind: 'minefield', cooldown: 4.6, count: 7, radius: 82, windup: 0.56, damageMult: 1.26, color: '#efeaff' }
      ]
    },
    crystal_overlord: {
      id: 'crystal_overlord',
      name: 'Crystal Overlord',
      color: '#79c4de',
      accent: '#e8fbff',
      bgMode: 'crystal',
      spriteStyle: 'sorcerer',
      hpBias: 1.46,
      radius: 50,
      baseHp: 4250,
      hpPerRound: 950,
      speed: 102,
      contactDamage: 31,
      abilities: [
        { name: 'Prism Volley', kind: 'coneVolley', cooldown: 1.85, count: 9, spread: 0.14, speed: 346, damageMult: 1.08, color: '#b8f5ff' },
        { name: 'Facet Prison', kind: 'minefield', cooldown: 4.3, count: 6, radius: 88, windup: 0.6, damageMult: 1.3, color: '#ccf9ff' },
        { name: 'Refract Nova', kind: 'radialBurst', cooldown: 3.7, count: 14, speed: 266, damageMult: 1.24, color: '#eaffff' }
      ]
    },
    venom_archon: {
      id: 'venom_archon',
      name: 'Venom Archon',
      color: '#4fb86f',
      accent: '#d7ffe1',
      bgMode: 'venom',
      spriteStyle: 'beast',
      hpBias: 1.28,
      radius: 49,
      baseHp: 3850,
      hpPerRound: 890,
      speed: 108,
      contactDamage: 30,
      abilities: [
        { name: 'Venom Spit', kind: 'coneVolley', cooldown: 1.75, count: 10, spread: 0.15, speed: 328, damageMult: 1.04, color: '#9effb4' },
        { name: 'Serpent Blitz', kind: 'dashStrike', cooldown: 3.2, duration: 0.72, speed: 416, damageMult: 1.72, color: '#b9ffc9' },
        { name: 'Toxin Field', kind: 'minefield', cooldown: 4.1, count: 7, radius: 84, windup: 0.55, damageMult: 1.28, color: '#d8ffe2' }
      ]
    },
    iron_warden: {
      id: 'iron_warden',
      name: 'Iron Warden',
      color: '#8e959f',
      accent: '#f2f5fa',
      bgMode: 'fortress',
      spriteStyle: 'knight',
      hpBias: 1.82,
      radius: 56,
      baseHp: 5000,
      hpPerRound: 1080,
      speed: 90,
      contactDamage: 37,
      abilities: [
        { name: 'Rail Cannon', kind: 'beamSweep', cooldown: 2.8, speed: 452, damageMult: 1.42, color: '#d5dbe4' },
        { name: 'Seismic Stamp', kind: 'targetSlam', cooldown: 4.7, radius: 142, windup: 0.68, damageMult: 1.78, color: '#e2e8f2' },
        { name: 'Scrap Cyclone', kind: 'radialBurst', cooldown: 4.2, count: 17, speed: 262, damageMult: 1.34, color: '#f4f7fc' }
      ]
    }
  };

  Object.assign(BOSS_TYPES, EXTRA_BOSS_TYPES);

  const BOSS_ROTATION = Object.keys(BOSS_TYPES);
  const BOSS_POWERUP_TEMPLATES = {
    speed: {
      label: 'Velocity Sigil',
      textColor: '#9ef5ff',
      modifiers: {
        moveSpeedMult: 1.24,
        attackSpeedMult: 1,
        damageMult: 1,
        critChanceBonus: 0
      }
    },
    damage: {
      label: 'Slayer Sigil',
      textColor: '#ffd29b',
      modifiers: {
        moveSpeedMult: 1,
        attackSpeedMult: 1,
        damageMult: 1.33,
        critChanceBonus: 0
      }
    },
    crit: {
      label: 'Assassin Sigil',
      textColor: '#d5ffe8',
      modifiers: {
        moveSpeedMult: 1,
        attackSpeedMult: 1.18,
        damageMult: 1,
        critChanceBonus: 0.22
      }
    },
    balanced: {
      label: 'War Sigil',
      textColor: '#e3ecff',
      modifiers: {
        moveSpeedMult: 1.08,
        attackSpeedMult: 1.1,
        damageMult: 1.14,
        critChanceBonus: 0.08
      }
    }
  };
  const BOSS_SIGNATURE_ABILITIES = {
    iron_tyrant: { name: 'Anvil Collapse', kind: 'anvilCollapse', cooldown: 8.6, color: '#ffb07f' },
    void_weaver: { name: 'Event Horizon', kind: 'eventHorizon', cooldown: 8.2, color: '#d3c6ff' },
    thorn_hydra: { name: 'Bramble Cage', kind: 'brambleCage', cooldown: 8.9, color: '#a3ffcb' },
    ember_colossus: { name: 'Forge Lances', kind: 'forgeLances', cooldown: 8.4, color: '#ffb98f' },
    frost_revenant: { name: 'Absolute Zero', kind: 'absoluteZero', cooldown: 8.7, color: '#c6ecff' },
    storm_juggernaut: { name: 'Ion Grid', kind: 'ionGrid', cooldown: 8.1, color: '#b8d2ff' },
    sand_wyrm: { name: 'Burrow Eruption', kind: 'burrowEruption', cooldown: 8.5, color: '#ffe0a8' },
    plague_matriarch: { name: 'Spore Nest', kind: 'sporeNest', cooldown: 8.8, color: '#c9ffb9' },
    abyssal_knight: { name: 'Umbral Verdict', kind: 'umbralVerdict', cooldown: 8.3, color: '#c2c5ff' },
    sun_titan: { name: 'Helios Spear', kind: 'heliosSpear', cooldown: 8.1, color: '#ffd88d' },
    moon_oracle: { name: 'Lunar Maze', kind: 'lunarMaze', cooldown: 8.7, color: '#e4e8ff' },
    blood_harbinger: { name: 'Blood Tithe', kind: 'bloodTithe', cooldown: 9.2, color: '#ffb3c3' },
    rune_guardian: { name: 'Glyph Prison', kind: 'glyphPrison', cooldown: 8.8, color: '#d5e2ff' },
    thunder_seraph: { name: 'Sky Judgment', kind: 'skyJudgment', cooldown: 8.2, color: '#e5eeff' },
    bone_leviathan: { name: 'Catacomb Wheel', kind: 'catacombWheel', cooldown: 9.1, color: '#f4efe4' },
    magma_behemoth: { name: 'Mantle Fracture', kind: 'mantleFracture', cooldown: 8.6, color: '#ffc8a2' },
    chrono_reaper: { name: 'Time Split', kind: 'timeSplit', cooldown: 8.4, color: '#d6cbff' },
    crystal_overlord: { name: 'Prism Cathedral', kind: 'prismCathedral', cooldown: 8.9, color: '#dcffff' },
    venom_archon: { name: 'Acid Torrent', kind: 'acidTorrent', cooldown: 8.3, color: '#c9ffdb' },
    iron_warden: { name: 'Bastion Protocol', kind: 'bastionProtocol', cooldown: 9.4, color: '#e5ebf5' }
  };
  const BOSS_MODEL_SIGNATURES = {
    iron_tyrant: { spikes: 10, orbit: 2, polygon: 6, motion: 2.1, offset: 0.08 },
    void_weaver: { spikes: 5, orbit: 7, polygon: 9, motion: 3.2, offset: 0.37 },
    thorn_hydra: { spikes: 12, orbit: 3, polygon: 5, motion: 2.8, offset: 0.19 },
    ember_colossus: { spikes: 11, orbit: 4, polygon: 7, motion: 2.4, offset: 0.44 },
    frost_revenant: { spikes: 8, orbit: 6, polygon: 8, motion: 2.7, offset: 0.61 },
    storm_juggernaut: { spikes: 9, orbit: 5, polygon: 4, motion: 3.5, offset: 0.73 },
    sand_wyrm: { spikes: 13, orbit: 1, polygon: 10, motion: 2.2, offset: 0.29 },
    plague_matriarch: { spikes: 7, orbit: 8, polygon: 6, motion: 2.9, offset: 0.54 },
    abyssal_knight: { spikes: 14, orbit: 2, polygon: 3, motion: 3.1, offset: 0.86 },
    sun_titan: { spikes: 16, orbit: 5, polygon: 12, motion: 2.6, offset: 0.95 },
    moon_oracle: { spikes: 6, orbit: 9, polygon: 11, motion: 3.4, offset: 0.12 },
    blood_harbinger: { spikes: 15, orbit: 3, polygon: 5, motion: 2.45, offset: 0.52 },
    rune_guardian: { spikes: 8, orbit: 4, polygon: 8, motion: 2.75, offset: 0.34 },
    thunder_seraph: { spikes: 12, orbit: 6, polygon: 4, motion: 3.7, offset: 0.24 },
    bone_leviathan: { spikes: 17, orbit: 1, polygon: 9, motion: 2.15, offset: 0.67 },
    magma_behemoth: { spikes: 18, orbit: 2, polygon: 7, motion: 2.33, offset: 0.14 },
    chrono_reaper: { spikes: 9, orbit: 7, polygon: 10, motion: 3.8, offset: 0.41 },
    crystal_overlord: { spikes: 10, orbit: 10, polygon: 12, motion: 2.95, offset: 0.78 },
    venom_archon: { spikes: 11, orbit: 5, polygon: 6, motion: 3.05, offset: 0.57 },
    iron_warden: { spikes: 20, orbit: 2, polygon: 4, motion: 1.95, offset: 0.05 }
  };
  const PICKUP_TYPES = [
    { id: 'haste_injector', name: 'Haste Injector', color: '#8de8ff', accent: '#dff8ff', duration: 0 },
    { id: 'titan_heart', name: 'Titan Heart', color: '#ffb27f', accent: '#ffe2ca', duration: 0 },
    { id: 'crit_lens', name: 'Crit Lens', color: '#ffe89a', accent: '#fff8d3', duration: 0 },
    { id: 'range_relay', name: 'Range Relay', color: '#a9bcff', accent: '#e4ebff', duration: 0 },
    { id: 'guardian_shell', name: 'Guardian Shell', color: '#9fd7ff', accent: '#e3f4ff', duration: 0 },
    { id: 'vampiric_claw', name: 'Vampiric Claw', color: '#ff9bb5', accent: '#ffdce8', duration: 0 },
    { id: 'orb_harvester', name: 'Orb Harvester', color: '#5ef8ff', accent: '#d8fcff', duration: 0 },
    { id: 'dash_booster', name: 'Dash Booster', color: '#8bffd9', accent: '#e5fff6', duration: 0 },
    { id: 'shield_pulse', name: 'Shield Pulse', color: '#b2ecff', accent: '#eefcff', duration: 0 },
    { id: 'nova_emitter', name: 'Nova Emitter', color: '#ffc78f', accent: '#fff0df', duration: 0 },
    { id: 'chain_spark', name: 'Chain Spark', color: '#bfc7ff', accent: '#edf0ff', duration: 0 },
    { id: 'magnetic_core', name: 'Magnetic Core', color: '#9fffe2', accent: '#e8fff7', duration: 0 },
    { id: 'quake_boots', name: 'Quake Boots', color: '#ffd39a', accent: '#fff0dc', duration: 0 },
    { id: 'phoenix_feather', name: 'Phoenix Feather', color: '#ffbb7d', accent: '#ffe7c8', duration: 0 },
    { id: 'frost_aura', name: 'Frost Aura', color: '#b7e9ff', accent: '#effaff', duration: 0 },
    { id: 'ricochet_rune', name: 'Ricochet Rune', color: '#d6e2ff', accent: '#f4f8ff', duration: 0 },
    { id: 'berserker_sigil', name: 'Berserker Sigil', color: '#ff9d8f', accent: '#ffe2dc', duration: 0 },
    { id: 'cleanse_bloom', name: 'Cleanse Bloom', color: '#c8ffbe', accent: '#efffe9', duration: 0 },
    { id: 'adrenaline_flux', name: 'Adrenaline Flux', color: '#a6ffd0', accent: '#ecfff5', duration: 0 },
    { id: 'overclock_core', name: 'Overclock Core', color: '#b5c6ff', accent: '#edf1ff', duration: 0 }
  ];
  const PICKUP_INDEX = PICKUP_TYPES.reduce((acc, pickup) => {
    acc[pickup.id] = pickup;
    return acc;
  }, {});

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const menuOverlay = document.getElementById('menuOverlay');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const gameOverSummary = document.getElementById('gameOverSummary');
  const playerNameInput = document.getElementById('playerName');
  const characterGrid = document.getElementById('characterGrid');

  const hpFill = document.getElementById('hpFill');
  const hpText = document.getElementById('hpText');
  const energyFill = document.getElementById('energyFill');
  const energyText = document.getElementById('energyText');
  const timeText = document.getElementById('timeText');
  const killsText = document.getElementById('killsText');
  const bossText = document.getElementById('bossText');
  const leaderboardList = document.getElementById('leaderboardList');
  const gameOverLeaderboard = document.getElementById('gameOverLeaderboard');

  const world = {
    width: canvas.width,
    height: canvas.height,
    centerX: canvas.width / 2,
    centerY: canvas.height / 2
  };

  const state = {
    phase: 'menu',
    runTime: 0,
    kills: 0,
    bossesDefeated: 0,
    bossRound: 0,
    nextBossTime: 72,
    selectedCharacter: 'knight',
    leaderboard: []
  };

  const input = {
    w: false,
    a: false,
    s: false,
    d: false,
    attackHeld: false
  };

  let player = null;
  let enemies = [];
  let projectiles = [];
  let orbs = [];
  let pickups = [];
  let particles = [];
  let effects = [];
  let telegraphs = [];
  let floatingTexts = [];
  let activeBoss = null;
  let queuedEnemySpawns = [];
  let bossOrderPool = [];

  let spawnTimer = 0;
  let bossHealOrbTimer = 0;
  let pickupSpawnTimer = 0;
  let lastFrameTime = performance.now();
  let enemyIdCounter = 1;
  let projectileIdCounter = 1;

  const camera = {
    shakeTime: 0,
    shakePower: 0,
    shakeMaxTime: 0
  };

  const spriteLibrary = {
    players: {},
    enemies: {},
    bosses: {},
    weapons: {}
  };

  const EXTERNAL_SPRITE_MANIFEST = {
    players: {
      knight: {
        scale: 0.5,
        frames: [
          'assets/sprites/players/knight_idle_0.svg',
          'assets/sprites/players/knight_idle_1.svg',
          'assets/sprites/players/knight_attack.svg'
        ]
      },
      rogue: {
        scale: 0.5,
        frames: [
          'assets/sprites/players/rogue_idle_0.svg',
          'assets/sprites/players/rogue_idle_1.svg',
          'assets/sprites/players/rogue_attack.svg'
        ]
      },
      wizard: {
        scale: 0.5,
        frames: [
          'assets/sprites/players/wizard_idle_0.svg',
          'assets/sprites/players/wizard_idle_1.svg',
          'assets/sprites/players/wizard_cast.svg'
        ]
      }
    },
    enemies: {
      raider: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/raider_0.svg', 'assets/sprites/enemies/raider_1.svg']
      },
      brute: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/brute_0.svg', 'assets/sprites/enemies/brute_1.svg']
      },
      stalker: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/stalker_0.svg', 'assets/sprites/enemies/stalker_1.svg']
      },
      arcanist: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/arcanist_0.svg', 'assets/sprites/enemies/arcanist_1.svg']
      },
      leech: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/leech_0.svg', 'assets/sprites/enemies/leech_1.svg']
      },
      sentinel: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/sentinel_0.svg', 'assets/sprites/enemies/sentinel_1.svg']
      },
      splitter: {
        scale: 0.56,
        frames: ['assets/sprites/enemies/splitter_0.svg', 'assets/sprites/enemies/splitter_1.svg']
      }
    },
    bossStyles: {
      colossus: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/colossus_0.svg', 'assets/sprites/bosses/colossus_1.svg', 'assets/sprites/bosses/colossus_2.svg']
      },
      sorcerer: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/sorcerer_0.svg', 'assets/sprites/bosses/sorcerer_1.svg', 'assets/sprites/bosses/sorcerer_2.svg']
      },
      beast: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/beast_0.svg', 'assets/sprites/bosses/beast_1.svg', 'assets/sprites/bosses/beast_2.svg']
      },
      wraith: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/wraith_0.svg', 'assets/sprites/bosses/wraith_1.svg', 'assets/sprites/bosses/wraith_2.svg']
      },
      serpent: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/serpent_0.svg', 'assets/sprites/bosses/serpent_1.svg', 'assets/sprites/bosses/serpent_2.svg']
      },
      knight: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/knight_0.svg', 'assets/sprites/bosses/knight_1.svg', 'assets/sprites/bosses/knight_2.svg']
      },
      angel: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/angel_0.svg', 'assets/sprites/bosses/angel_1.svg', 'assets/sprites/bosses/angel_2.svg']
      },
      reaper: {
        scale: 0.6,
        frames: ['assets/sprites/bosses/reaper_0.svg', 'assets/sprites/bosses/reaper_1.svg', 'assets/sprites/bosses/reaper_2.svg']
      }
    },
    weapons: {
      knightSword: {
        scale: 0.38,
        path: 'assets/sprites/weapons/knight_sword.svg'
      },
      rogueDagger: {
        scale: 0.32,
        path: 'assets/sprites/weapons/rogue_dagger_main.svg'
      },
      rogueDaggerOff: {
        scale: 0.32,
        path: 'assets/sprites/weapons/rogue_dagger_off.svg'
      },
      wizardStaff: {
        scale: 0.34,
        frames: ['assets/sprites/weapons/wizard_staff_idle.svg', 'assets/sprites/weapons/wizard_staff_cast.svg']
      }
    }
  };

  function createSpriteCanvas(width, height, pixelSize, drawFrame) {
    const sprite = document.createElement('canvas');
    sprite.width = width * pixelSize;
    sprite.height = height * pixelSize;
    const sctx = sprite.getContext('2d');
    sctx.imageSmoothingEnabled = false;
    drawFrame(sctx, pixelSize);
    return sprite;
  }

  function px(sctx, pixelSize, x, y, w, h, color) {
    sctx.fillStyle = color;
    sctx.fillRect(Math.round(x * pixelSize), Math.round(y * pixelSize), Math.round(w * pixelSize), Math.round(h * pixelSize));
  }

  function buildPlayerSprites() {
    spriteLibrary.players.knight = [0, 1, 2].map((frame) => createSpriteCanvas(16, 18, 3, (sctx, p) => {
      const stride = frame === 1 ? 1 : 0;
      const attackPose = frame === 2;
      const bodyX = attackPose ? 4 : 3;

      px(sctx, p, 5, 0, 6, 1, '#d7be8f');
      px(sctx, p, 4, 1, 8, 1, '#bcc7d8');
      px(sctx, p, 3, 2, 10, 3, '#9eaac1');
      px(sctx, p, 4, 4, 8, 1, '#1f2633');
      px(sctx, p, bodyX, 6, 10, 6, '#7a8ea8');
      px(sctx, p, bodyX + 1, 7, 8, 2, '#95a8bf');
      px(sctx, p, bodyX - 2, 7, 2, 4, '#d7c29e');
      px(sctx, p, bodyX + 10, 7, 2, 4, '#d7c29e');
      px(sctx, p, bodyX + 2, 12 + stride, 2, 4, '#3a4353');
      px(sctx, p, bodyX + 6, 12 + (1 - stride), 2, 4, '#3a4353');
      px(sctx, p, bodyX + 1, 16 + stride, 3, 1, '#94784d');
      px(sctx, p, bodyX + 5, 16 + (1 - stride), 3, 1, '#94784d');
      px(sctx, p, bodyX - 1, 8, 1, 5, '#c2d9ef');
      px(sctx, p, bodyX - 2, 7, 1, 6, '#7c8ea4');
    }));

    spriteLibrary.players.rogue = [0, 1, 2].map((frame) => createSpriteCanvas(16, 18, 3, (sctx, p) => {
      const stride = frame === 1 ? 1 : 0;
      const attackPose = frame === 2;
      const cloakShift = attackPose ? 1 : 0;

      px(sctx, p, 5, 1, 6, 1, '#1f2c2d');
      px(sctx, p, 4, 2, 8, 2, '#284340');
      px(sctx, p, 3, 4, 10, 3, '#1f3735');
      px(sctx, p, 5, 5, 2, 1, '#9bfbe6');
      px(sctx, p, 9, 5, 2, 1, '#9bfbe6');
      px(sctx, p, 4 + cloakShift, 7, 8, 7, '#2d5b54');
      px(sctx, p, 2 + cloakShift, 9, 2, 3, '#233e3b');
      px(sctx, p, 12 + cloakShift, 9, 2, 3, '#233e3b');
      px(sctx, p, 5 + cloakShift, 14 + stride, 2, 3, '#213332');
      px(sctx, p, 9 + cloakShift, 14 + (1 - stride), 2, 3, '#213332');
      px(sctx, p, 3 + cloakShift, 10, 1, 5, '#d3fff4');
      px(sctx, p, 12 + cloakShift, 10, 1, 5, '#d3fff4');
    }));

    spriteLibrary.players.wizard = [0, 1, 2].map((frame) => createSpriteCanvas(16, 20, 3, (sctx, p) => {
      const stride = frame === 1 ? 1 : 0;
      const castPose = frame === 2;

      px(sctx, p, 7, 0, 2, 1, '#b8c6ff');
      px(sctx, p, 6, 1, 4, 1, '#6e83d8');
      px(sctx, p, 5, 2, 6, 1, '#566ec7');
      px(sctx, p, 4, 3, 8, 1, '#4c63b3');
      px(sctx, p, 3, 4, 10, 1, '#41569f');
      px(sctx, p, 5, 5, 6, 3, '#d7b085');
      px(sctx, p, 5, 8, 6, 3, '#f6f1e9');
      px(sctx, p, 4, 11, 8, 5, '#3656b6');
      px(sctx, p, 3, 12, 2, 4, '#2a438f');
      px(sctx, p, 11, 12, 2, 4, '#2a438f');
      px(sctx, p, 6, 16 + stride, 2, 3, '#1e2f67');
      px(sctx, p, 8, 16 + (1 - stride), 2, 3, '#1e2f67');
      if (castPose) {
        px(sctx, p, 12, 7, 1, 6, '#c7d7ff');
      }
    }));
  }

  function buildEnemySprites() {
    spriteLibrary.enemies.raider = [0, 1].map((frame) => createSpriteCanvas(16, 16, 3, (sctx, p) => {
      const stride = frame === 1 ? 1 : 0;
      px(sctx, p, 4, 2, 8, 2, '#7f1b2f');
      px(sctx, p, 4, 4, 8, 2, '#ffd3b4');
      px(sctx, p, 5, 5, 2, 1, '#1b1b1f');
      px(sctx, p, 9, 5, 2, 1, '#1b1b1f');
      px(sctx, p, 3, 6, 10, 5, '#91384f');
      px(sctx, p, 4, 11 + stride, 3, 3, '#43222d');
      px(sctx, p, 9, 11 + (1 - stride), 3, 3, '#43222d');
      px(sctx, p, 12, 7, 1, 5, '#e7e9ef');
    }));

    spriteLibrary.enemies.brute = [0, 1].map((frame) => createSpriteCanvas(18, 18, 3, (sctx, p) => {
      const stomp = frame === 1 ? 1 : 0;
      px(sctx, p, 5, 1, 8, 3, '#d67144');
      px(sctx, p, 4, 4, 10, 4, '#ff9462');
      px(sctx, p, 3, 8, 12, 6, '#cc5a34');
      px(sctx, p, 1, 9, 3, 5, '#a94929');
      px(sctx, p, 14, 9, 3, 5, '#a94929');
      px(sctx, p, 5, 14 + stomp, 3, 3, '#53271f');
      px(sctx, p, 10, 14 + (1 - stomp), 3, 3, '#53271f');
      px(sctx, p, 6, 5, 2, 1, '#ffe7bf');
      px(sctx, p, 10, 5, 2, 1, '#ffe7bf');
    }));

    spriteLibrary.enemies.stalker = [0, 1].map((frame) => createSpriteCanvas(15, 16, 3, (sctx, p) => {
      const pulse = frame === 1 ? '#ffd7ff' : '#f09dff';
      px(sctx, p, 5, 1, 5, 1, '#6f2b82');
      px(sctx, p, 4, 2, 7, 2, '#5a2d74');
      px(sctx, p, 3, 4, 9, 7, '#4a2463');
      px(sctx, p, 5, 5, 1, 1, pulse);
      px(sctx, p, 9, 5, 1, 1, pulse);
      px(sctx, p, 4, 11, 2, 4, '#2f1841');
      px(sctx, p, 9, 11, 2, 4, '#2f1841');
    }));

    spriteLibrary.enemies.arcanist = [0, 1].map((frame) => createSpriteCanvas(16, 17, 3, (sctx, p) => {
      const orb = frame === 1 ? '#f4f8ff' : '#cfdcff';
      px(sctx, p, 6, 1, 4, 1, '#6a89d0');
      px(sctx, p, 5, 2, 6, 2, '#5474ba');
      px(sctx, p, 4, 4, 8, 2, '#93b1ec');
      px(sctx, p, 4, 6, 8, 6, '#3f5c9c');
      px(sctx, p, 3, 7, 1, 6, '#2d4277');
      px(sctx, p, 12, 7, 1, 6, '#2d4277');
      px(sctx, p, 6, 12, 2, 4, '#24365f');
      px(sctx, p, 8, 12, 2, 4, '#24365f');
      px(sctx, p, 12, 3, 1, 8, '#d4e0ff');
      px(sctx, p, 12, 2, 2, 2, orb);
    }));

    spriteLibrary.enemies.leech = [0, 1].map((frame) => createSpriteCanvas(16, 12, 3, (sctx, p) => {
      const wiggle = frame === 1 ? 1 : 0;
      px(sctx, p, 2, 4 + wiggle, 12, 4, '#329b62');
      px(sctx, p, 1, 5 + wiggle, 2, 2, '#3ab16d');
      px(sctx, p, 13, 5 + wiggle, 2, 2, '#3ab16d');
      px(sctx, p, 4, 5 + wiggle, 2, 2, '#7df3ab');
      px(sctx, p, 8, 5 + wiggle, 2, 2, '#7df3ab');
      px(sctx, p, 6, 8 + wiggle, 4, 1, '#26744b');
    }));

    spriteLibrary.enemies.sentinel = [0, 1].map((frame) => createSpriteCanvas(18, 18, 3, (sctx, p) => {
      const pulse = frame === 1 ? '#ffeecf' : '#fff5df';
      px(sctx, p, 5, 1, 8, 3, '#be8f58');
      px(sctx, p, 4, 4, 10, 8, '#d2a973');
      px(sctx, p, 2, 6, 2, 8, '#9f7748');
      px(sctx, p, 14, 6, 2, 8, '#9f7748');
      px(sctx, p, 6, 12, 2, 4, '#60472f');
      px(sctx, p, 10, 12, 2, 4, '#60472f');
      px(sctx, p, 1, 7, 1, 6, pulse);
      px(sctx, p, 7, 6, 4, 2, '#fff5df');
    }));

    spriteLibrary.enemies.splitter = [0, 1].map((frame) => createSpriteCanvas(16, 16, 3, (sctx, p) => {
      const glow = frame === 1 ? '#ffe3ff' : '#ffd2ff';
      px(sctx, p, 7, 1, 2, 2, '#ff9bf9');
      px(sctx, p, 5, 3, 6, 4, '#d96ad2');
      px(sctx, p, 4, 7, 8, 5, '#b84ab2');
      px(sctx, p, 6, 12, 4, 2, '#92368d');
      px(sctx, p, 7, 4, 1, 8, glow);
      px(sctx, p, 8, 5, 1, 7, glow);
    }));
  }

  function drawProceduralBossFrame(sctx, p, type, frame) {
    const sig = BOSS_MODEL_SIGNATURES[type.id] || { spikes: 8, orbit: 4, polygon: 6, offset: 0.2 };
    const hash = getStringHash(type.id);
    const dark = darkenColor(type.color, 0.34);
    const deeper = darkenColor(type.color, 0.56);
    const light = lightenColor(type.accent, 0.16);
    const bright = lightenColor(type.accent, 0.36);
    const wobble = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
    const lift = frame === 1 ? -1 : (frame === 2 ? 1 : 0);
    const variant = hash % 6;

    if (variant === 0) {
      px(sctx, p, 9 + wobble, 5, 16, 4, light);
      px(sctx, p, 7 + wobble, 9, 20, 11, type.color);
      px(sctx, p, 5, 12, 3, 9, dark);
      px(sctx, p, 27, 12, 3, 9, dark);
      px(sctx, p, 10, 20 + lift, 6, 8, deeper);
      px(sctx, p, 18, 20 - lift, 6, 8, deeper);
    } else if (variant === 1) {
      px(sctx, p, 7 + wobble, 8, 20, 9, type.color);
      px(sctx, p, 5 + wobble, 6, 7, 4, dark);
      px(sctx, p, 22 + wobble, 6, 7, 4, dark);
      px(sctx, p, 8, 17, 18, 9, deeper);
      px(sctx, p, 6, 20, 4, 6, dark);
      px(sctx, p, 24, 20, 4, 6, dark);
    } else if (variant === 2) {
      px(sctx, p, 11, 3, 12, 3, light);
      px(sctx, p, 10, 6, 14, 4, type.color);
      px(sctx, p, 8 + wobble, 10, 18, 11, dark);
      px(sctx, p, 7 + wobble, 21, 20, 6, deeper);
      px(sctx, p, 3, 10, 4, 10, light);
      px(sctx, p, 27, 10, 4, 10, light);
    } else if (variant === 3) {
      px(sctx, p, 12, 4, 10, 4, bright);
      px(sctx, p, 9, 8, 16, 8, type.color);
      px(sctx, p, 7, 15, 20, 11, dark);
      px(sctx, p, 6 + wobble, 20, 4, 7, deeper);
      px(sctx, p, 24 - wobble, 20, 4, 7, deeper);
      px(sctx, p, 14, 3, 1, 5, light);
      px(sctx, p, 19, 2, 1, 5, light);
    } else if (variant === 4) {
      px(sctx, p, 10, 6, 14, 10, type.color);
      px(sctx, p, 6 + wobble, 7, 4, 8, dark);
      px(sctx, p, 24 + wobble, 7, 4, 8, dark);
      px(sctx, p, 8, 16, 18, 11, deeper);
      px(sctx, p, 12, 2, 1, 6, light);
      px(sctx, p, 17, 1, 1, 6, light);
      px(sctx, p, 22, 2, 1, 6, light);
    } else {
      px(sctx, p, 10, 4, 14, 5, type.color);
      px(sctx, p, 8 + wobble, 9, 18, 10, dark);
      px(sctx, p, 7 + wobble, 18, 20, 9, deeper);
      px(sctx, p, 5, 13, 2, 8, light);
      px(sctx, p, 27, 13, 2, 8, light);
      px(sctx, p, 10, 2, 3, 2, light);
      px(sctx, p, 21, 2, 3, 2, light);
    }

    const eyeY = 8 + (hash % 4);
    const eyeGap = 3 + (hash % 4);
    px(sctx, p, 17 - eyeGap, eyeY, 2, 1, '#ffffff');
    px(sctx, p, 17 + eyeGap - 2, eyeY, 2, 1, '#ffffff');

    const spikes = Math.max(4, Math.min(11, sig.spikes));
    for (let i = 0; i < spikes; i += 1) {
      const angle = (Math.PI * 2 * i) / spikes + sig.offset + wobble * 0.04;
      const sx = clamp(Math.round(17 + Math.cos(angle) * (11 + (i % 2))), 0, 33);
      const sy = clamp(Math.round(14 + Math.sin(angle) * (10 + (i % 2))), 0, 29);
      px(sctx, p, sx, sy, 1, 1, i % 2 === 0 ? light : bright);
    }

    const orbitCount = Math.max(2, Math.min(7, sig.orbit));
    for (let i = 0; i < orbitCount; i += 1) {
      const phase = frame * 0.7 + i * (Math.PI * 2 / orbitCount);
      const ox = clamp(Math.round(17 + Math.cos(phase + sig.offset) * 8), 0, 33);
      const oy = clamp(Math.round(14 + Math.sin(phase + sig.offset) * 5), 0, 29);
      px(sctx, p, ox, oy, 1, 1, light);
    }
  }

  function buildBossSprites() {
    Object.values(BOSS_TYPES).forEach((type) => {
      spriteLibrary.bosses[type.id] = [0, 1, 2].map((frame) => createSpriteCanvas(34, 30, 3, (sctx, p) => {
        drawProceduralBossFrame(sctx, p, type, frame);
      }));
    });

    Object.values(BOSS_TYPES).forEach((type) => {
      const frames = spriteLibrary.bosses[type.id];
      if (!frames || !frames.length) return;
      spriteLibrary.bosses[type.id] = frames.map((frame) => stylizeBossFrameUnique(frame, type));
    });
  }

  function buildWeaponSprites() {
    spriteLibrary.weapons.knightSword = createSpriteCanvas(18, 6, 3, (sctx, p) => {
      px(sctx, p, 4, 2, 11, 2, '#eef2f9');
      px(sctx, p, 3, 2, 1, 2, '#c8d3e4');
      px(sctx, p, 2, 2, 1, 2, '#a9b9d2');
      px(sctx, p, 1, 1, 1, 4, '#8b5d35');
      px(sctx, p, 0, 2, 2, 2, '#d2c198');
      px(sctx, p, 3, 1, 1, 4, '#b1bed4');
      px(sctx, p, 14, 2, 2, 2, '#f7fbff');
      px(sctx, p, 16, 2, 1, 2, '#d8e2f2');
    });

    spriteLibrary.weapons.rogueDagger = createSpriteCanvas(12, 5, 3, (sctx, p) => {
      px(sctx, p, 3, 2, 6, 1, '#e8fff9');
      px(sctx, p, 2, 2, 1, 1, '#bee8dc');
      px(sctx, p, 1, 2, 1, 1, '#8cc6b8');
      px(sctx, p, 0, 1, 1, 3, '#2a4741');
      px(sctx, p, 10, 2, 1, 1, '#f7fffd');
    });

    spriteLibrary.weapons.rogueDaggerOff = createSpriteCanvas(12, 5, 3, (sctx, p) => {
      px(sctx, p, 3, 2, 6, 1, '#f0fffb');
      px(sctx, p, 2, 2, 1, 1, '#c9efe5');
      px(sctx, p, 1, 2, 1, 1, '#98cec0');
      px(sctx, p, 0, 1, 1, 3, '#23403a');
      px(sctx, p, 10, 2, 1, 1, '#ffffff');
    });

    spriteLibrary.weapons.wizardStaff = [0, 1].map((frame) => createSpriteCanvas(16, 7, 3, (sctx, p) => {
      const orb = frame === 1 ? '#ffffff' : '#dce7ff';
      px(sctx, p, 1, 3, 12, 1, '#8d6c49');
      px(sctx, p, 2, 4, 10, 1, '#6f5438');
      px(sctx, p, 12, 2, 1, 3, '#7f6244');
      px(sctx, p, 13, 2, 2, 3, '#af8e65');
      px(sctx, p, 14, 1, 2, 5, '#6e83d6');
      px(sctx, p, 15, 2, 1, 3, orb);
    }));
  }

  function buildSprites() {
    buildPlayerSprites();
    buildEnemySprites();
    buildBossSprites();
    buildWeaponSprites();
  }

  function loadImageAsset(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Failed to load sprite: ${src}`));
      image.src = src;
    });
  }

  function rasterizeSprite(image, scale = 1) {
    const canvasSprite = document.createElement('canvas');
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));
    canvasSprite.width = width;
    canvasSprite.height = height;
    const sctx = canvasSprite.getContext('2d');
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(image, 0, 0, width, height);
    return canvasSprite;
  }

  async function loadFrameSet(paths, scale = 1) {
    if (!paths || !paths.length) return [];
    const frames = await Promise.all(paths.map(async(path) => {
      try {
        const image = await loadImageAsset(path);
        return rasterizeSprite(image, scale);
      } catch (error) {
        return null;
      }
    }));
    return frames.filter(Boolean);
  }

  function tintSpriteFrame(frame, color, accent) {
    const tinted = document.createElement('canvas');
    tinted.width = frame.width;
    tinted.height = frame.height;
    const tctx = tinted.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    tctx.drawImage(frame, 0, 0);

    tctx.globalCompositeOperation = 'source-atop';
    tctx.globalAlpha = 0.36;
    tctx.fillStyle = color;
    tctx.fillRect(0, 0, tinted.width, tinted.height);

    tctx.globalCompositeOperation = 'screen';
    tctx.globalAlpha = 0.2;
    const sheen = tctx.createLinearGradient(0, 0, tinted.width, tinted.height);
    sheen.addColorStop(0, withAlpha(accent, 0.55));
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    tctx.fillStyle = sheen;
    tctx.fillRect(0, 0, tinted.width, tinted.height);
    tctx.globalAlpha = 1;
    tctx.globalCompositeOperation = 'source-over';

    return tinted;
  }

  function getStringHash(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i += 1) {
      hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
    }
    return Math.abs(hash);
  }

  function stylizeBossFrameUnique(frame, type) {
    const styled = document.createElement('canvas');
    styled.width = frame.width;
    styled.height = frame.height;
    const sctx = styled.getContext('2d');
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(frame, 0, 0);

    const sig = BOSS_MODEL_SIGNATURES[type.id] || { spikes: 8, orbit: 4, polygon: 6, offset: 0.25 };
    const hash = getStringHash(type.id);
    const w = styled.width;
    const h = styled.height;
    const centerX = w * 0.5;
    const centerY = h * 0.5;

    sctx.globalCompositeOperation = 'screen';
    sctx.globalAlpha = 0.22;
    sctx.fillStyle = type.accent;
    for (let i = 0; i < Math.min(10, sig.spikes); i += 1) {
      const angle = (Math.PI * 2 * i) / Math.max(1, sig.spikes) + (hash % 17) * 0.07;
      const rx = centerX + Math.cos(angle) * (w * 0.22);
      const ry = centerY + Math.sin(angle) * (h * 0.22);
      sctx.fillRect(Math.round(rx), Math.round(ry), 2 + (i % 2), 2 + ((i + 1) % 2));
    }

    sctx.globalAlpha = 0.18;
    sctx.strokeStyle = type.accent;
    sctx.lineWidth = 1;
    sctx.beginPath();
    for (let i = 0; i < Math.max(3, Math.min(12, sig.polygon)); i += 1) {
      const angle = (Math.PI * 2 * i) / Math.max(3, sig.polygon) + sig.offset;
      const px = centerX + Math.cos(angle) * (w * 0.18 + (i % 2));
      const py = centerY + Math.sin(angle) * (h * 0.18 + (i % 2));
      if (i === 0) sctx.moveTo(px, py);
      else sctx.lineTo(px, py);
    }
    sctx.closePath();
    sctx.stroke();

    sctx.globalAlpha = 1;
    sctx.globalCompositeOperation = 'source-over';
    return styled;
  }

  function applyExternalSprites(loaded) {
    Object.entries(loaded.players || {}).forEach(([id, frames]) => {
      if (frames && frames.length) {
        spriteLibrary.players[id] = frames;
      }
    });

    Object.entries(loaded.enemies || {}).forEach(([id, frames]) => {
      if (frames && frames.length) {
        spriteLibrary.enemies[id] = frames;
      }
    });

    if (loaded.weapons.knightSword) {
      spriteLibrary.weapons.knightSword = loaded.weapons.knightSword;
    }
    if (loaded.weapons.rogueDagger) {
      spriteLibrary.weapons.rogueDagger = loaded.weapons.rogueDagger;
    }
    if (loaded.weapons.rogueDaggerOff) {
      spriteLibrary.weapons.rogueDaggerOff = loaded.weapons.rogueDaggerOff;
    }
    if (loaded.weapons.wizardStaff && loaded.weapons.wizardStaff.length) {
      spriteLibrary.weapons.wizardStaff = loaded.weapons.wizardStaff;
    }

    const styleSets = loaded.bossStyles || {};
    Object.values(BOSS_TYPES).forEach((type) => {
      const customFrames = styleSets[type.id];
      if (!customFrames || !customFrames.length) return;
      spriteLibrary.bosses[type.id] = customFrames.map((frame) => stylizeBossFrameUnique(tintSpriteFrame(frame, type.color, type.accent), type));
    });
  }

  async function loadExternalSprites() {
    const loaded = {
      players: {},
      enemies: {},
      bossStyles: {},
      weapons: {}
    };

    const playerEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.players);
    await Promise.all(playerEntries.map(async([id, def]) => {
      loaded.players[id] = await loadFrameSet(def.frames, def.scale);
    }));

    const enemyEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.enemies);
    await Promise.all(enemyEntries.map(async([id, def]) => {
      loaded.enemies[id] = await loadFrameSet(def.frames, def.scale);
    }));

    const bossStyleEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.bossStyles);
    await Promise.all(bossStyleEntries.map(async([style, def]) => {
      loaded.bossStyles[style] = await loadFrameSet(def.frames, def.scale);
    }));

    const swordFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.knightSword.path], EXTERNAL_SPRITE_MANIFEST.weapons.knightSword.scale);
    loaded.weapons.knightSword = swordFrame[0] || null;
    const rogueDaggerFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.rogueDagger.path], EXTERNAL_SPRITE_MANIFEST.weapons.rogueDagger.scale);
    loaded.weapons.rogueDagger = rogueDaggerFrame[0] || null;
    const rogueDaggerOffFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.rogueDaggerOff.path], EXTERNAL_SPRITE_MANIFEST.weapons.rogueDaggerOff.scale);
    loaded.weapons.rogueDaggerOff = rogueDaggerOffFrame[0] || null;
    loaded.weapons.wizardStaff = await loadFrameSet(
      EXTERNAL_SPRITE_MANIFEST.weapons.wizardStaff.frames,
      EXTERNAL_SPRITE_MANIFEST.weapons.wizardStaff.scale
    );

    applyExternalSprites(loaded);
  }

  function drawSpriteCentered(sprite, x, y, options = {}) {
    if (!sprite) return;
    const {
      scale = 1,
      flipX = false,
      yOffset = 0,
      alpha = 1
    } = options;

    const drawW = sprite.width * scale;
    const drawH = sprite.height * scale;
    const previousSmoothing = ctx.imageSmoothingEnabled;
    ctx.save();
    ctx.translate(x, y + yOffset);
    if (flipX) {
      ctx.scale(-1, 1);
    }
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sprite, -drawW / 2, -drawH * 0.62, drawW, drawH);
    ctx.restore();
    ctx.imageSmoothingEnabled = previousSmoothing;
  }

  function drawSpriteRotated(sprite, angle, offsetX, offsetY, options = {}) {
    if (!sprite) return;
    const {
      scale = 1,
      anchorX = 0.2,
      anchorY = 0.5,
      alpha = 1,
      flipY = false
    } = options;

    const drawW = sprite.width * scale;
    const drawH = sprite.height * scale;
    const previousSmoothing = ctx.imageSmoothingEnabled;

    ctx.save();
    ctx.rotate(angle);
    ctx.translate(offsetX, offsetY);
    if (flipY) {
      ctx.scale(1, -1);
    }
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sprite, -drawW * anchorX, -drawH * anchorY, drawW, drawH);
    ctx.restore();
    ctx.imageSmoothingEnabled = previousSmoothing;
  }

  const isMobile = window.matchMedia('(pointer: coarse)').matches;
  if (isMobile) {
    document.getElementById('mobileNote').classList.remove('hidden');
  }

  function init() {
    buildSprites();
    loadExternalSprites().catch((error) => {
      console.warn(error);
    });
    renderCharacterCards();
    bindUI();
    loadLeaderboard().then(() => {
      renderLeaderboard(state.leaderboard, leaderboardList);
      renderLeaderboard(state.leaderboard, gameOverLeaderboard);
    });
    updateHud();
    requestAnimationFrame(gameLoop);
  }

  function bindUI() {
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('playAgainBtn').addEventListener('click', () => {
      gameOverOverlay.classList.remove('visible');
      menuOverlay.classList.add('visible');
      state.phase = 'menu';
    });
    document.getElementById('resumeBtn').addEventListener('click', () => togglePause(false));
    document.getElementById('pauseBtn').addEventListener('click', () => togglePause());

    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (key === ' ' || key === 'shift' || key === 'w' || key === 'a' || key === 's' || key === 'd' || key === 'e' || key === 'q') {
        event.preventDefault();
      }

      if (key === 'w') input.w = true;
      if (key === 'a') input.a = true;
      if (key === 's') input.s = true;
      if (key === 'd') input.d = true;
      if (key === ' ') input.attackHeld = true;

      if (state.phase !== 'playing' || !player) {
        if ((key === 'escape' || key === 'p') && state.phase === 'paused') {
          togglePause(false);
        }
        return;
      }

      if (key === ' ') attemptAttack();
      if (key === 'shift' && !event.repeat) attemptShield();
      if (key === 'e') attemptDash();
      if (key === 'q' && !event.repeat) attemptSpecial();
      if (key === 'escape' || key === 'p') togglePause();
    });

    window.addEventListener('keyup', (event) => {
      const key = event.key.toLowerCase();
      if (key === 'w') input.w = false;
      if (key === 'a') input.a = false;
      if (key === 's') input.s = false;
      if (key === 'd') input.d = false;
      if (key === ' ') input.attackHeld = false;
    });
  }

  function renderCharacterCards() {
    characterGrid.innerHTML = '';
    Object.values(CHARACTER_TYPES).forEach((character) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `character-card${character.id === state.selectedCharacter ? ' active' : ''}`;
      card.innerHTML = `
        <h3>${character.name}</h3>
        <p>${character.blurb}</p>
        <p class="character-stats">HP ${character.maxHp} · DMG ${character.baseDamage} · SPD ${Math.round(character.speed / 10)}</p>
      `;
      card.addEventListener('click', () => {
        state.selectedCharacter = character.id;
        renderCharacterCards();
      });
      characterGrid.appendChild(card);
    });
  }

  function createPlayer() {
    const chosen = CHARACTER_TYPES[state.selectedCharacter];
    const name = (playerNameInput.value || '').trim().slice(0, 20) || 'Player';

    return {
      name,
      classId: chosen.id,
      className: chosen.name,
      color: chosen.color,
      glow: chosen.glow,
      x: world.centerX,
      y: world.centerY,
      radius: 16,
      facing: { x: 1, y: 0 },
      maxHp: chosen.maxHp,
      hp: chosen.maxHp,
      speed: chosen.speed,
      baseDamage: chosen.baseDamage,
      attackRange: chosen.attackRange,
      attackCooldownTime: chosen.attackCooldown,
      attackCooldown: 0,
      attackKind: chosen.attackKind,
      specialName: chosen.specialName,
      specialCooldownTime: chosen.specialCooldown,
      specialCost: chosen.specialCost,
      specialCooldown: 0,
      specialActiveTime: 0,
      specialPulse: 0,
      specialAux: 0,
      attackAnimTime: 0,
      attackAnimDuration: chosen.id === 'rogue' ? 0.3 : (chosen.id === 'knight' ? 0.28 : 0.2),
      attackAnimAlt: 1,
      critChance: chosen.critChance,
      energyPower: chosen.energyPower,
      blockMultiplier: chosen.blockMultiplier,
      shieldDurationTime: chosen.blockDuration,
      shieldCooldownTime: chosen.blockCooldown,
      shieldTime: 0,
      shieldCooldown: 0,
      blocking: false,
      dashCooldownTime: 15,
      dashDurationTime: chosen.dashDuration,
      dashSpeed: chosen.dashSpeed,
      dashCooldown: 0,
      dashTime: 0,
      dashVelX: 0,
      dashVelY: 0,
      invulnerable: 0,
      energy: 0,
      energyLevel: 0,
      peakEnergyLevel: 0,
      activeBossPowerup: null,
      slowTime: 0,
      slowFactor: 1,
      invertControlsTime: 0,
      bleedTime: 0,
      bleedTick: 0,
      healBlockTime: 0,
      pickupTimers: PICKUP_TYPES.reduce((acc, pickup) => {
        acc[pickup.id] = 0;
        return acc;
      }, {}),
      pickupNovaPulse: 0,
      pickupSparkPulse: 0,
      pickupShieldPulse: 0,
      pickupFrostPulse: 0,
      pickupQuakePulse: 0,
      rogueZigzagBurstsLeft: 0,
      rogueZigzagPulse: 0,
      rogueZigzagDir: 1,
      hitFlash: 0,
      animSeed: Math.random() * 100
    };
  }

  function resetRuntimeState() {
    enemies = [];
    projectiles = [];
    orbs = [];
    pickups = [];
    particles = [];
    effects = [];
    telegraphs = [];
    floatingTexts = [];
    activeBoss = null;
    queuedEnemySpawns = [];
    bossOrderPool = [];
    spawnTimer = 1;
    bossHealOrbTimer = 0;
    pickupSpawnTimer = PICKUP_SPAWN_INTERVAL_MIN + Math.random() * (PICKUP_SPAWN_INTERVAL_MAX - PICKUP_SPAWN_INTERVAL_MIN);
    state.runTime = 0;
    state.kills = 0;
    state.bossesDefeated = 0;
    state.bossRound = 0;
    state.nextBossTime = 72;
    camera.shakeTime = 0;
    camera.shakePower = 0;
    camera.shakeMaxTime = 0;
  }

  function startGame() {
    player = createPlayer();
    resetRuntimeState();
    state.phase = 'playing';
    input.attackHeld = false;

    menuOverlay.classList.remove('visible');
    pauseOverlay.classList.remove('visible');
    gameOverOverlay.classList.remove('visible');

    pushFloatingText('Survive. Grow stronger. Defeat bosses.', world.centerX, 58, '#d6def0', 1.2, 24);
    updateHud();
  }

  function endGame() {
    state.phase = 'gameover';
    input.attackHeld = false;

    const result = {
      name: player.name,
      classId: player.classId,
      className: player.className,
      time: state.runTime,
      kills: state.kills,
      bossesDefeated: state.bossesDefeated,
      energy: player.energy,
      date: new Date().toISOString()
    };

    gameOverSummary.textContent = `${result.name} survived ${formatTime(result.time)} as ${result.className}. ` +
      `${result.kills} enemies and ${result.bossesDefeated} bosses defeated. ${result.energy} energy collected.`;

    saveScore(result).then(() => {
      renderLeaderboard(state.leaderboard, leaderboardList);
      renderLeaderboard(state.leaderboard, gameOverLeaderboard);
      gameOverOverlay.classList.add('visible');
    });
  }

  function togglePause(force) {
    if (state.phase !== 'playing' && state.phase !== 'paused') return;

    const shouldPause = typeof force === 'boolean' ? force : state.phase === 'playing';
    if (shouldPause && state.phase === 'playing') {
      state.phase = 'paused';
      input.attackHeld = false;
      pauseOverlay.classList.add('visible');
      return;
    }

    if (!shouldPause && state.phase === 'paused') {
      state.phase = 'playing';
      input.attackHeld = false;
      pauseOverlay.classList.remove('visible');
    }
  }

  function attemptShield() {
    if (!player || state.phase !== 'playing') return;
    if (player.shieldTime > 0 || player.shieldCooldown > 0 || player.dashTime > 0) return;

    player.shieldTime = player.shieldDurationTime;
    player.shieldCooldown = player.shieldCooldownTime;
    player.blocking = true;

    pushRing(player.x, player.y, player.radius + 8, '#9dd8ff', 0.2, 105, 4);
    pushFloatingText('SHIELD', player.x, player.y - 26, '#cfefff', 0.26, 16);
  }

  function attemptDash() {
    if (!player || state.phase !== 'playing') return;
    if (player.dashCooldown > 0 || player.dashTime > 0 || player.blocking) return;

    const pickupEffects = getPickupEffects();
    const dir = movementDirection();
    const moveX = dir.x === 0 && dir.y === 0 ? player.facing.x : dir.x;
    const moveY = dir.x === 0 && dir.y === 0 ? player.facing.y : dir.y;

    player.dashVelX = moveX * player.dashSpeed * pickupEffects.dashSpeedMult;
    player.dashVelY = moveY * player.dashSpeed * pickupEffects.dashSpeedMult;
    player.dashTime = player.dashDurationTime;
    player.dashCooldown = player.dashCooldownTime * pickupEffects.dashCooldownMult;
    player.invulnerable = Math.max(player.invulnerable, player.dashDurationTime * 0.9);

    if (pickupEffects.quakeDamage > 0 && player.pickupQuakePulse <= 0) {
      player.pickupQuakePulse = 0.65;
      damageTargetsInRange(player.x, player.y, 72, pickupEffects.quakeDamage + player.energy * 0.12, {
        source: 'player',
        knockback: 46 * pickupEffects.knockbackMult,
        arcFacing: { x: moveX, y: moveY },
        arcDegrees: 360,
        includeBehindRadius: 88
      });
      pushRing(player.x, player.y, 34, '#ffd4a7', 0.22, 180, 4);
    }

    pushRing(player.x, player.y, player.radius + 6, '#4ee8ff', 0.16, 95, 3);
    kickShake(3.2, 0.08);
  }

  function attemptAttack() {
    if (!player || state.phase !== 'playing') return;
    if (player.attackCooldown > 0 || player.dashTime > 0) return;

    const powerup = getBossPowerupModifiers();
    const pickupEffects = getPickupEffects();
    const attackSpeedBoost = 1 + Math.min(0.35, player.energy * 0.0025);
    player.attackCooldown = player.attackCooldownTime / (attackSpeedBoost * powerup.attackSpeedMult * pickupEffects.attackSpeedMult);
    player.attackAnimTime = player.attackAnimDuration;
    if (player.classId !== 'wizard') {
      player.attackAnimAlt *= -1;
    }

    const powerMult = 1 + player.energy * player.energyPower;
    const critChance = clamp(
      player.critChance + Math.min(0.11, player.energy * 0.0007) + powerup.critChanceBonus + pickupEffects.critChanceBonus,
      0,
      0.97
    );
    const crit = Math.random() < critChance;
    const critMult = crit ? 1.7 * pickupEffects.critDamageMult : 1;
    const damage = Math.round(player.baseDamage * powerMult * powerup.damageMult * pickupEffects.damageMult * critMult);

    let range = player.attackRange + Math.min(52, player.energy * 0.44);
    range += pickupEffects.rangeBonus;
    if (player.attackKind === 'flurry') {
      range += 6;
    }
    let attackArcDegrees = player.attackKind === 'arcane' ? 260 : 220;
    let attackBehindRadius = 42;
    if (player.classId === 'knight') {
      // Knight swings are intentionally wide-area shockwaves now.
      range += 64;
      attackArcDegrees = 360;
      attackBehindRadius = range;
    }

    let hits = damageTargetsInRange(player.x, player.y, range, damage, {
      source: 'player',
      knockback: (28 + player.energy * 1.2) * pickupEffects.knockbackMult,
      arcFacing: player.facing,
      arcDegrees: attackArcDegrees,
      includeBehindRadius: attackBehindRadius
    });

    if (player.attackKind === 'arcane') {
      const boltCount = 2 + (player.energy > 70 ? 1 : 0) + pickupEffects.extraAttackProjectiles;
      const targets = getNearestTargets(player.x, player.y, 360, boltCount);
      targets.forEach((target, index) => {
        const dx = target.x - player.x;
        const dy = target.y - player.y;
        const length = Math.hypot(dx, dy) || 1;
        const spread = (index - (targets.length - 1) / 2) * 0.08;
        const vx = (dx / length) * (430 + player.energy * 0.8) + Math.cos(spread) * 18;
        const vy = (dy / length) * (430 + player.energy * 0.8) + Math.sin(spread) * 18;
        spawnProjectile({
          owner: 'player',
          x: player.x + player.facing.x * 16,
          y: player.y + player.facing.y * 16,
          vx,
          vy,
          radius: 7,
          damage: Math.round(damage * 0.52),
          life: 0.9,
          color: '#9cbcff',
          accent: '#dce7ff',
          pierce: 0,
          type: 'arcane-bolt'
        });
      });
    } else if (pickupEffects.extraAttackProjectiles > 0) {
      const bonus = getNearestTargets(player.x, player.y, 300, 1)[0];
      if (bonus) {
        const dx = bonus.x - player.x;
        const dy = bonus.y - player.y;
        const len = Math.hypot(dx, dy) || 1;
        spawnProjectile({
          owner: 'player',
          x: player.x + (dx / len) * 14,
          y: player.y + (dy / len) * 14,
          vx: (dx / len) * (420 + player.energy * 0.6),
          vy: (dy / len) * (420 + player.energy * 0.6),
          radius: 6,
          damage: Math.round(damage * 0.5),
          life: 0.75,
          color: '#b7c7ff',
          accent: '#f2f5ff',
          pierce: 0,
          type: 'overclock-bolt'
        });
      }
    }

    if (player.attackKind === 'flurry' && Math.random() < 0.38) {
      const bonusDamage = Math.round(damage * 0.58);
      const bonusHits = damageTargetsInRange(player.x, player.y, range * 0.88, bonusDamage, {
        source: 'player',
        knockback: (22 + player.energy) * pickupEffects.knockbackMult,
        arcFacing: player.facing,
        arcDegrees: 300,
        includeBehindRadius: 54
      });
      hits += bonusHits;
    }

    pushRing(
      player.x,
      player.y,
      range * (player.attackKind === 'arcane' ? 0.48 : 0.43),
      hits > 0 ? (player.attackKind === 'arcane' ? '#aac3ff' : '#ffd18b') : '#aab4cc',
      0.16,
      120,
      4
    );

    if (hits > 0) {
      kickShake(Math.min(5.2, 1.6 + hits * 0.8), 0.08);
      if (crit) {
        pushFloatingText('CRIT', player.x, player.y - 28, '#ffedab', 0.3, 18);
      }
    }

    if (hits > 0 && pickupEffects.lifesteal > 0) {
      const before = player.hp;
      const lifesteal = hits * damage * pickupEffects.lifesteal * 0.06;
      player.hp = Math.min(player.maxHp, player.hp + lifesteal);
      const healed = Math.round(player.hp - before);
      if (healed > 0) {
        pushFloatingText(`+${healed} HP`, player.x, player.y - 44, '#ffd4e5', 0.28, 13);
      }
    }

    if (hits > 0 && pickupEffects.quakeDamage > 0 && player.pickupQuakePulse <= 0) {
      player.pickupQuakePulse = 0.8;
      damageTargetsInRange(player.x, player.y, 86, pickupEffects.quakeDamage + player.energy * 0.18, {
        source: 'player',
        knockback: 54 * pickupEffects.knockbackMult,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 96
      });
      pushRing(player.x, player.y, 42, '#ffce95', 0.22, 180, 4);
    }
  }

  function attemptSpecial() {
    if (!player || state.phase !== 'playing') return;
    if (player.dashTime > 0) return;
    if (player.specialCooldown > 0) {
      if (Math.random() < 0.28) {
        pushFloatingText('Special on cooldown', player.x, player.y - 34, '#dbe3ff', 0.22, 12);
      }
      return;
    }
    if (player.energy < player.specialCost) {
      pushFloatingText(`Need ${player.specialCost} energy`, player.x, player.y - 34, '#9fd6ff', 0.24, 12);
      return;
    }

    const energyBefore = player.energy;
    player.energy = Math.max(0, player.energy - player.specialCost);
    const pickupEffects = getPickupEffects();
    player.specialCooldown = player.specialCooldownTime * pickupEffects.specialCooldownMult;

    if (player.classId === 'knight') {
      triggerKnightSpecial(energyBefore);
    } else if (player.classId === 'wizard') {
      triggerWizardSpecial(energyBefore);
    } else if (player.classId === 'rogue') {
      triggerRogueSpecial(energyBefore);
    }
  }

  function triggerKnightSpecial(energyBefore) {
    const radius = 158 + Math.min(80, energyBefore * 0.45);
    const damage = 88 + energyBefore * 0.6;
    const hits = damageTargetsInRange(player.x, player.y, radius, damage, {
      source: 'special',
      knockback: 82,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: radius
    });

    player.shieldTime = Math.max(player.shieldTime, 0.9);
    player.invulnerable = Math.max(player.invulnerable, 0.45);
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.5);
    const healed = Math.round(player.hp - hpBefore);

    pushRing(player.x, player.y, 26, '#ffe0a2', 0.5, 400, 7);
    pushRing(player.x, player.y, 44, '#ffb871', 0.36, 280, 5);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#ffe6bf', 0.7, 20);
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 54, '#c8ffd8', 0.6, 18);
    }
    kickShake(8.4, 0.2);

    const waveCount = 10;
    for (let i = 0; i < waveCount; i += 1) {
      const angle = (Math.PI * 2 * i) / waveCount;
      spawnProjectile({
        owner: 'player',
        type: 'quake-wave',
        x: player.x + Math.cos(angle) * 12,
        y: player.y + Math.sin(angle) * 12,
        vx: Math.cos(angle) * 260,
        vy: Math.sin(angle) * 260,
        radius: 8,
        damage: Math.round(damage * 0.42),
        life: 0.62,
        color: '#ffc57f',
        accent: '#fff0d5',
        pierce: 1
      });
    }

    if (hits > 0) {
      pushFloatingText(`${hits} hit`, player.x, player.y + 26, '#ffe7bb', 0.42, 15);
    }
  }

  function triggerWizardSpecial(energyBefore) {
    const pulseDamage = 70 + energyBefore * 0.52;
    damageTargetsInRange(player.x, player.y, 150, pulseDamage, {
      source: 'special',
      knockback: 46,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: 999
    });

    player.specialActiveTime = 6.2;
    player.specialPulse = 0;
    player.specialAux = Math.random() * Math.PI * 2;
    player.invulnerable = Math.max(player.invulnerable, 0.2);

    pushRing(player.x, player.y, 34, '#b8ccff', 0.54, 320, 6);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#dce5ff', 0.72, 20);
    kickShake(6.6, 0.15);
  }

  function triggerRogueSpecial(energyBefore) {
    const burstDamage = 64 + energyBefore * 0.5;
    damageTargetsInRange(player.x, player.y, 118, burstDamage, {
      source: 'special',
      knockback: 38,
      arcFacing: player.facing,
      arcDegrees: 320,
      includeBehindRadius: 110
    });

    player.specialActiveTime = 4.9;
    player.specialPulse = 0;
    player.specialAux = 0;
    player.rogueZigzagBurstsLeft = 5;
    player.rogueZigzagPulse = 0.01;
    player.rogueZigzagDir = Math.random() < 0.5 ? 1 : -1;
    player.invulnerable = Math.max(player.invulnerable, 0.38);
    triggerRogueZigzagStep(true);

    pushRing(player.x, player.y, 24, '#8dffe1', 0.34, 220, 5);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#c9ffe9', 0.7, 20);
    kickShake(7.2, 0.17);
  }

  function triggerRogueZigzagStep(firstStep = false) {
    if (!player || player.classId !== 'rogue' || player.rogueZigzagBurstsLeft <= 0) return;

    const target = getNearestTargets(player.x, player.y, 340, 1)[0];
    let baseX = player.facing.x;
    let baseY = player.facing.y;

    if (target) {
      const tx = target.x - player.x;
      const ty = target.y - player.y;
      const tLen = Math.hypot(tx, ty) || 1;
      baseX = tx / tLen;
      baseY = ty / tLen;
    }

    const angle = (Math.PI / 5) * player.rogueZigzagDir;
    player.rogueZigzagDir *= -1;

    const dirX = baseX * Math.cos(angle) - baseY * Math.sin(angle);
    const dirY = baseX * Math.sin(angle) + baseY * Math.cos(angle);

    player.facing.x = dirX;
    player.facing.y = dirY;
    player.dashVelX = dirX * player.dashSpeed * (firstStep ? 1.65 : 1.52);
    player.dashVelY = dirY * player.dashSpeed * (firstStep ? 1.65 : 1.52);
    player.dashTime = Math.max(player.dashTime, 0.13);
    player.invulnerable = Math.max(player.invulnerable, 0.12);
    player.rogueZigzagBurstsLeft = Math.max(0, player.rogueZigzagBurstsLeft - 1);

    damageTargetsInRange(player.x, player.y, 80, 22 + player.energy * 0.22, {
      source: 'special',
      knockback: 34,
      arcFacing: { x: dirX, y: dirY },
      arcDegrees: 240,
      includeBehindRadius: 48
    });

    pushRing(
      player.x + dirX * (player.radius + 6),
      player.y + dirY * (player.radius + 6),
      17,
      '#95ffe6',
      0.14,
      130,
      3
    );
  }

  function damageTargetsInRange(x, y, radius, damage, options = {}) {
    const {
      source = 'neutral',
      knockback = 0,
      arcFacing = null,
      arcDegrees = 360,
      includeBehindRadius = 0
    } = options;

    const hasArc = arcFacing && arcDegrees < 360;
    const arcCos = hasArc ? Math.cos((arcDegrees * Math.PI / 180) / 2) : -1;

    let hits = 0;

    enemies.forEach((enemy) => {
      if (enemy.dead) return;
      const dx = enemy.x - x;
      const dy = enemy.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist > radius + enemy.radius) return;

      let validArc = true;
      if (hasArc && dist > includeBehindRadius) {
        const nx = dist === 0 ? 0 : dx / dist;
        const ny = dist === 0 ? 0 : dy / dist;
        const dot = nx * arcFacing.x + ny * arcFacing.y;
        validArc = dot >= arcCos;
      }
      if (!validArc) return;

      const nx = dist === 0 ? 0 : dx / dist;
      const ny = dist === 0 ? 0 : dy / dist;
      hurtEnemy(enemy, damage, nx * knockback, ny * knockback, source);
      hits += 1;
    });

    if (activeBoss && !activeBoss.dead) {
      const dx = activeBoss.x - x;
      const dy = activeBoss.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius + activeBoss.radius) {
        let validArc = true;
        if (hasArc && dist > includeBehindRadius) {
          const nx = dist === 0 ? 0 : dx / dist;
          const ny = dist === 0 ? 0 : dy / dist;
          const dot = nx * arcFacing.x + ny * arcFacing.y;
          validArc = dot >= arcCos;
        }

        if (validArc) {
          const nx = dist === 0 ? 0 : dx / dist;
          const ny = dist === 0 ? 0 : dy / dist;
          hurtBoss(activeBoss, damage, nx * knockback, ny * knockback, source);
          hits += 1;
        }
      }
    }

    return hits;
  }

  function getNearestTargets(x, y, maxDistance, count) {
    const candidates = [];

    enemies.forEach((enemy) => {
      if (enemy.dead) return;
      const dist = distance(x, y, enemy.x, enemy.y);
      if (dist <= maxDistance) {
        candidates.push({ target: enemy, dist });
      }
    });

    if (activeBoss && !activeBoss.dead) {
      const bossDist = distance(x, y, activeBoss.x, activeBoss.y);
      if (bossDist <= maxDistance) {
        candidates.push({ target: activeBoss, dist: bossDist });
      }
    }

    candidates.sort((a, b) => a.dist - b.dist);
    return candidates.slice(0, count).map((entry) => entry.target);
  }

  function movementDirection() {
    let x = 0;
    let y = 0;
    if (input.w) y -= 1;
    if (input.s) y += 1;
    if (input.a) x -= 1;
    if (input.d) x += 1;

    if (player && player.invertControlsTime > 0) {
      x *= -1;
      y *= -1;
    }

    const length = Math.hypot(x, y);
    if (length > 0) {
      x /= length;
      y /= length;
    }

    return { x, y };
  }

  function getPlayerPowerLevel() {
    if (!player) return 0;
    return Math.max(0, player.peakEnergyLevel || 0);
  }

  function estimateClassAttackDamageAtLevel(classId, level) {
    const classDef = CHARACTER_TYPES[classId];
    if (!classDef) return 10;
    const levelScale = 1 + Math.min(2.4, level * 0.03);
    return Math.max(10, Math.round(classDef.baseDamage * levelScale));
  }

  function estimatePlayerAttackDamage(levelOverride = null) {
    if (!player && levelOverride === null) return 20;
    const classId = player ? player.classId : state.selectedCharacter;
    const level = levelOverride === null
      ? Math.max(player.energyLevel || 0, player.peakEnergyLevel || 0)
      : Math.max(0, levelOverride);
    return estimateClassAttackDamageAtLevel(classId, level);
  }

  function estimateCombinedClassAttackDamage(level) {
    return ['knight', 'wizard', 'rogue'].reduce(
      (sum, classId) => sum + estimateClassAttackDamageAtLevel(classId, level),
      0
    );
  }

  function getBossHpTier(type) {
    if (!type) return 'medium';
    if (type.hpTier === 'low' || type.hpTier === 'medium' || type.hpTier === 'high') return type.hpTier;
    const bias = typeof type.hpBias === 'number' ? type.hpBias : 1;
    if (bias >= 1.44) return 'high';
    if (bias <= 1.12) return 'low';
    return 'medium';
  }

  function getBossRequiredHp(type) {
    const level = getPlayerPowerLevel();
    const x = estimateCombinedClassAttackDamage(level) / 3;
    const hpTier = getBossHpTier(type);
    const multiplier = BOSS_HP_TIER_MULTIPLIERS[hpTier] || BOSS_HP_TIER_MULTIPLIERS.medium;
    return Math.round(Math.max(1000, x * multiplier));
  }

  function getBossPowerupEffectForType(type) {
    if (!type) return BOSS_POWERUP_TEMPLATES.balanced;
    if (type.speed >= 108) return BOSS_POWERUP_TEMPLATES.speed;
    if (type.contactDamage >= 32) return BOSS_POWERUP_TEMPLATES.damage;
    if (Array.isArray(type.abilities) && type.abilities.some((ability) => ability.kind === 'coneVolley' || ability.kind === 'beamSweep')) {
      return BOSS_POWERUP_TEMPLATES.crit;
    }
    return BOSS_POWERUP_TEMPLATES.balanced;
  }

  function getBossPowerupModifiers() {
    const fallback = {
      moveSpeedMult: 1,
      attackSpeedMult: 1,
      damageMult: 1,
      critChanceBonus: 0
    };
    if (!player || !player.activeBossPowerup || !player.activeBossPowerup.modifiers) return fallback;
    return player.activeBossPowerup.modifiers;
  }

  function grantBossPowerup(boss) {
    if (!player || !boss) return;
    const type = BOSS_TYPES[boss.typeId];
    const effect = getBossPowerupEffectForType(type);
    player.activeBossPowerup = {
      id: `${boss.typeId}-essence`,
      label: `${boss.name} ${effect.label}`,
      textColor: effect.textColor,
      modifiers: {
        moveSpeedMult: effect.modifiers.moveSpeedMult,
        attackSpeedMult: effect.modifiers.attackSpeedMult,
        damageMult: effect.modifiers.damageMult,
        critChanceBonus: effect.modifiers.critChanceBonus
      }
    };
    pushFloatingText(`Powerup: ${player.activeBossPowerup.label}`, world.centerX, 86, effect.textColor, 1.25, 20);
  }

  function hasPickup(id) {
    return false;
  }

  function setPickup(id, duration) {
    return;
  }

  function getActivePickupEntries() {
    return [];
  }

  function getPickupEffects() {
    return {
      moveSpeedMult: 1,
      attackSpeedMult: 1,
      damageMult: 1,
      critChanceBonus: 0,
      critDamageMult: 1,
      rangeBonus: 0,
      knockbackMult: 1,
      lifesteal: 0,
      orbGainMult: 1,
      orbHealMult: 1,
      magnetRadiusBonus: 0,
      dashCooldownMult: 1,
      dashSpeedMult: 1,
      damageReduction: 0,
      incomingDamageMult: 1,
      specialCooldownMult: 1,
      projectilePierceBonus: 0,
      regenPerSecond: 0,
      hasShieldPulse: false,
      hasNovaEmitter: false,
      hasChainSpark: false,
      hasFrostAura: false,
      hasPhoenixFeather: false,
      extraAttackProjectiles: 0,
      quakeDamage: 0
    };
  }

  function applyDamageToTarget(target, amount, knockback = 0) {
    if (!target || amount <= 0) return;
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const len = Math.hypot(dx, dy) || 1;
    const kx = (dx / len) * knockback;
    const ky = (dy / len) * knockback;
    if (target.isBoss) {
      hurtBoss(target, amount, kx, ky, 'special');
    } else {
      hurtEnemy(target, amount, kx, ky, 'special');
    }
  }

  function getLivingHostiles() {
    const targets = enemies.filter((enemy) => !enemy.dead);
    if (activeBoss && !activeBoss.dead) {
      targets.push(activeBoss);
    }
    return targets;
  }

  function applyPickup(id) {
    if (!player) return;
    const pickup = PICKUP_INDEX[id];
    if (!pickup) return;
    const powerScale = 1 + Math.min(2.2, player.energy * 0.011 + state.bossRound * 0.045);
    const burstDamage = Math.max(18, player.baseDamage * (1.2 + powerScale * 0.75));
    pushFloatingText(pickup.name, player.x, player.y - 28, pickup.accent, 0.54, 15);

    if (id === 'haste_injector') {
      const dir = movementDirection();
      const vx = dir.x === 0 && dir.y === 0 ? player.facing.x : dir.x;
      const vy = dir.x === 0 && dir.y === 0 ? player.facing.y : dir.y;
      const fromX = player.x;
      const fromY = player.y;
      player.x = clamp(player.x + vx * 170, player.radius, world.width - player.radius);
      player.y = clamp(player.y + vy * 170, player.radius, world.height - player.radius);
      player.invulnerable = Math.max(player.invulnerable, 0.28);
      pushTelegraph({ kind: 'line', x: fromX, y: fromY, x2: player.x, y2: player.y, life: 0.18, color: '#9cefff', lineWidth: 4 });
      damageTargetsInRange(player.x, player.y, 98, burstDamage * 1.05, {
        source: 'special',
        knockback: 68,
        arcFacing: { x: vx, y: vy },
        arcDegrees: 360,
        includeBehindRadius: 120
      });
    } else if (id === 'titan_heart') {
      const before = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.45);
      player.invulnerable = Math.max(player.invulnerable, 0.3);
      const healed = Math.round(player.hp - before);
      if (healed > 0) pushFloatingText(`+${healed} HP`, player.x, player.y - 44, '#d6ffd0', 0.4, 15);
      for (let i = 0; i < 3; i += 1) {
        const angle = (Math.PI * 2 * i) / 3 + Math.random() * 0.35;
        spawnHealOrb(player.x + Math.cos(angle) * 40, player.y + Math.sin(angle) * 40, Math.max(12, Math.round(player.maxHp * 0.1)));
      }
    } else if (id === 'crit_lens') {
      const target = getNearestTargets(player.x, player.y, 460, 1)[0];
      if (target) {
        applyDamageToTarget(target, burstDamage * 3.4, 84);
        pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2: target.x, y2: target.y, life: 0.2, color: '#ffeeb0', lineWidth: 3 });
        pushFloatingText('CRITICAL STRIKE', target.x, target.y - 26, '#fff4be', 0.34, 14);
      } else {
        damageTargetsInRange(player.x, player.y, 118, burstDamage * 1.5, {
          source: 'special',
          knockback: 54,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 130
        });
      }
    } else if (id === 'range_relay') {
      const count = 12;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + state.runTime * 0.18;
        spawnProjectile({
          owner: 'player',
          type: 'relay-lance',
          x: player.x + Math.cos(angle) * 14,
          y: player.y + Math.sin(angle) * 14,
          vx: Math.cos(angle) * 470,
          vy: Math.sin(angle) * 470,
          radius: 6,
          damage: burstDamage * 0.72,
          life: 1.15,
          color: '#aec2ff',
          accent: '#f5f8ff',
          pierce: 1
        });
      }
    } else if (id === 'guardian_shell') {
      player.shieldTime = Math.max(player.shieldTime, 1.2);
      player.invulnerable = Math.max(player.invulnerable, 0.55);
      damageTargetsInRange(player.x, player.y, 110, burstDamage * 0.95, {
        source: 'special',
        knockback: 96,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 130
      });
    } else if (id === 'vampiric_claw') {
      const hits = damageTargetsInRange(player.x, player.y, 140, burstDamage * 0.8, {
        source: 'special',
        knockback: 28,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 160
      });
      const heal = Math.max(10, hits * player.maxHp * 0.05 + burstDamage * 0.18);
      player.hp = Math.min(player.maxHp, player.hp + heal);
      pushFloatingText(`+${Math.round(heal)} HP`, player.x, player.y - 44, '#ffd2e5', 0.35, 14);
    } else if (id === 'orb_harvester') {
      for (let i = 0; i < 18; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const r = 36 + Math.random() * 70;
        spawnOrb(player.x + Math.cos(angle) * r, player.y + Math.sin(angle) * r, 2 + Math.floor(Math.random() * 3));
      }
      spawnHealOrb(player.x + (Math.random() - 0.5) * 32, player.y + (Math.random() - 0.5) * 32, Math.round(player.maxHp * 0.12));
    } else if (id === 'dash_booster') {
      const count = 7;
      for (let i = 0; i < count; i += 1) {
        const spread = (i - (count - 1) / 2) * 0.11;
        const dirX = player.facing.x * Math.cos(spread) - player.facing.y * Math.sin(spread);
        const dirY = player.facing.x * Math.sin(spread) + player.facing.y * Math.cos(spread);
        spawnProjectile({
          owner: 'player',
          type: 'dash-shard',
          x: player.x + dirX * 14,
          y: player.y + dirY * 14,
          vx: dirX * 540,
          vy: dirY * 540,
          radius: 6,
          damage: burstDamage * 0.66,
          life: 0.82,
          color: '#97ffe2',
          accent: '#effff8',
          pierce: 1
        });
      }
      player.dashCooldown = Math.max(0, player.dashCooldown - 0.9);
    } else if (id === 'shield_pulse') {
      damageTargetsInRange(player.x, player.y, 132, burstDamage, {
        source: 'special',
        knockback: 132,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 150
      });
      player.invulnerable = Math.max(player.invulnerable, 0.28);
    } else if (id === 'nova_emitter') {
      damageTargetsInRange(player.x, player.y, 176, burstDamage * 1.45, {
        source: 'special',
        knockback: 68,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 200
      });
      kickShake(8.2, 0.16);
    } else if (id === 'chain_spark') {
      const targets = getLivingHostiles();
      targets.forEach((target) => {
        pushTelegraph({ kind: 'line', x: target.x, y: 0, x2: target.x, y2: target.y, life: 0.2, color: '#d6ddff', lineWidth: 3 });
        applyDamageToTarget(target, burstDamage * 0.95, 24);
      });
      kickShake(7.4, 0.13);
    } else if (id === 'magnetic_core') {
      orbs.forEach((orb) => {
        if (orb.kind === 'heal') {
          if (player.healBlockTime <= 0) {
            player.hp = Math.min(player.maxHp, player.hp + orb.amount);
          }
        } else {
          player.energy += orb.amount;
          player.hp = Math.min(player.maxHp, player.hp + orb.amount * 0.52);
        }
      });
      if (orbs.length) {
        pushFloatingText(`+${orbs.length} orbs`, player.x, player.y - 44, '#c9fff0', 0.36, 14);
      }
      orbs = [];
    } else if (id === 'quake_boots') {
      damageTargetsInRange(player.x, player.y, 78, burstDamage * 1.35, {
        source: 'special',
        knockback: 120,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 96
      });
      damageTargetsInRange(player.x, player.y, 132, burstDamage, {
        source: 'special',
        knockback: 84,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 148
      });
      damageTargetsInRange(player.x, player.y, 192, burstDamage * 0.75, {
        source: 'special',
        knockback: 60,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 210
      });
    } else if (id === 'phoenix_feather') {
      const strikeCount = 10;
      for (let i = 0; i < strikeCount; i += 1) {
        const angle = (Math.PI * 2 * i) / strikeCount + Math.random() * 0.25;
        const ring = 90 + (i % 3) * 62 + Math.random() * 28;
        const x = clamp(player.x + Math.cos(angle) * ring, 28, world.width - 28);
        const y = clamp(player.y + Math.sin(angle) * ring, 28, world.height - 28);
        pushTelegraph({ x, y, radius: 48, life: 0.24, color: '#ffbf84', lineWidth: 3 });
        damageTargetsInRange(x, y, 62, burstDamage * 0.96, {
          source: 'special',
          knockback: 56,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 120
        });
        pushRing(x, y, 28, '#ffb67d', 0.2, 180, 3);
      }
      damageTargetsInRange(player.x, player.y, 96, burstDamage * 1.2, {
        source: 'special',
        knockback: 74,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 126
      });
      pushFloatingText('PHOENIX STORM', player.x, player.y - 44, '#ffd7b0', 0.48, 18);
      kickShake(8.6, 0.16);
    } else if (id === 'frost_aura') {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        enemy.frozenTime = Math.max(enemy.frozenTime || 0, 1.85);
        applyDamageToTarget(enemy, burstDamage * 0.52, 16);
      });
      if (activeBoss && !activeBoss.dead) {
        startBossStun(activeBoss, 1.3);
      }
    } else if (id === 'ricochet_rune') {
      const count = 14;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.sin(state.runTime * 1.5) * 0.3;
        spawnProjectile({
          owner: 'player',
          type: 'ricochet-rune',
          x: player.x + Math.cos(angle) * 12,
          y: player.y + Math.sin(angle) * 12,
          vx: Math.cos(angle) * 420,
          vy: Math.sin(angle) * 420,
          radius: 5,
          damage: burstDamage * 0.6,
          life: 1.22,
          color: '#d7e4ff',
          accent: '#ffffff',
          pierce: 2
        });
      }
    } else if (id === 'berserker_sigil') {
      const selfHit = Math.max(1, player.maxHp * 0.12);
      player.hp = Math.max(1, player.hp - selfHit);
      damageTargetsInRange(player.x, player.y, 180, burstDamage * 1.95, {
        source: 'special',
        knockback: 118,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 196
      });
      kickShake(9.1, 0.2);
    } else if (id === 'cleanse_bloom') {
      player.slowTime = 0;
      player.slowFactor = 1;
      player.invertControlsTime = 0;
      player.bleedTime = 0;
      player.bleedTick = 0;
      player.healBlockTime = 0;
      player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.18);
      player.invulnerable = Math.max(player.invulnerable, 0.35);
    } else if (id === 'adrenaline_flux') {
      const missing = player.maxHp > 0 ? 1 - (player.hp / player.maxHp) : 0;
      const flux = 1 + missing * 2;
      damageTargetsInRange(player.x, player.y, 126, burstDamage * flux, {
        source: 'special',
        knockback: 72 + flux * 22,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 144
      });
      player.hp = Math.min(player.maxHp, player.hp + player.maxHp * (0.16 + missing * 0.12));
      player.energy += Math.round(22 * flux);
    } else if (id === 'overclock_core') {
      player.attackCooldown = 0;
      player.dashCooldown = 0;
      player.specialCooldown = 0;
      player.shieldCooldown = 0;
      const targets = getNearestTargets(player.x, player.y, 340, 4);
      targets.forEach((target) => {
        const dx = target.x - player.x;
        const dy = target.y - player.y;
        const len = Math.hypot(dx, dy) || 1;
        spawnProjectile({
          owner: 'player',
          type: 'overclock-burst',
          x: player.x + (dx / len) * 12,
          y: player.y + (dy / len) * 12,
          vx: (dx / len) * 520,
          vy: (dy / len) * 520,
          radius: 7,
          damage: burstDamage * 0.9,
          life: 0.9,
          color: '#c8d4ff',
          accent: '#f4f7ff',
          pierce: 1
        });
      });
    }

    pushRing(player.x, player.y, player.radius + 16, pickup.color, 0.28, 170, 4);
  }

  function spawnRandomPickup() {
    if (!player || state.phase !== 'playing') return false;
    if (pickups.length >= PICKUP_MAX_ACTIVE) return false;

    for (let attempt = 0; attempt < 14; attempt += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 110 + Math.random() * 260;
      const x = clamp(player.x + Math.cos(angle) * radius, 26, world.width - 26);
      const y = clamp(player.y + Math.sin(angle) * radius, 26, world.height - 26);
      if (distance(x, y, player.x, player.y) < 78) continue;
      if (activeBoss && !activeBoss.dead && distance(x, y, activeBoss.x, activeBoss.y) < activeBoss.radius + 90) continue;
      if (pickups.some((pickup) => distance(x, y, pickup.x, pickup.y) < 64)) continue;

      const def = PICKUP_TYPES[Math.floor(Math.random() * PICKUP_TYPES.length)];
      const life = PICKUP_LIFETIME + Math.random() * 6;
      pickups.push({
        id: def.id,
        name: def.name,
        color: def.color,
        accent: def.accent,
        x,
        y,
        radius: 11,
        vx: (Math.random() - 0.5) * 36,
        vy: (Math.random() - 0.5) * 36,
        life,
        maxLife: life,
        bobSeed: Math.random() * 120
      });
      pushRing(x, y, 20, def.color, 0.26, 105, 3);
      return true;
    }

    return false;
  }

  function maybeSpawnPickup(dt) {
    if (!player || state.phase !== 'playing') return;
    pickupSpawnTimer -= dt;
    if (pickupSpawnTimer > 0) return;

    pickupSpawnTimer = PICKUP_SPAWN_INTERVAL_MIN + Math.random() * (PICKUP_SPAWN_INTERVAL_MAX - PICKUP_SPAWN_INTERVAL_MIN);
    if (pickups.length >= PICKUP_MAX_ACTIVE) return;

    const spawnChance = activeBoss && !activeBoss.dead ? 0.72 : 0.56;
    if (Math.random() > spawnChance) return;

    const spawned = spawnRandomPickup();
    if (!spawned) {
      pickupSpawnTimer *= 0.45;
    }
  }

  function updatePickups(dt) {
    const kept = [];

    pickups.forEach((pickup) => {
      pickup.life -= dt;
      if (pickup.life <= 0) return;

      pickup.x += pickup.vx * dt;
      pickup.y += pickup.vy * dt;
      pickup.vx *= 0.986;
      pickup.vy *= 0.986;
      pickup.x = clamp(pickup.x, pickup.radius + 2, world.width - pickup.radius - 2);
      pickup.y = clamp(pickup.y, pickup.radius + 2, world.height - pickup.radius - 2);

      const dx = player.x - pickup.x;
      const dy = player.y - pickup.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 170) {
        const pull = (170 - dist) / 170;
        pickup.x += (dx / dist) * 130 * pull * dt;
        pickup.y += (dy / dist) * 130 * pull * dt;
      }

      if (dist <= player.radius + pickup.radius + 6) {
        applyPickup(pickup.id);
        for (let i = 0; i < 7; i += 1) {
          pushParticle({
            x: player.x,
            y: player.y,
            vx: (Math.random() - 0.5) * 70,
            vy: (Math.random() - 0.5) * 70,
            life: 0.22,
            size: 3,
            color: pickup.color
          });
        }
      } else {
        kept.push(pickup);
      }
    });

    pickups = kept;
  }

  function applySlowDebuff(duration, factor, label = 'SLOWED') {
    if (!player) return;
    if (duration > player.slowTime || factor < player.slowFactor) {
      player.slowTime = Math.max(player.slowTime, duration);
      player.slowFactor = Math.min(player.slowFactor || 1, factor);
    }
    pushFloatingText(label, player.x, player.y - player.radius - 14, '#b9dcff', 0.34, 13);
  }

  function applyInvertControlsDebuff(duration, label = 'CONFUSED') {
    if (!player) return;
    player.invertControlsTime = Math.max(player.invertControlsTime, duration);
    pushFloatingText(label, player.x, player.y - player.radius - 14, '#d9ccff', 0.34, 13);
  }

  function applyBleedDebuff(duration, label = 'BLEED') {
    if (!player) return;
    player.bleedTime = Math.max(player.bleedTime, duration);
    player.bleedTick = Math.min(player.bleedTick || 0.95, 0.45);
    pushFloatingText(label, player.x, player.y - player.radius - 14, '#ffb2c6', 0.34, 13);
  }

  function applyHealBlockDebuff(duration, label = 'NO HEAL') {
    if (!player) return;
    player.healBlockTime = Math.max(player.healBlockTime, duration);
    pushFloatingText(label, player.x, player.y - player.radius - 14, '#d7ffd5', 0.34, 13);
  }

  function applyEnemyLevelScaling(enemy, level, healRatio = 0) {
    if (!enemy) return;
    const nextLevel = Math.max(0, level);
    if (nextLevel === enemy.scaledLevel) return;

    const playerDamage = estimatePlayerAttackDamage();
    const hpMult = 1 + Math.min(3.8, nextLevel * 0.14 + playerDamage * 0.006);
    const damageMult = 1 + Math.min(2.2, nextLevel * 0.08 + playerDamage * 0.0032);
    const speedMult = 1 + Math.min(0.42, nextLevel * 0.021);

    const oldMaxHp = enemy.maxHp;
    enemy.maxHp = enemy.baseMaxHp * hpMult;
    enemy.damage = enemy.baseDamage * damageMult;
    enemy.speed = enemy.baseSpeed * speedMult;
    if (enemy.maxHp > oldMaxHp && healRatio > 0) {
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + (enemy.maxHp - oldMaxHp) * healRatio);
    }
    enemy.scaledLevel = nextLevel;
  }

  function applyBossLevelScaling(boss, level, healRatio = 0, force = false) {
    if (!boss) return;
    const nextLevel = Math.max(0, level);
    if (!force && nextLevel === boss.scaledLevel) return;

    const hpMult = 1 + Math.min(2.2, nextLevel * 0.12);
    const speedMult = 1 + Math.min(0.34, nextLevel * 0.02);
    const damageMult = 1 + Math.min(1.2, nextLevel * 0.06);
    const enrageMult = boss.enraged ? 1.16 : 1;

    const oldMaxHp = boss.maxHp;
    boss.maxHp = boss.baseMaxHp * hpMult;
    boss.speed = boss.baseSpeed * speedMult * enrageMult;
    boss.contactDamage = boss.baseContactDamage * damageMult;
    if (typeof boss.baseDamageTakenMultiplier === 'number') {
      boss.damageTakenMultiplier = Math.max(0.46, boss.baseDamageTakenMultiplier - Math.min(0.14, nextLevel * 0.005));
    }
    if (typeof boss.baseSlamDamage === 'number') boss.slamDamage = boss.baseSlamDamage * damageMult;
    if (typeof boss.baseChargeDamage === 'number') boss.chargeDamage = boss.baseChargeDamage * damageMult;
    if (typeof boss.baseBoltDamage === 'number') boss.boltDamage = boss.baseBoltDamage * damageMult;
    if (typeof boss.baseNovaDamage === 'number') boss.novaDamage = boss.baseNovaDamage * damageMult;
    if (typeof boss.baseSpitDamage === 'number') boss.spitDamage = boss.baseSpitDamage * damageMult;
    if (typeof boss.baseLeapDamage === 'number') boss.leapDamage = boss.baseLeapDamage * damageMult;

    if (boss.maxHp > oldMaxHp && healRatio > 0) {
      boss.hp = Math.min(boss.maxHp, boss.hp + (boss.maxHp - oldMaxHp) * healRatio);
    }
    boss.scaledLevel = nextLevel;
  }

  function enforceBossHpFloor(boss) {
    if (!boss) return;
    const type = BOSS_TYPES[boss.typeId];
    if (!type) return;

    const requiredHp = getBossRequiredHp(type);
    if (requiredHp <= (boss.requiredHpFloor || 0)) return;

    boss.requiredHpFloor = requiredHp;
    const hpMult = 1 + Math.min(2.2, boss.scaledLevel * 0.12);
    const requiredBaseHp = requiredHp / hpMult;
    if (requiredBaseHp > boss.baseMaxHp) {
      boss.baseMaxHp = requiredBaseHp;
      const previousMax = boss.maxHp;
      applyBossLevelScaling(boss, boss.scaledLevel, 0.65, true);
      if (boss.maxHp > previousMax) {
        pushFloatingText('Boss scales with you', boss.x, boss.y - boss.radius - 18, '#ffdcb9', 0.5, 13);
      }
    }
  }

  function updatePlayer(dt) {
    if (!player) return;

    player.hitFlash = Math.max(0, player.hitFlash - dt);
    player.attackCooldown = Math.max(0, player.attackCooldown - dt);
    player.attackAnimTime = Math.max(0, player.attackAnimTime - dt);
    player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    player.specialCooldown = Math.max(0, player.specialCooldown - dt);
    player.shieldCooldown = Math.max(0, player.shieldCooldown - dt);
    player.shieldTime = Math.max(0, player.shieldTime - dt);
    player.invulnerable = Math.max(0, player.invulnerable - dt);
    player.pickupNovaPulse = Math.max(0, (player.pickupNovaPulse || 0) - dt);
    player.pickupSparkPulse = Math.max(0, (player.pickupSparkPulse || 0) - dt);
    player.pickupShieldPulse = Math.max(0, (player.pickupShieldPulse || 0) - dt);
    player.pickupFrostPulse = Math.max(0, (player.pickupFrostPulse || 0) - dt);
    player.pickupQuakePulse = Math.max(0, (player.pickupQuakePulse || 0) - dt);
    player.slowTime = Math.max(0, player.slowTime - dt);
    if (player.slowTime === 0) {
      player.slowFactor = 1;
    }
    player.invertControlsTime = Math.max(0, player.invertControlsTime - dt);
    player.healBlockTime = Math.max(0, player.healBlockTime - dt);
    if (player.bleedTime > 0) {
      player.bleedTime = Math.max(0, player.bleedTime - dt);
      player.bleedTick -= dt;
      if (player.bleedTick <= 0) {
        player.bleedTick = 0.95;
        const bleedDamage = 4 + Math.min(8, state.bossRound * 0.2);
        player.hp = Math.max(0, player.hp - bleedDamage);
        pushFloatingText(`-${Math.round(bleedDamage)}`, player.x + (Math.random() - 0.5) * 18, player.y - player.radius - 12, '#ff9cb6', 0.26, 12);
        if (player.hp <= 0) {
          endGame();
          return;
        }
      }
    } else {
      player.bleedTick = 0;
    }
    const pickupEffects = getPickupEffects();
    if (pickupEffects.regenPerSecond > 0 && player.healBlockTime <= 0 && player.hp < player.maxHp) {
      player.hp = Math.min(player.maxHp, player.hp + pickupEffects.regenPerSecond * dt);
    }
    player.blocking = player.shieldTime > 0 && player.dashTime <= 0;

    if (player.specialActiveTime > 0) {
      player.specialActiveTime = Math.max(0, player.specialActiveTime - dt);
      player.specialPulse -= dt;
    }

    if (player.classId === 'rogue' && player.rogueZigzagBurstsLeft > 0) {
      player.rogueZigzagPulse -= dt;
      if (player.dashTime <= 0 && player.rogueZigzagPulse <= 0) {
        player.rogueZigzagPulse = 0.09;
        triggerRogueZigzagStep(false);
      }
      if (player.rogueZigzagBurstsLeft === 0) {
        player.rogueZigzagPulse = 0;
      }
    }

    const move = movementDirection();
    if ((move.x !== 0 || move.y !== 0) && player.rogueZigzagBurstsLeft <= 0) {
      player.facing.x = move.x;
      player.facing.y = move.y;
    }

    if (player.dashTime > 0) {
      player.dashTime -= dt;
      player.x += player.dashVelX * dt;
      player.y += player.dashVelY * dt;

      if (Math.random() < 0.8) {
        pushParticle({
          x: player.x - player.facing.x * 10,
          y: player.y - player.facing.y * 10,
          vx: (Math.random() - 0.5) * 40,
          vy: (Math.random() - 0.5) * 40,
          life: 0.22,
          size: 4,
          color: '#6be7ff'
        });
      }
    } else {
      let classSpecialSpeed = 1;
      if (player.classId === 'rogue' && player.specialActiveTime > 0) {
        classSpecialSpeed = 3;
      } else if (player.classId === 'wizard' && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.08;
      } else if (player.classId === 'knight' && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.13;
      }

      const powerup = getBossPowerupModifiers();
      const speedBoost = 1 + Math.min(0.26, player.energy * 0.0032);
      const debuffSpeed = player.slowTime > 0 ? player.slowFactor : 1;
      const moveSpeed = player.speed
        * speedBoost
        * classSpecialSpeed
        * powerup.moveSpeedMult
        * pickupEffects.moveSpeedMult
        * debuffSpeed
        * (player.blocking ? 0.74 : 1);
      player.x += move.x * moveSpeed * dt;
      player.y += move.y * moveSpeed * dt;
    }

    if (player.classId === 'wizard' && player.specialActiveTime > 0 && player.specialPulse <= 0) {
      player.specialPulse = 0.14;
      player.specialAux += 0.45;

      const boltCount = 2 + pickupEffects.extraAttackProjectiles;
      for (let i = 0; i < boltCount; i += 1) {
        const angle = player.specialAux + i * Math.PI;
        const orbitRadius = 22 + i * 2;
        const px = player.x + Math.cos(angle) * orbitRadius;
        const py = player.y + Math.sin(angle) * orbitRadius;
        const speed = 330 + player.energy * 0.4;
        spawnProjectile({
          owner: 'player',
          type: 'starfall',
          x: px,
          y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 6,
          damage: Math.round(22 + player.energy * 0.2),
          life: 0.9,
          color: '#b7c7ff',
          accent: '#ffffff',
          pierce: 0
        });
      }

      if (Math.random() < 0.5) {
        pushRing(player.x, player.y, player.radius + 10, '#cfd9ff', 0.16, 120, 2);
      }
    }

    if (player.classId === 'rogue' && player.specialActiveTime > 0 && player.specialPulse <= 0) {
      player.specialPulse = 0.24;
      const slashDamage = 28 + player.energy * 0.23;
      const slashHits = damageTargetsInRange(player.x, player.y, 92, slashDamage, {
        source: 'special',
        knockback: 24 * pickupEffects.knockbackMult,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 100
      });
      if (slashHits > 0) {
        pushRing(player.x, player.y, 22, '#a8ffe9', 0.16, 120, 3);
      }
    }

    if (pickupEffects.hasNovaEmitter) {
      if (player.pickupNovaPulse <= 0) {
        player.pickupNovaPulse = 1.55;
        const novaDamage = 20 + player.energy * 0.2;
        const hits = damageTargetsInRange(player.x, player.y, 108, novaDamage, {
          source: 'player',
          knockback: 36 * pickupEffects.knockbackMult,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 128
        });
        pushRing(player.x, player.y, 38, '#ffd49f', 0.2, 170, 3);
        if (hits > 0) {
          pushFloatingText('NOVA', player.x, player.y - 34, '#ffe3c2', 0.25, 12);
        }
      }
    } else {
      player.pickupNovaPulse = 0;
    }

    if (pickupEffects.hasChainSpark) {
      if (player.pickupSparkPulse <= 0) {
        player.pickupSparkPulse = 1.05;
        const sparkDamage = 19 + player.energy * 0.17;
        const targets = getNearestTargets(player.x, player.y, 290, 3);
        targets.forEach((target, index) => {
          const knock = 18 + index * 4;
          const kx = (target.x - player.x) / ((distance(player.x, player.y, target.x, target.y) || 1));
          const ky = (target.y - player.y) / ((distance(player.x, player.y, target.x, target.y) || 1));
          if (target.isBoss) {
            hurtBoss(target, sparkDamage * (1 - index * 0.12), kx * knock, ky * knock, 'special');
          } else {
            hurtEnemy(target, sparkDamage * (1 - index * 0.12), kx * knock, ky * knock, 'special');
          }
          pushTelegraph({
            kind: 'line',
            x: player.x,
            y: player.y,
            x2: target.x,
            y2: target.y,
            life: 0.14,
            color: '#d0d6ff',
            lineWidth: 2
          });
        });
      }
    } else {
      player.pickupSparkPulse = 0;
    }

    if (pickupEffects.hasShieldPulse) {
      if (player.pickupShieldPulse <= 0) {
        player.pickupShieldPulse = 1.9;
        player.invulnerable = Math.max(player.invulnerable, 0.22);
        damageTargetsInRange(player.x, player.y, 68, 12 + player.energy * 0.1, {
          source: 'player',
          knockback: 26,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 92
        });
        pushRing(player.x, player.y, player.radius + 18, '#bcefff', 0.24, 130, 4);
      }
    } else {
      player.pickupShieldPulse = 0;
    }

    if (pickupEffects.hasFrostAura) {
      if (player.pickupFrostPulse <= 0) {
        player.pickupFrostPulse = 0.65;
        damageTargetsInRange(player.x, player.y, 92, 7 + player.energy * 0.08, {
          source: 'player',
          knockback: 10,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 100
        });
        pushRing(player.x, player.y, player.radius + 20, '#cdefff', 0.18, 90, 2);
      }
    } else {
      player.pickupFrostPulse = 0;
    }

    if (input.attackHeld && player.attackCooldown <= 0) {
      attemptAttack();
    }

    player.x = clamp(player.x, player.radius, world.width - player.radius);
    player.y = clamp(player.y, player.radius, world.height - player.radius);

    player.energyLevel = Math.max(0, Math.floor(player.energy / 30));
    player.peakEnergyLevel = Math.max(player.peakEnergyLevel, player.energyLevel);
  }

  function pickEnemyType() {
    const pool = Object.values(ENEMY_TYPES).filter((type) => state.runTime >= type.unlockTime);
    let totalWeight = 0;
    pool.forEach((type) => {
      const ramp = 1 + Math.min(1.4, state.runTime / 140);
      const w = type.weight * (type.id === 'raider' ? 1 : ramp);
      totalWeight += w;
    });

    let roll = Math.random() * totalWeight;
    for (const type of pool) {
      const ramp = 1 + Math.min(1.4, state.runTime / 140);
      const w = type.weight * (type.id === 'raider' ? 1 : ramp);
      roll -= w;
      if (roll <= 0) return type;
    }

    return pool[0] || ENEMY_TYPES.raider;
  }

  function createEnemy(type, x, y) {
    const tier = 1 + Math.floor(state.runTime / 50) + Math.floor(state.bossRound * 0.3);
    const playerLevel = getPlayerPowerLevel();
    const baseHp = type.maxHp + tier * 12;
    const enemy = {
      id: enemyIdCounter += 1,
      typeId: type.id,
      x,
      y,
      radius: type.radius,
      hp: baseHp,
      maxHp: baseHp,
      speed: type.speed + tier * 3,
      damage: type.damage + tier * 1.1,
      attackCooldown: 0,
      dashCooldown: type.dashCooldown || 0,
      dashTime: 0,
      dashVx: 0,
      dashVy: 0,
      shootCooldown: type.shootCooldown || 0,
      phaseTimer: 0,
      phaseImpactDone: false,
      touchRange: type.touchRange,
      orbDropMin: type.orbDropMin,
      orbDropMax: type.orbDropMax,
      lifeSteal: type.lifeSteal || 0,
      armorFacing: !!type.armorFacing,
      splitOnDeath: !!type.splitOnDeath,
      color: type.color,
      accent: type.accent,
      hitFlash: 0,
      dead: false,
      frozenTime: 0,
      facingX: 1,
      facingY: 0,
      elite: false,
      scaledLevel: 0,
      baseMaxHp: 0,
      baseDamage: 0,
      baseSpeed: 0,
      animSeed: Math.random() * 100,
      isEnemy: true
    };

    if (state.runTime > 52 && Math.random() < 0.12) {
      enemy.elite = true;
      enemy.maxHp *= 1.55;
      enemy.hp = enemy.maxHp;
      enemy.damage *= 1.38;
      enemy.speed *= 1.16;
      enemy.radius *= 1.05;
      enemy.orbDropMin += 1;
      enemy.orbDropMax += 2;
      enemy.color = lightenColor(enemy.color, 0.22);
      enemy.accent = lightenColor(enemy.accent, 0.24);
    }

    enemy.baseMaxHp = enemy.maxHp;
    enemy.baseDamage = enemy.damage;
    enemy.baseSpeed = enemy.speed;
    applyEnemyLevelScaling(enemy, playerLevel, 0.58);

    return enemy;
  }

  function spawnEnemy() {
    const type = pickEnemyType();
    const side = Math.floor(Math.random() * 4);
    const pad = 34;
    let x = 0;
    let y = 0;

    if (side === 0) {
      x = -pad;
      y = Math.random() * world.height;
    } else if (side === 1) {
      x = world.width + pad;
      y = Math.random() * world.height;
    } else if (side === 2) {
      x = Math.random() * world.width;
      y = -pad;
    } else {
      x = Math.random() * world.width;
      y = world.height + pad;
    }

    enemies.push(createEnemy(type, x, y));
  }

  function spawnEnemyNear(x, y, typeId) {
    if (activeBoss && !activeBoss.dead) return;
    const type = ENEMY_TYPES[typeId] || ENEMY_TYPES.raider;
    const angle = Math.random() * Math.PI * 2;
    const distanceAway = 72 + Math.random() * 70;
    const ex = clamp(x + Math.cos(angle) * distanceAway, 28, world.width - 28);
    const ey = clamp(y + Math.sin(angle) * distanceAway, 28, world.height - 28);
    queuedEnemySpawns.push(createEnemy(type, ex, ey));
  }

  function flushQueuedEnemySpawns() {
    if (!queuedEnemySpawns.length) return;
    enemies.push(...queuedEnemySpawns);
    queuedEnemySpawns = [];
  }

  function createBoss(typeId, round) {
    const type = BOSS_TYPES[typeId];
    const designedHp = (type.baseHp + type.hpPerRound * Math.max(0, round - 1)) * (1 + Math.min(0.3, round * 0.035));
    const requiredFloor = getBossRequiredHp(type);
    const maxHp = Math.max(designedHp, requiredFloor);
    const defaultDamageTaken = typeId === 'iron_tyrant' ? 0.58 : (typeId === 'void_weaver' ? 0.62 : (typeId === 'thorn_hydra' ? 0.6 : 0.56));

    const boss = {
      isBoss: true,
      typeId,
      name: type.name,
      color: type.color,
      accent: type.accent,
      bgMode: type.bgMode || 'default',
      spriteStyle: type.spriteStyle || 'colossus',
      x: world.centerX,
      y: -80,
      radius: type.radius,
      hp: maxHp,
      maxHp,
      speed: type.speed + round * 2.4,
      contactDamage: type.contactDamage + round * 0.95,
      hitFlash: 0,
      dead: false,
      contactCooldown: 0,
      phase: 1,
      animSeed: Math.random() * 100,
      enteredArena: false,
      abilityA: 1.8,
      abilityB: 3.2,
      abilityC: 5.5,
      actionTimer: 0,
      vx: 0,
      vy: 0,
      enraged: false,
      abilities: Array.isArray(type.abilities) ? type.abilities : null,
      pendingStrikes: [],
      customDashTime: 0,
      customDashDirX: 0,
      customDashDirY: 0,
      customDashSpeed: 0,
      customDashDamage: 0,
      customDashNeedsStun: false,
      dashHitCooldown: 0,
      chargeNeedsStun: false,
      slamNeedsStun: false,
      leapNeedsStun: false,
      pendingAttack: null,
      stunTime: 0,
      signatureCooldown: 4.8 + Math.random() * 1.8,
      abilityLastCast: -1,
      requiredHpFloor: requiredFloor,
      damageTakenMultiplier: defaultDamageTaken,
      scaledLevel: -1,
      baseMaxHp: maxHp,
      baseSpeed: type.speed + round * 2.4,
      baseContactDamage: type.contactDamage + round * 0.95,
      baseDamageTakenMultiplier: defaultDamageTaken,
      round
    };

    if (typeId === 'iron_tyrant') {
      boss.slamDamage = type.slamDamage + round * 1.3;
      boss.chargeDamage = type.chargeDamage + round * 1.6;
      boss.slamWindup = 0;
      boss.slamRadius = 0;
      boss.chargeTimer = 0;
      boss.chargeDirX = 0;
      boss.chargeDirY = 0;
    }

    if (typeId === 'void_weaver') {
      boss.boltDamage = type.boltDamage + round * 1.1;
      boss.novaDamage = type.novaDamage + round * 1.2;
      boss.orbitAngle = Math.random() * Math.PI * 2;
    }

    if (typeId === 'thorn_hydra') {
      boss.spitDamage = type.spitDamage + round * 1.05;
      boss.leapDamage = type.leapDamage + round * 1.3;
      boss.leapTimer = 0;
      boss.leapDirX = 0;
      boss.leapDirY = 0;
      boss.leapTargetX = 0;
      boss.leapTargetY = 0;
    }

    boss.baseSlamDamage = boss.slamDamage;
    boss.baseChargeDamage = boss.chargeDamage;
    boss.baseBoltDamage = boss.boltDamage;
    boss.baseNovaDamage = boss.novaDamage;
    boss.baseSpitDamage = boss.spitDamage;
    boss.baseLeapDamage = boss.leapDamage;
    applyBossLevelScaling(boss, getPlayerPowerLevel(), 0.72);
    enforceBossHpFloor(boss);

    return boss;
  }

  function refillBossOrderPool() {
    bossOrderPool = [...BOSS_ROTATION];
    for (let i = bossOrderPool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [bossOrderPool[i], bossOrderPool[j]] = [bossOrderPool[j], bossOrderPool[i]];
    }
  }

  function pullNextBossTypeId() {
    if (!bossOrderPool.length) {
      refillBossOrderPool();
    }
    return bossOrderPool.shift() || BOSS_ROTATION[Math.floor(Math.random() * BOSS_ROTATION.length)];
  }

  function spawnBoss() {
    state.bossRound += 1;
    const typeId = pullNextBossTypeId();
    activeBoss = createBoss(typeId, state.bossRound);
    bossHealOrbTimer = BOSS_HEAL_ORB_INTERVAL_MIN + Math.random() * (BOSS_HEAL_ORB_INTERVAL_MAX - BOSS_HEAL_ORB_INTERVAL_MIN);
    enemies = [];
    queuedEnemySpawns = [];
    projectiles = projectiles.filter((projectile) => projectile.owner === 'player');

    pushFloatingText(`${activeBoss.name} enters the arena`, world.centerX, 58, '#ffe7b5', 1.2, 28);
    pushRing(world.centerX, world.centerY, 30, '#ffb88a', 0.7, 280, 5);
    kickShake(7.5, 0.2);
  }

  function spawnProjectile(options) {
    if (projectiles.length > 700) {
      projectiles.splice(0, projectiles.length - 700);
    }
    let pierce = options.pierce || 0;
    if (options.owner === 'player') {
      const pickupEffects = getPickupEffects();
      pierce += pickupEffects.projectilePierceBonus;
    }
    projectiles.push({
      id: projectileIdCounter += 1,
      owner: options.owner,
      type: options.type || 'orb',
      x: options.x,
      y: options.y,
      vx: options.vx,
      vy: options.vy,
      radius: options.radius,
      damage: options.damage,
      life: options.life,
      maxLife: options.life,
      color: options.color,
      accent: options.accent || '#ffffff',
      pierce,
      dead: false
    });
  }

  function spawnOrb(x, y, amount) {
    if (orbs.length > 500) {
      orbs.splice(0, orbs.length - 500);
    }
    orbs.push({
      x,
      y,
      kind: 'energy',
      radius: 8 + Math.min(4, amount * 0.3),
      amount,
      vx: (Math.random() - 0.5) * 56,
      vy: (Math.random() - 0.5) * 56,
      life: 14,
      maxLife: 14
    });
  }

  function spawnHealOrb(x, y, healAmount) {
    if (orbs.length > 500) {
      orbs.splice(0, orbs.length - 500);
    }
    orbs.push({
      x,
      y,
      kind: 'heal',
      radius: 9 + Math.min(5, healAmount * 0.03),
      amount: healAmount,
      vx: (Math.random() - 0.5) * 42,
      vy: (Math.random() - 0.5) * 42,
      life: 12,
      maxLife: 12
    });
  }

  function updateEnemies(dt) {
    const playerLevel = getPlayerPowerLevel();
    enemies.forEach((enemy) => {
      if (enemy.dead) return;

      enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
      enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
      enemy.dashCooldown = Math.max(0, enemy.dashCooldown - dt);
      enemy.shootCooldown = Math.max(0, enemy.shootCooldown - dt);
      enemy.phaseTimer = Math.max(0, enemy.phaseTimer - dt);
      enemy.frozenTime = Math.max(0, (enemy.frozenTime || 0) - dt);
      if (playerLevel > enemy.scaledLevel) {
        applyEnemyLevelScaling(enemy, playerLevel, 0.24);
      }

      if (enemy.frozenTime > 0) {
        enemy.attackCooldown = Math.max(enemy.attackCooldown, 0.3);
        if (Math.random() < 0.22) {
          pushParticle({
            x: enemy.x + (Math.random() - 0.5) * 8,
            y: enemy.y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 14,
            vy: -10 - Math.random() * 24,
            life: 0.2,
            size: 2.5,
            color: '#c8ebff'
          });
        }
        return;
      }

      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = dx / dist;
      const ny = dy / dist;

      enemy.facingX = enemy.facingX * 0.78 + nx * 0.22;
      enemy.facingY = enemy.facingY * 0.78 + ny * 0.22;
      const facingLen = Math.hypot(enemy.facingX, enemy.facingY) || 1;
      enemy.facingX /= facingLen;
      enemy.facingY /= facingLen;

      if (enemy.typeId === 'raider') {
        enemy.x += nx * enemy.speed * dt;
        enemy.y += ny * enemy.speed * dt;
      }

      if (enemy.typeId === 'brute') {
        if (enemy.phaseTimer > 0) {
          enemy.x += nx * enemy.speed * 0.35 * dt;
          enemy.y += ny * enemy.speed * 0.35 * dt;
        } else if (enemy.attackCooldown <= 0 && dist < enemy.radius + player.radius + 72) {
          enemy.phaseTimer = 0.42;
          enemy.phaseImpactDone = false;
          enemy.attackCooldown = 1.35;
          pushRing(enemy.x, enemy.y, enemy.radius + 6, '#ffaf73', 0.2, 120, 3);
        } else {
          enemy.x += nx * enemy.speed * dt;
          enemy.y += ny * enemy.speed * dt;
        }

        if (!enemy.phaseImpactDone && enemy.phaseTimer > 0 && enemy.phaseTimer < 0.05 && dist < enemy.radius + player.radius + 94) {
          enemy.phaseImpactDone = true;
          applyDamageToPlayer(enemy.damage * 1.22, enemy.x, enemy.y, true);
        }
      }

      if (enemy.typeId === 'stalker') {
        if (enemy.dashTime > 0) {
          enemy.dashTime = Math.max(0, enemy.dashTime - dt);
          enemy.x += enemy.dashVx * dt;
          enemy.y += enemy.dashVy * dt;
          if (Math.random() < 0.65) {
            pushParticle({
              x: enemy.x,
              y: enemy.y,
              vx: (Math.random() - 0.5) * 24,
              vy: (Math.random() - 0.5) * 24,
              life: 0.2,
              size: 3,
              color: '#d89bff'
            });
          }
        } else if (enemy.dashCooldown <= 0 && dist > 80 && dist < 320) {
          enemy.dashCooldown = ENEMY_TYPES.stalker.dashCooldown;
          enemy.dashTime = ENEMY_TYPES.stalker.dashDuration;
          enemy.dashVx = nx * ENEMY_TYPES.stalker.dashSpeed;
          enemy.dashVy = ny * ENEMY_TYPES.stalker.dashSpeed;
          pushRing(enemy.x, enemy.y, enemy.radius + 4, '#deb0ff', 0.14, 70, 2);
        } else {
          enemy.x += nx * enemy.speed * dt;
          enemy.y += ny * enemy.speed * dt;
        }
      }

      if (enemy.typeId === 'arcanist') {
        const desired = ENEMY_TYPES.arcanist.keepDistance;
        const orbit = Math.sin(state.runTime * 1.7 + enemy.animSeed);
        const tangentX = -ny;
        const tangentY = nx;

        if (dist < desired - 20) {
          enemy.x -= nx * enemy.speed * 0.9 * dt;
          enemy.y -= ny * enemy.speed * 0.9 * dt;
        } else if (dist > desired + 20) {
          enemy.x += nx * enemy.speed * 0.8 * dt;
          enemy.y += ny * enemy.speed * 0.8 * dt;
        }

        enemy.x += tangentX * orbit * 52 * dt;
        enemy.y += tangentY * orbit * 52 * dt;

        if (enemy.shootCooldown <= 0) {
          enemy.shootCooldown = 1.8 + Math.random() * 0.3;
          const speed = ENEMY_TYPES.arcanist.projectileSpeed;
          spawnProjectile({
            owner: 'enemy',
            type: 'arc-shot',
            x: enemy.x + nx * 12,
            y: enemy.y + ny * 12,
            vx: nx * speed,
            vy: ny * speed,
            radius: 6,
            damage: enemy.damage,
            life: 2.2,
            color: '#8db3ff',
            accent: '#ffffff'
          });
        }
      }

      if (enemy.typeId === 'leech') {
        const wobble = Math.sin(state.runTime * 6 + enemy.animSeed) * 0.25;
        enemy.x += (nx + wobble * -ny) * enemy.speed * dt;
        enemy.y += (ny + wobble * nx) * enemy.speed * dt;
      }

      if (enemy.typeId === 'splitter') {
        const wobble = Math.sin(state.runTime * 5 + enemy.animSeed) * 0.55;
        const tangentX = -ny;
        const tangentY = nx;
        enemy.x += (nx + tangentX * wobble) * enemy.speed * dt;
        enemy.y += (ny + tangentY * wobble) * enemy.speed * dt;
      }

      if (enemy.typeId === 'sentinel') {
        const desired = 170;
        if (dist > desired + 28) {
          enemy.x += nx * enemy.speed * 0.9 * dt;
          enemy.y += ny * enemy.speed * 0.9 * dt;
        } else if (dist < desired - 24) {
          enemy.x -= nx * enemy.speed * 0.75 * dt;
          enemy.y -= ny * enemy.speed * 0.75 * dt;
        }

        const strafe = Math.sin(state.runTime * 1.8 + enemy.animSeed) * 44;
        enemy.x += (-ny) * strafe * dt;
        enemy.y += nx * strafe * dt;

        if (enemy.shootCooldown <= 0) {
          enemy.shootCooldown = 2.4 + Math.random() * 0.6;
          spawnProjectile({
            owner: 'enemy',
            type: 'sentinel-lance',
            x: enemy.x + nx * 14,
            y: enemy.y + ny * 14,
            vx: nx * ENEMY_TYPES.sentinel.projectileSpeed,
            vy: ny * ENEMY_TYPES.sentinel.projectileSpeed,
            radius: 7,
            damage: enemy.damage * 1.18,
            life: 1.9,
            color: '#f3ca92',
            accent: '#fff4dd'
          });
          pushRing(enemy.x, enemy.y, enemy.radius + 4, '#ffe5bf', 0.12, 80, 2);
        }
      }

      enemy.x = clamp(enemy.x, enemy.radius, world.width - enemy.radius);
      enemy.y = clamp(enemy.y, enemy.radius, world.height - enemy.radius);

      const currentDist = distance(enemy.x, enemy.y, player.x, player.y);
      const touchDistance = enemy.radius + player.radius + enemy.touchRange;
      if (currentDist <= touchDistance && enemy.attackCooldown <= 0 && enemy.phaseTimer <= 0.06) {
        enemy.attackCooldown = ENEMY_TYPES[enemy.typeId].attackCooldown;
        const hitResult = applyDamageToPlayer(enemy.damage, enemy.x, enemy.y, true);
        if (hitResult === 'blocked' && player.classId === 'knight') {
          const shieldPush = 42 + Math.min(22, player.energy * 0.18);
          enemy.x -= nx * shieldPush;
          enemy.y -= ny * shieldPush;
          enemy.attackCooldown = Math.max(enemy.attackCooldown, 0.28);
          pushRing(player.x + nx * (player.radius + 4), player.y + ny * (player.radius + 4), 16, '#a8ddff', 0.12, 120, 2);
        }
        if (hitResult === 'hit' && enemy.lifeSteal > 0) {
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.damage * enemy.lifeSteal);
          pushFloatingText('+HP', enemy.x, enemy.y - 18, '#9fffcb', 0.26, 14);
        }
      }
    });

    const alive = [];
    enemies.forEach((enemy) => {
      if (enemy.dead || enemy.hp <= 0) {
        killEnemy(enemy);
      } else {
        alive.push(enemy);
      }
    });
    enemies = alive;
  }

  function updateBoss(dt) {
    if (!activeBoss || activeBoss.dead) return;

    const boss = activeBoss;
    const playerLevel = getPlayerPowerLevel();
    boss.hitFlash = Math.max(0, boss.hitFlash - dt);
    boss.contactCooldown = Math.max(0, boss.contactCooldown - dt);
    boss.abilityA = Math.max(0, boss.abilityA - dt);
    boss.abilityB = Math.max(0, boss.abilityB - dt);
    boss.abilityC = Math.max(0, boss.abilityC - dt);
    boss.dashHitCooldown = Math.max(0, (boss.dashHitCooldown || 0) - dt);
    boss.signatureCooldown = Math.max(0, (boss.signatureCooldown || 0) - dt);
    boss.stunTime = Math.max(0, (boss.stunTime || 0) - dt);
    if (boss.pendingAttack) {
      boss.pendingAttack.timer = Math.max(0, boss.pendingAttack.timer - dt);
      if (boss.pendingAttack.timer === 0) {
        const queuedAttack = boss.pendingAttack;
        boss.pendingAttack = null;
        queuedAttack.execute();
        if (queuedAttack.applyStun) {
          startBossStun(boss);
        }
      }
    }
    if (playerLevel > boss.scaledLevel) {
      const prevMaxHp = boss.maxHp;
      applyBossLevelScaling(boss, playerLevel, 0.34);
      if (boss.maxHp > prevMaxHp) {
        pushFloatingText('Boss adapts', boss.x, boss.y - boss.radius - 20, '#ffd7b0', 0.4, 13);
      }
    }
    enforceBossHpFloor(boss);
    boss.phase = boss.hp / boss.maxHp;

    if (!boss.enraged && boss.phase < 0.42) {
      boss.enraged = true;
      boss.speed *= 1.16;
      boss.damageTakenMultiplier = Math.max(0.42, (boss.damageTakenMultiplier || 1) * 0.92);
      boss.abilityA *= 0.45;
      boss.abilityB *= 0.45;
      boss.abilityC *= 0.45;
      pushFloatingText(`${boss.name} ENRAGED`, world.centerX, 74, '#ffd4d4', 0.9, 24);
      pushRing(boss.x, boss.y, boss.radius + 6, '#ff8b8b', 0.5, 260, 6);
      kickShake(8.8, 0.2);
    }

    if (!boss.enteredArena) {
      boss.y += 120 * dt;
      if (boss.y >= world.height * 0.24) {
        boss.y = world.height * 0.24;
        boss.enteredArena = true;
      }
      return;
    }

    const dx = player.x - boss.x;
    const dy = player.y - boss.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist;
    const ny = dy / dist;

    if (boss.typeId === 'iron_tyrant') {
      updateIronTyrant(boss, nx, ny, dist, dt);
    } else if (boss.typeId === 'void_weaver') {
      updateVoidWeaver(boss, nx, ny, dist, dt);
    } else if (boss.typeId === 'thorn_hydra') {
      updateThornHydra(boss, nx, ny, dist, dt);
    } else {
      updateCustomBoss(boss, nx, ny, dist, dt);
    }
    tryQueueBossSignatureAbility(boss, nx, ny, dist);

    boss.x = clamp(boss.x, boss.radius, world.width - boss.radius);
    boss.y = clamp(boss.y, boss.radius, world.height - boss.radius);

    const touch = boss.radius + player.radius + 10;
    if (dist <= touch && boss.contactCooldown <= 0 && boss.stunTime <= 0 && !boss.pendingAttack) {
      boss.contactCooldown = 0.85;
      const hitResult = applyDamageToPlayer(boss.contactDamage, boss.x, boss.y, true);
      if (hitResult === 'blocked' && player.classId === 'knight') {
        const shieldPush = 15 + Math.min(13, player.energy * 0.09);
        boss.x -= nx * shieldPush;
        boss.y -= ny * shieldPush;
        boss.contactCooldown = Math.max(boss.contactCooldown, 1.05);
        pushRing(player.x + nx * (player.radius + 6), player.y + ny * (player.radius + 6), 18, '#a4dcff', 0.12, 130, 2);
      }
    }

    if (boss.hp <= 0) {
      killBoss(boss);
    }
  }

  function startBossStun(boss, duration = BOSS_STUN_AFTER_ATTACK) {
    if (!boss || boss.dead) return;
    boss.stunTime = Math.max(boss.stunTime || 0, duration);
    pushRing(boss.x, boss.y, boss.radius + 8, '#9fd4ff', 0.34, 180, 4);
    pushFloatingText('STUNNED', boss.x, boss.y - boss.radius - 10, '#d9ebff', 0.42, 14);
  }

  function queueBossAttack(boss, config) {
    if (!boss || boss.dead) return false;
    if (boss.pendingAttack || (boss.stunTime || 0) > 0) return false;
    const delay = Math.max(0.1, typeof config.delay === 'number' ? config.delay : BOSS_ATTACK_DELAY);
    const label = String(config.label || 'Attack');
    const color = config.color || boss.accent || '#ffd6bf';
    pushFloatingText(label, boss.x, boss.y - boss.radius - 14, color, Math.min(0.95, delay), config.fontSize || 15);
    if (typeof config.indicator === 'function') {
      config.indicator(delay);
    }
    boss.pendingAttack = {
      timer: delay,
      execute: config.execute,
      applyStun: config.applyStun !== false
    };
    return true;
  }

  function showBossDirectionIndicator(boss, nx, ny, life, color, distanceAhead = 220) {
    const x2 = clamp(boss.x + nx * distanceAhead, boss.radius, world.width - boss.radius);
    const y2 = clamp(boss.y + ny * distanceAhead, boss.radius, world.height - boss.radius);
    pushTelegraph({
      kind: 'line',
      x: boss.x,
      y: boss.y,
      x2,
      y2,
      life,
      color,
      lineWidth: 4
    });
    return { x: x2, y: y2 };
  }

  function setBossAbilityCooldownSlot(boss, slot, value) {
    if (slot === 0) boss.abilityA = value;
    if (slot === 1) boss.abilityB = value;
    if (slot === 2) boss.abilityC = value;
  }

  function getBossAbilityDamage(boss, ability) {
    if (typeof ability.damage === 'number') return ability.damage;
    return boss.contactDamage * (ability.damageMult || 1);
  }

  function queueBossStrike(boss, x, y, radius, windup, damage, color) {
    if (!boss.pendingStrikes) {
      boss.pendingStrikes = [];
    }
    boss.pendingStrikes.push({
      x,
      y,
      radius,
      timer: windup,
      damage,
      color
    });
    pushTelegraph({
      x,
      y,
      radius,
      life: windup,
      color: color || '#ff9f8e',
      lineWidth: 3
    });
  }

  function spawnBossFanProjectiles(boss, nx, ny, count, spread, speed, damage, color, type = 'boss-signature-fan', radius = 7, life = 2.2) {
    for (let i = 0; i < count; i += 1) {
      const offset = (i - (count - 1) / 2) * spread;
      const dirX = nx * Math.cos(offset) - ny * Math.sin(offset);
      const dirY = nx * Math.sin(offset) + ny * Math.cos(offset);
      spawnProjectile({
        owner: 'enemy',
        type,
        x: boss.x + dirX * (boss.radius * 0.42),
        y: boss.y + dirY * (boss.radius * 0.42),
        vx: dirX * speed,
        vy: dirY * speed,
        radius,
        damage,
        life,
        color: color || boss.color,
        accent: boss.accent
      });
    }
  }

  function spawnBossRadialProjectiles(boss, count, speed, damage, color, type = 'boss-signature-radial', radius = 7, life = 2.2, angleOffset = 0) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + angleOffset;
      spawnProjectile({
        owner: 'enemy',
        type,
        x: boss.x + Math.cos(angle) * 14,
        y: boss.y + Math.sin(angle) * 14,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        damage,
        life,
        color: color || boss.color,
        accent: boss.accent
      });
    }
  }

  function queueBossLineStrikes(boss, fromX, fromY, toX, toY, count, radius, windup, damage, color) {
    for (let i = 0; i < count; i += 1) {
      const t = count <= 1 ? 0.5 : i / (count - 1);
      const x = fromX + (toX - fromX) * t;
      const y = fromY + (toY - fromY) * t;
      queueBossStrike(boss, x, y, radius, windup, damage, color);
    }
  }

  function queueBossRingStrikes(boss, centerX, centerY, count, ringRadius, strikeRadius, windup, damage, color) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + state.runTime * 0.25;
      const x = clamp(centerX + Math.cos(angle) * ringRadius, boss.radius, world.width - boss.radius);
      const y = clamp(centerY + Math.sin(angle) * ringRadius, boss.radius, world.height - boss.radius);
      queueBossStrike(boss, x, y, strikeRadius, windup, damage, color);
    }
  }

  function setBossSignatureCooldown(boss, baseCooldown) {
    boss.signatureCooldown = Math.max(4.2, baseCooldown * (0.84 + boss.phase * 0.5));
  }

  function tryQueueBossSignatureAbility(boss, nx, ny, dist) {
    const signature = BOSS_SIGNATURE_ABILITIES[boss.typeId];
    if (!signature) return;
    if (!boss.enteredArena) return;
    if ((boss.signatureCooldown || 0) > 0) return;
    if ((boss.stunTime || 0) > 0 || boss.pendingAttack) return;
    if ((boss.slamWindup || 0) > 0 || (boss.chargeTimer || 0) > 0 || (boss.leapTimer || 0) > 0 || (boss.customDashTime || 0) > 0) return;

    const color = signature.color || boss.accent;
    const damage = boss.contactDamage * 1.35;
    let queued = false;

    if (signature.kind === 'anvilCollapse') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          showBossDirectionIndicator(boss, nx, ny, life, color, 260);
          pushTelegraph({ x: player.x, y: player.y, radius: 126, life, color, lineWidth: 3 });
        },
        execute: () => {
          queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 5, 54, 0.42, damage * 1.15, color);
          queueBossStrike(boss, player.x, player.y, 126, 0.56, damage * 1.3, color);
          applySlowDebuff(1.6, 0.74, 'CRUSHED');
          kickShake(6.4, 0.14);
        }
      });
    } else if (signature.kind === 'eventHorizon') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: player.x, y: player.y, radius: 132, life, color, lineWidth: 3 });
        },
        execute: () => {
          queueBossRingStrikes(boss, player.x, player.y, 8, 132, 44, 0.52, damage * 0.95, color);
          spawnBossRadialProjectiles(boss, 12, 232, damage * 0.8, color, 'event-horizon', 6, 2.3, state.runTime * 0.2);
          const pdx = boss.x - player.x;
          const pdy = boss.y - player.y;
          const plen = Math.hypot(pdx, pdy) || 1;
          player.x += (pdx / plen) * 34;
          player.y += (pdy / plen) * 34;
          applySlowDebuff(2.4, 0.66, 'PULLED');
          if (distance(boss.x, boss.y, player.x, player.y) <= 144 + player.radius) {
            applyDamageToPlayer(damage * 0.62, boss.x, boss.y, true);
          }
        }
      });
    } else if (signature.kind === 'brambleCage') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: player.x, y: player.y, radius: 118, life, color, lineWidth: 3 });
        },
        execute: () => {
          queueBossRingStrikes(boss, player.x, player.y, 6, 110, 52, 0.48, damage, color);
          spawnBossFanProjectiles(boss, nx, ny, 7, 0.18, 300, damage * 0.9, color, 'bramble-cage', 6, 2.1);
          applySlowDebuff(2.1, 0.62, 'ENTANGLED');
        }
      });
    } else if (signature.kind === 'forgeLances') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          showBossDirectionIndicator(boss, nx, ny, life, color, 300);
        },
        execute: () => {
          spawnBossFanProjectiles(boss, nx, ny, 11, 0.09, 360, damage, color, 'forge-lance', 7, 2.1);
          queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 3, 40, 0.4, damage * 1.1, color);
        }
      });
    } else if (signature.kind === 'absoluteZero') {
      const offsets = [
        { x: player.x, y: player.y },
        { x: clamp(player.x + 82, boss.radius, world.width - boss.radius), y: clamp(player.y - 62, boss.radius, world.height - boss.radius) },
        { x: clamp(player.x - 78, boss.radius, world.width - boss.radius), y: clamp(player.y + 70, boss.radius, world.height - boss.radius) }
      ];
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          offsets.forEach((point) => {
            pushTelegraph({ x: point.x, y: point.y, radius: 74, life, color, lineWidth: 3 });
          });
        },
        execute: () => {
          offsets.forEach((point, index) => {
            queueBossStrike(boss, point.x, point.y, 74 + index * 8, 0.52, damage * (1.02 + index * 0.08), color);
          });
          spawnBossRadialProjectiles(boss, 10, 210, damage * 0.82, color, 'absolute-zero', 6, 2.5, 0.1);
          applySlowDebuff(3.2, 0.42, 'FROZEN');
        }
      });
    } else if (signature.kind === 'ionGrid') {
      const centerX = player.x;
      const centerY = player.y;
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ kind: 'line', x: centerX - 190, y: centerY, x2: centerX + 190, y2: centerY, life, color, lineWidth: 4 });
          pushTelegraph({ kind: 'line', x: centerX, y: centerY - 190, x2: centerX, y2: centerY + 190, life, color, lineWidth: 4 });
        },
        execute: () => {
          queueBossLineStrikes(boss, centerX - 190, centerY, centerX + 190, centerY, 5, 38, 0.46, damage * 0.95, color);
          queueBossLineStrikes(boss, centerX, centerY - 190, centerX, centerY + 190, 5, 38, 0.46, damage * 0.95, color);
          spawnBossRadialProjectiles(boss, 8, 260, damage * 0.7, color, 'ion-grid', 6, 1.9, 0.2);
          applyInvertControlsDebuff(1.9, 'JAMMED');
        }
      });
    } else if (signature.kind === 'burrowEruption') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          showBossDirectionIndicator(boss, nx, ny, life, color, 250);
          pushTelegraph({ x: player.x, y: player.y, radius: 94, life, color, lineWidth: 3 });
        },
        execute: () => {
          queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 7, 48, 0.44, damage * 1.05, color);
          queueBossRingStrikes(boss, player.x, player.y, 4, 70, 40, 0.55, damage * 0.9, color);
          applyBleedDebuff(2.8, 'RUPTURE');
        }
      });
    } else if (signature.kind === 'sporeNest') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: player.x, y: player.y, radius: 150, life, color, lineWidth: 3 });
        },
        execute: () => {
          for (let i = 0; i < 8; i += 1) {
            const ang = Math.random() * Math.PI * 2;
            const rad = 26 + Math.random() * 130;
            const x = clamp(player.x + Math.cos(ang) * rad, boss.radius, world.width - boss.radius);
            const y = clamp(player.y + Math.sin(ang) * rad, boss.radius, world.height - boss.radius);
            queueBossStrike(boss, x, y, 46, 0.42 + Math.random() * 0.24, damage * 0.92, color);
          }
          applyBleedDebuff(5.2, 'POISONED');
        }
      });
    } else if (signature.kind === 'umbralVerdict') {
      const blinkX = clamp(player.x + (Math.random() - 0.5) * 120, boss.radius, world.width - boss.radius);
      const blinkY = clamp(player.y + (Math.random() - 0.5) * 120, boss.radius, world.height - boss.radius);
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: blinkX, y: blinkY, radius: 90, life, color, lineWidth: 3 });
        },
        execute: () => {
          boss.x = blinkX;
          boss.y = blinkY;
          spawnBossRadialProjectiles(boss, 8, 284, damage * 0.92, color, 'umbral-verdict', 7, 2.1, Math.PI * 0.125);
          applyBleedDebuff(4.2, 'MARKED');
          if (distance(boss.x, boss.y, player.x, player.y) <= 104 + player.radius) {
            applyDamageToPlayer(damage * 0.65, boss.x, boss.y, true);
          }
          pushRing(boss.x, boss.y, boss.radius + 14, color, 0.24, 190, 4);
        }
      });
    } else if (signature.kind === 'heliosSpear') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          showBossDirectionIndicator(boss, nx, ny, life, color, 320);
        },
        execute: () => {
          spawnBossFanProjectiles(boss, nx, ny, 5, 0.07, 460, damage * 1.1, color, 'helios-spear', 8, 1.9);
          const endX = clamp(boss.x + nx * 320, boss.radius, world.width - boss.radius);
          const endY = clamp(boss.y + ny * 320, boss.radius, world.height - boss.radius);
          queueBossLineStrikes(boss, boss.x, boss.y, endX, endY, 4, 44, 0.4, damage, color);
          applyHealBlockDebuff(3.2, 'SCORCHED');
        }
      });
    } else if (signature.kind === 'lunarMaze') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: boss.x, y: boss.y, radius: 150, life, color, lineWidth: 3 });
          pushTelegraph({ x: player.x, y: player.y, radius: 82, life, color, lineWidth: 3 });
        },
        execute: () => {
          spawnBossRadialProjectiles(boss, 14, 248, damage * 0.92, color, 'lunar-maze', 6, 2.2, 0.12);
          spawnBossFanProjectiles(boss, -nx, -ny, 6, 0.13, 300, damage * 0.85, color, 'lunar-crescent', 6, 2.1);
          applyInvertControlsDebuff(2.6, 'LUNAR MAZE');
        }
      });
    } else if (signature.kind === 'bloodTithe') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: boss.x, y: boss.y, radius: 132, life, color, lineWidth: 3 });
        },
        execute: () => {
          if (distance(boss.x, boss.y, player.x, player.y) <= 132 + player.radius) {
            applyDamageToPlayer(damage * 1.05, boss.x, boss.y, true);
            const heal = damage * 0.9;
            boss.hp = Math.min(boss.maxHp, boss.hp + heal);
            pushFloatingText('+Leech', boss.x, boss.y - boss.radius - 12, '#ffd2dc', 0.44, 13);
          }
          spawnBossRadialProjectiles(boss, 10, 228, damage * 0.78, color, 'blood-tithe', 7, 2.25);
          applyBleedDebuff(5.6, 'HEMORRHAGE');
        }
      });
    } else if (signature.kind === 'glyphPrison') {
      const cx = player.x;
      const cy = player.y;
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          for (let gx = -1; gx <= 1; gx += 1) {
            for (let gy = -1; gy <= 1; gy += 1) {
              pushTelegraph({
                x: clamp(cx + gx * 70, boss.radius, world.width - boss.radius),
                y: clamp(cy + gy * 70, boss.radius, world.height - boss.radius),
                radius: 35,
                life,
                color,
                lineWidth: 3
              });
            }
          }
        },
        execute: () => {
          for (let gx = -1; gx <= 1; gx += 1) {
            for (let gy = -1; gy <= 1; gy += 1) {
              const x = clamp(cx + gx * 70, boss.radius, world.width - boss.radius);
              const y = clamp(cy + gy * 70, boss.radius, world.height - boss.radius);
              queueBossStrike(boss, x, y, 35, 0.48, damage * 0.95, color);
            }
          }
          applySlowDebuff(2.4, 0.6, 'BOUND');
        }
      });
    } else if (signature.kind === 'skyJudgment') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: player.x, y: player.y, radius: 158, life, color, lineWidth: 3 });
        },
        execute: () => {
          for (let i = 0; i < 7; i += 1) {
            const ang = Math.random() * Math.PI * 2;
            const rad = Math.random() * 140;
            const x = clamp(player.x + Math.cos(ang) * rad, boss.radius, world.width - boss.radius);
            const y = clamp(player.y + Math.sin(ang) * rad, boss.radius, world.height - boss.radius);
            queueBossStrike(boss, x, y, 45, 0.4 + Math.random() * 0.26, damage, color);
          }
          spawnBossRadialProjectiles(boss, 6, 260, damage * 0.72, color, 'sky-judgment', 6, 2.0);
          applySlowDebuff(1.8, 0.72, 'SHOCKED');
        }
      });
    } else if (signature.kind === 'catacombWheel') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: boss.x, y: boss.y, radius: 142, life, color, lineWidth: 3 });
        },
        execute: () => {
          spawnBossRadialProjectiles(boss, 18, 250, damage * 0.88, color, 'catacomb-wheel', 6, 2.3, state.runTime * 0.35);
          queueBossRingStrikes(boss, boss.x, boss.y, 8, 96, 40, 0.52, damage * 0.9, color);
          applyBleedDebuff(3.4, 'CURSED');
        }
      });
    } else if (signature.kind === 'mantleFracture') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          for (let lane = -1; lane <= 1; lane += 1) {
            const angle = Math.atan2(ny, nx) + lane * 0.32;
            const tx = boss.x + Math.cos(angle) * 260;
            const ty = boss.y + Math.sin(angle) * 260;
            pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: tx, y2: ty, life, color, lineWidth: 3 });
          }
        },
        execute: () => {
          for (let lane = -1; lane <= 1; lane += 1) {
            const angle = Math.atan2(ny, nx) + lane * 0.32;
            const tx = clamp(boss.x + Math.cos(angle) * 260, boss.radius, world.width - boss.radius);
            const ty = clamp(boss.y + Math.sin(angle) * 260, boss.radius, world.height - boss.radius);
            queueBossLineStrikes(boss, boss.x, boss.y, tx, ty, 4, 42, 0.44, damage * 1.03, color);
          }
          applyHealBlockDebuff(4.8, 'SEARED');
        }
      });
    } else if (signature.kind === 'timeSplit') {
      const move = movementDirection();
      const fx = move.x === 0 ? player.facing.x : move.x;
      const fy = move.y === 0 ? player.facing.y : move.y;
      const p1x = clamp(player.x + fx * 70, boss.radius, world.width - boss.radius);
      const p1y = clamp(player.y + fy * 70, boss.radius, world.height - boss.radius);
      const p2x = clamp(player.x + fx * 140, boss.radius, world.width - boss.radius);
      const p2y = clamp(player.y + fy * 140, boss.radius, world.height - boss.radius);
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          [ { x: player.x, y: player.y }, { x: p1x, y: p1y }, { x: p2x, y: p2y } ].forEach((point) => {
            pushTelegraph({ x: point.x, y: point.y, radius: 62, life, color, lineWidth: 3 });
          });
        },
        execute: () => {
          queueBossStrike(boss, player.x, player.y, 62, 0.38, damage * 0.85, color);
          queueBossStrike(boss, p1x, p1y, 72, 0.58, damage, color);
          queueBossStrike(boss, p2x, p2y, 82, 0.78, damage * 1.15, color);
          spawnBossFanProjectiles(boss, nx, ny, 7, 0.14, 330, damage * 0.85, color, 'time-split', 6, 2.2);
          applyInvertControlsDebuff(1.4, 'DESYNC');
        }
      });
    } else if (signature.kind === 'prismCathedral') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: player.x, y: player.y, radius: 122, life, color, lineWidth: 3 });
        },
        execute: () => {
          queueBossRingStrikes(boss, player.x, player.y, 6, 116, 42, 0.5, damage * 0.9, color);
          spawnBossFanProjectiles(boss, nx, ny, 9, 0.1, 340, damage * 0.93, color, 'prism-cathedral', 7, 2.2);
          applySlowDebuff(1.9, 0.74, 'REFRACTED');
        }
      });
    } else if (signature.kind === 'acidTorrent') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          showBossDirectionIndicator(boss, nx, ny, life, color, 270);
          pushTelegraph({ x: player.x, y: player.y, radius: 100, life, color, lineWidth: 3 });
        },
        execute: () => {
          spawnBossFanProjectiles(boss, nx, ny, 12, 0.12, 318, damage * 0.88, color, 'acid-torrent', 6, 2.15);
          const tailX = clamp(player.x - nx * 180, boss.radius, world.width - boss.radius);
          const tailY = clamp(player.y - ny * 180, boss.radius, world.height - boss.radius);
          queueBossLineStrikes(boss, player.x, player.y, tailX, tailY, 4, 36, 0.48, damage * 0.82, color);
          applyHealBlockDebuff(6.2, 'CORRODED');
          applyBleedDebuff(4.1, 'ACID');
        }
      });
    } else if (signature.kind === 'bastionProtocol') {
      queued = queueBossAttack(boss, {
        label: `${signature.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color,
        indicator: (life) => {
          pushTelegraph({ x: boss.x, y: boss.y, radius: boss.radius + 34, life, color, lineWidth: 3 });
          showBossDirectionIndicator(boss, nx, ny, life, color, 300);
        },
        execute: () => {
          spawnBossFanProjectiles(boss, nx, ny, 7, 0.06, 445, damage * 1.08, color, 'bastion-cannon', 8, 1.9);
          spawnBossRadialProjectiles(boss, 12, 240, damage * 0.78, color, 'bastion-protocol', 6, 2.1);
          boss.damageTakenMultiplier = Math.max(0.36, (boss.damageTakenMultiplier || 1) * 0.94);
          pushFloatingText('Fortify', boss.x, boss.y - boss.radius - 10, '#eef3ff', 0.45, 13);
        }
      });
    }

    if (queued) {
      setBossSignatureCooldown(boss, signature.cooldown || 8.5);
    }
  }

  function castCustomBossAbility(boss, ability, nx, ny) {
    const color = ability.color || boss.accent;
    const damage = getBossAbilityDamage(boss, ability);

    if (ability.kind === 'coneVolley') {
      const count = ability.count || 7;
      const spread = ability.spread || 0.13;
      for (let i = 0; i < count; i += 1) {
        const offset = (i - (count - 1) / 2) * spread;
        const dirX = nx * Math.cos(offset) - ny * Math.sin(offset);
        const dirY = nx * Math.sin(offset) + ny * Math.cos(offset);
        spawnProjectile({
          owner: 'enemy',
          type: 'boss-cone',
          x: boss.x + dirX * (boss.radius * 0.42),
          y: boss.y + dirY * (boss.radius * 0.42),
          vx: dirX * (ability.speed || 320),
          vy: dirY * (ability.speed || 320),
          radius: ability.radius || 7,
          damage,
          life: ability.life || 2.2,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      }
      pushRing(boss.x, boss.y, boss.radius + 10, color, 0.16, 160, 3);
      return;
    }

    if (ability.kind === 'radialBurst') {
      const count = ability.count || 12;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + state.runTime * 0.4;
        spawnProjectile({
          owner: 'enemy',
          type: 'boss-radial',
          x: boss.x + Math.cos(angle) * 16,
          y: boss.y + Math.sin(angle) * 16,
          vx: Math.cos(angle) * (ability.speed || 250),
          vy: Math.sin(angle) * (ability.speed || 250),
          radius: ability.radius || 7,
          damage,
          life: ability.life || 2.15,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      }
      pushRing(boss.x, boss.y, boss.radius + 12, color, 0.2, 180, 3);
      return;
    }

    if (ability.kind === 'targetSlam') {
      const tx = clamp(player.x + (Math.random() - 0.5) * (ability.scatter || 24), boss.radius, world.width - boss.radius);
      const ty = clamp(player.y + (Math.random() - 0.5) * (ability.scatter || 24), boss.radius, world.height - boss.radius);
      queueBossStrike(boss, tx, ty, ability.radius || 116, ability.windup || 0.58, damage, color);
      pushFloatingText(ability.name, tx, ty - (ability.radius || 116) - 10, boss.accent, 0.42, 14);
      return;
    }

    if (ability.kind === 'dashStrike') {
      boss.customDashTime = ability.duration || 0.72;
      boss.customDashDirX = nx;
      boss.customDashDirY = ny;
      boss.customDashSpeed = ability.speed || 390;
      boss.customDashDamage = damage;
      boss.customDashNeedsStun = true;
      boss.dashHitCooldown = 0;
      pushRing(boss.x, boss.y, boss.radius + 9, color, 0.18, 140, 3);
      return;
    }

    if (ability.kind === 'crossShot') {
      const angles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5, Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
      angles.forEach((angle) => {
        spawnProjectile({
          owner: 'enemy',
          type: 'boss-cross',
          x: boss.x + Math.cos(angle) * 14,
          y: boss.y + Math.sin(angle) * 14,
          vx: Math.cos(angle) * (ability.speed || 300),
          vy: Math.sin(angle) * (ability.speed || 300),
          radius: ability.radius || 7,
          damage,
          life: ability.life || 2.1,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      });
      pushRing(boss.x, boss.y, boss.radius + 11, color, 0.18, 150, 3);
      return;
    }

    if (ability.kind === 'blinkNova') {
      const range = ability.blinkRange || 360;
      boss.x = clamp(player.x + (Math.random() - 0.5) * range, boss.radius, world.width - boss.radius);
      boss.y = clamp(player.y + (Math.random() - 0.5) * range, boss.radius, world.height - boss.radius);
      const count = ability.count || 10;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count;
        spawnProjectile({
          owner: 'enemy',
          type: 'boss-blink-nova',
          x: boss.x,
          y: boss.y,
          vx: Math.cos(angle) * (ability.speed || 242),
          vy: Math.sin(angle) * (ability.speed || 242),
          radius: ability.radius || 7,
          damage,
          life: ability.life || 2.0,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      }
      if (distance(boss.x, boss.y, player.x, player.y) <= (ability.radius || 110) + player.radius) {
        applyDamageToPlayer(damage * 0.85, boss.x, boss.y, true);
      }
      pushRing(boss.x, boss.y, boss.radius + 14, color, 0.24, 210, 4);
      return;
    }

    if (ability.kind === 'meteorRain') {
      const count = ability.count || 5;
      for (let i = 0; i < count; i += 1) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.random() * (ability.radius || 80);
        const tx = clamp(player.x + Math.cos(ang) * rad, boss.radius, world.width - boss.radius);
        const ty = clamp(player.y + Math.sin(ang) * rad, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, tx, ty, 42 + Math.random() * 20, (ability.windup || 0.48) + Math.random() * 0.22, damage, color);
      }
      pushFloatingText(ability.name, boss.x, boss.y - boss.radius - 10, boss.accent, 0.42, 14);
      return;
    }

    if (ability.kind === 'spiralRing') {
      const count = ability.count || 11;
      for (let ring = 0; ring < 2; ring += 1) {
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + ring * 0.28;
          const speed = (ability.speed || 248) + ring * 34;
          spawnProjectile({
            owner: 'enemy',
            type: 'boss-spiral',
            x: boss.x + Math.cos(angle) * (12 + ring * 4),
            y: boss.y + Math.sin(angle) * (12 + ring * 4),
            vx: Math.cos(angle + ring * 0.2) * speed,
            vy: Math.sin(angle + ring * 0.2) * speed,
            radius: ability.radius || 6,
            damage,
            life: ability.life || 2.2,
            color: ability.color || boss.color,
            accent: boss.accent
          });
        }
      }
      pushRing(boss.x, boss.y, boss.radius + 13, color, 0.22, 185, 4);
      return;
    }

    if (ability.kind === 'beamSweep') {
      const sideX = -ny;
      const sideY = nx;
      [-1, 0, 1].forEach((lane) => {
        const ox = sideX * lane * 12;
        const oy = sideY * lane * 12;
        spawnProjectile({
          owner: 'enemy',
          type: 'boss-beam',
          x: boss.x + nx * 18 + ox,
          y: boss.y + ny * 18 + oy,
          vx: nx * (ability.speed || 420) + sideX * lane * 24,
          vy: ny * (ability.speed || 420) + sideY * lane * 24,
          radius: ability.radius || 8,
          damage,
          life: ability.life || 1.9,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      });
      pushRing(boss.x, boss.y, boss.radius + 9, color, 0.16, 130, 3);
      return;
    }

    if (ability.kind === 'minefield') {
      const count = ability.count || 6;
      for (let i = 0; i < count; i += 1) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 16 + Math.random() * (ability.radius || 84);
        const tx = clamp(player.x + Math.cos(ang) * rad, boss.radius, world.width - boss.radius);
        const ty = clamp(player.y + Math.sin(ang) * rad, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, tx, ty, 48, (ability.windup || 0.56) + Math.random() * 0.2, damage, color);
      }
      pushFloatingText(ability.name, boss.x, boss.y - boss.radius - 10, boss.accent, 0.42, 14);
    }
  }

  function updateCustomBoss(boss, nx, ny, dist, dt) {
    if (boss.pendingStrikes && boss.pendingStrikes.length) {
      boss.pendingStrikes = boss.pendingStrikes.filter((strike) => {
        strike.timer -= dt;
        if (strike.timer > 0) return true;
        pushRing(strike.x, strike.y, strike.radius * 0.5, strike.color || boss.color, 0.24, 210, 4);
        if (distance(strike.x, strike.y, player.x, player.y) <= strike.radius + player.radius) {
          applyDamageToPlayer(strike.damage, strike.x, strike.y, true);
        }
        return false;
      });
    }

    if (boss.customDashTime > 0) {
      boss.customDashTime = Math.max(0, boss.customDashTime - dt);
      boss.x += boss.customDashDirX * boss.customDashSpeed * dt;
      boss.y += boss.customDashDirY * boss.customDashSpeed * dt;
      if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 16 && boss.dashHitCooldown <= 0) {
        applyDamageToPlayer(boss.customDashDamage, boss.x, boss.y, true);
        boss.dashHitCooldown = 0.2;
      }
      if (Math.random() < 0.55) {
        pushParticle({
          x: boss.x + (Math.random() - 0.5) * 26,
          y: boss.y + (Math.random() - 0.5) * 26,
          vx: (Math.random() - 0.5) * 44,
          vy: (Math.random() - 0.5) * 44,
          life: 0.22,
          size: 3,
          color: boss.accent
        });
      }
      if (boss.customDashTime === 0 && boss.customDashNeedsStun) {
        boss.customDashNeedsStun = false;
        startBossStun(boss);
      }
      return;
    }

    if (boss.stunTime > 0 || boss.pendingAttack) {
      return;
    }

    const strafe = Math.sin(state.runTime * 1.4 + boss.animSeed) * 0.22;
    const sideX = -ny;
    const sideY = nx;
    const speed = boss.speed * (boss.phase < 0.55 ? 1.12 : 1.02);
    boss.x += (nx + sideX * strafe) * speed * dt;
    boss.y += (ny + sideY * strafe) * speed * dt;

    if (!boss.abilities || boss.abilities.length < 3) return;

    const timers = [boss.abilityA, boss.abilityB, boss.abilityC];
    const ready = [];
    for (let slot = 0; slot < 3; slot += 1) {
      const ability = boss.abilities[slot];
      if (!ability) continue;
      if (timers[slot] > 0) continue;
      if (typeof ability.minDist === 'number' && dist < ability.minDist) continue;
      if (typeof ability.maxDist === 'number' && dist > ability.maxDist) continue;
      ready.push(slot);
    }
    if (!ready.length) return;

    let pickIndex = Math.floor(Math.random() * ready.length);
    if (ready.length > 1 && ready[pickIndex] === boss.abilityLastCast) {
      pickIndex = (pickIndex + 1) % ready.length;
    }
    const slot = ready[pickIndex];
    const ability = boss.abilities[slot];
    if (!ability) return;

    const cooldownScale = 0.8 + boss.phase * 0.45;
    const queued = queueBossAttack(boss, {
      label: `${ability.name} (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
      color: ability.color || boss.accent,
      indicator: (life) => {
        pushTelegraph({
          x: boss.x,
          y: boss.y,
          radius: boss.radius + 26,
          life,
          color: ability.color || boss.accent,
          lineWidth: 3
        });
        if (ability.kind === 'dashStrike' || ability.kind === 'beamSweep' || ability.kind === 'coneVolley') {
          showBossDirectionIndicator(boss, nx, ny, life, ability.color || boss.accent, 280);
        } else if (ability.kind === 'targetSlam' || ability.kind === 'meteorRain' || ability.kind === 'minefield') {
          pushTelegraph({
            x: player.x,
            y: player.y,
            radius: 96,
            life,
            color: ability.color || boss.accent,
            lineWidth: 3
          });
        } else if (ability.kind === 'blinkNova') {
          pushTelegraph({
            x: player.x,
            y: player.y,
            radius: ability.blinkRange ? Math.min(180, ability.blinkRange * 0.25) : 120,
            life,
            color: ability.color || boss.accent,
            lineWidth: 3
          });
        }
      },
      execute: () => castCustomBossAbility(boss, ability, nx, ny),
      applyStun: ability.kind !== 'dashStrike'
    });
    if (!queued) return;
    setBossAbilityCooldownSlot(boss, slot, Math.max(0.9, (ability.cooldown || 3) * cooldownScale));
    boss.abilityLastCast = slot;
  }

  function updateIronTyrant(boss, nx, ny, dist, dt) {
    if (boss.chargeTimer > 0) {
      boss.chargeTimer = Math.max(0, boss.chargeTimer - dt);
      boss.x += boss.chargeDirX * (boss.speed * 3.2) * dt;
      boss.y += boss.chargeDirY * (boss.speed * 3.2) * dt;

      if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 16) {
        applyDamageToPlayer(boss.chargeDamage, boss.x, boss.y, true);
      }

      if (Math.random() < 0.55) {
        pushParticle({
          x: boss.x + (Math.random() - 0.5) * 28,
          y: boss.y + (Math.random() - 0.5) * 28,
          vx: (Math.random() - 0.5) * 42,
          vy: (Math.random() - 0.5) * 42,
          life: 0.26,
          size: 4,
          color: '#ffab81'
        });
      }
      if (boss.chargeTimer === 0 && boss.chargeNeedsStun) {
        boss.chargeNeedsStun = false;
        startBossStun(boss);
      }
      return;
    }

    if (boss.slamWindup > 0) {
      boss.slamWindup = Math.max(0, boss.slamWindup - dt);
      if (boss.slamWindup === 0) {
        const slamRadius = boss.slamRadius || (140 + (1 - boss.phase) * 44);
        pushRing(boss.x, boss.y, 34, '#ffb273', 0.36, 320, 6);
        kickShake(6.8, 0.16);

        if (distance(boss.x, boss.y, player.x, player.y) <= slamRadius + player.radius) {
          applyDamageToPlayer(boss.slamDamage, boss.x, boss.y, true);
        }
        if (boss.slamNeedsStun) {
          boss.slamNeedsStun = false;
          startBossStun(boss);
        }
      }
      return;
    }

    if (boss.stunTime > 0 || boss.pendingAttack) {
      return;
    }

    const ready = [];
    if (boss.abilityA <= 0 && dist < 230) ready.push('slam');
    if (boss.abilityB <= 0 && dist > 90) ready.push('charge');
    if (boss.abilityC <= 0) ready.push('shrapnel');
    if (ready.length > 0) {
      const pick = ready[Math.floor(Math.random() * ready.length)];

      if (pick === 'slam') {
        const queued = queueBossAttack(boss, {
          label: `Titan Slam (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
          color: '#ffd7a2',
          indicator: (life) => {
            const slamRadius = 152 + (1 - boss.phase) * 56;
            pushTelegraph({
              x: boss.x,
              y: boss.y,
              radius: slamRadius,
              life,
              color: '#ff9467',
              lineWidth: 3
            });
          },
          execute: () => {
            boss.slamWindup = 0.5;
            boss.slamRadius = 152 + (1 - boss.phase) * 56;
            boss.slamNeedsStun = true;
            pushRing(boss.x, boss.y, boss.radius + 5, '#ffd7a2', 0.28, 120, 3);
            pushTelegraph({
              x: boss.x,
              y: boss.y,
              radius: boss.slamRadius,
              life: boss.slamWindup,
              color: '#ff9467',
              lineWidth: 3
            });
          },
          applyStun: false
        });
        if (!queued) return;
        boss.abilityA = Math.max(1.9, 2.8 - (1 - boss.phase) * 1.1);
        return;
      }

      if (pick === 'charge') {
        const chargeTarget = {
          x: clamp(boss.x + nx * 320, boss.radius, world.width - boss.radius),
          y: clamp(boss.y + ny * 320, boss.radius, world.height - boss.radius)
        };
        const queued = queueBossAttack(boss, {
          label: `Siege Charge (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
          color: '#ffb8b8',
          indicator: (life) => {
            pushTelegraph({
              kind: 'line',
              x: boss.x,
              y: boss.y,
              x2: chargeTarget.x,
              y2: chargeTarget.y,
              life,
              color: '#ff8f8f',
              lineWidth: 4
            });
          },
          execute: () => {
            boss.chargeTimer = 0.8;
            boss.chargeDirX = nx;
            boss.chargeDirY = ny;
            boss.chargeNeedsStun = true;
            pushRing(boss.x, boss.y, boss.radius + 6, '#ff8f8f', 0.2, 100, 3);
          },
          applyStun: false
        });
        if (!queued) return;
        boss.abilityB = Math.max(2.1, 3.1 - (1 - boss.phase) * 0.95);
        return;
      }

      const queued = queueBossAttack(boss, {
        label: `Shrapnel Burst (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color: '#ffd9b9',
        indicator: (life) => {
          pushTelegraph({
            x: boss.x,
            y: boss.y,
            radius: boss.radius + 84,
            life,
            color: '#ffbd93',
            lineWidth: 3
          });
        },
        execute: () => {
          const burst = 10 + (boss.phase < 0.5 ? 4 : 0);
          const shardDamage = Math.max(14, boss.slamDamage * 0.62);
          for (let i = 0; i < burst; i += 1) {
            const angle = (Math.PI * 2 * i) / burst;
            const speed = 235 + (1 - boss.phase) * 75;
            spawnProjectile({
              owner: 'enemy',
              type: 'tyrant-shard',
              x: boss.x + Math.cos(angle) * 20,
              y: boss.y + Math.sin(angle) * 20,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              radius: 7,
              damage: shardDamage,
              life: 2.2,
              color: '#ff9f88',
              accent: '#ffe5cf'
            });
          }
          const pulseRadius = boss.radius + 84;
          if (distance(boss.x, boss.y, player.x, player.y) <= pulseRadius + player.radius) {
            applyDamageToPlayer(boss.contactDamage * 1.2, boss.x, boss.y, true);
          }
          pushRing(boss.x, boss.y, boss.radius + 12, '#ffbd93', 0.26, 190, 4);
          pushFloatingText('Shrapnel', boss.x, boss.y - boss.radius - 10, '#ffd9b9', 0.42, 15);
        },
        applyStun: true
      });
      if (!queued) return;
      boss.abilityC = Math.max(3.2, 4.7 - (1 - boss.phase) * 1.4);
      return;
    }

    const speed = boss.speed * (boss.phase < 0.5 ? 1.2 : 1.06);
    boss.x += nx * speed * dt;
    boss.y += ny * speed * dt;
  }

  function updateVoidWeaver(boss, nx, ny, dist, dt) {
    const desired = 240;
    if (boss.stunTime <= 0 && !boss.pendingAttack) {
      boss.orbitAngle += dt * (boss.phase < 0.45 ? 1.8 : 1.2);

      if (dist < desired - 26) {
        boss.x -= nx * boss.speed * dt;
        boss.y -= ny * boss.speed * dt;
      } else if (dist > desired + 26) {
        boss.x += nx * boss.speed * dt;
        boss.y += ny * boss.speed * dt;
      }

      boss.x += Math.cos(boss.orbitAngle) * 48 * dt;
      boss.y += Math.sin(boss.orbitAngle) * 48 * dt;
    }

    if (boss.stunTime > 0 || boss.pendingAttack) return;

    const ready = [];
    if (boss.abilityA <= 0) ready.push('volley');
    if (boss.abilityB <= 0) ready.push('blink');
    if (boss.abilityC <= 0) ready.push('summon');
    if (ready.length === 0) return;

    const pick = ready[Math.floor(Math.random() * ready.length)];
    if (pick === 'volley') {
      const queued = queueBossAttack(boss, {
        label: `Void Volley (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color: '#cfc8ff',
        indicator: (life) => {
          pushTelegraph({
            x: boss.x,
            y: boss.y,
            radius: boss.radius + 20,
            life,
            color: '#bcb6ff',
            lineWidth: 3
          });
          showBossDirectionIndicator(boss, nx, ny, life, '#bcb6ff', 280);
        },
        execute: () => {
          const volleyCount = 5 + Math.floor((1 - boss.phase) * 5);
          for (let i = 0; i < volleyCount; i += 1) {
            const spread = (i - (volleyCount - 1) / 2) * 0.11;
            const dirX = nx * Math.cos(spread) - ny * Math.sin(spread);
            const dirY = nx * Math.sin(spread) + ny * Math.cos(spread);
            spawnProjectile({
              owner: 'enemy',
              type: 'void-bolt',
              x: boss.x + dirX * 18,
              y: boss.y + dirY * 18,
              vx: dirX * 325,
              vy: dirY * 325,
              radius: 7,
              damage: boss.boltDamage,
              life: 2.4,
              color: '#9d92ff',
              accent: '#ffffff'
            });
          }
          pushRing(boss.x, boss.y, boss.radius + 10, '#bcb6ff', 0.16, 160, 3);
        },
        applyStun: true
      });
      if (!queued) return;
      boss.abilityA = Math.max(0.9, 1.5 - (1 - boss.phase) * 0.7);
      return;
    }

    if (pick === 'blink') {
      const blinkX = clamp(120 + Math.random() * (world.width - 240), boss.radius, world.width - boss.radius);
      const blinkY = clamp(90 + Math.random() * (world.height - 180), boss.radius, world.height - boss.radius);
      const queued = queueBossAttack(boss, {
        label: `Blink Nova (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color: '#e6e0ff',
        indicator: (life) => {
          pushTelegraph({
            x: blinkX,
            y: blinkY,
            radius: 84,
            life,
            color: '#e6e0ff',
            lineWidth: 3
          });
        },
        execute: () => {
          boss.x = blinkX;
          boss.y = blinkY;
          pushRing(boss.x, boss.y, 18, '#e6e0ff', 0.28, 180, 4);
          kickShake(4.8, 0.12);

          const burst = 10 + (boss.phase < 0.55 ? 2 : 0);
          for (let i = 0; i < burst; i += 1) {
            const angle = (Math.PI * 2 * i) / burst;
            spawnProjectile({
              owner: 'enemy',
              type: 'void-nova',
              x: boss.x,
              y: boss.y,
              vx: Math.cos(angle) * 238,
              vy: Math.sin(angle) * 238,
              radius: 6,
              damage: boss.novaDamage,
              life: 2.1,
              color: '#c8b6ff',
              accent: '#ffffff'
            });
          }
        },
        applyStun: true
      });
      if (!queued) return;
      boss.abilityB = Math.max(3.2, 5.2 - (1 - boss.phase) * 1.8);
      return;
    }

    const firstX = player.x;
    const firstY = player.y;
    const secondX = clamp(player.x + (Math.random() - 0.5) * 150, boss.radius, world.width - boss.radius);
    const secondY = clamp(player.y + (Math.random() - 0.5) * 150, boss.radius, world.height - boss.radius);
    const queued = queueBossAttack(boss, {
      label: `Gravity Well (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
      color: '#e9dcff',
      indicator: (life) => {
        pushTelegraph({
          x: firstX,
          y: firstY,
          radius: 118,
          life,
          color: '#d4c8ff',
          lineWidth: 3
        });
        pushTelegraph({
          x: secondX,
          y: secondY,
          radius: 96,
          life,
          color: '#e2dcff',
          lineWidth: 3
        });
      },
      execute: () => {
        queueBossStrike(boss, firstX, firstY, 118, 0.52, boss.novaDamage * 1.3, '#d4c8ff');
        queueBossStrike(boss, secondX, secondY, 96, 0.64, boss.novaDamage * 1.14, '#e2dcff');
        pushFloatingText('Gravity Well', boss.x, boss.y - boss.radius - 10, '#e9dcff', 0.5, 16);
      },
      applyStun: true
    });
    if (!queued) return;
    boss.abilityC = Math.max(3.2, 5.1 - (1 - boss.phase) * 1.8);
  }

  function updateThornHydra(boss, nx, ny, dist, dt) {
    if (boss.leapTimer > 0) {
      boss.leapTimer = Math.max(0, boss.leapTimer - dt);
      boss.x += boss.leapDirX * (boss.speed * 3.0) * dt;
      boss.y += boss.leapDirY * (boss.speed * 3.0) * dt;

      if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 14) {
        applyDamageToPlayer(boss.leapDamage, boss.x, boss.y, true);
      }

      if (boss.leapTimer === 0) {
        pushRing(boss.x, boss.y, boss.radius + 2, '#8dffbf', 0.2, 190, 4);
        if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 62) {
          applyDamageToPlayer(boss.leapDamage * 1.12, boss.x, boss.y, true);
        }
        if (boss.leapNeedsStun) {
          boss.leapNeedsStun = false;
          startBossStun(boss);
        }
      }
      return;
    }

    if (boss.stunTime > 0 || boss.pendingAttack) {
      return;
    }

    const speed = boss.speed * (boss.phase < 0.55 ? 1.12 : 1);
    boss.x += nx * speed * dt;
    boss.y += ny * speed * dt;

    const ready = [];
    if (boss.abilityA <= 0) ready.push('spit');
    if (boss.abilityB <= 0 && dist > 110) ready.push('leap');
    if (boss.abilityC <= 0) ready.push('brood');
    if (ready.length === 0) return;

    const pick = ready[Math.floor(Math.random() * ready.length)];
    if (pick === 'spit') {
      const queued = queueBossAttack(boss, {
        label: `Spit Spray (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color: '#b3ffd3',
        indicator: (life) => {
          pushTelegraph({
            x: boss.x,
            y: boss.y,
            radius: boss.radius + 18,
            life,
            color: '#95ffc5',
            lineWidth: 3
          });
          showBossDirectionIndicator(boss, nx, ny, life, '#95ffc5', 260);
        },
        execute: () => {
          const shots = 6 + (boss.phase < 0.45 ? 1 : 0);
          for (let i = 0; i < shots; i += 1) {
            const spread = (i - (shots - 1) / 2) * 0.15;
            const dirX = nx * Math.cos(spread) - ny * Math.sin(spread);
            const dirY = nx * Math.sin(spread) + ny * Math.cos(spread);
            spawnProjectile({
              owner: 'enemy',
              type: 'thorn-spit',
              x: boss.x + dirX * 20,
              y: boss.y + dirY * 20,
              vx: dirX * 285,
              vy: dirY * 285,
              radius: 6,
              damage: boss.spitDamage,
              life: 2.15,
              color: '#86f0ad',
              accent: '#ffffff'
            });
          }
          pushRing(boss.x, boss.y, boss.radius + 8, '#95ffc5', 0.14, 135, 3);
        },
        applyStun: true
      });
      if (!queued) return;
      boss.abilityA = Math.max(1.1, 2.0 - (1 - boss.phase) * 0.85);
      return;
    }

    if (pick === 'leap') {
      const leapTargetX = player.x;
      const leapTargetY = player.y;
      const queued = queueBossAttack(boss, {
        label: `Predator Leap (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
        color: '#d2ffe2',
        indicator: (life) => {
          pushTelegraph({
            x: leapTargetX,
            y: leapTargetY,
            radius: boss.radius + 30,
            life,
            color: '#84f0ad',
            lineWidth: 3
          });
          pushTelegraph({
            kind: 'line',
            x: boss.x,
            y: boss.y,
            x2: leapTargetX,
            y2: leapTargetY,
            life,
            color: '#84f0ad',
            lineWidth: 4
          });
        },
        execute: () => {
          boss.leapTimer = 0.6;
          boss.leapNeedsStun = true;
          boss.leapTargetX = leapTargetX;
          boss.leapTargetY = leapTargetY;
          const lx = boss.leapTargetX - boss.x;
          const ly = boss.leapTargetY - boss.y;
          const llen = Math.hypot(lx, ly) || 1;
          boss.leapDirX = lx / llen;
          boss.leapDirY = ly / llen;
          pushRing(boss.x, boss.y, boss.radius + 8, '#d2ffe2', 0.18, 90, 3);
          pushTelegraph({
            x: boss.leapTargetX,
            y: boss.leapTargetY,
            radius: boss.radius + 30,
            life: 0.6,
            color: '#84f0ad',
            lineWidth: 3
          });
          kickShake(5.8, 0.14);
        },
        applyStun: false
      });
      if (!queued) return;
      boss.abilityB = Math.max(2.6, 3.8 - (1 - boss.phase) * 1.2);
      return;
    }

    const queued = queueBossAttack(boss, {
      label: `Thorn Bloom (${BOSS_ATTACK_DELAY.toFixed(1)}s)`,
      color: '#c7ffdc',
      indicator: (life) => {
        pushTelegraph({
          x: boss.x,
          y: boss.y,
          radius: boss.radius + 92,
          life,
          color: '#9affc8',
          lineWidth: 3
        });
      },
      execute: () => {
        const burst = 11 + (boss.phase < 0.5 ? 3 : 0);
        for (let i = 0; i < burst; i += 1) {
          const angle = (Math.PI * 2 * i) / burst;
          spawnProjectile({
            owner: 'enemy',
            type: 'hydra-thorn-ring',
            x: boss.x + Math.cos(angle) * 18,
            y: boss.y + Math.sin(angle) * 18,
            vx: Math.cos(angle) * 265,
            vy: Math.sin(angle) * 265,
            radius: 6,
            damage: boss.spitDamage * 1.15,
            life: 2.05,
            color: '#9affc8',
            accent: '#ffffff'
          });
        }
        pushFloatingText('Thorn Bloom', boss.x, boss.y - boss.radius - 12, '#c7ffdc', 0.5, 16);
      },
      applyStun: true
    });
    if (!queued) return;
    boss.abilityC = Math.max(3.6, 5.1 - (1 - boss.phase) * 1.6);
  }

  function updateProjectiles(dt) {
    projectiles.forEach((projectile) => {
      if (projectile.dead) return;

      projectile.life -= dt;
      if (projectile.life <= 0) {
        projectile.dead = true;
        return;
      }

      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;

      if (projectile.x < -24 || projectile.y < -24 || projectile.x > world.width + 24 || projectile.y > world.height + 24) {
        projectile.dead = true;
        return;
      }

      if (Math.random() < 0.72) {
        pushParticle({
          x: projectile.x,
          y: projectile.y,
          vx: -projectile.vx * 0.02 + (Math.random() - 0.5) * 18,
          vy: -projectile.vy * 0.02 + (Math.random() - 0.5) * 18,
          life: 0.14,
          size: 2,
          color: projectile.accent
        });
      }

      if (projectile.owner === 'enemy') {
        const dist = distance(projectile.x, projectile.y, player.x, player.y);
        if (dist <= projectile.radius + player.radius) {
          applyDamageToPlayer(projectile.damage, projectile.x, projectile.y, true);
          projectile.dead = true;
          pushRing(projectile.x, projectile.y, projectile.radius + 2, projectile.color, 0.14, 80, 2);
        }
        return;
      }

      let hit = false;
      enemies.forEach((enemy) => {
        if (hit || enemy.dead) return;
        const dist = distance(projectile.x, projectile.y, enemy.x, enemy.y);
        if (dist <= projectile.radius + enemy.radius) {
          hurtEnemy(enemy, projectile.damage, projectile.vx * 0.02, projectile.vy * 0.02, 'projectile');
          if (projectile.pierce <= 0) {
            hit = true;
          } else {
            projectile.pierce -= 1;
          }
        }
      });

      if (!hit && activeBoss && !activeBoss.dead) {
        const distBoss = distance(projectile.x, projectile.y, activeBoss.x, activeBoss.y);
        if (distBoss <= projectile.radius + activeBoss.radius) {
          hurtBoss(activeBoss, projectile.damage, projectile.vx * 0.02, projectile.vy * 0.02, 'projectile');
          if (projectile.pierce <= 0) {
            hit = true;
          } else {
            projectile.pierce -= 1;
          }
        }
      }

      if (hit) {
        projectile.dead = true;
        pushRing(projectile.x, projectile.y, projectile.radius + 2, projectile.color, 0.14, 70, 2);
      }
    });

    projectiles = projectiles.filter((projectile) => !projectile.dead);
  }

  function updateOrbs(dt) {
    const pickupEffects = getPickupEffects();
    const magnetRadius = 190 + pickupEffects.magnetRadiusBonus;
    const kept = [];
    orbs.forEach((orb) => {
      orb.life -= dt;
      if (orb.life <= 0) return;

      orb.x += orb.vx * dt;
      orb.y += orb.vy * dt;
      orb.vx *= 0.986;
      orb.vy *= 0.986;

      const dx = player.x - orb.x;
      const dy = player.y - orb.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0 && dist < magnetRadius) {
        const pull = (magnetRadius - dist) / magnetRadius;
        const magnet = 240 * pull;
        orb.x += (dx / dist) * magnet * dt;
        orb.y += (dy / dist) * magnet * dt;
      }

      if (dist <= player.radius + orb.radius + 5) {
        if (orb.kind === 'heal') {
          if (player.healBlockTime > 0) {
            pushFloatingText('Blocked', player.x + (Math.random() - 0.5) * 20, player.y - 20, '#d7ffd5', 0.3, 12);
          } else {
            const hpBefore = player.hp;
            player.hp = Math.min(player.maxHp, player.hp + orb.amount * pickupEffects.orbHealMult);
            const healed = Math.round(player.hp - hpBefore);
            if (healed > 0) {
              pushFloatingText(`+${healed} HP`, player.x + (Math.random() - 0.5) * 20, player.y - 20, '#9dffbe', 0.34, 15);
            }
          }
        } else {
          const energyGain = Math.max(1, Math.round(orb.amount * pickupEffects.orbGainMult));
          player.energy += energyGain;
          player.hp = Math.min(player.maxHp, player.hp + orb.amount * 0.52 * pickupEffects.orbHealMult);
          pushFloatingText(`+${energyGain}`, player.x + (Math.random() - 0.5) * 20, player.y - 20, '#50ecff', 0.32, 15);
        }
        pushParticle({
          x: player.x,
          y: player.y,
          vx: (Math.random() - 0.5) * 60,
          vy: (Math.random() - 0.5) * 60,
          life: 0.24,
          size: 3,
          color: orb.kind === 'heal' ? '#9dffbe' : '#72f0ff'
        });
      } else {
        kept.push(orb);
      }
    });

    orbs = kept;
  }

  function applyDamageToPlayer(amount, sourceX, sourceY, spawnFx) {
    if (!player || state.phase !== 'playing') return 'ignored';
    if (player.invulnerable > 0) return 'ignored';

    const pickupEffects = getPickupEffects();
    let finalDamage = amount;
    let blocked = false;

    if (player.blocking) {
      blocked = true;
      finalDamage *= player.blockMultiplier;
      if (player.classId === 'knight') {
        finalDamage *= 0.82;
      }
      finalDamage = Math.max(1.6, finalDamage - Math.min(6.5, player.energy * 0.02));
      player.shieldTime = Math.max(0, player.shieldTime - 0.05);
      player.invulnerable = 0.08;
      pushFloatingText('BLOCK', player.x, player.y - 25, '#bee9ff', 0.22, 14);
      kickShake(2.4, 0.08);
    } else {
      player.invulnerable = 0.11;
      kickShake(4, 0.1);
    }

    finalDamage *= pickupEffects.incomingDamageMult;
    finalDamage *= 1 - pickupEffects.damageReduction;
    finalDamage = Math.max(1, finalDamage);
    player.hp -= finalDamage;
    player.hitFlash = 0.16;

    if (spawnFx) {
      const angle = Math.atan2(player.y - sourceY, player.x - sourceX);
      for (let i = 0; i < 6; i += 1) {
        const spread = (Math.random() - 0.5) * 0.9;
        pushParticle({
          x: player.x,
          y: player.y,
          vx: Math.cos(angle + spread) * (70 + Math.random() * 70),
          vy: Math.sin(angle + spread) * (70 + Math.random() * 70),
          life: 0.22,
          size: 3,
          color: blocked ? '#b9e9ff' : '#ff8a9b'
        });
      }
    }

    if (player.hp <= 0) {
      player.hp = 0;
      endGame();
    }

    return blocked ? 'blocked' : 'hit';
  }

  function hurtEnemy(enemy, amount, knockX, knockY, source) {
    if (enemy.dead) return;

    let finalDamage = amount;
    if (enemy.armorFacing && source !== 'boss') {
      const knockLen = Math.hypot(knockX, knockY);
      if (knockLen > 0) {
        const inX = knockX / knockLen;
        const inY = knockY / knockLen;
        const facingDot = inX * enemy.facingX + inY * enemy.facingY;
        if (facingDot < -0.25) {
          finalDamage *= 0.46;
          pushFloatingText('GUARD', enemy.x, enemy.y - enemy.radius - 18, '#fff3d1', 0.26, 12);
          pushRing(enemy.x, enemy.y, enemy.radius + 2, '#ffe6bd', 0.1, 46, 2);
        }
      }
    }

    finalDamage = Math.max(1, finalDamage);
    enemy.hp -= finalDamage;
    enemy.hitFlash = 0.12;
    enemy.x += knockX;
    enemy.y += knockY;

    pushFloatingText(`${Math.round(finalDamage)}`, enemy.x, enemy.y - enemy.radius - 6, '#ffd7de', 0.34, 13);

    for (let i = 0; i < 3; i += 1) {
      pushParticle({
        x: enemy.x,
        y: enemy.y,
        vx: knockX * 0.24 + (Math.random() - 0.5) * 35,
        vy: knockY * 0.24 + (Math.random() - 0.5) * 35,
        life: 0.2,
        size: 3,
        color: enemy.accent
      });
    }

    if (enemy.hp <= 0) {
      enemy.dead = true;
    }

    if (source !== 'boss') {
      kickShake(1.2, 0.05);
    }
  }

  function hurtBoss(boss, amount, knockX, knockY, source) {
    if (!boss || boss.dead) return;

    const scaledDamage = Math.max(1, amount * (boss.damageTakenMultiplier || 1));
    boss.hp -= scaledDamage;
    boss.hitFlash = 0.12;

    const pushScale = boss.typeId === 'iron_tyrant' ? 0.06 : 0.1;
    boss.x += knockX * pushScale;
    boss.y += knockY * pushScale;

    pushFloatingText(`${Math.round(scaledDamage)}`, boss.x + (Math.random() - 0.5) * 24, boss.y - boss.radius - 8, '#ffe8b8', 0.34, 14);

    for (let i = 0; i < 5; i += 1) {
      pushParticle({
        x: boss.x + (Math.random() - 0.5) * 16,
        y: boss.y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 54,
        vy: (Math.random() - 0.5) * 54,
        life: 0.28,
        size: 3,
        color: boss.accent
      });
    }

    if (source !== 'boss') {
      kickShake(2.2, 0.07);
    }
  }

  function killEnemy(enemy) {
    state.kills += 1;

    const orbCount = enemy.orbDropMin + Math.floor(Math.random() * (enemy.orbDropMax - enemy.orbDropMin + 1));
    for (let i = 0; i < orbCount; i += 1) {
      spawnOrb(
        enemy.x + (Math.random() - 0.5) * 10,
        enemy.y + (Math.random() - 0.5) * 10,
        1 + Math.floor(Math.random() * 3)
      );
    }

    for (let i = 0; i < 12; i += 1) {
      pushParticle({
        x: enemy.x,
        y: enemy.y,
        vx: (Math.random() - 0.5) * 120,
        vy: (Math.random() - 0.5) * 120,
        life: 0.34 + Math.random() * 0.16,
        size: 2 + Math.random() * 2,
        color: enemy.color
      });
    }

    if (enemy.typeId === 'brute' && Math.random() < 0.45) {
      spawnEnemyNear(enemy.x, enemy.y, 'raider');
    }

    if (enemy.typeId === 'leech' && Math.random() < 0.35) {
      spawnEnemyNear(enemy.x, enemy.y, 'stalker');
    }

    if (enemy.splitOnDeath) {
      const splits = 2;
      for (let i = 0; i < splits; i += 1) {
        spawnEnemyNear(enemy.x, enemy.y, 'raider');
      }
      pushFloatingText('Split', enemy.x, enemy.y - 16, '#ffd3ff', 0.36, 13);
    }

    if (enemy.elite) {
      spawnOrb(enemy.x, enemy.y, 4 + Math.floor(Math.random() * 3));
      pushFloatingText('ELITE DOWN', enemy.x, enemy.y - enemy.radius - 16, '#ffe8ad', 0.48, 14);
      kickShake(2.8, 0.09);
    }

    kickShake(1.8, 0.07);
  }

  function killBoss(boss) {
    boss.dead = true;
    state.bossesDefeated += 1;
    grantBossPowerup(boss);

    for (let i = 0; i < 26; i += 1) {
      spawnOrb(
        boss.x + (Math.random() - 0.5) * 82,
        boss.y + (Math.random() - 0.5) * 82,
        2 + Math.floor(Math.random() * 4)
      );
    }

    for (let i = 0; i < 110; i += 1) {
      pushParticle({
        x: boss.x,
        y: boss.y,
        vx: (Math.random() - 0.5) * 220,
        vy: (Math.random() - 0.5) * 220,
        life: 0.38 + Math.random() * 0.44,
        size: 2 + Math.random() * 4,
        color: Math.random() < 0.5 ? boss.color : boss.accent
      });
    }

    pushFloatingText(`${boss.name} defeated!`, world.centerX, 64, '#b9ffd0', 1.1, 30);
    pushRing(boss.x, boss.y, 42, '#afffd0', 0.7, 460, 7);
    kickShake(10.5, 0.26);

    state.nextBossTime += 76 + state.bossRound * 4;
    activeBoss = null;
  }

  function updateParticles(dt) {
    particles = particles.filter((particle) => {
      particle.life -= dt;
      if (particle.life <= 0) return false;

      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vx *= 0.98;
      particle.vy *= 0.98;
      return true;
    });
  }

  function updateEffects(dt) {
    telegraphs = telegraphs.filter((telegraph) => {
      telegraph.life -= dt;
      if (telegraph.life <= 0) return false;
      return true;
    });

    effects = effects.filter((effect) => {
      effect.life -= dt;
      if (effect.life <= 0) return false;
      effect.radius += effect.expandSpeed * dt;
      return true;
    });

    floatingTexts = floatingTexts.filter((text) => {
      text.life -= dt;
      if (text.life <= 0) return false;
      text.y -= text.floatSpeed * dt;
      return true;
    });

    if (camera.shakeTime > 0) {
      camera.shakeTime = Math.max(0, camera.shakeTime - dt);
      if (camera.shakeTime === 0) {
        camera.shakePower = 0;
        camera.shakeMaxTime = 0;
      }
    }
  }

  function maybeSpawnBossHealOrb(dt) {
    if (!activeBoss || activeBoss.dead) return;
    bossHealOrbTimer -= dt;
    if (bossHealOrbTimer > 0) return;

    bossHealOrbTimer = BOSS_HEAL_ORB_INTERVAL_MIN + Math.random() * (BOSS_HEAL_ORB_INTERVAL_MAX - BOSS_HEAL_ORB_INTERVAL_MIN);
    const healOrbCount = orbs.reduce((count, orb) => count + (orb.kind === 'heal' ? 1 : 0), 0);
    if (healOrbCount >= BOSS_HEAL_ORB_MAX_ACTIVE) return;
    if (player.hp >= player.maxHp * 0.94 && Math.random() < 0.62) return;
    if (Math.random() < 0.16) return;

    let spawned = false;
    for (let i = 0; i < 8; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const rad = 90 + Math.random() * 180;
      const x = clamp(player.x + Math.cos(angle) * rad, 28, world.width - 28);
      const y = clamp(player.y + Math.sin(angle) * rad, 28, world.height - 28);
      if (distance(x, y, player.x, player.y) < 64) continue;
      if (distance(x, y, activeBoss.x, activeBoss.y) < activeBoss.radius + 78) continue;
      const healAmount = Math.max(12, Math.round(player.maxHp * (0.08 + Math.random() * 0.07)));
      spawnHealOrb(x, y, healAmount);
      pushRing(x, y, 18, '#9dffbe', 0.3, 120, 3);
      pushFloatingText('Healing orb', x, y - 14, '#c8ffd8', 0.42, 13);
      spawned = true;
      break;
    }

    if (!spawned) {
      bossHealOrbTimer *= 0.5;
    }
  }

  function update(dt) {
    if (state.phase !== 'playing' || !player) return;

    state.runTime += dt;

    const activeEnemyCap = 95 + Math.floor(state.runTime / 24) + state.bossRound * 3;
    if (activeBoss && !activeBoss.dead) {
      enemies = [];
      queuedEnemySpawns = [];
    }
    if (enemies.length > activeEnemyCap) {
      enemies.length = activeEnemyCap;
    }

    if (!activeBoss && state.runTime >= state.nextBossTime) {
      spawnBoss();
    }

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      if (!activeBoss && enemies.length < activeEnemyCap) {
        spawnEnemy();
      }
      const tempo = activeBoss ? 1.35 : 0.95;
      const ramp = Math.max(0.32, tempo - Math.min(0.62, state.runTime * 0.0027));
      spawnTimer = ramp;
    }

    updatePlayer(dt);
    updateEnemies(dt);
    updateBoss(dt);
    if (!activeBoss) {
      flushQueuedEnemySpawns();
    } else {
      queuedEnemySpawns = [];
    }
    if (enemies.length > activeEnemyCap) {
      enemies.length = activeEnemyCap;
    }
    updateProjectiles(dt);
    maybeSpawnBossHealOrb(dt);
    maybeSpawnPickup(dt);
    updatePickups(dt);
    updateOrbs(dt);
    updateParticles(dt);
    updateEffects(dt);
    updateHud();
  }

  function drawBossBackground(boss, t) {
    const primary = boss.color || '#6c7691';
    const accent = boss.accent || '#d7e2ff';
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId] || { spikes: 8, orbit: 4, polygon: 6, motion: 2.3, offset: 0.2 };
    const variant = sig.polygon % 4;
    const gradient = ctx.createRadialGradient(world.centerX, world.centerY, 80, world.centerX, world.centerY, world.height * 0.95);
    gradient.addColorStop(0, withAlpha(lightenColor(primary, 0.12), 0.55));
    gradient.addColorStop(0.45, withAlpha(primary, 0.28));
    gradient.addColorStop(1, '#06090f');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, world.width, world.height);

    const swirlCount = 6 + (sig.orbit % 7);
    for (let i = 0; i < swirlCount; i += 1) {
      const lane = i / Math.max(1, swirlCount - 1);
      const x = ((t * (18 + i * 3 + sig.motion) + i * (101 + sig.spikes * 3)) % (world.width + 260)) - 130;
      const y = world.height * (0.14 + lane * 0.72) + Math.sin(t * (1.2 + lane + sig.offset) + i) * (10 + sig.orbit * 1.1);
      const r = 68 + i * (8 + (sig.polygon % 5));
      const glow = ctx.createRadialGradient(x, y, 6, x, y, r);
      glow.addColorStop(0, withAlpha(accent, 0.19));
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.globalAlpha = 0.17;
    ctx.strokeStyle = withAlpha(accent, 0.48);
    if (variant === 0) {
      ctx.lineWidth = 1.3;
      const spokes = 16 + (sig.spikes % 8);
      const centerX = world.centerX + Math.sin(t * 0.3 + sig.offset) * 40;
      const centerY = world.centerY + Math.cos(t * 0.25 + sig.offset) * 34;
      for (let i = 0; i < spokes; i += 1) {
        const angle = (Math.PI * 2 * i) / spokes + t * 0.12;
        const x2 = centerX + Math.cos(angle) * world.width * 0.72;
        const y2 = centerY + Math.sin(angle) * world.height * 0.72;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    } else if (variant === 1) {
      ctx.lineWidth = 1.2;
      const bands = 6 + (sig.orbit % 6);
      for (let i = 0; i < bands; i += 1) {
        const y = ((i + 1) / (bands + 1)) * world.height;
        const amp = 14 + i * 3;
        ctx.beginPath();
        for (let x = -20; x <= world.width + 20; x += 28) {
          const py = y + Math.sin((x * 0.02) + t * (0.9 + i * 0.1) + sig.offset * 8) * amp;
          if (x === -20) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    } else if (variant === 2) {
      ctx.lineWidth = 1.4;
      const rings = 7 + (sig.polygon % 5);
      for (let i = 0; i < rings; i += 1) {
        const rx = world.centerX + Math.sin(t * 0.4 + i + sig.offset) * 60;
        const ry = world.centerY + Math.cos(t * 0.35 + i + sig.offset) * 60;
        const rr = 70 + i * 42 + Math.sin(t * sig.motion + i) * 8;
        ctx.beginPath();
        ctx.arc(rx, ry, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      ctx.lineWidth = 1.1;
      const step = 34 + (sig.spikes % 12);
      for (let x = -step; x <= world.width + step; x += step) {
        for (let y = -step; y <= world.height + step; y += step) {
          const wobble = Math.sin(t * 0.8 + x * 0.01 + y * 0.01 + sig.offset * 10) * 5;
          ctx.beginPath();
          ctx.moveTo(x, y + wobble);
          ctx.lineTo(x + step * 0.5, y - step * 0.5 + wobble);
          ctx.lineTo(x + step, y + wobble);
          ctx.lineTo(x + step * 0.5, y + step * 0.5 + wobble);
          ctx.closePath();
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = withAlpha(accent, 0.4);
    ctx.lineWidth = 1.2;
    for (let y = 0; y <= world.height + 50; y += 42) {
      const wobble = Math.sin(t * 1.4 + y * 0.03) * 12;
      ctx.beginPath();
      ctx.moveTo(-40, y + wobble);
      ctx.lineTo(world.width + 40, y - wobble);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBackground() {
    const t = state.runTime;
    if (activeBoss && !activeBoss.dead) {
      drawBossBackground(activeBoss, t);
      return;
    }

    const gradient = ctx.createLinearGradient(0, 0, world.width, world.height);
    gradient.addColorStop(0, '#111827');
    gradient.addColorStop(0.58, '#111a2b');
    gradient.addColorStop(1, '#0b1017');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, world.width, world.height);

    for (let i = 0; i < 6; i += 1) {
      const px = ((t * (18 + i * 4) + i * 210) % (world.width + 320)) - 160;
      const py = world.height * (0.14 + (i * 0.13) % 0.7);
      const r = 120 + i * 12;
      const fog = ctx.createRadialGradient(px, py, 20, px, py, r);
      fog.addColorStop(0, i % 2 === 0 ? 'rgba(68, 130, 255, 0.09)' : 'rgba(49, 230, 188, 0.08)');
      fog.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fog;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.strokeStyle = '#4a5d82';
    ctx.lineWidth = 1;
    const size = 48;
    for (let x = 0; x <= world.width; x += size) {
      const wobble = Math.sin(t * 0.7 + x * 0.01) * 2;
      ctx.beginPath();
      ctx.moveTo(x, 0 + wobble);
      ctx.lineTo(x, world.height + wobble);
      ctx.stroke();
    }
    for (let y = 0; y <= world.height; y += size) {
      const wobble = Math.cos(t * 0.8 + y * 0.01) * 2;
      ctx.beginPath();
      ctx.moveTo(0 + wobble, y);
      ctx.lineTo(world.width + wobble, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawKnightSword(attackProgress, facingAngle, attacking) {
    const swordSprite = spriteLibrary.weapons.knightSword;
    let swordAngle = facingAngle + 0.5 * player.attackAnimAlt;
    let handOffset = player.radius * 0.12;
    if (attacking) {
      const swingStart = -1.0 * player.attackAnimAlt;
      const swingEnd = 0.92 * player.attackAnimAlt;
      swordAngle = facingAngle + swingStart + (swingEnd - swingStart) * attackProgress;
      handOffset += Math.sin(attackProgress * Math.PI) * 2.6;
      ctx.strokeStyle = 'rgba(255, 220, 164, 0.84)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 20, swordAngle - 0.55, swordAngle + 0.35);
      ctx.stroke();
    }

    drawSpriteRotated(swordSprite, swordAngle, handOffset, -2 * player.attackAnimAlt, {
      scale: 1,
      anchorX: 0.1,
      anchorY: 0.5
    });
  }

  function drawRogueDagger(angle, side, slashPush = 0, offHand = false) {
    const daggerSprite = offHand
      ? (spriteLibrary.weapons.rogueDaggerOff || spriteLibrary.weapons.rogueDagger)
      : spriteLibrary.weapons.rogueDagger;
    drawSpriteRotated(daggerSprite, angle, player.radius * 0.16 + slashPush, side * 4, {
      scale: 1,
      anchorX: 0.12,
      anchorY: 0.5,
      flipY: side < 0
    });
  }

  function drawRogueDaggers(attackProgress, facingAngle, attacking) {
    let leftAngle = facingAngle - 0.9;
    let rightAngle = facingAngle + 0.9;
    let leftPush = 0;
    let rightPush = 0;

    if (attacking) {
      if (attackProgress < 0.5) {
        const p = attackProgress / 0.5;
        rightAngle = facingAngle + 1.02 - p * 1.78;
        rightPush = Math.sin(p * Math.PI) * 4.5;
        ctx.strokeStyle = 'rgba(156, 255, 225, 0.78)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, player.radius + 16, rightAngle - 0.45, rightAngle + 0.3);
        ctx.stroke();
      } else {
        const p = (attackProgress - 0.5) / 0.5;
        leftAngle = facingAngle - 1.02 + p * 1.78;
        leftPush = Math.sin(p * Math.PI) * 4.5;
        ctx.strokeStyle = 'rgba(156, 255, 225, 0.78)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, player.radius + 16, leftAngle - 0.3, leftAngle + 0.45);
        ctx.stroke();
      }
    }

    drawRogueDagger(leftAngle, -1, leftPush, true);
    drawRogueDagger(rightAngle, 1, rightPush, false);
  }

  function drawWizardStaff(attackProgress, facingAngle, attacking) {
    const staffFrames = spriteLibrary.weapons.wizardStaff || [];
    const staffSprite = staffFrames[attacking && attackProgress < 0.5 ? 1 : 0] || staffFrames[0];
    const castKick = attacking ? Math.sin(attackProgress * Math.PI) * 0.14 : 0;
    const staffAngle = facingAngle + 0.22 + castKick;

    drawSpriteRotated(staffSprite, staffAngle, player.radius * 0.08, 1, {
      scale: 1,
      anchorX: 0.1,
      anchorY: 0.5
    });

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = attacking ? 4 : 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(player.facing.x * (player.radius + (attacking ? 17 : 12)), player.facing.y * (player.radius + (attacking ? 17 : 12)));
    ctx.stroke();

    if (attacking) {
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = '#d9e4ff';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(player.facing.x * (player.radius + 8), player.facing.y * (player.radius + 8));
      ctx.lineTo(player.facing.x * (player.radius + 26), player.facing.y * (player.radius + 26));
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawPlayer() {
    if (!player) return;

    const bob = Math.sin(state.runTime * 7 + player.animSeed) * 1.8;
    const attacking = player.attackAnimTime > 0;
    const attackProgress = attacking ? 1 - (player.attackAnimTime / player.attackAnimDuration) : 1;
    const facingAngle = Math.atan2(player.facing.y, player.facing.x);

    ctx.save();
    ctx.translate(player.x, player.y + bob);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, player.radius + 8, player.radius + 7, player.radius * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    if (player.energy > 35) {
      ctx.globalAlpha = 0.22 + Math.sin(state.runTime * 6) * 0.05;
      ctx.fillStyle = player.glow;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 8 + Math.min(16, player.energy * 0.08), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (player.specialActiveTime > 0) {
      const auraColor = player.classId === 'wizard' ? '#bccdff' : (player.classId === 'rogue' ? '#9dfedd' : '#ffe6b2');
      ctx.globalAlpha = 0.2 + Math.sin(state.runTime * 9) * 0.06;
      ctx.strokeStyle = auraColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 14 + Math.sin(state.runTime * 8 + player.animSeed) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (player.blocking) {
      ctx.strokeStyle = '#9ed9ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 12, 0, Math.PI * 2);
      ctx.stroke();
    }

    const playerFrames = spriteLibrary.players[player.classId] || [];
    const playerFrame = playerFrames[attacking ? 2 : (Math.floor(state.runTime * 8) % 2)] || playerFrames[0];
    drawSpriteCentered(playerFrame, 0, 0, {
      flipX: player.facing.x < -0.03,
      yOffset: 3
    });

    if (player.classId === 'knight') {
      drawKnightSword(attackProgress, facingAngle, attacking);
    } else if (player.classId === 'rogue') {
      drawRogueDaggers(attackProgress, facingAngle, attacking);
    } else {
      drawWizardStaff(attackProgress, facingAngle, attacking);
    }

    if (player.hitFlash > 0) {
      ctx.globalAlpha = Math.min(0.8, player.hitFlash / 0.16);
      ctx.fillStyle = '#ffffff';
      if (playerFrame) {
        const w = playerFrame.width;
        const h = playerFrame.height;
        ctx.fillRect(-w / 2, -h * 0.62 + 3, w, h);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, player.radius + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawEnemy(enemy) {
    const pulse = Math.sin(state.runTime * 5 + enemy.animSeed) * 1.2;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(enemy.x, enemy.y + pulse + enemy.radius + 6, enemy.radius + 5, enemy.radius * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();

    const enemyFrames = spriteLibrary.enemies[enemy.typeId] || [];
    const frameIndex = enemyFrames.length > 1 ? (Math.floor(state.runTime * 7 + enemy.animSeed) % enemyFrames.length) : 0;
    const enemySprite = enemyFrames[frameIndex] || enemyFrames[0];
    const spriteScale = enemy.elite ? 1.04 : 1;
    drawSpriteCentered(enemySprite, enemy.x, enemy.y + pulse, {
      scale: spriteScale,
      flipX: enemy.facingX < -0.08
    });

    if (enemy.hitFlash > 0 && enemySprite) {
      const w = enemySprite.width * spriteScale;
      const h = enemySprite.height * spriteScale;
      ctx.save();
      ctx.globalAlpha = Math.min(0.75, enemy.hitFlash / 0.12);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(enemy.x - w / 2, enemy.y + pulse - h * 0.62, w, h);
      ctx.restore();
    }

    if (enemy.elite) {
      ctx.strokeStyle = '#ffec9f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y + pulse, enemy.radius + 5 + Math.sin(state.runTime * 8 + enemy.animSeed) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (enemy.hp < enemy.maxHp) {
      drawHealthBar(enemy.x, enemy.y - enemy.radius - 12, enemy.radius * 1.8, 5, enemy.hp / enemy.maxHp, '#ff7d93');
    }
  }

  function drawEnemies() {
    enemies.forEach(drawEnemy);
  }

  function drawBossSignatureModel(boss, pulse, t) {
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId];
    if (!sig) return;

    const cx = boss.x;
    const cy = boss.y + pulse;
    const baseR = boss.radius + 10 + Math.sin(t * sig.motion + boss.animSeed + sig.offset) * 2;
    const accent = withAlpha(boss.accent, 0.7);
    const primary = withAlpha(boss.color, 0.55);

    ctx.save();
    ctx.strokeStyle = accent;
    ctx.fillStyle = primary;
    ctx.lineWidth = 1.6;

    if (sig.polygon >= 3) {
      ctx.beginPath();
      for (let i = 0; i < sig.polygon; i += 1) {
        const angle = (Math.PI * 2 * i) / sig.polygon + t * 0.4 + sig.offset;
        const r = baseR + (i % 2 === 0 ? 4 : -2);
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    for (let i = 0; i < sig.spikes; i += 1) {
      const angle = (Math.PI * 2 * i) / sig.spikes + t * 0.28 + sig.offset * 2.4;
      const innerR = baseR - 4;
      const outerR = baseR + 10 + (i % 3) * 2;
      const x1 = cx + Math.cos(angle) * innerR;
      const y1 = cy + Math.sin(angle) * innerR;
      const x2 = cx + Math.cos(angle) * outerR;
      const y2 = cy + Math.sin(angle) * outerR;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    for (let i = 0; i < sig.orbit; i += 1) {
      const angle = (Math.PI * 2 * i) / sig.orbit + t * (0.8 + (sig.motion % 1));
      const orbitR = baseR + 18 + (i % 2) * 4;
      const px = cx + Math.cos(angle) * orbitR;
      const py = cy + Math.sin(angle) * orbitR;
      ctx.beginPath();
      ctx.arc(px, py, 2.6 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawBossUniqueEffects(boss, pulse, t) {
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId] || { spikes: 8, orbit: 4, polygon: 6, motion: 2.2, offset: 0.2 };
    const hash = getStringHash(boss.typeId);
    const variant = hash % 5;
    const accent = BOSS_SIGNATURE_ABILITIES[boss.typeId]?.color || boss.accent;
    const phaseBoost = 1 + (1 - boss.phase) * 0.8;

    ctx.save();
    ctx.globalAlpha = 0.22 + (boss.enraged ? 0.08 : 0);
    ctx.strokeStyle = withAlpha(accent, 0.82);
    ctx.fillStyle = withAlpha(accent, 0.42);

    if (variant === 0) {
      const arms = 6 + (sig.spikes % 6);
      for (let i = 0; i < arms; i += 1) {
        const angle = (Math.PI * 2 * i) / arms + t * (0.45 + sig.motion * 0.08);
        const r1 = boss.radius + 10;
        const r2 = boss.radius + 28 + Math.sin(t * 2 + i) * 4 * phaseBoost;
        const x1 = boss.x + Math.cos(angle) * r1;
        const y1 = boss.y + pulse + Math.sin(angle) * r1;
        const x2 = boss.x + Math.cos(angle) * r2;
        const y2 = boss.y + pulse + Math.sin(angle) * r2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    } else if (variant === 1) {
      const rings = 2 + (sig.orbit % 3);
      for (let i = 0; i < rings; i += 1) {
        const r = boss.radius + 10 + i * 8 + Math.sin(t * 3.2 + i + sig.offset) * 2;
        ctx.lineWidth = 1.6 + (i % 2) * 0.6;
        ctx.beginPath();
        ctx.arc(boss.x, boss.y + pulse, r, t * 0.7 + i, t * 0.7 + i + Math.PI * 1.2);
        ctx.stroke();
      }
    } else if (variant === 2) {
      const shards = 7 + (sig.polygon % 6);
      for (let i = 0; i < shards; i += 1) {
        const angle = (Math.PI * 2 * i) / shards + t * 0.6;
        const r = boss.radius + 22 + Math.sin(t * 2.8 + i) * 5;
        const x = boss.x + Math.cos(angle) * r;
        const y = boss.y + pulse + Math.sin(angle) * r;
        drawDiamond(x, y, 2 + (i % 2), 3 + ((i + 1) % 2));
        ctx.fill();
      }
    } else if (variant === 3) {
      const trails = 5 + (sig.orbit % 5);
      for (let i = 0; i < trails; i += 1) {
        const tx = boss.x + Math.sin(t * (1.1 + i * 0.08) + i + sig.offset) * (boss.radius + 18);
        const ty = boss.y + pulse + Math.cos(t * (1.25 + i * 0.05) + i) * (boss.radius * 0.46);
        ctx.beginPath();
        ctx.arc(tx, ty, 3 + (i % 2), 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const spokes = 4 + (sig.spikes % 7);
      ctx.lineWidth = 1.8;
      for (let i = 0; i < spokes; i += 1) {
        const angle = (Math.PI * 2 * i) / spokes + sig.offset;
        const x2 = boss.x + Math.cos(angle) * (boss.radius + 30 + Math.sin(t * 2 + i) * 4);
        const y2 = boss.y + pulse + Math.sin(angle) * (boss.radius + 30 + Math.cos(t * 2 + i) * 4);
        ctx.beginPath();
        ctx.moveTo(boss.x, boss.y + pulse);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawBoss() {
    if (!activeBoss || activeBoss.dead) return;
    const boss = activeBoss;

    const pulse = Math.sin(state.runTime * 3 + boss.animSeed) * 2;
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath();
    ctx.ellipse(boss.x, boss.y + pulse + boss.radius + 10, boss.radius + 14, boss.radius * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    if (boss.enraged) {
      ctx.strokeStyle = '#ff9e9e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 10 + Math.sin(state.runTime * 8) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (boss.pendingAttack) {
      ctx.strokeStyle = boss.accent || '#ffd0b0';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 14 + Math.sin(state.runTime * 10) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (boss.stunTime > 0) {
      ctx.strokeStyle = '#9fd4ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 16 + Math.sin(state.runTime * 14) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    drawBossSignatureModel(boss, pulse, state.runTime);
    drawBossUniqueEffects(boss, pulse, state.runTime);

    const bossFrames = spriteLibrary.bosses[boss.typeId] || [];
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId] || { motion: 2.2, orbit: 4, spikes: 8 };
    const hash = getStringHash(boss.typeId);
    const baseRate = 3 + sig.motion * 0.8 + (hash % 5) * 0.25;
    const frameRate = boss.stunTime > 0
      ? 1.8 + (sig.orbit % 3) * 0.35
      : (boss.pendingAttack ? baseRate + 3.2 : (boss.enraged ? baseRate + 2.1 : baseRate));
    const frameIndex = bossFrames.length > 1 ? (Math.floor(state.runTime * frameRate + boss.animSeed) % bossFrames.length) : 0;
    const bossSprite = bossFrames[frameIndex] || bossFrames[0];
    const baseScale = clamp(boss.radius / 46, 0.95, 1.35);
    drawSpriteCentered(bossSprite, boss.x, boss.y + pulse, {
      scale: baseScale,
      flipX: player && player.x < boss.x
    });

    if (boss.typeId === 'void_weaver') {
      ctx.strokeStyle = boss.accent;
      ctx.lineWidth = 3;
      const ringR = boss.radius + 12 + Math.sin(state.runTime * 2.8) * 4;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (boss.hitFlash > 0 && bossSprite) {
      const w = bossSprite.width * baseScale;
      const h = bossSprite.height * baseScale;
      ctx.save();
      ctx.globalAlpha = Math.min(0.7, boss.hitFlash / 0.12);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(boss.x - w / 2, boss.y + pulse - h * 0.62, w, h);
      ctx.restore();
    }

    drawHealthBar(world.width * 0.21, 20, world.width * 0.58, 16, boss.hp / boss.maxHp, '#ff5f7a', '#1f2432');

    ctx.fillStyle = '#f4f6ff';
    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${boss.name}  |  Round ${state.bossRound}`, world.width / 2, 16);

    ctx.font = '600 11px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#d7deef';
    const phaseLabel = boss.enraged ? 'ENRAGED' : (boss.phase < 0.66 ? 'PHASE 2' : 'PHASE 1');
    let actionLabel = phaseLabel;
    if (boss.pendingAttack) {
      actionLabel = `WINDUP ${boss.pendingAttack.timer.toFixed(1)}s`;
    } else if (boss.stunTime > 0) {
      actionLabel = `STUN ${boss.stunTime.toFixed(1)}s`;
    }
    ctx.fillText(`${Math.max(0, Math.ceil(boss.hp)).toLocaleString()} HP  |  ${actionLabel}`, world.width / 2, 46);
  }

  function drawProjectiles() {
    projectiles.forEach((projectile) => {
      const alpha = clamp(projectile.life / projectile.maxLife, 0.2, 1);
      ctx.save();
      ctx.globalAlpha = alpha;

      const glow = ctx.createRadialGradient(projectile.x, projectile.y, 1, projectile.x, projectile.y, projectile.radius * 2.8);
      glow.addColorStop(0, projectile.accent);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, projectile.radius * 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = projectile.color;
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  function drawOrbs() {
    const t = state.runTime;
    orbs.forEach((orb) => {
      const pulse = 1.4 + Math.sin(t * 7 + orb.x * 0.05) * 0.6;
      const alpha = clamp(orb.life / orb.maxLife, 0.2, 1);
      const isHeal = orb.kind === 'heal';
      const auraColor = isHeal ? 'rgba(113, 255, 163, 0.18)' : 'rgba(74, 235, 255, 0.16)';
      const coreColor = isHeal ? '#6dff9e' : '#4de9ff';
      const shineColor = isHeal ? '#e8ffef' : '#e9fbff';

      ctx.save();
      ctx.globalAlpha = alpha;

      ctx.fillStyle = auraColor;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius + 6 + pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = coreColor;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = shineColor;
      ctx.beginPath();
      ctx.arc(orb.x - 2, orb.y - 2, Math.max(2, orb.radius * 0.3), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  function drawPickups() {
    const t = state.runTime;
    pickups.forEach((pickup) => {
      const alpha = clamp(pickup.life / pickup.maxLife, 0.18, 1);
      const bob = Math.sin(t * 5 + pickup.bobSeed) * 2.4;
      const glowR = pickup.radius + 9 + Math.sin(t * 6 + pickup.bobSeed) * 1.6;
      const variant = getStringHash(pickup.id) % 4;

      ctx.save();
      ctx.globalAlpha = alpha;

      ctx.fillStyle = withAlpha(pickup.color, 0.23);
      ctx.beginPath();
      ctx.arc(pickup.x, pickup.y + bob, glowR + 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = withAlpha(pickup.accent, 0.95);
      ctx.lineWidth = 2.2;
      ctx.fillStyle = pickup.color;

      if (variant === 0) {
        drawDiamond(pickup.x, pickup.y + bob, pickup.radius * 0.9, pickup.radius * 0.9);
        ctx.fill();
        ctx.stroke();
      } else if (variant === 1) {
        ctx.beginPath();
        ctx.arc(pickup.x, pickup.y + bob, pickup.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (variant === 2) {
        drawRoundedRect(pickup.x - pickup.radius, pickup.y + bob - pickup.radius, pickup.radius * 2, pickup.radius * 2, 4);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        for (let i = 0; i < 6; i += 1) {
          const angle = (Math.PI * 2 * i) / 6 + t * 0.8;
          const r = i % 2 === 0 ? pickup.radius : pickup.radius * 0.56;
          const px = pickup.x + Math.cos(angle) * r;
          const py = pickup.y + bob + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = pickup.accent;
      ctx.beginPath();
      ctx.arc(pickup.x - 2, pickup.y + bob - 2, Math.max(2, pickup.radius * 0.28), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  function drawParticles() {
    particles.forEach((particle) => {
      const alpha = clamp(particle.life / 0.4, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawEffects() {
    telegraphs.forEach((telegraph) => {
      const alpha = clamp(telegraph.life / telegraph.maxLife, 0, 1);
      ctx.save();
      if (telegraph.kind === 'line') {
        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = telegraph.color;
        ctx.lineWidth = telegraph.lineWidth;
        ctx.beginPath();
        ctx.moveTo(telegraph.x, telegraph.y);
        ctx.lineTo(telegraph.x2, telegraph.y2);
        ctx.stroke();
      } else {
        ctx.globalAlpha = alpha * 0.18;
        ctx.fillStyle = telegraph.color;
        ctx.beginPath();
        ctx.arc(telegraph.x, telegraph.y, telegraph.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = telegraph.color;
        ctx.lineWidth = telegraph.lineWidth;
        ctx.beginPath();
        ctx.arc(telegraph.x, telegraph.y, telegraph.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });

    effects.forEach((effect) => {
      const alpha = clamp(effect.life / effect.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = effect.color;
      ctx.lineWidth = effect.lineWidth;
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    floatingTexts.forEach((text) => {
      const alpha = clamp(text.life / text.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = text.color;
      ctx.font = `700 ${text.fontSize}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(text.text, text.x, text.y);
      ctx.restore();
    });
  }

  function drawVignette() {
    const vignette = ctx.createRadialGradient(world.centerX, world.centerY, 120, world.centerX, world.centerY, world.width * 0.7);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, world.width, world.height);
  }

  function drawPausedOverlay() {
    if (state.phase !== 'paused') return;

    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(0, 0, world.width, world.height);
    ctx.fillStyle = '#f4f7ff';
    ctx.font = '700 48px "Bebas Neue", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', world.centerX, world.centerY);
  }

  function draw() {
    ctx.save();

    if (camera.shakeTime > 0 && camera.shakePower > 0 && camera.shakeMaxTime > 0) {
      const fade = camera.shakeTime / camera.shakeMaxTime;
      const magnitude = camera.shakePower * fade;
      ctx.translate((Math.random() * 2 - 1) * magnitude, (Math.random() * 2 - 1) * magnitude);
    }

    drawBackground();
    drawOrbs();
    drawPickups();
    drawEnemies();
    drawProjectiles();
    drawBoss();
    drawPlayer();
    drawParticles();
    drawEffects();
    drawVignette();
    drawPausedOverlay();

    ctx.restore();
  }

  function updateHud() {
    if (!player) {
      hpFill.style.width = '0%';
      hpText.textContent = '0 / 0';
      energyFill.style.width = '0%';
      energyText.textContent = '0';
      timeText.textContent = '0.0s';
      killsText.textContent = '0';
      bossText.textContent = 'In 72s';
      return;
    }

    hpFill.style.width = `${(player.hp / player.maxHp) * 100}%`;
    hpText.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;

    const energyMeter = Math.min(100, player.energy % 100);
    energyFill.style.width = `${energyMeter}%`;

    let shieldStatus = 'Shield Ready';
    if (player.blocking) {
      shieldStatus = `Shield ${player.shieldTime.toFixed(1)}s`;
    } else if (player.shieldCooldown > 0) {
      shieldStatus = `Shield CD ${player.shieldCooldown.toFixed(1)}s`;
    }

    let specialStatus = 'Q Ready';
    if (player.specialActiveTime > 0) {
      specialStatus = `${player.specialName} ${player.specialActiveTime.toFixed(1)}s`;
    } else if (player.specialCooldown > 0) {
      specialStatus = `Q CD ${player.specialCooldown.toFixed(1)}s`;
    } else if (player.energy < player.specialCost) {
      specialStatus = `Q Needs ${player.specialCost} energy`;
    }

    const powerupStatus = player.activeBossPowerup
      ? `Powerup ${player.activeBossPowerup.label}`
      : 'Powerup None';
    const pickupStatus = 'Pickups One-shot';

    energyText.textContent = `${player.energy} (Lv.${player.energyLevel}) · ${shieldStatus} · ${specialStatus} · ${powerupStatus} · ${pickupStatus}`;

    timeText.textContent = formatTime(state.runTime);
    killsText.textContent = `${state.kills}`;

    if (activeBoss && !activeBoss.dead) {
      bossText.textContent = `${activeBoss.name} (${Math.ceil(activeBoss.hp).toLocaleString()} HP)`;
    } else {
      const left = Math.max(0, Math.ceil(state.nextBossTime - state.runTime));
      bossText.textContent = `In ${left}s`;
    }
  }

  function gameLoop(timestamp) {
    const dt = Math.min(0.033, (timestamp - lastFrameTime) / 1000);
    lastFrameTime = timestamp;

    update(dt);
    draw();
    requestAnimationFrame(gameLoop);
  }

  function pushParticle(config) {
    if (particles.length > 1500) {
      particles.splice(0, particles.length - 1500);
    }
    particles.push({
      x: config.x,
      y: config.y,
      vx: config.vx,
      vy: config.vy,
      life: config.life,
      size: config.size,
      color: config.color
    });
  }

  function pushRing(x, y, radius, color, life, expandSpeed, lineWidth) {
    if (effects.length > 220) {
      effects.splice(0, effects.length - 220);
    }
    effects.push({
      x,
      y,
      radius,
      color,
      life,
      maxLife: life,
      expandSpeed,
      lineWidth
    });
  }

  function pushTelegraph(config) {
    if (telegraphs.length > 90) {
      telegraphs.splice(0, telegraphs.length - 90);
    }
    telegraphs.push({
      kind: config.kind || 'circle',
      x: config.x,
      y: config.y,
      x2: typeof config.x2 === 'number' ? config.x2 : config.x,
      y2: typeof config.y2 === 'number' ? config.y2 : config.y,
      radius: config.radius || 0,
      color: config.color || '#ff9f8e',
      life: config.life,
      maxLife: config.life,
      lineWidth: config.lineWidth || 2
    });
  }

  function pushFloatingText(text, x, y, color, life = 0.3, fontSize = 14) {
    if (floatingTexts.length > 240) {
      floatingTexts.splice(0, floatingTexts.length - 240);
    }
    floatingTexts.push({
      text,
      x,
      y,
      color,
      life,
      maxLife: life,
      fontSize,
      floatSpeed: 26
    });
  }

  function kickShake(power, duration) {
    if (power > camera.shakePower) {
      camera.shakePower = power;
    }
    if (duration > camera.shakeTime) {
      camera.shakeTime = duration;
      camera.shakeMaxTime = duration;
    }
  }

  function drawHealthBar(x, y, width, height, pct, fill, bg = '#202736') {
    const clamped = clamp(pct, 0, 1);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, width * clamped, height);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, height);
  }

  function drawDiamond(x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x - w, y);
    ctx.closePath();
  }

  function drawRoundedRect(x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function lightenColor(color, amount) {
    const match = /^#([0-9a-f]{6})$/i.exec(color);
    if (!match) return color;
    const hex = match[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    const nextR = Math.round(r + (255 - r) * amount);
    const nextG = Math.round(g + (255 - g) * amount);
    const nextB = Math.round(b + (255 - b) * amount);

    return `#${nextR.toString(16).padStart(2, '0')}${nextG.toString(16).padStart(2, '0')}${nextB.toString(16).padStart(2, '0')}`;
  }

  function darkenColor(color, amount) {
    const match = /^#([0-9a-f]{6})$/i.exec(color);
    if (!match) return color;
    const hex = match[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    const nextR = Math.round(r * (1 - amount));
    const nextG = Math.round(g * (1 - amount));
    const nextB = Math.round(b * (1 - amount));
    return `#${nextR.toString(16).padStart(2, '0')}${nextG.toString(16).padStart(2, '0')}${nextB.toString(16).padStart(2, '0')}`;
  }

  function withAlpha(color, alpha) {
    const match = /^#([0-9a-f]{6})$/i.exec(color);
    if (!match) return color;
    const hex = match[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function formatTime(seconds) {
    return `${seconds.toFixed(1)}s`;
  }

  function normalizeLeaderboardEntry(entry) {
    return {
      name: String(entry.name || 'Player').slice(0, 20),
      classId: String(entry.classId || 'knight'),
      className: String(entry.className || 'Unknown'),
      time: Number(entry.time || 0),
      kills: Number(entry.kills || 0),
      bossesDefeated: Number(entry.bossesDefeated || 0),
      energy: Number(entry.energy || 0),
      date: entry.date || new Date().toISOString()
    };
  }

  function sortLeaderboard(entries) {
    return entries
      .map(normalizeLeaderboardEntry)
      .sort((a, b) => b.time - a.time)
      .slice(0, 10);
  }

  function renderLeaderboard(entries, target) {
    target.innerHTML = '';
    if (!entries.length) {
      const empty = document.createElement('li');
      empty.textContent = 'No runs yet. Start the first one.';
      target.appendChild(empty);
      return;
    }

    entries.forEach((entry) => {
      const li = document.createElement('li');
      li.textContent = `${entry.name} · ${formatTime(entry.time)} · ${entry.className}`;
      target.appendChild(li);
    });
  }

  function loadLocalLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn('Failed to parse local leaderboard:', error);
      return [];
    }
  }

  async function loadLeaderboard() {
    state.leaderboard = sortLeaderboard(loadLocalLeaderboard());

    if (!LEADERBOARD_API.enabled || !LEADERBOARD_API.fetchUrl) {
      return;
    }

    try {
      const response = await fetch(LEADERBOARD_API.fetchUrl, {
        headers: LEADERBOARD_API.token ? { Authorization: `Bearer ${LEADERBOARD_API.token}` } : {}
      });
      if (!response.ok) return;
      const remote = await response.json();
      if (!Array.isArray(remote)) return;

      state.leaderboard = sortLeaderboard(remote);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard));
    } catch (error) {
      console.warn('Failed to fetch remote leaderboard:', error);
    }
  }

  async function saveScore(score) {
    const local = loadLocalLeaderboard();
    local.push(score);
    state.leaderboard = sortLeaderboard(local);
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard));

    if (!LEADERBOARD_API.enabled || !LEADERBOARD_API.submitUrl) {
      return;
    }

    try {
      await fetch(LEADERBOARD_API.submitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(LEADERBOARD_API.token ? { Authorization: `Bearer ${LEADERBOARD_API.token}` } : {})
        },
        body: JSON.stringify(score)
      });
    } catch (error) {
      console.warn('Failed to submit remote leaderboard score:', error);
    }
  }

  init();
})();

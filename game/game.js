(() => {
  const LEADERBOARD_STORAGE_KEY = 'boss-survival-leaderboard-v2';
  const LEADERBOARD_API = {
    enabled: false,
    submitUrl: '',
    fetchUrl: '',
    token: ''
  };

  const CHARACTER_TYPES = {
    knight: {
      id: 'knight',
      name: 'Knight',
      blurb: 'Frontline tank with heavy swings and best shield uptime.',
      color: '#f3b243',
      glow: '#ffd997',
      maxHp: 205,
      speed: 192,
      baseDamage: 29,
      attackRange: 74,
      attackCooldown: 0.4,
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
      specialCooldown: 11,
      specialCost: 48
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
      specialCooldown: 12,
      specialCost: 52
    },
    rogue: {
      id: 'rogue',
      name: 'Rogue',
      blurb: 'Fast assassin with high crit and rapid strikes.',
      color: '#37d8b2',
      glow: '#a8ffe8',
      maxHp: 148,
      speed: 252,
      baseDamage: 23,
      attackRange: 68,
      attackCooldown: 0.29,
      critChance: 0.22,
      energyPower: 0.012,
      blockMultiplier: 0.62,
      blockDuration: 0.24,
      blockCooldown: 0.78,
      dashCooldown: 0.76,
      dashDuration: 0.14,
      dashSpeed: 980,
      attackKind: 'flurry',
      specialName: 'Shadow Frenzy',
      specialCooldown: 9.5,
      specialCost: 44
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
  let particles = [];
  let effects = [];
  let telegraphs = [];
  let floatingTexts = [];
  let activeBoss = null;
  let queuedEnemySpawns = [];

  let spawnTimer = 0;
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

  function buildBossSprites() {
    spriteLibrary.bosses.iron_tyrant = [0, 1, 2].map((frame) => createSpriteCanvas(34, 30, 3, (sctx, p) => {
      const stomp = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      px(sctx, p, 11, 2, 12, 4, '#cd5e52');
      px(sctx, p, 8, 6, 18, 10, '#a7423b');
      px(sctx, p, 5, 10, 4, 8, '#82332f');
      px(sctx, p, 25, 10, 4, 8, '#82332f');
      px(sctx, p, 13, 7, 8, 2, '#ffd4ab');
      px(sctx, p, 10, 16 + stomp, 5, 10, '#4b2625');
      px(sctx, p, 19, 16 - stomp, 5, 10, '#4b2625');
      px(sctx, p, 7, 1, 3, 2, '#ffb27e');
      px(sctx, p, 24, 1, 3, 2, '#ffb27e');
      px(sctx, p, 14, 10, 2, 2, '#fff0dc');
      px(sctx, p, 18, 10, 2, 2, '#fff0dc');
    }));

    spriteLibrary.bosses.void_weaver = [0, 1, 2].map((frame) => createSpriteCanvas(32, 30, 3, (sctx, p) => {
      const pulse = frame === 1 ? '#ece7ff' : (frame === 2 ? '#c3b8ff' : '#d9d0ff');
      px(sctx, p, 12, 2, 8, 2, '#a7a1ff');
      px(sctx, p, 10, 4, 12, 4, '#6d68cf');
      px(sctx, p, 8, 8, 16, 12, '#4c4b8f');
      px(sctx, p, 6, 12, 4, 9, '#353468');
      px(sctx, p, 22, 12, 4, 9, '#353468');
      px(sctx, p, 11, 20, 4, 8, '#2a2a55');
      px(sctx, p, 17, 20, 4, 8, '#2a2a55');
      px(sctx, p, 13, 9, 2, 1, pulse);
      px(sctx, p, 17, 9, 2, 1, pulse);
      px(sctx, p, 9, 1, 14, 1, pulse);
    }));

    spriteLibrary.bosses.thorn_hydra = [0, 1, 2].map((frame) => createSpriteCanvas(36, 30, 3, (sctx, p) => {
      const sway = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      px(sctx, p, 10, 8, 16, 10, '#2f9154');
      px(sctx, p, 7 + sway, 4, 6, 5, '#42b06a');
      px(sctx, p, 14, 2, 8, 5, '#45ba70');
      px(sctx, p, 23 - sway, 4, 6, 5, '#42b06a');
      px(sctx, p, 9, 18, 18, 8, '#246b40');
      px(sctx, p, 6, 20, 4, 7, '#2f7f4d');
      px(sctx, p, 26, 20, 4, 7, '#2f7f4d');
      px(sctx, p, 8, 7, 2, 1, '#ddffe8');
      px(sctx, p, 17, 5, 2, 1, '#ddffe8');
      px(sctx, p, 26, 7, 2, 1, '#ddffe8');
      px(sctx, p, 11, 1, 1, 5, '#d4ffd8');
      px(sctx, p, 18, 0, 1, 5, '#d4ffd8');
      px(sctx, p, 25, 1, 1, 5, '#d4ffd8');
    }));

    Object.values(BOSS_TYPES).forEach((type) => {
      if (spriteLibrary.bosses[type.id]) return;

      const dark = darkenColor(type.color, 0.34);
      const deeper = darkenColor(type.color, 0.54);
      const light = lightenColor(type.accent, 0.08);
      const style = type.spriteStyle || 'colossus';

      spriteLibrary.bosses[type.id] = [0, 1, 2].map((frame) => createSpriteCanvas(34, 30, 3, (sctx, p) => {
        const wobble = frame === 1 ? 1 : (frame === 2 ? -1 : 0);

        if (style === 'serpent') {
          px(sctx, p, 8 + wobble, 9, 18, 9, type.color);
          px(sctx, p, 5 + wobble, 7, 6, 4, dark);
          px(sctx, p, 23 + wobble, 7, 6, 4, dark);
          px(sctx, p, 9, 18, 16, 8, deeper);
          px(sctx, p, 7, 20, 4, 6, dark);
          px(sctx, p, 23, 20, 4, 6, dark);
          px(sctx, p, 10 + wobble, 8, 2, 1, light);
          px(sctx, p, 21 + wobble, 8, 2, 1, light);
          px(sctx, p, 14, 5, 1, 4, light);
          px(sctx, p, 19, 5, 1, 4, light);
          return;
        }

        if (style === 'sorcerer' || style === 'wraith' || style === 'reaper') {
          const hood = style === 'reaper' ? deeper : dark;
          px(sctx, p, 12, 3, 10, 3, hood);
          px(sctx, p, 10, 6, 14, 3, type.color);
          px(sctx, p, 8 + wobble, 9, 18, 11, dark);
          px(sctx, p, 7 + wobble, 12, 20, 12, deeper);
          px(sctx, p, 6 + wobble, 21, 22, 6, dark);
          px(sctx, p, 13 + wobble, 9, 2, 1, light);
          px(sctx, p, 19 + wobble, 9, 2, 1, light);
          px(sctx, p, 5, 13, 2, 8, light);
          px(sctx, p, 28, 13, 2, 8, light);
          return;
        }

        if (style === 'angel') {
          px(sctx, p, 12, 4, 10, 4, light);
          px(sctx, p, 10, 8, 14, 11, type.color);
          px(sctx, p, 5 - wobble, 8, 5, 11, dark);
          px(sctx, p, 24 - wobble, 8, 5, 11, dark);
          px(sctx, p, 11, 19, 12, 8, deeper);
          px(sctx, p, 13, 10, 2, 1, '#ffffff');
          px(sctx, p, 19, 10, 2, 1, '#ffffff');
          px(sctx, p, 3, 10, 2, 6, light);
          px(sctx, p, 29, 10, 2, 6, light);
          return;
        }

        if (style === 'beast') {
          px(sctx, p, 9, 7, 16, 11, type.color);
          px(sctx, p, 6 + wobble, 6, 6, 6, dark);
          px(sctx, p, 22 + wobble, 6, 6, 6, dark);
          px(sctx, p, 8, 18, 18, 9, deeper);
          px(sctx, p, 5, 20, 4, 7, dark);
          px(sctx, p, 25, 20, 4, 7, dark);
          px(sctx, p, 8, 5, 1, 4, light);
          px(sctx, p, 16, 3, 1, 4, light);
          px(sctx, p, 24, 5, 1, 4, light);
          px(sctx, p, 11 + wobble, 10, 2, 1, light);
          px(sctx, p, 20 + wobble, 10, 2, 1, light);
          return;
        }

        if (style === 'knight') {
          px(sctx, p, 11, 3, 12, 4, light);
          px(sctx, p, 9, 7, 16, 4, dark);
          px(sctx, p, 8, 11, 18, 11, type.color);
          px(sctx, p, 6, 14, 2, 9, deeper);
          px(sctx, p, 26, 14, 2, 9, deeper);
          px(sctx, p, 11, 22 + wobble, 5, 6, dark);
          px(sctx, p, 18, 22 - wobble, 5, 6, dark);
          px(sctx, p, 12, 10, 2, 1, '#ffffff');
          px(sctx, p, 20, 10, 2, 1, '#ffffff');
          return;
        }

        px(sctx, p, 10, 4, 14, 5, type.color);
        px(sctx, p, 7, 9, 20, 10, dark);
        px(sctx, p, 5, 12, 4, 8, deeper);
        px(sctx, p, 25, 12, 4, 8, deeper);
        px(sctx, p, 10, 19 + wobble, 6, 8, deeper);
        px(sctx, p, 18, 19 - wobble, 6, 8, deeper);
        px(sctx, p, 8, 3, 3, 2, light);
        px(sctx, p, 23, 3, 3, 2, light);
        px(sctx, p, 12, 11, 2, 1, '#ffffff');
        px(sctx, p, 20, 11, 2, 1, '#ffffff');
      }));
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
    const defaultStyleSet = styleSets.colossus || null;
    Object.values(BOSS_TYPES).forEach((type) => {
      const style = type.spriteStyle || 'colossus';
      const styleFrames = styleSets[style] || defaultStyleSet;
      if (!styleFrames || !styleFrames.length) return;
      spriteLibrary.bosses[type.id] = styleFrames.map((frame) => tintSpriteFrame(frame, type.color, type.accent));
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
      dashCooldownTime: chosen.dashCooldown,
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
    particles = [];
    effects = [];
    telegraphs = [];
    floatingTexts = [];
    activeBoss = null;
    queuedEnemySpawns = [];
    spawnTimer = 1;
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

    const dir = movementDirection();
    const moveX = dir.x === 0 && dir.y === 0 ? player.facing.x : dir.x;
    const moveY = dir.x === 0 && dir.y === 0 ? player.facing.y : dir.y;

    player.dashVelX = moveX * player.dashSpeed;
    player.dashVelY = moveY * player.dashSpeed;
    player.dashTime = player.dashDurationTime;
    player.dashCooldown = player.dashCooldownTime;
    player.invulnerable = Math.max(player.invulnerable, player.dashDurationTime * 0.9);

    pushRing(player.x, player.y, player.radius + 6, '#4ee8ff', 0.16, 95, 3);
    kickShake(3.2, 0.08);
  }

  function attemptAttack() {
    if (!player || state.phase !== 'playing') return;
    if (player.attackCooldown > 0 || player.dashTime > 0) return;

    const attackSpeedBoost = 1 + Math.min(0.35, player.energy * 0.0025);
    player.attackCooldown = player.attackCooldownTime / attackSpeedBoost;
    player.attackAnimTime = player.attackAnimDuration;
    if (player.classId !== 'wizard') {
      player.attackAnimAlt *= -1;
    }

    const powerMult = 1 + player.energy * player.energyPower;
    const critChance = player.critChance + Math.min(0.11, player.energy * 0.0007);
    const crit = Math.random() < critChance;
    const damage = Math.round(player.baseDamage * powerMult * (crit ? 1.7 : 1));

    let range = player.attackRange + Math.min(52, player.energy * 0.44);
    if (player.attackKind === 'flurry') {
      range += 6;
    }

    let hits = damageTargetsInRange(player.x, player.y, range, damage, {
      source: 'player',
      knockback: 28 + player.energy * 1.2,
      arcFacing: player.facing,
      arcDegrees: player.attackKind === 'arcane' ? 260 : 220,
      includeBehindRadius: 42
    });

    if (player.attackKind === 'arcane') {
      const boltCount = 2 + (player.energy > 70 ? 1 : 0);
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
    }

    if (player.attackKind === 'flurry' && Math.random() < 0.38) {
      const bonusDamage = Math.round(damage * 0.58);
      const bonusHits = damageTargetsInRange(player.x, player.y, range * 0.88, bonusDamage, {
        source: 'player',
        knockback: 22 + player.energy,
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
    player.specialCooldown = player.specialCooldownTime;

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

    pushRing(player.x, player.y, 26, '#ffe0a2', 0.5, 400, 7);
    pushRing(player.x, player.y, 44, '#ffb871', 0.36, 280, 5);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#ffe6bf', 0.7, 20);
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

  function estimatePlayerAttackDamage() {
    if (!player) return 20;
    const level = Math.max(player.energyLevel || 0, player.peakEnergyLevel || 0);
    const levelScale = 1 + Math.min(2.4, level * 0.03);
    const classScale = player.classId === 'wizard' ? 1.06 : (player.classId === 'rogue' ? 0.98 : 1);
    return Math.max(10, Math.round(player.baseDamage * levelScale * classScale));
  }

  function getBossRequiredHp(type) {
    const bias = type && typeof type.hpBias === 'number' ? type.hpBias : 1;
    const playerDamage = estimatePlayerAttackDamage();
    return Math.round(Math.max(playerDamage * 10000, 50000) * bias);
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
        classSpecialSpeed = 1.48;
      } else if (player.classId === 'wizard' && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.08;
      } else if (player.classId === 'knight' && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.13;
      }

      const speedBoost = 1 + Math.min(0.26, player.energy * 0.0032);
      const moveSpeed = player.speed * speedBoost * classSpecialSpeed * (player.blocking ? 0.74 : 1);
      player.x += move.x * moveSpeed * dt;
      player.y += move.y * moveSpeed * dt;
    }

    if (player.classId === 'wizard' && player.specialActiveTime > 0 && player.specialPulse <= 0) {
      player.specialPulse = 0.14;
      player.specialAux += 0.45;

      const boltCount = 2;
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
        knockback: 24,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 100
      });
      if (slashHits > 0) {
        pushRing(player.x, player.y, 22, '#a8ffe9', 0.16, 120, 3);
      }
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
      dashHitCooldown: 0,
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

  function spawnBoss() {
    state.bossRound += 1;
    const typeId = BOSS_ROTATION[(state.bossRound - 1) % BOSS_ROTATION.length];
    activeBoss = createBoss(typeId, state.bossRound);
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
      pierce: options.pierce || 0,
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
      radius: 8 + Math.min(4, amount * 0.3),
      amount,
      vx: (Math.random() - 0.5) * 56,
      vy: (Math.random() - 0.5) * 56,
      life: 14,
      maxLife: 14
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
      if (playerLevel > enemy.scaledLevel) {
        applyEnemyLevelScaling(enemy, playerLevel, 0.24);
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

    boss.x = clamp(boss.x, boss.radius, world.width - boss.radius);
    boss.y = clamp(boss.y, boss.radius, world.height - boss.radius);

    const touch = boss.radius + player.radius + 10;
    if (dist <= touch && boss.contactCooldown <= 0) {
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
    setBossAbilityCooldownSlot(boss, slot, Math.max(0.9, (ability.cooldown || 3) * cooldownScale));
    boss.abilityLastCast = slot;
    castCustomBossAbility(boss, ability, nx, ny);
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
      }
      return;
    }

    const ready = [];
    if (boss.abilityA <= 0 && dist < 230) ready.push('slam');
    if (boss.abilityB <= 0 && dist > 90) ready.push('charge');
    if (boss.abilityC <= 0) ready.push('shrapnel');
    if (ready.length > 0) {
      const pick = ready[Math.floor(Math.random() * ready.length)];

      if (pick === 'slam') {
        boss.abilityA = Math.max(1.9, 2.8 - (1 - boss.phase) * 1.1);
        boss.slamWindup = 0.5;
        boss.slamRadius = 152 + (1 - boss.phase) * 56;
        pushRing(boss.x, boss.y, boss.radius + 5, '#ffd7a2', 0.28, 120, 3);
        pushTelegraph({
          x: boss.x,
          y: boss.y,
          radius: boss.slamRadius,
          life: boss.slamWindup,
          color: '#ff9467',
          lineWidth: 3
        });
        return;
      }

      if (pick === 'charge') {
        boss.abilityB = Math.max(2.1, 3.1 - (1 - boss.phase) * 0.95);
        boss.chargeTimer = 0.8;
        boss.chargeDirX = nx;
        boss.chargeDirY = ny;
        pushRing(boss.x, boss.y, boss.radius + 6, '#ff8f8f', 0.2, 100, 3);
        return;
      }

      boss.abilityC = Math.max(3.2, 4.7 - (1 - boss.phase) * 1.4);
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
      return;
    }

    const speed = boss.speed * (boss.phase < 0.5 ? 1.2 : 1.06);
    boss.x += nx * speed * dt;
    boss.y += ny * speed * dt;
  }

  function updateVoidWeaver(boss, nx, ny, dist, dt) {
    const desired = 240;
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

    const ready = [];
    if (boss.abilityA <= 0) ready.push('volley');
    if (boss.abilityB <= 0) ready.push('blink');
    if (boss.abilityC <= 0) ready.push('summon');
    if (ready.length === 0) return;

    const pick = ready[Math.floor(Math.random() * ready.length)];
    if (pick === 'volley') {
      boss.abilityA = Math.max(0.9, 1.5 - (1 - boss.phase) * 0.7);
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
      return;
    }

    if (pick === 'blink') {
      boss.abilityB = Math.max(3.2, 5.2 - (1 - boss.phase) * 1.8);
      boss.x = clamp(120 + Math.random() * (world.width - 240), boss.radius, world.width - boss.radius);
      boss.y = clamp(90 + Math.random() * (world.height - 180), boss.radius, world.height - boss.radius);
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
      return;
    }

    boss.abilityC = Math.max(3.2, 5.1 - (1 - boss.phase) * 1.8);
    queueBossStrike(boss, player.x, player.y, 118, 0.52, boss.novaDamage * 1.3, '#d4c8ff');
    queueBossStrike(
      boss,
      clamp(player.x + (Math.random() - 0.5) * 150, boss.radius, world.width - boss.radius),
      clamp(player.y + (Math.random() - 0.5) * 150, boss.radius, world.height - boss.radius),
      96,
      0.64,
      boss.novaDamage * 1.14,
      '#e2dcff'
    );
    pushFloatingText('Gravity Well', boss.x, boss.y - boss.radius - 10, '#e9dcff', 0.5, 16);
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
      }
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
      boss.abilityA = Math.max(1.1, 2.0 - (1 - boss.phase) * 0.85);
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
      return;
    }

    if (pick === 'leap') {
      boss.abilityB = Math.max(2.6, 3.8 - (1 - boss.phase) * 1.2);
      boss.leapTimer = 0.6;
      boss.leapTargetX = player.x;
      boss.leapTargetY = player.y;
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
      return;
    }

    boss.abilityC = Math.max(3.6, 5.1 - (1 - boss.phase) * 1.6);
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

      if (dist > 0 && dist < 190) {
        const pull = (190 - dist) / 190;
        const magnet = 240 * pull;
        orb.x += (dx / dist) * magnet * dt;
        orb.y += (dy / dist) * magnet * dt;
      }

      if (dist <= player.radius + orb.radius + 5) {
        player.energy += orb.amount;
        player.hp = Math.min(player.maxHp, player.hp + orb.amount * 0.52);
        pushFloatingText(`+${orb.amount}`, player.x + (Math.random() - 0.5) * 20, player.y - 20, '#50ecff', 0.32, 15);
        pushParticle({
          x: player.x,
          y: player.y,
          vx: (Math.random() - 0.5) * 60,
          vy: (Math.random() - 0.5) * 60,
          life: 0.24,
          size: 3,
          color: '#72f0ff'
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
    updateOrbs(dt);
    updateParticles(dt);
    updateEffects(dt);
    updateHud();
  }

  function drawBossBackground(boss, t) {
    const primary = boss.color || '#6c7691';
    const accent = boss.accent || '#d7e2ff';
    const gradient = ctx.createRadialGradient(world.centerX, world.centerY, 80, world.centerX, world.centerY, world.height * 0.95);
    gradient.addColorStop(0, withAlpha(lightenColor(primary, 0.12), 0.55));
    gradient.addColorStop(0.45, withAlpha(primary, 0.28));
    gradient.addColorStop(1, '#06090f');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, world.width, world.height);

    const swirlCount = 9;
    for (let i = 0; i < swirlCount; i += 1) {
      const lane = i / Math.max(1, swirlCount - 1);
      const x = ((t * (22 + i * 4) + i * 143) % (world.width + 260)) - 130;
      const y = world.height * (0.16 + lane * 0.68) + Math.sin(t * (1.6 + lane) + i) * 18;
      const r = 90 + i * 13;
      const glow = ctx.createRadialGradient(x, y, 6, x, y, r);
      glow.addColorStop(0, withAlpha(accent, 0.19));
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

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

    const bossFrames = spriteLibrary.bosses[boss.typeId] || [];
    const frameIndex = bossFrames.length > 1 ? (Math.floor(state.runTime * (boss.enraged ? 6 : 4) + boss.animSeed) % bossFrames.length) : 0;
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
    ctx.fillText(`${Math.max(0, Math.ceil(boss.hp)).toLocaleString()} HP  |  ${phaseLabel}`, world.width / 2, 46);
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

      ctx.save();
      ctx.globalAlpha = alpha;

      ctx.fillStyle = 'rgba(74, 235, 255, 0.16)';
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius + 6 + pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4de9ff';
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e9fbff';
      ctx.beginPath();
      ctx.arc(orb.x - 2, orb.y - 2, Math.max(2, orb.radius * 0.3), 0, Math.PI * 2);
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

    energyText.textContent = `${player.energy} (Lv.${player.energyLevel}) · ${shieldStatus} · ${specialStatus}`;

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
      x: config.x,
      y: config.y,
      radius: config.radius,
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

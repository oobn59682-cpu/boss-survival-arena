(() => {
  const LEADERBOARD_STORAGE_KEY = 'boss-survival-leaderboard-v3';
  const LEADERBOARD_DEFAULT_ENDPOINT = '/_functions/scores';
  const TEAM_DEFAULT_ENDPOINT = '/.netlify/functions/team';
  const TEAM_MAX_PLAYERS = 4;
  const TEAM_SYNC_INTERVAL = 0.18;
  const TEAM_LOBBY_POLL_INTERVAL = 0.9;
  const TEAM_REMOTE_TIMEOUT = 6;
  const TEAM_ASSIST_DAMAGE_MULT = 0.34;
  const MAX_LOCAL_LEADERBOARD_ENTRIES = 240;
  const LEADERBOARD_API = {
    enabled: true,
    submitUrl: LEADERBOARD_DEFAULT_ENDPOINT,
    fetchUrl: LEADERBOARD_DEFAULT_ENDPOINT,
    token: ''
  };
  const BOSS_ATTACK_DELAY = 2;
  const BOSS_STUN_AFTER_ATTACK = 1.5;
  const BOSS_ABILITY_DAMAGE_MULT = 1.22;
  const BOSS_ABILITY_RECOVERY_MULT = 1.16;
  const BOSS_ABILITY_PROJECTILE_SPEED_MULT = 1.08;
  const BOSS_HEAL_ORB_INTERVAL_MIN = 5.4;
  const BOSS_HEAL_ORB_INTERVAL_MAX = 8.8;
  const BOSS_HEAL_ORB_MAX_ACTIVE = 4;
  const PICKUP_SPAWN_INTERVAL_MIN = 8.8;
  const PICKUP_SPAWN_INTERVAL_MAX = 15.4;
  const PICKUP_MAX_ACTIVE = 3;
  const PICKUP_LIFETIME = 18;
  const BOSS_HP_TIER_MULTIPLIERS = {
    low: 150,
    medium: 300,
    high: 450
  };
  const REBIRTH_MAX_LEVEL = 60;
  const DRAGON_FORM_MAX_HP = 300;
  const ROGUE_GHOST_MAX_HP = 1;
  const ROGUE_GHOST_ATTACK_COOLDOWN_MULT = 1.2;
  const ROGUE_GHOST_ORB_EXPLOSION_RADIUS = 92;
  const SPIRIT_SLAVE_LIFETIME = Number.POSITIVE_INFINITY;
  const VAMPIRE_MAX_BATS = 4;
  const VAMPIRE_BAT_HP_COST_RATIO = 0.2;
  const VAMPIRE_BAT_BASE_DAMAGE = 8;
  const VAMPIRE_BAT_FIRE_INTERVAL = 0.14;
  const KNIGHT_FLOW_DURATION = 5;
  const KNIGHT_FLOW_COOLDOWN = 10;
  const PALADIN_ORBIT_SWORD_COUNT = 4;
  const PALADIN_ORBIT_RADIUS = 30;
  const PALADIN_ORBIT_DAMAGE_INTERVAL = 0.22;
  const PALADIN_ORBIT_DAMAGE_MULT = 0.24;
  const PALADIN_ORBIT_CONTACT_RADIUS = 26;
  const PALADIN_ORBIT_KNOCKBACK = 46;
  const DEV_GOD_MODE_SALT = 'gmode-v4';
  const DEV_GOD_MODE_HASH = 'a1fef5a5';
  const DEV_GOD_MODE_MAX_HP = 9999;
  const DEV_GOD_MODE_DAMAGE_MULT = 16;
  const DEV_GOD_MODE_SPEED_MULT = 1.28;
  const DEV_GOD_MODE_ATTACK_COOLDOWN_MULT = 0.45;
  const DEV_GOD_DASH_COOLDOWN = 0.45;
  const DEV_GOD_SHIFT_COOLDOWN = 6;
  const DEV_GOD_SPECIAL_COOLDOWN = 10;
  const DEV_GOD_SPECIAL_DURATION = 3.2;
  const DEV_GOD_BOSS_FORM_COOLDOWN = 1.2;
  const DEV_GOD_BOSS_SLOT_COOLDOWN_MULT = 0.28;
  const DEV_GOD_HERO_SUMMON_DURATION = 12;
  const DEV_GOD_ANIMAL_DURATION = 10;
  const DEV_GOD_BOSS_SLAVE_LIMIT = 2;
  const DEV_GOD_HERO_COMMAND_DASH_COOLDOWN = 0.55;
  const DEV_GOD_HERO_COMMAND_SHIFT_COOLDOWN = 1.15;
  const DEV_GOD_ANIMAL_SPRITE_MAP = {
    serpent: 'sand_wyrm',
    phoenix: 'sun_titan',
    wolf: 'plague_matriarch',
    hawk: 'thunder_seraph'
  };
  const DEV_GOD_ANIMAL_FORMS = [
    {
      id: 'serpent',
      name: 'Venom Serpent',
      color: '#74f3b4',
      accent: '#d7ffe6',
      attackKind: 'venom-cone'
    },
    {
      id: 'phoenix',
      name: 'Solar Phoenix',
      color: '#ffb06d',
      accent: '#ffe8bf',
      attackKind: 'solar-burst'
    },
    {
      id: 'wolf',
      name: 'Void Wolf',
      color: '#b7c4ff',
      accent: '#f2f5ff',
      attackKind: 'rush-claw'
    },
    {
      id: 'hawk',
      name: 'Storm Hawk',
      color: '#9ad0ff',
      accent: '#e9f6ff',
      attackKind: 'sky-lance'
    }
  ];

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
      specialName: 'Mode Shift',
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
      baseDamage: 44,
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
      specialName: 'Dragon Rider',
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
      specialName: 'Ghost Form',
      specialCooldown: 15,
      specialCost: 0
    },
    archer: {
      id: 'archer',
      name: 'Archer',
      blurb: 'Precision skirmisher with fast arrows, chain shots, and snare traps.',
      color: '#7dcf7a',
      glow: '#d6f8cc',
      maxHp: 142,
      speed: 246,
      baseDamage: 17,
      attackRange: 100,
      attackCooldown: 0.3,
      critChance: 0.16,
      energyPower: 0.0125,
      blockMultiplier: 0.58,
      blockDuration: 0.28,
      blockCooldown: 0.9,
      dashCooldown: 0.96,
      dashDuration: 0.15,
      dashSpeed: 910,
      attackKind: 'archery',
      specialName: 'Arrow Tempest',
      specialCooldown: 15,
      specialCost: 0
    }
  };

  const EVOLVED_FORMS_BY_CLASS = {
    knight: 'paladin',
    wizard: 'arcane_mage',
    rogue: 'vampire',
    archer: 'sniper'
  };

  const EVOLVED_FORMS = {
    paladin: {
      id: 'paladin',
      baseClassId: 'knight',
      name: 'Paladin',
      color: '#f4d692',
      glow: '#ffe9be',
      specialName: 'Holy Judgement',
      speedMult: 1.05,
      baseDamageMult: 1.4,
      attackCooldown: 0.62,
      attackRangeBonus: 24,
      critChanceBonus: 0.1,
      maxHpBonus: 72,
      dashRangeMult: 1.5,
      attackAnimDuration: 0.34
    },
    arcane_mage: {
      id: 'arcane_mage',
      baseClassId: 'wizard',
      name: 'Arcane Mage',
      color: '#9ac0ff',
      glow: '#dce8ff',
      specialName: 'Dragon Shift',
      speedMult: 1.08,
      baseDamageMult: 1.28,
      attackCooldown: 0.17,
      attackRangeBonus: 26,
      critChanceBonus: 0.12,
      maxHpBonus: 34,
      attackAnimDuration: 0.2
    },
    vampire: {
      id: 'vampire',
      baseClassId: 'rogue',
      name: 'Vampire',
      color: '#cc4d66',
      glow: '#ffc0ce',
      specialName: 'Blood Pact',
      speedMult: 1.13,
      baseDamageMult: 1.18,
      attackCooldown: 0.22,
      attackRangeBonus: 22,
      critChanceBonus: 0.06,
      maxHpBonus: 40,
      attackAnimDuration: 0.26
    },
    sniper: {
      id: 'sniper',
      baseClassId: 'archer',
      name: 'Sniper',
      color: '#9ce08f',
      glow: '#e8ffd8',
      specialName: 'Locked In',
      speedMult: 1.02,
      baseDamageMult: 2.22,
      attackCooldown: 0.42,
      attackRangeBonus: 90,
      critChanceOverride: 0.5,
      maxHpBonus: 30,
      attackAnimDuration: 0.28
    }
  };

  const REBIRTH_BUFF_POOL = [
    { id: 'titan_core', name: 'Titan Core', description: '+20% damage dealt.', color: '#ffd0a8', effects: { damageMult: 1.2 } },
    { id: 'celerity_rune', name: 'Celerity Rune', description: '+24% attack speed.', color: '#b8ffd8', effects: { attackSpeedMult: 1.24 } },
    { id: 'windstep_sigil', name: 'Windstep Sigil', description: '+18% move speed, dash cooldown reduced.', color: '#c7f1ff', effects: { moveSpeedMult: 1.18, dashCooldownMult: 0.84 } },
    { id: 'ironheart', name: 'Ironheart', description: '+60 max health and minor damage reduction.', color: '#ffe7bf', effects: { maxHpBonus: 60, damageReduction: 0.06 } },
    { id: 'deadeye_echo', name: 'Deadeye Echo', description: '+18% crit chance and stronger crits.', color: '#f5ffd1', effects: { critChanceBonus: 0.18, critDamageMult: 1.15 } },
    { id: 'soul_magnet', name: 'Soul Magnet', description: 'Stronger orb pull and orb gains.', color: '#bde0ff', effects: { magnetRadiusBonus: 110, orbGainMult: 1.35 } },
    { id: 'piercing_oath', name: 'Piercing Oath', description: '+1 projectile pierce and +1 extra projectile.', color: '#e4ddff', effects: { projectilePierceBonus: 1, extraAttackProjectiles: 1 } },
    { id: 'blood_reserve', name: 'Blood Reserve', description: '+10% lifesteal and regeneration.', color: '#ffb0be', effects: { lifesteal: 0.1, regenPerSecond: 2.2 } },
    { id: 'overclocked_focus', name: 'Overclocked Focus', description: 'Special cooldown reduced by 25%.', color: '#d4f9ff', effects: { specialCooldownMult: 0.75 } },
    { id: 'storm_conduct', name: 'Storm Conduct', description: 'Periodic shock field zaps enemies.', color: '#d1dcff', effects: { hasShockField: true } },
    { id: 'quake_stride', name: 'Quake Stride', description: 'Dashing detonates shockwaves.', color: '#ffd9b0', effects: { hasDashShock: true } },
    { id: 'void_lattice', name: 'Void Lattice', description: '+16% range and reduced incoming damage.', color: '#d7cbff', effects: { rangeBonus: 26, incomingDamageMult: 0.9 } }
  ];

  const REBIRTH_BUFF_INDEX = REBIRTH_BUFF_POOL.reduce((acc, buff) => {
    acc[buff.id] = buff;
    return acc;
  }, {});
  const REBIRTH_CUTSCENE_DURATION = 5;
  const REBIRTH_CUTSCENE_THEMES = {
    paladin: {
      title: 'PALADIN AWAKENING',
      subtitle: 'Radiant oath reforged in living steel.',
      primary: '#ffe1a8',
      secondary: '#ffb66f',
      accent: '#fff7d7',
      shadow: '#3d2610'
    },
    arcane_mage: {
      title: 'ARCANE ASCENDANCE',
      subtitle: 'Elemental laws bend to your will.',
      primary: '#bfd4ff',
      secondary: '#8ca6ff',
      accent: '#f2f6ff',
      shadow: '#1a2348'
    },
    vampire: {
      title: 'VAMPIRE AWAKENING',
      subtitle: 'Blood moon hunger now answers your command.',
      primary: '#ff9ab6',
      secondary: '#c24b73',
      accent: '#ffe9f1',
      shadow: '#3f0f25'
    },
    sniper: {
      title: 'SNIPER LOCK-IN',
      subtitle: 'Every target is a solved equation.',
      primary: '#d6ffb0',
      secondary: '#89c27d',
      accent: '#f3ffe8',
      shadow: '#1a311a'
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
  const SHIFT_ABILITY_POWER_MULT = 1.3;
  const DEFAULT_BOSS_STYLE = {
    spacingMult: 0.68,
    speedMult: 1.12,
    strafeMult: 1,
    windupSpeedMult: 1,
    cooldownMult: 0.9,
    abilityDamageMult: 1.08,
    projectileSpeedMult: 1.06
  };
  const BOSS_COMBAT_STYLES = {
    iron_tyrant: { spacingMult: 0.58, speedMult: 1.16, strafeMult: 0.76, windupSpeedMult: 1.1, cooldownMult: 0.86, abilityDamageMult: 1.14, projectileSpeedMult: 1.08 },
    void_weaver: { spacingMult: 0.74, speedMult: 1.2, strafeMult: 1.22, windupSpeedMult: 1.12, cooldownMult: 0.88, abilityDamageMult: 1.1, projectileSpeedMult: 1.1 },
    thorn_hydra: { spacingMult: 0.56, speedMult: 1.16, strafeMult: 0.84, windupSpeedMult: 1.1, cooldownMult: 0.87, abilityDamageMult: 1.12, projectileSpeedMult: 1.07 },
    ember_colossus: { spacingMult: 0.56, speedMult: 1.18, strafeMult: 0.78, windupSpeedMult: 1.08, cooldownMult: 0.85, abilityDamageMult: 1.16, projectileSpeedMult: 1.08 },
    frost_revenant: { spacingMult: 0.66, speedMult: 1.14, strafeMult: 1.1, windupSpeedMult: 1.06, cooldownMult: 0.88, abilityDamageMult: 1.1, projectileSpeedMult: 1.09 },
    storm_juggernaut: { spacingMult: 0.62, speedMult: 1.2, strafeMult: 1.06, windupSpeedMult: 1.08, cooldownMult: 0.84, abilityDamageMult: 1.15, projectileSpeedMult: 1.12 },
    sand_wyrm: { spacingMult: 0.6, speedMult: 1.16, strafeMult: 1.03, windupSpeedMult: 1.05, cooldownMult: 0.87, abilityDamageMult: 1.11, projectileSpeedMult: 1.08 },
    plague_matriarch: { spacingMult: 0.62, speedMult: 1.14, strafeMult: 1.02, windupSpeedMult: 1.05, cooldownMult: 0.87, abilityDamageMult: 1.12, projectileSpeedMult: 1.07 },
    abyssal_knight: { spacingMult: 0.54, speedMult: 1.2, strafeMult: 0.9, windupSpeedMult: 1.12, cooldownMult: 0.84, abilityDamageMult: 1.16, projectileSpeedMult: 1.1 },
    sun_titan: { spacingMult: 0.65, speedMult: 1.12, strafeMult: 0.88, windupSpeedMult: 1.08, cooldownMult: 0.86, abilityDamageMult: 1.15, projectileSpeedMult: 1.1 },
    moon_oracle: { spacingMult: 0.7, speedMult: 1.18, strafeMult: 1.22, windupSpeedMult: 1.1, cooldownMult: 0.86, abilityDamageMult: 1.1, projectileSpeedMult: 1.11 },
    blood_harbinger: { spacingMult: 0.58, speedMult: 1.18, strafeMult: 0.96, windupSpeedMult: 1.08, cooldownMult: 0.85, abilityDamageMult: 1.15, projectileSpeedMult: 1.08 },
    rune_guardian: { spacingMult: 0.64, speedMult: 1.12, strafeMult: 0.92, windupSpeedMult: 1.06, cooldownMult: 0.87, abilityDamageMult: 1.13, projectileSpeedMult: 1.08 },
    thunder_seraph: { spacingMult: 0.62, speedMult: 1.22, strafeMult: 1.14, windupSpeedMult: 1.1, cooldownMult: 0.84, abilityDamageMult: 1.14, projectileSpeedMult: 1.12 },
    bone_leviathan: { spacingMult: 0.57, speedMult: 1.14, strafeMult: 0.86, windupSpeedMult: 1.04, cooldownMult: 0.86, abilityDamageMult: 1.16, projectileSpeedMult: 1.07 },
    magma_behemoth: { spacingMult: 0.55, speedMult: 1.12, strafeMult: 0.8, windupSpeedMult: 1.06, cooldownMult: 0.84, abilityDamageMult: 1.17, projectileSpeedMult: 1.08 },
    chrono_reaper: { spacingMult: 0.68, speedMult: 1.24, strafeMult: 1.2, windupSpeedMult: 1.12, cooldownMult: 0.82, abilityDamageMult: 1.14, projectileSpeedMult: 1.13 },
    crystal_overlord: { spacingMult: 0.66, speedMult: 1.16, strafeMult: 1.08, windupSpeedMult: 1.07, cooldownMult: 0.85, abilityDamageMult: 1.13, projectileSpeedMult: 1.1 },
    venom_archon: { spacingMult: 0.6, speedMult: 1.2, strafeMult: 1.04, windupSpeedMult: 1.06, cooldownMult: 0.84, abilityDamageMult: 1.14, projectileSpeedMult: 1.09 },
    iron_warden: { spacingMult: 0.52, speedMult: 1.1, strafeMult: 0.74, windupSpeedMult: 1.02, cooldownMult: 0.88, abilityDamageMult: 1.2, projectileSpeedMult: 1.07 }
  };

  function getBossCombatStyle(typeId) {
    return BOSS_COMBAT_STYLES[typeId] || DEFAULT_BOSS_STYLE;
  }
  const BOSS_BLESSINGS = {
    iron_tyrant: {
      id: 'iron_tyrant',
      name: 'Fault Engine',
      description: 'Hits fracture triple fault-lines that erupt in sequence.',
      color: '#ffb07f',
      proc: { kind: 'anvilFault', cooldown: 1.1, chance: 1 }
    },
    void_weaver: {
      id: 'void_weaver',
      name: 'Void Spindle',
      description: 'Each proc stitches a temporary singularity that drags enemies inward.',
      color: '#d3c6ff',
      proc: { kind: 'voidSpindle', cooldown: 1.45, chance: 0.86 }
    },
    thorn_hydra: {
      id: 'thorn_hydra',
      name: 'Helix Briars',
      description: 'Procs unleash counter-rotating thorn helixes from your target.',
      color: '#a3ffcb',
      proc: { kind: 'hydraHelix', cooldown: 0.88, chance: 0.82 }
    },
    ember_colossus: {
      id: 'ember_colossus',
      name: 'Rupture Core',
      description: 'Hits draw a molten rupture line that detonates repeatedly.',
      color: '#ffb98f',
      proc: { kind: 'emberRupture', cooldown: 1.3, chance: 0.84 }
    },
    frost_revenant: {
      id: 'frost_revenant',
      name: 'Mirror Frost',
      description: 'Procs cut mirrored ice-lines that freeze and slice through packs.',
      color: '#c6ecff',
      proc: { kind: 'frostMirror', cooldown: 1.05, chance: 0.88 }
    },
    storm_juggernaut: {
      id: 'storm_juggernaut',
      name: 'Ion Lattice',
      description: 'Strikes build storm-lattice beams and chained arc detonations.',
      color: '#b8d2ff',
      proc: { kind: 'ionLattice', cooldown: 1, chance: 0.88 }
    },
    sand_wyrm: {
      id: 'sand_wyrm',
      name: 'Ambush Dunes',
      description: 'Each proc predicts movement and erupts sand ambushes ahead.',
      color: '#ffe0a8',
      proc: { kind: 'sandAmbush', cooldown: 1.05, chance: 0.86 }
    },
    plague_matriarch: {
      id: 'plague_matriarch',
      name: 'Septic Swarm',
      description: 'Procs burst swarming spores that spread through enemy clusters.',
      color: '#c9ffb9',
      proc: { kind: 'plagueSwarm', cooldown: 1.2, chance: 0.84 }
    },
    abyssal_knight: {
      id: 'abyssal_knight',
      name: 'Umbral Relay',
      description: 'Damage relays through shadow links, jumping from foe to foe.',
      color: '#c2c5ff',
      proc: { kind: 'umbralRelay', cooldown: 0.9, chance: 0.88 }
    },
    sun_titan: {
      id: 'sun_titan',
      name: 'Helios Grid',
      description: 'Hits project a radiant lance-net that burns lanes of enemies.',
      color: '#ffd88d',
      proc: { kind: 'solarLanceNet', cooldown: 1.05, chance: 0.86 }
    },
    moon_oracle: {
      id: 'moon_oracle',
      name: 'Lunar Fold',
      description: 'Procs fold moonlight into mirrored crescent volleys.',
      color: '#e4e8ff',
      proc: { kind: 'lunarFold', cooldown: 0.96, chance: 0.88 }
    },
    blood_harbinger: {
      id: 'blood_harbinger',
      name: 'Crimson Scythe',
      description: 'Hits carve blood-rings that drain and sustain you in combat.',
      color: '#ffb3c3',
      proc: { kind: 'bloodScythe', cooldown: 1, chance: 0.9 }
    },
    rune_guardian: {
      id: 'rune_guardian',
      name: 'Rune Cascade',
      description: 'Procs stamp chained rune detonations in a burst pattern.',
      color: '#d5e2ff',
      proc: { kind: 'runeCascade', cooldown: 1.18, chance: 0.88 }
    },
    thunder_seraph: {
      id: 'thunder_seraph',
      name: 'Sky Dive Circuit',
      description: 'Hits call chained lightning dives that detonate around you.',
      color: '#e5eeff',
      proc: { kind: 'stormDive', cooldown: 1.05, chance: 0.86 }
    },
    bone_leviathan: {
      id: 'bone_leviathan',
      name: 'Ricochet Ossuary',
      description: 'Procs launch ricocheting bone blades through enemy lines.',
      color: '#f4efe4',
      proc: { kind: 'boneRicochet', cooldown: 0.92, chance: 0.9 }
    },
    magma_behemoth: {
      id: 'magma_behemoth',
      name: 'Magma Spine',
      description: 'Hits erupt magma spines that split into searing fissures.',
      color: '#ffc8a2',
      proc: { kind: 'magmaSpine', cooldown: 1.08, chance: 0.88 }
    },
    chrono_reaper: {
      id: 'chrono_reaper',
      name: 'Chrono Echo',
      description: 'Hits rewind impact points, detonating where you were moments ago.',
      color: '#d6cbff',
      proc: { kind: 'chronoEcho', cooldown: 1.28, chance: 0.86 }
    },
    crystal_overlord: {
      id: 'crystal_overlord',
      name: 'Prism Pinball',
      description: 'Procs bounce refracted bolts repeatedly between enemies.',
      color: '#dcffff',
      proc: { kind: 'prismPinball', cooldown: 0.96, chance: 0.88 }
    },
    venom_archon: {
      id: 'venom_archon',
      name: 'Venom Bloom',
      description: 'Hits plant corrosive blooms that poison, bleed, and deny healing.',
      color: '#c9ffdb',
      proc: { kind: 'venomBloom', cooldown: 1.02, chance: 0.9 }
    },
    iron_warden: {
      id: 'iron_warden',
      name: 'Warden Array',
      description: 'Hits fire a fortress barrage, and damage taken triggers a hard counter.',
      color: '#e5ebf5',
      proc: { kind: 'wardenBarrage', cooldown: 1.22, chance: 0.88 },
      reactiveProc: { kind: 'wardenRetaliation', cooldown: 1.95 }
    }
  };
  const BOSS_PERMANENT_ABILITIES = {
    iron_tyrant: { id: 'iron_tyrant', name: 'Faultbreaker March', description: 'March a line of tectonic detonations through the arena.', color: '#ffb07f', kind: 'anvilBarrage', cooldown: 15 },
    void_weaver: { id: 'void_weaver', name: 'Twin Singularity Step', description: 'Blink through enemies and leave paired gravity wells.', color: '#d3c6ff', kind: 'voidRiftStep', cooldown: 15 },
    thorn_hydra: { id: 'thorn_hydra', name: 'Hydra Crown', description: 'Conjure layered thorn rings that split and return.', color: '#a3ffcb', kind: 'thornRampart', cooldown: 15 },
    ember_colossus: { id: 'ember_colossus', name: 'Molten Skyfall', description: 'Sweep a volcanic meteor front across the battlefield.', color: '#ffb98f', kind: 'forgeComet', cooldown: 15 },
    frost_revenant: { id: 'frost_revenant', name: 'Absolute Winter', description: 'Freeze space with mirrored ice detonations and stasis.', color: '#c6ecff', kind: 'absoluteZeroField', cooldown: 15 },
    storm_juggernaut: { id: 'storm_juggernaut', name: 'Circuit Nova', description: 'Detonate rotating storm circuits and lattice beams.', color: '#b8d2ff', kind: 'ionCross', cooldown: 15 },
    sand_wyrm: { id: 'sand_wyrm', name: 'Burrow Rush', description: 'Tunnel forward and erupt chained dune fissures.', color: '#ffe0a8', kind: 'duneRend', cooldown: 15 },
    plague_matriarch: { id: 'plague_matriarch', name: 'Broodstorm', description: 'Seed toxic nests that burst in layered waves.', color: '#c9ffb9', kind: 'sporeCataclysm', cooldown: 15 },
    abyssal_knight: { id: 'abyssal_knight', name: 'Night Tribunal', description: 'Execute a chained multi-target shadow judgment.', color: '#c2c5ff', kind: 'umbralExecution', cooldown: 15 },
    sun_titan: { id: 'sun_titan', name: 'Helios Cataclysm', description: 'Forge a burning solar corridor with expanding lances.', color: '#ffd88d', kind: 'heliosLance', cooldown: 15 },
    moon_oracle: { id: 'moon_oracle', name: 'Eclipse Weave', description: 'Weave mirrored lunar blades through enemy lanes.', color: '#e4e8ff', kind: 'lunarConstellation', cooldown: 15 },
    blood_harbinger: { id: 'blood_harbinger', name: 'Crimson Covenant', description: 'Convert battlefield bloodshed into devastating siphon bursts.', color: '#ffb3c3', kind: 'bloodRite', cooldown: 15 },
    rune_guardian: { id: 'rune_guardian', name: 'Runic Dominion', description: 'Lock the map with cascading rune prisons and blasts.', color: '#d5e2ff', kind: 'glyphLockdown', cooldown: 15 },
    thunder_seraph: { id: 'thunder_seraph', name: 'Tempest Choir', description: 'Call descending thunder choirs that track enemies.', color: '#e5eeff', kind: 'skyfall', cooldown: 15 },
    bone_leviathan: { id: 'bone_leviathan', name: 'Necro Cyclone', description: 'Unleash a spiraling wall of bone shrapnel wheels.', color: '#f4efe4', kind: 'catacombOrbit', cooldown: 15 },
    magma_behemoth: { id: 'magma_behemoth', name: 'Core Ruination', description: 'Rupture the ground with concentric magma breaks.', color: '#ffc8a2', kind: 'mantleBreak', cooldown: 15 },
    chrono_reaper: { id: 'chrono_reaper', name: 'Paradox Loop', description: 'Fold time and detonate temporal after-images.', color: '#d6cbff', kind: 'timeSever', cooldown: 15 },
    crystal_overlord: { id: 'crystal_overlord', name: 'Refraction Throne', description: 'Project a prism array that ricochets through swarms.', color: '#dcffff', kind: 'prismOverdrive', cooldown: 15 },
    venom_archon: { id: 'venom_archon', name: 'Viral Flood', description: 'Flood lanes with corrosive venom blooms and sprays.', color: '#c9ffdb', kind: 'acidSurge', cooldown: 15 },
    iron_warden: { id: 'iron_warden', name: 'Citadel Ascend', description: 'Rise into fortress mode and punish all nearby threats.', color: '#e5ebf5', kind: 'bastionDrive', cooldown: 15 }
  };
  const PICKUP_TYPES = [
    { id: 'meteor_core', name: 'Meteor Core', color: '#ffae7c', accent: '#ffe6cc', duration: 0 },
    { id: 'void_pulse', name: 'Void Pulse', color: '#9aa9ff', accent: '#e3e8ff', duration: 0 },
    { id: 'laser_prism', name: 'Laser Prism', color: '#ff8ca4', accent: '#ffe0e9', duration: 0 },
    { id: 'shadow_clone', name: 'Shadow Clone', color: '#bbb4ff', accent: '#efeaff', duration: 0 },
    { id: 'time_bomb', name: 'Time Bomb', color: '#ffc46f', accent: '#fff0cf', duration: 0 },
    { id: 'chain_nova', name: 'Chain Nova', color: '#a8c7ff', accent: '#edf5ff', duration: 0 },
    { id: 'black_hole_fragment', name: 'Black Hole Fragment', color: '#7f82b5', accent: '#d7dcff', duration: 0 },
    { id: 'phase_shift', name: 'Phase Shift', color: '#b2ffed', accent: '#e7fff8', duration: 0 },
    { id: 'mirror_field', name: 'Mirror Field', color: '#b2e4ff', accent: '#f0fbff', duration: 0 },
    { id: 'guardian_drone', name: 'Guardian Drone', color: '#c4ffe0', accent: '#eefff7', duration: 0 },
    { id: 'health_burst', name: 'Health Burst', color: '#ff9db3', accent: '#ffe6ed', duration: 0 },
    { id: 'slow_core', name: 'Slow Core', color: '#b8d2ff', accent: '#e9f1ff', duration: 0 },
    { id: 'speed_surge', name: 'Speed Surge', color: '#8effc8', accent: '#eafff5', duration: 0 },
    { id: 'rewind_shard', name: 'Rewind Shard', color: '#d2b7ff', accent: '#f4ecff', duration: 0 },
    { id: 'nuclear_bloom', name: 'Nuclear Bloom', color: '#ffe07b', accent: '#fff8db', duration: 0 },
    { id: 'emp_wave', name: 'EMP Wave', color: '#9cc6ff', accent: '#e7f0ff', duration: 0 },
    { id: 'chaos_storm', name: 'Chaos Storm', color: '#ffb98c', accent: '#fff0df', duration: 0 },
    { id: 'corrupt_signal', name: 'Corrupt Signal', color: '#a1ffbf', accent: '#e6ffef', duration: 0 },
    { id: 'size_glitch', name: 'Size Glitch', color: '#ffd7a1', accent: '#fff3e2', duration: 0 },
    { id: 'berserk_virus', name: 'Berserk Virus', color: '#ff9393', accent: '#ffe0e0', duration: 0 }
  ];
  const PICKUP_INDEX = PICKUP_TYPES.reduce((acc, pickup) => {
    acc[pickup.id] = pickup;
    return acc;
  }, {});

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const menuOverlay = document.getElementById('menuOverlay');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const blessingOverlay = document.getElementById('blessingOverlay');
  const blessingTitle = document.getElementById('blessingTitle');
  const blessingLead = document.getElementById('blessingLead');
  const blessingChoices = document.getElementById('blessingChoices');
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
  const teamText = document.getElementById('teamText');
  const leaderboardList = document.getElementById('leaderboardList');
  const gameOverLeaderboard = document.getElementById('gameOverLeaderboard');
  const leaderboardTitle = document.getElementById('leaderboardTitle');
  const gameOverLeaderboardTitle = document.getElementById('gameOverLeaderboardTitle');
  const teamModeToggle = document.getElementById('teamModeToggle');
  const teamCodeInput = document.getElementById('teamCodeInput');
  const teamCreateBtn = document.getElementById('teamCreateBtn');
  const teamStatusText = document.getElementById('teamStatusText');
  const controlDesktopBtn = document.getElementById('controlDesktopBtn');
  const controlMobileBtn = document.getElementById('controlMobileBtn');
  const mobileNote = document.getElementById('mobileNote');
  const mobileControls = document.getElementById('mobileControls');
  const mobileMovePad = document.getElementById('mobileMovePad');
  const mobileMoveStick = document.getElementById('mobileMoveStick');
  const mobileAttackBtn = document.getElementById('mobileAttackBtn');
  const mobileDashBtn = document.getElementById('mobileDashBtn');
  const mobileSpecialBtn = document.getElementById('mobileSpecialBtn');
  const mobileShiftBtn = document.getElementById('mobileShiftBtn');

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
    controlMode: 'desktop',
    leaderboard: [],
    lastRunScoreMode: 'solo',
    activeBossBlessingId: null,
    activeBossAbilityId: null,
    pendingBossRewardBoss: null,
    pendingRebirthBuffChoice: false,
    rebirthBuffChoices: [],
    rebirthCutscene: null,
    team: {
      enabled: false,
      roomId: '',
      playerId: '',
      connected: false,
      memberCount: 1,
      isLeader: false,
      leaderId: '',
      runActive: false,
      runData: null,
      syncInFlight: false,
      lobbyInFlight: false
    }
  };

  const input = {
    w: false,
    a: false,
    s: false,
    d: false,
    attackHeld: false
  };

  const mobileInput = {
    enabled: false,
    moveActive: false,
    movePointerId: null,
    moveX: 0,
    moveY: 0,
    attackPointerId: null,
    bound: false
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
  let cloneActors = [];
  let blackHoles = [];
  let archerSnares = [];
  let ghostAllies = [];
  let devHeroAllies = [];
  let devBossSlaves = [];
  let teamRemotePlayers = [];
  let playerHistory = [];
  let queuedPlayerBursts = [];

  let spawnTimer = 0;
  let bossHealOrbTimer = 0;
  let pickupSpawnTimer = 0;
  let teamSyncTimer = 0;
  let teamLobbyPollHandle = null;
  let lastFrameTime = performance.now();
  let enemyIdCounter = 1;
  let projectileIdCounter = 1;
  let ghostIdCounter = 1;

  const camera = {
    shakeTime: 0,
    shakePower: 0,
    shakeMaxTime: 0,
    x: 0,
    y: 0
  };

  const spriteLibrary = {
    players: {},
    enemies: {},
    bosses: {},
    projectiles: {},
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
      },
      wizardDragon: {
        scale: 0.62,
        frames: [
          'assets/sprites/players/wizard_dragon_top_0.svg',
          'assets/sprites/players/wizard_dragon_top_1.svg',
          'assets/sprites/players/wizard_dragon_top_2.svg'
        ]
      },
      arcaneDragon: {
        scale: 0.62,
        frames: [
          'assets/sprites/players/arcane_dragon_top_0.svg',
          'assets/sprites/players/arcane_dragon_top_1.svg',
          'assets/sprites/players/arcane_dragon_top_2.svg'
        ]
      },
      archer: {
        scale: 0.5,
        frames: [
          'assets/sprites/players/archer_idle_0.svg',
          'assets/sprites/players/archer_idle_1.svg',
          'assets/sprites/players/archer_attack.svg',
          'assets/sprites/players/archer_attack_draw.svg',
          'assets/sprites/players/archer_attack_release.svg'
        ]
      },
      paladin: {
        scale: 0.52,
        frames: [
          'assets/sprites/players/paladin_idle_0.svg',
          'assets/sprites/players/paladin_idle_1.svg',
          'assets/sprites/players/paladin_attack.svg'
        ]
      },
      arcane_mage: {
        scale: 0.52,
        frames: [
          'assets/sprites/players/arcane_mage_idle_0.svg',
          'assets/sprites/players/arcane_mage_idle_1.svg',
          'assets/sprites/players/arcane_mage_attack.svg'
        ]
      },
      vampire: {
        scale: 0.52,
        frames: [
          'assets/sprites/players/vampire_idle_0.svg',
          'assets/sprites/players/vampire_idle_1.svg',
          'assets/sprites/players/vampire_attack.svg'
        ]
      },
      sniper: {
        scale: 0.5,
        frames: [
          'assets/sprites/players/sniper_idle_0.svg',
          'assets/sprites/players/sniper_idle_1.svg',
          'assets/sprites/players/sniper_attack.svg',
          'assets/sprites/players/sniper_attack_draw.svg',
          'assets/sprites/players/sniper_attack_release.svg'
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
    bosses: {
      iron_tyrant: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/iron_tyrant_0.svg', 'assets/sprites/bosses/iron_tyrant_1.svg', 'assets/sprites/bosses/iron_tyrant_2.svg', 'assets/sprites/bosses/iron_tyrant_3.svg']
      },
      void_weaver: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/void_weaver_0.svg', 'assets/sprites/bosses/void_weaver_1.svg', 'assets/sprites/bosses/void_weaver_2.svg', 'assets/sprites/bosses/void_weaver_3.svg']
      },
      thorn_hydra: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/thorn_hydra_0.svg', 'assets/sprites/bosses/thorn_hydra_1.svg', 'assets/sprites/bosses/thorn_hydra_2.svg', 'assets/sprites/bosses/thorn_hydra_3.svg']
      },
      ember_colossus: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/ember_colossus_0.svg', 'assets/sprites/bosses/ember_colossus_1.svg', 'assets/sprites/bosses/ember_colossus_2.svg', 'assets/sprites/bosses/ember_colossus_3.svg']
      },
      frost_revenant: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/frost_revenant_0.svg', 'assets/sprites/bosses/frost_revenant_1.svg', 'assets/sprites/bosses/frost_revenant_2.svg', 'assets/sprites/bosses/frost_revenant_3.svg']
      },
      storm_juggernaut: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/storm_juggernaut_0.svg', 'assets/sprites/bosses/storm_juggernaut_1.svg', 'assets/sprites/bosses/storm_juggernaut_2.svg', 'assets/sprites/bosses/storm_juggernaut_3.svg']
      },
      sand_wyrm: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/sand_wyrm_0.svg', 'assets/sprites/bosses/sand_wyrm_1.svg', 'assets/sprites/bosses/sand_wyrm_2.svg', 'assets/sprites/bosses/sand_wyrm_3.svg']
      },
      plague_matriarch: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/plague_matriarch_0.svg', 'assets/sprites/bosses/plague_matriarch_1.svg', 'assets/sprites/bosses/plague_matriarch_2.svg', 'assets/sprites/bosses/plague_matriarch_3.svg']
      },
      abyssal_knight: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/abyssal_knight_0.svg', 'assets/sprites/bosses/abyssal_knight_1.svg', 'assets/sprites/bosses/abyssal_knight_2.svg', 'assets/sprites/bosses/abyssal_knight_3.svg']
      },
      sun_titan: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/sun_titan_0.svg', 'assets/sprites/bosses/sun_titan_1.svg', 'assets/sprites/bosses/sun_titan_2.svg', 'assets/sprites/bosses/sun_titan_3.svg']
      },
      moon_oracle: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/moon_oracle_0.svg', 'assets/sprites/bosses/moon_oracle_1.svg', 'assets/sprites/bosses/moon_oracle_2.svg', 'assets/sprites/bosses/moon_oracle_3.svg']
      },
      blood_harbinger: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/blood_harbinger_0.svg', 'assets/sprites/bosses/blood_harbinger_1.svg', 'assets/sprites/bosses/blood_harbinger_2.svg', 'assets/sprites/bosses/blood_harbinger_3.svg']
      },
      rune_guardian: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/rune_guardian_0.svg', 'assets/sprites/bosses/rune_guardian_1.svg', 'assets/sprites/bosses/rune_guardian_2.svg', 'assets/sprites/bosses/rune_guardian_3.svg']
      },
      thunder_seraph: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/thunder_seraph_0.svg', 'assets/sprites/bosses/thunder_seraph_1.svg', 'assets/sprites/bosses/thunder_seraph_2.svg', 'assets/sprites/bosses/thunder_seraph_3.svg']
      },
      bone_leviathan: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/bone_leviathan_0.svg', 'assets/sprites/bosses/bone_leviathan_1.svg', 'assets/sprites/bosses/bone_leviathan_2.svg', 'assets/sprites/bosses/bone_leviathan_3.svg']
      },
      magma_behemoth: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/magma_behemoth_0.svg', 'assets/sprites/bosses/magma_behemoth_1.svg', 'assets/sprites/bosses/magma_behemoth_2.svg', 'assets/sprites/bosses/magma_behemoth_3.svg']
      },
      chrono_reaper: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/chrono_reaper_0.svg', 'assets/sprites/bosses/chrono_reaper_1.svg', 'assets/sprites/bosses/chrono_reaper_2.svg', 'assets/sprites/bosses/chrono_reaper_3.svg']
      },
      crystal_overlord: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/crystal_overlord_0.svg', 'assets/sprites/bosses/crystal_overlord_1.svg', 'assets/sprites/bosses/crystal_overlord_2.svg', 'assets/sprites/bosses/crystal_overlord_3.svg']
      },
      venom_archon: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/venom_archon_0.svg', 'assets/sprites/bosses/venom_archon_1.svg', 'assets/sprites/bosses/venom_archon_2.svg', 'assets/sprites/bosses/venom_archon_3.svg']
      },
      iron_warden: {
        scale: 0.56,
        frames: ['assets/sprites/bosses/iron_warden_0.svg', 'assets/sprites/bosses/iron_warden_1.svg', 'assets/sprites/bosses/iron_warden_2.svg', 'assets/sprites/bosses/iron_warden_3.svg']
      }
    },
    projectiles: {
      archerArrow: {
        scale: 0.32,
        frames: [
          'assets/sprites/weapons/archer_arrow_0.svg',
          'assets/sprites/weapons/archer_arrow_1.svg',
          'assets/sprites/weapons/archer_arrow_2.svg'
        ]
      },
      archerCharged: {
        scale: 0.34,
        frames: [
          'assets/sprites/weapons/archer_charged_arrow_0.svg',
          'assets/sprites/weapons/archer_charged_arrow_1.svg',
          'assets/sprites/weapons/archer_charged_arrow_2.svg'
        ]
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
      },
      archerBow: {
        scale: 0.34,
        frames: [
          'assets/sprites/weapons/archer_bow_idle.svg',
          'assets/sprites/weapons/archer_bow_draw.svg',
          'assets/sprites/weapons/archer_bow_draw_full.svg',
          'assets/sprites/weapons/archer_bow_release.svg'
        ]
      },
      paladinOrbitSword: {
        scale: 0.42,
        path: 'assets/sprites/weapons/paladin_orbit_sword.svg'
      },
      arcaneMageStaff: {
        scale: 0.36,
        frames: [
          'assets/sprites/weapons/arcane_mage_staff_idle.svg',
          'assets/sprites/weapons/arcane_mage_staff_cast.svg'
        ]
      },
      vampireDagger: {
        scale: 0.34,
        path: 'assets/sprites/weapons/vampire_dagger_main.svg'
      },
      vampireDaggerOff: {
        scale: 0.34,
        path: 'assets/sprites/weapons/vampire_dagger_off.svg'
      },
      sniperRifle: {
        scale: 0.4,
        frames: [
          'assets/sprites/weapons/sniper_rifle_idle.svg',
          'assets/sprites/weapons/sniper_rifle_draw.svg',
          'assets/sprites/weapons/sniper_rifle_draw_full.svg',
          'assets/sprites/weapons/sniper_rifle_release.svg'
        ]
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

  function buildDragonPlayerFrames(palette) {
    return [0, 1, 2].map((frame) => createSpriteCanvas(34, 26, 3, (sctx, p) => {
      const wingLift = frame === 1 ? -2 : (frame === 2 ? 1 : 0);
      const foreWingLift = frame === 1 ? 1 : (frame === 2 ? -2 : 0);
      const jawOpen = frame === 2 ? 1 : 0;
      const tailSwing = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      const rearStep = frame === 1 ? 1 : 0;
      const frontStep = frame === 2 ? 1 : 0;

      // Back wing
      px(sctx, p, 3, 6 + wingLift, 11, 1, palette.outline);
      px(sctx, p, 2, 7 + wingLift, 13, 1, palette.outline);
      px(sctx, p, 2, 8 + wingLift, 14, 1, palette.outline);
      px(sctx, p, 1, 9 + wingLift, 14, 2, palette.outline);
      px(sctx, p, 2, 11 + wingLift, 12, 2, palette.outline);
      px(sctx, p, 3, 13 + wingLift, 10, 2, palette.outline);
      px(sctx, p, 4, 15 + wingLift, 7, 1, palette.outline);

      px(sctx, p, 4, 7 + wingLift, 9, 1, palette.wingDark);
      px(sctx, p, 3, 8 + wingLift, 11, 1, palette.wingMid);
      px(sctx, p, 2, 9 + wingLift, 11, 2, palette.wingMid);
      px(sctx, p, 3, 11 + wingLift, 9, 2, palette.wingLight);
      px(sctx, p, 4, 13 + wingLift, 7, 2, palette.wingLight);
      px(sctx, p, 5, 15 + wingLift, 5, 1, palette.wingHighlight);
      px(sctx, p, 5, 9 + wingLift, 1, 5, palette.wingVein);
      px(sctx, p, 7, 10 + wingLift, 1, 4, palette.wingVein);
      px(sctx, p, 9, 10 + wingLift, 1, 5, palette.wingVein);
      px(sctx, p, 11, 11 + wingLift, 1, 3, palette.wingVein);

      // Tail and tail fin
      px(sctx, p, 1 + tailSwing, 14, 7, 1, palette.outline);
      px(sctx, p, 0 + tailSwing, 15, 8, 2, palette.outline);
      px(sctx, p, 0 + tailSwing, 17, 7, 1, palette.outline);
      px(sctx, p, 1 + tailSwing, 15, 6, 2, palette.tailDark);
      px(sctx, p, 1 + tailSwing, 17, 5, 1, palette.tailMid);
      px(sctx, p, 4 + tailSwing, 15, 2, 1, palette.tailLight);
      px(sctx, p, 0 + tailSwing, 16, 1, 1, palette.spike);

      // Body mass
      px(sctx, p, 9, 9, 13, 1, palette.outline);
      px(sctx, p, 8, 10, 16, 1, palette.outline);
      px(sctx, p, 7, 11, 18, 1, palette.outline);
      px(sctx, p, 7, 12, 19, 6, palette.outline);
      px(sctx, p, 8, 18, 18, 3, palette.outline);
      px(sctx, p, 10, 21, 13, 2, palette.outline);

      px(sctx, p, 10, 10, 12, 1, palette.bodyHi);
      px(sctx, p, 9, 11, 15, 1, palette.bodyHi);
      px(sctx, p, 8, 12, 17, 3, palette.bodyMid);
      px(sctx, p, 9, 15, 16, 3, palette.bodyMid);
      px(sctx, p, 10, 18, 14, 2, palette.bodyLow);
      px(sctx, p, 12, 20, 10, 2, palette.bodyLow);
      px(sctx, p, 11, 12, 3, 6, palette.sideDark);

      // Belly
      px(sctx, p, 15, 12, 4, 8, palette.belly);
      px(sctx, p, 16, 12, 2, 8, palette.bellyLight);

      // Back spikes
      px(sctx, p, 11, 8, 1, 1, palette.outline);
      px(sctx, p, 11, 7, 1, 1, palette.spike);
      px(sctx, p, 14, 8, 1, 1, palette.outline);
      px(sctx, p, 14, 7, 1, 1, palette.spike);
      px(sctx, p, 17, 8, 1, 1, palette.outline);
      px(sctx, p, 17, 7, 1, 1, palette.spike);
      px(sctx, p, 20, 8, 1, 1, palette.outline);
      px(sctx, p, 20, 7, 1, 1, palette.spike);

      // Head and neck
      px(sctx, p, 21, 8, 7, 1, palette.outline);
      px(sctx, p, 20, 9, 9, 1, palette.outline);
      px(sctx, p, 20, 10, 10, 4, palette.outline);
      px(sctx, p, 21, 14, 9, 2, palette.outline);
      px(sctx, p, 22, 16, 7, 1, palette.outline);

      px(sctx, p, 22, 9, 5, 1, palette.headHi);
      px(sctx, p, 21, 10, 8, 3, palette.headMid);
      px(sctx, p, 22, 13, 7, 2, palette.headLow);
      px(sctx, p, 23, 15, 5, 1, palette.headLow);

      // Snout + jaw animation
      if (jawOpen) {
        px(sctx, p, 29, 10, 4, 1, palette.outline);
        px(sctx, p, 29, 11, 5, 1, palette.outline);
        px(sctx, p, 30, 12, 4, 2, palette.outline);
        px(sctx, p, 29, 14, 4, 1, palette.outline);
        px(sctx, p, 30, 10, 2, 1, palette.snoutHi);
        px(sctx, p, 30, 11, 3, 1, palette.snoutMid);
        px(sctx, p, 31, 12, 2, 1, palette.mouthGlow);
        px(sctx, p, 30, 13, 2, 1, palette.snoutLow);
      } else {
        px(sctx, p, 29, 10, 4, 1, palette.outline);
        px(sctx, p, 29, 11, 5, 2, palette.outline);
        px(sctx, p, 30, 13, 3, 1, palette.outline);
        px(sctx, p, 30, 10, 2, 1, palette.snoutHi);
        px(sctx, p, 30, 11, 3, 1, palette.snoutMid);
        px(sctx, p, 30, 12, 2, 1, palette.snoutLow);
      }

      // Horns + eye
      px(sctx, p, 24, 7, 1, 1, palette.outline);
      px(sctx, p, 24, 6, 1, 1, palette.horn);
      px(sctx, p, 26, 7, 1, 1, palette.outline);
      px(sctx, p, 26, 6, 1, 1, palette.horn);
      px(sctx, p, 27, 10, 1, 1, palette.eyeGlow);
      px(sctx, p, 28, 10, 1, 1, palette.eyeCore);

      // Front wing
      px(sctx, p, 13, 5 + foreWingLift, 12, 1, palette.outline);
      px(sctx, p, 12, 6 + foreWingLift, 14, 1, palette.outline);
      px(sctx, p, 12, 7 + foreWingLift, 15, 2, palette.outline);
      px(sctx, p, 13, 9 + foreWingLift, 14, 2, palette.outline);
      px(sctx, p, 14, 11 + foreWingLift, 11, 2, palette.outline);
      px(sctx, p, 15, 13 + foreWingLift, 8, 1, palette.outline);

      px(sctx, p, 14, 6 + foreWingLift, 10, 1, palette.wingDark);
      px(sctx, p, 13, 7 + foreWingLift, 12, 2, palette.wingMid);
      px(sctx, p, 14, 9 + foreWingLift, 11, 2, palette.wingLight);
      px(sctx, p, 15, 11 + foreWingLift, 8, 2, palette.wingLight);
      px(sctx, p, 16, 13 + foreWingLift, 6, 1, palette.wingHighlight);
      px(sctx, p, 16, 7 + foreWingLift, 1, 6, palette.wingVein);
      px(sctx, p, 18, 7 + foreWingLift, 1, 6, palette.wingVein);
      px(sctx, p, 20, 8 + foreWingLift, 1, 5, palette.wingVein);
      px(sctx, p, 22, 9 + foreWingLift, 1, 3, palette.wingVein);

      // Legs and claws
      px(sctx, p, 11, 18 + rearStep, 4, 1, palette.outline);
      px(sctx, p, 10, 19 + rearStep, 5, 2, palette.outline);
      px(sctx, p, 10, 21 + rearStep, 4, 1, palette.outline);
      px(sctx, p, 11, 19 + rearStep, 3, 2, palette.legMid);
      px(sctx, p, 11, 21 + rearStep, 2, 1, palette.legLow);
      px(sctx, p, 10, 22 + rearStep, 1, 1, palette.claw);
      px(sctx, p, 12, 22 + rearStep, 1, 1, palette.claw);

      px(sctx, p, 19, 18 + frontStep, 4, 1, palette.outline);
      px(sctx, p, 19, 19 + frontStep, 5, 2, palette.outline);
      px(sctx, p, 20, 21 + frontStep, 4, 1, palette.outline);
      px(sctx, p, 20, 19 + frontStep, 3, 2, palette.legMid);
      px(sctx, p, 21, 21 + frontStep, 2, 1, palette.legLow);
      px(sctx, p, 22, 22 + frontStep, 1, 1, palette.claw);
      px(sctx, p, 24, 22 + frontStep, 1, 1, palette.claw);

      // Arcane variant gets subtle glowing runes on scales.
      if (palette.rune) {
        px(sctx, p, 12, 13, 1, 1, palette.rune);
        px(sctx, p, 18, 15, 1, 1, palette.rune);
        px(sctx, p, 23, 12, 1, 1, palette.rune);
      }
    }));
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

    spriteLibrary.players.rogueGhost = [0, 1, 2].map((frame) => createSpriteCanvas(16, 19, 3, (sctx, p) => {
      const floatY = frame === 1 ? -1 : (frame === 2 ? 1 : 0);
      const veilShift = frame === 2 ? 1 : 0;
      const flare = frame === 1 ? '#f8fdff' : '#e8f5ff';
      const core = frame === 2 ? '#b9ddff' : '#cde8ff';
      const deep = '#5479a8';
      const hood = '#2b425f';

      // Hood and head
      px(sctx, p, 5, 1 + floatY, 6, 1, hood);
      px(sctx, p, 4, 2 + floatY, 8, 1, '#3b5878');
      px(sctx, p, 3, 3 + floatY, 10, 3, '#4f6f93');
      px(sctx, p, 4, 6 + floatY, 8, 2, core);
      px(sctx, p, 5, 6 + floatY, 2, 1, flare);
      px(sctx, p, 9, 6 + floatY, 2, 1, flare);
      px(sctx, p, 7, 7 + floatY, 2, 1, '#ffffff');

      // Ghost veil/body
      px(sctx, p, 3 + veilShift, 8 + floatY, 10, 6, '#7ea6d2');
      px(sctx, p, 4 + veilShift, 9 + floatY, 8, 5, '#a5c5e6');
      px(sctx, p, 5 + veilShift, 10 + floatY, 6, 4, '#c4ddf2');
      px(sctx, p, 2 + veilShift, 9 + floatY, 1, 5, deep);
      px(sctx, p, 13 + veilShift, 9 + floatY, 1, 5, deep);

      // Torn wisp tail
      px(sctx, p, 3 + veilShift, 14 + floatY, 2, 2, '#6f94bf');
      px(sctx, p, 6 + veilShift, 14 + floatY, 2, 3, '#8fb2d8');
      px(sctx, p, 9 + veilShift, 14 + floatY, 2, 2, '#a9c8e6');
      px(sctx, p, 12 + veilShift, 14 + floatY, 1, 2, '#6f94bf');
      px(sctx, p, 4 + veilShift, 16 + floatY, 1, 1, '#d7ebff');
      px(sctx, p, 8 + veilShift, 17 + floatY, 1, 1, '#d7ebff');
      px(sctx, p, 11 + veilShift, 16 + floatY, 1, 1, '#d7ebff');

      // Floating side wisps
      px(sctx, p, 1, 10 + floatY, 2, 1, '#b9d8f4');
      px(sctx, p, 13, 11 + floatY, 2, 1, '#b9d8f4');
      if (frame === 1) {
        px(sctx, p, 0, 9 + floatY, 1, 1, '#e3f0ff');
        px(sctx, p, 15, 10 + floatY, 1, 1, '#e3f0ff');
      } else if (frame === 2) {
        px(sctx, p, 1, 12 + floatY, 1, 1, '#e3f0ff');
        px(sctx, p, 14, 9 + floatY, 1, 1, '#e3f0ff');
      }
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

    spriteLibrary.players.archer = [0, 1, 2].map((frame) => createSpriteCanvas(16, 19, 3, (sctx, p) => {
      const stride = frame === 1 ? 1 : 0;
      const attackPose = frame === 2;
      const lean = attackPose ? 1 : 0;

      px(sctx, p, 5, 1, 6, 1, '#3f522d');
      px(sctx, p, 4, 2, 8, 2, '#4c6b36');
      px(sctx, p, 5, 4, 6, 3, '#f3d3a8');
      px(sctx, p, 4 + lean, 7, 8, 7, '#6f944f');
      px(sctx, p, 3 + lean, 8, 1, 6, '#5a7a40');
      px(sctx, p, 12 + lean, 8, 1, 6, '#5a7a40');
      px(sctx, p, 5 + lean, 14 + stride, 2, 4, '#2d4120');
      px(sctx, p, 9 + lean, 14 + (1 - stride), 2, 4, '#2d4120');
      px(sctx, p, 4 + lean, 9, 1, 5, '#dceec7');
      if (attackPose) {
        px(sctx, p, 12, 9, 2, 5, '#e9f6d8');
      }
    }));

    spriteLibrary.players.god = [0, 1, 2].map((frame) => createSpriteCanvas(20, 24, 3, (sctx, p) => {
      const float = frame === 1 ? -1 : (frame === 2 ? 1 : 0);
      const attackPose = frame === 2;
      const wingSpread = attackPose ? 2 : (frame === 1 ? 1 : 0);
      const crownLift = frame === 1 ? -1 : 0;
      const tailShift = attackPose ? 1 : 0;

      // Halo and crown spikes.
      px(sctx, p, 8, 0 + crownLift, 4, 1, '#fff8dc');
      px(sctx, p, 7, 1 + crownLift, 6, 1, '#ffe6aa');
      px(sctx, p, 6, 2 + crownLift, 8, 1, '#d7ae59');
      px(sctx, p, 5, 3 + crownLift, 10, 1, '#6f4f1f');
      px(sctx, p, 4, 2 + crownLift, 1, 2, '#ffeec2');
      px(sctx, p, 15, 2 + crownLift, 1, 2, '#ffeec2');
      px(sctx, p, 6, 0 + crownLift, 1, 1, '#fffdf1');
      px(sctx, p, 13, 0 + crownLift, 1, 1, '#fffdf1');

      // Left wing.
      px(sctx, p, 2 - wingSpread, 7 + float, 4 + wingSpread, 2, '#f3ddb1');
      px(sctx, p, 1 - wingSpread, 9 + float, 5 + wingSpread, 3, '#d8b575');
      px(sctx, p, 1 - wingSpread, 12 + float, 4 + wingSpread, 3, '#9f742f');
      px(sctx, p, 3 - wingSpread, 15 + float, 2 + wingSpread, 2, '#f7e4bd');

      // Right wing.
      px(sctx, p, 14, 7 + float, 4 + wingSpread, 2, '#f3ddb1');
      px(sctx, p, 14, 9 + float, 5 + wingSpread, 3, '#d8b575');
      px(sctx, p, 15, 12 + float, 4 + wingSpread, 3, '#9f742f');
      px(sctx, p, 15, 15 + float, 2 + wingSpread, 2, '#f7e4bd');

      // Core crystal body (non-wizard silhouette).
      px(sctx, p, 8, 4 + float, 4, 2, '#d8efff');
      px(sctx, p, 7, 6 + float, 6, 2, '#9dd1ff');
      px(sctx, p, 6, 8 + float, 8, 3, '#6a9ad6');
      px(sctx, p, 7, 9 + float, 6, 3, '#eff9ff');
      px(sctx, p, 8, 10 + float, 4, 2, '#ffffff');
      px(sctx, p, 7, 11 + float, 6, 2, '#c2e0ff');
      px(sctx, p, 6, 13 + float, 8, 3, '#c99746');
      px(sctx, p, 7, 14 + float, 6, 3, '#f4d287');
      px(sctx, p, 8, 15 + float, 4, 2, '#fff0cd');
      px(sctx, p, 5, 8 + float, 1, 4, '#734f1f');
      px(sctx, p, 14, 8 + float, 1, 4, '#734f1f');

      // Floating tail mantle.
      px(sctx, p, 7 + tailShift, 18 + float, 6, 2, '#8f6327');
      px(sctx, p, 6 + tailShift, 19 + float, 8, 2, '#b7853a');
      px(sctx, p, 7 + tailShift, 20 + float, 6, 2, '#f5ce7f');
      px(sctx, p, 8 + tailShift, 22 + float, 4, 1, '#fff1c9');

      // Orbit sparks.
      px(sctx, p, 4, 6 + float, 1, 1, '#fff7dd');
      px(sctx, p, 15, 7 + float, 1, 1, '#fff7dd');
      px(sctx, p, 3, 12 + float, 1, 1, '#ffe39c');
      px(sctx, p, 16, 13 + float, 1, 1, '#ffe39c');
      if (attackPose) {
        px(sctx, p, 2, 9 + float, 1, 1, '#fffdf1');
        px(sctx, p, 17, 10 + float, 1, 1, '#fffdf1');
        px(sctx, p, 4, 17 + float, 1, 1, '#fffdf1');
        px(sctx, p, 15, 18 + float, 1, 1, '#fffdf1');
      }
    }));

    const buildRebirthReskinFrames = (baseFrames, theme) => (baseFrames || []).map((frame, index) => {
      const skinned = tintSpriteFrame(frame, theme.tint, theme.accent);
      const tctx = skinned.getContext('2d');
      const w = skinned.width;
      const h = skinned.height;
      const cx = Math.round(w * 0.5);
      const cy = Math.round(h * 0.52);
      tctx.imageSmoothingEnabled = false;
      tctx.globalAlpha = 0.92;
      tctx.fillStyle = theme.glyph || theme.accent;

      if (theme.id === 'paladin') {
        tctx.fillRect(cx - 1, cy - 10, 3, 12);
        tctx.fillRect(cx - 5, cy - 6, 11, 3);
        tctx.fillRect(cx - 8, cy - 15, 3, 5);
        tctx.fillRect(cx + 6, cy - 15, 3, 5);
      } else if (theme.id === 'arcane_mage') {
        tctx.fillRect(cx - 2, cy - 11, 5, 2);
        tctx.fillRect(cx - 6, cy - 7, 2, 2);
        tctx.fillRect(cx + 4, cy - 7, 2, 2);
        tctx.fillRect(cx - 2, cy - 3, 5, 2);
        tctx.fillRect(cx - 4, cy + 1, 2, 2);
        tctx.fillRect(cx + 2, cy + 1, 2, 2);
      } else if (theme.id === 'vampire') {
        tctx.fillRect(cx - 5, cy - 9, 3, 2);
        tctx.fillRect(cx + 2, cy - 9, 3, 2);
        tctx.fillRect(cx - 4, cy - 1, 2, 4);
        tctx.fillRect(cx + 2, cy - 1, 2, 4);
        tctx.fillRect(cx - 1, cy + 2, 2, 3);
      } else if (theme.id === 'sniper') {
        tctx.fillRect(cx - 8, cy - 10, 16, 3);
        tctx.fillRect(cx - 9, cy - 4, 3, 2);
        tctx.fillRect(cx + 6, cy - 4, 3, 2);
        tctx.fillRect(cx - 1, cy - 6, 3, 7);
      }

      if (index === 2) {
        tctx.globalAlpha = 0.7;
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(cx - 2, cy - 14, 5, 3);
      }
      tctx.globalAlpha = 1;
      return skinned;
    });

    spriteLibrary.players.paladin = buildRebirthReskinFrames(spriteLibrary.players.knight, {
      id: 'paladin',
      tint: '#f0c980',
      accent: '#fff0ca',
      glyph: '#fff7df'
    });
    spriteLibrary.players.arcane_mage = buildRebirthReskinFrames(spriteLibrary.players.wizard, {
      id: 'arcane_mage',
      tint: '#9eb7ff',
      accent: '#e8f0ff',
      glyph: '#ccf4ff'
    });
    spriteLibrary.players.vampire = buildRebirthReskinFrames(spriteLibrary.players.rogue, {
      id: 'vampire',
      tint: '#c45c74',
      accent: '#ffd6e2',
      glyph: '#ffe6ef'
    });
    spriteLibrary.players.sniper = buildRebirthReskinFrames(spriteLibrary.players.archer, {
      id: 'sniper',
      tint: '#94c56a',
      accent: '#ebffd8',
      glyph: '#f4ffe7'
    });

    spriteLibrary.players.wizardDragon = buildDragonPlayerFrames({
      outline: '#2f1208',
      bodyHi: '#ef7b3d',
      bodyMid: '#c24c22',
      bodyLow: '#8a3015',
      sideDark: '#6d250f',
      belly: '#ffd3ad',
      bellyLight: '#ffe7cb',
      wingDark: '#9a3415',
      wingMid: '#cf4f25',
      wingLight: '#f57f45',
      wingHighlight: '#ffb173',
      wingVein: '#ffd2a1',
      tailDark: '#aa3c1b',
      tailMid: '#d55b2a',
      tailLight: '#f89456',
      spike: '#ffd19f',
      headHi: '#ff9d5f',
      headMid: '#cf5225',
      headLow: '#9d3b19',
      snoutHi: '#ffd8b8',
      snoutMid: '#f5b482',
      snoutLow: '#cf7a43',
      horn: '#fff0d8',
      eyeGlow: '#fff6cf',
      eyeCore: '#8c2a11',
      mouthGlow: '#ffb26a',
      legMid: '#8f3418',
      legLow: '#6b240f',
      claw: '#fff4e4'
    });

    spriteLibrary.players.arcaneDragon = buildDragonPlayerFrames({
      outline: '#0d1842',
      bodyHi: '#8db3ff',
      bodyMid: '#4b70d6',
      bodyLow: '#2d4aa1',
      sideDark: '#203982',
      belly: '#dbe7ff',
      bellyLight: '#f0f6ff',
      wingDark: '#3558bf',
      wingMid: '#5f84f0',
      wingLight: '#87a8ff',
      wingHighlight: '#bdd2ff',
      wingVein: '#e2edff',
      tailDark: '#355bc8',
      tailMid: '#5d83f0',
      tailLight: '#90b0ff',
      spike: '#d8e7ff',
      headHi: '#b9ceff',
      headMid: '#678be8',
      headLow: '#3f60bc',
      snoutHi: '#f2f7ff',
      snoutMid: '#ccdafe',
      snoutLow: '#96b3f8',
      horn: '#f3f7ff',
      eyeGlow: '#f8fcff',
      eyeCore: '#89f4ff',
      mouthGlow: '#bceeff',
      legMid: '#3f60bc',
      legLow: '#2a448f',
      claw: '#f2f8ff',
      rune: '#95ecff'
    });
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
    spriteLibrary.weapons.knightSword = createSpriteCanvas(24, 10, 3, (sctx, p) => {
      // Pommel + grip
      px(sctx, p, 0, 4, 1, 2, '#6b4729');
      px(sctx, p, 1, 3, 1, 4, '#b58a58');
      px(sctx, p, 2, 3, 3, 4, '#7d5734');
      px(sctx, p, 3, 3, 1, 4, '#9b6f42');
      px(sctx, p, 4, 4, 1, 2, '#d4be8f');

      // Crossguard
      px(sctx, p, 5, 2, 2, 6, '#b99963');
      px(sctx, p, 4, 3, 1, 1, '#d6bc84');
      px(sctx, p, 4, 6, 1, 1, '#8f6f43');
      px(sctx, p, 7, 3, 1, 4, '#8f6f43');

      // Blade body
      px(sctx, p, 8, 4, 12, 2, '#d8e3f3');
      px(sctx, p, 8, 3, 11, 1, '#f5f9ff');
      px(sctx, p, 8, 6, 11, 1, '#adbdd4');
      px(sctx, p, 10, 4, 8, 1, '#eef4ff');
      px(sctx, p, 10, 5, 8, 1, '#c5d2e6');

      // Taper + tip
      px(sctx, p, 20, 3, 2, 4, '#e9f1ff');
      px(sctx, p, 22, 4, 1, 2, '#ffffff');
      px(sctx, p, 19, 2, 1, 1, '#97a9c4');
      px(sctx, p, 19, 7, 1, 1, '#8b9bb4');
    });

    spriteLibrary.weapons.paladinOrbitSword = createSpriteCanvas(26, 12, 3, (sctx, p) => {
      // Pommel + hallowed grip
      px(sctx, p, 0, 5, 1, 2, '#9a6f35');
      px(sctx, p, 1, 4, 1, 4, '#f5d58d');
      px(sctx, p, 2, 4, 3, 4, '#8f6330');
      px(sctx, p, 3, 4, 1, 4, '#bf8b4e');
      px(sctx, p, 5, 4, 1, 4, '#f3e6c1');

      // Winged guard
      px(sctx, p, 6, 2, 2, 8, '#d6b16f');
      px(sctx, p, 7, 3, 1, 6, '#f0d59f');
      px(sctx, p, 5, 3, 1, 1, '#f6dca8');
      px(sctx, p, 5, 8, 1, 1, '#b58a53');
      px(sctx, p, 8, 4, 1, 4, '#9d7947');

      // Blessed blade
      px(sctx, p, 9, 5, 13, 2, '#e9f2ff');
      px(sctx, p, 9, 4, 12, 1, '#ffffff');
      px(sctx, p, 9, 7, 12, 1, '#b7c7dd');
      px(sctx, p, 11, 5, 9, 1, '#f8fbff');
      px(sctx, p, 11, 6, 9, 1, '#cfdbed');

      // Tip + aura glint
      px(sctx, p, 22, 4, 2, 4, '#f0f7ff');
      px(sctx, p, 24, 5, 1, 2, '#ffffff');
      px(sctx, p, 23, 3, 1, 1, '#fff4d6');
      px(sctx, p, 23, 8, 1, 1, '#d5e3ff');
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

    spriteLibrary.weapons.archerBow = [0, 1].map((frame) => createSpriteCanvas(12, 12, 3, (sctx, p) => {
      const drawTension = frame === 1;
      px(sctx, p, 1, 1, 2, 10, '#9a6c3d');
      px(sctx, p, 3, 0, 2, 2, '#b28352');
      px(sctx, p, 3, 10, 2, 2, '#b28352');
      px(sctx, p, 5, 1, 2, 10, '#684728');
      px(sctx, p, 8, 2, 1, 8, '#eaf7d8');
      if (drawTension) {
        px(sctx, p, 6, 5, 5, 1, '#f7ffe7');
        px(sctx, p, 10, 4, 1, 3, '#d1f1ae');
      }
    }));

    spriteLibrary.weapons.arcaneMageStaff = spriteLibrary.weapons.wizardStaff.map((frame) =>
      tintSpriteFrame(frame, '#7da9ff', '#e5f2ff')
    );
    spriteLibrary.weapons.vampireDagger = tintSpriteFrame(spriteLibrary.weapons.rogueDagger, '#c56e8a', '#ffe4ef');
    spriteLibrary.weapons.vampireDaggerOff = tintSpriteFrame(spriteLibrary.weapons.rogueDaggerOff, '#b85c7a', '#ffddec');
    spriteLibrary.weapons.sniperRifle = spriteLibrary.weapons.archerBow.map((frame) =>
      tintSpriteFrame(frame, '#7f9f65', '#f3ffd8')
    );
  }

  function buildProjectileThemeSprites(core, edge, glow) {
    return [0, 1, 2].map((frame) => createSpriteCanvas(12, 12, 2, (sctx, p) => {
      const flare = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      const blink = frame === 2 ? '#ffffff' : edge;
      px(sctx, p, 5, 0 + (flare > 0 ? 0 : 1), 2, 2, glow);
      px(sctx, p, 4, 2, 4, 2, edge);
      px(sctx, p, 2, 4, 8, 4, core);
      px(sctx, p, 4, 8, 4, 2, edge);
      px(sctx, p, 5, 10 + (flare < 0 ? -1 : 0), 2, 2, glow);
      px(sctx, p, 0 + (flare > 0 ? 1 : 0), 5, 2, 2, glow);
      px(sctx, p, 10 + (flare < 0 ? -1 : 0), 5, 2, 2, glow);
      px(sctx, p, 4, 4, 4, 4, blink);
      px(sctx, p, 5, 5, 2, 2, '#ffffff');
    }));
  }

  function buildRogueGhostOrbSprites() {
    return [0, 1, 2, 3].map((frame) => createSpriteCanvas(16, 16, 2, (sctx, p) => {
      const swayX = frame === 1 ? 1 : (frame === 3 ? -1 : 0);
      const swayY = frame === 2 ? 1 : (frame === 0 ? -1 : 0);
      const rim = frame % 2 === 0 ? '#c6e9ff' : '#d8f4ff';
      const core = frame % 2 === 0 ? '#ecfbff' : '#ffffff';
      const deep = '#79a6c6';

      // Broken outer ring
      px(sctx, p, 6 + swayX, 1 + swayY, 4, 1, rim);
      px(sctx, p, 4 + swayX, 2 + swayY, 2, 1, rim);
      px(sctx, p, 10 + swayX, 2 + swayY, 2, 1, rim);
      px(sctx, p, 2 + swayX, 6 + swayY, 1, 4, rim);
      px(sctx, p, 13 + swayX, 6 + swayY, 1, 4, rim);
      px(sctx, p, 4 + swayX, 12 + swayY, 2, 1, rim);
      px(sctx, p, 10 + swayX, 12 + swayY, 2, 1, rim);
      px(sctx, p, 6 + swayX, 13 + swayY, 4, 1, rim);

      // Core and halo
      px(sctx, p, 5 + swayX, 4 + swayY, 6, 6, deep);
      px(sctx, p, 6 + swayX, 5 + swayY, 4, 4, core);
      px(sctx, p, 7 + swayX, 6 + swayY, 2, 2, '#ffffff');

      // Wisps that rotate per frame
      if (frame === 0) {
        px(sctx, p, 1, 4, 2, 1, '#e8f9ff');
        px(sctx, p, 13, 11, 2, 1, '#e8f9ff');
      } else if (frame === 1) {
        px(sctx, p, 2, 11, 2, 1, '#e8f9ff');
        px(sctx, p, 12, 4, 2, 1, '#e8f9ff');
      } else if (frame === 2) {
        px(sctx, p, 3, 13, 2, 1, '#e8f9ff');
        px(sctx, p, 11, 2, 2, 1, '#e8f9ff');
      } else {
        px(sctx, p, 1, 8, 2, 1, '#e8f9ff');
        px(sctx, p, 13, 7, 2, 1, '#e8f9ff');
      }
    }));
  }

  function buildDragonFireStreamSprites() {
    return [0, 1, 2].map((frame) => createSpriteCanvas(28, 22, 2, (sctx, p) => {
      const sway = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      const headShift = frame === 2 ? -1 : 0;

      const white = '#fff6e8';
      const pale = frame === 1 ? '#ffe6bb' : '#ffd99c';
      const mid = frame === 2 ? '#ffb35a' : '#ff9f46';
      const hot = frame === 1 ? '#ff7b30' : '#ff6b2a';
      const deep = '#cf431d';
      const ember = '#8f2b13';

      // Forward flame head
      px(sctx, p, 12 + sway, 1 + headShift, 4, 1, white);
      px(sctx, p, 11 + sway, 2 + headShift, 6, 1, pale);
      px(sctx, p, 10 + sway, 3 + headShift, 8, 2, mid);
      px(sctx, p, 9 + sway, 5 + headShift, 10, 2, hot);
      px(sctx, p, 10 + sway, 7 + headShift, 8, 1, mid);

      // Mid-body turbulence
      px(sctx, p, 8 + sway, 8, 12, 2, hot);
      px(sctx, p, 7 + sway, 10, 14, 2, deep);
      px(sctx, p, 6 + sway, 12, 16, 2, hot);
      px(sctx, p, 7 + sway, 14, 14, 2, mid);
      px(sctx, p, 8 + sway, 16, 12, 2, hot);
      px(sctx, p, 9 + sway, 18, 10, 2, ember);

      // Bright spine + side tongues
      px(sctx, p, 13 + sway, 4 + headShift, 2, 12, white);
      px(sctx, p, 10 + sway, 9, 2, 3, '#ff8f3f');
      px(sctx, p, 16 + sway, 9, 2, 3, '#ff8f3f');
      px(sctx, p, 9 + sway, 13, 2, 2, '#ff6e2e');
      px(sctx, p, 17 + sway, 13, 2, 2, '#ff6e2e');
      px(sctx, p, 11 + sway, 17, 2, 2, '#ffbe72');
      px(sctx, p, 15 + sway, 17, 2, 2, '#ffbe72');
    }));
  }

  function buildDragonLightningStreamSprites() {
    return [0, 1, 2].map((frame) => createSpriteCanvas(20, 20, 2, (sctx, p) => {
      const jitter = frame === 1 ? 1 : (frame === 2 ? -1 : 0);
      const core = '#ffffff';
      const glow = frame === 2 ? '#d7e6ff' : '#c6dbff';
      const edge = frame === 1 ? '#8ab0ff' : '#6e99ff';
      const deep = '#3f67d4';

      // Pixel zig-zag bolt core
      px(sctx, p, 9 + jitter, 1, 2, 2, core);
      px(sctx, p, 8 + jitter, 3, 3, 2, glow);
      px(sctx, p, 10 + jitter, 5, 2, 2, edge);
      px(sctx, p, 7 + jitter, 7, 2, 2, edge);
      px(sctx, p, 9 + jitter, 9, 3, 2, glow);
      px(sctx, p, 11 + jitter, 11, 2, 2, edge);
      px(sctx, p, 8 + jitter, 13, 2, 2, edge);
      px(sctx, p, 10 + jitter, 15, 3, 2, glow);
      px(sctx, p, 9 + jitter, 17, 2, 2, core);

      px(sctx, p, 8 + jitter, 4, 1, 2, deep);
      px(sctx, p, 12 + jitter, 10, 1, 2, deep);
      px(sctx, p, 7 + jitter, 12, 1, 2, deep);
      px(sctx, p, 12 + jitter, 14, 1, 2, deep);
      px(sctx, p, 5 + jitter, 8, 2, 1, '#9fc0ff');
      px(sctx, p, 13 + jitter, 8, 2, 1, '#9fc0ff');
    }));
  }

  function buildProjectileSprites() {
    const palettes = {
      hero: ['#f0f8ff', '#9fe7ff', '#4ab4ff'],
      enemy: ['#ffd7cf', '#ff9f8a', '#ff6b5a'],
      arcane: ['#c9ebff', '#7dd0ff', '#568dff'],
      void: ['#f3e9ff', '#c6a8ff', '#7868ff'],
      venom: ['#e9ffe3', '#9bffad', '#4fc06e'],
      storm: ['#ecf5ff', '#9ac6ff', '#5f87ff'],
      solar: ['#fff2db', '#ffd58d', '#ff9f53'],
      blood: ['#ffe8ef', '#ff9db4', '#d04f72'],
      sand: ['#fff3dc', '#f2cb8a', '#c09156'],
      metal: ['#f4f7ff', '#c2cee1', '#7f8aa0'],
      bone: ['#fffaf1', '#ddd4c4', '#a99f90'],
      archerArrow: ['#f6ffe8', '#d6f6af', '#8fb95c'],
      archerCharged: ['#f8ffe9', '#ecffd0', '#bbef76'],
      dragonFire: ['#fff5e8', '#ffc483', '#ff7a34'],
      dragonLightning: ['#f5f8ff', '#c4d6ff', '#6f96ff']
    };
    Object.entries(palettes).forEach(([id, colors]) => {
      spriteLibrary.projectiles[id] = buildProjectileThemeSprites(colors[1], colors[0], colors[2]);
    });
    spriteLibrary.projectiles.rogueGhost = buildRogueGhostOrbSprites();
    spriteLibrary.projectiles.dragonFire = buildDragonFireStreamSprites();
    spriteLibrary.projectiles.dragonLightning = buildDragonLightningStreamSprites();
  }

  function buildSprites() {
    buildPlayerSprites();
    buildEnemySprites();
    buildBossSprites();
    buildProjectileSprites();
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
    if (loaded.weapons.archerBow && loaded.weapons.archerBow.length) {
      spriteLibrary.weapons.archerBow = loaded.weapons.archerBow;
    }
    if (loaded.weapons.paladinOrbitSword) {
      spriteLibrary.weapons.paladinOrbitSword = loaded.weapons.paladinOrbitSword;
    }
    if (loaded.weapons.arcaneMageStaff && loaded.weapons.arcaneMageStaff.length) {
      spriteLibrary.weapons.arcaneMageStaff = loaded.weapons.arcaneMageStaff;
    }
    if (loaded.weapons.vampireDagger) {
      spriteLibrary.weapons.vampireDagger = loaded.weapons.vampireDagger;
    }
    if (loaded.weapons.vampireDaggerOff) {
      spriteLibrary.weapons.vampireDaggerOff = loaded.weapons.vampireDaggerOff;
    }
    if (loaded.weapons.sniperRifle && loaded.weapons.sniperRifle.length) {
      spriteLibrary.weapons.sniperRifle = loaded.weapons.sniperRifle;
    }

    Object.entries(loaded.projectiles || {}).forEach(([id, frames]) => {
      if (frames && frames.length) {
        spriteLibrary.projectiles[id] = frames;
      }
    });

    const styleSets = loaded.bosses || {};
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
      bosses: {},
      weapons: {},
      projectiles: {}
    };

    const playerEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.players);
    await Promise.all(playerEntries.map(async([id, def]) => {
      loaded.players[id] = await loadFrameSet(def.frames, def.scale);
    }));

    const enemyEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.enemies);
    await Promise.all(enemyEntries.map(async([id, def]) => {
      loaded.enemies[id] = await loadFrameSet(def.frames, def.scale);
    }));

    const bossStyleEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.bosses);
    await Promise.all(bossStyleEntries.map(async([style, def]) => {
      loaded.bosses[style] = await loadFrameSet(def.frames, def.scale);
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
    loaded.weapons.archerBow = await loadFrameSet(
      EXTERNAL_SPRITE_MANIFEST.weapons.archerBow.frames,
      EXTERNAL_SPRITE_MANIFEST.weapons.archerBow.scale
    );
    const paladinOrbitSwordFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.paladinOrbitSword.path], EXTERNAL_SPRITE_MANIFEST.weapons.paladinOrbitSword.scale);
    loaded.weapons.paladinOrbitSword = paladinOrbitSwordFrame[0] || null;
    loaded.weapons.arcaneMageStaff = await loadFrameSet(
      EXTERNAL_SPRITE_MANIFEST.weapons.arcaneMageStaff.frames,
      EXTERNAL_SPRITE_MANIFEST.weapons.arcaneMageStaff.scale
    );
    const vampireDaggerFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.vampireDagger.path], EXTERNAL_SPRITE_MANIFEST.weapons.vampireDagger.scale);
    loaded.weapons.vampireDagger = vampireDaggerFrame[0] || null;
    const vampireDaggerOffFrame = await loadFrameSet([EXTERNAL_SPRITE_MANIFEST.weapons.vampireDaggerOff.path], EXTERNAL_SPRITE_MANIFEST.weapons.vampireDaggerOff.scale);
    loaded.weapons.vampireDaggerOff = vampireDaggerOffFrame[0] || null;
    loaded.weapons.sniperRifle = await loadFrameSet(
      EXTERNAL_SPRITE_MANIFEST.weapons.sniperRifle.frames,
      EXTERNAL_SPRITE_MANIFEST.weapons.sniperRifle.scale
    );

    const projectileEntries = Object.entries(EXTERNAL_SPRITE_MANIFEST.projectiles || {});
    await Promise.all(projectileEntries.map(async([id, def]) => {
      loaded.projectiles[id] = await loadFrameSet(def.frames, def.scale);
    }));

    applyExternalSprites(loaded);
  }

  function drawSpriteCentered(sprite, x, y, options = {}) {
    if (!sprite) return;
    const {
      scale = 1,
      flipX = false,
      yOffset = 0,
      alpha = 1,
      rotate = 0
    } = options;

    const drawW = sprite.width * scale;
    const drawH = sprite.height * scale;
    const previousSmoothing = ctx.imageSmoothingEnabled;
    ctx.save();
    ctx.translate(x, y + yOffset);
    if (rotate) {
      ctx.rotate(rotate);
    }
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

  const CONTROL_MODE_STORAGE_KEY = 'bsa-control-mode';
  const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  function isValidControlMode(mode) {
    return mode === 'desktop' || mode === 'mobile';
  }

  function getDefaultControlMode() {
    return hasCoarsePointer ? 'mobile' : 'desktop';
  }

  function getControlMode() {
    return state.controlMode === 'mobile' ? 'mobile' : 'desktop';
  }

  function isControlModeMobile() {
    return getControlMode() === 'mobile';
  }

  function isControlModeDesktop() {
    return getControlMode() === 'desktop';
  }

  function loadSavedControlMode() {
    try {
      const saved = localStorage.getItem(CONTROL_MODE_STORAGE_KEY);
      if (isValidControlMode(saved)) return saved;
    } catch (error) {
      // Ignore local storage failures and fall back to runtime defaults.
    }
    return getDefaultControlMode();
  }

  function persistControlMode(mode) {
    try {
      localStorage.setItem(CONTROL_MODE_STORAGE_KEY, mode);
    } catch (error) {
      // Ignore local storage failures.
    }
  }

  function clearKeyboardInputState() {
    input.w = false;
    input.a = false;
    input.s = false;
    input.d = false;
  }

  function resetMobileMoveStick() {
    if (!mobileMoveStick) return;
    mobileMoveStick.style.transform = 'translate(-50%, -50%)';
  }

  function clearMobileInputState() {
    input.attackHeld = false;
    mobileInput.moveActive = false;
    mobileInput.movePointerId = null;
    mobileInput.moveX = 0;
    mobileInput.moveY = 0;
    mobileInput.attackPointerId = null;
    resetMobileMoveStick();
  }

  function refreshControlModeButtons() {
    const mode = getControlMode();
    if (controlDesktopBtn) controlDesktopBtn.classList.toggle('active', mode === 'desktop');
    if (controlMobileBtn) controlMobileBtn.classList.toggle('active', mode === 'mobile');
  }

  function applyControlMode(mode, options = {}) {
    const { persist = true } = options;
    const nextMode = isValidControlMode(mode) ? mode : getDefaultControlMode();
    state.controlMode = nextMode;
    clearKeyboardInputState();
    clearMobileInputState();

    if (nextMode === 'mobile') {
      mobileInput.enabled = true;
      if (mobileControls) mobileControls.classList.remove('hidden');
      if (mobileNote) {
        mobileNote.classList.remove('hidden');
        mobileNote.textContent = 'Mobile controls: left joystick moves, ATK holds attack.';
      }
    } else {
      mobileInput.enabled = false;
      if (mobileControls) mobileControls.classList.add('hidden');
      if (mobileNote) mobileNote.classList.add('hidden');
    }

    refreshControlModeButtons();
    if (persist) persistControlMode(nextMode);
  }

  function updateMobileMoveFromPointer(event) {
    if (!mobileMovePad) return;
    const rect = mobileMovePad.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const len = Math.hypot(dx, dy) || 1;
    const maxOffset = Math.max(18, Math.min(rect.width, rect.height) * 0.33);
    const offset = Math.min(maxOffset, len);
    const nx = dx / len;
    const ny = dy / len;
    const stickX = nx * offset;
    const stickY = ny * offset;
    mobileInput.moveX = stickX / maxOffset;
    mobileInput.moveY = stickY / maxOffset;
    if (mobileMoveStick) {
      mobileMoveStick.style.transform = `translate(calc(-50% + ${stickX}px), calc(-50% + ${stickY}px))`;
    }
  }

  function bindMobileControls() {
    if (!mobileControls || !mobileMovePad || !mobileAttackBtn || !mobileDashBtn || !mobileSpecialBtn || !mobileShiftBtn) return;
    if (mobileInput.bound) return;
    mobileInput.bound = true;

    const releaseMove = (event) => {
      if (mobileInput.movePointerId !== event.pointerId) return;
      mobileInput.moveActive = false;
      mobileInput.movePointerId = null;
      mobileInput.moveX = 0;
      mobileInput.moveY = 0;
      resetMobileMoveStick();
    };

    mobileMovePad.addEventListener('pointerdown', (event) => {
      if (!isControlModeMobile()) return;
      event.preventDefault();
      mobileInput.moveActive = true;
      mobileInput.movePointerId = event.pointerId;
      mobileMovePad.setPointerCapture(event.pointerId);
      updateMobileMoveFromPointer(event);
    });
    mobileMovePad.addEventListener('pointermove', (event) => {
      if (!isControlModeMobile()) return;
      if (!mobileInput.moveActive || mobileInput.movePointerId !== event.pointerId) return;
      event.preventDefault();
      updateMobileMoveFromPointer(event);
    });
    mobileMovePad.addEventListener('pointerup', releaseMove);
    mobileMovePad.addEventListener('pointercancel', releaseMove);
    mobileMovePad.addEventListener('lostpointercapture', (event) => releaseMove(event));

    const releaseAttack = (event) => {
      if (mobileInput.attackPointerId !== event.pointerId) return;
      mobileInput.attackPointerId = null;
      input.attackHeld = false;
    };

    mobileAttackBtn.addEventListener('pointerdown', (event) => {
      if (!isControlModeMobile()) return;
      event.preventDefault();
      mobileInput.attackPointerId = event.pointerId;
      mobileAttackBtn.setPointerCapture(event.pointerId);
      input.attackHeld = true;
      if (state.phase === 'playing' && player) {
        attemptAttack();
      }
    });
    mobileAttackBtn.addEventListener('pointerup', releaseAttack);
    mobileAttackBtn.addEventListener('pointercancel', releaseAttack);
    mobileAttackBtn.addEventListener('lostpointercapture', (event) => releaseAttack(event));

    mobileDashBtn.addEventListener('pointerdown', (event) => {
      if (!isControlModeMobile()) return;
      event.preventDefault();
      attemptDash();
    });
    mobileSpecialBtn.addEventListener('pointerdown', (event) => {
      if (!isControlModeMobile()) return;
      event.preventDefault();
      attemptSpecial();
    });
    mobileShiftBtn.addEventListener('pointerdown', (event) => {
      if (!isControlModeMobile()) return;
      event.preventDefault();
      attemptBossAbility();
    });
  }

  function init() {
    buildSprites();
    loadExternalSprites().catch((error) => {
      console.warn(error);
    });
    renderCharacterCards();
    bindUI();
    loadLeaderboard().then(() => {
      renderAllLeaderboards();
    });
    refreshTeamMenuControls();
    updateHud();
    requestAnimationFrame(gameLoop);
  }

  function isTypingInInput(target = null) {
    const active = target || document.activeElement;
    if (!active) return false;
    const tag = active.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || active.isContentEditable;
  }

  function bindUI() {
    document.getElementById('startBtn').addEventListener('click', () => {
      void startGame();
    });
    document.getElementById('playAgainBtn').addEventListener('click', () => {
      gameOverOverlay.classList.remove('visible');
      menuOverlay.classList.add('visible');
      state.phase = 'menu';
      refreshTeamMenuControls();
      renderAllLeaderboards({ sidebarMode: getSelectedLeaderboardMode() });
    });
    document.getElementById('resumeBtn').addEventListener('click', () => togglePause(false));
    document.getElementById('pauseBtn').addEventListener('click', () => togglePause());
    if (controlDesktopBtn) {
      controlDesktopBtn.addEventListener('click', () => applyControlMode('desktop'));
    }
    if (controlMobileBtn) {
      controlMobileBtn.addEventListener('click', () => applyControlMode('mobile'));
    }

    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (isTypingInInput(event.target) || isTypingInInput()) {
        return;
      }
      if (key === ' ' || key === 'shift' || key === 'w' || key === 'a' || key === 's' || key === 'd' || key === 'e' || key === 'q' || key === 'x') {
        event.preventDefault();
      }

      if (!isControlModeDesktop()) {
        if ((key === 'escape' || key === 'p') && state.phase === 'paused') {
          event.preventDefault();
          togglePause(false);
        }
        return;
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
      if (key === 'shift' && !event.repeat) attemptBossAbility();
      if (key === 'e') attemptDash();
      if (key === 'q' && !event.repeat) attemptSpecial();
      if (key === 'x' && !event.repeat) attemptDevSelfDestruct();
      if (key === 'escape' || key === 'p') togglePause();
    });

    window.addEventListener('keyup', (event) => {
      if (isTypingInInput(event.target) || isTypingInInput()) return;
      if (!isControlModeDesktop()) return;
      const key = event.key.toLowerCase();
      if (key === 'w') input.w = false;
      if (key === 'a') input.a = false;
      if (key === 's') input.s = false;
      if (key === 'd') input.d = false;
      if (key === ' ') input.attackHeld = false;
    });

    window.addEventListener('pointerdown', (event) => {
      if (!isControlModeDesktop()) return;
      if (event.pointerType !== 'mouse') return;
      if (event.button === 0) {
        input.attackHeld = true;
        if (state.phase === 'playing' && player) {
          attemptAttack();
        }
      } else if (event.button === 2) {
        event.preventDefault();
        if (state.phase === 'playing' && player) {
          attemptDash();
        }
      }
    });

    window.addEventListener('pointerup', (event) => {
      if (!isControlModeDesktop()) return;
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      input.attackHeld = false;
    });

    window.addEventListener('pointercancel', (event) => {
      if (!isControlModeDesktop()) return;
      if (event.pointerType !== 'mouse') return;
      input.attackHeld = false;
    });

    window.addEventListener('blur', () => {
      clearKeyboardInputState();
      clearMobileInputState();
    });
    window.addEventListener('beforeunload', () => {
      sendTeamLeaveBeacon();
    });
    window.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearKeyboardInputState();
        clearMobileInputState();
      }
    });

    window.addEventListener('contextmenu', (event) => {
      event.preventDefault();
    });

    playerNameInput.addEventListener('focus', () => {
      clearKeyboardInputState();
      input.attackHeld = false;
    });
    playerNameInput.addEventListener('blur', () => {
      clearKeyboardInputState();
      input.attackHeld = false;
    });

    if (teamCodeInput) {
      teamCodeInput.addEventListener('input', () => {
        const normalized = sanitizeTeamCode(teamCodeInput.value || '');
        teamCodeInput.value = normalized;
      });
    }
    if (teamModeToggle) {
      teamModeToggle.addEventListener('change', () => {
        refreshTeamMenuControls();
        renderAllLeaderboards({ sidebarMode: getSelectedLeaderboardMode() });
      });
    }
    if (teamCreateBtn) {
      teamCreateBtn.addEventListener('click', () => {
        void createTeamLobby();
      });
    }

    bindMobileControls();
    applyControlMode(loadSavedControlMode(), { persist: false });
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

  function getActiveBossBlessing() {
    if (!state.activeBossBlessingId) return null;
    return BOSS_BLESSINGS[state.activeBossBlessingId] || null;
  }

  function getActiveBossAbility() {
    if (!state.activeBossAbilityId) return null;
    return BOSS_PERMANENT_ABILITIES[state.activeBossAbilityId] || null;
  }

  function getEvolutionDef() {
    if (!player || !player.evolvedId) return null;
    return EVOLVED_FORMS[player.evolvedId] || null;
  }

  function isEvolutionActive(evolvedId = '') {
    if (!player || !player.evolvedId) return false;
    return evolvedId ? player.evolvedId === evolvedId : true;
  }

  function isArcaneDragonFormActive(playerRef = player) {
    return !!playerRef && playerRef.evolvedId === 'arcane_mage' && !!playerRef.arcaneDragonFormActive;
  }

  function isWizardDragonRideActive(playerRef = player) {
    return !!playerRef
      && playerRef.classId === 'wizard'
      && playerRef.evolvedId !== 'arcane_mage'
      && (playerRef.wizardDragonRideTime || 0) > 0;
  }

  function isDragonMounted(playerRef = player) {
    return isArcaneDragonFormActive(playerRef) || isWizardDragonRideActive(playerRef);
  }

  function applyDragonFormStatOverrides(playerRef = player) {
    if (!isDragonMounted(playerRef)) return;
    playerRef.maxHp = Math.max(playerRef.maxHp, playerRef.dragonFormMaxHp || DRAGON_FORM_MAX_HP);
    playerRef.hp = clamp(playerRef.hp, 1, playerRef.maxHp);
  }

  function getRebirthBuffEffects() {
    const neutral = {
      damageMult: 1,
      attackSpeedMult: 1,
      moveSpeedMult: 1,
      dashCooldownMult: 1,
      critChanceBonus: 0,
      critDamageMult: 1,
      magnetRadiusBonus: 0,
      orbGainMult: 1,
      orbHealMult: 1,
      projectilePierceBonus: 0,
      lifesteal: 0,
      regenPerSecond: 0,
      rangeBonus: 0,
      incomingDamageMult: 1,
      damageReduction: 0,
      specialCooldownMult: 1,
      extraAttackProjectiles: 0,
      maxHpBonus: 0,
      hasShockField: false,
      hasDashShock: false
    };
    if (!player || !Array.isArray(player.rebirthBuffs) || player.rebirthBuffs.length === 0) {
      return neutral;
    }

    const merged = { ...neutral };
    player.rebirthBuffs.forEach((buffId) => {
      const buff = REBIRTH_BUFF_INDEX[buffId];
      if (!buff || !buff.effects) return;
      const e = buff.effects;
      merged.damageMult *= e.damageMult || 1;
      merged.attackSpeedMult *= e.attackSpeedMult || 1;
      merged.moveSpeedMult *= e.moveSpeedMult || 1;
      merged.dashCooldownMult *= e.dashCooldownMult || 1;
      merged.critChanceBonus += e.critChanceBonus || 0;
      merged.critDamageMult *= e.critDamageMult || 1;
      merged.magnetRadiusBonus += e.magnetRadiusBonus || 0;
      merged.orbGainMult *= e.orbGainMult || 1;
      merged.orbHealMult *= e.orbHealMult || 1;
      merged.projectilePierceBonus += e.projectilePierceBonus || 0;
      merged.lifesteal += e.lifesteal || 0;
      merged.regenPerSecond += e.regenPerSecond || 0;
      merged.rangeBonus += e.rangeBonus || 0;
      merged.incomingDamageMult *= e.incomingDamageMult || 1;
      merged.damageReduction += e.damageReduction || 0;
      merged.specialCooldownMult *= e.specialCooldownMult || 1;
      merged.extraAttackProjectiles += e.extraAttackProjectiles || 0;
      merged.maxHpBonus += e.maxHpBonus || 0;
      merged.hasShockField = merged.hasShockField || !!e.hasShockField;
      merged.hasDashShock = merged.hasDashShock || !!e.hasDashShock;
    });
    merged.damageReduction = clamp(merged.damageReduction, 0, 0.65);
    return merged;
  }

  function refreshPlayerEvolutionStats(options = {}) {
    if (!player) return;
    const { preserveHpRatio = true, fullHeal = false } = options;
    const base = CHARACTER_TYPES[player.classId] || CHARACTER_TYPES.knight;
    const evolved = getEvolutionDef();
    const rebirthEffects = getRebirthBuffEffects();
    const hpRatio = player.maxHp > 0 ? player.hp / player.maxHp : 1;

    if (player.devGodMode) {
      player.className = 'God';
      player.baseClassName = 'God';
      player.color = '#ffd66b';
      player.glow = '#fff5c7';
      player.evolvedId = null;
    } else {
      player.className = evolved ? evolved.name : (player.baseClassName || base.name);
      player.color = evolved ? evolved.color : base.color;
      player.glow = evolved ? evolved.glow : base.glow;
    }
    player.baseMaxHpStat = base.maxHp;
    player.maxHp = Math.max(
      50,
      Math.round(base.maxHp + (evolved ? (evolved.maxHpBonus || 0) : 0) + (rebirthEffects.maxHpBonus || 0))
    );
    if (fullHeal) {
      player.hp = player.maxHp;
    } else if (preserveHpRatio) {
      player.hp = clamp(player.maxHp * hpRatio, 1, player.maxHp);
    } else {
      player.hp = Math.min(player.hp, player.maxHp);
    }

    player.speed = Math.round(base.speed * (evolved ? (evolved.speedMult || 1) : 1));
    player.baseDamage = Math.round(base.baseDamage * (evolved ? (evolved.baseDamageMult || 1) : 1));
    player.attackRange = Math.round(base.attackRange + (evolved ? (evolved.attackRangeBonus || 0) : 0));
    player.attackCooldownTime = Math.max(0.08, evolved && typeof evolved.attackCooldown === 'number' ? evolved.attackCooldown : base.attackCooldown);
    player.attackAnimDuration = evolved
      ? (evolved.attackAnimDuration || player.attackAnimDuration)
      : (base.id === 'rogue' ? 0.3 : (base.id === 'knight' ? 0.28 : (base.id === 'archer' ? 0.24 : 0.2)));
    player.critChance = (evolved && typeof evolved.critChanceOverride === 'number' ? evolved.critChanceOverride : base.critChance)
      + (evolved ? (evolved.critChanceBonus || 0) : 0);
    player.energyPower = base.energyPower;
    player.attackKind = base.attackKind;
    player.specialName = evolved && evolved.specialName ? evolved.specialName : base.specialName;
    player.specialCooldownTime = base.specialCooldown || 15;
    player.specialCost = 0;
    player.blockMultiplier = base.blockMultiplier;
    player.shieldDurationTime = base.blockDuration;
    player.shieldCooldownTime = base.blockCooldown;
    player.dashCooldownTime = 1;
    player.dashDurationTime = base.dashDuration * (evolved && evolved.id === 'paladin' ? (evolved.dashRangeMult || 1.5) : 1);
    player.dashSpeed = base.dashSpeed;
    if (player.devGodMode) {
      player.maxHp = DEV_GOD_MODE_MAX_HP;
      player.hp = player.maxHp;
      player.speed = Math.max(420, Math.round(player.speed * DEV_GOD_MODE_SPEED_MULT * 1.35));
      player.baseDamage = Math.max(260, Math.round(player.baseDamage * DEV_GOD_MODE_DAMAGE_MULT));
      player.attackRange = 420;
      player.attackCooldownTime = Math.max(0.05, player.attackCooldownTime * DEV_GOD_MODE_ATTACK_COOLDOWN_MULT);
      player.attackAnimDuration = 0.14;
      player.critChance = 0.995;
      player.energyPower = 0.02;
      player.attackKind = 'god';
      player.specialName = 'Hero Vanguard';
      player.specialCooldownTime = DEV_GOD_SPECIAL_COOLDOWN;
      player.specialCost = 0;
      player.dashCooldownTime = DEV_GOD_DASH_COOLDOWN;
      player.dashDurationTime = 0.18;
      player.dashSpeed = 1450;
      player.blockMultiplier = 0;
      player.shieldDurationTime = 0;
      player.shieldCooldownTime = 0;
      player.knightMode = 'blade';
      player.rogueGhostActive = false;
      player.knightFlowActiveTime = 0;
      player.knightFlowStoredDamage = 0;
      player.vampireBats = [];
      player.devBossFormActive = false;
      player.devBossFormTypeId = null;
      player.devBossFormName = '';
      player.devBossFormSlotCooldowns = [0, 0, 0];
      player.devAnimalFormActive = false;
      player.devAnimalFormId = null;
      player.devAnimalFormName = '';
      player.devAnimalFormTime = 0;
      player.devHeroCommandMode = false;
    }
    if (evolved && evolved.id !== 'vampire') {
      player.vampireBats = [];
    }
    applyDragonFormStatOverrides(player);
    if (player.devGodMode) {
      player.maxHp = Math.max(player.maxHp, DEV_GOD_MODE_MAX_HP);
      player.hp = player.maxHp;
      player.invulnerable = Math.max(player.invulnerable || 0, 0.2);
    }
  }

  function pickRandomRebirthBuffChoices(count = 3) {
    const safeCount = Math.max(1, count || 1);
    const owned = new Set(player && Array.isArray(player.rebirthBuffs) ? player.rebirthBuffs : []);
    const primaryPool = REBIRTH_BUFF_POOL.filter((buff) => !owned.has(buff.id));
    const source = primaryPool.length >= safeCount ? primaryPool : [...REBIRTH_BUFF_POOL];
    const shuffled = [...source];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, Math.min(safeCount, shuffled.length));
  }

  function applyRebirthBuff(buffId) {
    if (!player || !buffId) return null;
    if (!Array.isArray(player.rebirthBuffs)) player.rebirthBuffs = [];

    const active = [...player.rebirthBuffs];
    const idx = active.indexOf(buffId);
    if (idx >= 0) {
      active.splice(idx, 1);
      active.push(buffId);
      player.rebirthBuffs = active;
      return null;
    }

    let replaced = null;
    if (active.length >= 3) {
      replaced = active.shift();
    }
    active.push(buffId);
    player.rebirthBuffs = active;
    return replaced;
  }

  function closeRebirthChoiceAndResume() {
    state.pendingRebirthBuffChoice = false;
    state.rebirthBuffChoices = [];
    closeBossBlessingChoice(true);
  }

  function selectRebirthBuff(buffId = null) {
    if (!player || !state.pendingRebirthBuffChoice) {
      closeRebirthChoiceAndResume();
      return;
    }

    if (buffId) {
      const buff = REBIRTH_BUFF_INDEX[buffId];
      const replaced = applyRebirthBuff(buffId);
      refreshPlayerEvolutionStats({ preserveHpRatio: true });
      if (buff) {
        pushFloatingText(`${buff.name} attuned`, world.centerX, 96, buff.color || '#d4ddff', 0.95, 20);
        pushFloatingText(buff.description, world.centerX, 118, '#ced8f0', 1.1, 13);
      }
      if (replaced) {
        const oldBuff = REBIRTH_BUFF_INDEX[replaced];
        if (oldBuff) {
          pushFloatingText(`${oldBuff.name} replaced`, world.centerX, 140, '#c8d2ea', 0.92, 12);
        }
      }
      kickShake(5, 0.12);
    } else {
      pushFloatingText('No rebirth buff selected', world.centerX, 96, '#cdd6ec', 0.82, 16);
    }

    closeRebirthChoiceAndResume();
  }

  function presentRebirthBuffChoice() {
    if (!player || !blessingOverlay || !blessingChoices) return;
    const choices = pickRandomRebirthBuffChoices(3);
    if (!choices.length) return;

    state.pendingRebirthBuffChoice = true;
    state.rebirthBuffChoices = choices.map((entry) => entry.id);
    state.phase = 'blessing';
    clearMobileInputState();
    pauseOverlay.classList.remove('visible');
    blessingOverlay.classList.add('visible');

    if (blessingTitle) {
      blessingTitle.textContent = 'Rebirth Resonance';
    }
    if (blessingLead) {
      const activeCount = Array.isArray(player.rebirthBuffs) ? player.rebirthBuffs.length : 0;
      blessingLead.textContent = activeCount >= 3
        ? 'Choose one random buff to keep. You can hold up to 3 buffs; picking a new one replaces your oldest.'
        : 'Choose one random buff to keep permanently. You can hold up to 3 buffs.';
    }

    blessingChoices.innerHTML = '';
    choices.forEach((buff, index) => {
      renderBlessingChoiceCard({
        tag: `Rebirth Buff ${index + 1}`,
        name: buff.name,
        description: buff.description,
        color: buff.color,
        onPick: () => selectRebirthBuff(buff.id)
      });
    });

    renderBlessingChoiceCard({
      tag: 'No Buff',
      name: 'Skip Buff',
      description: 'Continue without adding a new rebirth buff.',
      color: '#99a5bd',
      onPick: () => selectRebirthBuff(null)
    });
  }

  function resetRebirthProgression() {
    if (!player) return;
    player.energy = 0;
    player.energyLevel = 0;
    player.peakEnergyLevel = 0;
    player.basicAttackCount = 0;
    player.attackCooldown = 0;
    player.specialCooldown = 0;
    player.bossAbilityCooldown = 0;
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    player.rogueZigzagBurstsLeft = 0;
    player.rogueZigzagPulse = 0;
    player.paladinChargeTime = 0;
    player.paladinSwordsLaunched = false;
    player.paladinSwordReturnTimer = 0;
    player.paladinQueuedPierce = 1;
    player.paladinOrbitHitTimer = 0;

    enemies.forEach((enemy) => applyEnemyLevelScaling(enemy, 0, 0));
    if (activeBoss && !activeBoss.dead) {
      applyBossLevelScaling(activeBoss, 0, 0, true);
      enforceBossHpFloor(activeBoss);
      activeBoss.hp = clamp(activeBoss.hp, 1, activeBoss.maxHp);
    }
  }

  function getRebirthCutsceneTheme(evolvedId = '') {
    return REBIRTH_CUTSCENE_THEMES[evolvedId] || {
      title: 'REBIRTH',
      subtitle: 'Power surges through your core.',
      primary: '#d8e4ff',
      secondary: '#9ab3ff',
      accent: '#f2f6ff',
      shadow: '#1b2238'
    };
  }

  function pushRebirthCutsceneParticles(scene, count = 18) {
    if (!player) return;
    const baseLife = 0.42;
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 80 + Math.random() * 260;
      const ring = player.radius + 8 + Math.random() * 26;
      const px = player.x + Math.cos(angle) * ring;
      const py = player.y + Math.sin(angle) * ring;
      pushParticle({
        x: px,
        y: py,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: baseLife + Math.random() * 0.38,
        size: 1.8 + Math.random() * 2.4,
        color: Math.random() < 0.45 ? scene.primary : (Math.random() < 0.5 ? scene.secondary : scene.accent)
      });
    }
  }

  function startRebirthCutscene(evolvedId) {
    if (!player || !evolvedId) return;
    const theme = getRebirthCutsceneTheme(evolvedId);
    state.rebirthCutscene = {
      active: true,
      evolvedId,
      title: theme.title,
      subtitle: theme.subtitle,
      primary: theme.primary,
      secondary: theme.secondary,
      accent: theme.accent,
      shadow: theme.shadow,
      time: 0,
      duration: REBIRTH_CUTSCENE_DURATION
    };
    state.phase = 'rebirth_cutscene';
    clearKeyboardInputState();
    clearMobileInputState();
    kickShake(12.5, 0.42);
    pushRing(player.x, player.y, player.radius + 20, theme.accent, 0.4, 260, 5);
    pushRing(player.x, player.y, player.radius + 10, theme.primary, 0.36, 200, 4);
    pushRebirthCutsceneParticles(state.rebirthCutscene, 54);
  }

  function updateRebirthCutscene(dt) {
    if (!player || !state.rebirthCutscene || !state.rebirthCutscene.active) return;
    const scene = state.rebirthCutscene;
    scene.time += dt;

    if (Math.random() < dt * 24) {
      pushRebirthCutsceneParticles(scene, 6);
    }
    if (Math.random() < dt * 10) {
      pushRing(
        player.x + (Math.random() * 2 - 1) * 24,
        player.y + (Math.random() * 2 - 1) * 24,
        player.radius + 18 + Math.random() * 24,
        Math.random() < 0.5 ? scene.primary : scene.secondary,
        0.22 + Math.random() * 0.18,
        85 + Math.random() * 90,
        2 + Math.random() * 2
      );
    }

    if (scene.time >= scene.duration) {
      state.rebirthCutscene = null;
      state.phase = 'playing';
      kickShake(11.5, 0.26);
      const completionPalette = getDashVisualPalette(player);
      pushRing(player.x, player.y, player.radius + 36, completionPalette.accent || '#d9e3ff', 0.46, 280, 6);
      pushFloatingText(`${player.className} Rebirth Complete`, world.centerX, 96, player.glow || '#f4f7ff', 1.1, 28);
      pushFloatingText('Power Ascended', world.centerX, 128, player.color || '#d6e2ff', 0.95, 18);
    }
  }

  function handleRebirthProgression() {
    if (!player || state.phase !== 'playing' || state.pendingRebirthBuffChoice) return;
    if ((player.energyLevel || 0) < REBIRTH_MAX_LEVEL) return;

    resetRebirthProgression();

    if (!player.evolvedId) {
      const evolvedId = EVOLVED_FORMS_BY_CLASS[player.classId];
      if (evolvedId && EVOLVED_FORMS[evolvedId]) {
        player.evolvedId = evolvedId;
        player.rebirthCount = Math.max(1, (player.rebirthCount || 0) + 1);
        refreshPlayerEvolutionStats({ preserveHpRatio: false, fullHeal: true });
        pushFloatingText('REBIRTH!', world.centerX, 72, '#fff0bd', 1.1, 34);
        pushFloatingText(`${player.className} awakened`, world.centerX, 104, player.color || '#d9e3ff', 1.05, 20);
        kickShake(9.5, 0.22);
        startRebirthCutscene(player.evolvedId);
      }
      return;
    }

    player.rebirthCount = (player.rebirthCount || 1) + 1;
    pushFloatingText('REBIRTH+', world.centerX, 72, '#ffe7b5', 1.05, 30);
    pushFloatingText('Choose a permanent random buff', world.centerX, 102, '#d8e4ff', 1, 18);
    presentRebirthBuffChoice();
  }

  function closeBossBlessingChoice(resume = true) {
    if (blessingOverlay) {
      blessingOverlay.classList.remove('visible');
    }
    if (resume && state.phase === 'blessing') {
      state.phase = 'playing';
    }
  }

  function selectBossBlessing(blessingId, sourceName = '', advanceToAbility = false) {
    state.activeBossBlessingId = blessingId || null;
    const blessing = getActiveBossBlessing();

    if (advanceToAbility && state.pendingBossRewardBoss) {
      if (blessing) {
        pushFloatingText(`${blessing.name} equipped`, world.centerX, 92, blessing.color || '#dbe6ff', 0.72, 18);
      } else {
        pushFloatingText('Essence slot cleared', world.centerX, 92, '#d6def0', 0.62, 16);
      }
      presentBossAbilityChoice(state.pendingBossRewardBoss);
      return;
    }

    state.pendingBossRewardBoss = null;
    closeBossBlessingChoice(true);
    if (blessing) {
      pushFloatingText(`${blessing.name} equipped`, world.centerX, 94, blessing.color || '#dbe6ff', 0.95, 22);
      pushFloatingText(blessing.description, world.centerX, 118, '#ced8f0', 1.1, 13);
      if (sourceName) {
        pushFloatingText(`${sourceName} essence bound`, world.centerX, 138, '#d6def0', 0.95, 12);
      }
      kickShake(4.6, 0.12);
    } else {
      pushFloatingText('Essence slot cleared', world.centerX, 94, '#d6def0', 0.9, 18);
    }
  }

  function selectBossAbility(abilityId, sourceName = '') {
    state.activeBossAbilityId = abilityId || null;
    const ability = getActiveBossAbility();
    if (player) {
      player.bossAbilityCooldown = 0;
    }
    state.pendingBossRewardBoss = null;
    closeBossBlessingChoice(true);
    if (ability) {
      pushFloatingText(`${ability.name} bound to Shift`, world.centerX, 94, ability.color || '#dbe6ff', 0.95, 21);
      pushFloatingText(ability.description, world.centerX, 118, '#ced8f0', 1.1, 13);
      if (sourceName) {
        pushFloatingText(`${sourceName} relic secured`, world.centerX, 138, '#d6def0', 0.95, 12);
      }
      kickShake(5.2, 0.14);
    } else {
      pushFloatingText('Shift slot cleared', world.centerX, 94, '#d6def0', 0.9, 18);
    }
  }

  function renderBlessingChoiceCard(config) {
    if (!blessingChoices) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'blessing-choice';
    if (config.color) {
      button.style.borderColor = withAlpha(config.color, 0.8);
      button.style.background = `linear-gradient(145deg, ${withAlpha(config.color, 0.14)}, rgba(255,255,255,0.04))`;
    }
    button.innerHTML = `
      <small>${config.tag}</small>
      <h3>${config.name}</h3>
      <p>${config.description}</p>
    `;
    button.addEventListener('click', config.onPick);
    blessingChoices.appendChild(button);
  }

  function presentBossBlessingChoice(defeatedBoss, chainToAbility = false) {
    const newBlessing = defeatedBoss ? BOSS_BLESSINGS[defeatedBoss.typeId] : null;
    if (!newBlessing || !blessingOverlay || !blessingChoices) return;

    const currentBlessing = getActiveBossBlessing();
    state.phase = 'blessing';
    clearMobileInputState();
    pauseOverlay.classList.remove('visible');

    blessingOverlay.classList.add('visible');
    if (blessingTitle) {
      blessingTitle.textContent = `${defeatedBoss.name} Essence`;
    }
    if (blessingLead) {
      blessingLead.textContent = currentBlessing
        ? 'Choose one permanent boss essence to keep. You can only equip one at a time.'
        : 'Choose your first permanent boss essence. You can only equip one at a time.';
    }
    blessingChoices.innerHTML = '';

    renderBlessingChoiceCard({
      tag: 'New Essence',
      name: newBlessing.name,
      description: newBlessing.description,
      color: newBlessing.color,
      onPick: () => selectBossBlessing(newBlessing.id, defeatedBoss.name, chainToAbility)
    });

    if (currentBlessing && currentBlessing.id !== newBlessing.id) {
      renderBlessingChoiceCard({
        tag: 'Keep Current',
        name: currentBlessing.name,
        description: currentBlessing.description,
        color: currentBlessing.color,
        onPick: () => selectBossBlessing(currentBlessing.id, defeatedBoss.name, chainToAbility)
      });
    } else if (currentBlessing && currentBlessing.id === newBlessing.id) {
      renderBlessingChoiceCard({
        tag: 'Already Equipped',
        name: currentBlessing.name,
        description: 'You already have this essence. Keep it equipped and continue.',
        color: currentBlessing.color,
        onPick: () => selectBossBlessing(currentBlessing.id, defeatedBoss.name, chainToAbility)
      });
    }

    renderBlessingChoiceCard({
      tag: 'No Essence',
      name: 'Empty Slot',
      description: 'Continue with no permanent boss essence equipped.',
      color: '#9ca6bd',
      onPick: () => selectBossBlessing(null, defeatedBoss.name, chainToAbility)
    });
  }

  function presentBossAbilityChoice(defeatedBoss) {
    const newAbility = defeatedBoss ? BOSS_PERMANENT_ABILITIES[defeatedBoss.typeId] : null;
    if (!newAbility || !blessingOverlay || !blessingChoices) {
      state.pendingBossRewardBoss = null;
      closeBossBlessingChoice(true);
      return;
    }

    const currentAbility = getActiveBossAbility();
    state.phase = 'blessing';
    clearMobileInputState();
    pauseOverlay.classList.remove('visible');

    blessingOverlay.classList.add('visible');
    if (blessingTitle) {
      blessingTitle.textContent = `${defeatedBoss.name} Relic Ability`;
    }
    if (blessingLead) {
      blessingLead.textContent = currentAbility
        ? 'Choose one permanent Shift ability to keep. Shift abilities have a universal 15s cooldown.'
        : 'Choose your first permanent Shift ability. Shift abilities have a universal 15s cooldown.';
    }
    blessingChoices.innerHTML = '';

    renderBlessingChoiceCard({
      tag: 'New Shift Ability',
      name: newAbility.name,
      description: newAbility.description,
      color: newAbility.color,
      onPick: () => selectBossAbility(newAbility.id, defeatedBoss.name)
    });

    if (currentAbility && currentAbility.id !== newAbility.id) {
      renderBlessingChoiceCard({
        tag: 'Keep Current',
        name: currentAbility.name,
        description: currentAbility.description,
        color: currentAbility.color,
        onPick: () => selectBossAbility(currentAbility.id, defeatedBoss.name)
      });
    } else if (currentAbility && currentAbility.id === newAbility.id) {
      renderBlessingChoiceCard({
        tag: 'Already Equipped',
        name: currentAbility.name,
        description: 'This Shift ability is already equipped.',
        color: currentAbility.color,
        onPick: () => selectBossAbility(currentAbility.id, defeatedBoss.name)
      });
    }

    renderBlessingChoiceCard({
      tag: 'No Shift Ability',
      name: 'Empty Shift Slot',
      description: 'Continue with no permanent boss ability on Shift.',
      color: '#9ca6bd',
      onPick: () => selectBossAbility(null, defeatedBoss.name)
    });
  }

  function presentBossRewardChoice(defeatedBoss) {
    if (!defeatedBoss) return;
    state.pendingBossRewardBoss = {
      typeId: defeatedBoss.typeId,
      name: defeatedBoss.name
    };
    presentBossBlessingChoice(defeatedBoss, true);
  }

  function hashDevKey(value) {
    let hash = 0x811c9dc5;
    const text = String(value || '');
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function isDevGodModeName(name) {
    const candidate = String(name || '').trim().slice(0, 20);
    if (!candidate) return false;
    return hashDevKey(`${DEV_GOD_MODE_SALT}|${candidate}`) === DEV_GOD_MODE_HASH;
  }

  function createPlayer() {
    const chosen = CHARACTER_TYPES[state.selectedCharacter];
    const enteredName = (playerNameInput.value || '').trim().slice(0, 20) || 'Player';
    const devGodMode = isDevGodModeName(enteredName);
    const name = devGodMode ? 'Developer' : enteredName;

    return {
      name,
      devGodMode,
      classId: chosen.id,
      className: chosen.name,
      baseClassName: chosen.name,
      color: chosen.color,
      glow: chosen.glow,
      x: world.centerX,
      y: world.centerY,
      radius: 16,
      facing: { x: 1, y: 0 },
      maxHp: chosen.maxHp,
      hp: chosen.maxHp,
      baseMaxHpStat: chosen.maxHp,
      speed: chosen.speed,
      baseDamage: chosen.baseDamage,
      attackRange: chosen.attackRange,
      attackCooldownTime: chosen.attackCooldown,
      attackCooldown: 0,
      basicAttackCount: 0,
      attackKind: chosen.attackKind,
      specialName: chosen.specialName,
      specialCooldownTime: chosen.specialCooldown,
      specialCost: chosen.specialCost,
      specialCooldown: 0,
      specialActiveTime: 0,
      specialPulse: 0,
      specialAux: 0,
      attackAnimTime: 0,
      attackAnimDuration: chosen.id === 'rogue' ? 0.3 : (chosen.id === 'knight' ? 0.28 : (chosen.id === 'archer' ? 0.24 : 0.2)),
      attackAnimAlt: 1,
      critChance: chosen.critChance,
      energyPower: chosen.energyPower,
      blockMultiplier: chosen.blockMultiplier,
      shieldDurationTime: chosen.blockDuration,
      shieldCooldownTime: chosen.blockCooldown,
      shieldTime: 0,
      shieldCooldown: 0,
      blocking: false,
      dashCooldownTime: 1,
      dashDurationTime: chosen.dashDuration,
      dashSpeed: chosen.dashSpeed,
      dashCooldown: 0,
      dashTime: 0,
      dashVelX: 0,
      dashVelY: 0,
      dashVisualTime: 0,
      dashVisualKind: 'hero',
      dragonDashFxTime: 0,
      dragonDashFxKind: 'fire',
      invulnerable: 0,
      energy: 0,
      energyLevel: 0,
      peakEnergyLevel: 0,
      rebirthCount: 0,
      evolvedId: null,
      rebirthBuffs: [],
      activeBossPowerup: null,
      bossAbilityCooldown: 0,
      blessingCooldowns: {},
      blessingReactiveCooldowns: {},
      slowTime: 0,
      slowFactor: 1,
      invertControlsTime: 0,
      bleedTime: 0,
      bleedTick: 0,
      healBlockTime: 0,
      powerState: {
        meteorTime: 0,
        meteorTick: 0,
        chainNovaTime: 0,
        chainNovaTick: 0,
        phaseShiftTime: 0,
        mirrorFieldTime: 0,
        droneTime: 0,
        droneCooldown: 0,
        droneAngle: 0,
        slowCoreTime: 0,
        speedSurgeTime: 0,
        chaosStormTime: 0,
        chaosTick: 0
      },
      rogueZigzagBurstsLeft: 0,
      rogueZigzagPulse: 0,
      rogueZigzagDir: 1,
      rogueGhostActive: false,
      rogueGhostFirePulse: 0,
      archerRainX: 0,
      archerRainY: 0,
      archerRainRadius: 0,
      knightMode: 'blade',
      knightFlowCooldown: 0,
      knightFlowActiveTime: 0,
      knightFlowStoredDamage: 0,
      knightRushTime: 0,
      knightRushDirX: 1,
      knightRushDirY: 0,
      knightRushHitCooldown: 0,
      paladinSwordAngle: Math.random() * Math.PI * 2,
      paladinChargeTime: 0,
      paladinQueuedDamage: 0,
      paladinQueuedKnockback: 0,
      paladinQueuedPierce: 1,
      paladinSwordsLaunched: false,
      paladinSwordReturnTimer: 0,
      paladinOrbitHitTimer: 0,
      wizardDragonRideTime: 0,
      arcaneDragonFormActive: false,
      dragonFormMaxHp: DRAGON_FORM_MAX_HP,
      dragonStreamVisualTime: 0,
      dragonStreamKind: 'fire',
      devBossFormActive: false,
      devBossFormTypeId: null,
      devBossFormName: '',
      devBossFormSlotCooldowns: [0, 0, 0],
      devAnimalFormActive: false,
      devAnimalFormId: null,
      devAnimalFormName: '',
      devAnimalFormTime: 0,
      devHeroCommandMode: false,
      rebirthShockPulse: 0,
      vampireBats: [],
      vampireBatIdCounter: 0,
      teamAttackCounter: 0,
      teamDashCounter: 0,
      teamSpecialCounter: 0,
      teamShiftCounter: 0,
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
    cloneActors = [];
    blackHoles = [];
    archerSnares = [];
    ghostAllies = [];
    devHeroAllies = [];
    devBossSlaves = [];
    teamRemotePlayers = [];
    playerHistory = [];
    queuedPlayerBursts = [];
    spawnTimer = 1;
    bossHealOrbTimer = 0;
    pickupSpawnTimer = PICKUP_SPAWN_INTERVAL_MIN + Math.random() * (PICKUP_SPAWN_INTERVAL_MAX - PICKUP_SPAWN_INTERVAL_MIN);
    teamSyncTimer = 0;
    ghostIdCounter = 1;
    state.runTime = 0;
    state.kills = 0;
    state.bossesDefeated = 0;
    state.bossRound = 0;
    state.nextBossTime = 72;
    state.activeBossBlessingId = null;
    state.activeBossAbilityId = null;
    state.pendingBossRewardBoss = null;
    state.pendingRebirthBuffChoice = false;
    state.rebirthBuffChoices = [];
    state.rebirthCutscene = null;
    camera.shakeTime = 0;
    camera.shakePower = 0;
    camera.shakeMaxTime = 0;
    camera.x = world.centerX;
    camera.y = world.centerY;
  }

  function getMenuPlayerIdentity() {
    const chosen = CHARACTER_TYPES[state.selectedCharacter] || CHARACTER_TYPES.knight;
    const enteredName = (playerNameInput.value || '').trim().slice(0, 20) || 'Player';
    const devGodMode = isDevGodModeName(enteredName);
    return {
      name: devGodMode ? 'Developer' : enteredName,
      classId: chosen.id,
      className: chosen.name
    };
  }

  function beginRunSession() {
    player = createPlayer();
    if (player.devGodMode) {
      playerNameInput.value = 'Developer';
    }
    resetRuntimeState();
    refreshPlayerEvolutionStats({ preserveHpRatio: false, fullHeal: true });
    camera.x = player.x;
    camera.y = player.y;
    state.phase = 'playing';
    clearMobileInputState();

    menuOverlay.classList.remove('visible');
    pauseOverlay.classList.remove('visible');
    if (blessingOverlay) blessingOverlay.classList.remove('visible');
    gameOverOverlay.classList.remove('visible');

    pushFloatingText('Survive. Grow stronger. Defeat bosses.', world.centerX, 58, '#d6def0', 1.2, 24);
    if (player.devGodMode) {
      pushFloatingText('DEV GOD MODE', world.centerX, 88, '#ffe28f', 1.4, 28);
    }
    if (state.team.enabled && state.team.connected && state.team.roomId) {
      pushFloatingText(`Team ${state.team.roomId}`, world.centerX, 110, '#d2ffe9', 0.9, 20);
    }
    updateHud();
  }

  async function startGame() {
    const wantsTeamMode = !!(teamModeToggle && teamModeToggle.checked);
    const menuIdentity = getMenuPlayerIdentity();

    if (!wantsTeamMode) {
      if (state.team.connected) {
        await leaveTeamSession();
      } else {
        state.team.enabled = false;
      }
      beginRunSession();
      return;
    }

    state.team.enabled = true;
    const roomCode = sanitizeTeamCode(teamCodeInput ? teamCodeInput.value : '');
    if (!roomCode) {
      setTeamStatusMessage('Press Create Code (leader) or enter a code to join.', '#ffd4be');
      return;
    }

    if (!state.team.connected || state.team.roomId !== roomCode) {
      if (state.team.connected) {
        await leaveTeamSession();
      }
      const joined = await joinTeamLobby(roomCode, menuIdentity);
      if (!joined) return;
    }

    if (state.team.isLeader) {
      const started = await startTeamRun(menuIdentity);
      if (!started) return;
      beginRunSession();
      return;
    }

    if (state.team.runActive) {
      beginRunSession();
      return;
    }

    setTeamStatusMessage(`Joined ${state.team.roomId}. Waiting for leader to press Start...`, '#ffe7b9');
    beginTeamLobbyPolling();
  }

  function collectTeamMemberNamesForScore() {
    if (!player) return [];
    const names = [player.name];
    teamRemotePlayers.forEach((member) => {
      names.push(member && member.name ? member.name : '');
    });
    return sanitizeTeamMemberNames(names, player.name);
  }

  function buildTeamRunId(roomId, runData) {
    const room = sanitizeTeamCode(roomId || '');
    const seed = Number(runData && runData.seed ? runData.seed : 0);
    const startedAt = String(runData && runData.startedAt ? runData.startedAt : '');
    if (!room || !seed || !startedAt) return '';
    return `${room}:${seed}:${startedAt}`.slice(0, 120);
  }

  function endGame() {
    state.phase = 'gameover';
    clearMobileInputState();
    const wasTeamRun = !!(state.team.enabled && state.team.connected && state.team.roomId);
    const teamRoomId = wasTeamRun ? state.team.roomId : '';
    const teamRunData = wasTeamRun && state.team.runData
      ? { ...state.team.runData }
      : null;
    const teamMembers = wasTeamRun ? collectTeamMemberNamesForScore() : [];
    const scoreMode = wasTeamRun ? 'team' : 'solo';
    state.lastRunScoreMode = scoreMode;

    void leaveTeamSession();
    state.pendingBossRewardBoss = null;
    state.pendingRebirthBuffChoice = false;
    state.rebirthBuffChoices = [];
    state.rebirthCutscene = null;
    if (blessingOverlay) blessingOverlay.classList.remove('visible');

    const result = {
      name: player.name,
      classId: player.classId,
      className: player.className,
      time: state.runTime,
      kills: state.kills,
      bossesDefeated: state.bossesDefeated,
      energy: player.energy,
      mode: scoreMode,
      teamMembers,
      roomId: teamRoomId,
      runId: buildTeamRunId(teamRoomId, teamRunData),
      date: new Date().toISOString()
    };

    if (scoreMode === 'team') {
      const roster = result.teamMembers.length ? result.teamMembers.join(', ') : result.name;
      gameOverSummary.textContent = `Team run (${roster}) survived ${formatTime(result.time)}. ` +
        `${result.kills} enemies and ${result.bossesDefeated} bosses defeated. ${result.energy} energy collected.`;
    } else {
      gameOverSummary.textContent = `${result.name} survived ${formatTime(result.time)} as ${result.className}. ` +
        `${result.kills} enemies and ${result.bossesDefeated} bosses defeated. ${result.energy} energy collected.`;
    }

    saveScore(result).then(() => {
      renderAllLeaderboards({ gameOverMode: scoreMode });
      gameOverOverlay.classList.add('visible');
    });
  }

  function togglePause(force) {
    if (state.phase !== 'playing' && state.phase !== 'paused') return;

    const shouldPause = typeof force === 'boolean' ? force : state.phase === 'playing';
    if (shouldPause && state.phase === 'playing') {
      state.phase = 'paused';
      clearMobileInputState();
      pauseOverlay.classList.add('visible');
      return;
    }

    if (!shouldPause && state.phase === 'paused') {
      state.phase = 'playing';
      clearMobileInputState();
      pauseOverlay.classList.remove('visible');
    }
  }

  function triggerShiftCastFx(ability) {
    if (!player) return;
    const color = ability.color || '#dfe8ff';
    const accent = lightenColor(color, 0.24);
    const kind = String(ability.kind || '');
    pushRing(player.x, player.y, player.radius + 12, color, 0.28, 220, 5);
    pushRing(player.x, player.y, player.radius + 28, accent, 0.4, 260, 4);
    for (let i = 0; i < 22; i += 1) {
      const angle = (Math.PI * 2 * i) / 22 + state.runTime * 0.45;
      const speed = 44 + Math.random() * 96;
      pushParticle({
        x: player.x + Math.cos(angle) * (player.radius * 0.4),
        y: player.y + Math.sin(angle) * (player.radius * 0.4),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.2 + Math.random() * 0.18,
        size: 2 + Math.random() * 2,
        color: i % 2 === 0 ? color : accent
      });
    }
    for (let lane = 0; lane < 6; lane += 1) {
      const angle = (Math.PI * 2 * lane) / 6 + state.runTime * 0.1;
      const x2 = player.x + Math.cos(angle) * 120;
      const y2 = player.y + Math.sin(angle) * 120;
      pushTelegraph({
        kind: 'line',
        x: player.x,
        y: player.y,
        x2,
        y2,
        life: 0.14,
        color,
        lineWidth: 3
      });
    }

    if (/void|time|lunar|umbral/.test(kind)) {
      for (let i = 0; i < 5; i += 1) {
        const angle = state.runTime * 0.45 + i * (Math.PI * 2 / 5);
        const x2 = player.x + Math.cos(angle) * 150;
        const y2 = player.y + Math.sin(angle) * 150;
        pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2, y2, life: 0.16, color: accent, lineWidth: 2 });
      }
    } else if (/forge|helios|mantle|anvil|skyfall/.test(kind)) {
      for (let i = 0; i < 12; i += 1) {
        const angle = (Math.PI * 2 * i) / 12 + state.runTime * 0.22;
        pushParticle({
          x: player.x + Math.cos(angle) * (player.radius * 0.5),
          y: player.y + Math.sin(angle) * (player.radius * 0.5),
          vx: Math.cos(angle) * (90 + Math.random() * 70),
          vy: Math.sin(angle) * (90 + Math.random() * 70),
          life: 0.24 + Math.random() * 0.1,
          size: 2 + Math.random() * 2,
          color: i % 2 === 0 ? color : accent
        });
      }
    } else if (/thorn|acid|spore|venom/.test(kind)) {
      for (let i = 0; i < 4; i += 1) {
        const angle = i * (Math.PI * 0.5) + state.runTime * 0.2;
        const x2 = player.x + Math.cos(angle) * 110;
        const y2 = player.y + Math.sin(angle) * 110;
        pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2, y2, life: 0.15, color, lineWidth: 4 });
      }
      pushRing(player.x, player.y, player.radius + 36, withAlpha(accent, 0.84), 0.22, 190, 3);
    } else if (/bastion|glyph|prism|ion/.test(kind)) {
      for (let i = 0; i < 3; i += 1) {
        const r = player.radius + 16 + i * 10;
        pushTelegraph({ x: player.x, y: player.y, radius: r, life: 0.16, color: accent, lineWidth: 2 });
      }
    }
  }

  function triggerGodMainAttack(baseDamage, pickupEffects = {}) {
    if (!player) return 0;
    const targets = getNearestTargets(player.x, player.y, 720, 4);
    const primary = targets[0] || null;

    let dirX = player.facing.x;
    let dirY = player.facing.y;
    if (primary) {
      const tx = primary.x - player.x;
      const ty = primary.y - player.y;
      const tLen = Math.hypot(tx, ty) || 1;
      dirX = tx / tLen;
      dirY = ty / tLen;
      player.facing.x = dirX;
      player.facing.y = dirY;
    }

    const sideX = -dirY;
    const sideY = dirX;
    const beamRange = 680 + Math.min(280, player.energy * 2.4);
    const endX = clamp(player.x + dirX * beamRange, 12, world.width - 12);
    const endY = clamp(player.y + dirY * beamRange, 12, world.height - 12);
    const beamDamage = Math.max(120, Math.round(baseDamage * 1.28));
    const beamKnockback = 148 * (pickupEffects.knockbackMult || 1);

    let hits = 0;
    hits += damageTargetsInBeam(player.x, player.y, endX, endY, 44, beamDamage, beamKnockback, 'god-main');
    hits += damageTargetsInBeam(
      player.x + sideX * 22,
      player.y + sideY * 22,
      endX + sideX * 22,
      endY + sideY * 22,
      26,
      beamDamage * 0.74,
      beamKnockback * 0.82,
      'god-main'
    );
    hits += damageTargetsInBeam(
      player.x - sideX * 22,
      player.y - sideY * 22,
      endX - sideX * 22,
      endY - sideY * 22,
      26,
      beamDamage * 0.74,
      beamKnockback * 0.82,
      'god-main'
    );
    hits += damageTargetsInRange(endX, endY, 112, beamDamage * 0.96, {
      source: 'god-main',
      knockback: 176,
      arcFacing: { x: dirX, y: dirY },
      arcDegrees: 360,
      includeBehindRadius: 140
    });

    triggerChainLightning(endX, endY, Math.max(36, beamDamage * 0.5), 9, 'god-main');

    const shardCount = 10;
    for (let i = 0; i < shardCount; i += 1) {
      const angle = (Math.PI * 2 * i) / shardCount + state.runTime * 0.25;
      const speed = 380 + Math.random() * 120;
      spawnProjectile({
        owner: 'player',
        type: 'god-star-shard',
        x: player.x + Math.cos(angle) * 12,
        y: player.y + Math.sin(angle) * 12,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 7,
        damage: Math.round(beamDamage * 0.42),
        life: 1.05,
        color: '#ffe18d',
        accent: '#fff8de',
        pierce: 1 + Math.max(0, pickupEffects.projectilePierceBonus || 0),
        damageSource: 'god-main'
      });
    }

    pushTelegraph({
      kind: 'line',
      x: player.x,
      y: player.y,
      x2: endX,
      y2: endY,
      life: 0.16,
      color: '#ffe9af',
      lineWidth: 6
    });
    pushRing(player.x, player.y, player.radius + 28, '#ffd87a', 0.22, 220, 5);
    pushRing(endX, endY, 34, '#fff0c1', 0.2, 170, 4);
    kickShake(6.8, 0.14);
    return hits;
  }

  function pickRandomDevAnimalForm(excludeId = null) {
    const pool = DEV_GOD_ANIMAL_FORMS.filter((form) => form.id !== excludeId);
    if (!pool.length) return DEV_GOD_ANIMAL_FORMS[0];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function getDevBossFormAbilities(typeId) {
    const bossType = BOSS_TYPES[typeId];
    if (bossType && Array.isArray(bossType.abilities) && bossType.abilities.length) {
      return bossType.abilities.slice(0, 3);
    }
    if (typeId === 'iron_tyrant') {
      return [
        { name: 'Anvil Barrage', kind: 'targetSlam', radius: 118, windup: 0.44, damageMult: 1.2, color: '#ffc58b', cooldown: 1.9 },
        { name: 'Forge Charge', kind: 'dashStrike', duration: 0.62, speed: 440, damageMult: 1.42, color: '#ffd7b2', cooldown: 2.8 },
        { name: 'Flame Lattice', kind: 'crossShot', speed: 336, damageMult: 1.02, color: '#ffe6c7', cooldown: 3.4 }
      ];
    }
    if (typeId === 'void_weaver') {
      return [
        { name: 'Void Fan', kind: 'coneVolley', count: 9, spread: 0.12, speed: 336, damageMult: 1.02, color: '#d7d2ff', cooldown: 1.8 },
        { name: 'Singularity Step', kind: 'blinkNova', count: 10, speed: 258, damageMult: 1.16, color: '#ece8ff', cooldown: 2.9 },
        { name: 'Orbit Spiral', kind: 'spiralRing', count: 11, speed: 248, damageMult: 1.08, color: '#f5f1ff', cooldown: 3.4 }
      ];
    }
    if (typeId === 'thorn_hydra') {
      return [
        { name: 'Thorn Spray', kind: 'coneVolley', count: 10, spread: 0.14, speed: 318, damageMult: 1.0, color: '#c7ffd5', cooldown: 1.7 },
        { name: 'Root Field', kind: 'minefield', count: 6, radius: 90, windup: 0.5, damageMult: 1.22, color: '#deffe8', cooldown: 3.0 },
        { name: 'Spore Ring', kind: 'radialBurst', count: 13, speed: 236, damageMult: 1.08, color: '#f0fff4', cooldown: 3.3 }
      ];
    }
    return [
      { name: 'Core Volley', kind: 'coneVolley', count: 8, spread: 0.13, speed: 330, damageMult: 1.0, color: bossType ? bossType.accent : '#e6eeff', cooldown: 1.8 },
      { name: 'Core Burst', kind: 'radialBurst', count: 12, speed: 252, damageMult: 1.1, color: bossType ? bossType.color : '#cfdcff', cooldown: 2.9 },
      { name: 'Core Slam', kind: 'targetSlam', radius: 108, windup: 0.44, damageMult: 1.28, color: bossType ? bossType.accent : '#f0f5ff', cooldown: 3.5 }
    ];
  }

  function executeDevBossAbilityCast(caster, ability, target, baseDamage, sourceTag = 'god-boss-form') {
    if (!caster || !ability) return 0;
    const originX = caster.x;
    const originY = caster.y;
    let dirX = caster.facing && typeof caster.facing.x === 'number' ? caster.facing.x : 1;
    let dirY = caster.facing && typeof caster.facing.y === 'number' ? caster.facing.y : 0;
    if (target) {
      const tx = target.x - originX;
      const ty = target.y - originY;
      const tLen = Math.hypot(tx, ty) || 1;
      dirX = tx / tLen;
      dirY = ty / tLen;
    }
    const damage = Math.max(22, Math.round(baseDamage * (ability.damageMult || 1)));
    const speed = (ability.speed || 320) * (1 + Math.min(0.28, player.energy * 0.0018));
    const color = ability.color || caster.color || '#dfe7ff';
    const accent = caster.accent || '#ffffff';
    const sideX = -dirY;
    const sideY = dirX;

    const spawnDevProjectile = (cfg) => {
      spawnProjectile({
        owner: 'player',
        x: cfg.x,
        y: cfg.y,
        vx: cfg.vx,
        vy: cfg.vy,
        radius: cfg.radius || 7,
        damage: cfg.damage || damage,
        life: cfg.life || 1.75,
        color: cfg.color || color,
        accent: cfg.accent || accent,
        pierce: cfg.pierce || 0,
        type: cfg.type || 'god-boss-form',
        damageSource: sourceTag
      });
    };

    if (ability.kind === 'coneVolley') {
      const count = ability.count || 8;
      const spread = ability.spread || 0.13;
      for (let i = 0; i < count; i += 1) {
        const lane = (i - (count - 1) / 2) * spread;
        const vx = dirX * Math.cos(lane) - dirY * Math.sin(lane);
        const vy = dirX * Math.sin(lane) + dirY * Math.cos(lane);
        spawnDevProjectile({
          x: originX + vx * 18,
          y: originY + vy * 18,
          vx: vx * speed,
          vy: vy * speed,
          radius: 6.5,
          life: 1.9,
          type: 'god-boss-cone'
        });
      }
      pushTelegraph({ kind: 'line', x: originX, y: originY, x2: originX + dirX * 220, y2: originY + dirY * 220, life: 0.12, color, lineWidth: 4 });
      return count;
    }

    if (ability.kind === 'radialBurst') {
      const count = ability.count || 12;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + state.runTime * 0.22;
        spawnDevProjectile({
          x: originX + Math.cos(angle) * 14,
          y: originY + Math.sin(angle) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 6.5,
          type: 'god-boss-radial'
        });
      }
      pushRing(originX, originY, 34, color, 0.18, 160, 4);
      return count;
    }

    if (ability.kind === 'targetSlam') {
      const tx = clamp((target ? target.x : originX + dirX * 120) + (Math.random() - 0.5) * 24, 20, world.width - 20);
      const ty = clamp((target ? target.y : originY + dirY * 120) + (Math.random() - 0.5) * 24, 20, world.height - 20);
      const radius = ability.radius || 110;
      queuePlayerBurst(ability.windup || 0.42, {
        kind: 'devAreaBlast',
        x: tx,
        y: ty,
        radius,
        damage: damage * 1.04,
        source: sourceTag,
        color,
        knockback: 96
      });
      pushTelegraph({ x: tx, y: ty, radius, life: ability.windup || 0.42, color, lineWidth: 3 });
      return 1;
    }

    if (ability.kind === 'dashStrike') {
      const dashDistance = 220 + Math.min(160, player.energy * 0.6);
      const endX = clamp(originX + dirX * dashDistance, 20, world.width - 20);
      const endY = clamp(originY + dirY * dashDistance, 20, world.height - 20);
      const laneHits = damageTargetsInBeam(originX, originY, endX, endY, 26, damage * 1.1, 96, sourceTag);
      const burstHits = damageTargetsInRange(endX, endY, 96, damage * 1.18, {
        source: sourceTag,
        knockback: 136,
        arcFacing: { x: dirX, y: dirY },
        arcDegrees: 360,
        includeBehindRadius: 108
      });
      if (caster === player) {
        player.x = endX;
        player.y = endY;
        player.facing.x = dirX;
        player.facing.y = dirY;
        player.invulnerable = Math.max(player.invulnerable, 0.28);
      } else {
        caster.x = endX;
        caster.y = endY;
      }
      pushTelegraph({ kind: 'line', x: originX, y: originY, x2: endX, y2: endY, life: 0.12, color, lineWidth: 5 });
      pushRing(endX, endY, 28, color, 0.16, 140, 4);
      return laneHits + burstHits;
    }

    if (ability.kind === 'crossShot') {
      const angles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5, Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
      angles.forEach((angle) => {
        spawnDevProjectile({
          x: originX + Math.cos(angle) * 14,
          y: originY + Math.sin(angle) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 6.8,
          type: 'god-boss-cross'
        });
      });
      pushRing(originX, originY, 26, color, 0.16, 130, 3);
      return angles.length;
    }

    if (ability.kind === 'blinkNova') {
      const blinkRange = ability.blinkRange || 300;
      const bx = clamp((target ? target.x : originX) + (Math.random() - 0.5) * blinkRange, 24, world.width - 24);
      const by = clamp((target ? target.y : originY) + (Math.random() - 0.5) * blinkRange, 24, world.height - 24);
      if (caster === player) {
        player.x = bx;
        player.y = by;
      } else {
        caster.x = bx;
        caster.y = by;
      }
      const count = ability.count || 10;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count;
        spawnDevProjectile({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed * 0.92,
          vy: Math.sin(angle) * speed * 0.92,
          radius: 6.6,
          type: 'god-boss-nova'
        });
      }
      const hits = damageTargetsInRange(bx, by, 92, damage * 0.86, {
        source: sourceTag,
        knockback: 92,
        arcFacing: { x: dirX, y: dirY },
        arcDegrees: 360,
        includeBehindRadius: 106
      });
      pushRing(bx, by, 36, color, 0.22, 180, 4);
      return hits + count;
    }

    if (ability.kind === 'meteorRain') {
      const count = ability.count || 5;
      const radius = ability.radius || 86;
      const tx = target ? target.x : originX + dirX * 100;
      const ty = target ? target.y : originY + dirY * 100;
      for (let i = 0; i < count; i += 1) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * radius;
        const x = clamp(tx + Math.cos(ang) * dist, 20, world.width - 20);
        const y = clamp(ty + Math.sin(ang) * dist, 20, world.height - 20);
        triggerMeteorStrike(x, y, damage * 0.9, 58 + Math.random() * 18, sourceTag);
      }
      return count;
    }

    if (ability.kind === 'spiralRing') {
      const count = ability.count || 11;
      for (let ring = 0; ring < 2; ring += 1) {
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + ring * 0.34;
          spawnDevProjectile({
            x: originX + Math.cos(angle) * (12 + ring * 4),
            y: originY + Math.sin(angle) * (12 + ring * 4),
            vx: Math.cos(angle + ring * 0.22) * (speed + ring * 42),
            vy: Math.sin(angle + ring * 0.22) * (speed + ring * 42),
            radius: 6.2,
            type: 'god-boss-spiral'
          });
        }
      }
      pushRing(originX, originY, 30, color, 0.2, 170, 4);
      return count * 2;
    }

    if (ability.kind === 'beamSweep') {
      const reach = 480 + Math.min(220, player.energy * 0.6);
      const endX = clamp(originX + dirX * reach, 16, world.width - 16);
      const endY = clamp(originY + dirY * reach, 16, world.height - 16);
      let hits = 0;
      hits += damageTargetsInBeam(originX, originY, endX, endY, 32, damage * 1.1, 98, sourceTag);
      hits += damageTargetsInBeam(originX + sideX * 24, originY + sideY * 24, endX + sideX * 24, endY + sideY * 24, 18, damage * 0.72, 72, sourceTag);
      hits += damageTargetsInBeam(originX - sideX * 24, originY - sideY * 24, endX - sideX * 24, endY - sideY * 24, 18, damage * 0.72, 72, sourceTag);
      pushTelegraph({ kind: 'line', x: originX, y: originY, x2: endX, y2: endY, life: 0.12, color, lineWidth: 5 });
      return hits;
    }

    if (ability.kind === 'minefield') {
      const count = ability.count || 6;
      const radius = ability.radius || 90;
      const tx = target ? target.x : originX;
      const ty = target ? target.y : originY;
      for (let i = 0; i < count; i += 1) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 14 + Math.random() * radius;
        const x = clamp(tx + Math.cos(ang) * dist, 20, world.width - 20);
        const y = clamp(ty + Math.sin(ang) * dist, 20, world.height - 20);
        queuePlayerBurst((ability.windup || 0.48) + Math.random() * 0.2, {
          kind: 'devAreaBlast',
          x,
          y,
          radius: 52,
          damage: damage * 0.92,
          source: sourceTag,
          color,
          knockback: 88
        });
        pushTelegraph({ x, y, radius: 52, life: (ability.windup || 0.48) + 0.2, color, lineWidth: 2 });
      }
      return count;
    }

    return damageTargetsInRange(originX, originY, 112, damage, {
      source: sourceTag,
      knockback: 84,
      arcFacing: { x: dirX, y: dirY },
      arcDegrees: 300,
      includeBehindRadius: 42
    });
  }

  function getDevBossAbilitySlotCooldown(ability, slotIndex = 0) {
    if (slotIndex === 0) return 0.08;
    const base = Math.max(0.24, Number((ability && ability.cooldown) || 1.8 + slotIndex * 0.7) || 1.8);
    return Math.max(0.22, base * DEV_GOD_BOSS_SLOT_COOLDOWN_MULT);
  }

  function triggerDevBossFormAbilitySlot(slotIndex, baseDamage, pickupEffects = {}) {
    if (!player || !player.devBossFormTypeId) return 0;
    const abilities = getDevBossFormAbilities(player.devBossFormTypeId);
    if (!abilities.length) return 0;
    const slot = clamp(Math.floor(slotIndex || 0), 0, 2);
    const ability = abilities[slot] || abilities[0];
    if (!ability) return 0;
    if (!Array.isArray(player.devBossFormSlotCooldowns)) {
      player.devBossFormSlotCooldowns = [0, 0, 0];
    }
    if ((player.devBossFormSlotCooldowns[slot] || 0) > 0) {
      if (slot !== 0 && Math.random() < 0.55) {
        const key = slot === 1 ? 'Shift' : 'Q';
        pushFloatingText(`${key} CD ${player.devBossFormSlotCooldowns[slot].toFixed(1)}s`, player.x, player.y - 30, '#dce6ff', 0.22, 11);
      }
      return 0;
    }

    player.devBossFormAbilityIndex = slot;
    player.devBossFormSlotCooldowns[slot] = getDevBossAbilitySlotCooldown(ability, slot);
    const target = findNearestHostileFrom(player.x, player.y);
    const hits = executeDevBossAbilityCast(player, ability, target, Math.max(40, baseDamage * 0.86), `god-boss-form-${slot + 1}`);
    pushFloatingText(ability.name, player.x, player.y - 32, ability.color || '#e2e9ff', 0.26, 12);
    pushRing(player.x, player.y, player.radius + 24, ability.color || '#d5ddff', 0.14, 120, 3);
    if (hits > 0) {
      kickShake(4.6, 0.09);
    }
    return hits;
  }

  function triggerDevBossFormMainAttack(baseDamage, pickupEffects = {}) {
    return triggerDevBossFormAbilitySlot(0, baseDamage, pickupEffects);
  }

  function triggerDevAnimalMainAttack(baseDamage, pickupEffects = {}) {
    if (!player || !player.devAnimalFormActive || !player.devAnimalFormId) return 0;
    const target = findNearestHostileFrom(player.x, player.y);
    if (target) {
      const tx = target.x - player.x;
      const ty = target.y - player.y;
      const tLen = Math.hypot(tx, ty) || 1;
      player.facing.x = tx / tLen;
      player.facing.y = ty / tLen;
    }
    const source = `god-animal-${player.devAnimalFormId}`;
    if (player.devAnimalFormId === 'serpent') {
      const hits = damageTargetsInRange(player.x + player.facing.x * 14, player.y + player.facing.y * 14, 152, Math.max(24, Math.round(baseDamage * 0.6)), {
        source,
        knockback: 54 * (pickupEffects.knockbackMult || 1),
        arcFacing: player.facing,
        arcDegrees: 114,
        includeBehindRadius: 16
      });
      enemies.forEach((enemy) => {
        if (enemy.dead || enemy.friendly) return;
        const dx = enemy.x - player.x;
        const dy = enemy.y - player.y;
        const dist = Math.hypot(dx, dy) || 1;
        const dot = (dx / dist) * player.facing.x + (dy / dist) * player.facing.y;
        if (dist <= 164 && dot > 0.2) {
          enemy.burnTime = Math.max(enemy.burnTime || 0, 1.4);
          enemy.burnTick = 0.28;
          enemy.burnDamage = Math.max(enemy.burnDamage || 0, Math.round(baseDamage * 0.12));
        }
      });
      pushTelegraph({
        kind: 'line',
        x: player.x,
        y: player.y,
        x2: player.x + player.facing.x * 170,
        y2: player.y + player.facing.y * 170,
        life: 0.11,
        color: '#a8ffd1',
        lineWidth: 6
      });
      return hits;
    }
    if (player.devAnimalFormId === 'phoenix') {
      let hits = damageTargetsInRange(player.x, player.y, 128, Math.max(24, Math.round(baseDamage * 0.72)), {
        source,
        knockback: 78,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 136
      });
      for (let i = 0; i < 3; i += 1) {
        const tx = clamp(player.x + (Math.random() - 0.5) * 180, 20, world.width - 20);
        const ty = clamp(player.y + (Math.random() - 0.5) * 180, 20, world.height - 20);
        triggerMeteorStrike(tx, ty, baseDamage * 0.64, 62, source);
      }
      pushRing(player.x, player.y, 40, '#ffc98f', 0.18, 180, 4);
      return hits + 3;
    }
    if (player.devAnimalFormId === 'wolf') {
      const dashDist = 160;
      const startX = player.x;
      const startY = player.y;
      const endX = clamp(startX + player.facing.x * dashDist, player.radius, world.width - player.radius);
      const endY = clamp(startY + player.facing.y * dashDist, player.radius, world.height - player.radius);
      player.x = endX;
      player.y = endY;
      player.invulnerable = Math.max(player.invulnerable, 0.18);
      let hits = damageTargetsInBeam(startX, startY, endX, endY, 22, baseDamage * 0.74, 82, source);
      const swipeX = endX + player.facing.x * 18;
      const swipeY = endY + player.facing.y * 18;
      hits += damageTargetsInRange(swipeX, swipeY, 96, baseDamage * 0.98, {
        source,
        knockback: 116,
        arcFacing: player.facing,
        arcDegrees: 150,
        includeBehindRadius: 20
      });
      hits += damageTargetsInRange(endX, endY, 82, baseDamage * 0.84, {
        source,
        knockback: 102,
        arcFacing: player.facing,
        arcDegrees: 300,
        includeBehindRadius: 18
      });
      pushTelegraph({ kind: 'line', x: startX, y: startY, x2: endX, y2: endY, life: 0.1, color: '#d9e2ff', lineWidth: 5 });
      pushRing(swipeX, swipeY, 34, '#dce6ff', 0.16, 140, 4);
      pushTelegraph({
        kind: 'line',
        x: swipeX - player.facing.y * 32,
        y: swipeY + player.facing.x * 32,
        x2: swipeX + player.facing.y * 32,
        y2: swipeY - player.facing.x * 32,
        life: 0.1,
        color: '#eef4ff',
        lineWidth: 4
      });
      return hits;
    }

    const reach = 460 + Math.min(180, player.energy * 0.44);
    const endX = clamp(player.x + player.facing.x * reach, 16, world.width - 16);
    const endY = clamp(player.y + player.facing.y * reach, 16, world.height - 16);
    let hits = damageTargetsInBeam(player.x, player.y, endX, endY, 24, baseDamage * 0.66, 72, source);
    hits += triggerChainLightning(endX, endY, Math.max(12, baseDamage * 0.32), 5, source) || 0;
    pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2: endX, y2: endY, life: 0.1, color: '#c4e8ff', lineWidth: 4 });
    return hits;
  }

  function createDevHeroVanguardAllies(duration = DEV_GOD_HERO_SUMMON_DURATION) {
    if (!player) return [];
    const allyDefs = [
      { classId: 'knight', color: '#f2b960', accent: '#ffe9c5', attackInterval: 0.62, orbitRadius: 66, orbitSpeed: 1.3, style: 'cleave', damageScale: 0.66 },
      { classId: 'rogue', color: '#63ebcb', accent: '#dffff4', attackInterval: 0.28, orbitRadius: 82, orbitSpeed: 1.55, style: 'dagger', damageScale: 0.48 },
      { classId: 'wizard', color: '#9fb9ff', accent: '#edf2ff', attackInterval: 0.4, orbitRadius: 98, orbitSpeed: 1.4, style: 'arcane', damageScale: 0.56 },
      { classId: 'archer', color: '#a2e585', accent: '#ecffd8', attackInterval: 0.34, orbitRadius: 114, orbitSpeed: 1.46, style: 'arrow', damageScale: 0.52 }
    ];
    return allyDefs.map((def, idx) => ({
      ...def,
      id: `dev-hero-${def.classId}-${Date.now()}-${idx}`,
      x: player.x,
      y: player.y,
      radius: 13,
      orbitAngle: (Math.PI * 2 * idx) / allyDefs.length,
      fireCooldown: 0.14 + idx * 0.05,
      life: duration,
      maxLife: duration,
      animSeed: Math.random() * 100
    }));
  }

  function summonDevHeroAllies() {
    if (!player) return;
    player.devBossFormActive = false;
    player.devBossFormTypeId = null;
    player.devBossFormName = '';
    player.devBossFormSlotCooldowns = [0, 0, 0];
    player.devAnimalFormActive = false;
    player.devAnimalFormId = null;
    player.devAnimalFormName = '';
    player.devAnimalFormTime = 0;
    devHeroAllies = createDevHeroVanguardAllies(DEV_GOD_HERO_SUMMON_DURATION);
    player.devHeroCommandMode = true;
    player.specialActiveTime = DEV_GOD_HERO_SUMMON_DURATION;
    player.specialPulse = 0;
    player.specialAux = 0;
    player.invulnerable = Math.max(player.invulnerable, 0.24);
    pushFloatingText('HERO VANGUARD', player.x, player.y - 40, '#fff4d6', 0.8, 20);
    pushRing(player.x, player.y, player.radius + 30, '#ffe9b0', 0.28, 220, 5);
    kickShake(5.8, 0.12);
  }

  function triggerGodDash() {
    if (!player) return;
    if (player.devBossFormActive) {
      const oldName = player.devBossFormName || 'Boss Form';
      player.devBossFormActive = false;
      player.devBossFormTypeId = null;
      player.devBossFormName = '';
      player.devBossFormSlotCooldowns = [0, 0, 0];
      player.dashCooldown = DEV_GOD_BOSS_FORM_COOLDOWN;
      pushFloatingText(`Exited ${oldName}`, player.x, player.y - 34, '#f2f6ff', 0.34, 13);
      pushRing(player.x, player.y, player.radius + 18, '#d8e0ff', 0.16, 120, 3);
      return;
    }
    const pool = BOSS_ROTATION.filter((id) => id !== player.devBossFormTypeId);
    const pickedId = (pool.length ? pool : BOSS_ROTATION)[Math.floor(Math.random() * Math.max(1, pool.length || BOSS_ROTATION.length))];
    const bossType = BOSS_TYPES[pickedId];
    if (!bossType) return;
    player.devAnimalFormActive = false;
    player.devAnimalFormId = null;
    player.devAnimalFormName = '';
    player.devAnimalFormTime = 0;
    player.devBossFormActive = true;
    player.devBossFormTypeId = pickedId;
    player.devBossFormName = bossType.name;
    player.devBossFormAbilityIndex = -1;
    player.devBossFormSlotCooldowns = [0, 0, 0];
    devHeroAllies = [];
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    player.devHeroCommandMode = false;
    player.dashCooldown = DEV_GOD_BOSS_FORM_COOLDOWN;
    player.invulnerable = Math.max(player.invulnerable, 0.24);
    pushFloatingText(`Boss Form: ${bossType.name}`, player.x, player.y - 36, bossType.accent || '#e6edff', 0.5, 16);
    pushRing(player.x, player.y, player.radius + 26, bossType.color || '#cfd7ff', 0.28, 200, 4);
    kickShake(4.8, 0.1);
  }

  function triggerGodSpecial() {
    if (!player) return;
    summonDevHeroAllies();
  }

  function triggerGodShiftAbility() {
    if (!player) return;
    const form = pickRandomDevAnimalForm(player.devAnimalFormId);
    if (!form) return;
    player.devBossFormActive = false;
    player.devBossFormTypeId = null;
    player.devBossFormName = '';
    player.devBossFormSlotCooldowns = [0, 0, 0];
    player.devAnimalFormActive = true;
    player.devAnimalFormId = form.id;
    player.devAnimalFormName = form.name;
    player.devAnimalFormTime = DEV_GOD_ANIMAL_DURATION;
    player.invulnerable = Math.max(player.invulnerable, 0.28);
    pushFloatingText(`Wildshape: ${form.name}`, player.x, player.y - 34, form.accent || '#eef4ff', 0.48, 16);
    pushRing(player.x, player.y, player.radius + 22, form.color || '#cfdcff', 0.24, 180, 4);
    kickShake(5.2, 0.1);
  }

  function attemptDevSelfDestruct() {
    if (!player || state.phase !== 'playing' || !player.devGodMode) return;
    const blastDamage = Math.max(220, Math.round(player.baseDamage * 3.4 + player.energy * 6.2));
    const blastRadius = 340;
    damageTargetsInRange(player.x, player.y, blastRadius, blastDamage, {
      source: 'god-self-destruct',
      knockback: 220,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: blastRadius + 20
    });
    triggerChainLightning(player.x, player.y, blastDamage * 0.5, 18, 'god-self-destruct');
    for (let i = 0; i < 16; i += 1) {
      const x = clamp(player.x + (Math.random() - 0.5) * 340, 20, world.width - 20);
      const y = clamp(player.y + (Math.random() - 0.5) * 340, 20, world.height - 20);
      triggerMeteorStrike(x, y, blastDamage * (0.46 + Math.random() * 0.3), 62 + Math.random() * 24, 'god-self-destruct');
    }
    pushRing(player.x, player.y, 62, '#fff2bd', 0.5, 460, 8);
    pushRing(player.x, player.y, 110, '#ffcf88', 0.6, 520, 9);
    pushFloatingText('SELF DESTRUCT', player.x, player.y - 42, '#fff2cf', 0.9, 24);
    kickShake(14.5, 0.32);
    player.hp = 0;
    endGame();
  }

  function attemptBossAbility() {
    if (!player || state.phase !== 'playing') return;
    if (player.devGodMode) {
      if (player.devHeroCommandMode && player.specialActiveTime > 0 && devHeroAllies.length) {
        if (player.bossAbilityCooldown > 0) {
          if (Math.random() < 0.35) {
            pushFloatingText(`Shift CD ${player.bossAbilityCooldown.toFixed(1)}s`, player.x, player.y - 30, '#dce3ff', 0.3, 12);
          }
          return;
        }
        player.bossAbilityCooldown = DEV_GOD_HERO_COMMAND_SHIFT_COOLDOWN;
        commandDevHeroAllies('special');
        player.teamShiftCounter = (player.teamShiftCounter || 0) + 1;
        return;
      }
      if (player.devBossFormActive && player.devBossFormTypeId) {
        const baseDamage = Math.round(player.baseDamage * (1 + player.energy * player.energyPower));
        const beforeCd = Array.isArray(player.devBossFormSlotCooldowns) ? (player.devBossFormSlotCooldowns[1] || 0) : 0;
        triggerDevBossFormAbilitySlot(1, baseDamage, getPickupEffects());
        if (Array.isArray(player.devBossFormSlotCooldowns) && (player.devBossFormSlotCooldowns[1] || 0) > beforeCd) {
          player.teamShiftCounter = (player.teamShiftCounter || 0) + 1;
        }
        return;
      }
      if (player.bossAbilityCooldown > 0) {
        if (Math.random() < 0.4) {
          pushFloatingText(`Shift CD ${player.bossAbilityCooldown.toFixed(1)}s`, player.x, player.y - 30, '#dce3ff', 0.3, 12);
        }
        return;
      }
      player.bossAbilityCooldown = DEV_GOD_SHIFT_COOLDOWN;
      triggerGodShiftAbility();
      player.teamShiftCounter = (player.teamShiftCounter || 0) + 1;
      return;
    }
    if (isArcaneDragonFormActive()) {
      if (Math.random() < 0.48) {
        pushFloatingText('Shift sealed in Dragon Form', player.x, player.y - 32, '#dfe8ff', 0.28, 12);
      }
      return;
    }
    const ability = getActiveBossAbility();
    if (!ability) {
      if (Math.random() < 0.42) {
        pushFloatingText('No Shift ability equipped', player.x, player.y - 30, '#d4dcef', 0.26, 12);
      }
      return;
    }
    if (player.bossAbilityCooldown > 0) {
      if (Math.random() < 0.36) {
        pushFloatingText(`Shift CD ${player.bossAbilityCooldown.toFixed(1)}s`, player.x, player.y - 30, '#d4dcef', 0.28, 12);
      }
      return;
    }

    player.bossAbilityCooldown = ability.cooldown || 15;
    triggerShiftCastFx(ability);
    triggerBossPermanentAbility(ability);
    player.teamShiftCounter = (player.teamShiftCounter || 0) + 1;
    pushFloatingText(ability.name, player.x, player.y - 36, ability.color || '#dfe8ff', 0.64, 18);
    pushRing(player.x, player.y, player.radius + 14, ability.color || '#b8c7ff', 0.22, 220, 4);
    kickShake(7.2, 0.18);
  }

  function triggerBossPermanentAbility(ability) {
    if (!ability || !player) return;
    const kind = ability.kind;
    const shiftPower = (2.45 + Math.min(2.2, state.bossRound * 0.088 + player.energy * 0.0029)) * SHIFT_ABILITY_POWER_MULT;
    const shiftDamageByKind = {
      anvilBarrage: 1.24,
      voidRiftStep: 1.2,
      thornRampart: 1.2,
      forgeComet: 1.22,
      absoluteZeroField: 1.18,
      ionCross: 1.19,
      duneRend: 1.2,
      sporeCataclysm: 1.17,
      umbralExecution: 1.3,
      heliosLance: 1.28,
      lunarConstellation: 1.18,
      bloodRite: 1.16,
      glyphLockdown: 1.22,
      skyfall: 1.2,
      catacombOrbit: 1.2,
      mantleBreak: 1.24,
      timeSever: 1.2,
      prismOverdrive: 1.22,
      acidSurge: 1.2,
      bastionDrive: 1.28
    };
    const baseDamage = player.baseDamage * shiftPower * (shiftDamageByKind[kind] || 1.16);
    const fxColor = ability.color || '#d6e2ff';
    const fxAccent = lightenColor(fxColor, 0.2);
    const facing = player.facing;
    const sideX = -facing.y;
    const sideY = facing.x;

    const radialProjectiles = (
      count,
      speed,
      damage,
      type,
      radius = 7,
      life = 1.4,
      pierce = 1,
      angleOffset = 0,
      originX = player.x,
      originY = player.y,
      color = fxColor,
      accent = '#ffffff'
    ) => {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + angleOffset;
        spawnProjectile({
          owner: 'player',
          type,
          x: originX + Math.cos(angle) * 12,
          y: originY + Math.sin(angle) * 12,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius,
          damage,
          life,
          color,
          accent,
          pierce
        });
      }
    };

    const impact = (x, y, radius, damage, knockback = 84, color = fxColor) => {
      damageTargetsInRange(x, y, radius, damage, {
        source: 'special',
        knockback,
        arcFacing: facing,
        arcDegrees: 360,
        includeBehindRadius: radius + 24
      });
      pushRing(x, y, Math.max(26, radius * 0.38), color, 0.3, 230, 5);
    };

    const freezeHostiles = (duration, bossDuration = 0) => {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        enemy.frozenTime = Math.max(enemy.frozenTime || 0, duration);
      });
      if (activeBoss && !activeBoss.dead && bossDuration > 0) {
        activeBoss.empTime = Math.max(activeBoss.empTime || 0, bossDuration);
      }
    };

    if (kind === 'anvilBarrage') {
      for (let lane = -1; lane <= 1; lane += 1) {
        let prevX = player.x + sideX * lane * 48;
        let prevY = player.y + sideY * lane * 48;
        for (let step = 0; step < 7; step += 1) {
          const march = (step - 1.15) * 72;
          const x = clamp(player.x + facing.x * march + sideX * lane * 48, 24, world.width - 24);
          const y = clamp(player.y + facing.y * march + sideY * lane * 48, 24, world.height - 24);
          triggerMeteorStrike(x, y, baseDamage * (1.08 + step * 0.16 - Math.abs(lane) * 0.08), 60 + step * 6);
          if (step > 0) {
            damageTargetsInBeam(prevX, prevY, x, y, 20, baseDamage * 0.76, 78);
            pushTelegraph({ kind: 'line', x: prevX, y: prevY, x2: x, y2: y, life: 0.2, color: fxColor, lineWidth: 4 });
          }
          prevX = x;
          prevY = y;
        }
      }
      impact(player.x, player.y, 148, baseDamage * 1.35, 108);
      radialProjectiles(12, 340, baseDamage * 0.9, 'shift-anvil-frag', 8, 1.4, 2, state.runTime * 0.1, player.x, player.y, fxColor, '#fff3e6');
      kickShake(11.2, 0.25);
      return;
    }

    if (kind === 'voidRiftStep') {
      const fromX = player.x;
      const fromY = player.y;
      const blinkDistance = 240;
      player.x = clamp(player.x + facing.x * blinkDistance, player.radius, world.width - player.radius);
      player.y = clamp(player.y + facing.y * blinkDistance, player.radius, world.height - player.radius);
      player.invulnerable = Math.max(player.invulnerable, 1.08);
      blackHoles.push({
        x: fromX,
        y: fromY,
        radius: 132,
        damage: baseDamage * 1.04,
        tick: 0.11,
        time: 3.1,
        maxTime: 3.1
      });
      blackHoles.push({
        x: player.x,
        y: player.y,
        radius: 164,
        damage: baseDamage * 1.16,
        tick: 0.1,
        time: 3.6,
        maxTime: 3.6
      });
      damageTargetsInBeam(fromX, fromY, player.x, player.y, 44, baseDamage * 1.6, 98);
      pushTelegraph({ kind: 'line', x: fromX, y: fromY, x2: player.x, y2: player.y, life: 0.22, color: fxColor, lineWidth: 6 });
      triggerChainLightning(fromX, fromY, baseDamage * 0.9, 8);
      triggerChainLightning(player.x, player.y, baseDamage * 1.08, 10);
      impact(player.x, player.y, 118, baseDamage * 1.2, 86, fxAccent);
      return;
    }

    if (kind === 'thornRampart') {
      for (let i = 0; i < 26; i += 1) {
        const angle = (Math.PI * 2 * i) / 26;
        const twist = (i % 2 === 0 ? 0.52 : -0.52);
        spawnProjectile({
          owner: 'player',
          type: 'shift-thorn-helix-a',
          x: player.x + Math.cos(angle) * 18,
          y: player.y + Math.sin(angle) * 18,
          vx: Math.cos(angle + twist) * 430,
          vy: Math.sin(angle + twist) * 430,
          radius: 7,
          damage: baseDamage * 0.94,
          life: 1.5,
          color: fxColor,
          accent: '#f6fff9',
          pierce: 3
        });
        spawnProjectile({
          owner: 'player',
          type: 'shift-thorn-helix-b',
          x: player.x + Math.cos(angle + Math.PI) * 14,
          y: player.y + Math.sin(angle + Math.PI) * 14,
          vx: Math.cos(angle - twist) * 370,
          vy: Math.sin(angle - twist) * 370,
          radius: 6,
          damage: baseDamage * 0.86,
          life: 1.35,
          color: fxAccent,
          accent: '#ffffff',
          pierce: 2
        });
        if (i % 4 === 0) {
          const sx = player.x + Math.cos(angle) * 84;
          const sy = player.y + Math.sin(angle) * 84;
          spawnProjectile({
            owner: 'player',
            type: 'shift-thorn-return',
            x: sx,
            y: sy,
            vx: -Math.cos(angle) * 290,
            vy: -Math.sin(angle) * 290,
            radius: 7,
            damage: baseDamage * 0.76,
            life: 0.95,
            color: fxColor,
            accent: '#ffffff',
            pierce: 1
          });
        }
      }
      impact(player.x, player.y, 156, baseDamage * 1.24, 92);
      return;
    }

    if (kind === 'forgeComet') {
      for (let step = 0; step < 6; step += 1) {
        for (let lane = -2; lane <= 2; lane += 1) {
          const laneOffset = lane * 50 + (step % 2 === 0 ? 0 : lane * 8);
          const x = clamp(player.x + facing.x * (84 + step * 88) + sideX * laneOffset, 24, world.width - 24);
          const y = clamp(player.y + facing.y * (84 + step * 88) + sideY * laneOffset, 24, world.height - 24);
          triggerMeteorStrike(x, y, baseDamage * (1 + step * 0.15), 54 + Math.abs(lane) * 6);
        }
      }
      player.powerState.meteorTime = Math.max(player.powerState.meteorTime, 3.6);
      player.powerState.meteorTick = 0.06;
      damageTargetsInBeam(
        player.x - sideX * 36,
        player.y - sideY * 36,
        player.x + facing.x * 520 - sideX * 36,
        player.y + facing.y * 520 - sideY * 36,
        34,
        baseDamage * 1.22,
        92
      );
      damageTargetsInBeam(
        player.x + sideX * 36,
        player.y + sideY * 36,
        player.x + facing.x * 520 + sideX * 36,
        player.y + facing.y * 520 + sideY * 36,
        34,
        baseDamage * 1.22,
        92
      );
      kickShake(9.6, 0.21);
      return;
    }

    if (kind === 'absoluteZeroField') {
      freezeHostiles(2.6, 1.4);
      player.powerState.slowCoreTime = Math.max(player.powerState.slowCoreTime, 5.2);
      player.invulnerable = Math.max(player.invulnerable, 0.6);
      for (let i = 0; i < 6; i += 1) {
        const angle = i * (Math.PI / 6) + state.runTime * 0.2;
        const x1 = clamp(player.x + Math.cos(angle) * 20, 16, world.width - 16);
        const y1 = clamp(player.y + Math.sin(angle) * 20, 16, world.height - 16);
        const x2 = clamp(player.x - Math.cos(angle) * 440, 16, world.width - 16);
        const y2 = clamp(player.y - Math.sin(angle) * 440, 16, world.height - 16);
        damageTargetsInBeam(x1, y1, x2, y2, 24, baseDamage * 1.3, 70);
        pushTelegraph({ kind: 'line', x: x1, y: y1, x2, y2, life: 0.24, color: fxColor, lineWidth: 4 });
      }
      impact(player.x, player.y, 244, baseDamage * 1.72, 76);
      return;
    }

    if (kind === 'ionCross') {
      const len = Math.max(world.width, world.height);
      const rotations = [0, Math.PI / 6, Math.PI / 3];
      rotations.forEach((rot, pass) => {
        const angle = rot + state.runTime * 0.12;
        const dx1 = Math.cos(angle);
        const dy1 = Math.sin(angle);
        const dx2 = -dy1;
        const dy2 = dx1;
        [[dx1, dy1], [dx2, dy2]].forEach((dir) => {
          const x1 = player.x - dir[0] * len;
          const y1 = player.y - dir[1] * len;
          const x2 = player.x + dir[0] * len;
          const y2 = player.y + dir[1] * len;
          damageTargetsInBeam(x1, y1, x2, y2, 28 - pass * 3, baseDamage * (1.22 - pass * 0.12), 88 - pass * 8);
          pushTelegraph({ kind: 'line', x: x1, y: y1, x2, y2, life: 0.2, color: fxColor, lineWidth: 4 });
        });
      });
      triggerChainLightning(player.x, player.y, baseDamage * 1.02, 12);
      impact(player.x, player.y, 140, baseDamage * 1.08, 72);
      return;
    }

    if (kind === 'duneRend') {
      let prevX = player.x;
      let prevY = player.y;
      for (let hop = 0; hop < 4; hop += 1) {
        const offset = Math.sin(state.runTime * 2.3 + hop * 0.9) * 70;
        const tx = clamp(player.x + facing.x * (120 + hop * 84) + sideX * offset, 24, world.width - 24);
        const ty = clamp(player.y + facing.y * (120 + hop * 84) + sideY * offset, 24, world.height - 24);
        damageTargetsInBeam(prevX, prevY, tx, ty, 26, baseDamage * (1.02 + hop * 0.18), 92);
        pushTelegraph({ kind: 'line', x: prevX, y: prevY, x2: tx, y2: ty, life: 0.22, color: fxColor, lineWidth: 5 });
        impact(tx, ty, 110 + hop * 12, baseDamage * (0.9 + hop * 0.14), 98, '#ffd5a2');
        prevX = tx;
        prevY = ty;
      }
      player.x = clamp(prevX, player.radius, world.width - player.radius);
      player.y = clamp(prevY, player.radius, world.height - player.radius);
      player.invulnerable = Math.max(player.invulnerable, 0.58);
      return;
    }

    if (kind === 'sporeCataclysm') {
      const anchors = getNearestTargets(player.x, player.y, 500, 6);
      const points = anchors.length
        ? anchors.map((enemy) => ({ x: enemy.x, y: enemy.y }))
        : Array.from({ length: 6 }, (_, i) => ({
          x: clamp(player.x + Math.cos((Math.PI * 2 * i) / 6 + state.runTime) * (88 + i * 20), 24, world.width - 24),
          y: clamp(player.y + Math.sin((Math.PI * 2 * i) / 6 + state.runTime) * (88 + i * 20), 24, world.height - 24)
        }));
      points.forEach((point, index) => {
        for (let ring = 0; ring < 3; ring += 1) {
          const angle = index * 0.7 + ring * (Math.PI * 2 / 3);
          const px = clamp(point.x + Math.cos(angle) * ring * 24, 20, world.width - 20);
          const py = clamp(point.y + Math.sin(angle) * ring * 24, 20, world.height - 20);
          triggerMeteorStrike(px, py, baseDamage * (0.84 + ring * 0.22), 52 + ring * 10);
        }
        radialProjectiles(8, 250 + index * 20, baseDamage * 0.52, 'shift-spore-seed', 6, 1.2, 1, index * 0.2, point.x, point.y, fxColor, '#edfff5');
      });
      impact(player.x, player.y, 164, baseDamage * 1.2, 78);
      return;
    }

    if (kind === 'umbralExecution') {
      const chain = getNearestTargets(player.x, player.y, 500, 5);
      if (chain.length) {
        chain.forEach((target, index) => {
          const fromX = player.x;
          const fromY = player.y;
          const dx = target.x - player.x;
          const dy = target.y - player.y;
          const len = Math.hypot(dx, dy) || 1;
          player.x = clamp(target.x - (dx / len) * 64, player.radius, world.width - player.radius);
          player.y = clamp(target.y - (dy / len) * 64, player.radius, world.height - player.radius);
          applyDamageToTarget(target, baseDamage * (3.1 - index * 0.36), 130 - index * 10);
          impact(target.x, target.y, 98 + index * 10, baseDamage * (1.04 - index * 0.08), 88);
          pushTelegraph({ kind: 'line', x: fromX, y: fromY, x2: target.x, y2: target.y, life: 0.16, color: fxColor, lineWidth: 4 });
        });
      } else {
        const endX = clamp(player.x + facing.x * 240, player.radius, world.width - player.radius);
        const endY = clamp(player.y + facing.y * 240, player.radius, world.height - player.radius);
        damageTargetsInBeam(player.x, player.y, endX, endY, 30, baseDamage * 1.82, 108);
        player.x = endX;
        player.y = endY;
      }
      player.invulnerable = Math.max(player.invulnerable, 0.95);
      pushRing(player.x, player.y, 42, fxColor, 0.3, 260, 6);
      return;
    }

    if (kind === 'heliosLance') {
      const endX = clamp(player.x + facing.x * 540, 16, world.width - 16);
      const endY = clamp(player.y + facing.y * 540, 16, world.height - 16);
      damageTargetsInBeam(player.x, player.y, endX, endY, 52, baseDamage * 2.36, 126);
      damageTargetsInBeam(player.x - sideX * 34, player.y - sideY * 34, endX - sideX * 34, endY - sideY * 34, 24, baseDamage * 1.38, 86);
      damageTargetsInBeam(player.x + sideX * 34, player.y + sideY * 34, endX + sideX * 34, endY + sideY * 34, 24, baseDamage * 1.38, 86);
      pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2: endX, y2: endY, life: 0.26, color: fxColor, lineWidth: 7 });
      for (let step = 1; step <= 6; step += 1) {
        const px = clamp(player.x + facing.x * (step * 78), 20, world.width - 20);
        const py = clamp(player.y + facing.y * (step * 78), 20, world.height - 20);
        impact(px + sideX * 42, py + sideY * 42, 68, baseDamage * 0.72, 62, '#ffd48f');
        impact(px - sideX * 42, py - sideY * 42, 68, baseDamage * 0.72, 62, '#ffd48f');
      }
      return;
    }

    if (kind === 'lunarConstellation') {
      for (let wave = 0; wave < 2; wave += 1) {
        for (let i = 0; i < 18; i += 1) {
          const angle = (Math.PI * 2 * i) / 18 + wave * 0.2 + state.runTime * 0.15;
          const spin = wave === 0 ? 0.9 : -0.9;
          const speed = wave === 0 ? 360 : 310;
          spawnProjectile({
            owner: 'player',
            type: wave === 0 ? 'shift-lunar-crescent-a' : 'shift-lunar-crescent-b',
            x: player.x + Math.cos(angle) * (12 + wave * 6),
            y: player.y + Math.sin(angle) * (12 + wave * 6),
            vx: Math.cos(angle + spin) * speed,
            vy: Math.sin(angle + spin) * speed,
            radius: 7,
            damage: baseDamage * (0.84 + wave * 0.08),
            life: 1.55 + wave * 0.15,
            color: fxColor,
            accent: '#ffffff',
            pierce: 2
          });
        }
      }
      impact(player.x, player.y, 132, baseDamage * 1.12, 72);
      return;
    }

    if (kind === 'bloodRite') {
      let siphoned = 0;
      let hits = 0;
      getLivingHostiles().forEach((target, index) => {
        const dist = distance(player.x, player.y, target.x, target.y);
        if (dist > 280) return;
        const dmg = baseDamage * (1.18 - Math.min(0.36, index * 0.05));
        applyDamageToTarget(target, dmg, 62);
        siphoned += dmg * 0.28;
        hits += 1;
        pushTelegraph({
          kind: 'line',
          x: target.x,
          y: target.y,
          x2: player.x,
          y2: player.y,
          life: 0.16,
          color: fxColor,
          lineWidth: 3
        });
      });
      impact(player.x, player.y, 220, baseDamage * 1.48, 54);
      const hpBefore = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + Math.max(baseDamage * 0.65, siphoned + hits * baseDamage * 0.18));
      const healed = Math.round(player.hp - hpBefore);
      if (healed > 0) {
        pushFloatingText(`+${healed} HP`, player.x, player.y - 48, '#ffd7e2', 0.45, 16);
      }
      radialProjectiles(14, 300, baseDamage * 0.74, 'shift-blood-wave', 7, 1.45, 2, state.runTime * 0.2, player.x, player.y, fxColor, '#fff2f6');
      return;
    }

    if (kind === 'glyphLockdown') {
      for (let gx = -2; gx <= 2; gx += 1) {
        for (let gy = -2; gy <= 2; gy += 1) {
          const x = clamp(player.x + gx * 74, 20, world.width - 20);
          const y = clamp(player.y + gy * 74, 20, world.height - 20);
          if ((gx + gy) % 2 === 0) {
            triggerMeteorStrike(x, y, baseDamage * 1.02, 52);
          } else {
            impact(x, y, 56, baseDamage * 0.84, 66, fxAccent);
          }
          if (gx < 2) {
            const nx = clamp(player.x + (gx + 1) * 74, 20, world.width - 20);
            damageTargetsInBeam(x, y, nx, y, 14, baseDamage * 0.58, 40);
          }
          if (gy < 2) {
            const ny = clamp(player.y + (gy + 1) * 74, 20, world.height - 20);
            damageTargetsInBeam(x, y, x, ny, 14, baseDamage * 0.58, 40);
          }
        }
      }
      if (activeBoss && !activeBoss.dead) {
        activeBoss.empTime = Math.max(activeBoss.empTime || 0, 1.2);
      }
      pushRing(player.x, player.y, 96, fxColor, 0.34, 230, 5);
      return;
    }

    if (kind === 'skyfall') {
      const targets = getNearestTargets(player.x, player.y, 760, 10);
      if (targets.length) {
        targets.forEach((target, index) => {
          const tx = clamp(target.x + (Math.random() - 0.5) * 26, 24, world.width - 24);
          const ty = clamp(target.y + (Math.random() - 0.5) * 26, 24, world.height - 24);
          triggerMeteorStrike(tx, ty, baseDamage * (1.14 - index * 0.05), 54 + (index % 3) * 8);
          if (index < 6) {
            triggerChainLightning(tx, ty, baseDamage * 0.7, 5);
          }
        });
      }
      for (let i = 0; i < 10; i += 1) {
        const x = 28 + Math.random() * (world.width - 56);
        const y = 28 + Math.random() * (world.height - 56);
        triggerMeteorStrike(x, y, baseDamage * 0.86, 46 + Math.random() * 16);
      }
      triggerChainLightning(player.x, player.y, baseDamage * 1.1, 16);
      pushRing(player.x, player.y, 88, fxColor, 0.34, 280, 6);
      return;
    }

    if (kind === 'catacombOrbit') {
      radialProjectiles(24, 270, baseDamage * 0.9, 'shift-bone-outer', 7, 1.9, 3, state.runTime * 0.14, player.x, player.y, fxColor, '#ffffff');
      radialProjectiles(18, 340, baseDamage * 0.72, 'shift-bone-inner', 6, 1.3, 2, -state.runTime * 0.2, player.x, player.y, fxAccent, '#ffffff');
      getNearestTargets(player.x, player.y, 520, 8).forEach((target, index) => {
        const angle = Math.atan2(target.y - player.y, target.x - player.x);
        spawnProjectile({
          owner: 'player',
          type: 'shift-bone-lance',
          x: player.x + Math.cos(angle) * 20,
          y: player.y + Math.sin(angle) * 20,
          vx: Math.cos(angle) * (390 + index * 14),
          vy: Math.sin(angle) * (390 + index * 14),
          radius: 7,
          damage: baseDamage * 0.86,
          life: 1.35,
          color: fxColor,
          accent: '#ffffff',
          pierce: 3
        });
      });
      impact(player.x, player.y, 148, baseDamage * 1.2, 90);
      return;
    }

    if (kind === 'mantleBreak') {
      [116, 186, 256].forEach((radius, index) => {
        impact(player.x, player.y, radius, baseDamage * (1.46 - index * 0.16), 112 - index * 12, index === 0 ? fxColor : '#ffbe8f');
      });
      damageTargetsInBeam(player.x, player.y, 24, player.y, 28, baseDamage * 1.12, 104);
      damageTargetsInBeam(player.x, player.y, world.width - 24, player.y, 28, baseDamage * 1.12, 104);
      damageTargetsInBeam(player.x, player.y, player.x, 24, 28, baseDamage * 1.12, 104);
      damageTargetsInBeam(player.x, player.y, player.x, world.height - 24, 28, baseDamage * 1.12, 104);
      pushTelegraph({ kind: 'line', x: player.x, y: 24, x2: player.x, y2: world.height - 24, life: 0.2, color: fxColor, lineWidth: 5 });
      pushTelegraph({ kind: 'line', x: 24, y: player.y, x2: world.width - 24, y2: player.y, life: 0.2, color: fxColor, lineWidth: 5 });
      kickShake(10.4, 0.23);
      return;
    }

    if (kind === 'timeSever') {
      const echoTimes = [0.8, 1.6, 2.4];
      const echoes = echoTimes.map((seconds) => {
        const targetTime = state.runTime - seconds;
        let snapshot = null;
        for (let i = playerHistory.length - 1; i >= 0; i -= 1) {
          if (playerHistory[i].t <= targetTime) {
            snapshot = playerHistory[i];
            break;
          }
        }
        return snapshot;
      }).filter(Boolean);
      rewindPlayerState(2.8);
      player.powerState.slowCoreTime = Math.max(player.powerState.slowCoreTime, 4.8);
      player.invulnerable = Math.max(player.invulnerable, 0.72);
      freezeHostiles(1.8, 1.2);
      echoes.forEach((snapshot, index) => {
        impact(snapshot.x, snapshot.y, 122 + index * 16, baseDamage * (1 + index * 0.24), 84, fxColor);
        triggerChainLightning(snapshot.x, snapshot.y, baseDamage * 0.76, 7 - index);
        pushFloatingText('Echo', snapshot.x, snapshot.y - 22, fxAccent, 0.34, 12);
      });
      impact(player.x, player.y, 176, baseDamage * 1.3, 78);
      return;
    }

    if (kind === 'prismOverdrive') {
      const chain = getNearestTargets(player.x, player.y, 740, 12);
      let cx = player.x;
      let cy = player.y;
      chain.forEach((target, index) => {
        const damage = baseDamage * Math.max(0.48, 1.28 - index * 0.06);
        damageTargetsInBeam(cx, cy, target.x, target.y, 22, damage, 74);
        pushTelegraph({
          kind: 'line',
          x: cx,
          y: cy,
          x2: target.x,
          y2: target.y,
          life: 0.2,
          color: fxColor,
          lineWidth: 4
        });
        cx = target.x;
        cy = target.y;
      });
      radialProjectiles(12, 370, baseDamage * 0.66, 'shift-prism-shard', 6, 1.5, 2, Math.random() * Math.PI * 2, player.x, player.y, fxColor, '#ffffff');
      for (let i = 0; i < 10; i += 1) {
        const angle = (Math.PI * 2 * i) / 10 + state.runTime * 0.2;
        const x2 = player.x + Math.cos(angle) * 520;
        const y2 = player.y + Math.sin(angle) * 520;
        damageTargetsInBeam(player.x, player.y, x2, y2, 18, baseDamage * 0.9, 58);
      }
      impact(player.x, player.y, 136, baseDamage * 1.18, 86);
      return;
    }

    if (kind === 'acidSurge') {
      const count = 34;
      for (let i = 0; i < count; i += 1) {
        const spread = (i - (count - 1) / 2) * 0.066;
        const dirX = facing.x * Math.cos(spread) - facing.y * Math.sin(spread);
        const dirY = facing.x * Math.sin(spread) + facing.y * Math.cos(spread);
        spawnProjectile({
          owner: 'player',
          type: 'shift-acid-spray',
          x: player.x + dirX * 16,
          y: player.y + dirY * 16,
          vx: dirX * (470 + Math.abs(spread) * 120),
          vy: dirY * (470 + Math.abs(spread) * 120),
          radius: 7,
          damage: baseDamage * 1.02,
          life: 1.35,
          color: fxColor,
          accent: '#f2fff9',
          pierce: 2
        });
      }
      for (let step = 1; step <= 5; step += 1) {
        const x = clamp(player.x + facing.x * (step * 92) + sideX * Math.sin(step * 1.1) * 40, 20, world.width - 20);
        const y = clamp(player.y + facing.y * (step * 92) + sideY * Math.sin(step * 1.1) * 40, 20, world.height - 20);
        impact(x, y, 88, baseDamage * (0.82 + step * 0.12), 78, '#b9ffd9');
      }
      damageTargetsInBeam(player.x, player.y, player.x + facing.x * 530, player.y + facing.y * 530, 34, baseDamage * 1.44, 98);
      return;
    }

    if (kind === 'bastionDrive') {
      player.invulnerable = Math.max(player.invulnerable, 1.95);
      player.powerState.mirrorFieldTime = Math.max(player.powerState.mirrorFieldTime, 2.6);
      impact(player.x, player.y, 142, baseDamage * 1.56, 120);
      impact(player.x, player.y, 194, baseDamage * 1.36, 132, fxAccent);
      impact(player.x, player.y, 246, baseDamage * 1.18, 146, '#d7e7ff');
      radialProjectiles(20, 330, baseDamage * 0.82, 'shift-bastion-wall', 8, 1.9, 3, state.runTime * 0.12, player.x, player.y, fxColor, '#ffffff');
      if (activeBoss && !activeBoss.dead) {
        activeBoss.stunTime = Math.max(activeBoss.stunTime || 0, 0.45);
      }
      pushRing(player.x, player.y, 68, fxColor, 0.42, 320, 6);
      pushRing(player.x, player.y, 36, fxAccent, 0.32, 190, 4);
      return;
    }

    impact(player.x, player.y, 156, baseDamage * 1.25, 82);
  }

  function getDashVisualPalette(playerRef) {
    if (!playerRef) {
      return { core: '#6be7ff', accent: '#dffaff', ring: '#4ee8ff', trail: '#95f1ff' };
    }

    const isArcaneDragon = isArcaneDragonFormActive(playerRef);
    const isWizardDragonRide = isWizardDragonRideActive(playerRef);
    if (isArcaneDragon || isWizardDragonRide) {
      if (playerRef.dragonStreamKind === 'lightning') {
        return { core: '#9bb7ff', accent: '#f1f6ff', ring: '#b9ccff', trail: '#d8e4ff' };
      }
      return { core: '#ff8a3f', accent: '#ffe6be', ring: '#ffb06f', trail: '#ffd1a2' };
    }

    const key = playerRef.evolvedId || playerRef.classId;
    if (key === 'paladin') return { core: '#ffd08f', accent: '#fff3d5', ring: '#ffe3b0', trail: '#ffeecf' };
    if (key === 'arcane_mage') return { core: '#9fb8ff', accent: '#eff4ff', ring: '#bdd0ff', trail: '#dbe7ff' };
    if (key === 'vampire') return { core: '#ff90ad', accent: '#ffe0ea', ring: '#ffb0c4', trail: '#ffd0de' };
    if (key === 'sniper') return { core: '#d2f3ab', accent: '#f4ffe5', ring: '#e2fbc8', trail: '#ebffd8' };
    if (key === 'knight') return { core: '#ffb97d', accent: '#ffe5bf', ring: '#ffd39f', trail: '#ffebce' };
    if (key === 'wizard') return { core: '#92b0ff', accent: '#e4ecff', ring: '#b4c8ff', trail: '#d2deff' };
    if (key === 'rogue') return { core: '#88f6d9', accent: '#dbfff4', ring: '#a8ffe7', trail: '#cffff3' };
    if (key === 'archer') return { core: '#bde995', accent: '#f2ffe3', ring: '#d3f3b4', trail: '#e6ffd2' };
    return { core: '#6be7ff', accent: '#dffaff', ring: '#4ee8ff', trail: '#95f1ff' };
  }

  function spawnDashBurstFx(playerRef, dirX, dirY, intensity = 1, options = {}) {
    if (!playerRef) return;
    const len = Math.hypot(dirX, dirY) || 1;
    const nx = dirX / len;
    const ny = dirY / len;
    const sideX = -ny;
    const sideY = nx;
    const palette = getDashVisualPalette(playerRef);
    const isDragon = !!options.dragon;
    const x = typeof options.x === 'number' ? options.x : playerRef.x;
    const y = typeof options.y === 'number' ? options.y : playerRef.y;
    const count = Math.round((isDragon ? 17 : 11) * Math.max(0.5, intensity));

    for (let i = 0; i < count; i += 1) {
      const t = i / Math.max(1, count - 1);
      const spread = (Math.random() - 0.5) * (isDragon ? 34 : 18) * (0.55 + t);
      const back = 6 + t * (isDragon ? 34 : 22);
      const px = x - nx * back + sideX * spread;
      const py = y - ny * back + sideY * spread;
      const forward = isDragon ? 34 : 22;
      pushParticle({
        x: px,
        y: py,
        vx: -nx * (forward + Math.random() * forward) + sideX * (Math.random() - 0.5) * (isDragon ? 90 : 50),
        vy: -ny * (forward + Math.random() * forward) + sideY * (Math.random() - 0.5) * (isDragon ? 90 : 50),
        life: (isDragon ? 0.2 : 0.16) + Math.random() * 0.12,
        size: (isDragon ? 2.6 : 2) + Math.random() * (isDragon ? 1.8 : 1.4),
        color: Math.random() < 0.34 ? palette.accent : palette.core
      });
    }

    if (!options.skipRing) {
      pushRing(
        x,
        y,
        playerRef.radius + (isDragon ? 12 : 6),
        palette.ring,
        isDragon ? 0.22 : 0.16,
        isDragon ? 135 : 95,
        isDragon ? 4 : 3
      );
    }

    if (isDragon && !options.skipTelegraph) {
      const wingSpan = playerRef.radius + 22;
      pushTelegraph({
        kind: 'line',
        x: x - sideX * 6,
        y: y - sideY * 6,
        x2: x - nx * 56 - sideX * wingSpan,
        y2: y - ny * 56 - sideY * wingSpan,
        life: 0.12,
        color: palette.trail,
        lineWidth: 3
      });
      pushTelegraph({
        kind: 'line',
        x: x + sideX * 6,
        y: y + sideY * 6,
        x2: x - nx * 56 + sideX * wingSpan,
        y2: y - ny * 56 + sideY * wingSpan,
        life: 0.12,
        color: palette.trail,
        lineWidth: 3
      });
    }
  }

  function isBaseKnightShieldMode(playerRef = player) {
    return !!playerRef
      && playerRef.classId === 'knight'
      && playerRef.evolvedId !== 'paladin'
      && playerRef.knightMode === 'shield';
  }

  function enterRogueGhostMode() {
    if (!player || player.classId !== 'rogue' || player.evolvedId === 'vampire') return;
    player.rogueGhostActive = true;
    player.rogueGhostFirePulse = 0;
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    player.hp = ROGUE_GHOST_MAX_HP;
    pushRing(player.x, player.y, player.radius + 20, '#d9ecff', 0.34, 210, 4);
    pushRing(player.x, player.y, player.radius + 32, '#f1f7ff', 0.24, 160, 3);
    pushFloatingText('Ghost Form', player.x, player.y - 32, '#e8f3ff', 0.56, 16);
    kickShake(5.4, 0.12);
  }

  function exitRogueGhostMode(reason = 'manual') {
    if (!player || !player.rogueGhostActive) return;
    player.rogueGhostActive = false;
    player.rogueGhostFirePulse = 0;
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    player.hp = Math.max(1, Math.round(player.maxHp * 0.5));
    pushRing(player.x, player.y, player.radius + 22, '#c6f0ff', 0.3, 170, 4);
    pushFloatingText(reason === 'broken' ? 'Ghost Broken' : 'Back To Rogue', player.x, player.y - 32, '#d9f0ff', 0.5, 15);
  }

  function toggleKnightMode() {
    if (!player || player.classId !== 'knight' || player.evolvedId === 'paladin') return;
    const nextMode = player.knightMode === 'shield' ? 'blade' : 'shield';
    player.knightMode = nextMode;
    player.knightRushTime = 0;
    player.knightRushHitCooldown = 0;
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    if (nextMode === 'blade') {
      player.knightFlowActiveTime = 0;
      player.knightFlowStoredDamage = 0;
      player.shieldTime = Math.max(0.18, player.shieldTime || 0);
      pushRing(player.x, player.y, player.radius + 18, '#ffd7a6', 0.28, 170, 4);
      pushFloatingText('Blade Mode', player.x, player.y - 30, '#ffe6c7', 0.5, 15);
    } else {
      player.knightFlowActiveTime = 0;
      player.knightFlowStoredDamage = 0;
      player.attackAnimAlt = 1;
      pushRing(player.x, player.y, player.radius + 20, '#c8ecff', 0.32, 190, 4);
      pushFloatingText('Shield Mode', player.x, player.y - 30, '#d9f0ff', 0.5, 15);
    }
    kickShake(4.4, 0.1);
  }

  function activateKnightFlowState() {
    if (!player || !isBaseKnightShieldMode()) return false;
    if ((player.knightFlowCooldown || 0) > 0 || (player.knightFlowActiveTime || 0) > 0) return false;
    player.knightFlowCooldown = KNIGHT_FLOW_COOLDOWN;
    player.knightFlowActiveTime = KNIGHT_FLOW_DURATION;
    player.knightFlowStoredDamage = 0;
    player.knightRushTime = 0;
    player.knightRushHitCooldown = 0;
    player.shieldTime = Math.max(player.shieldTime || 0, KNIGHT_FLOW_DURATION);
    player.invulnerable = Math.max(player.invulnerable, 0.06);
    pushRing(player.x, player.y, player.radius + 30, '#bfe7ff', 0.44, 260, 6);
    pushRing(player.x, player.y, player.radius + 16, '#eaf8ff', 0.34, 180, 4);
    pushTelegraph({
      x: player.x,
      y: player.y,
      radius: player.radius + 34,
      life: 0.32,
      color: '#d7efff',
      lineWidth: 5
    });
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI * 2 * i) / 8;
      pushTelegraph({
        kind: 'line',
        x: player.x + Math.cos(a) * (player.radius + 8),
        y: player.y + Math.sin(a) * (player.radius + 8),
        x2: player.x + Math.cos(a) * (player.radius + 36),
        y2: player.y + Math.sin(a) * (player.radius + 36),
        life: 0.2,
        color: '#c9e8ff',
        lineWidth: 2.8
      });
    }
    pushFloatingText('Flow State', player.x, player.y - 34, '#ddf2ff', 0.58, 17);
    kickShake(5.2, 0.12);
    return true;
  }

  function releaseKnightFlowBurst() {
    if (!player) return;
    const stored = Math.max(0, player.knightFlowStoredDamage || 0);
    const burstDamage = Math.max(24, stored * 1.08);
    const burstRadius = clamp(240 + stored * 0.42, 240, 430);
    const boss = activeBoss && !activeBoss.dead ? activeBoss : null;
    const bossDist = boss ? distance(player.x, player.y, boss.x, boss.y) : Infinity;
    const bossInRange = !!boss && bossDist <= burstRadius + boss.radius;
    const innerHits = damageTargetsInRange(player.x, player.y, burstRadius * 0.72, burstDamage * 1.28, {
      source: 'knight-flow-burst',
      knockback: 184,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: burstRadius
    });
    const outerHits = damageTargetsInRange(player.x, player.y, burstRadius, burstDamage * 0.76, {
      source: 'knight-flow-burst',
      knockback: 138,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: burstRadius + 24
    });
    let extraBossHits = 0;
    if (boss && !bossInRange) {
      const dx = boss.x - player.x;
      const dy = boss.y - player.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = dx / len;
      const ny = dy / len;
      const remoteDamage = burstDamage * 0.68;
      hurtBoss(boss, remoteDamage, nx * 98, ny * 98, 'knight-flow-burst');
      extraBossHits = 1;
      pushTelegraph({
        kind: 'line',
        x: player.x,
        y: player.y,
        x2: boss.x,
        y2: boss.y,
        life: 0.26,
        color: '#d8f1ff',
        lineWidth: 6
      });
      pushRing(boss.x, boss.y, boss.radius + 18, '#bde7ff', 0.24, 180, 4);
    }
    const waveCount = 18;
    for (let i = 0; i < waveCount; i += 1) {
      const angle = (Math.PI * 2 * i) / waveCount;
      spawnProjectile({
        owner: 'player',
        type: 'knight-flow-burst-wave',
        x: player.x + Math.cos(angle) * 14,
        y: player.y + Math.sin(angle) * 14,
        vx: Math.cos(angle) * 380,
        vy: Math.sin(angle) * 380,
        radius: 8,
        damage: Math.round(burstDamage * 0.38),
        life: 0.74,
        color: '#bde8ff',
        accent: '#f3fbff',
        pierce: 1
      });
    }
    for (let i = 0; i < 64; i += 1) {
      const angle = (Math.PI * 2 * i) / 64 + Math.random() * 0.22;
      const speed = 160 + Math.random() * 260;
      pushParticle({
        x: player.x + Math.cos(angle) * 8,
        y: player.y + Math.sin(angle) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.28 + Math.random() * 0.22,
        size: 2.8 + Math.random() * 3,
        color: i % 2 === 0 ? '#edf9ff' : '#9ad3ff'
      });
    }
    pushTelegraph({
      x: player.x,
      y: player.y,
      radius: burstRadius * 0.94,
      life: 0.34,
      color: '#d2ecff',
      lineWidth: 8
    });
    const spokes = 12;
    for (let i = 0; i < spokes; i += 1) {
      const a = (Math.PI * 2 * i) / spokes + Math.random() * 0.06;
      pushTelegraph({
        kind: 'line',
        x: player.x,
        y: player.y,
        x2: player.x + Math.cos(a) * burstRadius,
        y2: player.y + Math.sin(a) * burstRadius,
        life: 0.22,
        color: '#d9f2ff',
        lineWidth: 4
      });
    }
    pushRing(player.x, player.y, 58, '#bde8ff', 0.56, 420, 8);
    pushRing(player.x, player.y, 112, '#dff3ff', 0.46, 380, 7);
    pushRing(player.x, player.y, 188, '#8fc9ff', 0.36, 340, 6);
    pushRing(player.x, player.y, burstRadius * 0.92, '#75beff', 0.3, 320, 6);
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + stored);
    const healed = Math.round(player.hp - hpBefore);
    const hits = innerHits + outerHits + extraBossHits;
    pushFloatingText(`Flow Burst ${Math.round(burstDamage)}`, player.x, player.y - 34, '#e4f4ff', 0.62, 17);
    if (hits > 0) {
      pushFloatingText(`${hits} hit`, player.x, player.y - 56, '#d2ecff', 0.5, 13);
    }
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 78, '#d2ffe5', 0.54, 15);
    }
    player.knightFlowStoredDamage = 0;
    kickShake(12.4, 0.24);
  }

  function triggerKnightShieldRushAttack(damage, pickupEffects) {
    if (!player || !isBaseKnightShieldMode()) return 0;
    const dir = movementDirection();
    const rushX = dir.x === 0 && dir.y === 0 ? player.facing.x : dir.x;
    const rushY = dir.x === 0 && dir.y === 0 ? player.facing.y : dir.y;
    player.facing.x = rushX;
    player.facing.y = rushY;
    player.knightRushDirX = rushX;
    player.knightRushDirY = rushY;
    player.knightRushTime = Math.max(player.knightRushTime || 0, 0.24);
    player.knightRushHitCooldown = 0;
    player.invulnerable = Math.max(player.invulnerable, 0.08);
    const impactDamage = Math.round(damage * 1.12);
    const hits = damageTargetsInRange(player.x + rushX * 16, player.y + rushY * 16, 66, impactDamage, {
      source: 'knight-shield-rush',
      knockback: 118 * (pickupEffects.knockbackMult || 1),
      arcFacing: { x: rushX, y: rushY },
      arcDegrees: 120,
      includeBehindRadius: 14
    });
    pushRing(player.x + rushX * 14, player.y + rushY * 14, 26, '#bfe8ff', 0.22, 165, 4);
    pushFloatingText('Shield Rush', player.x, player.y - 32, '#ddf1ff', 0.34, 13);
    return hits;
  }

  function triggerRogueGhostOrbAttack(damage, pickupEffects) {
    if (!player || !player.rogueGhostActive) return 0;
    const target = findNearestHostileFrom(player.x, player.y);
    const baseDirX = target ? target.x - player.x : player.facing.x;
    const baseDirY = target ? target.y - player.y : player.facing.y;
    const len = Math.hypot(baseDirX, baseDirY) || 1;
    const dirX = baseDirX / len;
    const dirY = baseDirY / len;
    const speed = 520 + player.energy * 0.76;
    const orbDamage = Math.round(damage * 1.02);
    const shotX = player.x + dirX * 16;
    const shotY = player.y + dirY * 16;
    spawnProjectile({
      owner: 'player',
      type: 'rogue-ghost-orb',
      x: shotX,
      y: shotY,
      vx: dirX * speed,
      vy: dirY * speed,
      radius: 9,
      damage: orbDamage,
      life: 1.35,
      color: '#d8f6ff',
      accent: '#ffffff',
      pierce: 0,
      damageSource: 'rogue-ghost-orb'
    });
    player.rogueGhostFirePulse = 0.12;
    pushRing(shotX, shotY, 16, '#dff1ff', 0.14, 110, 3);
    pushTelegraph({
      kind: 'line',
      x: shotX,
      y: shotY,
      x2: shotX + dirX * 74,
      y2: shotY + dirY * 74,
      life: 0.1,
      color: '#e8f4ff',
      lineWidth: 3
    });
    return 0;
  }

  function detonateRogueGhostOrb(projectile, x, y) {
    if (!projectile) return 0;
    const radius = ROGUE_GHOST_ORB_EXPLOSION_RADIUS;
    const damage = Math.max(1, projectile.damage || 1);
    const hits = damageTargetsInRange(x, y, radius, damage, {
      source: 'rogue-ghost-orb',
      knockback: 74,
      arcFacing: player ? player.facing : { x: 1, y: 0 },
      arcDegrees: 360,
      includeBehindRadius: radius + 14
    });
    for (let i = 0; i < 30; i += 1) {
      const angle = (Math.PI * 2 * i) / 30 + Math.random() * 0.32;
      const speed = 110 + Math.random() * 170;
      pushParticle({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.24 + Math.random() * 0.2,
        size: 2.2 + Math.random() * 2.8,
        color: i % 2 === 0 ? '#f6fdff' : '#bfe8ff'
      });
    }
    for (let i = 0; i < 16; i += 1) {
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.2;
      const speed = 56 + Math.random() * 78;
      pushParticle({
        x: x + Math.cos(angle) * 10,
        y: y + Math.sin(angle) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.36 + Math.random() * 0.18,
        size: 2.4 + Math.random() * 1.8,
        color: i % 3 === 0 ? '#ffffff' : '#d2eeff'
      });
    }
    pushTelegraph({
      kind: 'circle',
      x,
      y,
      radius: radius * 0.84,
      life: 0.24,
      color: '#d5eeff',
      lineWidth: 4
    });
    pushRing(x, y, 28, '#edf8ff', 0.24, 190, 5);
    pushRing(x, y, 54, '#d9eeff', 0.22, 210, 5);
    pushRing(x, y, radius * 0.92, '#bfe3ff', 0.2, 240, 6);
    kickShake(4.4, 0.12);
    return hits;
  }

  function convertEnemyToSpiritSlave(enemy) {
    if (!enemy || enemy.dead) return;
    enemy.spiritSlave = true;
    enemy.friendly = true;
    enemy.charmTime = 0;
    enemy.berserkTime = 0;
    enemy.rootTime = 0;
    enemy.frozenTime = 0;
    enemy.empTime = 0;
    enemy.timeBombTimer = 0;
    enemy.spiritSlaveLife = SPIRIT_SLAVE_LIFETIME;
    enemy.spiritSlaveExpireNoDrops = false;
    enemy.hp = Math.max(1, Math.round(enemy.maxHp * 0.44));
    enemy.color = lightenColor(enemy.color || '#cfe3ff', 0.5);
    enemy.accent = '#f5fbff';
    enemy.attackCooldown = Math.max(enemy.attackCooldown || 0, 0.2);
    enemy.hitFlash = 0.2;
    pushRing(enemy.x, enemy.y, enemy.radius + 10, '#f1f8ff', 0.34, 170, 4);
    pushRing(enemy.x, enemy.y, enemy.radius + 18, '#dceeff', 0.22, 130, 3);
    pushFloatingText('Spirit Slave', enemy.x, enemy.y - enemy.radius - 12, '#f0f8ff', 0.48, 14);
  }

  function rollArcaneMageElement() {
    const roll = Math.floor(Math.random() * 4);
    if (roll === 0) return 'ice';
    if (roll === 1) return 'fire';
    if (roll === 2) return 'lightning';
    return 'wind';
  }

  function getArcaneElementVisual(element) {
    if (element === 'ice') {
      return { color: '#a7e6ff', accent: '#f1fbff', telegraph: '#ccf1ff' };
    }
    if (element === 'fire') {
      return { color: '#ffb07a', accent: '#fff0d8', telegraph: '#ffd1ad' };
    }
    if (element === 'lightning') {
      return { color: '#c6d4ff', accent: '#f8fbff', telegraph: '#dce5ff' };
    }
    return { color: '#cdecd8', accent: '#f3fff8', telegraph: '#dff7e9' };
  }

  function findArcaneChainTarget(fromX, fromY, excludedTarget, maxDistance = 240) {
    let best = null;
    let bestDist = Infinity;
    enemies.forEach((enemy) => {
      if (enemy.dead || enemy.friendly) return;
      if (enemy === excludedTarget) return;
      const dist = distance(fromX, fromY, enemy.x, enemy.y);
      if (dist <= maxDistance && dist < bestDist) {
        best = enemy;
        bestDist = dist;
      }
    });
    if (activeBoss && !activeBoss.dead && activeBoss !== excludedTarget) {
      const bossDist = distance(fromX, fromY, activeBoss.x, activeBoss.y);
      if (bossDist <= maxDistance && bossDist < bestDist) {
        best = activeBoss;
      }
    }
    return best;
  }

  function applyArcaneElementHitEffects(target, projectile, hitX, hitY) {
    if (!target || !projectile || !projectile.arcaneElement) return;
    const element = projectile.arcaneElement;

    if (element === 'ice') {
      if (target.isBoss) {
        target.stunTime = Math.max(target.stunTime || 0, 0.08);
      } else {
        target.slowTime = Math.max(target.slowTime || 0, 1.35);
        target.slowFactor = Math.min(target.slowFactor || 1, 0.62);
        target.frozenTime = Math.max(target.frozenTime || 0, 0.04);
      }
      pushRing(hitX, hitY, (target.radius || 16) + 10, '#bdefff', 0.18, 120, 3);
      return;
    }

    if (element === 'fire') {
      const burnPerTick = Math.max(2, Math.round(projectile.damage * 0.24));
      if (target.isBoss) {
        target.burnTime = Math.max(target.burnTime || 0, 1.9);
        target.burnTick = Math.min(target.burnTick || 0.3, 0.3);
        target.burnDamage = Math.max(target.burnDamage || 0, burnPerTick);
      } else {
        target.burnTime = Math.max(target.burnTime || 0, 1.9);
        target.burnTick = Math.min(target.burnTick || 0.3, 0.3);
        target.burnDamage = Math.max(target.burnDamage || 0, burnPerTick);
      }
      pushRing(hitX, hitY, (target.radius || 16) + 8, '#ffbf8f', 0.16, 140, 3);
      return;
    }

    if (element === 'lightning') {
      const chainTarget = findArcaneChainTarget(hitX, hitY, target, 238);
      if (chainTarget) {
        const cdx = chainTarget.x - hitX;
        const cdy = chainTarget.y - hitY;
        const clen = Math.hypot(cdx, cdy) || 1;
        const chainDamage = Math.max(1, projectile.damage * 0.68);
        pushTelegraph({
          kind: 'line',
          x: hitX,
          y: hitY,
          x2: chainTarget.x,
          y2: chainTarget.y,
          life: 0.14,
          color: '#d8e2ff',
          lineWidth: 3
        });
        if (chainTarget.isBoss) {
          hurtBoss(chainTarget, chainDamage, (cdx / clen) * 14, (cdy / clen) * 14, 'arcane-element-lightning');
          chainTarget.stunTime = Math.max(chainTarget.stunTime || 0, 0.06);
        } else {
          hurtEnemy(chainTarget, chainDamage, (cdx / clen) * 20, (cdy / clen) * 20, 'arcane-element-lightning');
        }
        pushRing(chainTarget.x, chainTarget.y, (chainTarget.radius || 16) + 7, '#cfdcff', 0.12, 90, 2);
      }
      return;
    }

    const wx = projectile.vx || 0;
    const wy = projectile.vy || 0;
    const wLen = Math.hypot(wx, wy) || 1;
    if (target.isBoss) {
      target.x += (wx / wLen) * 8;
      target.y += (wy / wLen) * 8;
      target.stunTime = Math.max(target.stunTime || 0, 0.04);
    } else {
      target.x += (wx / wLen) * 28;
      target.y += (wy / wLen) * 28;
    }
    pushRing(hitX, hitY, (target.radius || 16) + 9, '#d9f1e5', 0.14, 110, 2);
  }

  function attemptDash() {
    if (!player || state.phase !== 'playing') return;
    if (player.devGodMode) {
      if (player.devHeroCommandMode && player.specialActiveTime > 0 && devHeroAllies.length) {
        if (player.dashCooldown > 0) {
          if (Math.random() < 0.3) {
            pushFloatingText(`E CD ${player.dashCooldown.toFixed(1)}s`, player.x, player.y - 30, '#f8ecbf', 0.28, 12);
          }
          return;
        }
        player.dashCooldown = DEV_GOD_HERO_COMMAND_DASH_COOLDOWN;
        commandDevHeroAllies('dash');
        player.teamDashCounter = (player.teamDashCounter || 0) + 1;
        return;
      }
      if (player.devBossFormActive) {
        triggerGodDash();
        player.teamDashCounter = (player.teamDashCounter || 0) + 1;
        return;
      }
      if (player.dashCooldown > 0) {
        if (Math.random() < 0.3) {
          pushFloatingText(`E CD ${player.dashCooldown.toFixed(1)}s`, player.x, player.y - 30, '#f8ecbf', 0.28, 12);
        }
        return;
      }
      triggerGodDash();
      player.teamDashCounter = (player.teamDashCounter || 0) + 1;
      return;
    }
    if (isBaseKnightShieldMode()) {
      if ((player.knightFlowActiveTime || 0) > 0) return;
      if ((player.knightFlowCooldown || 0) > 0) {
        if (Math.random() < 0.36) {
          pushFloatingText(`Flow CD ${player.knightFlowCooldown.toFixed(1)}s`, player.x, player.y - 30, '#d4ecff', 0.3, 12);
        }
        return;
      }
      activateKnightFlowState();
      return;
    }

    if (player.dashCooldown > 0 || player.dashTime > 0) return;

    const pickupEffects = getPickupEffects();
    const dir = movementDirection();
    const moveX = dir.x === 0 && dir.y === 0 ? player.facing.x : dir.x;
    const moveY = dir.x === 0 && dir.y === 0 ? player.facing.y : dir.y;
    const dragonMounted = isWizardDragonRideActive(player) || isArcaneDragonFormActive(player);

    player.dashVelX = moveX * player.dashSpeed * pickupEffects.dashSpeedMult;
    player.dashVelY = moveY * player.dashSpeed * pickupEffects.dashSpeedMult;
    player.dashTime = player.dashDurationTime;
    player.dashCooldown = player.dashCooldownTime * pickupEffects.dashCooldownMult;
    player.invulnerable = Math.max(player.invulnerable, player.dashDurationTime * 0.9);
    player.dashVisualTime = Math.max(player.dashVisualTime || 0, dragonMounted ? 0.54 : 0.3);
    player.dashVisualKind = dragonMounted
      ? (player.dragonStreamKind === 'lightning' ? 'dragonLightning' : 'dragonFire')
      : (player.evolvedId || player.classId);
    player.dragonDashFxTime = dragonMounted ? 0.58 : 0;
    player.dragonDashFxKind = player.dragonStreamKind === 'lightning' ? 'lightning' : 'fire';

    spawnDashBurstFx(player, moveX, moveY, dragonMounted ? 1.16 : 0.88, { dragon: dragonMounted });

    if (player.classId === 'archer' && !isEvolutionActive('sniper')) {
      spawnArcherSnare(player.x, player.y, 50, 3.1);
      pushFloatingText('Snare Set', player.x, player.y - 28, '#cbf7ae', 0.3, 12);
    }

    if (pickupEffects.hasDashShock) {
      const shockDamage = 24 + player.baseDamage * 0.65 + player.energy * 0.24;
      damageTargetsInRange(player.x, player.y, 96, shockDamage, {
        source: 'player',
        knockback: 84,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 120
      });
      pushRing(player.x, player.y, 42, '#ffd7a8', 0.2, 170, 4);
      pushFloatingText('Dash Shock', player.x, player.y - 32, '#ffe8c5', 0.22, 12);
    }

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

    const palette = getDashVisualPalette(player);
    pushRing(player.x, player.y, player.radius + (dragonMounted ? 10 : 6), palette.ring, 0.16, 95, dragonMounted ? 4 : 3);
    kickShake(3.2, 0.08);
    player.teamDashCounter = (player.teamDashCounter || 0) + 1;
  }

  function triggerKnightRangedSlashAttack(damage, range, knockback, pickupEffects) {
    if (!player) return 0;
    const reach = Math.max(220, range + 130);
    const slashDamage = Math.round(damage * 0.92);
    const speed = 520 + player.energy * 0.82;
    const laneOffsets = [-1, 0, 1];
    const laneSpacing = 14;
    const laneSpread = 0.08;
    const dirs = [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 0, y: -1 }
    ];
    let hits = 0;

    dirs.forEach((dir, index) => {
      const sideX = -dir.y;
      const sideY = dir.x;
      laneOffsets.forEach((lane) => {
        const spread = lane * laneSpread;
        const cos = Math.cos(spread);
        const sin = Math.sin(spread);
        const dirX = dir.x * cos - dir.y * sin;
        const dirY = dir.x * sin + dir.y * cos;
        const originX = player.x + sideX * lane * laneSpacing;
        const originY = player.y + sideY * lane * laneSpacing;
        const endX = clamp(originX + dirX * reach, 20, world.width - 20);
        const endY = clamp(originY + dirY * reach, 20, world.height - 20);

        pushTelegraph({
          kind: 'line',
          x: originX,
          y: originY,
          x2: endX,
          y2: endY,
          life: 0.18,
          color: '#ffd4ae',
          lineWidth: lane === 0 ? (index % 2 === 0 ? 5.6 : 5) : 4.2
        });

        spawnProjectile({
          owner: 'player',
          type: 'knight-ranged-slash',
          x: originX + dirX * 16,
          y: originY + dirY * 16,
          vx: dirX * speed,
          vy: dirY * speed,
          radius: lane === 0 ? 9 : 8,
          damage: slashDamage,
          life: 0.78,
          color: '#ffcc9a',
          accent: '#fff1d8',
          pierce: 1 + Math.min(1, pickupEffects.projectilePierceBonus || 0)
        });
      });
    });

    hits += damageTargetsInRange(player.x, player.y, 82, Math.round(damage * 0.54), {
      source: 'player',
      knockback: knockback * 0.9,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: 92
    });
    pushRing(player.x, player.y, 58, '#ffd8b1', 0.24, 200, 4);
    pushFloatingText('Ranged Slash x12', player.x, player.y - 34, '#ffe2c2', 0.34, 13);

    return hits;
  }

  function triggerRogueSpinAttack(damage, range, knockback, pickupEffects) {
    if (!player) return 0;
    const spinRadius = Math.max(88, range + 18);
    const spinDamage = Math.round(damage * 1.16);
    const pulseDamage = Math.round(damage * 0.7);
    let hits = damageTargetsInRange(player.x, player.y, spinRadius, spinDamage, {
      source: 'rogue-spin',
      knockback: knockback * 1.14,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: spinRadius
    });

    hits += damageTargetsInRange(player.x, player.y, spinRadius * 0.84, pulseDamage, {
      source: 'rogue-spin',
      knockback: knockback * 0.9,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: spinRadius
    });

    const spinCount = 16;
    for (let i = 0; i < spinCount; i += 1) {
      const angle = (Math.PI * 2 * i) / spinCount + state.runTime * 0.3;
      spawnProjectile({
        owner: 'player',
        type: 'rogue-spin-blade',
        x: player.x + Math.cos(angle) * 12,
        y: player.y + Math.sin(angle) * 12,
        vx: Math.cos(angle) * (360 + player.energy * 0.55),
        vy: Math.sin(angle) * (360 + player.energy * 0.55),
        radius: 6,
        damage: Math.round(damage * 0.46),
        life: 0.66,
        color: '#8effd3',
        accent: '#dffff3',
        pierce: Math.max(0, pickupEffects.projectilePierceBonus || 0),
        damageSource: 'rogue-spin'
      });
    }
    pushRing(player.x, player.y, spinRadius * 0.5, '#7cffe0', 0.26, 190, 5);
    pushFloatingText('Spin Flurry', player.x, player.y - 34, '#aefee8', 0.34, 13);
    return hits;
  }

  function getHostileTargetKey(target) {
    if (!target) return '';
    return target.isBoss ? 'boss' : `enemy-${target.id}`;
  }

  function findArcherBounceTarget(fromX, fromY, visitedSet, radius = 360) {
    let best = null;
    let bestDist = Infinity;
    enemies.forEach((enemy) => {
      if (enemy.dead) return;
      const key = getHostileTargetKey(enemy);
      if (visitedSet.has(key)) return;
      const dist = distance(fromX, fromY, enemy.x, enemy.y);
      if (dist <= radius && dist < bestDist) {
        best = enemy;
        bestDist = dist;
      }
    });
    if (activeBoss && !activeBoss.dead) {
      const bossKey = getHostileTargetKey(activeBoss);
      if (!visitedSet.has(bossKey)) {
        const bossDist = distance(fromX, fromY, activeBoss.x, activeBoss.y);
        if (bossDist <= radius && bossDist < bestDist) {
          best = activeBoss;
        }
      }
    }
    return best;
  }

  function redirectArcherBounceProjectile(projectile, hitTarget) {
    if (!projectile || !hitTarget) return false;
    if ((projectile.archerBounceRemaining || 0) <= 0) return false;
    if (!player || player.classId !== 'archer') return false;

    const visited = projectile.archerVisitedTargets instanceof Set
      ? projectile.archerVisitedTargets
      : new Set(projectile.archerVisitedTargets || []);
    visited.add(getHostileTargetKey(hitTarget));
    const nextTarget = findArcherBounceTarget(
      hitTarget.x,
      hitTarget.y,
      visited,
      projectile.archerBounceRadius || 360
    );
    if (!nextTarget) {
      projectile.archerVisitedTargets = visited;
      return false;
    }

    const dx = nextTarget.x - hitTarget.x;
    const dy = nextTarget.y - hitTarget.y;
    const len = Math.hypot(dx, dy) || 1;
    const dirX = dx / len;
    const dirY = dy / len;
    const speed = Math.max(420, Math.hypot(projectile.vx, projectile.vy));
    projectile.x = hitTarget.x + dirX * (hitTarget.radius + projectile.radius + 8);
    projectile.y = hitTarget.y + dirY * (hitTarget.radius + projectile.radius + 8);
    projectile.vx = dirX * speed;
    projectile.vy = dirY * speed;
    projectile.life = Math.max(projectile.life, 0.55);
    projectile.damage *= projectile.archerBounceDamageMult || 0.84;
    projectile.archerBounceRemaining -= 1;
    visited.add(getHostileTargetKey(nextTarget));
    projectile.archerVisitedTargets = visited;
    pushTelegraph({
      kind: 'line',
      x: hitTarget.x,
      y: hitTarget.y,
      x2: nextTarget.x,
      y2: nextTarget.y,
      life: 0.14,
      color: '#cfeeb9',
      lineWidth: 3
    });
    pushRing(hitTarget.x, hitTarget.y, 20, '#d3f8b7', 0.16, 90, 3);
    return true;
  }

  function spawnArcherSnare(x, y, radius = 48, life = 2.9) {
    if (archerSnares.length > 24) {
      archerSnares.splice(0, archerSnares.length - 24);
    }
    archerSnares.push({
      x,
      y,
      radius,
      life,
      maxLife: life,
      rootedIds: new Set()
    });
    pushRing(x, y, radius * 0.36, '#b9f08f', 0.2, 140, 3);
  }

  function spawnDragonBreathSpriteStream(kind, x1, y1, x2, y2, options = {}) {
    if (!player) return;
    const fire = kind === 'fire';
    const cone = !!options.cone;
    const density = options.density || (fire ? 20 : 16);
    const spread = options.spread || (fire ? 22 : 10);
    const drift = options.drift || (fire ? 18 : 8);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len;
    const ny = dy / len;
    const sideX = -ny;
    const sideY = nx;
    const type = fire ? 'dragon-fire-stream' : 'dragon-lightning-stream';

    for (let i = 0; i < density; i += 1) {
      const rawT = i / Math.max(1, density - 1);
      const t = cone && fire ? Math.pow(rawT, 0.62) : rawT;
      const widthScale = fire
        ? (cone
          ? (0.04 + Math.pow(t, 0.72) * 2.2)
          : (0.18 + t * 1.45))
        : (0.38 + Math.sin(t * Math.PI) * 0.42);
      const lane = (Math.random() - 0.5) * spread * widthScale;
      const px = x1 + dx * t + sideX * lane;
      const py = y1 + dy * t + sideY * lane;
      const speed = fire
        ? (58 + Math.random() * 56)
        : (170 + Math.random() * 115);
      const jitterForward = (Math.random() - 0.5) * (fire ? 0.32 : 0.2);
      const dirX = nx * Math.cos(jitterForward) - ny * Math.sin(jitterForward);
      const dirY = nx * Math.sin(jitterForward) + ny * Math.cos(jitterForward);
      spawnProjectile({
        owner: 'player',
        type,
        x: px,
        y: py,
        vx: dirX * speed + sideX * (Math.random() - 0.5) * drift,
        vy: dirY * speed + sideY * (Math.random() - 0.5) * drift,
        radius: fire ? (7.8 + Math.random() * 3.4) : (4.8 + Math.random() * 1.8),
        damage: 0,
        life: fire ? (0.08 + Math.random() * 0.08) : (0.1 + Math.random() * 0.08),
        color: fire ? '#ff9e4a' : '#a4beff',
        accent: fire ? '#ffe4b8' : '#eff4ff',
        pierce: 0,
        visualOnly: true
      });
    }
  }

  function triggerDragonBreathAttack(damage, breathMode = 'fire', pickupEffects = {}) {
    if (!player) return 0;

    const lightningMode = breathMode === 'lightning';
    const sourceX = player.x + player.facing.x * 20;
    const sourceY = player.y + player.facing.y * 20;
    const streamLength = lightningMode
      ? (316 + Math.min(220, player.energy * 0.7))
      : (116 + Math.min(58, player.energy * 0.22));
    const tipX = clamp(sourceX + player.facing.x * streamLength, 18, world.width - 18);
    const tipY = clamp(sourceY + player.facing.y * streamLength, 18, world.height - 18);
    player.dragonStreamVisualTime = lightningMode ? 0.2 : 0.35;
    player.dragonStreamKind = lightningMode ? 'lightning' : 'fire';

    if (lightningMode) {
      let hits = 0;
      const streamDamage = Math.max(7, Math.round(damage * 0.48));
      hits += damageTargetsInBeam(sourceX, sourceY, tipX, tipY, 24, streamDamage, 56 * (pickupEffects.knockbackMult || 1));
      spawnDragonBreathSpriteStream('lightning', sourceX, sourceY, tipX, tipY, { density: 22, spread: 9, drift: 7 });

      const chainTargets = getNearestTargets(tipX, tipY, 420, 6).filter((target) => {
        const dx = target.x - sourceX;
        const dy = target.y - sourceY;
        const dist = Math.hypot(dx, dy) || 1;
        const dot = (dx / dist) * player.facing.x + (dy / dist) * player.facing.y;
        return dot >= -0.2;
      });
      let cx = tipX;
      let cy = tipY;
      chainTargets.forEach((target, index) => {
        const mult = Math.max(0.5, 1 - index * 0.12);
        const dmg = streamDamage * mult;
        const dx = target.x - cx;
        const dy = target.y - cy;
        const len = Math.hypot(dx, dy) || 1;
        if (target.isBoss) {
          hurtBoss(target, dmg, (dx / len) * 16, (dy / len) * 16, 'dragon-breath-lightning');
        } else {
          hurtEnemy(target, dmg, (dx / len) * 16, (dy / len) * 16, 'dragon-breath-lightning');
        }
        applyArcaneMicroStun(target, target.isBoss ? 0.12 : 0.28);
        spawnDragonBreathSpriteStream('lightning', cx, cy, target.x, target.y, { density: 10, spread: 8, drift: 6 });
        cx = target.x;
        cy = target.y;
        hits += 1;
      });

      for (let i = 0; i < 10; i += 1) {
        const t = Math.random();
        const bx = sourceX + (tipX - sourceX) * t + (Math.random() - 0.5) * 20;
        const by = sourceY + (tipY - sourceY) * t + (Math.random() - 0.5) * 20;
        pushParticle({
          x: bx,
          y: by,
          vx: (Math.random() - 0.5) * 55,
          vy: (Math.random() - 0.5) * 55,
          life: 0.12 + Math.random() * 0.08,
          size: 1.8 + Math.random() * 1.4,
          color: Math.random() < 0.5 ? '#ecf2ff' : '#b2c8ff'
        });
      }
      pushRing(sourceX, sourceY, 24, '#d2ddff', 0.16, 120, 3);
      return hits;
    }

    const coneDamage = Math.max(4, Math.round(damage * 0.3));
    const hits = damageTargetsInRange(sourceX, sourceY, streamLength, coneDamage, {
      source: 'dragon-breath-fire',
      knockback: 40 * (pickupEffects.knockbackMult || 1),
      arcFacing: player.facing,
      arcDegrees: 118,
      includeBehindRadius: 14
    });
    for (let i = 0; i < 22; i += 1) {
      const t = Math.pow(Math.random(), 0.68);
      const halfCone = 0.52;
      const angleJitter = (Math.random() - 0.5) * halfCone * (0.25 + t * 1.9);
      const dirX = player.facing.x * Math.cos(angleJitter) - player.facing.y * Math.sin(angleJitter);
      const dirY = player.facing.x * Math.sin(angleJitter) + player.facing.y * Math.cos(angleJitter);
      const dist = streamLength * t;
      const px = sourceX + dirX * dist + (Math.random() - 0.5) * 10;
      const py = sourceY + dirY * dist + (Math.random() - 0.5) * 10;
      pushParticle({
        x: px,
        y: py,
        vx: dirX * (52 + Math.random() * 96) + (Math.random() - 0.5) * 56,
        vy: dirY * (52 + Math.random() * 96) + (Math.random() - 0.5) * 56,
        life: 0.1 + Math.random() * 0.1,
        size: 2 + Math.random() * 2.3,
        color: Math.random() < 0.5 ? '#ffd7a1' : '#ff8f4d'
      });
    }
    pushRing(sourceX, sourceY, 26, '#ffc487', 0.18, 140, 3);
    return hits;
  }

  function triggerWizardFreezePassive(baseDamage) {
    if (!player) return;
    const candidates = getNearestTargets(player.x, player.y, 250, 6);
    if (!candidates.length) return;
    let frozen = 0;
    candidates.forEach((target, index) => {
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const len = Math.hypot(dx, dy) || 1;
      const dmg = baseDamage * Math.max(0.42, 0.84 - index * 0.1);
      if (target.isBoss) {
        hurtBoss(target, dmg, (dx / len) * 10, (dy / len) * 10, 'wizard-passive-freeze');
        applyArcaneMicroStun(target, 0.42);
      } else {
        hurtEnemy(target, dmg, (dx / len) * 10, (dy / len) * 10, 'wizard-passive-freeze');
        target.frozenTime = Math.max(target.frozenTime || 0, 1.3);
      }
      frozen += 1;
    });
    pushRing(player.x, player.y, 40, '#cfe8ff', 0.24, 180, 4);
    pushFloatingText(`Frozen ${frozen}`, player.x, player.y - 36, '#d9eeff', 0.42, 13);
  }

  function triggerWizardLightningStormPassive(baseDamage) {
    if (!player) return;
    const strikes = 8;
    for (let i = 0; i < strikes; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 260;
      const x = clamp(player.x + Math.cos(angle) * radius, 24, world.width - 24);
      const y = clamp(player.y + Math.sin(angle) * radius, 24, world.height - 24);
      pushTelegraph({
        kind: 'line',
        x,
        y: Math.max(0, y - 150),
        x2: x,
        y2: y,
        life: 0.11,
        color: '#c8d8ff',
        lineWidth: 3
      });
      damageTargetsInRange(x, y, 64, baseDamage * 1.08, {
        source: 'wizard-passive-storm',
        knockback: 54,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 90
      });
      pushRing(x, y, 22, '#d7e2ff', 0.16, 120, 3);
    }
    triggerChainLightning(player.x, player.y, baseDamage * 0.95, 10);
    pushFloatingText('Lightning Storm', player.x, player.y - 52, '#d8e4ff', 0.5, 14);
  }

  function triggerWizardBlackHolePassive(baseDamage) {
    if (!player) return;
    const anchor = getNearestTargets(player.x, player.y, 420, 1)[0];
    const holeX = anchor ? anchor.x : clamp(player.x + player.facing.x * 120, 26, world.width - 26);
    const holeY = anchor ? anchor.y : clamp(player.y + player.facing.y * 120, 26, world.height - 26);
    blackHoles.push({
      x: holeX,
      y: holeY,
      radius: 240,
      damage: baseDamage * 0.92,
      tick: 0.11,
      time: 3.8,
      maxTime: 3.8
    });
    pushRing(holeX, holeY, 52, '#c7cbff', 0.32, 250, 5);
    pushFloatingText('Void Collapse', holeX, holeY - 26, '#dce0ff', 0.54, 14);
  }

  function triggerWizardPassiveProcs(baseDamage) {
    if (!player || player.classId !== 'wizard' || player.evolvedId === 'arcane_mage') return;
    if (Math.random() < 0.1) {
      triggerWizardFreezePassive(baseDamage);
    }
    if (Math.random() < 0.05) {
      triggerWizardLightningStormPassive(baseDamage);
    }
    if (Math.random() < 0.01) {
      triggerWizardBlackHolePassive(baseDamage);
    }
  }

  function triggerArcherPrimaryAttack(damage, chargedShot) {
    if (!player) return 0;
    const target = findNearestHostileFrom(player.x, player.y);
    const baseDirX = target ? target.x - player.x : player.facing.x;
    const baseDirY = target ? target.y - player.y : player.facing.y;
    const baseLen = Math.hypot(baseDirX, baseDirY) || 1;
    const dirX = baseDirX / baseLen;
    const dirY = baseDirY / baseLen;
    const arrowSpeed = 540 + player.energy * 0.9;
    const arrowDamage = Math.round(damage * (chargedShot ? 1.16 : 0.94));
    const radius = chargedShot ? 7 : 6;
    const arrowLife = chargedShot ? 1.25 : 1.05;
    const spread = chargedShot ? 0 : (Math.random() - 0.5) * 0.05;
    const cos = Math.cos(spread);
    const sin = Math.sin(spread);
    const vx = (dirX * cos - dirY * sin) * arrowSpeed;
    const vy = (dirX * sin + dirY * cos) * arrowSpeed;
    const hitTrail = chargedShot ? '#d6f9bf' : '#b9f2a4';
    const shotX = player.x + dirX * 18;
    const shotY = player.y + dirY * 18;

    spawnProjectile({
      owner: 'player',
      type: chargedShot ? 'archer-charged-arrow' : 'archer-arrow',
      x: shotX,
      y: shotY,
      vx,
      vy,
      radius,
      damage: arrowDamage,
      life: arrowLife,
      color: hitTrail,
      accent: '#ffffff',
      pierce: 0,
      archerBounceRemaining: chargedShot ? 3 : 0,
      archerBounceRadius: 360,
      archerBounceDamageMult: 0.84,
      archerVisitedTargets: new Set()
    });

    pushTelegraph({
      kind: 'line',
      x: shotX,
      y: shotY,
      x2: shotX + dirX * (chargedShot ? 90 : 66),
      y2: shotY + dirY * (chargedShot ? 90 : 66),
      life: chargedShot ? 0.18 : 0.12,
      color: chargedShot ? '#eaffd0' : '#d6f6b5',
      lineWidth: chargedShot ? 3.8 : 3.1
    });
    const particleCount = chargedShot ? 8 : 4;
    for (let i = 0; i < particleCount; i += 1) {
      const jitter = (Math.random() - 0.5) * Math.PI * 0.22;
      const pxDirX = dirX * Math.cos(jitter) - dirY * Math.sin(jitter);
      const pxDirY = dirX * Math.sin(jitter) + dirY * Math.cos(jitter);
      const speed = chargedShot ? 100 + Math.random() * 85 : 75 + Math.random() * 52;
      pushParticle({
        x: shotX + pxDirX * (8 + Math.random() * 5),
        y: shotY + pxDirY * (8 + Math.random() * 5),
        vx: pxDirX * speed,
        vy: pxDirY * speed,
        life: chargedShot ? 0.3 : 0.22,
        size: chargedShot ? 3.1 : 2.3,
        color: chargedShot ? '#eeffd5' : '#d8f8b8'
      });
    }
    pushRing(player.x + dirX * (player.radius + 10), player.y + dirY * (player.radius + 10), chargedShot ? 22 : 16, hitTrail, 0.12, 110, 2);
    if (chargedShot) {
      pushRing(shotX + dirX * 8, shotY + dirY * 8, 28, '#e9ffd2', 0.18, 150, 3);
      pushFloatingText('Charged Arrow', player.x, player.y - 33, '#daf9c5', 0.26, 12);
    }
    return 0;
  }

  function triggerSniperPrimaryAttack(damage, ricochetShot) {
    if (!player) return 0;
    const target = findNearestHostileFrom(player.x, player.y);
    const baseDirX = target ? target.x - player.x : player.facing.x;
    const baseDirY = target ? target.y - player.y : player.facing.y;
    const baseLen = Math.hypot(baseDirX, baseDirY) || 1;
    const dirX = baseDirX / baseLen;
    const dirY = baseDirY / baseLen;
    const shotSpeed = 760 + player.energy * 1.05;
    const shotDamage = Math.round(damage * (ricochetShot ? 1.08 : 1));
    const spread = (Math.random() - 0.5) * (ricochetShot ? 0.018 : 0.03);
    const cos = Math.cos(spread);
    const sin = Math.sin(spread);
    const vx = (dirX * cos - dirY * sin) * shotSpeed;
    const vy = (dirX * sin + dirY * cos) * shotSpeed;
    const shotX = player.x + dirX * 18;
    const shotY = player.y + dirY * 18;

    spawnProjectile({
      owner: 'player',
      type: ricochetShot ? 'sniper-ricochet' : 'sniper-round',
      x: shotX,
      y: shotY,
      vx,
      vy,
      radius: ricochetShot ? 8 : 7,
      damage: shotDamage,
      life: 1.3,
      color: ricochetShot ? '#efffd4' : '#ddf6bd',
      accent: '#ffffff',
      pierce: ricochetShot ? 1 : 0,
      archerBounceRemaining: ricochetShot ? 5 : 0,
      archerBounceRadius: 420,
      archerBounceDamageMult: 0.9,
      archerVisitedTargets: new Set()
    });

    pushTelegraph({
      kind: 'line',
      x: shotX,
      y: shotY,
      x2: shotX + dirX * 150,
      y2: shotY + dirY * 150,
      life: 0.14,
      color: ricochetShot ? '#f0ffda' : '#def6bb',
      lineWidth: ricochetShot ? 4 : 3
    });
    pushRing(shotX, shotY, ricochetShot ? 22 : 16, ricochetShot ? '#edffd2' : '#d6f2b5', 0.14, 120, 3);
    if (ricochetShot) {
      pushFloatingText('Ricochet Round', player.x, player.y - 34, '#e8ffcf', 0.28, 12);
    }
    return 0;
  }

  function triggerArcaneMagePrimaryAttack(damage, pickupEffects) {
    if (!player) return 0;
    const boltCount = 3 + Math.max(0, pickupEffects.extraAttackProjectiles || 0);
    const targets = getNearestTargets(player.x, player.y, 460, boltCount);
    if (!targets.length) {
      const speed = 640 + player.energy * 0.9;
      const element = rollArcaneMageElement();
      const visual = getArcaneElementVisual(element);
      spawnProjectile({
        owner: 'player',
        type: `arcane-mage-${element}-bolt`,
        x: player.x + player.facing.x * 16,
        y: player.y + player.facing.y * 16,
        vx: player.facing.x * speed,
        vy: player.facing.y * speed,
        radius: 6,
        damage: Math.round(damage * 0.62),
        life: 0.72,
        color: visual.color,
        accent: visual.accent,
        arcaneElement: element,
        pierce: 0
      });
      return 0;
    }

    targets.forEach((target, index) => {
      const element = rollArcaneMageElement();
      const visual = getArcaneElementVisual(element);
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const len = Math.hypot(dx, dy) || 1;
      const dirX = dx / len;
      const dirY = dy / len;
      const speed = 700 + player.energy * 0.88 + index * 22;
      spawnProjectile({
        owner: 'player',
        type: `arcane-mage-${element}-bolt`,
        x: player.x + dirX * 16,
        y: player.y + dirY * 16,
        vx: dirX * speed,
        vy: dirY * speed,
        radius: 6,
        damage: Math.round(damage * Math.max(0.44, 0.66 - index * 0.06)),
        life: 0.82,
        color: visual.color,
        accent: visual.accent,
        arcaneElement: element,
        pierce: 0
      });
      pushTelegraph({
        kind: 'line',
        x: player.x,
        y: player.y,
        x2: target.x,
        y2: target.y,
        life: 0.08,
        color: visual.telegraph,
        lineWidth: 2
      });
    });

    pushRing(player.x, player.y, player.radius + 10, '#c7d8ff', 0.14, 110, 3);
    return targets.length;
  }

  function triggerVampireBloodSlashAttack(damage, range, knockback, pickupEffects) {
    if (!player) return 0;
    const target = findNearestHostileFrom(player.x, player.y);
    const baseDirX = target ? target.x - player.x : player.facing.x;
    const baseDirY = target ? target.y - player.y : player.facing.y;
    const baseLen = Math.hypot(baseDirX, baseDirY) || 1;
    const dirXBase = baseDirX / baseLen;
    const dirYBase = baseDirY / baseLen;
    const volley = 3;
    const baseSpeed = 440 + player.energy * 0.54;

    for (let i = 0; i < volley; i += 1) {
      const lane = i - 1;
      const spread = lane * 0.16;
      const dirX = player.facing.x * Math.cos(spread) - player.facing.y * Math.sin(spread);
      const dirY = player.facing.x * Math.sin(spread) + player.facing.y * Math.cos(spread);
      const aimX = dirX * 0.55 + dirXBase * 0.45;
      const aimY = dirY * 0.55 + dirYBase * 0.45;
      const aimLen = Math.hypot(aimX, aimY) || 1;
      const blendedX = aimX / aimLen;
      const blendedY = aimY / aimLen;
      spawnProjectile({
        owner: 'player',
        type: 'vampire-bat-boomerang',
        x: player.x + blendedX * 16,
        y: player.y + blendedY * 16,
        vx: blendedX * baseSpeed,
        vy: blendedY * baseSpeed,
        radius: lane === 0 ? 8 : 7,
        damage: Math.round(damage * (lane === 0 ? 0.62 : 0.54)),
        life: 1.15,
        color: '#ff99b1',
        accent: '#fff2f6',
        pierce: 0,
        returnToPlayer: true,
        returnDelay: 0.2 + Math.abs(lane) * 0.05,
        returnSpeed: 780 + player.energy * 0.64,
        boomerangCurve: lane * 2.4,
        boomerangCurveDecay: 3.1,
        damageSource: 'vampire-bat-boomerang'
      });
    }
    pushRing(player.x, player.y, Math.max(30, range * 0.34), '#ff9eb6', 0.2, 140, 4);
    pushFloatingText('Bat Boomerangs', player.x, player.y - 30, '#ffc4d2', 0.22, 12);
    return 0;
  }

  function triggerPaladinSwordCharge(damage, knockback, pickupEffects) {
    if (!player) return false;
    if (player.paladinSwordsLaunched || player.paladinChargeTime > 0) return false;
    player.paladinChargeTime = 0.18;
    player.paladinQueuedDamage = Math.round(damage * 0.92);
    player.paladinQueuedKnockback = knockback * 0.92;
    player.paladinQueuedPierce = 1 + Math.max(0, pickupEffects.projectilePierceBonus || 0);
    pushRing(player.x, player.y, player.radius + 20, '#ffe7b9', 0.2, 120, 3);
    pushFloatingText('Sword Volley', player.x, player.y - 32, '#ffedc7', 0.22, 12);
    return true;
  }

  function getPaladinOrbitAngle(index) {
    return (Math.PI * 2 * (index % PALADIN_ORBIT_SWORD_COUNT)) / PALADIN_ORBIT_SWORD_COUNT;
  }

  function launchPaladinSwords() {
    if (!player) return;
    const baseDamage = Math.max(1, player.paladinQueuedDamage || Math.round(player.baseDamage * 0.9));
    const baseKnockback = player.paladinQueuedKnockback || 24;
    for (let i = 0; i < PALADIN_ORBIT_SWORD_COUNT; i += 1) {
      const angle = getPaladinOrbitAngle(i);
      spawnProjectile({
        owner: 'player',
        type: 'paladin-sword',
        x: player.x + Math.cos(angle) * (player.radius + 8),
        y: player.y + Math.sin(angle) * (player.radius + 8),
        vx: Math.cos(angle) * (560 + player.energy * 0.65),
        vy: Math.sin(angle) * (560 + player.energy * 0.65),
        radius: 8,
        damage: baseDamage,
        life: 1.25,
        color: '#ffe4ad',
        accent: '#fff9e9',
        pierce: player.paladinQueuedPierce || 1,
        returnToPlayer: true,
        returnDelay: 0.5,
        returnSpeed: 860,
        knockbackScale: baseKnockback
      });
    }
    player.paladinSwordsLaunched = true;
    player.paladinSwordReturnTimer = 0.5;
    player.paladinQueuedDamage = 0;
    player.paladinQueuedKnockback = 0;
    player.paladinQueuedPierce = 1;
    pushRing(player.x, player.y, player.radius + 12, '#ffe5b0', 0.16, 140, 3);
    kickShake(4.1, 0.08);
  }

  function updatePaladinOrbitSwordDamage(dt, pickupEffects) {
    if (!player || player.evolvedId !== 'paladin' || player.paladinSwordsLaunched) return;
    player.paladinOrbitHitTimer = Math.max(0, (player.paladinOrbitHitTimer || 0) - dt);
    if (player.paladinOrbitHitTimer > 0) return;
    player.paladinOrbitHitTimer = PALADIN_ORBIT_DAMAGE_INTERVAL;

    const orbitDamage = Math.max(8, Math.round(player.baseDamage * PALADIN_ORBIT_DAMAGE_MULT * (pickupEffects.damageMult || 1)));
    const knockback = PALADIN_ORBIT_KNOCKBACK * (pickupEffects.knockbackMult || 1);
    let totalHits = 0;

    for (let i = 0; i < PALADIN_ORBIT_SWORD_COUNT; i += 1) {
      const angle = getPaladinOrbitAngle(i);
      const sx = player.x + Math.cos(angle) * (player.radius + PALADIN_ORBIT_RADIUS);
      const sy = player.y + Math.sin(angle) * (player.radius + PALADIN_ORBIT_RADIUS);
      const hits = damageTargetsInRange(sx, sy, PALADIN_ORBIT_CONTACT_RADIUS, orbitDamage, {
        source: 'paladin-orbit-sword',
        knockback,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: PALADIN_ORBIT_CONTACT_RADIUS + 24
      });
      if (hits > 0) {
        totalHits += hits;
        pushRing(sx, sy, PALADIN_ORBIT_CONTACT_RADIUS * 0.52, '#ffecc6', 0.12, 90, 3);
      }
    }

    if (totalHits > 0) {
      kickShake(1.5, 0.04);
    }
  }

  function attemptAttack() {
    if (!player || state.phase !== 'playing') return;
    if (player.attackCooldown > 0 || player.dashTime > 0) return;

    if (player.devGodMode) {
      const powerup = getBossPowerupModifiers();
      const pickupEffects = getPickupEffects();
      player.basicAttackCount = (player.basicAttackCount || 0) + 1;
      player.attackCooldown = Math.max(
        0.04,
        (player.attackCooldownTime / (powerup.attackSpeedMult * pickupEffects.attackSpeedMult)) * 0.84
      );
      player.attackAnimTime = player.attackAnimDuration;
      player.attackAnimAlt *= -1;

      const powerMult = 1 + player.energy * player.energyPower;
      const crit = Math.random() < 0.995;
      const critMult = crit ? 2.2 * pickupEffects.critDamageMult : 1;
      const damage = Math.round(player.baseDamage * powerMult * powerup.damageMult * pickupEffects.damageMult * critMult);
      let hits = 0;
      if (player.devHeroCommandMode && player.specialActiveTime > 0 && devHeroAllies.length) {
        hits = commandDevHeroAllies('main');
      } else if (player.devAnimalFormActive && player.devAnimalFormId) {
        hits = triggerDevAnimalMainAttack(damage, pickupEffects);
      } else if (player.devBossFormActive && player.devBossFormTypeId) {
        hits = triggerDevBossFormMainAttack(damage, pickupEffects);
      } else {
        hits = triggerGodMainAttack(damage, pickupEffects);
      }
      if (hits > 0 && crit) {
        pushFloatingText('DIVINE CRIT', player.x, player.y - 30, '#fff0b5', 0.36, 18);
      }
      player.teamAttackCounter = (player.teamAttackCounter || 0) + 1;
      return;
    }

    const evolvedId = player.evolvedId || '';
    const isPaladin = evolvedId === 'paladin';
    const isArcaneMage = evolvedId === 'arcane_mage';
    const isVampire = evolvedId === 'vampire';
    const isSniper = evolvedId === 'sniper';
    const isWizardDragonRide = isWizardDragonRideActive(player);
    const isArcaneDragon = isArcaneDragonFormActive(player);
    const isBaseKnightShield = isBaseKnightShieldMode(player);
    const isBaseRogueGhost = player.classId === 'rogue' && !isVampire && player.rogueGhostActive;
    const dragonMounted = isWizardDragonRide || isArcaneDragon;
    if (isPaladin && (player.paladinSwordsLaunched || player.paladinChargeTime > 0)) return;

    const powerup = getBossPowerupModifiers();
    const pickupEffects = getPickupEffects();
    player.basicAttackCount = (player.basicAttackCount || 0) + 1;
    const knightRangedSlash = player.classId === 'knight' && !isPaladin && !isBaseKnightShield && player.basicAttackCount % 2 === 0;
    const rogueSpinAttack = player.classId === 'rogue' && !isVampire && !isBaseRogueGhost && player.basicAttackCount % 5 === 0;
    const archerChargedShot = player.classId === 'archer' && !isSniper && player.basicAttackCount % 3 === 0;
    const sniperRicochetShot = isSniper && player.basicAttackCount % 2 === 0;
    player.attackCooldown = player.attackCooldownTime / (powerup.attackSpeedMult * pickupEffects.attackSpeedMult);
    if (isBaseRogueGhost) {
      player.attackCooldown = (CHARACTER_TYPES.knight.attackCooldown * ROGUE_GHOST_ATTACK_COOLDOWN_MULT) / (powerup.attackSpeedMult * pickupEffects.attackSpeedMult);
    }
    if (isSniper && player.specialActiveTime > 0) {
      player.attackCooldown = Math.min(player.attackCooldown, 0.2);
    }
    player.attackAnimTime = player.attackAnimDuration;
    if (player.classId !== 'wizard' && !isArcaneMage) {
      player.attackAnimAlt *= -1;
    }

    const powerMult = 1 + player.energy * player.energyPower;
    const critChance = clamp(
      player.critChance + powerup.critChanceBonus + pickupEffects.critChanceBonus,
      0,
      0.97
    );
    const crit = Math.random() < critChance;
    const critMult = crit ? 1.7 * pickupEffects.critDamageMult : 1;
    let damage = Math.round(player.baseDamage * powerMult * powerup.damageMult * pickupEffects.damageMult * critMult);
    if (player.classId === 'wizard' && !isArcaneMage) {
      damage = Math.round(damage * 0.68);
    }

    let range = player.attackRange;
    range += pickupEffects.rangeBonus;
    if (player.attackKind === 'flurry' && !isVampire) {
      range += 6;
    } else if (player.attackKind === 'archery') {
      range += isSniper ? 24 : 18;
    }
    let attackArcDegrees = player.attackKind === 'arcane' ? 260 : (player.attackKind === 'archery' ? 150 : 220);
    let attackBehindRadius = 42;
    if (player.classId === 'knight' && !knightRangedSlash && !isPaladin && !isBaseKnightShield) {
      // Knight swings are intentionally wide-area shockwaves now.
      range += 64;
      attackArcDegrees = 360;
      attackBehindRadius = range;
    } else if (isVampire) {
      range += 34;
      attackArcDegrees = 300;
      attackBehindRadius = 70;
    } else if (rogueSpinAttack) {
      range += 34;
      attackArcDegrees = 360;
      attackBehindRadius = range;
    }

    const baseKnockback = 28 * pickupEffects.knockbackMult;
    let hits = 0;
    if (dragonMounted) {
      const breathTarget = findNearestHostileFrom(player.x, player.y);
      if (breathTarget) {
        const tx = breathTarget.x - player.x;
        const ty = breathTarget.y - player.y;
        const tLen = Math.hypot(tx, ty) || 1;
        player.facing.x = tx / tLen;
        player.facing.y = ty / tLen;
      }
      const breathMode = isArcaneDragon
        ? (Math.random() < 0.5 ? 'fire' : 'lightning')
        : 'fire';
      const dragonDamage = Math.round(damage * (
        breathMode === 'lightning'
          ? (isArcaneDragon ? 0.54 : 0.5)
          : (isArcaneDragon ? 0.44 : 0.4)
      ));
      hits = triggerDragonBreathAttack(dragonDamage, breathMode, pickupEffects);
      player.attackCooldown = Math.min(player.attackCooldown, breathMode === 'lightning' ? 0.16 : 0.06);
      if (isWizardDragonRide) {
        triggerWizardPassiveProcs(damage);
      }
    } else if (isPaladin) {
      triggerPaladinSwordCharge(damage, baseKnockback, pickupEffects);
    } else if (isArcaneMage) {
      hits = triggerArcaneMagePrimaryAttack(damage, pickupEffects);
    } else if (isVampire) {
      hits = triggerVampireBloodSlashAttack(damage, range, baseKnockback, pickupEffects);
    } else if (isBaseRogueGhost) {
      hits = triggerRogueGhostOrbAttack(damage, pickupEffects);
    } else if (isSniper) {
      hits = triggerSniperPrimaryAttack(damage, sniperRicochetShot);
    } else if (player.classId === 'archer') {
      hits = triggerArcherPrimaryAttack(damage, archerChargedShot);
    } else if (isBaseKnightShield) {
      hits = triggerKnightShieldRushAttack(damage, pickupEffects);
    } else if (knightRangedSlash) {
      hits = triggerKnightRangedSlashAttack(damage, range, baseKnockback, pickupEffects);
    } else if (rogueSpinAttack) {
      hits = triggerRogueSpinAttack(damage, range, baseKnockback, pickupEffects);
    } else {
      hits = damageTargetsInRange(player.x, player.y, range, damage, {
        source: 'player',
        knockback: baseKnockback,
        arcFacing: player.facing,
        arcDegrees: attackArcDegrees,
        includeBehindRadius: attackBehindRadius
      });
    }

    if (player.attackKind === 'arcane' && !isArcaneMage && !isWizardDragonRide) {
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
    } else if (!isPaladin && !dragonMounted && pickupEffects.extraAttackProjectiles > 0) {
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

    if (!dragonMounted) {
      triggerWizardPassiveProcs(damage);
    }

    if (player.attackKind === 'flurry' && !isVampire && !isBaseRogueGhost && !rogueSpinAttack && Math.random() < 0.38) {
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
      dragonMounted
        ? player.radius + 30
        : isPaladin
        ? player.radius + 26
        : knightRangedSlash
        ? Math.min(170, (range + 100) * 0.46)
        : (rogueSpinAttack ? range * 0.58 : range * (player.attackKind === 'arcane' ? 0.48 : (player.attackKind === 'archery' ? 0.3 : 0.43))),
      dragonMounted
        ? (isArcaneDragon ? '#d6dcff' : '#ffbf90')
        : isPaladin
        ? '#ffe4af'
        : player.attackKind === 'archery'
        ? '#bff7a7'
        : (
          hits > 0
            ? (knightRangedSlash ? '#ffd0a0' : (rogueSpinAttack ? '#8dffd8' : (player.attackKind === 'arcane' ? '#aac3ff' : '#ffd18b')))
            : '#aab4cc'
        ),
      0.16,
      120,
      4
    );

    if (hits > 0 || isPaladin) {
      kickShake(Math.min(5.2, 1.6 + hits * 0.8), 0.08);
      if (crit) {
        pushFloatingText('CRIT', player.x, player.y - 28, '#ffedab', 0.3, 18);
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
    player.teamAttackCounter = (player.teamAttackCounter || 0) + 1;
  }

  function attemptSpecial() {
    if (!player || state.phase !== 'playing') return;
    if (player.dashTime > 0) return;

    if (player.devGodMode) {
      if (player.specialActiveTime > 0 && devHeroAllies.length) {
        player.devHeroCommandMode = !player.devHeroCommandMode;
        pushFloatingText(
          player.devHeroCommandMode ? 'Hero Command Mode' : 'God Main Restored',
          player.x,
          player.y - 34,
          player.devHeroCommandMode ? '#f8f2d2' : '#dbe6ff',
          0.32,
          13
        );
        player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
        return;
      }
      if (player.devBossFormActive && player.devBossFormTypeId) {
        const baseDamage = Math.round(player.baseDamage * (1 + player.energy * player.energyPower));
        const beforeCd = Array.isArray(player.devBossFormSlotCooldowns) ? (player.devBossFormSlotCooldowns[2] || 0) : 0;
        triggerDevBossFormAbilitySlot(2, baseDamage, getPickupEffects());
        if (Array.isArray(player.devBossFormSlotCooldowns) && (player.devBossFormSlotCooldowns[2] || 0) > beforeCd) {
          player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
        }
        return;
      }
      if (player.specialCooldown > 0) {
        if (Math.random() < 0.34) {
          pushFloatingText(`Q CD ${player.specialCooldown.toFixed(1)}s`, player.x, player.y - 34, '#fff0c8', 0.26, 12);
        }
        return;
      }
      const pickupEffects = getPickupEffects();
      player.specialCooldown = DEV_GOD_SPECIAL_COOLDOWN * (pickupEffects.specialCooldownMult || 1);
      triggerGodSpecial();
      player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
      return;
    }

    const isBaseKnight = player.classId === 'knight' && player.evolvedId !== 'paladin';
    if (isBaseKnight) {
      toggleKnightMode();
      player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
      return;
    }

    const isBaseRogue = player.classId === 'rogue' && player.evolvedId !== 'vampire';
    if (isBaseRogue) {
      if (player.rogueGhostActive) {
        exitRogueGhostMode('manual');
        player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
        return;
      }
      if (player.specialCooldown > 0) {
        if (Math.random() < 0.3) {
          pushFloatingText(`Ghost CD ${player.specialCooldown.toFixed(1)}s`, player.x, player.y - 34, '#dbe3ff', 0.24, 12);
        }
        return;
      }
      const pickupEffects = getPickupEffects();
      player.specialCooldown = player.specialCooldownTime * pickupEffects.specialCooldownMult;
      enterRogueGhostMode();
      player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
      return;
    }

    if (isEvolutionActive('vampire')) {
      // Blood Pact is intentionally charge-based with no cooldown.
      player.specialCooldown = 0;
      triggerVampireSpecial();
      player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
      return;
    }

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

    if (isEvolutionActive('paladin')) {
      triggerPaladinSpecial(energyBefore);
    } else if (isEvolutionActive('arcane_mage')) {
      triggerArcaneMageSpecial(energyBefore);
    } else if (isEvolutionActive('sniper')) {
      triggerSniperSpecial(energyBefore);
    } else if (player.classId === 'knight') {
      triggerKnightSpecial(energyBefore);
    } else if (player.classId === 'wizard') {
      triggerWizardSpecial(energyBefore);
    } else if (player.classId === 'rogue') {
      triggerRogueSpecial(energyBefore);
    } else if (player.classId === 'archer') {
      triggerArcherSpecial(energyBefore);
    }
    player.teamSpecialCounter = (player.teamSpecialCounter || 0) + 1;
  }

  function queuePlayerBurst(delay, config) {
    if (!config || typeof config.kind !== 'string') return;
    if (queuedPlayerBursts.length > 60) {
      queuedPlayerBursts.splice(0, queuedPlayerBursts.length - 60);
    }
    queuedPlayerBursts.push({
      ...config,
      timer: Math.max(0, delay || 0)
    });
  }

  function triggerKnightQuakePulse(pulseIndex, pulseCount, radius, damage) {
    if (!player) return 0;
    const pulseScale = 1 - pulseIndex * 0.11;
    const pulseRadius = radius * (1 - pulseIndex * 0.05);
    const pulseDamage = damage * pulseScale;
    const pulseKnockback = 82 + pulseIndex * 16;
    const hits = damageTargetsInRange(player.x, player.y, pulseRadius, pulseDamage, {
      source: 'special',
      knockback: pulseKnockback,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: pulseRadius
    });

    const ringColor = pulseIndex === 0 ? '#ffe0a2' : (pulseIndex === 1 ? '#ffc788' : '#ffaf73');
    pushRing(player.x, player.y, 30 + pulseIndex * 12, ringColor, 0.54 - pulseIndex * 0.08, 380 - pulseIndex * 30, 7 - pulseIndex);
    pushRing(player.x, player.y, pulseRadius * 0.24, withAlpha(ringColor, 0.88), 0.28, 240, 4);

    const waveCount = 10 + pulseIndex * 2;
    for (let i = 0; i < waveCount; i += 1) {
      const angle = (Math.PI * 2 * i) / waveCount + state.runTime * 0.14;
      spawnProjectile({
        owner: 'player',
        type: 'quake-wave',
        x: player.x + Math.cos(angle) * 12,
        y: player.y + Math.sin(angle) * 12,
        vx: Math.cos(angle) * (250 + pulseIndex * 24),
        vy: Math.sin(angle) * (250 + pulseIndex * 24),
        radius: 8,
        damage: Math.round(pulseDamage * 0.4),
        life: 0.62,
        color: '#ffc57f',
        accent: '#fff0d5',
        pierce: 1
      });
    }

    for (let i = 0; i < 9; i += 1) {
      const angle = (Math.PI * 2 * i) / 9 + Math.random() * 0.45;
      const speed = 86 + Math.random() * 92;
      pushParticle({
        x: player.x + Math.cos(angle) * (player.radius + 5),
        y: player.y + Math.sin(angle) * (player.radius + 5),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.24 + Math.random() * 0.12,
        size: 2 + Math.random() * 1.8,
        color: pulseIndex === pulseCount - 1 ? '#ffb07a' : '#ffd3a6'
      });
    }

    if (hits > 0) {
      pushFloatingText(`Quake ${pulseIndex + 1}: ${hits} hit`, player.x, player.y + 30 + pulseIndex * 12, '#ffe7bb', 0.44, 15);
    }
    return hits;
  }

  function updateQueuedPlayerBursts(dt) {
    if (!queuedPlayerBursts.length || !player) return;
    const remaining = [];
    queuedPlayerBursts.forEach((burst) => {
      burst.timer -= dt;
      if (burst.timer > 0) {
        remaining.push(burst);
        return;
      }
      if (burst.kind === 'knightQuakePulse') {
        triggerKnightQuakePulse(
          burst.pulseIndex || 0,
          burst.pulseCount || 3,
          burst.radius || 220,
          burst.damage || 100
        );
      } else if (burst.kind === 'devAreaBlast') {
        const bx = clamp(burst.x || player.x, 12, world.width - 12);
        const by = clamp(burst.y || player.y, 12, world.height - 12);
        const radius = Math.max(18, burst.radius || 64);
        const color = burst.color || '#dce5ff';
        damageTargetsInRange(bx, by, radius, Math.max(1, burst.damage || 1), {
          source: burst.source || 'god-boss-form',
          knockback: burst.knockback || 82,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: radius + 24
        });
        pushRing(bx, by, radius * 0.42, color, 0.2, 180, 4);
        kickShake(3.2, 0.08);
      }
    });
    queuedPlayerBursts = remaining;
  }

  function triggerKnightSpecial(energyBefore) {
    const radius = (158 + Math.min(80, energyBefore * 0.45)) * 2;
    const damage = 88 + energyBefore * 0.6;
    const pulseCount = 3;
    triggerKnightQuakePulse(0, pulseCount, radius, damage);
    queuePlayerBurst(0.28, {
      kind: 'knightQuakePulse',
      pulseIndex: 1,
      pulseCount,
      radius,
      damage
    });
    queuePlayerBurst(0.56, {
      kind: 'knightQuakePulse',
      pulseIndex: 2,
      pulseCount,
      radius,
      damage
    });

    player.shieldTime = Math.max(player.shieldTime, 0.9);
    player.invulnerable = Math.max(player.invulnerable, 0.45);
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.5);
    const healed = Math.round(player.hp - hpBefore);

    pushRing(player.x, player.y, 26, '#ffe0a2', 0.5, 400, 7);
    pushRing(player.x, player.y, 44, '#ffb871', 0.36, 280, 5);
    pushFloatingText(`${player.specialName} x3`, player.x, player.y - 34, '#ffe6bf', 0.7, 20);
    pushFloatingText('Aftershocks primed', player.x, player.y - 54, '#ffd9b3', 0.58, 14);
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 74, '#c8ffd8', 0.6, 18);
    }
    kickShake(8.4, 0.2);
  }

  function triggerWizardSpecial(energyBefore) {
    player.wizardDragonRideTime = 5;
    player.specialActiveTime = 5;
    player.specialPulse = 0;
    player.specialAux = Math.random() * Math.PI * 2;
    player.attackCooldown = 0;
    player.dragonStreamVisualTime = 0.45;
    player.dragonStreamKind = 'fire';
    player.invulnerable = Math.max(player.invulnerable, 0.32);
    applyDragonFormStatOverrides(player);
    player.hp = Math.max(player.hp, player.maxHp);

    pushRing(player.x, player.y, player.radius + 28, '#ffc58f', 0.5, 330, 6);
    pushRing(player.x, player.y, player.radius + 16, '#ff9e62', 0.34, 210, 4);
    pushFloatingText('Dragon Summoned', player.x, player.y - 34, '#ffe3c3', 0.72, 20);
    kickShake(7.1, 0.16);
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

  function triggerArcherArrowRainStrike() {
    if (!player) return;
    const centerX = player.archerRainX || player.x;
    const centerY = player.archerRainY || player.y;
    const radius = Math.max(90, player.archerRainRadius || 130);
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * radius;
    const strikeX = clamp(centerX + Math.cos(angle) * dist, 20, world.width - 20);
    const strikeY = clamp(centerY + Math.sin(angle) * dist, 20, world.height - 20);
    const damage = 34 + player.energy * 0.26;
    const impactRadius = 46;

    pushTelegraph({
      kind: 'line',
      x: strikeX,
      y: Math.max(0, strikeY - 140),
      x2: strikeX,
      y2: strikeY,
      life: 0.11,
      color: '#d9f8be',
      lineWidth: 4
    });
    damageTargetsInRange(strikeX, strikeY, impactRadius, damage, {
      source: 'special',
      knockback: 34,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: impactRadius + 28
    });
    pushRing(strikeX, strikeY, 18, '#c9f3ad', 0.18, 170, 4);
    for (let i = 0; i < 10; i += 1) {
      const angleJitter = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const speed = 72 + Math.random() * 110;
      pushParticle({
        x: strikeX,
        y: strikeY - 10,
        vx: Math.cos(angleJitter) * speed * 0.52,
        vy: Math.sin(angleJitter) * speed * 0.52,
        life: 0.26 + Math.random() * 0.14,
        size: 2 + Math.random() * 1.9,
        color: i % 2 === 0 ? '#dff8be' : '#f5ffe8'
      });
    }
  }

  function triggerArcherSpecial(energyBefore) {
    const centerX = clamp(player.x, 38, world.width - 38);
    const centerY = clamp(player.y, 38, world.height - 38);
    const rainRadius = 128 + Math.min(76, energyBefore * 0.24);
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.5);
    const healed = Math.round(player.hp - hpBefore);

    player.specialActiveTime = 3.1;
    player.specialPulse = 0;
    player.archerRainX = centerX;
    player.archerRainY = centerY;
    player.archerRainRadius = rainRadius;
    player.specialAux = Math.random() * Math.PI * 2;
    player.invulnerable = Math.max(player.invulnerable, 0.2);

    pushTelegraph({
      x: centerX,
      y: centerY,
      radius: rainRadius,
      life: 0.52,
      color: '#cef3ad',
      lineWidth: 4
    });
    pushRing(centerX, centerY, rainRadius * 0.32, '#caf3ac', 0.34, 220, 5);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#daf7c2', 0.7, 20);
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 54, '#d8ffd1', 0.62, 17);
    }
    kickShake(6.2, 0.14);
  }

  function triggerPaladinSpecial(energyBefore) {
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.5);
    const healed = Math.round(player.hp - hpBefore);
    player.specialActiveTime = 3;
    player.specialPulse = 0;
    player.specialAux = Math.random() * Math.PI * 2;
    player.invulnerable = Math.max(player.invulnerable, 0.38);
    pushRing(player.x, player.y, player.radius + 28, '#ffe5b2', 0.56, 360, 6);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#ffecc8', 0.74, 20);
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 54, '#d8ffd1', 0.62, 17);
    }
    kickShake(8.6, 0.2);
  }

  function triggerArcaneMageSpecial(energyBefore) {
    const hpBefore = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.5);
    const healed = Math.round(player.hp - hpBefore);
    player.arcaneDragonFormActive = !player.arcaneDragonFormActive;
    player.specialActiveTime = 0;
    player.specialPulse = 0;
    player.specialAux = Math.random() * Math.PI * 2;
    player.invulnerable = Math.max(player.invulnerable, 0.34);
    if (player.arcaneDragonFormActive) {
      player.wizardDragonRideTime = 0;
      player.dragonStreamVisualTime = 0.45;
      player.dragonStreamKind = Math.random() < 0.5 ? 'fire' : 'lightning';
      applyDragonFormStatOverrides(player);
      player.hp = Math.max(player.hp, player.maxHp);
      pushFloatingText('Dragon Form', player.x, player.y - 34, '#dce6ff', 0.78, 20);
    } else {
      refreshPlayerEvolutionStats({ preserveHpRatio: true });
      pushFloatingText('Arcane Form', player.x, player.y - 34, '#dce6ff', 0.72, 20);
    }
    pushRing(player.x, player.y, player.radius + 24, '#c9d7ff', 0.52, 320, 5);
    if (healed > 0) {
      pushFloatingText(`+${healed} HP`, player.x, player.y - 54, '#ffd6df', 0.6, 17);
    }
    kickShake(8.4, 0.18);
  }

  function triggerVampireSpecial() {
    if (!player) return;
    if (!Array.isArray(player.vampireBats)) {
      player.vampireBats = [];
    }

    if (player.vampireBats.length >= VAMPIRE_MAX_BATS) {
      pushFloatingText('Max Bats (4)', player.x, player.y - 34, '#ffd0dd', 0.48, 14);
      return;
    }

    const hpCost = Math.max(1, Math.round(player.maxHp * VAMPIRE_BAT_HP_COST_RATIO));
    player.hp = Math.max(1, player.hp - hpCost);

    const batIndex = player.vampireBats.length;
    const id = (player.vampireBatIdCounter || 0) + 1;
    player.vampireBatIdCounter = id;
    player.vampireBats.push({
      id,
      angle: (Math.PI * 2 * batIndex) / VAMPIRE_MAX_BATS + Math.random() * 0.18,
      orbitRadius: player.radius + 42 + (batIndex % 2) * 6,
      orbitSpeed: 2.8 + batIndex * 0.14,
      orbitDir: batIndex % 2 === 0 ? 1 : -1,
      fireCooldown: 0.04 + Math.random() * 0.08,
      fireInterval: VAMPIRE_BAT_FIRE_INTERVAL,
      damage: VAMPIRE_BAT_BASE_DAMAGE
    });

    pushFloatingText(`Blood Pact ${player.vampireBats.length}/${VAMPIRE_MAX_BATS}`, player.x, player.y - 34, '#ffd2dd', 0.68, 18);
    pushFloatingText(`-${hpCost} HP`, player.x, player.y - 54, '#ffb4c7', 0.6, 14);
    pushRing(player.x, player.y, player.radius + 22, '#ff98b0', 0.4, 250, 5);
    kickShake(6.4, 0.14);
  }

  function triggerSniperSpecial(energyBefore) {
    player.specialActiveTime = 5;
    player.specialPulse = 0;
    player.specialAux = Math.random() * Math.PI * 2;
    pushRing(player.x, player.y, player.radius + 18, '#e5ffd0', 0.42, 260, 5);
    pushFloatingText(player.specialName, player.x, player.y - 34, '#eeffd7', 0.72, 20);
    kickShake(6.3, 0.13);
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
      if (enemy.friendly && isPlayerDamageSource(source)) return;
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
      if (enemy.friendly) return;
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
    if (mobileInput.enabled) {
      x += mobileInput.moveX;
      y += mobileInput.moveY;
    }

    if (player && player.invertControlsTime > 0) {
      // Keep movement controllable under disruption: jitter direction slightly instead of full inversion.
      const intensity = clamp(player.invertControlsTime / 2.4, 0.12, 0.32);
      const wobble = Math.sin(state.runTime * 10 + player.animSeed * 0.8) * intensity;
      const tx = x;
      const ty = y;
      x = tx * (1 - intensity * 0.35) - ty * wobble;
      y = ty * (1 - intensity * 0.35) + tx * wobble;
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
    return ['knight', 'wizard', 'rogue', 'archer'].reduce(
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
    const level = player ? Math.max(0, player.energyLevel || 0) : getPlayerPowerLevel();
    const x = estimateCombinedClassAttackDamage(level) / 4;
    const hpTier = getBossHpTier(type);
    const multiplier = BOSS_HP_TIER_MULTIPLIERS[hpTier] || BOSS_HP_TIER_MULTIPLIERS.medium;
    return Math.round(Math.max(1, x * multiplier));
  }

  function getTeamBossHpMultiplier() {
    if (!(state.team && state.team.enabled && state.team.connected && state.team.roomId)) {
      return 1;
    }
    const fromState = Math.max(1, Math.floor(Number(state.team.memberCount || 1)));
    const fromRemote = 1 + (Array.isArray(teamRemotePlayers) ? teamRemotePlayers.length : 0);
    const count = Math.max(fromState, fromRemote);
    return clamp(count, 1, TEAM_MAX_PLAYERS);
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
    const neutral = {
      moveSpeedMult: 1,
      attackSpeedMult: 1,
      damageMult: 1,
      critChanceBonus: 0,
      incomingDamageMult: 1,
      damageReduction: 0
    };
    const blessing = getActiveBossBlessing();
    if (!blessing || !blessing.combat) return neutral;
    const combat = blessing.combat;
    return {
      moveSpeedMult: combat.moveSpeedMult || 1,
      attackSpeedMult: combat.attackSpeedMult || 1,
      damageMult: combat.damageMult || 1,
      critChanceBonus: combat.critChanceBonus || 0,
      incomingDamageMult: combat.incomingDamageMult || 1,
      damageReduction: combat.damageReduction || 0
    };
  }

  function grantBossPowerup(boss) {
    if (!boss) return;
    if (player && player.devGodMode) {
      state.pendingBossRewardBoss = null;
      closeBossBlessingChoice(true);
      pushFloatingText(`${boss.name} subdued`, world.centerX, 94, '#dce6ff', 0.62, 16);
      return;
    }
    presentBossRewardChoice(boss);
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
    const speedSurge = player && player.powerState && player.powerState.speedSurgeTime > 0 ? 2 : 1;
    const blessing = getActiveBossBlessing();
    const bonus = blessing && blessing.pickup ? blessing.pickup : {};
    const rebirth = getRebirthBuffEffects();
    return {
      moveSpeedMult: speedSurge * (bonus.moveSpeedMult || 1) * (rebirth.moveSpeedMult || 1),
      attackSpeedMult: speedSurge * (bonus.attackSpeedMult || 1) * (rebirth.attackSpeedMult || 1),
      damageMult: (bonus.damageMult || 1) * (rebirth.damageMult || 1),
      critChanceBonus: (bonus.critChanceBonus || 0) + (rebirth.critChanceBonus || 0),
      critDamageMult: (bonus.critDamageMult || 1) * (rebirth.critDamageMult || 1),
      rangeBonus: (bonus.rangeBonus || 0) + (rebirth.rangeBonus || 0),
      knockbackMult: bonus.knockbackMult || 1,
      lifesteal: (bonus.lifesteal || 0) + (rebirth.lifesteal || 0),
      orbGainMult: rebirth.orbGainMult || 1,
      orbHealMult: rebirth.orbHealMult || 1,
      magnetRadiusBonus: (bonus.magnetRadiusBonus || 0) + (rebirth.magnetRadiusBonus || 0),
      dashCooldownMult: (rebirth.dashCooldownMult || 1),
      dashSpeedMult: 1,
      damageReduction: clamp((bonus.damageReduction || 0) + (rebirth.damageReduction || 0), 0, 0.72),
      incomingDamageMult: (bonus.incomingDamageMult || 1) * (rebirth.incomingDamageMult || 1),
      specialCooldownMult: (bonus.specialCooldownMult || 1) * (rebirth.specialCooldownMult || 1),
      projectilePierceBonus: (bonus.projectilePierceBonus || 0) + (rebirth.projectilePierceBonus || 0),
      regenPerSecond: (bonus.regenPerSecond || 0) + (rebirth.regenPerSecond || 0),
      hasShieldPulse: !!bonus.hasShieldPulse,
      hasNovaEmitter: !!bonus.hasNovaEmitter,
      hasChainSpark: !!bonus.hasChainSpark,
      hasFrostAura: !!bonus.hasFrostAura,
      hasPhoenixFeather: false,
      extraAttackProjectiles: (bonus.extraAttackProjectiles || 0) + (rebirth.extraAttackProjectiles || 0),
      hasShockField: !!rebirth.hasShockField,
      hasDashShock: !!rebirth.hasDashShock,
      quakeDamage: bonus.quakeDamage || 0
    };
  }

  function getEnemyTimeScale() {
    if (!player || !player.powerState) return 1;
    return player.powerState.slowCoreTime > 0 ? 0.3 : 1;
  }

  function applyDamageToTarget(target, amount, knockback = 0, source = 'special') {
    if (!target || amount <= 0) return;
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const len = Math.hypot(dx, dy) || 1;
    const kx = (dx / len) * knockback;
    const ky = (dy / len) * knockback;
    if (target.isBoss) {
      hurtBoss(target, amount, kx, ky, source);
    } else {
      hurtEnemy(target, amount, kx, ky, source);
    }
  }

  function getLivingHostiles() {
    const targets = enemies.filter((enemy) => !enemy.dead && !enemy.friendly);
    if (activeBoss && !activeBoss.dead) {
      targets.push(activeBoss);
    }
    return targets;
  }

  function findNearestHostileFrom(x, y, predicate = null) {
    let best = null;
    let bestDist = Infinity;
    enemies.forEach((enemy) => {
      if (enemy.dead) return;
      if (enemy.friendly) return;
      if (predicate && !predicate(enemy)) return;
      const dist = distance(x, y, enemy.x, enemy.y);
      if (dist < bestDist) {
        best = enemy;
        bestDist = dist;
      }
    });
    if (activeBoss && !activeBoss.dead && (!predicate || predicate(activeBoss))) {
      const bossDist = distance(x, y, activeBoss.x, activeBoss.y);
      if (bossDist < bestDist) {
        best = activeBoss;
      }
    }
    return best;
  }

  function isPlayerDamageSource(source) {
    const src = String(source || '');
    return src !== 'boss' && src !== 'enemy' && src !== 'neutral';
  }

  function isGodMainSource(source) {
    return /^god-main/.test(String(source || ''));
  }

  function isSpiritSlavePickupImmuneSource(source) {
    const src = String(source || '');
    return src === 'pickup-chain-nova' || src === 'pickup-chaos-storm' || src === 'pickup-chaos-meteor';
  }

  function applyPlayerLifestealFromDamage(damage, source) {
    if (!player || !isPlayerDamageSource(source) || damage <= 0) return;
    const pickupEffects = getPickupEffects();
    let lifesteal = pickupEffects.lifesteal || 0;
    if (source === 'rogue-spin') {
      lifesteal += 0.5;
    }
    if (isEvolutionActive('vampire')) {
      lifesteal += 0.25;
      if (source === 'blood_slash' || source === 'vampire-bat-boomerang') {
        lifesteal += 0.25;
      }
    }
    if (lifesteal <= 0 || player.healBlockTime > 0) return;

    const before = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + damage * lifesteal);
    const healed = Math.round(player.hp - before);
    if (healed > 0 && Math.random() < 0.35) {
      pushFloatingText(`+${healed} HP`, player.x + (Math.random() - 0.5) * 14, player.y - player.radius - 16, '#ffd3de', 0.24, 12);
    }
  }

  function applyArcaneMicroStun(target, duration = 0.05) {
    if (!target || duration <= 0) return;
    if (target.isBoss) {
      target.stunTime = Math.max(target.stunTime || 0, duration);
      return;
    }
    target.frozenTime = Math.max(target.frozenTime || 0, duration);
  }

  function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return distance(px, py, x1, y1);
    const t = clamp(((px - x1) * dx + (py - y1) * dy) / lenSq, 0, 1);
    const cx = x1 + dx * t;
    const cy = y1 + dy * t;
    return distance(px, py, cx, cy);
  }

  function damageTargetsInBeam(x1, y1, x2, y2, width, damage, knockback = 40, source = 'special') {
    let hits = 0;
    enemies.forEach((enemy) => {
      if (enemy.dead) return;
      const d = pointToSegmentDistance(enemy.x, enemy.y, x1, y1, x2, y2);
      if (d <= width + enemy.radius) {
        const dx = enemy.x - x1;
        const dy = enemy.y - y1;
        const len = Math.hypot(dx, dy) || 1;
        hurtEnemy(enemy, damage, (dx / len) * knockback, (dy / len) * knockback, source);
        hits += 1;
      }
    });
    if (activeBoss && !activeBoss.dead) {
      const d = pointToSegmentDistance(activeBoss.x, activeBoss.y, x1, y1, x2, y2);
      if (d <= width + activeBoss.radius) {
        const dx = activeBoss.x - x1;
        const dy = activeBoss.y - y1;
        const len = Math.hypot(dx, dy) || 1;
        hurtBoss(activeBoss, damage, (dx / len) * knockback, (dy / len) * knockback, source);
        hits += 1;
      }
    }
    return hits;
  }

  function triggerMeteorStrike(x, y, damage, radius = 64, source = 'special') {
    pushTelegraph({ x, y, radius: radius * 0.78, life: 0.2, color: '#ffbf8e', lineWidth: 3 });
    damageTargetsInRange(x, y, radius, damage, {
      source,
      knockback: 74,
      arcFacing: player.facing,
      arcDegrees: 360,
      includeBehindRadius: radius + 30
    });
    pushRing(x, y, radius * 0.38, '#ffb67f', 0.2, 180, 4);
  }

  function triggerChainLightning(startX, startY, baseDamage, jumps = 10, source = 'special') {
    let cx = startX;
    let cy = startY;
    const visited = new Set();
    for (let i = 0; i < jumps; i += 1) {
      const target = findNearestHostileFrom(cx, cy, (candidate) => {
        const key = candidate.isBoss ? 'boss' : `enemy-${candidate.id}`;
        return !visited.has(key);
      });
      if (!target) break;
      const key = target.isBoss ? 'boss' : `enemy-${target.id}`;
      visited.add(key);
      pushTelegraph({
        kind: 'line',
        x: cx,
        y: cy,
        x2: target.x,
        y2: target.y,
        life: 0.14,
        color: '#b9d3ff',
        lineWidth: 3
      });
      const falloff = 1 - i * 0.05;
      applyDamageToTarget(target, baseDamage * Math.max(0.42, falloff), 22, source);
      cx = target.x;
      cy = target.y;
    }
  }

  function isBlessingDamageSource(source) {
    return String(source || '').startsWith('blessing');
  }

  function isPlayerOffensiveSource(source) {
    const tag = String(source || '');
    return tag !== 'boss' && tag !== 'enemy' && tag !== 'neutral';
  }

  function triggerBossBlessingOnHit(target, dealtDamage, source) {
    if (!player || !target) return;
    if (isArcaneDragonFormActive()) return;
    if (!isPlayerOffensiveSource(source) || isBlessingDamageSource(source)) return;
    const blessing = getActiveBossBlessing();
    if (!blessing || !blessing.proc) return;

    const proc = blessing.proc;
    const chance = typeof proc.chance === 'number' ? proc.chance : 1;
    const nextReady = player.blessingCooldowns[proc.kind] || 0;
    if (state.runTime < nextReady) return;
    if (Math.random() > chance) return;
    player.blessingCooldowns[proc.kind] = state.runTime + (proc.cooldown || 1);

    const procDamage = Math.max(10, dealtDamage * 0.68 + player.baseDamage * 0.42);
    const tx = target.x;
    const ty = target.y;
    const dirX = tx - player.x;
    const dirY = ty - player.y;
    const dirLen = Math.hypot(dirX, dirY) || 1;
    const nx = dirX / dirLen;
    const ny = dirY / dirLen;
    const sideX = -ny;
    const sideY = nx;
    const procSource = `blessing-${proc.kind}`;
    const procColor = blessing.color || '#d4defc';

    const blast = (x, y, radius, damage, knockback = 56, color = procColor) => {
      damageTargetsInRange(x, y, radius, damage, {
        source: procSource,
        knockback,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: radius + 20
      });
      pushRing(x, y, Math.max(18, radius * 0.36), color, 0.26, 165, 4);
    };

    const freezeInArea = (x, y, radius, duration, bossDuration = 0) => {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        if (distance(x, y, enemy.x, enemy.y) <= radius + enemy.radius) {
          enemy.frozenTime = Math.max(enemy.frozenTime || 0, duration);
        }
      });
      if (activeBoss && !activeBoss.dead && distance(x, y, activeBoss.x, activeBoss.y) <= radius + activeBoss.radius && bossDuration > 0) {
        activeBoss.empTime = Math.max(activeBoss.empTime || 0, bossDuration);
      }
    };

    if (proc.kind === 'anvilFault') {
      for (let lane = -1; lane <= 1; lane += 1) {
        let prevX = tx + sideX * lane * 34;
        let prevY = ty + sideY * lane * 34;
        for (let step = 0; step < 3; step += 1) {
          const x = clamp(tx + nx * step * 56 + sideX * lane * 34, 20, world.width - 20);
          const y = clamp(ty + ny * step * 56 + sideY * lane * 34, 20, world.height - 20);
          blast(x, y, 56, procDamage * (0.92 + step * 0.16), 64, '#ffbf8f');
          if (step > 0) {
            damageTargetsInBeam(prevX, prevY, x, y, 18, procDamage * 0.72, 52);
            pushTelegraph({ kind: 'line', x: prevX, y: prevY, x2: x, y2: y, life: 0.17, color: '#ffbf8f', lineWidth: 3 });
          }
          prevX = x;
          prevY = y;
        }
      }
      return;
    }

    if (proc.kind === 'voidSpindle') {
      if (blackHoles.length > 7) {
        blackHoles.splice(0, blackHoles.length - 7);
      }
      blackHoles.push({
        x: tx,
        y: ty,
        radius: 96,
        time: 2.15,
        maxTime: 2.15,
        tick: 0.15,
        damage: procDamage * 0.78
      });
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8 + state.runTime * 0.4;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-void-spindle',
          x: tx + Math.cos(angle) * 10,
          y: ty + Math.sin(angle) * 10,
          vx: Math.cos(angle) * 280,
          vy: Math.sin(angle) * 280,
          radius: 5,
          damage: procDamage * 0.44,
          life: 1.2,
          color: '#c6b9ff',
          accent: '#f8f5ff',
          pierce: 1
        });
      }
      damageTargetsInBeam(player.x, player.y, tx, ty, 22, procDamage * 0.88, 62);
      pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2: tx, y2: ty, life: 0.18, color: '#c6b9ff', lineWidth: 4 });
      return;
    }

    if (proc.kind === 'hydraHelix') {
      for (let i = 0; i < 18; i += 1) {
        const angle = (Math.PI * 2 * i) / 18;
        const twist = i % 2 === 0 ? 0.58 : -0.58;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-hydra-helix-a',
          x: tx + Math.cos(angle) * 8,
          y: ty + Math.sin(angle) * 8,
          vx: Math.cos(angle + twist) * 350,
          vy: Math.sin(angle + twist) * 350,
          radius: 5,
          damage: procDamage * 0.58,
          life: 1.1,
          color: '#a9ffd0',
          accent: '#ffffff',
          pierce: 2
        });
        spawnProjectile({
          owner: 'player',
          type: 'blessing-hydra-helix-b',
          x: tx - Math.cos(angle) * 8,
          y: ty - Math.sin(angle) * 8,
          vx: Math.cos(angle - twist) * 310,
          vy: Math.sin(angle - twist) * 310,
          radius: 5,
          damage: procDamage * 0.54,
          life: 1.05,
          color: '#c6ffe2',
          accent: '#ffffff',
          pierce: 1
        });
      }
      blast(tx, ty, 64, procDamage * 0.74, 42, '#a9ffd0');
      return;
    }

    if (proc.kind === 'emberRupture') {
      let prevX = tx - nx * 54;
      let prevY = ty - ny * 54;
      for (let step = -1; step <= 3; step += 1) {
        const x = clamp(tx + nx * step * 62, 20, world.width - 20);
        const y = clamp(ty + ny * step * 62, 20, world.height - 20);
        triggerMeteorStrike(x, y, procDamage * (0.74 + (step + 1) * 0.16), 48 + Math.max(0, step) * 8);
        if (step > -1) {
          damageTargetsInBeam(prevX, prevY, x, y, 16, procDamage * 0.64, 48);
        }
        prevX = x;
        prevY = y;
      }
      return;
    }

    if (proc.kind === 'frostMirror') {
      const axes = [
        [1, 0],
        [0, 1],
        [Math.SQRT1_2, Math.SQRT1_2],
        [Math.SQRT1_2, -Math.SQRT1_2]
      ];
      axes.forEach((axis) => {
        const x1 = tx - axis[0] * 260;
        const y1 = ty - axis[1] * 260;
        const x2 = tx + axis[0] * 260;
        const y2 = ty + axis[1] * 260;
        damageTargetsInBeam(x1, y1, x2, y2, 16, procDamage * 0.88, 52);
        pushTelegraph({ kind: 'line', x: x1, y: y1, x2, y2, life: 0.16, color: '#cdeeff', lineWidth: 3 });
      });
      freezeInArea(tx, ty, 136, 0.95, 0.7);
      blast(tx, ty, 74, procDamage * 0.68, 24, '#d7f2ff');
      return;
    }

    if (proc.kind === 'ionLattice') {
      const half = 118;
      for (let lane = -1; lane <= 1; lane += 1) {
        const lx = tx + lane * half;
        damageTargetsInBeam(lx, ty - half, lx, ty + half, 12, procDamage * 0.68, 44);
        damageTargetsInBeam(tx - half, ty + lane * half, tx + half, ty + lane * half, 12, procDamage * 0.68, 44);
      }
      damageTargetsInBeam(tx - half, ty - half, tx + half, ty + half, 10, procDamage * 0.6, 40);
      damageTargetsInBeam(tx + half, ty - half, tx - half, ty + half, 10, procDamage * 0.6, 40);
      triggerChainLightning(tx, ty, procDamage * 0.78, 8);
      pushRing(tx, ty, 30, '#c3dcff', 0.24, 130, 3);
      return;
    }

    if (proc.kind === 'sandAmbush') {
      const trackX = player.facing.x;
      const trackY = player.facing.y;
      for (let i = 1; i <= 3; i += 1) {
        const px = clamp(player.x + trackX * (58 + i * 72) + (Math.random() - 0.5) * 22, 20, world.width - 20);
        const py = clamp(player.y + trackY * (58 + i * 72) + (Math.random() - 0.5) * 22, 20, world.height - 20);
        blast(px, py, 74, procDamage * (0.66 + i * 0.12), 60, '#f5dfac');
        pushTelegraph({ x: px, y: py, radius: 30 + i * 8, life: 0.2, color: '#f5dfac', lineWidth: 3 });
      }
      return;
    }

    if (proc.kind === 'plagueSwarm') {
      const swarmTargets = getNearestTargets(tx, ty, 360, 7).filter((candidate) => candidate !== target).slice(0, 6);
      swarmTargets.forEach((candidate, index) => {
        const dx = candidate.x - tx;
        const dy = candidate.y - ty;
        const len = Math.hypot(dx, dy) || 1;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-plague-swarm',
          x: tx,
          y: ty,
          vx: (dx / len) * (310 + index * 20),
          vy: (dy / len) * (310 + index * 20),
          radius: 5,
          damage: procDamage * 0.54,
          life: 1.05,
          color: '#c5ffb6',
          accent: '#f4fff1',
          pierce: 0
        });
      });
      blast(tx, ty, 90, procDamage * 0.72, 22, '#c5ffb6');
      return;
    }

    if (proc.kind === 'umbralRelay') {
      const relay = getNearestTargets(tx, ty, 440, 7).filter((candidate) => candidate !== target).slice(0, 5);
      let cx = tx;
      let cy = ty;
      relay.forEach((candidate, index) => {
        const relayDamage = procDamage * Math.max(0.52, 0.9 - index * 0.1);
        damageTargetsInBeam(cx, cy, candidate.x, candidate.y, 14, relayDamage, 36);
        applyDamageToTarget(candidate, relayDamage * 0.74, 24);
        pushTelegraph({
          kind: 'line',
          x: cx,
          y: cy,
          x2: candidate.x,
          y2: candidate.y,
          life: 0.14,
          color: '#cfd1ff',
          lineWidth: 3
        });
        cx = candidate.x;
        cy = candidate.y;
      });
      applyDamageToTarget(target, procDamage * 0.62, 18);
      return;
    }

    if (proc.kind === 'solarLanceNet') {
      damageTargetsInBeam(player.x, player.y, tx, ty, 24, procDamage, 62);
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI * 2 * i) / 6 + state.runTime * 0.14;
        const x2 = clamp(tx + Math.cos(angle) * 170, 20, world.width - 20);
        const y2 = clamp(ty + Math.sin(angle) * 170, 20, world.height - 20);
        damageTargetsInBeam(tx, ty, x2, y2, 14, procDamage * 0.66, 48);
        pushTelegraph({ kind: 'line', x: tx, y: ty, x2, y2, life: 0.14, color: '#ffd98f', lineWidth: 3 });
      }
      blast(tx, ty, 72, procDamage * 0.76, 44, '#ffd98f');
      return;
    }

    if (proc.kind === 'lunarFold') {
      const leftX = tx + sideX * 54;
      const leftY = ty + sideY * 54;
      const rightX = tx - sideX * 54;
      const rightY = ty - sideY * 54;
      for (let i = 0; i < 10; i += 1) {
        const spread = (i - 4.5) * 0.12;
        const dirAX = nx * Math.cos(spread) - ny * Math.sin(spread);
        const dirAY = nx * Math.sin(spread) + ny * Math.cos(spread);
        const dirBX = nx * Math.cos(-spread) - ny * Math.sin(-spread);
        const dirBY = nx * Math.sin(-spread) + ny * Math.cos(-spread);
        spawnProjectile({
          owner: 'player',
          type: 'blessing-lunar-fold-a',
          x: leftX,
          y: leftY,
          vx: dirAX * 330,
          vy: dirAY * 330,
          radius: 5,
          damage: procDamage * 0.54,
          life: 1.08,
          color: '#eaecff',
          accent: '#ffffff',
          pierce: 1
        });
        spawnProjectile({
          owner: 'player',
          type: 'blessing-lunar-fold-b',
          x: rightX,
          y: rightY,
          vx: dirBX * 330,
          vy: dirBY * 330,
          radius: 5,
          damage: procDamage * 0.54,
          life: 1.08,
          color: '#f4f6ff',
          accent: '#ffffff',
          pierce: 1
        });
      }
      blast(tx, ty, 62, procDamage * 0.68, 34, '#eaecff');
      return;
    }

    if (proc.kind === 'bloodScythe') {
      blast(tx, ty, 106, procDamage * 0.98, 42, '#ffb9c8');
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8 + state.runTime * 0.23;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-blood-scythe',
          x: tx + Math.cos(angle) * 12,
          y: ty + Math.sin(angle) * 12,
          vx: Math.cos(angle) * 290,
          vy: Math.sin(angle) * 290,
          radius: 6,
          damage: procDamage * 0.56,
          life: 1.15,
          color: '#ffb9c8',
          accent: '#fff2f6',
          pierce: 2
        });
      }
      player.hp = Math.min(player.maxHp, player.hp + procDamage * 0.34);
      return;
    }

    if (proc.kind === 'runeCascade') {
      const points = [
        { x: tx, y: ty, mult: 1 },
        { x: tx + 74, y: ty, mult: 0.82 },
        { x: tx - 74, y: ty, mult: 0.82 },
        { x: tx, y: ty + 74, mult: 0.82 },
        { x: tx, y: ty - 74, mult: 0.82 },
        { x: tx + 74, y: ty + 74, mult: 0.68 },
        { x: tx - 74, y: ty + 74, mult: 0.68 },
        { x: tx + 74, y: ty - 74, mult: 0.68 },
        { x: tx - 74, y: ty - 74, mult: 0.68 }
      ];
      points.forEach((point) => {
        const x = clamp(point.x, 20, world.width - 20);
        const y = clamp(point.y, 20, world.height - 20);
        blast(x, y, 54, procDamage * point.mult, 50, '#dce7ff');
      });
      return;
    }

    if (proc.kind === 'stormDive') {
      for (let i = 0; i < 5; i += 1) {
        const baseX = i % 2 === 0 ? tx : player.x;
        const baseY = i % 2 === 0 ? ty : player.y;
        const x = clamp(baseX + (Math.random() - 0.5) * 190, 20, world.width - 20);
        const y = clamp(baseY + (Math.random() - 0.5) * 190, 20, world.height - 20);
        triggerMeteorStrike(x, y, procDamage * 0.72, 44 + Math.random() * 16);
      }
      triggerChainLightning(tx, ty, procDamage * 0.9, 10);
      return;
    }

    if (proc.kind === 'boneRicochet') {
      for (let i = 0; i < 12; i += 1) {
        const angle = (Math.PI * 2 * i) / 12 + state.runTime * 0.2;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-bone-ricochet',
          x: tx + Math.cos(angle) * 10,
          y: ty + Math.sin(angle) * 10,
          vx: Math.cos(angle) * 360,
          vy: Math.sin(angle) * 360,
          radius: 5,
          damage: procDamage * 0.56,
          life: 1.25,
          color: '#ece6d9',
          accent: '#ffffff',
          pierce: 3
        });
      }
      getNearestTargets(tx, ty, 320, 4).forEach((candidate, index) => {
        if (candidate === target) return;
        const dmg = procDamage * (0.54 - index * 0.08);
        if (dmg <= 0) return;
        damageTargetsInBeam(tx, ty, candidate.x, candidate.y, 12, dmg, 32);
      });
      return;
    }

    if (proc.kind === 'magmaSpine') {
      for (let step = 0; step < 5; step += 1) {
        const x = clamp(tx + nx * step * 58, 20, world.width - 20);
        const y = clamp(ty + ny * step * 58, 20, world.height - 20);
        blast(x, y, 66, procDamage * (0.76 + step * 0.14), 62, '#ffc8a2');
        blast(x + sideX * 24, y + sideY * 24, 36, procDamage * 0.44, 34, '#ffd7bb');
        blast(x - sideX * 24, y - sideY * 24, 36, procDamage * 0.44, 34, '#ffd7bb');
      }
      return;
    }

    if (proc.kind === 'chronoEcho') {
      const echoTimes = [0.7, 1.5];
      echoTimes.forEach((seconds) => {
        const cutoff = state.runTime - seconds;
        let snapshot = null;
        for (let i = playerHistory.length - 1; i >= 0; i -= 1) {
          if (playerHistory[i].t <= cutoff) {
            snapshot = playerHistory[i];
            break;
          }
        }
        if (!snapshot) return;
        blast(snapshot.x, snapshot.y, 74, procDamage * 0.76, 48, '#d6cbff');
      });
      blast(tx, ty, 88, procDamage * 0.9, 54, '#d6cbff');
      triggerChainLightning(tx, ty, procDamage * 0.64, 6);
      return;
    }

    if (proc.kind === 'prismPinball') {
      const chain = [target, ...getNearestTargets(tx, ty, 460, 7).filter((candidate) => candidate !== target)];
      let cx = tx;
      let cy = ty;
      chain.slice(0, 6).forEach((candidate, index) => {
        const dmg = procDamage * Math.max(0.46, 0.86 - index * 0.09);
        damageTargetsInBeam(cx, cy, candidate.x, candidate.y, 12, dmg, 40);
        pushTelegraph({
          kind: 'line',
          x: cx,
          y: cy,
          x2: candidate.x,
          y2: candidate.y,
          life: 0.13,
          color: '#ddffff',
          lineWidth: 3
        });
        spawnProjectile({
          owner: 'player',
          type: 'blessing-prism-pinball',
          x: cx,
          y: cy,
          vx: (candidate.x - cx) * 1.5,
          vy: (candidate.y - cy) * 1.5,
          radius: 5,
          damage: dmg * 0.8,
          life: 0.6,
          color: '#ddffff',
          accent: '#ffffff',
          pierce: 0
        });
        cx = candidate.x;
        cy = candidate.y;
      });
      return;
    }

    if (proc.kind === 'venomBloom') {
      blast(tx, ty, 98, procDamage * 0.92, 28, '#c9ffdb');
      blast(tx, ty, 66, procDamage * 0.46, 20, '#defee9');
      for (let i = 0; i < 10; i += 1) {
        const angle = (Math.PI * 2 * i) / 10 + state.runTime * 0.12;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-venom-bloom',
          x: tx + Math.cos(angle) * 8,
          y: ty + Math.sin(angle) * 8,
          vx: Math.cos(angle) * 270,
          vy: Math.sin(angle) * 270,
          radius: 5,
          damage: procDamage * 0.46,
          life: 1.15,
          color: '#c9ffdb',
          accent: '#f3fff8',
          pierce: 1
        });
      }
      return;
    }

    if (proc.kind === 'wardenBarrage') {
      blast(player.x, player.y, 86, procDamage * 0.76, 64, '#e5ebf5');
      damageTargetsInBeam(player.x, player.y, tx, ty, 22, procDamage * 0.86, 60);
      damageTargetsInBeam(player.x - sideX * 42, player.y - sideY * 42, tx - sideX * 42, ty - sideY * 42, 16, procDamage * 0.58, 42);
      damageTargetsInBeam(player.x + sideX * 42, player.y + sideY * 42, tx + sideX * 42, ty + sideY * 42, 16, procDamage * 0.58, 42);
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-warden-barrage',
          x: player.x + Math.cos(angle) * 14,
          y: player.y + Math.sin(angle) * 14,
          vx: Math.cos(angle) * 300,
          vy: Math.sin(angle) * 300,
          radius: 5,
          damage: procDamage * 0.42,
          life: 1.1,
          color: '#e5ebf5',
          accent: '#ffffff',
          pierce: 1
        });
      }
      return;
    }

    applyDamageToTarget(target, procDamage * 0.68, 24);
  }

  function triggerBossBlessingOnPlayerDamaged(finalDamage, sourceX, sourceY) {
    if (!player || finalDamage <= 0) return;
    if (isArcaneDragonFormActive()) return;
    const blessing = getActiveBossBlessing();
    if (!blessing || !blessing.reactiveProc) return;
    const reactive = blessing.reactiveProc;
    const nextReady = player.blessingReactiveCooldowns[reactive.kind] || 0;
    if (state.runTime < nextReady) return;
    player.blessingReactiveCooldowns[reactive.kind] = state.runTime + (reactive.cooldown || 2);

    if (reactive.kind === 'wardenRetaliation') {
      const counterDamage = Math.max(22, player.baseDamage * 1.12 + finalDamage * 1.44);
      damageTargetsInRange(player.x, player.y, 128, counterDamage, {
        source: 'blessing-warden-retaliation',
        knockback: 84,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 150
      });
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8 + state.runTime * 0.2;
        spawnProjectile({
          owner: 'player',
          type: 'blessing-warden-counter',
          x: player.x + Math.cos(angle) * 12,
          y: player.y + Math.sin(angle) * 12,
          vx: Math.cos(angle) * 320,
          vy: Math.sin(angle) * 320,
          radius: 6,
          damage: counterDamage * 0.42,
          life: 1.1,
          color: '#e5ebf5',
          accent: '#ffffff',
          pierce: 1
        });
      }
      if (typeof sourceX === 'number' && typeof sourceY === 'number') {
        pushTelegraph({
          kind: 'line',
          x: sourceX,
          y: sourceY,
          x2: player.x,
          y2: player.y,
          life: 0.2,
          color: '#d9e3f4',
          lineWidth: 4
        });
        damageTargetsInRange(sourceX, sourceY, 86, counterDamage * 0.62, {
          source: 'blessing-warden-retaliation',
          knockback: 62,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 110
        });
      }
      player.invulnerable = Math.max(player.invulnerable, 0.34);
      pushRing(player.x, player.y, 42, '#d9e3f4', 0.36, 220, 5);
      pushFloatingText('WARDEN RETALIATION', player.x, player.y - 38, '#e5ebf5', 0.42, 13);
    }
  }

  function recordPlayerHistory() {
    if (!player) return;
    playerHistory.push({
      t: state.runTime,
      x: player.x,
      y: player.y,
      hp: player.hp,
      energy: player.energy
    });
    const cutoff = state.runTime - 3.6;
    while (playerHistory.length && playerHistory[0].t < cutoff) {
      playerHistory.shift();
    }
  }

  function rewindPlayerState(seconds = 3) {
    if (!player || !playerHistory.length) return;
    const targetTime = state.runTime - seconds;
    let snapshot = playerHistory[0];
    for (let i = playerHistory.length - 1; i >= 0; i -= 1) {
      if (playerHistory[i].t <= targetTime) {
        snapshot = playerHistory[i];
        break;
      }
    }
    player.x = clamp(snapshot.x, player.radius, world.width - player.radius);
    player.y = clamp(snapshot.y, player.radius, world.height - player.radius);
    player.hp = Math.min(player.maxHp, Math.max(player.hp, snapshot.hp));
    player.energy = Math.max(player.energy, snapshot.energy);
    player.invulnerable = Math.max(player.invulnerable, 0.45);
    pushFloatingText('REWIND', player.x, player.y - 34, '#dec9ff', 0.45, 16);
    pushRing(player.x, player.y, player.radius + 24, '#c8b2ff', 0.24, 160, 4);
  }

  function updatePowerupEffects(dt) {
    if (!player || !player.powerState) return;
    const power = player.powerState;

    power.meteorTime = Math.max(0, power.meteorTime - dt);
    power.chainNovaTime = Math.max(0, power.chainNovaTime - dt);
    power.phaseShiftTime = Math.max(0, power.phaseShiftTime - dt);
    power.mirrorFieldTime = Math.max(0, power.mirrorFieldTime - dt);
    power.droneTime = Math.max(0, power.droneTime - dt);
    power.slowCoreTime = Math.max(0, power.slowCoreTime - dt);
    power.speedSurgeTime = Math.max(0, power.speedSurgeTime - dt);
    power.chaosStormTime = Math.max(0, power.chaosStormTime - dt);

    if (power.phaseShiftTime > 0) {
      player.invulnerable = Math.max(player.invulnerable, 0.12);
      if (Math.random() < 0.28) {
        pushRing(player.x, player.y, player.radius + 14, '#b9fff0', 0.16, 100, 2);
      }
    }

    if (power.meteorTime > 0) {
      power.meteorTick -= dt;
      while (power.meteorTick <= 0) {
        power.meteorTick += 0.2;
        const x = 40 + Math.random() * (world.width - 80);
        const y = 40 + Math.random() * (world.height - 80);
        triggerMeteorStrike(x, y, player.baseDamage * 1.05, 58 + Math.random() * 24);
      }
    } else {
      power.meteorTick = 0;
    }

    if (power.chainNovaTime > 0) {
      power.chainNovaTick -= dt;
      while (power.chainNovaTick <= 0) {
        power.chainNovaTick += 0.11;
        triggerChainLightning(player.x, player.y, player.baseDamage * 0.8, 12, 'pickup-chain-nova');
      }
    } else {
      power.chainNovaTick = 0;
    }

    if (power.droneTime > 0) {
      power.droneAngle += dt * 3.2;
      power.droneCooldown = Math.max(0, power.droneCooldown - dt);
      if (power.droneCooldown <= 0) {
        power.droneCooldown = 0.2;
        const target = findNearestHostileFrom(player.x, player.y);
        if (target) {
          const dx = target.x - player.x;
          const dy = target.y - player.y;
          const len = Math.hypot(dx, dy) || 1;
          const ox = player.x + Math.cos(power.droneAngle) * 44;
          const oy = player.y + Math.sin(power.droneAngle) * 44;
          spawnProjectile({
            owner: 'player',
            type: 'guardian-drone',
            x: ox,
            y: oy,
            vx: (dx / len) * 520,
            vy: (dy / len) * 520,
            radius: 5,
            damage: player.baseDamage * 0.6,
            life: 0.9,
            color: '#b2ffe0',
            accent: '#ffffff',
            pierce: 0
          });
        }
      }
    } else {
      power.droneCooldown = 0;
    }

    if (power.chaosStormTime > 0) {
      power.chaosTick -= dt;
      while (power.chaosTick <= 0) {
        power.chaosTick += 0.13;
        const roll = Math.random();
        if (roll < 0.34) {
          const x = 35 + Math.random() * (world.width - 70);
          const y = 35 + Math.random() * (world.height - 70);
          triggerMeteorStrike(x, y, player.baseDamage * 0.72, 44 + Math.random() * 16, 'pickup-chaos-meteor');
        } else if (roll < 0.67) {
          triggerChainLightning(player.x, player.y, player.baseDamage * 0.62, 6, 'pickup-chaos-storm');
        } else {
          const x = player.x + (Math.random() - 0.5) * 220;
          const y = player.y + (Math.random() - 0.5) * 220;
          damageTargetsInRange(x, y, 70, player.baseDamage * 0.95, {
            source: 'pickup-chaos-storm',
            knockback: 48,
            arcFacing: player.facing,
            arcDegrees: 360,
            includeBehindRadius: 92
          });
          pushRing(x, y, 24, '#ffc389', 0.2, 150, 3);
        }
      }
    } else {
      power.chaosTick = 0;
    }

    const nextClones = [];
    cloneActors.forEach((clone) => {
      clone.time -= dt;
      if (clone.time <= 0) return;
      clone.angle += clone.spin * dt;
      clone.x = player.x + Math.cos(clone.angle) * clone.radius;
      clone.y = player.y + Math.sin(clone.angle) * clone.radius;
      clone.cooldown = Math.max(0, clone.cooldown - dt);
      if (clone.cooldown <= 0) {
        clone.cooldown = 0.26;
        const target = findNearestHostileFrom(clone.x, clone.y);
        if (target) {
          const dx = target.x - clone.x;
          const dy = target.y - clone.y;
          const len = Math.hypot(dx, dy) || 1;
          spawnProjectile({
            owner: 'player',
            type: 'shadow-clone',
            x: clone.x,
            y: clone.y,
            vx: (dx / len) * 470,
            vy: (dy / len) * 470,
            radius: 5,
            damage: player.baseDamage * 0.52,
            life: 0.95,
            color: '#cbc4ff',
            accent: '#ffffff',
            pierce: 0
          });
        }
      }
      nextClones.push(clone);
    });
    cloneActors = nextClones;

    const nextHoles = [];
    blackHoles.forEach((hole) => {
      hole.time -= dt;
      hole.tick -= dt;
      if (hole.time <= 0) return;

      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        const dx = hole.x - enemy.x;
        const dy = hole.y - enemy.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist > hole.radius) return;
        const pull = (hole.radius - dist) / hole.radius;
        enemy.x += (dx / dist) * (220 * pull) * dt;
        enemy.y += (dy / dist) * (220 * pull) * dt;
      });

      if (activeBoss && !activeBoss.dead) {
        const dx = hole.x - activeBoss.x;
        const dy = hole.y - activeBoss.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < hole.radius + activeBoss.radius) {
          const pull = (hole.radius - Math.max(0, dist - activeBoss.radius)) / hole.radius;
          activeBoss.x += (dx / dist) * (120 * Math.max(0, pull)) * dt;
          activeBoss.y += (dy / dist) * (120 * Math.max(0, pull)) * dt;
        }
      }

      if (hole.tick <= 0) {
        hole.tick = 0.22;
        damageTargetsInRange(hole.x, hole.y, hole.radius * 0.78, hole.damage, {
          source: 'special',
          knockback: 32,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: hole.radius
        });
        pushRing(hole.x, hole.y, hole.radius * 0.36, '#99a2ff', 0.16, 70, 2);
      }
      nextHoles.push(hole);
    });
    blackHoles = nextHoles;
  }

  function spawnArcaneGhost(x, y) {
    if (!player) return;
    if (ghostAllies.length > 14) {
      ghostAllies.splice(0, ghostAllies.length - 14);
    }
    ghostAllies.push({
      id: ghostIdCounter += 1,
      x,
      y,
      radius: 9,
      life: 12,
      maxLife: 12,
      fireCooldown: 0.12 + Math.random() * 0.16,
      driftAngle: Math.random() * Math.PI * 2,
      animSeed: Math.random() * 100
    });
    pushFloatingText('Ghost Ally', x, y - 18, '#dce9ff', 0.46, 12);
    pushRing(x, y, 20, '#d7e4ff', 0.24, 120, 3);
  }

  function updateEvolutionCompanions(dt) {
    if (!player) return;

    if (player.evolvedId === 'vampire' && Array.isArray(player.vampireBats) && player.vampireBats.length) {
      player.vampireBats.forEach((bat) => {
        bat.angle = (bat.angle || 0) + dt * (bat.orbitSpeed || 2.8) * (bat.orbitDir || 1);
        bat.fireCooldown = Math.max(0, (bat.fireCooldown || 0) - dt);
        if (bat.fireCooldown > 0) return;

        const batRadius = bat.orbitRadius || (player.radius + 42);
        const bx = player.x + Math.cos(bat.angle) * batRadius;
        const by = player.y + Math.sin(bat.angle) * batRadius;
        const target = findNearestHostileFrom(bx, by);
        bat.fireCooldown = bat.fireInterval || VAMPIRE_BAT_FIRE_INTERVAL;
        if (!target) return;

        const dx = target.x - bx;
        const dy = target.y - by;
        const len = Math.hypot(dx, dy) || 1;
        spawnProjectile({
          owner: 'player',
          type: 'vampire-bat-shot',
          x: bx,
          y: by,
          vx: (dx / len) * 590,
          vy: (dy / len) * 590,
          radius: 4,
          damage: bat.damage || VAMPIRE_BAT_BASE_DAMAGE,
          life: 1.04,
          color: '#ffb0c0',
          accent: '#fff2f6',
          pierce: 0
        });
      });
    }

    if (!ghostAllies.length) return;
    const kept = [];
    ghostAllies.forEach((ghost) => {
      ghost.life -= dt;
      if (ghost.life <= 0) return;

      ghost.driftAngle += dt * (1.5 + (ghost.id % 3) * 0.2);
      const target = findNearestHostileFrom(ghost.x, ghost.y);
      if (target) {
        const dx = target.x - ghost.x;
        const dy = target.y - ghost.y;
        const len = Math.hypot(dx, dy) || 1;
        ghost.x += (dx / len) * 200 * dt;
        ghost.y += (dy / len) * 200 * dt;
        ghost.fireCooldown = Math.max(0, ghost.fireCooldown - dt);
        if (ghost.fireCooldown <= 0) {
          ghost.fireCooldown = 0.3;
          spawnProjectile({
            owner: 'player',
            type: 'arcane-ghost-bolt',
            x: ghost.x,
            y: ghost.y,
            vx: (dx / len) * 500,
            vy: (dy / len) * 500,
            radius: 5,
            damage: Math.round(player.baseDamage * 0.44),
            life: 1.05,
            color: '#dce8ff',
            accent: '#ffffff',
            pierce: 0,
            stunDuration: 0.03,
            stunBossDuration: 0.03
          });
          pushTelegraph({
            kind: 'line',
            x: ghost.x,
            y: ghost.y,
            x2: target.x,
            y2: target.y,
            life: 0.08,
            color: '#d8e6ff',
            lineWidth: 2
          });
        }
      } else {
        const orbit = player.radius + 30 + (ghost.id % 3) * 10;
        ghost.x = player.x + Math.cos(ghost.driftAngle) * orbit;
        ghost.y = player.y + Math.sin(ghost.driftAngle) * orbit;
      }

      ghost.x = clamp(ghost.x, ghost.radius, world.width - ghost.radius);
      ghost.y = clamp(ghost.y, ghost.radius, world.height - ghost.radius);
      kept.push(ghost);
    });
    ghostAllies = kept;
  }

  function performDevHeroAllyAction(ally, action = 'main') {
    if (!player || !ally) return 0;
    const target = findNearestHostileFrom(ally.x, ally.y);
    if (!target) return 0;
    const dx = target.x - ally.x;
    const dy = target.y - ally.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len;
    const ny = dy / len;
    const sideX = -ny;
    const sideY = nx;
    const baseDamage = Math.max(10, Math.round(player.baseDamage * (ally.damageScale || 0.5)));
    const sourceTag = `dev-hero-${ally.classId}-${action}`;

    if (action === 'main') {
      if (ally.style === 'cleave') {
        return damageTargetsInRange(ally.x + nx * 14, ally.y + ny * 14, 84, baseDamage, {
          source: sourceTag,
          knockback: 80,
          arcFacing: { x: nx, y: ny },
          arcDegrees: 230,
          includeBehindRadius: 20
        });
      }
      if (ally.style === 'dagger') {
        if (target.isBoss) {
          hurtBoss(target, baseDamage * 0.88, nx * 16, ny * 16, sourceTag);
        } else {
          hurtEnemy(target, baseDamage * 1.02, nx * 18, ny * 18, sourceTag);
        }
        spawnProjectile({
          owner: 'player',
          type: 'dev-hero-rogue-main',
          x: ally.x + nx * 10,
          y: ally.y + ny * 10,
          vx: nx * 650,
          vy: ny * 650,
          radius: 5,
          damage: Math.max(8, Math.round(baseDamage * 0.76)),
          life: 0.8,
          color: '#9dffe3',
          accent: '#ffffff',
          pierce: 0,
          damageSource: sourceTag
        });
        return 1;
      }
      if (ally.style === 'arcane') {
        spawnProjectile({
          owner: 'player',
          type: 'dev-hero-wizard-main',
          x: ally.x + nx * 10,
          y: ally.y + ny * 10,
          vx: nx * 580,
          vy: ny * 580,
          radius: 6,
          damage: Math.max(10, Math.round(baseDamage * 0.92)),
          life: 0.95,
          color: '#cad8ff',
          accent: '#ffffff',
          pierce: 0,
          damageSource: sourceTag,
          stunDuration: 0.04,
          stunBossDuration: 0.04
        });
        return 1;
      }
      spawnProjectile({
        owner: 'player',
        type: 'dev-hero-archer-main',
        x: ally.x + nx * 10,
        y: ally.y + ny * 10,
        vx: nx * 670,
        vy: ny * 670,
        radius: 5,
        damage: Math.max(10, Math.round(baseDamage)),
        life: 1.1,
        color: '#cff9ad',
        accent: '#ffffff',
        pierce: 1,
        damageSource: sourceTag
      });
      return 1;
    }

    if (action === 'dash') {
      if (ally.style === 'cleave') {
        const startX = ally.x;
        const startY = ally.y;
        const endX = clamp(ally.x + nx * 120, 20, world.width - 20);
        const endY = clamp(ally.y + ny * 120, 20, world.height - 20);
        let hits = damageTargetsInBeam(startX, startY, endX, endY, 24, baseDamage * 1.08, 96, sourceTag);
        hits += damageTargetsInRange(endX, endY, 80, baseDamage * 1.14, {
          source: sourceTag,
          knockback: 120,
          arcFacing: { x: nx, y: ny },
          arcDegrees: 320,
          includeBehindRadius: 26
        });
        ally.x = endX;
        ally.y = endY;
        pushTelegraph({ kind: 'line', x: startX, y: startY, x2: endX, y2: endY, life: 0.1, color: '#ffdcb2', lineWidth: 4 });
        return hits;
      }
      if (ally.style === 'dagger') {
        const blinkX = clamp(target.x - nx * 24, 20, world.width - 20);
        const blinkY = clamp(target.y - ny * 24, 20, world.height - 20);
        ally.x = blinkX;
        ally.y = blinkY;
        return damageTargetsInRange(blinkX, blinkY, 78, baseDamage * 1.05, {
          source: sourceTag,
          knockback: 96,
          arcFacing: { x: nx, y: ny },
          arcDegrees: 360,
          includeBehindRadius: 86
        });
      }
      if (ally.style === 'arcane') {
        return executeDevBossAbilityCast(
          { x: ally.x, y: ally.y, facing: { x: nx, y: ny }, color: '#a9beff', accent: '#f0f4ff' },
          { kind: 'blinkNova', count: 9, speed: 250, damageMult: 1.12, color: '#cfdcff' },
          target,
          baseDamage,
          sourceTag
        );
      }
      const dashX = clamp(ally.x + nx * 96, 20, world.width - 20);
      const dashY = clamp(ally.y + ny * 96, 20, world.height - 20);
      ally.x = dashX;
      ally.y = dashY;
      spawnProjectile({
        owner: 'player',
        type: 'dev-hero-archer-dash',
        x: dashX + nx * 10,
        y: dashY + ny * 10,
        vx: nx * 700,
        vy: ny * 700,
        radius: 5,
        damage: Math.max(10, Math.round(baseDamage * 1.08)),
        life: 1.15,
        color: '#d5ffc0',
        accent: '#ffffff',
        pierce: 1,
        damageSource: sourceTag
      });
      return 1;
    }

    if (ally.style === 'cleave') {
      const hits = damageTargetsInRange(ally.x, ally.y, 120, baseDamage * 1.26, {
        source: sourceTag,
        knockback: 126,
        arcFacing: { x: nx, y: ny },
        arcDegrees: 360,
        includeBehindRadius: 130
      });
      pushRing(ally.x, ally.y, 44, '#ffd4a2', 0.2, 220, 5);
      return hits;
    }
    if (ally.style === 'dagger') {
      let hits = damageTargetsInRange(ally.x, ally.y, 108, baseDamage * 1.08, {
        source: sourceTag,
        knockback: 96,
        arcFacing: { x: nx, y: ny },
        arcDegrees: 360,
        includeBehindRadius: 120
      });
      enemies.forEach((enemy) => {
        if (enemy.dead || enemy.friendly) return;
        if (distance(enemy.x, enemy.y, ally.x, ally.y) > 112) return;
        if (enemy.isEnemy) convertEnemyToSpiritSlave(enemy);
      });
      pushRing(ally.x, ally.y, 38, '#d8f2ff', 0.18, 180, 4);
      return hits;
    }
    if (ally.style === 'arcane') {
      triggerMeteorStrike(target.x, target.y, baseDamage * 1.04, 66, sourceTag);
      triggerChainLightning(target.x, target.y, baseDamage * 0.7, 8, sourceTag);
      return 2;
    }
    let hits = 0;
    for (let i = 0; i < 6; i += 1) {
      const ang = (Math.PI * 2 * i) / 6 + state.runTime * 0.4;
      const tx = clamp(target.x + Math.cos(ang) * 56, 20, world.width - 20);
      const ty = clamp(target.y + Math.sin(ang) * 56, 20, world.height - 20);
      hits += damageTargetsInRange(tx, ty, 42, baseDamage * 0.82, {
        source: sourceTag,
        knockback: 68,
        arcFacing: { x: nx, y: ny },
        arcDegrees: 360,
        includeBehindRadius: 56
      });
      pushTelegraph({ kind: 'line', x: tx, y: ty - 80, x2: tx, y2: ty, life: 0.1, color: '#d8f7b8', lineWidth: 3 });
    }
    return hits;
  }

  function commandDevHeroAllies(action = 'main') {
    if (!player || !devHeroAllies.length) return 0;
    let totalHits = 0;
    devHeroAllies.forEach((ally) => {
      const hits = performDevHeroAllyAction(ally, action);
      totalHits += hits || 0;
      ally.fireCooldown = Math.max(ally.fireCooldown || 0, action === 'main' ? 0.14 : 0.38);
      ally.orbitRadius = Math.max(58, (ally.orbitRadius || 80) - (action === 'dash' ? 6 : 0));
    });
    if (action === 'main') {
      pushFloatingText('Vanguard: Main Assault', player.x, player.y - 36, '#f8f2db', 0.24, 12);
    } else if (action === 'dash') {
      pushFloatingText('Vanguard: Dash Strike', player.x, player.y - 36, '#dce9ff', 0.26, 12);
    } else {
      pushFloatingText('Vanguard: Q Ability Cast', player.x, player.y - 36, '#e6efff', 0.3, 12);
    }
    kickShake(Math.min(7.5, 2.2 + devHeroAllies.length * 0.8), 0.09);
    return totalHits;
  }

  function updateDevHeroAllies(dt) {
    if (!player || !devHeroAllies.length) return;
    const kept = [];
    devHeroAllies.forEach((ally) => {
      ally.life = Math.max(0, (ally.life || DEV_GOD_HERO_SUMMON_DURATION) - dt);
      if (ally.life <= 0) return;
      ally.orbitAngle += dt * (ally.orbitSpeed || 1.4);
      const orbitRadius = ally.orbitRadius || 80;
      ally.x = clamp(player.x + Math.cos(ally.orbitAngle) * orbitRadius, 16, world.width - 16);
      ally.y = clamp(player.y + Math.sin(ally.orbitAngle) * orbitRadius, 16, world.height - 16);
      ally.fireCooldown = Math.max(0, (ally.fireCooldown || 0) - dt);
      const target = findNearestHostileFrom(ally.x, ally.y);
      if (!player.devHeroCommandMode && target && ally.fireCooldown <= 0) {
        const dx = target.x - ally.x;
        const dy = target.y - ally.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = dx / len;
        const ny = dy / len;
        const sourceTag = `dev-hero-${ally.classId}`;
        const directDamage = Math.max(12, Math.round(player.baseDamage * (ally.damageScale || 0.5)));
        ally.fireCooldown = ally.attackInterval || 0.4;
        if (ally.style === 'cleave') {
          damageTargetsInRange(ally.x + nx * 14, ally.y + ny * 14, 84, directDamage, {
            source: sourceTag,
            knockback: 72,
            arcFacing: { x: nx, y: ny },
            arcDegrees: 220,
            includeBehindRadius: 20
          });
          pushRing(ally.x, ally.y, 20, '#ffd8a8', 0.14, 100, 3);
        } else if (ally.style === 'dagger') {
          if (target.isBoss) {
            hurtBoss(target, directDamage * 0.8, nx * 12, ny * 12, sourceTag);
          } else {
            hurtEnemy(target, directDamage * 0.92, nx * 16, ny * 16, sourceTag);
          }
          spawnProjectile({
            owner: 'player',
            type: 'dev-hero-rogue',
            x: ally.x + nx * 10,
            y: ally.y + ny * 10,
            vx: nx * 620,
            vy: ny * 620,
            radius: 5,
            damage: Math.max(10, Math.round(directDamage * 0.75)),
            life: 0.95,
            color: '#9dffe3',
            accent: '#f1fff9',
            pierce: 0,
            damageSource: sourceTag
          });
        } else if (ally.style === 'arcane') {
          if (target.isBoss) {
            hurtBoss(target, directDamage * 0.9, nx * 11, ny * 11, sourceTag);
          } else {
            hurtEnemy(target, directDamage, nx * 14, ny * 14, sourceTag);
          }
          spawnProjectile({
            owner: 'player',
            type: 'dev-hero-wizard',
            x: ally.x + nx * 10,
            y: ally.y + ny * 10,
            vx: nx * 560,
            vy: ny * 560,
            radius: 6,
            damage: Math.max(12, Math.round(directDamage * 0.82)),
            life: 1.05,
            color: '#c9d8ff',
            accent: '#ffffff',
            pierce: 0,
            damageSource: sourceTag,
            stunDuration: 0.04,
            stunBossDuration: 0.04
          });
        } else {
          if (target.isBoss) {
            hurtBoss(target, directDamage * 0.86, nx * 10, ny * 10, sourceTag);
          }
          spawnProjectile({
            owner: 'player',
            type: 'dev-hero-archer',
            x: ally.x + nx * 10,
            y: ally.y + ny * 10,
            vx: nx * 650,
            vy: ny * 650,
            radius: 5,
            damage: Math.max(10, Math.round(directDamage * 0.88)),
            life: 1.2,
            color: '#d3f8af',
            accent: '#ffffff',
            pierce: 1,
            damageSource: sourceTag
          });
        }
      }
      kept.push(ally);
    });
    devHeroAllies = kept;
  }

  function updateDevBossSlaves(dt) {
    if (!player || !devBossSlaves.length) return;
    const kept = [];
    devBossSlaves.forEach((slave) => {
      if (!slave || slave.hp <= 0) return;
      slave.attackPulse = Math.max(0, (slave.attackPulse || 0) - dt);
      if (!Array.isArray(slave.abilityCooldowns)) {
        slave.abilityCooldowns = [0, 0, 0];
      }
      for (let i = 0; i < slave.abilityCooldowns.length; i += 1) {
        slave.abilityCooldowns[i] = Math.max(0, slave.abilityCooldowns[i] - dt);
      }

      const target = findNearestHostileFrom(slave.x, slave.y);
      if (target) {
        const dx = target.x - slave.x;
        const dy = target.y - slave.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = dx / len;
        const ny = dy / len;
        slave.facing = { x: nx, y: ny };
        const speed = slave.speed || 180;
        const desired = slave.preferredSpacing || 120;
        if (len > desired) {
          slave.x += nx * speed * dt;
          slave.y += ny * speed * dt;
        } else {
          const sideX = -ny;
          const sideY = nx;
          slave.x += sideX * speed * dt * 0.4;
          slave.y += sideY * speed * dt * 0.4;
        }
        if (len < (slave.radius || 24) + 34 && slave.attackPulse <= 0) {
          slave.attackPulse = 0.4;
          damageTargetsInRange(slave.x, slave.y, 88, slave.damage || 48, {
            source: `god-boss-slave-${slave.typeId}`,
            knockback: 90,
            arcFacing: { x: nx, y: ny },
            arcDegrees: 300,
            includeBehindRadius: 24
          });
          pushRing(slave.x, slave.y, 24, slave.color || '#dce5ff', 0.16, 120, 3);
        }
        const ready = [];
        const abilities = Array.isArray(slave.abilities) ? slave.abilities : [];
        for (let i = 0; i < abilities.length; i += 1) {
          if ((slave.abilityCooldowns[i] || 0) <= 0) ready.push(i);
        }
        if (ready.length) {
          const slot = ready[Math.floor(Math.random() * ready.length)];
          const ability = abilities[slot];
          executeDevBossAbilityCast(slave, ability, target, (slave.damage || 50) * 0.95, `god-boss-slave-${slave.typeId}`);
          slave.abilityCooldowns[slot] = ability && ability.cooldown ? Math.max(0.8, ability.cooldown * 0.78) : (1.5 + slot * 0.35);
        }
      } else {
        const angle = state.runTime * 0.6 + slave.animSeed;
        slave.x = clamp(player.x + Math.cos(angle) * 120, slave.radius, world.width - slave.radius);
        slave.y = clamp(player.y + Math.sin(angle) * 120, slave.radius, world.height - slave.radius);
      }

      slave.x = clamp(slave.x, slave.radius, world.width - slave.radius);
      slave.y = clamp(slave.y, slave.radius, world.height - slave.radius);
      kept.push(slave);
    });
    devBossSlaves = kept;
  }

  function drawDevHeroAllies() {
    if (!devHeroAllies.length) return;
    devHeroAllies.forEach((ally) => {
      const lifeRatio = clamp((ally.life || 0) / Math.max(0.01, ally.maxLife || 1), 0, 1);
      const bob = Math.sin(state.runTime * 8 + ally.animSeed) * 1.3;
      const classFrames = spriteLibrary.players[ally.classId] || [];
      const classFrame = classFrames.length
        ? (classFrames[Math.floor(state.runTime * 8 + ally.animSeed) % Math.min(2, classFrames.length)] || classFrames[0])
        : null;
      ctx.save();
      ctx.globalAlpha = 0.24 + lifeRatio * 0.34;
      ctx.fillStyle = ally.color || '#dce6ff';
      ctx.beginPath();
      ctx.arc(ally.x, ally.y + bob, (ally.radius || 12) + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.94 * lifeRatio;
      if (classFrame) {
        drawSpriteCentered(classFrame, ally.x, ally.y + bob, {
          scale: 0.86,
          yOffset: 3
        });
      } else {
        ctx.fillStyle = ally.accent || '#ffffff';
        ctx.beginPath();
        ctx.arc(ally.x, ally.y + bob, ally.radius || 12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawDevBossSlaves() {
    if (!devBossSlaves.length) return;
    devBossSlaves.forEach((slave) => {
      const frames = spriteLibrary.bosses[slave.typeId] || [];
      const frame = frames.length ? frames[Math.floor(state.runTime * 8 + slave.animSeed) % frames.length] : null;
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = withAlpha(slave.accent || '#e6edff', 0.9);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(slave.x, slave.y, slave.radius + 14 + Math.sin(state.runTime * 7 + slave.animSeed) * 1.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = withAlpha(slave.color || '#ccd8ff', 0.85);
      ctx.beginPath();
      ctx.arc(slave.x, slave.y, slave.radius + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (frame) {
        drawSpriteCentered(frame, slave.x, slave.y, {
          scale: Math.max(0.8, (slave.radius || 28) / 28),
          yOffset: 4
        });
      } else {
        ctx.fillStyle = slave.color || '#d7e1ff';
        ctx.beginPath();
        ctx.arc(slave.x, slave.y, slave.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawPowerupEntities() {
    if (!player) return;
    drawDevBossSlaves();
    drawDevHeroAllies();
    if (player.powerState && player.powerState.mirrorFieldTime > 0) {
      ctx.save();
      ctx.strokeStyle = '#b4e6ff';
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.5 + Math.sin(state.runTime * 10) * 0.2;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (isBaseKnightShieldMode(player) && (player.knightFlowActiveTime || 0) > 0) {
      const pulse = Math.sin(state.runTime * 11 + player.animSeed) * 3;
      const radius = player.radius + 26 + pulse;
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = '#c9ecff';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(player.x, player.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#dff4ff';
      ctx.beginPath();
      ctx.arc(player.x, player.y, radius * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (player.rogueGhostActive) {
      const pulse = Math.sin(state.runTime * 13 + player.animSeed) * 2.4;
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.strokeStyle = '#e2f2ff';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 18 + pulse, 0, Math.PI * 2);
      ctx.stroke();
      if ((player.rogueGhostFirePulse || 0) > 0) {
        ctx.globalAlpha = 0.36;
        ctx.fillStyle = '#f3faff';
        ctx.beginPath();
        ctx.arc(player.x + player.facing.x * (player.radius + 10), player.y + player.facing.y * (player.radius + 10), 8 + pulse * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if ((player.dashVisualTime || 0) > 0) {
      const alpha = clamp((player.dashVisualTime || 0) / 0.58, 0, 1);
      const palette = getDashVisualPalette(player);
      const dashLen = Math.hypot(player.dashVelX || 0, player.dashVelY || 0) || 1;
      const dirX = dashLen > 0.001 ? player.dashVelX / dashLen : player.facing.x;
      const dirY = dashLen > 0.001 ? player.dashVelY / dashLen : player.facing.y;
      const sideX = -dirY;
      const sideY = dirX;
      const length = player.evolvedId === 'arcane_mage' && player.arcaneDragonFormActive ? 54 : 36;

      ctx.save();
      ctx.globalAlpha = 0.36 * alpha;
      ctx.strokeStyle = withAlpha(palette.trail, 0.9);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(player.x + sideX * 7, player.y + sideY * 7);
      ctx.lineTo(player.x - dirX * length + sideX * 15, player.y - dirY * length + sideY * 15);
      ctx.moveTo(player.x - sideX * 7, player.y - sideY * 7);
      ctx.lineTo(player.x - dirX * length - sideX * 15, player.y - dirY * length - sideY * 15);
      ctx.stroke();

      ctx.globalAlpha = 0.28 * alpha;
      ctx.fillStyle = withAlpha(palette.core, 0.9);
      ctx.beginPath();
      ctx.moveTo(player.x - dirX * (length + 12), player.y - dirY * (length + 12));
      ctx.lineTo(player.x - dirX * 18 + sideX * 26, player.y - dirY * 18 + sideY * 26);
      ctx.lineTo(player.x - dirX * 12, player.y - dirY * 12);
      ctx.lineTo(player.x - dirX * 18 - sideX * 26, player.y - dirY * 18 - sideY * 26);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if ((player.dragonDashFxTime || 0) > 0) {
      const alpha = clamp((player.dragonDashFxTime || 0) / 0.58, 0, 1);
      const lightning = player.dragonDashFxKind === 'lightning';
      const hot = lightning ? '#b7c8ff' : '#ff9d4b';
      const warm = lightning ? '#e8efff' : '#ffe6be';
      const deep = lightning ? '#4f74db' : '#bd3f1f';
      const dashLen = Math.hypot(player.dashVelX || 0, player.dashVelY || 0) || 1;
      const dirX = dashLen > 0.001 ? player.dashVelX / dashLen : player.facing.x;
      const dirY = dashLen > 0.001 ? player.dashVelY / dashLen : player.facing.y;
      const sideX = -dirY;
      const sideY = dirX;
      const coneLen = lightning ? 86 : 68;

      ctx.save();
      ctx.globalAlpha = 0.44 * alpha;
      ctx.fillStyle = withAlpha(deep, 0.84);
      ctx.beginPath();
      ctx.moveTo(player.x - dirX * (coneLen + 8), player.y - dirY * (coneLen + 8));
      ctx.lineTo(player.x - dirX * 12 + sideX * 40, player.y - dirY * 12 + sideY * 40);
      ctx.lineTo(player.x - dirX * 3, player.y - dirY * 3);
      ctx.lineTo(player.x - dirX * 12 - sideX * 40, player.y - dirY * 12 - sideY * 40);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.52 * alpha;
      ctx.fillStyle = withAlpha(hot, 0.9);
      for (let i = 0; i < 10; i += 1) {
        const t = i / 9;
        const dist = 8 + t * coneLen;
        const width = 4 + t * (lightning ? 13 : 18);
        const px = player.x - dirX * dist;
        const py = player.y - dirY * dist;
        const size = t < 0.5 ? 3 : 2;
        ctx.fillRect(
          Math.round(px + sideX * width - size * 0.5),
          Math.round(py + sideY * width - size * 0.5),
          size,
          size
        );
        ctx.fillRect(
          Math.round(px - sideX * width - size * 0.5),
          Math.round(py - sideY * width - size * 0.5),
          size,
          size
        );
      }

      ctx.globalAlpha = 0.7 * alpha;
      ctx.fillStyle = withAlpha(warm, 0.98);
      for (let i = 0; i < 8; i += 1) {
        const t = i / 7;
        const dist = 6 + t * (coneLen * 0.7);
        const jitter = Math.sin(state.runTime * 18 + i * 0.9) * 2.2;
        const px = player.x - dirX * dist + sideX * jitter;
        const py = player.y - dirY * dist + sideY * jitter;
        ctx.fillRect(Math.round(px - 1.5), Math.round(py - 1.5), 3, 3);
      }
      ctx.restore();
    }

    blackHoles.forEach((hole) => {
      ctx.save();
      const alpha = clamp(hole.time / hole.maxTime, 0.2, 1);
      ctx.globalAlpha = alpha;
      const grad = ctx.createRadialGradient(hole.x, hole.y, 6, hole.x, hole.y, hole.radius);
      grad.addColorStop(0, 'rgba(30, 30, 60, 0.95)');
      grad.addColorStop(1, 'rgba(120, 128, 195, 0.12)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    cloneActors.forEach((clone) => {
      ctx.save();
      ctx.globalAlpha = 0.44;
      ctx.fillStyle = '#cabfff';
      ctx.beginPath();
      ctx.arc(clone.x, clone.y, player.radius - 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    if (player.evolvedId === 'paladin' && !player.paladinSwordsLaunched) {
      const swordSprite = spriteLibrary.weapons.paladinOrbitSword || spriteLibrary.weapons.knightSword;
      const orbitRadius = player.radius + PALADIN_ORBIT_RADIUS;
      for (let i = 0; i < PALADIN_ORBIT_SWORD_COUNT; i += 1) {
        const angle = getPaladinOrbitAngle(i);
        const sx = player.x + Math.cos(angle) * orbitRadius;
        const sy = player.y + Math.sin(angle) * orbitRadius;
        const swordAngle = angle;

        const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 28);
        glow.addColorStop(0, 'rgba(255, 247, 211, 0.85)');
        glow.addColorStop(0.5, 'rgba(255, 227, 168, 0.28)');
        glow.addColorStop(1, 'rgba(255, 227, 168, 0)');
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = 0.62;
        ctx.strokeStyle = '#ffe7b8';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(
          sx - Math.cos(swordAngle) * 8,
          sy - Math.sin(swordAngle) * 8
        );
        ctx.lineTo(
          sx - Math.cos(swordAngle) * 17,
          sy - Math.sin(swordAngle) * 17
        );
        ctx.stroke();
        ctx.restore();

        if (swordSprite) {
          drawSpriteCentered(swordSprite, sx, sy, { scale: 1.56, rotate: swordAngle });
        } else {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(swordAngle);
          ctx.fillStyle = '#ffe7bb';
          drawDiamond(0, 0, 4, 9);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    if (player.evolvedId === 'paladin') {
      const t = state.runTime;
      const haloR = player.radius + 32 + Math.sin(t * 4.2) * 1.8;
      ctx.save();
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = '#ffe8bb';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 6]);
      ctx.lineDashOffset = -t * 64;
      ctx.beginPath();
      ctx.arc(player.x, player.y, haloR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.48;
      ctx.strokeStyle = '#fff2d1';
      for (let i = 0; i < 8; i += 1) {
        const a = t * 0.8 + (Math.PI * 2 * i) / 8;
        const r1 = haloR + 4;
        const r2 = haloR + 15 + Math.sin(t * 8 + i) * 2;
        ctx.beginPath();
        ctx.moveTo(player.x + Math.cos(a) * r1, player.y + Math.sin(a) * r1);
        ctx.lineTo(player.x + Math.cos(a) * r2, player.y + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (ghostAllies.length) {
      ghostAllies.forEach((ghost) => {
        const alpha = clamp(ghost.life / ghost.maxLife, 0.18, 1);
        const bob = Math.sin(state.runTime * 6 + ghost.animSeed) * 1.8;
        ctx.save();
        ctx.globalAlpha = alpha * 0.45;
        ctx.fillStyle = '#d7e4ff';
        ctx.beginPath();
        ctx.arc(ghost.x, ghost.y + bob, ghost.radius + 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = '#eef4ff';
        ctx.beginPath();
        ctx.arc(ghost.x, ghost.y + bob - 2, ghost.radius - 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = '#c6d7ff';
        ctx.beginPath();
        ctx.arc(ghost.x - 2, ghost.y + bob - 3, 1.4, 0, Math.PI * 2);
        ctx.arc(ghost.x + 2, ghost.y + bob - 3, 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    if (player.evolvedId === 'vampire' && Array.isArray(player.vampireBats) && player.vampireBats.length) {
      player.vampireBats.forEach((bat, index) => {
        const angle = bat.angle || 0;
        const orbitRadius = bat.orbitRadius || (player.radius + 44);
        const x = player.x + Math.cos(angle) * orbitRadius;
        const y = player.y + Math.sin(angle) * orbitRadius;
        const wing = Math.sin(state.runTime * (22 + index * 1.8) + index) * 6;
        ctx.save();
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = '#2a1420';
        ctx.beginPath();
        ctx.moveTo(x - 10, y);
        ctx.quadraticCurveTo(x - 12, y - 8 - wing, x - 1, y - 5);
        ctx.quadraticCurveTo(x - 8, y + 3 + wing, x - 10, y);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 10, y);
        ctx.quadraticCurveTo(x + 12, y - 8 - wing, x + 1, y - 5);
        ctx.quadraticCurveTo(x + 8, y + 3 + wing, x + 10, y);
        ctx.fill();
        ctx.fillStyle = '#ff9eb3';
        ctx.beginPath();
        ctx.arc(x, y, 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe9ef';
        ctx.beginPath();
        ctx.arc(x - 1.4, y - 1.4, 1.1, 0, Math.PI * 2);
        ctx.arc(x + 1.4, y - 1.4, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    if (player.evolvedId === 'vampire') {
      const t = state.runTime;
      const auraR = player.radius + 28 + Math.sin(t * 6.4) * 2.2;
      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.strokeStyle = '#ff9fba';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(player.x, player.y, auraR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = '#ffd4df';
      ctx.setLineDash([5, 8]);
      ctx.lineDashOffset = t * 96;
      ctx.beginPath();
      ctx.arc(player.x, player.y, auraR - 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 4; i += 1) {
        const a = t * (1.6 + i * 0.2) + i * (Math.PI * 0.5);
        const ox = player.x + Math.cos(a) * (auraR - 4);
        const oy = player.y + Math.sin(a) * (auraR - 4);
        ctx.fillStyle = i % 2 === 0 ? '#ff9db6' : '#ffe6ee';
        ctx.fillRect(Math.round(ox - 1.5), Math.round(oy - 1.5), 3, 3);
      }
      ctx.restore();
    }

    if (player.evolvedId === 'arcane_mage') {
      const runeColor = player.arcaneDragonFormActive
        ? (player.dragonStreamKind === 'lightning' ? '#dce7ff' : '#ffd7b8')
        : '#d6e3ff';
      const runeAccent = player.arcaneDragonFormActive
        ? (player.dragonStreamKind === 'lightning' ? '#8ea9ff' : '#ff9f68')
        : '#91adff';
      const t = state.runTime;
      ctx.save();
      ctx.globalAlpha = 0.32;
      ctx.strokeStyle = runeColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 30 + Math.sin(t * 5.5) * 1.8, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i += 1) {
        const a = t * 1.4 + (Math.PI * 2 * i) / 6;
        const r = player.radius + 28;
        const x = player.x + Math.cos(a) * r;
        const y = player.y + Math.sin(a) * r;
        ctx.fillStyle = i % 2 === 0 ? runeColor : runeAccent;
        drawDiamond(x, y, 2.6, 4);
        ctx.fill();
      }
      ctx.restore();
    }

    if (player.evolvedId === 'arcane_mage' && (player.specialActiveTime > 0 || player.arcaneDragonFormActive)) {
      ctx.save();
      ctx.globalAlpha = 0.16 + Math.sin(state.runTime * 12) * 0.04;
      const overlay = ctx.createLinearGradient(0, 0, 0, world.height);
      const topTone = player.arcaneDragonFormActive
        ? (player.dragonStreamKind === 'lightning' ? 'rgba(182, 198, 255, 0.24)' : 'rgba(255, 166, 120, 0.25)')
        : 'rgba(255, 166, 120, 0.25)';
      const lowTone = player.arcaneDragonFormActive
        ? (player.dragonStreamKind === 'lightning' ? 'rgba(92, 112, 255, 0.04)' : 'rgba(255, 80, 40, 0.02)')
        : 'rgba(255, 80, 40, 0.02)';
      overlay.addColorStop(0, topTone);
      overlay.addColorStop(1, lowTone);
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, world.width, world.height);
      ctx.restore();
    }

    if (player.evolvedId === 'sniper') {
      const t = state.runTime;
      const ringR = player.radius + 30 + Math.sin(t * 7.2) * 1.7;
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = '#e6ffd2';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(player.x, player.y, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(player.x - ringR - 8, player.y);
      ctx.lineTo(player.x - ringR + 5, player.y);
      ctx.moveTo(player.x + ringR - 5, player.y);
      ctx.lineTo(player.x + ringR + 8, player.y);
      ctx.moveTo(player.x, player.y - ringR - 8);
      ctx.lineTo(player.x, player.y - ringR + 5);
      ctx.moveTo(player.x, player.y + ringR - 5);
      ctx.lineTo(player.x, player.y + ringR + 8);
      ctx.stroke();
      ctx.restore();
    }

    if (player.evolvedId === 'sniper' && player.specialActiveTime > 0) {
      const target = findNearestHostileFrom(player.x, player.y);
      if (target) {
        ctx.save();
        ctx.globalAlpha = 0.54;
        ctx.strokeStyle = '#e9ffd2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(target.x, target.y, target.radius + 12 + Math.sin(state.runTime * 8) * 1.8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(target.x - 20, target.y);
        ctx.lineTo(target.x + 20, target.y);
        ctx.moveTo(target.x, target.y - 20);
        ctx.lineTo(target.x, target.y + 20);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (player.powerState && player.powerState.droneTime > 0) {
      const x = player.x + Math.cos(player.powerState.droneAngle) * 44;
      const y = player.y + Math.sin(player.powerState.droneAngle) * 44;
      ctx.save();
      ctx.fillStyle = '#b9ffe7';
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e9fff6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(player.x, player.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();
    }
  }

  function applyPickup(id) {
    if (!player) return;
    const pickup = PICKUP_INDEX[id];
    if (!pickup) return;
    const powerScale = 1 + Math.min(2.2, player.energy * 0.011 + state.bossRound * 0.045);
    const burstDamage = Math.max(16, player.baseDamage * (1.1 + powerScale * 0.62));
    const power = player.powerState;
    pushFloatingText(pickup.name, player.x, player.y - 28, pickup.accent, 0.58, 15);

    if (id === 'meteor_core') {
      power.meteorTime = Math.max(power.meteorTime, 3);
      power.meteorTick = 0;
    } else if (id === 'void_pulse') {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        if (distance(player.x, player.y, enemy.x, enemy.y) <= 240 + enemy.radius) {
          enemy.dead = true;
          enemy.hp = 0;
        }
      });
      if (activeBoss && !activeBoss.dead && distance(player.x, player.y, activeBoss.x, activeBoss.y) <= 260 + activeBoss.radius) {
        hurtBoss(activeBoss, burstDamage * 4.5, 0, 0, 'special');
      }
      pushRing(player.x, player.y, 42, '#afb9ff', 0.6, 500, 8);
    } else if (id === 'laser_prism') {
      const beams = 4 + Math.floor(Math.random() * 5);
      for (let i = 0; i < beams; i += 1) {
        const angle = (Math.PI * 2 * i) / beams + state.runTime * 0.17;
        const x2 = player.x + Math.cos(angle) * 560;
        const y2 = player.y + Math.sin(angle) * 560;
        pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2, y2, life: 0.2, color: '#ff9db3', lineWidth: 5 });
        damageTargetsInBeam(player.x, player.y, x2, y2, 28, burstDamage * 1.35, 66);
      }
      kickShake(8.3, 0.15);
    } else if (id === 'shadow_clone') {
      cloneActors = [];
      for (let i = 0; i < 3; i += 1) {
        cloneActors.push({
          angle: (Math.PI * 2 * i) / 3,
          spin: 1.6 + i * 0.45,
          radius: 52 + i * 6,
          time: 6,
          cooldown: 0.14,
          x: player.x,
          y: player.y
        });
      }
    } else if (id === 'time_bomb') {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        enemy.timeBombTimer = Math.max(enemy.timeBombTimer || 0, 2);
        enemy.timeBombDamage = Math.max(enemy.timeBombDamage || 0, burstDamage * 1.5);
        enemy.frozenTime = Math.max(enemy.frozenTime || 0, 2);
      });
      pushFloatingText('TIME BOMB', player.x, player.y - 46, '#ffd394', 0.5, 16);
    } else if (id === 'chain_nova') {
      power.chainNovaTime = Math.max(power.chainNovaTime, 2.3);
      power.chainNovaTick = 0;
    } else if (id === 'black_hole_fragment') {
      blackHoles.push({
        x: player.x + player.facing.x * 70,
        y: player.y + player.facing.y * 70,
        radius: 120,
        damage: burstDamage * 0.75,
        tick: 0.12,
        time: 3.1,
        maxTime: 3.1
      });
    } else if (id === 'phase_shift') {
      power.phaseShiftTime = Math.max(power.phaseShiftTime, 3);
      player.invulnerable = Math.max(player.invulnerable, 0.2);
    } else if (id === 'mirror_field') {
      power.mirrorFieldTime = Math.max(power.mirrorFieldTime, 3);
    } else if (id === 'guardian_drone') {
      power.droneTime = Math.max(power.droneTime, 6);
      power.droneCooldown = 0;
    } else if (id === 'health_burst') {
      const before = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.42);
      const healed = Math.round(player.hp - before);
      if (healed > 0) {
        pushFloatingText(`+${healed} HP`, player.x, player.y - 44, '#ffd6df', 0.44, 15);
      }
      damageTargetsInRange(player.x, player.y, 142, burstDamage, {
        source: 'special',
        knockback: 158,
        arcFacing: player.facing,
        arcDegrees: 360,
        includeBehindRadius: 160
      });
    } else if (id === 'slow_core') {
      power.slowCoreTime = Math.max(power.slowCoreTime, 3);
    } else if (id === 'speed_surge') {
      power.speedSurgeTime = Math.max(power.speedSurgeTime, 3);
      player.attackCooldown = 0;
    } else if (id === 'rewind_shard') {
      rewindPlayerState(3);
    } else if (id === 'nuclear_bloom') {
      enemies.forEach((enemy) => {
        enemy.dead = true;
        enemy.hp = 0;
      });
      if (activeBoss && !activeBoss.dead) {
        hurtBoss(activeBoss, activeBoss.hp + 99999, 0, 0, 'special');
      }
      pushRing(world.centerX, world.centerY, Math.max(world.width, world.height), '#ffe79f', 0.32, 820, 10);
      kickShake(11.5, 0.26);
    } else if (id === 'emp_wave') {
      enemies.forEach((enemy) => {
        enemy.empTime = Math.max(enemy.empTime || 0, 2.4);
      });
      if (activeBoss && !activeBoss.dead) {
        activeBoss.empTime = Math.max(activeBoss.empTime || 0, 2.2);
      }
      pushRing(player.x, player.y, 38, '#bad2ff', 0.5, 460, 7);
    } else if (id === 'chaos_storm') {
      power.chaosStormTime = Math.max(power.chaosStormTime, 3);
      power.chaosTick = 0;
    } else if (id === 'corrupt_signal') {
      const candidates = enemies
        .filter((enemy) => !enemy.dead)
        .sort((a, b) => distance(player.x, player.y, a.x, a.y) - distance(player.x, player.y, b.x, b.y))
        .slice(0, 6);
      candidates.forEach((enemy) => {
        enemy.charmTime = Math.max(enemy.charmTime || 0, 6);
        enemy.berserkTime = 0;
        enemy.friendly = true;
      });
      pushFloatingText(`${candidates.length} corrupted`, player.x, player.y - 44, '#b6ffd0', 0.42, 14);
    } else if (id === 'size_glitch') {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        if (!enemy.sizeGlitched) {
          enemy.sizeGlitched = true;
          enemy.sizeGlitchPrev = {
            radius: enemy.radius,
            damage: enemy.damage,
            maxHp: enemy.maxHp
          };
          enemy.radius *= 0.56;
          enemy.damage *= 0.45;
          enemy.maxHp *= 0.6;
          enemy.hp = Math.min(enemy.hp, enemy.maxHp);
        }
        enemy.sizeGlitchTime = Math.max(enemy.sizeGlitchTime || 0, 6.2);
      });
    } else if (id === 'berserk_virus') {
      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        enemy.berserkTime = Math.max(enemy.berserkTime || 0, 6);
        enemy.charmTime = 0;
        enemy.friendly = false;
      });
    }

    pushRing(player.x, player.y, player.radius + 18, pickup.color, 0.3, 170, 4);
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

  function updateArcherSnares(dt) {
    if (!archerSnares.length) return;
    const kept = [];
    archerSnares.forEach((snare) => {
      snare.life -= dt;
      if (snare.life <= 0) return;

      enemies.forEach((enemy) => {
        if (enemy.dead) return;
        const key = enemy.id;
        if (snare.rootedIds.has(key)) return;
        const dist = distance(snare.x, snare.y, enemy.x, enemy.y);
        if (dist <= snare.radius + enemy.radius) {
          snare.rootedIds.add(key);
          enemy.rootTime = Math.max(enemy.rootTime || 0, 0.75);
          enemy.dashTime = 0;
          enemy.dashVx = 0;
          enemy.dashVy = 0;
          pushFloatingText('ROOTED', enemy.x, enemy.y - enemy.radius - 10, '#d9f8c3', 0.32, 12);
          pushRing(enemy.x, enemy.y, enemy.radius + 6, '#c8f4aa', 0.2, 95, 2);
        }
      });

      kept.push(snare);
    });
    archerSnares = kept;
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
    const cappedDuration = Math.min(0.95, Math.max(0, duration || 0));
    player.invertControlsTime = Math.max(player.invertControlsTime, cappedDuration);
    player.slowTime = Math.max(player.slowTime, cappedDuration * 0.8);
    player.slowFactor = Math.min(player.slowFactor || 1, 0.9);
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

    const playerDamage = estimatePlayerAttackDamage(nextLevel);
    const playerBaseSpeed = player ? player.speed : (CHARACTER_TYPES[state.selectedCharacter] ? CHARACTER_TYPES[state.selectedCharacter].speed : 200);
    // Mirror level growth curves so each level-up step applies proportionally to enemies too.
    const sharedDamageLevelMult = 1 + Math.min(2.4, nextLevel * 0.03);
    const sharedSpeedLevelMult = 1 + Math.min(0.26, nextLevel * 0.096);

    const oldMaxHp = enemy.maxHp;
    enemy.maxHp = enemy.baseMaxHp * sharedDamageLevelMult * 0.88;
    enemy.damage = enemy.baseDamage * sharedDamageLevelMult * 0.7;
    enemy.speed = enemy.baseSpeed * sharedSpeedLevelMult * 0.82;

    // Keep enemies below player pressure so regular fights stay fair.
    const damageCap = Math.max(enemy.baseDamage * 0.72, playerDamage * 0.36);
    const speedCap = Math.max(enemy.baseSpeed * 0.82, playerBaseSpeed * sharedSpeedLevelMult * 0.9);
    enemy.damage = Math.min(enemy.damage, damageCap);
    enemy.speed = Math.min(enemy.speed, speedCap);

    enemy.damage = Math.max(enemy.baseDamage * 0.62, enemy.damage);
    enemy.speed = Math.max(enemy.baseSpeed * 0.72, enemy.speed);
    if (enemy.maxHp > oldMaxHp && healRatio > 0) {
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + (enemy.maxHp - oldMaxHp) * healRatio);
    }
    enemy.hp = Math.min(enemy.hp, enemy.maxHp);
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
    if (typeof boss.baseSlamDamage === 'number') boss.slamDamage = boss.baseSlamDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;
    if (typeof boss.baseChargeDamage === 'number') boss.chargeDamage = boss.baseChargeDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;
    if (typeof boss.baseBoltDamage === 'number') boss.boltDamage = boss.baseBoltDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;
    if (typeof boss.baseNovaDamage === 'number') boss.novaDamage = boss.baseNovaDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;
    if (typeof boss.baseSpitDamage === 'number') boss.spitDamage = boss.baseSpitDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;
    if (typeof boss.baseLeapDamage === 'number') boss.leapDamage = boss.baseLeapDamage * damageMult * BOSS_ABILITY_DAMAGE_MULT;

    if (boss.maxHp > oldMaxHp && healRatio > 0) {
      boss.hp = Math.min(boss.maxHp, boss.hp + (boss.maxHp - oldMaxHp) * healRatio);
    }
    boss.hp = Math.min(boss.hp, boss.maxHp);
    boss.scaledLevel = nextLevel;
  }

  function enforceBossHpFloor(boss) {
    if (!boss) return;
    const type = BOSS_TYPES[boss.typeId];
    if (!type) return;

    const requiredHp = getBossRequiredHp(type) * getTeamBossHpMultiplier();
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
    const evolvedId = player.evolvedId || '';
    const isPaladin = evolvedId === 'paladin';
    const isArcaneMage = evolvedId === 'arcane_mage';
    const isVampire = evolvedId === 'vampire';
    const isSniper = evolvedId === 'sniper';
    const wizardRideBeforeTick = (player.wizardDragonRideTime || 0) > 0;
    const wasDashing = player.dashTime > 0;

    player.hitFlash = Math.max(0, player.hitFlash - dt);
    player.attackCooldown = Math.max(0, player.attackCooldown - dt);
    player.attackAnimTime = Math.max(0, player.attackAnimTime - dt);
    player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    player.dashVisualTime = Math.max(0, (player.dashVisualTime || 0) - dt);
    player.dragonDashFxTime = Math.max(0, (player.dragonDashFxTime || 0) - dt);
    player.bossAbilityCooldown = Math.max(0, (player.bossAbilityCooldown || 0) - dt);
    if (!Array.isArray(player.devBossFormSlotCooldowns)) {
      player.devBossFormSlotCooldowns = [0, 0, 0];
    } else {
      for (let i = 0; i < 3; i += 1) {
        player.devBossFormSlotCooldowns[i] = Math.max(0, Number(player.devBossFormSlotCooldowns[i] || 0) - dt);
      }
    }
    player.specialCooldown = Math.max(0, player.specialCooldown - dt);
    const flowBeforeTick = (player.knightFlowActiveTime || 0) > 0;
    player.knightFlowCooldown = Math.max(0, (player.knightFlowCooldown || 0) - dt);
    player.knightFlowActiveTime = Math.max(0, (player.knightFlowActiveTime || 0) - dt);
    player.knightRushTime = Math.max(0, (player.knightRushTime || 0) - dt);
    player.knightRushHitCooldown = Math.max(0, (player.knightRushHitCooldown || 0) - dt);
    player.rogueGhostFirePulse = Math.max(0, (player.rogueGhostFirePulse || 0) - dt);
    player.shieldCooldown = Math.max(0, player.shieldCooldown - dt);
    player.shieldTime = Math.max(0, player.shieldTime - dt);
    player.invulnerable = Math.max(0, player.invulnerable - dt);
    player.pickupNovaPulse = Math.max(0, (player.pickupNovaPulse || 0) - dt);
    player.pickupSparkPulse = Math.max(0, (player.pickupSparkPulse || 0) - dt);
    player.pickupShieldPulse = Math.max(0, (player.pickupShieldPulse || 0) - dt);
    player.pickupFrostPulse = Math.max(0, (player.pickupFrostPulse || 0) - dt);
    player.pickupQuakePulse = Math.max(0, (player.pickupQuakePulse || 0) - dt);
    player.dragonStreamVisualTime = Math.max(0, (player.dragonStreamVisualTime || 0) - dt);
    player.rebirthShockPulse = Math.max(0, (player.rebirthShockPulse || 0) - dt);
    player.slowTime = Math.max(0, player.slowTime - dt);
    if (player.slowTime === 0) {
      player.slowFactor = 1;
    }
    player.invertControlsTime = Math.max(0, player.invertControlsTime - dt);
    player.healBlockTime = Math.max(0, player.healBlockTime - dt);
    if (player.devGodMode) {
      player.bleedTime = 0;
      player.bleedTick = 0;
    }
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

    if (flowBeforeTick && (player.knightFlowActiveTime || 0) <= 0 && (player.knightFlowStoredDamage || 0) > 0) {
      releaseKnightFlowBurst();
    }

    if (player.rogueGhostActive && !player.devGodMode) {
      player.hp = Math.min(player.hp, ROGUE_GHOST_MAX_HP);
    }

    player.blocking = player.shieldTime > 0 && player.dashTime <= 0;

    if (player.specialActiveTime > 0) {
      player.specialActiveTime = Math.max(0, player.specialActiveTime - dt);
      player.specialPulse -= dt;
    }
    if (player.devGodMode && player.specialActiveTime > 0 && devHeroAllies.length === 0) {
      devHeroAllies = createDevHeroVanguardAllies(Math.max(0.8, player.specialActiveTime));
      pushFloatingText('Vanguard Reformed', player.x, player.y - 34, '#f7f1d3', 0.32, 12);
    }
    if (player.devGodMode && (player.specialActiveTime <= 0 || devHeroAllies.length === 0)) {
      player.devHeroCommandMode = false;
    }
    if (player.devGodMode && player.devAnimalFormActive) {
      player.devAnimalFormTime = Math.max(0, (player.devAnimalFormTime || 0) - dt);
      if (player.devAnimalFormTime <= 0) {
        player.devAnimalFormActive = false;
        player.devAnimalFormId = null;
        player.devAnimalFormName = '';
      }
    }

    if (player.wizardDragonRideTime > 0) {
      player.wizardDragonRideTime = Math.max(0, player.wizardDragonRideTime - dt);
    }

    if (player.classId === 'wizard' && !isArcaneMage && !player.devGodMode) {
      player.specialActiveTime = player.wizardDragonRideTime || 0;
    }

    const isWizardDragonRide = isWizardDragonRideActive(player);
    const isArcaneDragon = isArcaneDragonFormActive(player);
    const dragonMounted = isWizardDragonRide || isArcaneDragon;
    if (dragonMounted) {
      applyDragonFormStatOverrides(player);
    } else if (wizardRideBeforeTick && !isWizardDragonRide && !isArcaneDragon) {
      refreshPlayerEvolutionStats({ preserveHpRatio: true });
    }

    if (player.classId === 'archer' && !isSniper && player.specialActiveTime > 0 && !player.devGodMode) {
      const followBlend = clamp(dt * 16, 0, 1);
      player.archerRainX += (player.x - player.archerRainX) * followBlend;
      player.archerRainY += (player.y - player.archerRainY) * followBlend;
      player.specialAux += dt * 5.7;

      if (Math.random() < 0.58) {
        const zoneRadius = Math.max(90, player.archerRainRadius || 130);
        const rainAngle = Math.random() * Math.PI * 2;
        const rainDist = Math.sqrt(Math.random()) * zoneRadius;
        const rainX = player.archerRainX + Math.cos(rainAngle) * rainDist;
        const rainY = player.archerRainY + Math.sin(rainAngle) * rainDist;
        pushParticle({
          x: rainX + (Math.random() - 0.5) * 5,
          y: rainY - 26 - Math.random() * 22,
          vx: (Math.random() - 0.5) * 26,
          vy: 66 + Math.random() * 68,
          life: 0.22 + Math.random() * 0.12,
          size: 2 + Math.random() * 1.4,
          color: Math.random() < 0.4 ? '#f8ffe8' : '#d7f5b0'
        });
      }
    }

    if (player.classId === 'rogue' && !isVampire && !player.rogueGhostActive && player.rogueZigzagBurstsLeft > 0 && !player.devGodMode) {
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

    let shieldRushActive = isBaseKnightShieldMode(player) && (player.knightRushTime || 0) > 0;
    if (shieldRushActive) {
      const rushSpeed = player.speed * 2.65;
      const rx = player.knightRushDirX || player.facing.x;
      const ry = player.knightRushDirY || player.facing.y;
      player.facing.x = rx;
      player.facing.y = ry;
      player.x += rx * rushSpeed * dt;
      player.y += ry * rushSpeed * dt;
      if ((player.knightRushHitCooldown || 0) <= 0) {
        player.knightRushHitCooldown = 0.07;
        damageTargetsInRange(player.x + rx * 16, player.y + ry * 16, 64, Math.round(player.baseDamage * 0.64), {
          source: 'knight-shield-rush',
          knockback: 86,
          arcFacing: { x: rx, y: ry },
          arcDegrees: 120,
          includeBehindRadius: 18
        });
      }
      if (Math.random() < 0.7) {
        pushParticle({
          x: player.x - rx * 16 + (Math.random() - 0.5) * 10,
          y: player.y - ry * 16 + (Math.random() - 0.5) * 10,
          vx: -rx * (24 + Math.random() * 46),
          vy: -ry * (24 + Math.random() * 46),
          life: 0.14 + Math.random() * 0.08,
          size: 2 + Math.random() * 1.8,
          color: Math.random() < 0.5 ? '#d9f0ff' : '#9fcdf2'
        });
      }
      if ((player.knightRushTime || 0) <= 0) {
        shieldRushActive = false;
      }
    }

    if (player.dashTime > 0) {
      player.dashTime -= dt;
      player.x += player.dashVelX * dt;
      player.y += player.dashVelY * dt;

      const dashPalette = getDashVisualPalette(player);
      if (Math.random() < 0.92) {
        const tailDepth = dragonMounted ? 16 : 10;
        const sideX = -player.facing.y;
        const sideY = player.facing.x;
        const lane = (Math.random() - 0.5) * (dragonMounted ? 18 : 10);
        pushParticle({
          x: player.x - player.facing.x * tailDepth + sideX * lane,
          y: player.y - player.facing.y * tailDepth + sideY * lane,
          vx: -player.facing.x * (32 + Math.random() * 74) + sideX * (Math.random() - 0.5) * (dragonMounted ? 90 : 46),
          vy: -player.facing.y * (32 + Math.random() * 74) + sideY * (Math.random() - 0.5) * (dragonMounted ? 90 : 46),
          life: (dragonMounted ? 0.2 : 0.16) + Math.random() * 0.08,
          size: (dragonMounted ? 2.5 : 2) + Math.random() * (dragonMounted ? 1.8 : 1.3),
          color: Math.random() < 0.35 ? dashPalette.accent : dashPalette.core
        });
      }

      if (dragonMounted && Math.random() < 0.26) {
        const sideX = -player.facing.y;
        const sideY = player.facing.x;
        pushTelegraph({
          kind: 'line',
          x: player.x + sideX * 8,
          y: player.y + sideY * 8,
          x2: player.x - player.facing.x * 42 + sideX * 18,
          y2: player.y - player.facing.y * 42 + sideY * 18,
          life: 0.09,
          color: dashPalette.trail,
          lineWidth: 2.6
        });
      }
    } else if (!shieldRushActive) {
      let classSpecialSpeed = 1;
      if (player.devGodMode) {
        if (player.devAnimalFormActive) {
          classSpecialSpeed = 1.54;
        } else if (player.devBossFormActive) {
          classSpecialSpeed = 1.18;
        } else {
          classSpecialSpeed = 1.32;
        }
      } else if (dragonMounted) {
        classSpecialSpeed = isArcaneDragon ? 1.58 : 1.44;
      } else if (player.classId === 'rogue' && !isVampire && !player.rogueGhostActive && player.specialActiveTime > 0) {
        classSpecialSpeed = 3;
      } else if (player.classId === 'knight' && !isPaladin && isBaseKnightShieldMode(player) && (player.knightFlowActiveTime || 0) > 0) {
        classSpecialSpeed = 0.38;
      } else if (player.classId === 'knight' && !isPaladin && isBaseKnightShieldMode(player)) {
        classSpecialSpeed = 0.95;
      } else if (player.classId === 'archer' && !isSniper && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.1;
      } else if (isSniper && player.specialActiveTime > 0) {
        classSpecialSpeed = 1.14;
      }

      const powerup = getBossPowerupModifiers();
      const debuffSpeed = player.slowTime > 0 ? player.slowFactor : 1;
      const moveSpeed = player.speed
        * classSpecialSpeed
        * powerup.moveSpeedMult
        * pickupEffects.moveSpeedMult
        * debuffSpeed
        * (player.blocking ? 0.74 : 1);
      player.x += move.x * moveSpeed * dt;
      player.y += move.y * moveSpeed * dt;
    }

    if (wasDashing && player.dashTime <= 0) {
      const dashLen = Math.hypot(player.dashVelX || 0, player.dashVelY || 0) || 1;
      const endDirX = dashLen > 0.001 ? (player.dashVelX / dashLen) : player.facing.x;
      const endDirY = dashLen > 0.001 ? (player.dashVelY / dashLen) : player.facing.y;
      spawnDashBurstFx(player, endDirX, endDirY, dragonMounted ? 1.08 : 0.74, {
        dragon: dragonMounted,
        skipTelegraph: !dragonMounted
      });
    }

    if (dragonMounted) {
      const baseColor = player.dragonStreamKind === 'lightning' ? '#d5e0ff' : '#ffb27e';
      if (Math.random() < 0.72) {
        const mouthX = player.x + player.facing.x * (player.radius + 6);
        const mouthY = player.y + player.facing.y * (player.radius + 6);
        pushParticle({
          x: mouthX + (Math.random() - 0.5) * 8,
          y: mouthY + (Math.random() - 0.5) * 8,
          vx: player.facing.x * (70 + Math.random() * 60) + (Math.random() - 0.5) * 40,
          vy: player.facing.y * (70 + Math.random() * 60) + (Math.random() - 0.5) * 40,
          life: 0.16 + Math.random() * 0.1,
          size: 2 + Math.random() * 2,
          color: baseColor
        });
      }
      if (player.dragonStreamVisualTime > 0) {
        const mouthX = player.x + player.facing.x * (player.radius + 6);
        const mouthY = player.y + player.facing.y * (player.radius + 6);
        const lightningMode = player.dragonStreamKind === 'lightning';
        const tipX = mouthX + player.facing.x * (lightningMode ? 102 : 60);
        const tipY = mouthY + player.facing.y * (lightningMode ? 102 : 60);
        if (lightningMode) {
          spawnDragonBreathSpriteStream(
            'lightning',
            mouthX,
            mouthY,
            tipX,
            tipY,
            {
              density: 6,
              spread: 7,
              drift: 7,
              cone: false
            }
          );
        }
      }
    }

    if (player.classId === 'wizard' && !isArcaneMage && !isWizardDragonRide && player.specialActiveTime > 0 && player.specialPulse <= 0) {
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

    if (player.classId === 'rogue' && !isVampire && !player.rogueGhostActive && player.specialActiveTime > 0 && player.specialPulse <= 0 && !player.devGodMode) {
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

    if (player.classId === 'archer' && !isSniper && player.specialActiveTime > 0 && player.specialPulse <= 0 && !player.devGodMode) {
      player.specialPulse = 0.12;
      triggerArcherArrowRainStrike();
    }

    if (player.devGodMode && player.specialActiveTime > 0 && player.specialPulse <= 0) {
      player.specialPulse = 0.22;
      pushRing(player.x, player.y, player.radius + 30, '#ffe59b', 0.18, 140, 4);
      for (let i = 0; i < 4; i += 1) {
        const angle = state.runTime * 2 + i * (Math.PI * 0.5);
        pushParticle({
          x: player.x + Math.cos(angle) * (player.radius + 16),
          y: player.y + Math.sin(angle) * (player.radius + 16),
          vx: Math.cos(angle) * (18 + Math.random() * 24),
          vy: Math.sin(angle) * (18 + Math.random() * 24),
          life: 0.18 + Math.random() * 0.08,
          size: 2 + Math.random() * 1.2,
          color: '#fff3c8'
        });
      }
    }

    if (isPaladin) {
      player.paladinSwordAngle = 0;
      updatePaladinOrbitSwordDamage(dt, pickupEffects);
      if (player.paladinChargeTime > 0) {
        player.paladinChargeTime = Math.max(0, player.paladinChargeTime - dt);
        if (player.paladinChargeTime === 0) {
          launchPaladinSwords();
        }
      }
      if (player.paladinSwordsLaunched) {
        player.paladinSwordReturnTimer = Math.max(0, (player.paladinSwordReturnTimer || 0) - dt);
        if (player.paladinSwordReturnTimer === 0) {
          player.paladinSwordsLaunched = false;
        }
      }
      if (player.specialActiveTime > 0 && player.specialPulse <= 0) {
        player.specialPulse = 0.08;
        const strikes = 3;
        for (let i = 0; i < strikes; i += 1) {
          const strikeX = 26 + Math.random() * (world.width - 52);
          const strikeY = 26 + Math.random() * (world.height - 52);
          pushTelegraph({
            kind: 'line',
            x: strikeX,
            y: Math.max(0, strikeY - 150),
            x2: strikeX,
            y2: strikeY,
            life: 0.12,
            color: '#ffe6bf',
            lineWidth: 3
          });
          spawnProjectile({
            owner: 'player',
            type: 'holy-judgement-sword',
            x: strikeX,
            y: -12 - Math.random() * 40,
            vx: 0,
            vy: 860,
            radius: 7,
            damage: Math.round(player.baseDamage * 0.95),
            life: 0.85,
            color: '#ffe8ba',
            accent: '#fffdf3',
            pierce: 2
          });
        }
        pushRing(player.x, player.y, player.radius + 24, '#ffe6b8', 0.16, 160, 3);
      }
    }

    if (isArcaneMage && !isArcaneDragon && player.specialActiveTime > 0 && player.specialPulse <= 0) {
      player.specialPulse = 0.11;
      const bursts = 4;
      for (let i = 0; i < bursts; i += 1) {
        const fx = 24 + Math.random() * (world.width - 48);
        const fy = 24 + Math.random() * (world.height - 48);
        damageTargetsInRange(fx, fy, 76, 18 + player.baseDamage * 0.68, {
          source: 'special',
          knockback: 36,
          arcFacing: player.facing,
          arcDegrees: 360,
          includeBehindRadius: 96
        });
        pushRing(fx, fy, 26, '#ffb78f', 0.2, 180, 3);
        if (Math.random() < 0.55) {
          pushParticle({
            x: fx + (Math.random() - 0.5) * 10,
            y: fy + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 36,
            vy: -30 - Math.random() * 36,
            life: 0.24,
            size: 3,
            color: '#ffc89a'
          });
        }
      }
    }

    if (isSniper && player.specialActiveTime > 0 && Math.random() < 0.42) {
      const target = findNearestHostileFrom(player.x, player.y);
      if (target) {
        pushTelegraph({
          kind: 'line',
          x: player.x,
          y: player.y,
          x2: target.x,
          y2: target.y,
          life: 0.08,
          color: '#e9ffd0',
          lineWidth: 2
        });
      }
    }

    if (pickupEffects.hasShockField) {
      if (player.rebirthShockPulse <= 0) {
        player.rebirthShockPulse = 1.12;
        triggerChainLightning(player.x, player.y, player.baseDamage * 0.7, 6);
        pushRing(player.x, player.y, player.radius + 20, '#d4deff', 0.18, 110, 3);
      }
    } else {
      player.rebirthShockPulse = 0;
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
    handleRebirthProgression();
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
      rootTime: 0,
      empTime: 0,
      charmTime: 0,
      berserkTime: 0,
      friendly: false,
      spiritSlave: false,
      spiritSlaveLife: 0,
      spiritSlaveExpireNoDrops: false,
      sizeGlitched: false,
      sizeGlitchTime: 0,
      sizeGlitchPrev: null,
      slowTime: 0,
      slowFactor: 1,
      burnTime: 0,
      burnTick: 0,
      burnDamage: 0,
      timeBombTimer: 0,
      timeBombDamage: 0,
      facingX: 1,
      facingY: 0,
      elite: false,
      scaledLevel: 0,
      baseMaxHp: 0,
      baseDamage: 0,
      baseSpeed: 0,
      baseRadius: type.radius,
      animSeed: Math.random() * 100,
      isEnemy: true,
      lastHitSource: ''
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
    enemy.baseRadius = enemy.radius;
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
    const teamHpMultiplier = getTeamBossHpMultiplier();
    const designedHp = (type.baseHp + type.hpPerRound * Math.max(0, round - 1))
      * (1 + Math.min(0.3, round * 0.035))
      * teamHpMultiplier;
    const requiredFloor = getBossRequiredHp(type) * teamHpMultiplier;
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
      empTime: 0,
      burnTime: 0,
      burnTick: 0,
      burnDamage: 0,
      signatureCooldown: 4.8 + Math.random() * 1.8,
      abilityLastCast: -1,
      combatStyle: getBossCombatStyle(typeId),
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
    enemies = enemies.filter((enemy) => enemy && !enemy.dead && enemy.spiritSlave);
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
      stunDuration: options.stunDuration || 0,
      stunBossDuration: options.stunBossDuration || 0,
      returnToPlayer: !!options.returnToPlayer,
      returnDelay: options.returnDelay || 0,
      returnSpeed: options.returnSpeed || 0,
      returning: false,
      boomerangCurve: options.boomerangCurve || 0,
      boomerangCurveDecay: options.boomerangCurveDecay || 0,
      damageSource: options.damageSource || (options.owner === 'player' ? 'projectile' : 'enemy'),
      knockbackScale: options.knockbackScale || 1,
      visualOnly: !!options.visualOnly,
      arcaneElement: options.arcaneElement || '',
      archerBounceRemaining: options.archerBounceRemaining || 0,
      archerBounceRadius: options.archerBounceRadius || 0,
      archerBounceDamageMult: options.archerBounceDamageMult || 0,
      archerVisitedTargets: options.archerVisitedTargets instanceof Set
        ? new Set(options.archerVisitedTargets)
        : new Set(options.archerVisitedTargets || []),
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
      enemy.rootTime = Math.max(0, (enemy.rootTime || 0) - dt);
      enemy.empTime = Math.max(0, (enemy.empTime || 0) - dt);
      enemy.charmTime = Math.max(0, (enemy.charmTime || 0) - dt);
      enemy.berserkTime = Math.max(0, (enemy.berserkTime || 0) - dt);
      if (enemy.spiritSlave && Number.isFinite(enemy.spiritSlaveLife)) {
        enemy.spiritSlaveLife = Math.max(0, (enemy.spiritSlaveLife || 0) - dt);
        if (enemy.spiritSlaveLife <= 0) {
          enemy.dead = true;
          enemy.hp = 0;
          enemy.spiritSlaveExpireNoDrops = true;
          pushRing(enemy.x, enemy.y, enemy.radius + 12, '#ecf7ff', 0.2, 140, 4);
          for (let i = 0; i < 8; i += 1) {
            const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
            const speed = 36 + Math.random() * 44;
            pushParticle({
              x: enemy.x,
              y: enemy.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 0.2 + Math.random() * 0.12,
              size: 2 + Math.random() * 1.6,
              color: i % 2 === 0 ? '#f2fbff' : '#cde6ff'
            });
          }
          return;
        }
      }
      enemy.sizeGlitchTime = Math.max(0, (enemy.sizeGlitchTime || 0) - dt);
      enemy.slowTime = Math.max(0, (enemy.slowTime || 0) - dt);
      if (enemy.slowTime <= 0) {
        enemy.slowFactor = 1;
      }
      if (enemy.burnTime > 0) {
        enemy.burnTime = Math.max(0, enemy.burnTime - dt);
        enemy.burnTick = Math.max(0, (enemy.burnTick || 0) - dt);
        if (enemy.burnTick <= 0) {
          enemy.burnTick = 0.3;
          const burnDamage = Math.max(1, enemy.burnDamage || 1);
          hurtEnemy(enemy, burnDamage, 0, 0, 'arcane-element-fire');
          if (Math.random() < 0.5) {
            pushParticle({
              x: enemy.x + (Math.random() - 0.5) * 8,
              y: enemy.y + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 12,
              vy: -26 - Math.random() * 20,
              life: 0.16 + Math.random() * 0.1,
              size: 2 + Math.random() * 1.2,
              color: '#ffb27f'
            });
          }
        }
      } else {
        enemy.burnTick = 0;
        enemy.burnDamage = 0;
      }
      if (enemy.dead) return;
      if (enemy.sizeGlitched && enemy.sizeGlitchTime <= 0 && enemy.sizeGlitchPrev) {
        const hpRatio = enemy.maxHp > 0 ? enemy.hp / enemy.maxHp : 1;
        enemy.radius = enemy.sizeGlitchPrev.radius;
        enemy.damage = enemy.sizeGlitchPrev.damage;
        enemy.maxHp = enemy.sizeGlitchPrev.maxHp;
        enemy.hp = Math.min(enemy.maxHp, Math.max(1, enemy.maxHp * hpRatio));
        enemy.sizeGlitched = false;
        enemy.sizeGlitchPrev = null;
      }
      enemy.friendly = enemy.spiritSlave || enemy.charmTime > 0;
      if (playerLevel > enemy.scaledLevel) {
        applyEnemyLevelScaling(enemy, playerLevel, 0.24);
      }

      if (enemy.timeBombTimer > 0) {
        enemy.timeBombTimer = Math.max(0, enemy.timeBombTimer - dt);
        enemy.frozenTime = Math.max(enemy.frozenTime, enemy.timeBombTimer);
        if (enemy.timeBombTimer === 0) {
          const bombDamage = enemy.timeBombDamage || (enemy.damage * 2.2);
          damageTargetsInRange(enemy.x, enemy.y, 84, bombDamage, {
            source: 'special',
            knockback: 78,
            arcFacing: player.facing,
            arcDegrees: 360,
            includeBehindRadius: 102
          });
          pushFloatingText('BOOM', enemy.x, enemy.y - enemy.radius - 10, '#ffd89c', 0.36, 14);
          pushRing(enemy.x, enemy.y, 32, '#ffc681', 0.24, 180, 4);
          enemy.dead = true;
          enemy.hp = 0;
        }
      }

      if (enemy.empTime > 0 || enemy.frozenTime > 0 || enemy.timeBombTimer > 0) {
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
        enemy.x = clamp(enemy.x, enemy.radius, world.width - enemy.radius);
        enemy.y = clamp(enemy.y, enemy.radius, world.height - enemy.radius);
        return;
      }

      const hasAltTarget = enemy.berserkTime > 0 || enemy.friendly;
      const altTarget = hasAltTarget
        ? findNearestHostileFrom(enemy.x, enemy.y, (candidate) => {
          if (!candidate) return false;
          if (candidate.isEnemy) {
            if (candidate.id === enemy.id || candidate.dead) return false;
            if (enemy.friendly && candidate.friendly) return false;
            return true;
          }
          return !candidate.dead;
        })
        : null;
      if (hasAltTarget && !altTarget) {
        enemy.x = clamp(enemy.x, enemy.radius, world.width - enemy.radius);
        enemy.y = clamp(enemy.y, enemy.radius, world.height - enemy.radius);
        return;
      }

      const targetX = altTarget ? altTarget.x : player.x;
      const targetY = altTarget ? altTarget.y : player.y;
      const dx = targetX - enemy.x;
      const dy = targetY - enemy.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = dx / dist;
      const ny = dy / dist;
      const rooted = enemy.rootTime > 0;
      const rootX = enemy.x;
      const rootY = enemy.y;

      enemy.facingX = enemy.facingX * 0.78 + nx * 0.22;
      enemy.facingY = enemy.facingY * 0.78 + ny * 0.22;
      const facingLen = Math.hypot(enemy.facingX, enemy.facingY) || 1;
      enemy.facingX /= facingLen;
      enemy.facingY /= facingLen;

      const enemySpeedMult = enemy.slowTime > 0 ? Math.max(0.2, enemy.slowFactor || 1) : 1;

      if (enemy.typeId === 'raider') {
        enemy.x += nx * enemy.speed * enemySpeedMult * dt;
        enemy.y += ny * enemy.speed * enemySpeedMult * dt;
      }

      if (enemy.typeId === 'brute') {
        if (enemy.phaseTimer > 0) {
          enemy.x += nx * enemy.speed * enemySpeedMult * 0.35 * dt;
          enemy.y += ny * enemy.speed * enemySpeedMult * 0.35 * dt;
        } else if (enemy.attackCooldown <= 0 && dist < enemy.radius + player.radius + 72) {
          enemy.phaseTimer = 0.42;
          enemy.phaseImpactDone = false;
          enemy.attackCooldown = 1.35;
          pushRing(enemy.x, enemy.y, enemy.radius + 6, '#ffaf73', 0.2, 120, 3);
        } else {
          enemy.x += nx * enemy.speed * enemySpeedMult * dt;
          enemy.y += ny * enemy.speed * enemySpeedMult * dt;
        }

        if (!enemy.phaseImpactDone && enemy.phaseTimer > 0 && enemy.phaseTimer < 0.05 && dist < enemy.radius + player.radius + 94) {
          enemy.phaseImpactDone = true;
          applyDamageToPlayer(enemy.damage * 1.22, enemy.x, enemy.y, true, 'melee');
        }
      }

      if (enemy.typeId === 'stalker') {
        if (enemy.dashTime > 0) {
          enemy.dashTime = Math.max(0, enemy.dashTime - dt);
          enemy.x += enemy.dashVx * enemySpeedMult * dt;
          enemy.y += enemy.dashVy * enemySpeedMult * dt;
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
          enemy.x += nx * enemy.speed * enemySpeedMult * dt;
          enemy.y += ny * enemy.speed * enemySpeedMult * dt;
        }
      }

      if (enemy.typeId === 'arcanist') {
        const desired = ENEMY_TYPES.arcanist.keepDistance;
        const orbit = Math.sin(state.runTime * 1.7 + enemy.animSeed);
        const tangentX = -ny;
        const tangentY = nx;

        if (dist < desired - 20) {
          enemy.x -= nx * enemy.speed * enemySpeedMult * 0.9 * dt;
          enemy.y -= ny * enemy.speed * enemySpeedMult * 0.9 * dt;
        } else if (dist > desired + 20) {
          enemy.x += nx * enemy.speed * enemySpeedMult * 0.8 * dt;
          enemy.y += ny * enemy.speed * enemySpeedMult * 0.8 * dt;
        }

        enemy.x += tangentX * orbit * 52 * enemySpeedMult * dt;
        enemy.y += tangentY * orbit * 52 * enemySpeedMult * dt;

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
        enemy.x += (nx + wobble * -ny) * enemy.speed * enemySpeedMult * dt;
        enemy.y += (ny + wobble * nx) * enemy.speed * enemySpeedMult * dt;
      }

      if (enemy.typeId === 'splitter') {
        const wobble = Math.sin(state.runTime * 5 + enemy.animSeed) * 0.55;
        const tangentX = -ny;
        const tangentY = nx;
        enemy.x += (nx + tangentX * wobble) * enemy.speed * enemySpeedMult * dt;
        enemy.y += (ny + tangentY * wobble) * enemy.speed * enemySpeedMult * dt;
      }

      if (enemy.typeId === 'sentinel') {
        const desired = 170;
        if (dist > desired + 28) {
          enemy.x += nx * enemy.speed * enemySpeedMult * 0.9 * dt;
          enemy.y += ny * enemy.speed * enemySpeedMult * 0.9 * dt;
        } else if (dist < desired - 24) {
          enemy.x -= nx * enemy.speed * enemySpeedMult * 0.75 * dt;
          enemy.y -= ny * enemy.speed * enemySpeedMult * 0.75 * dt;
        }

        const strafe = Math.sin(state.runTime * 1.8 + enemy.animSeed) * 44;
        enemy.x += (-ny) * strafe * enemySpeedMult * dt;
        enemy.y += nx * strafe * enemySpeedMult * dt;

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

      if (rooted) {
        enemy.x = rootX;
        enemy.y = rootY;
        enemy.dashTime = 0;
        enemy.dashVx = 0;
        enemy.dashVy = 0;
        if (Math.random() < 0.14) {
          pushParticle({
            x: enemy.x + (Math.random() - 0.5) * 10,
            y: enemy.y + enemy.radius * 0.3,
            vx: (Math.random() - 0.5) * 14,
            vy: -20 - Math.random() * 10,
            life: 0.16,
            size: 2.2,
            color: '#d9f7bf'
          });
        }
      }

      enemy.x = clamp(enemy.x, enemy.radius, world.width - enemy.radius);
      enemy.y = clamp(enemy.y, enemy.radius, world.height - enemy.radius);

      const currentDist = distance(enemy.x, enemy.y, player.x, player.y);
      const touchDistance = enemy.radius + player.radius + enemy.touchRange;
      if (!hasAltTarget) {
        if (currentDist <= touchDistance && enemy.attackCooldown <= 0 && enemy.phaseTimer <= 0.06) {
          enemy.attackCooldown = ENEMY_TYPES[enemy.typeId].attackCooldown;
          const hitResult = applyDamageToPlayer(enemy.damage, enemy.x, enemy.y, true, 'melee');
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
      } else if (altTarget && enemy.attackCooldown <= 0 && enemy.phaseTimer <= 0.06) {
        const allyTouch = enemy.radius + altTarget.radius + enemy.touchRange;
        if (distance(enemy.x, enemy.y, altTarget.x, altTarget.y) <= allyTouch) {
          enemy.attackCooldown = ENEMY_TYPES[enemy.typeId].attackCooldown;
          if (altTarget.isBoss) {
            hurtBoss(altTarget, enemy.damage * 0.8, nx * 28, ny * 28, 'enemy');
          } else {
            hurtEnemy(altTarget, enemy.damage * 0.95, nx * 30, ny * 30, 'enemy');
          }
          if (enemy.lifeSteal > 0) {
            enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.damage * enemy.lifeSteal * 0.6);
          }
        }
      }
    });

    const alive = [];
    enemies.forEach((enemy) => {
      if (enemy.dead || enemy.hp <= 0) {
        if (enemy.spiritSlave && enemy.spiritSlaveExpireNoDrops) {
          pushFloatingText('Faded', enemy.x, enemy.y - enemy.radius - 10, '#deefff', 0.34, 13);
        } else {
          killEnemy(enemy);
        }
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
    const abilityRecovery = BOSS_ABILITY_RECOVERY_MULT + (boss.enraged ? 0.08 : 0);
    boss.hitFlash = Math.max(0, boss.hitFlash - dt);
    boss.contactCooldown = Math.max(0, boss.contactCooldown - dt);
    boss.abilityA = Math.max(0, boss.abilityA - dt * abilityRecovery);
    boss.abilityB = Math.max(0, boss.abilityB - dt * abilityRecovery);
    boss.abilityC = Math.max(0, boss.abilityC - dt * abilityRecovery);
    boss.dashHitCooldown = Math.max(0, (boss.dashHitCooldown || 0) - dt);
    boss.signatureCooldown = Math.max(0, (boss.signatureCooldown || 0) - dt);
    boss.stunTime = Math.max(0, (boss.stunTime || 0) - dt);
    boss.empTime = Math.max(0, (boss.empTime || 0) - dt);
    if (boss.burnTime > 0) {
      boss.burnTime = Math.max(0, boss.burnTime - dt);
      boss.burnTick = Math.max(0, (boss.burnTick || 0) - dt);
      if (boss.burnTick <= 0) {
        boss.burnTick = 0.3;
        const burnDamage = Math.max(1, boss.burnDamage || 1);
        hurtBoss(boss, burnDamage, 0, 0, 'arcane-element-fire');
      }
      if (Math.random() < 0.36) {
        pushParticle({
          x: boss.x + (Math.random() - 0.5) * boss.radius * 0.7,
          y: boss.y + (Math.random() - 0.5) * boss.radius * 0.7,
          vx: (Math.random() - 0.5) * 18,
          vy: -24 - Math.random() * 26,
          life: 0.16 + Math.random() * 0.1,
          size: 2 + Math.random() * 1.8,
          color: '#ffb484'
        });
      }
    } else {
      boss.burnTick = 0;
      boss.burnDamage = 0;
    }
    if (boss.pendingAttack) {
      if (Math.random() < 0.52) {
        const angle = Math.random() * Math.PI * 2;
        const radius = boss.radius * (0.45 + Math.random() * 0.5);
        pushParticle({
          x: boss.x + Math.cos(angle) * radius,
          y: boss.y + Math.sin(angle) * radius,
          vx: Math.cos(angle) * (26 + Math.random() * 38),
          vy: Math.sin(angle) * (26 + Math.random() * 38),
          life: 0.2 + Math.random() * 0.08,
          size: 2 + Math.random() * 1.6,
          color: boss.pendingAttack.color || boss.accent
        });
      }
      boss.pendingAttack.timer = Math.max(0, boss.pendingAttack.timer - dt);
      if (boss.pendingAttack.timer === 0) {
        const queuedAttack = boss.pendingAttack;
        boss.pendingAttack = null;
        triggerBossCastBurst(boss, queuedAttack.color || boss.accent);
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

    if (boss.empTime > 0) {
      pushRing(boss.x, boss.y, boss.radius + 8, '#b8d0ff', 0.12, 80, 2);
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
    const sigDx = player.x - boss.x;
    const sigDy = player.y - boss.y;
    const sigDist = Math.hypot(sigDx, sigDy) || 1;
    tryQueueBossSignatureAbility(boss, sigDx / sigDist, sigDy / sigDist, sigDist);

    boss.x = clamp(boss.x, boss.radius, world.width - boss.radius);
    boss.y = clamp(boss.y, boss.radius, world.height - boss.radius);

    const touchDx = player.x - boss.x;
    const touchDy = player.y - boss.y;
    const touchDist = Math.hypot(touchDx, touchDy) || 1;
    const touchNx = touchDx / touchDist;
    const touchNy = touchDy / touchDist;
    const touch = boss.radius + player.radius + 10;
    if (touchDist <= touch && boss.contactCooldown <= 0 && boss.stunTime <= 0 && !boss.pendingAttack) {
      boss.contactCooldown = 0.85;
      const hitResult = applyDamageToPlayer(boss.contactDamage, boss.x, boss.y, true, 'melee', 'boss');
      if (hitResult === 'blocked' && player.classId === 'knight') {
        const shieldPush = 15 + Math.min(13, player.energy * 0.09);
        boss.x -= touchNx * shieldPush;
        boss.y -= touchNy * shieldPush;
        boss.contactCooldown = Math.max(boss.contactCooldown, 1.05);
        pushRing(player.x + touchNx * (player.radius + 6), player.y + touchNy * (player.radius + 6), 18, '#a4dcff', 0.12, 130, 2);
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

  function triggerBossWindupBurst(boss, color, delay) {
    if (!boss) return;
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId] || { spikes: 8, orbit: 4 };
    const sparks = 10 + Math.min(12, Math.floor(sig.spikes * 0.75));
    for (let i = 0; i < sparks; i += 1) {
      const angle = (Math.PI * 2 * i) / sparks + state.runTime * 0.9;
      const speed = 52 + Math.random() * 85;
      pushParticle({
        x: boss.x + Math.cos(angle) * (boss.radius * 0.35),
        y: boss.y + Math.sin(angle) * (boss.radius * 0.35),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: Math.min(0.8, 0.18 + delay * 0.32),
        size: 2 + (i % 3),
        color: withAlpha(color || boss.accent, 0.9)
      });
    }
    const tone = color || boss.accent;
    pushRing(boss.x, boss.y, boss.radius + 8, tone, Math.min(0.5, 0.14 + delay * 0.08), 180, 3);
    pushRing(boss.x, boss.y, boss.radius + 18, withAlpha(tone, 0.84), Math.min(0.64, 0.22 + delay * 0.1), 210, 2.5);
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI * 2 * i) / 6 + boss.animSeed * 0.04;
      const x2 = boss.x + Math.cos(angle) * (boss.radius + 96);
      const y2 = boss.y + Math.sin(angle) * (boss.radius + 96);
      pushTelegraph({
        kind: 'line',
        x: boss.x,
        y: boss.y,
        x2,
        y2,
        life: Math.min(0.42, 0.2 + delay * 0.12),
        color: withAlpha(tone, 0.8),
        lineWidth: 2
      });
    }
  }

  function triggerBossCastBurst(boss, color) {
    if (!boss) return;
    const sig = BOSS_MODEL_SIGNATURES[boss.typeId] || { orbit: 4 };
    const spokes = 6 + Math.min(8, sig.orbit + 2);
    for (let i = 0; i < spokes; i += 1) {
      const angle = (Math.PI * 2 * i) / spokes + boss.animSeed * 0.4;
      const speed = 60 + Math.random() * 76;
      pushParticle({
        x: boss.x + Math.cos(angle) * 10,
        y: boss.y + Math.sin(angle) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.28 + Math.random() * 0.18,
        size: 2.2 + (i % 2),
        color: withAlpha(color || boss.accent, 0.95)
      });
    }
    const tone = color || boss.accent;
    pushRing(boss.x, boss.y, boss.radius + 12, tone, 0.24, 210, 4);
    pushRing(boss.x, boss.y, boss.radius + 30, withAlpha(tone, 0.8), 0.3, 280, 3);
    const rays = 8 + Math.min(6, sig.orbit);
    for (let i = 0; i < rays; i += 1) {
      const angle = (Math.PI * 2 * i) / rays + state.runTime * 0.35;
      const x2 = boss.x + Math.cos(angle) * (boss.radius + 130);
      const y2 = boss.y + Math.sin(angle) * (boss.radius + 130);
      pushTelegraph({
        kind: 'line',
        x: boss.x,
        y: boss.y,
        x2,
        y2,
        life: 0.14,
        color: withAlpha(tone, 0.78),
        lineWidth: 2
      });
    }
  }

  function queueBossAttack(boss, config) {
    if (!boss || boss.dead) return false;
    if (boss.pendingAttack || (boss.stunTime || 0) > 0) return false;
    const delay = Math.max(0.1, typeof config.delay === 'number' ? config.delay : BOSS_ATTACK_DELAY);
    const label = String(config.label || 'Attack');
    const color = config.color || boss.accent || '#ffd6bf';
    pushFloatingText(label, boss.x, boss.y - boss.radius - 14, color, Math.min(0.95, delay), config.fontSize || 15);
    triggerBossWindupBurst(boss, color, delay);
    if (typeof config.indicator === 'function') {
      config.indicator(delay);
    }
    boss.pendingAttack = {
      timer: delay,
      execute: config.execute,
      applyStun: config.applyStun !== false,
      color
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

  function getBossPreferredSpacing(boss) {
    if (!boss || !Array.isArray(boss.abilities)) return 130;
    let score = 0;
    boss.abilities.forEach((ability) => {
      if (!ability) return;
      if (ability.kind === 'coneVolley' || ability.kind === 'beamSweep' || ability.kind === 'crossShot' || ability.kind === 'radialBurst') {
        score += 1;
      } else if (ability.kind === 'targetSlam' || ability.kind === 'meteorRain' || ability.kind === 'minefield' || ability.kind === 'blinkNova') {
        score += 0.5;
      } else if (ability.kind === 'dashStrike') {
        score -= 1.2;
      }
    });
    if (score >= 2) return 220;
    if (score <= -1) return 105;
    return 150;
  }

  function updateBossPursuitMotion(boss, nx, ny, dist, dt, options = {}) {
    if (!boss || dt <= 0) return;
    const desiredDistance = typeof options.desiredDistance === 'number' ? options.desiredDistance : 0;
    const tolerance = typeof options.tolerance === 'number' ? options.tolerance : 30;
    const speedScale = typeof options.speedScale === 'number' ? options.speedScale : 1;
    const strafeScale = typeof options.strafeScale === 'number' ? options.strafeScale : 0.24;
    const strafeFreq = typeof options.strafeFreq === 'number' ? options.strafeFreq : 1.8;
    const allowRetreat = options.allowRetreat === true;
    const holdPressure = typeof options.holdPressure === 'number' ? options.holdPressure : 0.52;

    const sideX = -ny;
    const sideY = nx;
    let follow = 1;
    if (desiredDistance > 0) {
      if (dist < Math.max(0, desiredDistance - tolerance)) {
        follow = allowRetreat ? -0.7 : holdPressure;
      } else if (dist <= desiredDistance + tolerance) {
        follow = allowRetreat ? 0.14 : Math.max(holdPressure, 0.66);
      }
    }

    const strafe = Math.sin(state.runTime * strafeFreq + boss.animSeed * 0.73) * strafeScale;
    const moveX = nx * follow + sideX * strafe;
    const moveY = ny * follow + sideY * strafe;
    const moveLen = Math.hypot(moveX, moveY) || 1;
    boss.x += (moveX / moveLen) * boss.speed * speedScale * dt;
    boss.y += (moveY / moveLen) * boss.speed * speedScale * dt;
  }

  function setBossAbilityCooldownSlot(boss, slot, value) {
    if (slot === 0) boss.abilityA = value;
    if (slot === 1) boss.abilityB = value;
    if (slot === 2) boss.abilityC = value;
  }

  function getBossAbilityDamage(boss, ability) {
    if (typeof ability.damage === 'number') return ability.damage * BOSS_ABILITY_DAMAGE_MULT;
    return boss.contactDamage * (ability.damageMult || 1) * BOSS_ABILITY_DAMAGE_MULT;
  }

  function queueBossStrike(boss, x, y, radius, windup, damage, color, options = {}) {
    if (!boss.pendingStrikes) {
      boss.pendingStrikes = [];
    }
    boss.pendingStrikes.push({
      x,
      y,
      radius,
      timer: windup,
      damage,
      color,
      hitType: options.hitType || 'ability',
      onHit: typeof options.onHit === 'function' ? options.onHit : null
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
      const tunedSpeed = speed * BOSS_ABILITY_PROJECTILE_SPEED_MULT;
      spawnProjectile({
        owner: 'enemy',
        type,
        x: boss.x + dirX * (boss.radius * 0.42),
        y: boss.y + dirY * (boss.radius * 0.42),
        vx: dirX * tunedSpeed,
        vy: dirY * tunedSpeed,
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
      const tunedSpeed = speed * BOSS_ABILITY_PROJECTILE_SPEED_MULT;
      spawnProjectile({
        owner: 'enemy',
        type,
        x: boss.x + Math.cos(angle) * 14,
        y: boss.y + Math.sin(angle) * 14,
        vx: Math.cos(angle) * tunedSpeed,
        vy: Math.sin(angle) * tunedSpeed,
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
    const damage = boss.contactDamage * 1.35 * BOSS_ABILITY_DAMAGE_MULT;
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
            queueBossStrike(boss, player.x, player.y, 66, 0.34, damage * 0.62, color);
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
            queueBossStrike(boss, player.x, player.y, 72, 0.32, damage * 0.65, color);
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
            queueBossStrike(boss, boss.x, boss.y, 132, 0.38, damage * 1.05, color, {
              onHit: () => {
                const heal = damage * 0.9;
                boss.hp = Math.min(boss.maxHp, boss.hp + heal);
                pushFloatingText('+Leech', boss.x, boss.y - boss.radius - 12, '#ffd2dc', 0.44, 13);
              }
            });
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

  function getBossAbilitySlotIndex(boss, ability) {
    if (!boss || !ability || !Array.isArray(boss.abilities)) return -1;
    const idx = boss.abilities.indexOf(ability);
    if (idx >= 0) return idx;
    for (let i = 0; i < boss.abilities.length; i += 1) {
      const entry = boss.abilities[i];
      if (!entry) continue;
      if (entry === ability) return i;
      if (entry.name && ability.name && entry.name === ability.name) return i;
    }
    return -1;
  }

  function showUniqueCustomBossIndicator(boss, ability, slot, nx, ny, life) {
    if (!boss || !ability || slot < 0) return false;
    const color = ability.color || boss.accent;
    const sideX = -ny;
    const sideY = nx;
    const key = `${boss.typeId}:${slot}`;

    if (key === 'ember_colossus:0') {
      for (let lane = -2; lane <= 2; lane += 1) {
        const angle = Math.atan2(ny, nx) + lane * 0.12;
        pushTelegraph({
          kind: 'line',
          x: boss.x,
          y: boss.y,
          x2: boss.x + Math.cos(angle) * 300,
          y2: boss.y + Math.sin(angle) * 300,
          life,
          color,
          lineWidth: 3
        });
      }
      return true;
    }
    if (key === 'ember_colossus:1') {
      pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: player.x, y2: player.y, life, color, lineWidth: 5 });
      pushTelegraph({ x: player.x, y: player.y, radius: 82, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'ember_colossus:2') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 84, life, color, lineWidth: 3 });
      pushTelegraph({ x: boss.x, y: boss.y, radius: 148, life, color, lineWidth: 2 });
      return true;
    }

    if (key === 'frost_revenant:0') {
      pushTelegraph({ kind: 'line', x: boss.x - sideX * 46, y: boss.y - sideY * 46, x2: player.x - sideX * 46, y2: player.y - sideY * 46, life, color, lineWidth: 3 });
      pushTelegraph({ kind: 'line', x: boss.x + sideX * 46, y: boss.y + sideY * 46, x2: player.x + sideX * 46, y2: player.y + sideY * 46, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'frost_revenant:1') {
      const r = 108;
      const points = [
        { x: player.x - r, y: player.y - r },
        { x: player.x + r, y: player.y - r },
        { x: player.x + r, y: player.y + r },
        { x: player.x - r, y: player.y + r }
      ];
      points.forEach((p) => pushTelegraph({ x: clamp(p.x, 24, world.width - 24), y: clamp(p.y, 24, world.height - 24), radius: 50, life, color, lineWidth: 3 }));
      return true;
    }
    if (key === 'frost_revenant:2') {
      pushTelegraph({ kind: 'line', x: player.x - sideX * 120, y: player.y - sideY * 120, x2: player.x + sideX * 120, y2: player.y + sideY * 120, life, color, lineWidth: 4 });
      return true;
    }

    if (key === 'storm_juggernaut:0') {
      pushTelegraph({ kind: 'line', x: player.x - 180, y: player.y, x2: player.x + 180, y2: player.y, life, color, lineWidth: 4 });
      pushTelegraph({ kind: 'line', x: player.x, y: player.y - 180, x2: player.x, y2: player.y + 180, life, color, lineWidth: 4 });
      return true;
    }
    if (key === 'storm_juggernaut:1') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 320);
      pushTelegraph({ x: player.x, y: player.y, radius: 92, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'storm_juggernaut:2') {
      pushTelegraph({ x: player.x, y: player.y, radius: 166, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'sand_wyrm:0') {
      for (let i = 0; i < 3; i += 1) {
        const offset = (i - 1) * 0.3;
        const angle = Math.atan2(ny, nx) + offset;
        pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: boss.x + Math.cos(angle) * 260, y2: boss.y + Math.sin(angle) * 260, life, color, lineWidth: 3 });
      }
      return true;
    }
    if (key === 'sand_wyrm:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 122, life, color, lineWidth: 3 });
      pushTelegraph({ x: player.x, y: player.y, radius: 66, life, color, lineWidth: 2 });
      return true;
    }
    if (key === 'sand_wyrm:2') {
      pushTelegraph({ kind: 'line', x: player.x - nx * 130 - sideX * 120, y: player.y - ny * 130 - sideY * 120, x2: player.x + nx * 130 + sideX * 120, y2: player.y + ny * 130 + sideY * 120, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'plague_matriarch:0') {
      pushTelegraph({ x: player.x, y: player.y, radius: 148, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'plague_matriarch:1') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 250);
      pushTelegraph({ x: boss.x, y: boss.y, radius: boss.radius + 28, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'plague_matriarch:2') {
      const r = 86;
      [0, Math.PI * 0.66, Math.PI * 1.33].forEach((a) => {
        pushTelegraph({
          x: clamp(player.x + Math.cos(a) * r, 24, world.width - 24),
          y: clamp(player.y + Math.sin(a) * r, 24, world.height - 24),
          radius: 46,
          life,
          color,
          lineWidth: 3
        });
      });
      return true;
    }

    if (key === 'abyssal_knight:0') {
      pushTelegraph({ x: player.x + sideX * 80, y: player.y + sideY * 80, radius: 74, life, color, lineWidth: 3 });
      pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: player.x, y2: player.y, life, color, lineWidth: 4 });
      return true;
    }
    if (key === 'abyssal_knight:1') {
      for (let i = 0; i < 3; i += 1) {
        const a = Math.atan2(ny, nx) + (i - 1) * 0.26;
        pushTelegraph({ kind: 'line', x: player.x, y: player.y, x2: player.x + Math.cos(a) * 220, y2: player.y + Math.sin(a) * 220, life, color, lineWidth: 3 });
      }
      return true;
    }
    if (key === 'abyssal_knight:2') {
      pushTelegraph({ x: player.x, y: player.y, radius: 110, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'sun_titan:0') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 340);
      return true;
    }
    if (key === 'sun_titan:1') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 150, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'sun_titan:2') {
      pushTelegraph({ x: player.x, y: player.y, radius: 136, life, color, lineWidth: 4 });
      return true;
    }

    if (key === 'moon_oracle:0') {
      pushTelegraph({ kind: 'line', x: boss.x - sideX * 40, y: boss.y - sideY * 40, x2: player.x - sideX * 40, y2: player.y - sideY * 40, life, color, lineWidth: 3 });
      pushTelegraph({ kind: 'line', x: boss.x + sideX * 40, y: boss.y + sideY * 40, x2: player.x + sideX * 40, y2: player.y + sideY * 40, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'moon_oracle:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 118, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'moon_oracle:2') {
      pushTelegraph({ kind: 'line', x: player.x - sideX * 190, y: player.y - sideY * 190, x2: player.x + sideX * 190, y2: player.y + sideY * 190, life, color, lineWidth: 4 });
      pushTelegraph({ kind: 'line', x: player.x - nx * 190, y: player.y - ny * 190, x2: player.x + nx * 190, y2: player.y + ny * 190, life, color, lineWidth: 2 });
      return true;
    }

    if (key === 'blood_harbinger:0') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 300);
      return true;
    }
    if (key === 'blood_harbinger:1') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 138, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'blood_harbinger:2') {
      pushTelegraph({ x: player.x, y: player.y, radius: 162, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'rune_guardian:0') {
      for (let lane = -1; lane <= 1; lane += 1) {
        pushTelegraph({ kind: 'line', x: player.x - 180, y: player.y + lane * 54, x2: player.x + 180, y2: player.y + lane * 54, life, color, lineWidth: 3 });
      }
      return true;
    }
    if (key === 'rune_guardian:1') {
      for (let lane = -1; lane <= 1; lane += 1) {
        const a = Math.atan2(ny, nx) + lane * 0.34;
        pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: boss.x + Math.cos(a) * 280, y2: boss.y + Math.sin(a) * 280, life, color, lineWidth: 3 });
      }
      return true;
    }
    if (key === 'rune_guardian:2') {
      pushTelegraph({ x: player.x, y: player.y, radius: 96, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'thunder_seraph:0') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 290);
      pushTelegraph({ kind: 'line', x: boss.x - sideX * 80, y: boss.y - sideY * 80, x2: boss.x + sideX * 80, y2: boss.y + sideY * 80, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'thunder_seraph:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 170, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'thunder_seraph:2') {
      pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: player.x, y2: player.y, life, color, lineWidth: 5 });
      return true;
    }

    if (key === 'bone_leviathan:0') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 138, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'bone_leviathan:1') {
      pushTelegraph({ kind: 'line', x: player.x - sideX * 180, y: player.y - sideY * 180, x2: player.x + sideX * 180, y2: player.y + sideY * 180, life, color, lineWidth: 4 });
      return true;
    }
    if (key === 'bone_leviathan:2') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 176, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'magma_behemoth:0') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 300);
      return true;
    }
    if (key === 'magma_behemoth:1') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 128, life, color, lineWidth: 3 });
      pushTelegraph({ x: boss.x, y: boss.y, radius: 188, life, color, lineWidth: 2 });
      return true;
    }
    if (key === 'magma_behemoth:2') {
      for (let lane = -2; lane <= 2; lane += 1) {
        const a = Math.atan2(ny, nx) + lane * 0.18;
        pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: boss.x + Math.cos(a) * 290, y2: boss.y + Math.sin(a) * 290, life, color, lineWidth: 3 });
      }
      return true;
    }

    if (key === 'chrono_reaper:0') {
      pushTelegraph({ x: player.x, y: player.y, radius: 68, life, color, lineWidth: 3 });
      pushTelegraph({ x: player.x + nx * 90, y: player.y + ny * 90, radius: 88, life, color, lineWidth: 2 });
      return true;
    }
    if (key === 'chrono_reaper:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 128, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'chrono_reaper:2') {
      pushTelegraph({ x: boss.x, y: boss.y, radius: 172, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'crystal_overlord:0') {
      for (let lane = -1; lane <= 1; lane += 1) {
        const a = Math.atan2(ny, nx) + lane * 0.16;
        pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: boss.x + Math.cos(a) * 310, y2: boss.y + Math.sin(a) * 310, life, color, lineWidth: 3 });
      }
      return true;
    }
    if (key === 'crystal_overlord:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 132, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'crystal_overlord:2') {
      pushTelegraph({ kind: 'line', x: player.x - sideX * 180, y: player.y - sideY * 180, x2: player.x + sideX * 180, y2: player.y + sideY * 180, life, color, lineWidth: 3 });
      pushTelegraph({ kind: 'line', x: player.x - nx * 180, y: player.y - ny * 180, x2: player.x + nx * 180, y2: player.y + ny * 180, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'venom_archon:0') {
      showBossDirectionIndicator(boss, nx, ny, life, color, 280);
      return true;
    }
    if (key === 'venom_archon:1') {
      pushTelegraph({ x: player.x, y: player.y, radius: 114, life, color, lineWidth: 3 });
      return true;
    }
    if (key === 'venom_archon:2') {
      pushTelegraph({ kind: 'line', x: player.x - sideX * 150, y: player.y - sideY * 150, x2: player.x + sideX * 150, y2: player.y + sideY * 150, life, color, lineWidth: 3 });
      return true;
    }

    if (key === 'iron_warden:0') {
      for (let lane = -1; lane <= 1; lane += 1) {
        pushTelegraph({ kind: 'line', x: boss.x - sideX * lane * 24, y: boss.y - sideY * lane * 24, x2: player.x - sideX * lane * 24, y2: player.y - sideY * lane * 24, life, color, lineWidth: 4 });
      }
      return true;
    }
    if (key === 'iron_warden:1') {
      const s = 96;
      const points = [
        { x: player.x - s, y: player.y - s },
        { x: player.x + s, y: player.y - s },
        { x: player.x + s, y: player.y + s },
        { x: player.x - s, y: player.y + s }
      ];
      points.forEach((p) => pushTelegraph({ x: clamp(p.x, 24, world.width - 24), y: clamp(p.y, 24, world.height - 24), radius: 42, life, color, lineWidth: 3 }));
      return true;
    }
    if (key === 'iron_warden:2') {
      pushTelegraph({ kind: 'line', x: boss.x, y: boss.y, x2: player.x, y2: player.y, life, color, lineWidth: 5 });
      pushTelegraph({ x: boss.x, y: boss.y, radius: 122, life, color, lineWidth: 3 });
      return true;
    }

    return false;
  }

  function castFullyUniqueCustomBossAbility(boss, ability, slot, nx, ny, damage, color, tuneSpeed) {
    if (!boss || !ability || slot < 0) return false;
    const sideX = -ny;
    const sideY = nx;
    const key = `${boss.typeId}:${slot}`;

    if (key === 'ember_colossus:0') {
      for (let lane = -2; lane <= 2; lane += 1) {
        const angle = Math.atan2(ny, nx) + lane * 0.12;
        const x2 = clamp(boss.x + Math.cos(angle) * 290, boss.radius, world.width - boss.radius);
        const y2 = clamp(boss.y + Math.sin(angle) * 290, boss.radius, world.height - boss.radius);
        queueBossLineStrikes(boss, boss.x, boss.y, x2, y2, 4, 34, 0.36, damage * (0.8 + Math.abs(lane) * 0.06), color);
      }
      applyHealBlockDebuff(2.2, 'BURN');
      pushFloatingText('Lava Fissures', boss.x, boss.y - boss.radius - 10, color, 0.4, 13);
      return true;
    }
    if (key === 'ember_colossus:1') {
      boss.customDashTime = 0.84;
      boss.customDashDirX = nx;
      boss.customDashDirY = ny;
      boss.customDashSpeed = tuneSpeed(430);
      boss.customDashDamage = damage * 1.45;
      boss.customDashNeedsStun = true;
      queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 5, 36, 0.42, damage * 0.8, color);
      pushFloatingText('Molten Stampede', boss.x, boss.y - boss.radius - 10, color, 0.4, 13);
      return true;
    }
    if (key === 'ember_colossus:2') {
      queueBossRingStrikes(boss, boss.x, boss.y, 8, 88, 38, 0.42, damage * 0.9, color);
      queueBossRingStrikes(boss, boss.x, boss.y, 12, 156, 42, 0.56, damage * 1.02, color);
      spawnBossRadialProjectiles(boss, 10, tuneSpeed(250), damage * 0.7, color, 'ember-crown', 6, 1.95, state.runTime * 0.2);
      return true;
    }

    if (key === 'frost_revenant:0') {
      spawnBossFanProjectiles(boss, nx, ny, 5, 0.08, tuneSpeed(338), damage * 0.82, color, 'frost-mirror-a', 6, 2.1);
      spawnBossFanProjectiles(boss, nx, ny, 5, -0.08, tuneSpeed(338), damage * 0.82, color, 'frost-mirror-b', 6, 2.1);
      applySlowDebuff(2.4, 0.62, 'ICEBIND');
      return true;
    }
    if (key === 'frost_revenant:1') {
      const r = 108;
      const points = [
        { x: player.x - r, y: player.y - r },
        { x: player.x + r, y: player.y - r },
        { x: player.x + r, y: player.y + r },
        { x: player.x - r, y: player.y + r }
      ];
      points.forEach((p, idx) => {
        const x = clamp(p.x, boss.radius, world.width - boss.radius);
        const y = clamp(p.y, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 52, 0.44 + idx * 0.05, damage * (0.84 + idx * 0.06), color);
      });
      applySlowDebuff(2.6, 0.56, 'FROST PRISON');
      return true;
    }
    if (key === 'frost_revenant:2') {
      const x1 = clamp(player.x - sideX * 170, boss.radius, world.width - boss.radius);
      const y1 = clamp(player.y - sideY * 170, boss.radius, world.height - boss.radius);
      const x2 = clamp(player.x + sideX * 170, boss.radius, world.width - boss.radius);
      const y2 = clamp(player.y + sideY * 170, boss.radius, world.height - boss.radius);
      queueBossLineStrikes(boss, x1, y1, x2, y2, 6, 34, 0.42, damage * 0.86, color);
      spawnBossRadialProjectiles(boss, 8, tuneSpeed(220), damage * 0.7, color, 'frost-shard', 6, 2.1, 0.15);
      return true;
    }

    if (key === 'storm_juggernaut:0') {
      queueBossLineStrikes(boss, player.x - 180, player.y, player.x + 180, player.y, 5, 34, 0.4, damage * 0.9, color);
      queueBossLineStrikes(boss, player.x, player.y - 180, player.x, player.y + 180, 5, 34, 0.4, damage * 0.9, color);
      applyInvertControlsDebuff(1.4, 'STATIC JAM');
      return true;
    }
    if (key === 'storm_juggernaut:1') {
      boss.customDashTime = 0.76;
      boss.customDashDirX = nx;
      boss.customDashDirY = ny;
      boss.customDashSpeed = tuneSpeed(462);
      boss.customDashDamage = damage * 1.38;
      boss.customDashNeedsStun = true;
      spawnBossRadialProjectiles(boss, 6, tuneSpeed(280), damage * 0.62, color, 'storm-skid', 6, 1.7, Math.PI * 0.16);
      return true;
    }
    if (key === 'storm_juggernaut:2') {
      for (let i = 0; i < 8; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.random() * 150;
        const x = clamp(player.x + Math.cos(a) * rad, boss.radius, world.width - boss.radius);
        const y = clamp(player.y + Math.sin(a) * rad, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 44, 0.34 + Math.random() * 0.2, damage * 0.92, color);
      }
      spawnBossRadialProjectiles(boss, 10, tuneSpeed(258), damage * 0.68, color, 'storm-anchor', 6, 2.0, state.runTime * 0.2);
      return true;
    }

    if (key === 'sand_wyrm:0') {
      for (let i = 0; i < 6; i += 1) {
        const p = i / 5;
        const curve = Math.sin(p * Math.PI) * 80;
        const x = clamp(boss.x + nx * (70 + p * 210) + sideX * curve, boss.radius, world.width - boss.radius);
        const y = clamp(boss.y + ny * (70 + p * 210) + sideY * curve, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 36, 0.34 + p * 0.22, damage * (0.74 + p * 0.2), color);
      }
      applyBleedDebuff(2.1, 'SERRATION');
      return true;
    }
    if (key === 'sand_wyrm:1') {
      queueBossRingStrikes(boss, player.x, player.y, 7, 112, 42, 0.5, damage * 0.9, color);
      queueBossStrike(boss, player.x, player.y, 62, 0.42, damage * 1.12, color);
      applySlowDebuff(2.2, 0.64, 'QUICKSAND');
      return true;
    }
    if (key === 'sand_wyrm:2') {
      spawnBossFanProjectiles(boss, nx, ny, 9, 0.11, tuneSpeed(320), damage * 0.74, color, 'sand-boomerang-a', 6, 2.0);
      spawnBossFanProjectiles(boss, -nx, -ny, 9, 0.11, tuneSpeed(260), damage * 0.66, color, 'sand-boomerang-b', 6, 2.2);
      return true;
    }

    if (key === 'plague_matriarch:0') {
      for (let i = 0; i < 10; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const rad = 18 + Math.random() * 140;
        const x = clamp(player.x + Math.cos(a) * rad, boss.radius, world.width - boss.radius);
        const y = clamp(player.y + Math.sin(a) * rad, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 34, 0.36 + Math.random() * 0.24, damage * 0.72, color);
      }
      applyBleedDebuff(4.6, 'INFECTED');
      return true;
    }
    if (key === 'plague_matriarch:1') {
      spawnBossFanProjectiles(boss, nx, ny, 11, 0.12, tuneSpeed(306), damage * 0.78, color, 'plague-spray', 6, 2.2);
      queueBossRingStrikes(boss, boss.x, boss.y, 8, 98, 36, 0.5, damage * 0.84, color);
      applyHealBlockDebuff(3.2, 'SEPTIC');
      return true;
    }
    if (key === 'plague_matriarch:2') {
      const r = 86;
      [0, Math.PI * 0.66, Math.PI * 1.33].forEach((a, idx) => {
        const x = clamp(player.x + Math.cos(a) * r, boss.radius, world.width - boss.radius);
        const y = clamp(player.y + Math.sin(a) * r, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 48, 0.4 + idx * 0.16, damage * (0.88 + idx * 0.12), color);
      });
      spawnBossRadialProjectiles(boss, 7, tuneSpeed(230), damage * 0.6, color, 'plague-bloom', 6, 2.1, 0.2);
      return true;
    }

    if (key === 'abyssal_knight:0') {
      const flankX = clamp(player.x + sideX * 80, boss.radius, world.width - boss.radius);
      const flankY = clamp(player.y + sideY * 80, boss.radius, world.height - boss.radius);
      boss.x = flankX;
      boss.y = flankY;
      queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 4, 34, 0.38, damage * 0.96, color);
      queueBossStrike(boss, player.x, player.y, 92, 0.34, damage * 0.82, color);
      pushRing(boss.x, boss.y, boss.radius + 12, color, 0.2, 170, 4);
      return true;
    }
    if (key === 'abyssal_knight:1') {
      for (let i = 0; i < 3; i += 1) {
        const a = Math.atan2(ny, nx) + (i - 1) * 0.26;
        const x2 = clamp(player.x + Math.cos(a) * 230, boss.radius, world.width - boss.radius);
        const y2 = clamp(player.y + Math.sin(a) * 230, boss.radius, world.height - boss.radius);
        queueBossLineStrikes(boss, player.x, player.y, x2, y2, 4, 34, 0.42, damage * (0.8 + i * 0.08), color);
      }
      applyBleedDebuff(2.6, 'SHADOW CUT');
      return true;
    }
    if (key === 'abyssal_knight:2') {
      spawnBossFanProjectiles(boss, nx, ny, 8, 0.12, tuneSpeed(328), damage * 0.82, color, 'abyss-hunt', 7, 2.0);
      queueBossStrike(boss, player.x, player.y, 56, 0.42, damage * 1.06, color);
      return true;
    }

    if (key === 'sun_titan:0') {
      const endX = clamp(boss.x + nx * 330, boss.radius, world.width - boss.radius);
      const endY = clamp(boss.y + ny * 330, boss.radius, world.height - boss.radius);
      queueBossLineStrikes(boss, boss.x, boss.y, endX, endY, 6, 36, 0.34, damage * 0.92, color);
      applyHealBlockDebuff(3.4, 'SUNBRAND');
      return true;
    }
    if (key === 'sun_titan:1') {
      spawnBossRadialProjectiles(boss, 18, tuneSpeed(276), damage * 0.72, color, 'sun-corona', 7, 2.1, state.runTime * 0.25);
      queueBossRingStrikes(boss, boss.x, boss.y, 10, 126, 40, 0.5, damage * 0.94, color);
      return true;
    }
    if (key === 'sun_titan:2') {
      queueBossStrike(boss, player.x, player.y, 136, 0.62, damage * 1.24, color);
      queueBossRingStrikes(boss, player.x, player.y, 8, 144, 44, 0.74, damage * 0.86, color);
      kickShake(7.4, 0.16);
      return true;
    }

    if (key === 'moon_oracle:0') {
      spawnBossFanProjectiles(boss, nx, ny, 6, 0.1, tuneSpeed(320), damage * 0.74, color, 'moon-crescent-a', 6, 2.2);
      spawnBossFanProjectiles(boss, -nx, -ny, 6, 0.1, tuneSpeed(290), damage * 0.68, color, 'moon-crescent-b', 6, 2.2);
      return true;
    }
    if (key === 'moon_oracle:1') {
      const blinkX = clamp(player.x + (Math.random() - 0.5) * 220, boss.radius, world.width - boss.radius);
      const blinkY = clamp(player.y + (Math.random() - 0.5) * 220, boss.radius, world.height - boss.radius);
      boss.x = blinkX;
      boss.y = blinkY;
      spawnBossRadialProjectiles(boss, 12, tuneSpeed(244), damage * 0.74, color, 'moon-phase', 6, 2.1, 0.1);
      queueBossStrike(boss, player.x, player.y, 60, 0.46, damage * 0.92, color);
      applyInvertControlsDebuff(1.9, 'ECLIPSE');
      return true;
    }
    if (key === 'moon_oracle:2') {
      queueBossLineStrikes(boss, player.x - sideX * 190, player.y - sideY * 190, player.x + sideX * 190, player.y + sideY * 190, 7, 34, 0.42, damage * 0.82, color);
      queueBossLineStrikes(boss, player.x - nx * 190, player.y - ny * 190, player.x + nx * 190, player.y + ny * 190, 7, 34, 0.42, damage * 0.82, color);
      applySlowDebuff(1.8, 0.74, 'MOON TIDE');
      return true;
    }

    if (key === 'blood_harbinger:0') {
      spawnBossFanProjectiles(boss, nx, ny, 12, 0.11, tuneSpeed(322), damage * 0.76, color, 'blood-lance', 6, 2.2);
      applyBleedDebuff(3.8, 'LACERATED');
      return true;
    }
    if (key === 'blood_harbinger:1') {
      if (distance(boss.x, boss.y, player.x, player.y) <= 138 + player.radius) {
        queueBossStrike(boss, boss.x, boss.y, 138, 0.38, damage * 1.05, color, {
          onHit: () => {
            boss.hp = Math.min(boss.maxHp, boss.hp + damage * 0.95);
          }
        });
      }
      spawnBossRadialProjectiles(boss, 9, tuneSpeed(232), damage * 0.66, color, 'blood-ritual', 7, 2.1);
      return true;
    }
    if (key === 'blood_harbinger:2') {
      for (let i = 0; i < 9; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.random() * 160;
        const x = clamp(player.x + Math.cos(a) * rad, boss.radius, world.width - boss.radius);
        const y = clamp(player.y + Math.sin(a) * rad, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 42, 0.36 + Math.random() * 0.24, damage * 0.88, color);
      }
      applyBleedDebuff(5.4, 'HEMORRHAGE');
      return true;
    }

    if (key === 'rune_guardian:0') {
      for (let lane = -1; lane <= 1; lane += 1) {
        queueBossLineStrikes(boss, player.x - 180, player.y + lane * 54, player.x + 180, player.y + lane * 54, 6, 32, 0.42, damage * (0.72 + Math.abs(lane) * 0.1), color);
      }
      return true;
    }
    if (key === 'rune_guardian:1') {
      for (let lane = -1; lane <= 1; lane += 1) {
        const a = Math.atan2(ny, nx) + lane * 0.34;
        const x2 = clamp(boss.x + Math.cos(a) * 280, boss.radius, world.width - boss.radius);
        const y2 = clamp(boss.y + Math.sin(a) * 280, boss.radius, world.height - boss.radius);
        queueBossLineStrikes(boss, boss.x, boss.y, x2, y2, 5, 36, 0.4, damage * (0.78 + Math.abs(lane) * 0.08), color);
      }
      return true;
    }
    if (key === 'rune_guardian:2') {
      queueBossRingStrikes(boss, player.x, player.y, 8, 94, 38, 0.48, damage * 0.9, color);
      queueBossStrike(boss, player.x, player.y, 56, 0.58, damage * 1.04, color);
      applySlowDebuff(2.5, 0.62, 'SEALED');
      return true;
    }

    if (key === 'thunder_seraph:0') {
      const p1x = clamp(boss.x + nx * 240 - sideX * 70, boss.radius, world.width - boss.radius);
      const p1y = clamp(boss.y + ny * 240 - sideY * 70, boss.radius, world.height - boss.radius);
      const p2x = clamp(boss.x + nx * 240 + sideX * 70, boss.radius, world.width - boss.radius);
      const p2y = clamp(boss.y + ny * 240 + sideY * 70, boss.radius, world.height - boss.radius);
      queueBossLineStrikes(boss, boss.x, boss.y, p1x, p1y, 5, 34, 0.36, damage * 0.88, color);
      queueBossLineStrikes(boss, boss.x, boss.y, p2x, p2y, 5, 34, 0.36, damage * 0.88, color);
      return true;
    }
    if (key === 'thunder_seraph:1') {
      for (let i = 0; i < 6; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.random() * 160;
        queueBossStrike(
          boss,
          clamp(player.x + Math.cos(a) * rad, boss.radius, world.width - boss.radius),
          clamp(player.y + Math.sin(a) * rad, boss.radius, world.height - boss.radius),
          44,
          0.34 + Math.random() * 0.18,
          damage * 0.92,
          color
        );
      }
      applySlowDebuff(1.9, 0.7, 'SHOCKED');
      return true;
    }
    if (key === 'thunder_seraph:2') {
      boss.customDashTime = 0.7;
      boss.customDashDirX = nx;
      boss.customDashDirY = ny;
      boss.customDashSpeed = tuneSpeed(452);
      boss.customDashDamage = damage * 1.4;
      boss.customDashNeedsStun = true;
      spawnBossRadialProjectiles(boss, 8, tuneSpeed(258), damage * 0.62, color, 'seraph-dive', 6, 1.85, Math.PI * 0.1);
      return true;
    }

    if (key === 'bone_leviathan:0') {
      spawnBossRadialProjectiles(boss, 14, tuneSpeed(246), damage * 0.72, color, 'bone-rib', 7, 2.3, state.runTime * 0.26);
      queueBossRingStrikes(boss, boss.x, boss.y, 7, 90, 38, 0.56, damage * 0.86, color);
      return true;
    }
    if (key === 'bone_leviathan:1') {
      queueBossLineStrikes(boss, player.x - sideX * 180, player.y - sideY * 180, player.x + sideX * 180, player.y + sideY * 180, 6, 36, 0.46, damage * 0.92, color);
      queueBossLineStrikes(boss, player.x - nx * 160, player.y - ny * 160, player.x + nx * 160, player.y + ny * 160, 5, 32, 0.62, damage * 0.78, color);
      return true;
    }
    if (key === 'bone_leviathan:2') {
      spawnBossRadialProjectiles(boss, 18, tuneSpeed(236), damage * 0.7, color, 'bone-maze', 6, 2.2, state.runTime * 0.33);
      applyBleedDebuff(3.2, 'BONE SPLINTER');
      return true;
    }

    if (key === 'magma_behemoth:0') {
      spawnBossFanProjectiles(boss, nx, ny, 8, 0.1, tuneSpeed(344), damage * 0.8, color, 'magma-jet-a', 7, 2.0);
      spawnBossFanProjectiles(boss, nx, ny, 8, -0.1, tuneSpeed(344), damage * 0.8, color, 'magma-jet-b', 7, 2.0);
      applyHealBlockDebuff(2.6, 'SEARED');
      return true;
    }
    if (key === 'magma_behemoth:1') {
      queueBossRingStrikes(boss, boss.x, boss.y, 10, 128, 40, 0.48, damage * 0.92, color);
      queueBossRingStrikes(boss, boss.x, boss.y, 14, 188, 44, 0.66, damage * 1.02, color);
      kickShake(7.1, 0.16);
      return true;
    }
    if (key === 'magma_behemoth:2') {
      for (let lane = -2; lane <= 2; lane += 1) {
        const a = Math.atan2(ny, nx) + lane * 0.18;
        const x2 = clamp(boss.x + Math.cos(a) * 290, boss.radius, world.width - boss.radius);
        const y2 = clamp(boss.y + Math.sin(a) * 290, boss.radius, world.height - boss.radius);
        queueBossLineStrikes(boss, boss.x, boss.y, x2, y2, 5, 36, 0.42, damage * (0.8 + Math.abs(lane) * 0.08), color);
      }
      return true;
    }

    if (key === 'chrono_reaper:0') {
      const move = movementDirection();
      const mx = move.x === 0 ? player.facing.x : move.x;
      const my = move.y === 0 ? player.facing.y : move.y;
      const p1x = clamp(player.x + mx * 90, boss.radius, world.width - boss.radius);
      const p1y = clamp(player.y + my * 90, boss.radius, world.height - boss.radius);
      queueBossStrike(boss, player.x, player.y, 66, 0.36, damage * 0.78, color);
      queueBossStrike(boss, p1x, p1y, 86, 0.58, damage * 0.96, color);
      applyInvertControlsDebuff(1.2, 'DESYNC');
      return true;
    }
    if (key === 'chrono_reaper:1') {
      const points = [];
      for (let i = 0; i < 3; i += 1) {
        const idx = playerHistory.length - 1 - i * 14;
        if (idx >= 0 && playerHistory[idx]) {
          points.push(playerHistory[idx]);
        }
      }
      if (!points.length) {
        points.push({ x: player.x, y: player.y });
      }
      points.forEach((pt, idx) => {
        queueBossStrike(boss, pt.x, pt.y, 60 + idx * 10, 0.44 + idx * 0.16, damage * (0.74 + idx * 0.12), color);
      });
      applySlowDebuff(1.8, 0.7, 'TIME DRAG');
      return true;
    }
    if (key === 'chrono_reaper:2') {
      spawnBossRadialProjectiles(boss, 12, tuneSpeed(250), damage * 0.72, color, 'chrono-clock', 6, 2.1, state.runTime * 0.22);
      queueBossRingStrikes(boss, boss.x, boss.y, 9, 146, 40, 0.54, damage * 0.86, color);
      applyInvertControlsDebuff(1.5, 'TIME BREAK');
      return true;
    }

    if (key === 'crystal_overlord:0') {
      spawnBossFanProjectiles(boss, nx, ny, 11, 0.09, tuneSpeed(356), damage * 0.8, color, 'crystal-scythe', 7, 2.2);
      queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 5, 34, 0.44, damage * 0.82, color);
      return true;
    }
    if (key === 'crystal_overlord:1') {
      const points = 6;
      for (let i = 0; i < points; i += 1) {
        const a = (Math.PI * 2 * i) / points + state.runTime * 0.2;
        const x = clamp(player.x + Math.cos(a) * 126, boss.radius, world.width - boss.radius);
        const y = clamp(player.y + Math.sin(a) * 126, boss.radius, world.height - boss.radius);
        queueBossStrike(boss, x, y, 42, 0.46, damage * 0.84, color);
      }
      queueBossStrike(boss, player.x, player.y, 56, 0.62, damage * 1.06, color);
      return true;
    }
    if (key === 'crystal_overlord:2') {
      queueBossLineStrikes(boss, player.x - sideX * 180, player.y - sideY * 180, player.x + sideX * 180, player.y + sideY * 180, 8, 34, 0.42, damage * 0.8, color);
      queueBossLineStrikes(boss, player.x - nx * 180, player.y - ny * 180, player.x + nx * 180, player.y + ny * 180, 8, 34, 0.42, damage * 0.8, color);
      spawnBossRadialProjectiles(boss, 8, tuneSpeed(250), damage * 0.62, color, 'crystal-lens', 6, 1.9, 0.12);
      return true;
    }

    if (key === 'venom_archon:0') {
      spawnBossFanProjectiles(boss, nx, ny, 13, 0.11, tuneSpeed(324), damage * 0.78, color, 'venom-rake', 6, 2.2);
      applyBleedDebuff(3.1, 'VENOMED');
      return true;
    }
    if (key === 'venom_archon:1') {
      queueBossStrike(boss, player.x, player.y, 116, 0.54, damage * 1.08, color);
      queueBossRingStrikes(boss, player.x, player.y, 6, 96, 38, 0.64, damage * 0.82, color);
      applyHealBlockDebuff(4.4, 'CORRODED');
      return true;
    }
    if (key === 'venom_archon:2') {
      const x1 = clamp(player.x - sideX * 150, boss.radius, world.width - boss.radius);
      const y1 = clamp(player.y - sideY * 150, boss.radius, world.height - boss.radius);
      const x2 = clamp(player.x + sideX * 150, boss.radius, world.width - boss.radius);
      const y2 = clamp(player.y + sideY * 150, boss.radius, world.height - boss.radius);
      queueBossLineStrikes(boss, x1, y1, x2, y2, 6, 34, 0.42, damage * 0.86, color);
      spawnBossFanProjectiles(boss, -nx, -ny, 7, 0.14, tuneSpeed(288), damage * 0.64, color, 'venom-backspray', 6, 2.1);
      return true;
    }

    if (key === 'iron_warden:0') {
      for (let lane = -1; lane <= 1; lane += 1) {
        const ox = sideX * lane * 24;
        const oy = sideY * lane * 24;
        queueBossLineStrikes(boss, boss.x + ox, boss.y + oy, player.x + ox, player.y + oy, 6, 36, 0.38, damage * (0.84 + Math.abs(lane) * 0.06), color);
      }
      return true;
    }
    if (key === 'iron_warden:1') {
      const s = 96;
      const points = [
        { x: player.x - s, y: player.y - s },
        { x: player.x + s, y: player.y - s },
        { x: player.x + s, y: player.y + s },
        { x: player.x - s, y: player.y + s }
      ];
      points.forEach((p) => queueBossStrike(boss, clamp(p.x, boss.radius, world.width - boss.radius), clamp(p.y, boss.radius, world.height - boss.radius), 44, 0.46, damage * 0.92, color));
      queueBossStrike(boss, player.x, player.y, 62, 0.62, damage * 1.08, color);
      return true;
    }
    if (key === 'iron_warden:2') {
      boss.damageTakenMultiplier = Math.max(0.3, (boss.damageTakenMultiplier || 1) * 0.94);
      queueBossLineStrikes(boss, boss.x, boss.y, player.x, player.y, 6, 36, 0.38, damage * 0.9, color);
      spawnBossRadialProjectiles(boss, 14, tuneSpeed(240), damage * 0.7, color, 'warden-bulwark', 7, 2.2, state.runTime * 0.18);
      pushFloatingText('Bastion March', boss.x, boss.y - boss.radius - 10, '#e8eefc', 0.4, 12);
      return true;
    }

    return false;
  }

  function castCustomBossAbility(boss, ability, nx, ny) {
    const style = boss.combatStyle || getBossCombatStyle(boss.typeId);
    const color = ability.color || boss.accent;
    const damage = getBossAbilityDamage(boss, ability) * (style.abilityDamageMult || 1);
    const speedMult = style.projectileSpeedMult || 1;
    const tuneSpeed = (speed) => speed * speedMult;
    const slot = getBossAbilitySlotIndex(boss, ability);
    const projectileTypePrefix = `boss-${boss.typeId}`;

    if (castFullyUniqueCustomBossAbility(boss, ability, slot, nx, ny, damage, color, tuneSpeed)) {
      triggerBossWindupBurst(boss, color, 0.12);
      pushRing(boss.x, boss.y, boss.radius + 16, withAlpha(color, 0.8), 0.12, 110, 3);
      return;
    }

    if (ability.kind === 'coneVolley') {
      const count = ability.count || 7;
      const spread = ability.spread || 0.13;
      for (let i = 0; i < count; i += 1) {
        const offset = (i - (count - 1) / 2) * spread;
        const dirX = nx * Math.cos(offset) - ny * Math.sin(offset);
        const dirY = nx * Math.sin(offset) + ny * Math.cos(offset);
        spawnProjectile({
          owner: 'enemy',
          type: `${projectileTypePrefix}-cone`,
          x: boss.x + dirX * (boss.radius * 0.42),
          y: boss.y + dirY * (boss.radius * 0.42),
          vx: dirX * tuneSpeed(ability.speed || 320),
          vy: dirY * tuneSpeed(ability.speed || 320),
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
          type: `${projectileTypePrefix}-radial`,
          x: boss.x + Math.cos(angle) * 16,
          y: boss.y + Math.sin(angle) * 16,
          vx: Math.cos(angle) * tuneSpeed(ability.speed || 250),
          vy: Math.sin(angle) * tuneSpeed(ability.speed || 250),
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
      boss.customDashSpeed = tuneSpeed(ability.speed || 390);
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
          type: `${projectileTypePrefix}-cross`,
          x: boss.x + Math.cos(angle) * 14,
          y: boss.y + Math.sin(angle) * 14,
          vx: Math.cos(angle) * tuneSpeed(ability.speed || 300),
          vy: Math.sin(angle) * tuneSpeed(ability.speed || 300),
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
          type: `${projectileTypePrefix}-blink-nova`,
          x: boss.x,
          y: boss.y,
          vx: Math.cos(angle) * tuneSpeed(ability.speed || 242),
          vy: Math.sin(angle) * tuneSpeed(ability.speed || 242),
          radius: ability.radius || 7,
          damage,
          life: ability.life || 2.0,
          color: ability.color || boss.color,
          accent: boss.accent
        });
      }
      if (distance(boss.x, boss.y, player.x, player.y) <= (ability.radius || 110) + player.radius) {
        queueBossStrike(
          boss,
          boss.x,
          boss.y,
          ability.radius || 110,
          Math.max(0.3, ability.windup || 0.34),
          damage * 0.85,
          color
        );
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
          const speed = tuneSpeed((ability.speed || 248) + ring * 34);
          spawnProjectile({
            owner: 'enemy',
            type: `${projectileTypePrefix}-spiral`,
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
          type: `${projectileTypePrefix}-beam`,
          x: boss.x + nx * 18 + ox,
          y: boss.y + ny * 18 + oy,
          vx: nx * tuneSpeed(ability.speed || 420) + sideX * lane * 24,
          vy: ny * tuneSpeed(ability.speed || 420) + sideY * lane * 24,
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
    const style = boss.combatStyle || getBossCombatStyle(boss.typeId);
    if (boss.pendingStrikes && boss.pendingStrikes.length) {
      boss.pendingStrikes = boss.pendingStrikes.filter((strike) => {
        strike.timer -= dt;
        if (strike.timer > 0) return true;
        pushRing(strike.x, strike.y, strike.radius * 0.5, strike.color || boss.color, 0.24, 210, 4);
        if (distance(strike.x, strike.y, player.x, player.y) <= strike.radius + player.radius) {
          const hitResult = applyDamageToPlayer(strike.damage, strike.x, strike.y, true, strike.hitType || 'ability', 'boss');
          if (hitResult !== 'ignored' && typeof strike.onHit === 'function') {
            strike.onHit(hitResult);
          }
        }
        return false;
      });
    }

    if (boss.customDashTime > 0) {
      boss.customDashTime = Math.max(0, boss.customDashTime - dt);
      boss.x += boss.customDashDirX * boss.customDashSpeed * dt;
      boss.y += boss.customDashDirY * boss.customDashSpeed * dt;
      if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 16 && boss.dashHitCooldown <= 0) {
        applyDamageToPlayer(boss.customDashDamage, boss.x, boss.y, true, 'melee', 'boss');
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

    const preferredSpacing = Math.max(74, getBossPreferredSpacing(boss) * (style.spacingMult || 1));
    if (boss.stunTime > 0) {
      return;
    }
    if (boss.pendingAttack) {
      updateBossPursuitMotion(boss, nx, ny, dist, dt, {
        desiredDistance: preferredSpacing,
        tolerance: 56,
        speedScale: 0.58 * (style.windupSpeedMult || 1),
        strafeScale: (preferredSpacing >= 200 ? 0.34 : 0.24) * (style.strafeMult || 1),
        strafeFreq: 2.1,
        holdPressure: 0.58
      });
      return;
    }

    const moveScale = (boss.phase < 0.55 ? 1.14 : 1.06) * (style.speedMult || 1);
    updateBossPursuitMotion(boss, nx, ny, dist, dt, {
      desiredDistance: preferredSpacing,
      tolerance: 44,
      speedScale: moveScale,
      strafeScale: (preferredSpacing >= 200 ? 0.32 : 0.22) * (style.strafeMult || 1),
      strafeFreq: 1.6,
      holdPressure: 0.62
    });

    if (!boss.abilities || boss.abilities.length < 3) return;

    const distNow = distance(boss.x, boss.y, player.x, player.y);
    const timers = [boss.abilityA, boss.abilityB, boss.abilityC];
    const ready = [];
    for (let slot = 0; slot < 3; slot += 1) {
      const ability = boss.abilities[slot];
      if (!ability) continue;
      if (timers[slot] > 0) continue;
      if (typeof ability.minDist === 'number' && distNow < ability.minDist) continue;
      if (typeof ability.maxDist === 'number' && distNow > ability.maxDist) continue;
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

    const cooldownScale = (0.78 + boss.phase * 0.45) * (style.cooldownMult || 1);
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
        if (showUniqueCustomBossIndicator(boss, ability, slot, nx, ny, life)) {
          return;
        }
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
      execute: () => {
        castCustomBossAbility(boss, ability, nx, ny);
      },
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
        applyDamageToPlayer(boss.chargeDamage, boss.x, boss.y, true, 'melee', 'boss');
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
          applyDamageToPlayer(boss.slamDamage, boss.x, boss.y, true, 'ability', 'boss');
        }
        if (boss.slamNeedsStun) {
          boss.slamNeedsStun = false;
          startBossStun(boss);
        }
      }
      return;
    }

    if (boss.stunTime > 0) {
      return;
    }

    if (boss.pendingAttack) {
      updateBossPursuitMotion(boss, nx, ny, dist, dt, {
        desiredDistance: 156,
        tolerance: 44,
        speedScale: 0.56,
        strafeScale: 0.18,
        strafeFreq: 1.2
      });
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
            applyDamageToPlayer(boss.contactDamage * 1.2, boss.x, boss.y, true, 'ability', 'boss');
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

    const speedScale = boss.phase < 0.5 ? 1.2 : 1.06;
    updateBossPursuitMotion(boss, nx, ny, dist, dt, {
      desiredDistance: 120,
      tolerance: 30,
      speedScale,
      strafeScale: 0.18,
      strafeFreq: 1.25
    });
  }

  function updateVoidWeaver(boss, nx, ny, dist, dt) {
    const desired = 188;
    if (boss.stunTime <= 0) {
      const windupScale = boss.pendingAttack ? 0.58 : 1;
      updateBossPursuitMotion(boss, nx, ny, dist, dt, {
        desiredDistance: desired,
        tolerance: 34,
        speedScale: windupScale * 1.08,
        strafeScale: 0.36,
        strafeFreq: 2.15,
        holdPressure: 0.62
      });
      if (!boss.pendingAttack) {
        boss.orbitAngle += dt * (boss.phase < 0.45 ? 1.8 : 1.2);
        boss.x += Math.cos(boss.orbitAngle) * 28 * dt;
        boss.y += Math.sin(boss.orbitAngle) * 28 * dt;
      }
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
        applyDamageToPlayer(boss.leapDamage, boss.x, boss.y, true, 'melee', 'boss');
      }

      if (boss.leapTimer === 0) {
        pushRing(boss.x, boss.y, boss.radius + 2, '#8dffbf', 0.2, 190, 4);
        if (distance(boss.x, boss.y, player.x, player.y) < boss.radius + player.radius + 62) {
          applyDamageToPlayer(boss.leapDamage * 1.12, boss.x, boss.y, true, 'melee', 'boss');
        }
        if (boss.leapNeedsStun) {
          boss.leapNeedsStun = false;
          startBossStun(boss);
        }
      }
      return;
    }

    if (boss.stunTime > 0) {
      return;
    }

    if (boss.pendingAttack) {
      updateBossPursuitMotion(boss, nx, ny, dist, dt, {
        desiredDistance: 132,
        tolerance: 38,
        speedScale: 0.58,
        strafeScale: 0.2,
        strafeFreq: 1.45
      });
      return;
    }

    const speedScale = boss.phase < 0.55 ? 1.12 : 1;
    updateBossPursuitMotion(boss, nx, ny, dist, dt, {
      desiredDistance: 108,
      tolerance: 34,
      speedScale,
      strafeScale: 0.22,
      strafeFreq: 1.5
    });

    const distNow = distance(boss.x, boss.y, player.x, player.y);
    const ready = [];
    if (boss.abilityA <= 0) ready.push('spit');
    if (boss.abilityB <= 0 && distNow > 110) ready.push('leap');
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
    const enemyTimeScale = getEnemyTimeScale();
    projectiles.forEach((projectile) => {
      if (projectile.dead) return;

      projectile.life -= dt;
      if (projectile.life <= 0) {
        projectile.dead = true;
        return;
      }

      if (projectile.returnToPlayer && player) {
        projectile.returnDelay = Math.max(0, (projectile.returnDelay || 0) - dt);
        if (projectile.returnDelay <= 0) {
          projectile.returning = true;
          const dxToPlayer = player.x - projectile.x;
          const dyToPlayer = player.y - projectile.y;
          const distToPlayer = Math.hypot(dxToPlayer, dyToPlayer) || 1;
          const returnSpeed = projectile.returnSpeed || 820;
          projectile.vx = (dxToPlayer / distToPlayer) * returnSpeed;
          projectile.vy = (dyToPlayer / distToPlayer) * returnSpeed;
          if (distToPlayer <= player.radius + projectile.radius + 8) {
            projectile.dead = true;
            return;
          }
        }
      }

      if (!projectile.returning && projectile.boomerangCurve) {
        const turn = projectile.boomerangCurve * dt;
        const cos = Math.cos(turn);
        const sin = Math.sin(turn);
        const vx = projectile.vx;
        const vy = projectile.vy;
        projectile.vx = vx * cos - vy * sin;
        projectile.vy = vx * sin + vy * cos;
        if (projectile.boomerangCurveDecay > 0) {
          const decay = Math.max(0, 1 - projectile.boomerangCurveDecay * dt);
          projectile.boomerangCurve *= decay;
        }
      }

      const step = projectile.owner === 'enemy' ? dt * enemyTimeScale : dt;
      projectile.x += projectile.vx * step;
      projectile.y += projectile.vy * step;

      if (projectile.x < -24 || projectile.y < -24 || projectile.x > world.width + 24 || projectile.y > world.height + 24) {
        projectile.dead = true;
        return;
      }

      if (!projectile.visualOnly && Math.random() < 0.72) {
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

      if (projectile.visualOnly) {
        return;
      }

      if (projectile.owner === 'enemy') {
        const dist = distance(projectile.x, projectile.y, player.x, player.y);
        if (dist <= projectile.radius + player.radius) {
          if (player && player.powerState && player.powerState.mirrorFieldTime > 0) {
            projectile.owner = 'player';
            projectile.vx *= -1;
            projectile.vy *= -1;
            projectile.color = '#b6e8ff';
            projectile.accent = '#ffffff';
            projectile.life = Math.max(projectile.life, 0.7);
            projectile.pierce = Math.max(projectile.pierce || 0, 1);
            pushFloatingText('REFLECT', player.x, player.y - 28, '#d8f5ff', 0.24, 12);
            pushRing(projectile.x, projectile.y, projectile.radius + 4, '#b7eaff', 0.14, 90, 2);
          } else {
            applyDamageToPlayer(
              projectile.damage,
              projectile.x,
              projectile.y,
              true,
              'projectile',
              activeBoss && !activeBoss.dead ? 'boss' : 'enemy'
            );
            projectile.dead = true;
            pushRing(projectile.x, projectile.y, projectile.radius + 2, projectile.color, 0.14, 80, 2);
          }
        }
        return;
      }

      let hit = false;
      let redirected = false;
      enemies.forEach((enemy) => {
        if (hit || enemy.dead) return;
        if (enemy.friendly) return;
        const dist = distance(projectile.x, projectile.y, enemy.x, enemy.y);
        if (dist <= projectile.radius + enemy.radius) {
          if (projectile.type === 'rogue-ghost-orb') {
            detonateRogueGhostOrb(projectile, projectile.x, projectile.y);
            hit = true;
            return;
          }
          const knockScale = projectile.knockbackScale || 1;
          const source = projectile.damageSource || 'projectile';
          hurtEnemy(enemy, projectile.damage, projectile.vx * 0.02 * knockScale, projectile.vy * 0.02 * knockScale, source);
          if (projectile.arcaneElement) {
            applyArcaneElementHitEffects(enemy, projectile, projectile.x, projectile.y);
          }
          if (projectile.stunDuration > 0) {
            applyArcaneMicroStun(enemy, projectile.stunDuration);
          }
          if (redirectArcherBounceProjectile(projectile, enemy)) {
            redirected = true;
            hit = true;
            return;
          }
          if (projectile.pierce <= 0) {
            hit = true;
          } else {
            projectile.pierce -= 1;
          }
        }
      });

      if (redirected) return;

      if (!hit && activeBoss && !activeBoss.dead) {
        const distBoss = distance(projectile.x, projectile.y, activeBoss.x, activeBoss.y);
        if (distBoss <= projectile.radius + activeBoss.radius) {
          if (projectile.type === 'rogue-ghost-orb') {
            detonateRogueGhostOrb(projectile, projectile.x, projectile.y);
            hit = true;
          } else {
          const knockScale = projectile.knockbackScale || 1;
          const source = projectile.damageSource || 'projectile';
          hurtBoss(activeBoss, projectile.damage, projectile.vx * 0.02 * knockScale, projectile.vy * 0.02 * knockScale, source);
          if (projectile.arcaneElement) {
            applyArcaneElementHitEffects(activeBoss, projectile, projectile.x, projectile.y);
          }
          if (projectile.stunBossDuration > 0 || projectile.stunDuration > 0) {
            applyArcaneMicroStun(activeBoss, projectile.stunBossDuration || projectile.stunDuration);
          }
          if (redirectArcherBounceProjectile(projectile, activeBoss)) {
            redirected = true;
          } else if (projectile.pierce <= 0) {
            hit = true;
          } else {
            projectile.pierce -= 1;
          }
          }
        }
      }

      if (redirected) return;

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
          player.hp = Math.min(player.maxHp, player.hp + 5);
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

  function applyDamageToPlayer(amount, sourceX, sourceY, spawnFx, hitType = 'ability', damageSourceKind = 'enemy') {
    if (!player || state.phase !== 'playing') return 'ignored';
    if (player.devGodMode) {
      player.hp = Math.max(0, player.hp - 1);
      player.hitFlash = 0.1;
      if (spawnFx) {
        const hitX = typeof sourceX === 'number' ? sourceX : player.x;
        const hitY = typeof sourceY === 'number' ? sourceY : player.y;
        const angle = Math.atan2(player.y - hitY, player.x - hitX);
        for (let i = 0; i < 4; i += 1) {
          const spread = (Math.random() - 0.5) * 0.6;
          pushParticle({
            x: player.x,
            y: player.y,
            vx: Math.cos(angle + spread) * (46 + Math.random() * 40),
            vy: Math.sin(angle + spread) * (46 + Math.random() * 40),
            life: 0.18,
            size: 2.4,
            color: '#ffd38a'
          });
        }
      }
      if (player.hp <= 0) {
        player.hp = 0;
        endGame();
      }
      return 'hit';
    }
    if (player.invulnerable > 0) return 'ignored';

    const pickupEffects = getPickupEffects();
    const blessingEffects = getBossPowerupModifiers();
    const baseKnightShield = isBaseKnightShieldMode(player);
    const shieldFlowActive = baseKnightShield && (player.knightFlowActiveTime || 0) > 0;
    const shieldRushActive = baseKnightShield && (player.knightRushTime || 0) > 0;
    const rogueGhostActive = player.classId === 'rogue' && player.evolvedId !== 'vampire' && player.rogueGhostActive;

    if (rogueGhostActive && hitType === 'melee') {
      if (Math.random() < 0.4) {
        pushFloatingText('Phased', player.x, player.y - 24, '#eaf5ff', 0.22, 12);
      }
      player.invulnerable = Math.max(player.invulnerable, 0.03);
      return 'ignored';
    }

    let finalDamage = amount;
    let blocked = false;

    if (shieldFlowActive) {
      finalDamage *= pickupEffects.incomingDamageMult;
      finalDamage *= blessingEffects.incomingDamageMult;
      finalDamage *= 1 - pickupEffects.damageReduction;
      finalDamage *= 1 - blessingEffects.damageReduction;
      finalDamage = Math.max(0.5, finalDamage);
      player.knightFlowStoredDamage = (player.knightFlowStoredDamage || 0) + finalDamage;
      const healBefore = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + finalDamage);
      const healed = Math.round(player.hp - healBefore);
      player.invulnerable = Math.max(player.invulnerable, 0.08);
      if (Math.random() < 0.62) {
        pushFloatingText('ABSORB', player.x + (Math.random() - 0.5) * 12, player.y - 26, '#d7efff', 0.2, 12);
        if (healed > 0 && Math.random() < 0.5) {
          pushFloatingText(`+${Math.max(1, healed)}`, player.x + (Math.random() - 0.5) * 18, player.y - 44, '#d6ffe8', 0.2, 12);
        }
      }
      if (spawnFx) {
        const srcX = typeof sourceX === 'number' ? sourceX : player.x;
        const srcY = typeof sourceY === 'number' ? sourceY : player.y;
        pushRing(player.x, player.y, player.radius + 18, '#bde7ff', 0.2, 120, 4);
        pushRing(player.x, player.y, player.radius + 28, '#e9f7ff', 0.14, 100, 3);
        pushTelegraph({
          kind: 'line',
          x: srcX,
          y: srcY,
          x2: player.x,
          y2: player.y,
          life: 0.16,
          color: '#cde9ff',
          lineWidth: 3
        });
        for (let i = 0; i < 9; i += 1) {
          const a = Math.atan2(player.y - srcY, player.x - srcX) + (Math.random() - 0.5) * 0.8;
          const dist = 12 + Math.random() * 26;
          pushParticle({
            x: player.x - Math.cos(a) * dist,
            y: player.y - Math.sin(a) * dist,
            vx: Math.cos(a) * (54 + Math.random() * 58),
            vy: Math.sin(a) * (54 + Math.random() * 58),
            life: 0.16 + Math.random() * 0.1,
            size: 2 + Math.random() * 1.8,
            color: i % 2 === 0 ? '#e8f5ff' : '#b6dcff'
          });
        }
      }
      kickShake(3.8, 0.1);
      return 'blocked';
    }

    if (player.blocking) {
      blocked = true;
      finalDamage *= player.blockMultiplier;
      if (player.classId === 'knight') {
        finalDamage *= 0.82;
      }
      finalDamage = Math.max(1.6, finalDamage);
      player.shieldTime = Math.max(0, player.shieldTime - 0.05);
      player.invulnerable = 0.08;
      pushFloatingText('BLOCK', player.x, player.y - 25, '#bee9ff', 0.22, 14);
      kickShake(2.4, 0.08);
    } else {
      player.invulnerable = 0.11;
      kickShake(4, 0.1);
    }

    finalDamage *= pickupEffects.incomingDamageMult;
    finalDamage *= blessingEffects.incomingDamageMult;
    finalDamage *= 1 - pickupEffects.damageReduction;
    finalDamage *= 1 - blessingEffects.damageReduction;

    if (shieldRushActive) {
      finalDamage *= 0.5;
    }

    finalDamage = Math.max(1, finalDamage);
    if (damageSourceKind === 'boss' && player.hp > 1) {
      finalDamage = Math.min(finalDamage, Math.max(0, player.hp - 1));
    }
    player.hp -= finalDamage;
    player.hitFlash = 0.16;
    triggerBossBlessingOnPlayerDamaged(finalDamage, sourceX, sourceY);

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
    if (enemy.friendly && isPlayerDamageSource(source)) return;
    if (enemy.spiritSlave && isSpiritSlavePickupImmuneSource(source)) return;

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
    enemy.lastHitSource = source;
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

    triggerBossBlessingOnHit(enemy, finalDamage, source);
    applyPlayerLifestealFromDamage(finalDamage, source);

    if (enemy.hp <= 0) {
      if (source === 'rogue-ghost-orb' && player && player.rogueGhostActive && !enemy.spiritSlave) {
        convertEnemyToSpiritSlave(enemy);
        return;
      }
      if (player && player.devGodMode && isGodMainSource(source) && !enemy.spiritSlave) {
        convertEnemyToSpiritSlave(enemy);
        return;
      }
      enemy.dead = true;
    }

    if (source !== 'boss') {
      kickShake(1.2, 0.05);
    }
  }

  function convertBossToDevSlave(boss) {
    if (!boss || boss.dead) return null;
    if (devBossSlaves.length >= DEV_GOD_BOSS_SLAVE_LIMIT) {
      devBossSlaves.sort((a, b) => (a.spawnTime || 0) - (b.spawnTime || 0));
      devBossSlaves.shift();
    }
    const type = BOSS_TYPES[boss.typeId] || {};
    const style = getBossCombatStyle(boss.typeId);
    const abilities = Array.isArray(type.abilities) && type.abilities.length
      ? type.abilities.slice(0, 3)
      : [
        { name: 'Core Volley', kind: 'coneVolley', count: 8, spread: 0.12, speed: 330, damageMult: 1.02, color: boss.color, cooldown: 1.7 },
        { name: 'Core Burst', kind: 'radialBurst', count: 12, speed: 252, damageMult: 1.14, color: boss.accent, cooldown: 2.8 },
        { name: 'Core Crash', kind: 'targetSlam', radius: 110, windup: 0.42, damageMult: 1.3, color: boss.accent, cooldown: 3.6 }
      ];
    const entry = {
      id: `boss-slave-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      typeId: boss.typeId,
      name: boss.name,
      color: boss.color,
      accent: boss.accent,
      radius: Math.max(24, Math.round((boss.radius || 48) * 0.68)),
      x: clamp(boss.x, 24, world.width - 24),
      y: clamp(boss.y, 24, world.height - 24),
      hp: Math.max(240, Math.round((boss.maxHp || 1000) * 0.18)),
      maxHp: Math.max(240, Math.round((boss.maxHp || 1000) * 0.18)),
      speed: Math.max(155, Math.round((boss.baseSpeed || boss.speed || 100) * 1.2)),
      damage: Math.max(40, Math.round((boss.baseContactDamage || boss.contactDamage || 25) * 1.6)),
      abilities,
      abilityCooldowns: [0, 0, 0],
      preferredSpacing: Math.max(86, getBossPreferredSpacing({ abilities }) * (style.spacingMult || 1)),
      attackPulse: 0,
      animSeed: Math.random() * 100,
      spawnTime: state.runTime
    };
    devBossSlaves.push(entry);
    pushFloatingText(`${boss.name} enslaved`, entry.x, entry.y - entry.radius - 14, '#f5f7ff', 0.66, 16);
    pushRing(entry.x, entry.y, entry.radius + 24, '#d9e3ff', 0.38, 200, 4);
    return entry;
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

    triggerBossBlessingOnHit(boss, scaledDamage, source);
    applyPlayerLifestealFromDamage(scaledDamage, source);

    if (boss.hp <= 0) {
      if (player && player.devGodMode && isGodMainSource(source)) {
        convertBossToDevSlave(boss);
      }
      killBoss(boss);
      return;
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

    if (player && player.evolvedId === 'arcane_mage' && isPlayerDamageSource(enemy.lastHitSource) && Math.random() < 0.5) {
      spawnArcaneGhost(enemy.x, enemy.y);
    }

    if (enemy.elite) {
      spawnOrb(enemy.x, enemy.y, 4 + Math.floor(Math.random() * 3));
      pushFloatingText('ELITE DOWN', enemy.x, enemy.y - enemy.radius - 16, '#ffe8ad', 0.48, 14);
      kickShake(2.8, 0.09);
    }

    kickShake(1.8, 0.07);
  }

  function killBoss(boss) {
    if (!boss || boss.dead) return;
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
    pushFloatingText('Next boss in 72s', world.centerX, 92, '#d8e4ff', 1.0, 18);
    pushRing(boss.x, boss.y, 42, '#afffd0', 0.7, 460, 7);
    kickShake(10.5, 0.26);

    state.nextBossTime = state.runTime + 72;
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

  function enforceEnemyCap(maxEnemies) {
    if (enemies.length <= maxEnemies) return;
    const spiritSlaves = [];
    const others = [];
    enemies.forEach((enemy) => {
      if (!enemy) return;
      if (enemy.spiritSlave) {
        spiritSlaves.push(enemy);
      } else {
        others.push(enemy);
      }
    });
    const keepOthers = Math.max(0, maxEnemies - spiritSlaves.length);
    enemies = spiritSlaves.concat(others.slice(0, keepOthers));
  }

  function update(dt) {
    if (state.phase === 'rebirth_cutscene' && player) {
      updateRebirthCutscene(dt);
      updateParticles(dt);
      updateEffects(dt);
      updateHud();
      return;
    }
    if (state.phase !== 'playing' || !player) return;

    state.runTime += dt;
    recordPlayerHistory();

    const activeEnemyCap = 95 + Math.floor(state.runTime / 24) + state.bossRound * 3;
    if (activeBoss && !activeBoss.dead) {
      enemies = enemies.filter((enemy) => enemy && !enemy.dead && enemy.spiritSlave);
      queuedEnemySpawns = [];
    }
    enforceEnemyCap(activeEnemyCap);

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
    updateTeamCamera(dt);
    updateTeamRemotePlayers(dt);
    if (isTeamPlayActive()) {
      teamSyncTimer = Math.max(0, teamSyncTimer - dt);
      if (teamSyncTimer <= 0) {
        teamSyncTimer = TEAM_SYNC_INTERVAL;
        void syncTeamSession();
      }
    } else {
      teamSyncTimer = 0;
    }
    updatePowerupEffects(dt);
    updateEvolutionCompanions(dt);
    updateDevHeroAllies(dt);
    updateDevBossSlaves(dt);
    updateQueuedPlayerBursts(dt);
    updateArcherSnares(dt);
    const enemyTimeScale = getEnemyTimeScale();
    updateEnemies(dt * enemyTimeScale);
    updateBoss(dt * enemyTimeScale);
    if (!activeBoss) {
      flushQueuedEnemySpawns();
    } else {
      queuedEnemySpawns = [];
    }
    enforceEnemyCap(activeEnemyCap);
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

    const horizon = ctx.createLinearGradient(0, world.height * 0.52, 0, world.height);
    horizon.addColorStop(0, withAlpha(primary, 0));
    horizon.addColorStop(1, withAlpha(darkenColor(primary, 0.5), 0.34));
    ctx.fillStyle = horizon;
    ctx.fillRect(0, world.height * 0.5, world.width, world.height * 0.5);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.18;
    const arcs = 5 + (sig.spikes % 4);
    for (let i = 0; i < arcs; i += 1) {
      const angle = t * (0.12 + i * 0.03) + sig.offset * 2 + i;
      const radius = world.width * (0.24 + i * 0.06);
      ctx.strokeStyle = withAlpha(accent, 0.6 - i * 0.08);
      ctx.lineWidth = 2 + (i % 2);
      ctx.beginPath();
      ctx.arc(
        world.centerX + Math.cos(angle * 0.5) * 90,
        world.centerY + Math.sin(angle * 0.35) * 70,
        radius,
        angle,
        angle + Math.PI * 0.58
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBackground() {
    const t = state.runTime;
    const cameraOffsetX = isTeamPlayActive() ? (camera.x - world.centerX) : 0;
    const cameraOffsetY = isTeamPlayActive() ? (camera.y - world.centerY) : 0;
    if (activeBoss && !activeBoss.dead) {
      drawBossBackground(activeBoss, t);
      return;
    }

    const gradient = ctx.createLinearGradient(0, 0, world.width, world.height);
    const energyGlow = player ? clamp(player.energy / 280, 0, 1) : 0;
    const topColor = blendColors('#101826', '#21365e', energyGlow * 0.55);
    const midColor = blendColors('#111a2b', '#153a44', energyGlow * 0.38);
    gradient.addColorStop(0, topColor);
    gradient.addColorStop(0.58, midColor);
    gradient.addColorStop(1, '#0a0f16');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, world.width, world.height);

    const starCount = 42;
    for (let i = 0; i < starCount; i += 1) {
      const seed = i * 91.37;
      const x = (
        ((Math.sin(seed) + 1) * 0.5) * world.width
        + t * (3 + (i % 5))
        - cameraOffsetX * (0.16 + (i % 4) * 0.03)
      ) % world.width;
      const y = (
        ((Math.cos(seed * 1.7) + 1) * 0.5) * world.height
        - cameraOffsetY * (0.1 + (i % 3) * 0.02)
      );
      const twinkle = 0.28 + Math.sin(t * (2.6 + (i % 7) * 0.18) + i) * 0.18;
      ctx.globalAlpha = clamp(twinkle, 0.05, 0.52);
      ctx.fillStyle = i % 4 === 0 ? '#9fe0ff' : (i % 3 === 0 ? '#a6ffd3' : '#d7e8ff');
      ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < 6; i += 1) {
      const px = ((t * (18 + i * 4) + i * 210 - cameraOffsetX * 0.3) % (world.width + 320)) - 160;
      const py = world.height * (0.14 + (i * 0.13) % 0.7) - cameraOffsetY * 0.14;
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
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 9; i += 1) {
      const lane = i / 8;
      const y = world.height * (0.12 + lane * 0.76);
      const drift = ((t * (22 + i * 4)) % (world.width + 220)) - 110;
      const shardColor = i % 2 === 0 ? 'rgba(126, 198, 255, 0.14)' : 'rgba(112, 255, 198, 0.12)';
      ctx.fillStyle = shardColor;
      ctx.beginPath();
      ctx.moveTo(drift, y);
      ctx.lineTo(drift + 26, y - 7);
      ctx.lineTo(drift + 42, y + 1);
      ctx.lineTo(drift + 14, y + 10);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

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

    const floorGlow = ctx.createLinearGradient(0, world.height * 0.58, 0, world.height);
    floorGlow.addColorStop(0, 'rgba(0, 0, 0, 0)');
    floorGlow.addColorStop(1, 'rgba(8, 12, 22, 0.48)');
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, world.height * 0.55, world.width, world.height * 0.45);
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
    const isVampire = player && player.evolvedId === 'vampire';
    const daggerSprite = offHand
      ? (isVampire
        ? (spriteLibrary.weapons.vampireDaggerOff || spriteLibrary.weapons.vampireDagger || spriteLibrary.weapons.rogueDaggerOff || spriteLibrary.weapons.rogueDagger)
        : (spriteLibrary.weapons.rogueDaggerOff || spriteLibrary.weapons.rogueDagger))
      : (isVampire
        ? (spriteLibrary.weapons.vampireDagger || spriteLibrary.weapons.rogueDagger)
        : spriteLibrary.weapons.rogueDagger);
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
    const staffFrames = (player && player.evolvedId === 'arcane_mage')
      ? (spriteLibrary.weapons.arcaneMageStaff || spriteLibrary.weapons.wizardStaff || [])
      : (spriteLibrary.weapons.wizardStaff || []);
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

  function drawArcherBow(attackProgress, facingAngle, attacking) {
    const bowFrames = (player && player.evolvedId === 'sniper')
      ? (spriteLibrary.weapons.sniperRifle || spriteLibrary.weapons.archerBow || [])
      : (spriteLibrary.weapons.archerBow || []);
    let bowFrameIndex = 0;
    if (attacking) {
      if (bowFrames.length >= 4) {
        if (attackProgress < 0.28) bowFrameIndex = 1;
        else if (attackProgress < 0.72) bowFrameIndex = 2;
        else bowFrameIndex = 3;
      } else if (bowFrames.length >= 3) {
        bowFrameIndex = attackProgress < 0.52 ? 1 : 2;
      } else {
        bowFrameIndex = 1;
      }
    }
    const bowSprite = bowFrames[bowFrameIndex] || bowFrames[bowFrames.length - 1] || bowFrames[0];
    const drawPull = attacking ? Math.sin(Math.min(1, attackProgress * 1.08) * Math.PI) : 0;
    const breathing = Math.sin(state.runTime * 7.5 + player.animSeed) * 0.025;
    const bowAngle = facingAngle + breathing + (attacking ? 0.04 + Math.sin(attackProgress * Math.PI) * 0.05 : 0);

    drawSpriteRotated(bowSprite, bowAngle, player.radius * 0.08 + drawPull * 1.5, 0, {
      scale: 1,
      anchorX: 0.42,
      anchorY: 0.5,
      flipY: player.facing.x < 0
    });

    const shaftLen = player.radius + 14 + drawPull * 9;
    ctx.strokeStyle = '#f3ffe3';
    ctx.lineWidth = attacking ? 3.1 : 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(player.facing.x * shaftLen, player.facing.y * shaftLen);
    ctx.stroke();

    ctx.fillStyle = attacking ? '#ebffcb' : '#d8f6b2';
    ctx.beginPath();
    ctx.arc(player.facing.x * shaftLen, player.facing.y * shaftLen, attacking ? 2.8 : 2.2, 0, Math.PI * 2);
    ctx.fill();

    if (attacking) {
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = '#e4ffd0';
      ctx.lineWidth = 3.7;
      ctx.beginPath();
      ctx.moveTo(player.facing.x * (player.radius + 8), player.facing.y * (player.radius + 8));
      ctx.lineTo(player.facing.x * (player.radius + 26), player.facing.y * (player.radius + 26));
      ctx.stroke();

      const tangentX = -player.facing.y;
      const tangentY = player.facing.x;
      ctx.globalAlpha = 0.42;
      ctx.strokeStyle = '#f7ffe9';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-tangentX * 5 - player.facing.x * 2, -tangentY * 5 - player.facing.y * 2);
      ctx.quadraticCurveTo(
        player.facing.x * (drawPull * 8),
        player.facing.y * (drawPull * 8),
        tangentX * 5 - player.facing.x * 2,
        tangentY * 5 - player.facing.y * 2
      );
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawGodRelic(attackProgress, facingAngle, attacking) {
    const pulse = Math.sin(state.runTime * 10 + player.animSeed) * 0.5 + 0.5;
    const orbitRadius = player.radius + 16 + pulse * 4;
    const orbitCount = 3;
    const spinDir = player.attackAnimAlt >= 0 ? 1 : -1;
    const spinBase = state.runTime * (2.3 + pulse * 0.8) * spinDir;
    const slashBoost = attacking ? (0.34 + Math.sin(attackProgress * Math.PI) * 0.58) : 0;

    for (let i = 0; i < orbitCount; i += 1) {
      const a = spinBase + i * (Math.PI * 2 / orbitCount);
      const ox = Math.cos(a) * orbitRadius;
      const oy = Math.sin(a) * (orbitRadius * 0.64);
      const bladeAngle = facingAngle + a * 0.32 + Math.PI * 0.5;
      const swordSprite = spriteLibrary.weapons.paladinOrbitSword || spriteLibrary.weapons.knightSword;
      drawSpriteRotated(swordSprite, bladeAngle, ox, oy, {
        scale: 1.22 + slashBoost * 0.24,
        anchorX: 0.14,
        anchorY: 0.5
      });

      ctx.globalAlpha = 0.3 + slashBoost * 0.2;
      ctx.strokeStyle = withAlpha('#ffe9a9', 0.92);
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(ox, oy, 7 + slashBoost * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const sigilR = player.radius + 22 + pulse * 5;
    ctx.globalAlpha = 0.26 + pulse * 0.1;
    ctx.strokeStyle = withAlpha('#fff2c5', 0.94);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, sigilR, state.runTime * 0.7, state.runTime * 0.7 + Math.PI * 1.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, sigilR * 0.64, -state.runTime * 0.9, -state.runTime * 0.9 + Math.PI * 1.28);
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (attacking) {
      ctx.globalAlpha = 0.38;
      ctx.strokeStyle = '#fff4ca';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(player.facing.x * (player.radius + 26), player.facing.y * (player.radius + 26));
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawDevAnimalFormOverlay(attackProgress, facingAngle, attacking) {
    if (!player || !player.devAnimalFormActive || !player.devAnimalFormId) return;
    const form = DEV_GOD_ANIMAL_FORMS.find((entry) => entry.id === player.devAnimalFormId);
    const color = form ? form.color : '#d8e3ff';
    const accent = form ? form.accent : '#ffffff';
    const pulse = 0.72 + Math.sin(state.runTime * 9 + player.animSeed) * 0.2;
    const radius = player.radius + 18 + pulse * 5;
    ctx.save();
    ctx.globalAlpha = 0.26;
    ctx.strokeStyle = withAlpha(color, 0.95);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    if (player.devAnimalFormId === 'serpent') {
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = withAlpha(accent, 0.86);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 8; i += 1) {
        const t = i / 8;
        const x = Math.cos(facingAngle) * (6 + t * 26);
        const y = Math.sin(facingAngle) * (6 + t * 26) + Math.sin(state.runTime * 8 + i * 0.8) * 2.6;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (player.devAnimalFormId === 'phoenix') {
      const wingSpan = 22 + Math.sin(state.runTime * 14) * 4;
      ctx.globalAlpha = 0.56;
      ctx.fillStyle = withAlpha(accent, 0.92);
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(-wingSpan, 8);
      ctx.lineTo(-8, 3);
      ctx.lineTo(0, 12);
      ctx.lineTo(8, 3);
      ctx.lineTo(wingSpan, 8);
      ctx.closePath();
      ctx.fill();
    } else if (player.devAnimalFormId === 'wolf') {
      const clawLen = attacking ? (16 + Math.sin(attackProgress * Math.PI) * 8) : 12;
      ctx.globalAlpha = 0.54;
      ctx.strokeStyle = withAlpha(accent, 0.94);
      ctx.lineWidth = 2.6;
      for (let i = -1; i <= 1; i += 1) {
        const offset = i * 0.22;
        const dirX = Math.cos(facingAngle + offset);
        const dirY = Math.sin(facingAngle + offset);
        ctx.beginPath();
        ctx.moveTo(dirX * 6, dirY * 6);
        ctx.lineTo(dirX * (6 + clawLen), dirY * (6 + clawLen));
        ctx.stroke();
      }
    } else {
      ctx.globalAlpha = 0.52;
      ctx.strokeStyle = withAlpha(accent, 0.94);
      ctx.lineWidth = 2.2;
      const lance = 30 + Math.sin(state.runTime * 16) * 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(facingAngle) * lance, Math.sin(facingAngle) * lance);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.66, state.runTime * 1.8, state.runTime * 1.8 + Math.PI * 1.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDragonFireCone(mouthX, mouthY, facingX, facingY, sideX, sideY, seed = 0) {
    const coneLength = 82;
    const rows = 18;
    const time = state.runTime;
    const palette = ['#fff9ee', '#ffe4b0', '#ffc06f', '#ff8d3f', '#e65424', '#7f2612'];

    for (let r = 0; r < rows; r += 1) {
      const t = (r + 1) / rows;
      const dist = 6 + t * coneLength;
      const halfWidth = 6 + t * 26;
      const cols = Math.max(3, Math.round(3 + t * 8));

      for (let c = -cols; c <= cols; c += 1) {
        const u = c / cols;
        const wave = Math.sin(time * 20 + r * 1.4 + c * 0.92 + seed * 23);
        const curl = Math.cos(time * 12 + r * 0.55 - c * 1.23 + seed * 11);
        const heat = (1 - t * 0.74) * 0.62 + (1 - Math.abs(u)) * 0.68 + wave * 0.08;
        if (heat < 0.2) continue;

        const lateral = u * halfWidth + (wave * 0.9 + curl * 0.6) * (1 + t * 1.3);
        const px = mouthX + facingX * dist + sideX * lateral;
        const py = mouthY + facingY * dist + sideY * lateral + curl * (0.5 + t * 1.1);

        let color = palette[5];
        if (heat > 1.02) color = palette[0];
        else if (heat > 0.9) color = palette[1];
        else if (heat > 0.75) color = palette[2];
        else if (heat > 0.58) color = palette[3];
        else if (heat > 0.42) color = palette[4];

        const size = t < 0.35 ? 2 : (t < 0.74 ? 3 : 2);
        const alpha = 0.82 - t * 0.28 + Math.max(0, wave) * 0.08;
        ctx.fillStyle = withAlpha(color, alpha);
        ctx.fillRect(
          Math.round(px - size / 2),
          Math.round(py - size / 2),
          size,
          size
        );
      }
    }

    for (let i = 0; i < 10; i += 1) {
      const t = i / 9;
      const dist = 6 + t * (coneLength * 0.58);
      const jitter = Math.sin(time * 24 + i * 1.9 + seed * 17) * 1.1;
      const px = mouthX + facingX * dist + sideX * jitter;
      const py = mouthY + facingY * dist + sideY * jitter;
      const size = t < 0.5 ? 3 : 2;
      ctx.fillStyle = t < 0.25 ? '#fffdf4' : (t < 0.55 ? '#ffe6b8' : '#ffc980');
      ctx.fillRect(
        Math.round(px - size / 2),
        Math.round(py - size / 2),
        size,
        size
      );
    }

    for (let i = 0; i < 4; i += 1) {
      const phase = time * 8 + i * 1.7 + seed * 3;
      const t = 0.35 + (Math.sin(phase) * 0.5 + 0.5) * 0.58;
      const dist = 10 + t * coneLength;
      const halfWidth = 6 + t * 26;
      const side = i % 2 === 0 ? -1 : 1;
      const arc = Math.sin(phase * 1.6) * 2.6;
      const px = mouthX + facingX * dist + sideX * (side * (halfWidth + 2 + arc));
      const py = mouthY + facingY * dist + sideY * (side * (halfWidth + 2 + arc));
      ctx.fillStyle = withAlpha(i < 2 ? '#ff8b3d' : '#e54822', 0.66);
      ctx.fillRect(Math.round(px - 1.5), Math.round(py - 1.5), 3, 3);
    }
  }

  function drawRebirthAuraLocal(evolvedId, options = {}) {
    if (!player || !evolvedId) return;
    const { dragonMounted = false, isArcaneDragon = false } = options;
    const t = state.runTime;
    const pulse = 1 + Math.sin(t * 6.8 + player.animSeed) * 0.08;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    if (evolvedId === 'paladin') {
      const radius = (player.radius + 30) * pulse;
      const glow = ctx.createRadialGradient(0, 0, player.radius * 0.6, 0, 0, radius * 1.45);
      glow.addColorStop(0, 'rgba(255, 242, 199, 0.26)');
      glow.addColorStop(0.7, 'rgba(255, 201, 138, 0.1)');
      glow.addColorStop(1, 'rgba(255, 201, 138, 0)');
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.58;
      ctx.strokeStyle = '#ffeec6';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -t * 110;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.globalAlpha = 0.44;
      ctx.strokeStyle = '#ffd28c';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 4; i += 1) {
        const angle = getPaladinOrbitAngle(i);
        const x = Math.cos(angle) * (radius - 5);
        const y = Math.sin(angle) * (radius - 5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      const orbitSword = spriteLibrary.weapons.paladinOrbitSword || spriteLibrary.weapons.knightSword;
      for (let i = 0; i < 4; i += 1) {
        const angle = getPaladinOrbitAngle(i);
        const ox = Math.cos(angle) * (radius - 1);
        const oy = Math.sin(angle) * (radius - 1);
        drawSpriteCentered(orbitSword, ox, oy, {
          scale: 1.22,
          rotate: angle,
          alpha: 0.88
        });
      }
    } else if (evolvedId === 'arcane_mage') {
      const hotTone = isArcaneDragon && !dragonMounted ? '#ffd0b0' : '#dce6ff';
      const coldTone = isArcaneDragon && !dragonMounted ? '#ff9f6d' : '#9ab1ff';
      const radius = (player.radius + 33) * pulse;
      const aura = ctx.createRadialGradient(0, 0, player.radius * 0.55, 0, 0, radius * 1.4);
      aura.addColorStop(0, withAlpha(hotTone, 0.24));
      aura.addColorStop(1, withAlpha(coldTone, 0));
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.36, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.56;
      ctx.strokeStyle = withAlpha(hotTone, 0.95);
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 8]);
      ctx.lineDashOffset = t * 95;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = withAlpha(coldTone, 0.95);
      ctx.lineWidth = 1.7;
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = -t * 130;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 8; i += 1) {
        const angle = t * 1.7 + (Math.PI * 2 * i) / 8;
        const r = radius * (0.68 + (i % 2) * 0.26);
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        ctx.fillStyle = i % 2 === 0 ? withAlpha(hotTone, 0.9) : withAlpha(coldTone, 0.9);
        drawDiamond(x, y, 3.4, 5.2);
        ctx.fill();
      }
    } else if (evolvedId === 'vampire') {
      const radius = (player.radius + 32) * pulse;
      const mist = ctx.createRadialGradient(0, 0, player.radius * 0.45, 0, 0, radius * 1.36);
      mist.addColorStop(0, 'rgba(255, 170, 198, 0.22)');
      mist.addColorStop(0.65, 'rgba(202, 69, 110, 0.1)');
      mist.addColorStop(1, 'rgba(202, 69, 110, 0)');
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = mist;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.56;
      ctx.strokeStyle = '#ffb6ca';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(0, 0, radius, t * 0.9, t * 0.9 + Math.PI * 1.28);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.72, -t * 1.2, -t * 1.2 + Math.PI * 1.22);
      ctx.stroke();

      for (let i = 0; i < 7; i += 1) {
        const angle = t * (2.2 + i * 0.06) + i * 0.95;
        const r = radius * (0.52 + (i % 3) * 0.17);
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        const w = 3 + (i % 2);
        ctx.fillStyle = i % 2 === 0 ? '#ffc2d6' : '#ff7d9f';
        ctx.fillRect(Math.round(x - w / 2), Math.round(y - w / 2), w, w);
      }
    } else if (evolvedId === 'sniper') {
      const radius = (player.radius + 36) * pulse;
      const lens = ctx.createRadialGradient(0, 0, player.radius * 0.45, 0, 0, radius * 1.4);
      lens.addColorStop(0, 'rgba(223, 255, 192, 0.2)');
      lens.addColorStop(0.6, 'rgba(177, 239, 150, 0.08)');
      lens.addColorStop(1, 'rgba(177, 239, 150, 0)');
      ctx.globalAlpha = 0.86;
      ctx.fillStyle = lens;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = '#e8ffd0';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
      ctx.stroke();

      const scanAngle = t * 1.9;
      const sx = Math.cos(scanAngle) * radius;
      const sy = Math.sin(scanAngle) * radius;
      ctx.globalAlpha = 0.42;
      ctx.strokeStyle = '#f3ffe8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.globalAlpha = 0.52;
      for (let i = 0; i < 4; i += 1) {
        const angle = i * Math.PI * 0.5;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        ctx.beginPath();
        ctx.moveTo(px * 0.84, py * 0.84);
        ctx.lineTo(px * 1.08, py * 1.08);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawPlayer() {
    if (!player) return;
    const evolvedId = player.evolvedId || '';
    const isPaladinForm = player.classId === 'knight' && evolvedId === 'paladin';
    const isWizardDragonRide = isWizardDragonRideActive(player);
    const isArcaneDragon = isArcaneDragonFormActive(player);
    const isBaseKnightShield = player.classId === 'knight' && evolvedId !== 'paladin' && player.knightMode === 'shield';
    const isBaseRogueGhost = player.classId === 'rogue' && evolvedId !== 'vampire' && player.rogueGhostActive;
    const dragonMounted = isWizardDragonRide || isArcaneDragon;
    const devBossFormActive = player.devGodMode && player.devBossFormActive && !!player.devBossFormTypeId;
    const devAnimalFormActive = player.devGodMode && player.devAnimalFormActive && !!player.devAnimalFormId;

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

    if (player.specialActiveTime > 0 || dragonMounted || isBaseRogueGhost || isBaseKnightShield || player.devGodMode) {
      const auraColor = player.devGodMode
        ? (devAnimalFormActive
          ? ((DEV_GOD_ANIMAL_FORMS.find((form) => form.id === player.devAnimalFormId) || {}).color || '#d9e3ff')
          : (devBossFormActive
            ? ((BOSS_TYPES[player.devBossFormTypeId] || {}).accent || '#e3e9ff')
            : '#ffe69c'))
        : dragonMounted
        ? (isArcaneDragon
          ? (player.dragonStreamKind === 'lightning' ? '#d3dcff' : '#ffbf98')
          : '#ffbf98')
        : isBaseRogueGhost
        ? '#e4f2ff'
        : isBaseKnightShield
        ? '#cfe8ff'
        : evolvedId === 'paladin'
        ? '#ffe8c0'
        : (evolvedId === 'arcane_mage'
          ? '#ffc39f'
          : (evolvedId === 'vampire'
            ? '#ffadbc'
            : (evolvedId === 'sniper'
              ? '#e8ffd3'
              : (player.classId === 'wizard'
                ? '#bccdff'
                : (player.classId === 'rogue' ? '#9dfedd' : (player.classId === 'archer' ? '#cff3b2' : '#ffe6b2'))))));
      ctx.globalAlpha = 0.2 + Math.sin(state.runTime * 9) * 0.06;
      ctx.strokeStyle = auraColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 14 + Math.sin(state.runTime * 8 + player.animSeed) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (evolvedId) {
      ctx.globalAlpha = 0.2 + Math.sin(state.runTime * 6.8 + player.animSeed) * 0.05;
      ctx.strokeStyle = withAlpha(player.color || '#d8e3ff', 0.95);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 18 + Math.sin(state.runTime * 8 + player.animSeed) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      drawRebirthAuraLocal(evolvedId, { dragonMounted, isArcaneDragon });
    }

    const activeBlessing = getActiveBossBlessing();
    if (activeBlessing) {
      const auraRadius = player.radius + 18 + Math.sin(state.runTime * 8.5 + player.animSeed) * 2.4;
      ctx.globalAlpha = 0.18 + Math.sin(state.runTime * 6.2) * 0.05;
      ctx.strokeStyle = withAlpha(activeBlessing.color || '#dbe6ff', 0.95);
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, 0, auraRadius, state.runTime * 0.8, state.runTime * 0.8 + Math.PI * 1.45);
      ctx.stroke();

      ctx.globalAlpha = 0.14;
      ctx.fillStyle = withAlpha(activeBlessing.color || '#dbe6ff', 0.34);
      ctx.beginPath();
      ctx.arc(0, 0, auraRadius * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const activeShiftAbility = getActiveBossAbility();
    if (activeShiftAbility && !isArcaneDragon) {
      const ready = (player.bossAbilityCooldown || 0) <= 0;
      const ringColor = activeShiftAbility.color || '#dfe7ff';
      const cooldownPct = ready ? 1 : clamp(1 - (player.bossAbilityCooldown / (activeShiftAbility.cooldown || 15)), 0, 1);
      const ringRadius = player.radius + 24 + Math.sin(state.runTime * 5.8 + player.animSeed) * 1.8;
      ctx.globalAlpha = ready ? 0.3 : 0.18;
      ctx.strokeStyle = withAlpha(ringColor, ready ? 0.95 : 0.72);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * cooldownPct);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (player.devGodMode) {
      const devAuraColor = devAnimalFormActive
        ? ((DEV_GOD_ANIMAL_FORMS.find((form) => form.id === player.devAnimalFormId) || {}).color || '#d9e3ff')
        : (devBossFormActive
          ? ((BOSS_TYPES[player.devBossFormTypeId] || {}).color || '#d7e0ff')
          : '#ffe89f');
      const pulse = 0.72 + Math.sin(state.runTime * 8 + player.animSeed) * 0.2;
      const ringRadius = player.radius + 24 + pulse * 5;
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = withAlpha(devAuraColor, 0.95);
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = withAlpha(lightenColor(devAuraColor, 0.25), 0.72);
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius * 0.68, 0, Math.PI * 2);
      ctx.fill();

      const starCount = 6;
      ctx.globalAlpha = 0.8;
      for (let i = 0; i < starCount; i += 1) {
        const a = state.runTime * (1.5 + i * 0.08) + i * (Math.PI * 2 / starCount);
        const r = player.radius + 18 + (i % 2) * 7;
        const sx = Math.cos(a) * r;
        const sy = Math.sin(a) * r;
        ctx.fillStyle = i % 2 === 0 ? '#ffe8a3' : '#fff9dd';
        ctx.fillRect(Math.round(sx - 1.5), Math.round(sy - 1.5), 3, 3);
      }
      ctx.globalAlpha = 1;
    }

    if (player.blocking) {
      ctx.strokeStyle = '#9ed9ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 12, 0, Math.PI * 2);
      ctx.stroke();
    }

    const evolvedSpriteKey = (!dragonMounted && evolvedId && spriteLibrary.players[evolvedId])
      ? evolvedId
      : '';
    const devAnimalSpriteId = devAnimalFormActive ? DEV_GOD_ANIMAL_SPRITE_MAP[player.devAnimalFormId] : null;
    const playerFrames = player.devGodMode
      ? (devAnimalSpriteId && spriteLibrary.bosses[devAnimalSpriteId]
        ? (spriteLibrary.bosses[devAnimalSpriteId] || spriteLibrary.players.god || spriteLibrary.players.knight || [])
        : (devBossFormActive
          ? (spriteLibrary.bosses[player.devBossFormTypeId] || spriteLibrary.players.god || spriteLibrary.players.knight || [])
          : (spriteLibrary.players.god || spriteLibrary.players.knight || [])))
      : (dragonMounted
        ? (spriteLibrary.players[isArcaneDragon ? 'arcaneDragon' : 'wizardDragon'] || [])
        : (isBaseRogueGhost
          ? (spriteLibrary.players.rogueGhost || spriteLibrary.players.rogue || [])
          : (evolvedSpriteKey
            ? (spriteLibrary.players[evolvedSpriteKey] || spriteLibrary.players[player.classId] || [])
            : (spriteLibrary.players[player.classId] || []))));
    let playerFrame = null;
    if (dragonMounted) {
      if (attacking && playerFrames.length >= 3) {
        playerFrame = playerFrames[2] || playerFrames[0];
      } else {
        playerFrame = playerFrames.length > 1
          ? (playerFrames[Math.floor(state.runTime * 8.5) % 2] || playerFrames[0])
          : playerFrames[0];
      }
    } else if (isBaseRogueGhost) {
      if (attacking && playerFrames.length >= 3) {
        const attackFrame = attackProgress < 0.62 ? 2 : 1;
        playerFrame = playerFrames[attackFrame] || playerFrames[2] || playerFrames[0];
      } else if (playerFrames.length >= 3) {
        playerFrame = playerFrames[Math.floor(state.runTime * 8.8 + player.animSeed * 0.14) % 3] || playerFrames[0];
      } else if (playerFrames.length > 1) {
        playerFrame = playerFrames[Math.floor(state.runTime * 8.8 + player.animSeed * 0.14) % 2] || playerFrames[0];
      } else {
        playerFrame = playerFrames[0];
      }
    } else if (player.devGodMode) {
      if (attacking && playerFrames.length >= 3) {
        playerFrame = playerFrames[2] || playerFrames[0];
      } else if (playerFrames.length > 1) {
        playerFrame = playerFrames[Math.floor(state.runTime * 7.8) % 2] || playerFrames[0];
      } else {
        playerFrame = playerFrames[0];
      }
    } else if (player.classId === 'archer') {
      if (attacking && playerFrames.length >= 5) {
        let attackFrame = 2;
        if (attackProgress >= 0.35 && attackProgress < 0.72) {
          attackFrame = 3;
        } else if (attackProgress >= 0.72) {
          attackFrame = 4;
        }
        playerFrame = playerFrames[attackFrame] || playerFrames[2] || playerFrames[0];
      } else if (attacking) {
        playerFrame = playerFrames[2] || playerFrames[0];
      } else {
        playerFrame = playerFrames.length > 1
          ? (playerFrames[Math.floor(state.runTime * 7.4) % 2] || playerFrames[0])
          : playerFrames[0];
      }
    } else {
      playerFrame = playerFrames[attacking ? 2 : (Math.floor(state.runTime * 8) % 2)] || playerFrames[0];
    }

    if (player.classId === 'archer' && attacking && !dragonMounted && !player.devGodMode) {
      const recoil = Math.sin(attackProgress * Math.PI) * 1.8;
      ctx.translate(-player.facing.x * recoil, -player.facing.y * recoil * 0.65);
    }
    const dragonSpriteRotation = dragonMounted ? (facingAngle + Math.PI * 0.5) : 0;
    if (isBaseRogueGhost) {
      ctx.globalAlpha = 0.86;
    }
    drawSpriteCentered(playerFrame, 0, 0, {
      scale: dragonMounted ? 1.12 : (devAnimalFormActive ? 1.26 : (devBossFormActive ? 1.34 : (player.devGodMode ? 1.1 : 1))),
      flipX: (dragonMounted || devBossFormActive || devAnimalFormActive) ? false : player.facing.x < -0.03,
      yOffset: (devBossFormActive || devAnimalFormActive) ? 4 : (player.devGodMode ? 2 : 3),
      rotate: (devBossFormActive || devAnimalFormActive) ? 0 : dragonSpriteRotation
    });
    if (isBaseRogueGhost) {
      ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i += 1) {
        const a = state.runTime * (1.8 + i * 0.2) + i * (Math.PI * 0.66);
        const r = player.radius + 8 + i * 4;
        const gx = Math.cos(a) * r * 0.55;
        const gy = Math.sin(a) * r * 0.4;
        ctx.fillStyle = withAlpha('#edf7ff', 0.52 - i * 0.1);
        ctx.fillRect(Math.round(gx - 2), Math.round(gy - 2), 4, 4);
      }
    }

    if (dragonMounted) {
      const flareColor = player.dragonStreamKind === 'lightning' ? '#d5defe' : '#ffb67f';
      const mouthX = player.facing.x * (player.radius + 9);
      const mouthY = player.facing.y * (player.radius + 9);
      const sideX = -player.facing.y;
      const sideY = player.facing.x;
      const dragonFireMode = player.dragonStreamKind !== 'lightning';
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = withAlpha(flareColor, 0.9);
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 18 + Math.sin(state.runTime * 10 + player.animSeed) * 1.8, 0, Math.PI * 2);
      ctx.stroke();

      const pulse = 0.78 + Math.sin(state.runTime * 13 + player.animSeed) * 0.15;
      ctx.globalAlpha = 0.26 + pulse * 0.14;
      ctx.fillStyle = withAlpha(flareColor, dragonFireMode ? 0.72 : 0.64);
      ctx.fillRect(Math.round(mouthX - 2), Math.round(mouthY - 2), 4, 4);
      ctx.fillRect(Math.round(mouthX + sideX * 2 - 1), Math.round(mouthY + sideY * 2 - 1), 2, 2);
      ctx.fillRect(Math.round(mouthX - sideX * 2 - 1), Math.round(mouthY - sideY * 2 - 1), 2, 2);

      if (player.dragonStreamVisualTime > 0) {
        const streamTheme = player.dragonStreamKind === 'lightning' ? 'dragonLightning' : 'dragonFire';
        const streamFrames = spriteLibrary.projectiles[streamTheme] || [];
        if (streamFrames.length) {
          const streamFrame = streamFrames[Math.floor(state.runTime * 16) % streamFrames.length] || streamFrames[0];
          const angle = Math.atan2(player.facing.y, player.facing.x);
          const lightningMode = player.dragonStreamKind === 'lightning';
          if (lightningMode) {
            const segments = 6;
            for (let i = 0; i < segments; i += 1) {
              const t = i / Math.max(1, segments - 1);
              const dist = 12 + i * 16;
              const width = 2.8;
              const lateral = (Math.random() - 0.5) * width;
              const sx = mouthX + player.facing.x * dist + sideX * lateral;
              const sy = mouthY + player.facing.y * dist + sideY * lateral;
              const size = 0.9 - t * 0.32;
              const drawW = streamFrame.width * size;
              const drawH = streamFrame.height * size;
              ctx.save();
              ctx.translate(sx, sy);
              ctx.rotate(angle + Math.PI * 0.5);
              ctx.globalAlpha = 0.5 - t * 0.18;
              ctx.drawImage(streamFrame, -drawW / 2, -drawH / 2, drawW, drawH);
              ctx.restore();
            }
          } else {
            drawDragonFireCone(
              mouthX,
              mouthY,
              player.facing.x,
              player.facing.y,
              sideX,
              sideY,
              player.animSeed
            );
          }
        }
      }
      ctx.globalAlpha = 1;
    } else if (player.devGodMode && devAnimalFormActive) {
      drawDevAnimalFormOverlay(attackProgress, facingAngle, attacking);
    } else if (player.devGodMode && !devBossFormActive) {
      drawGodRelic(attackProgress, facingAngle, attacking);
    } else if (player.classId === 'knight') {
      if (isBaseKnightShield) {
        const shieldBob = Math.sin(state.runTime * 9 + player.animSeed) * 0.9;
        const flowActive = (player.knightFlowActiveTime || 0) > 0;
        const rushActive = (player.knightRushTime || 0) > 0;
        const pulse = Math.sin(state.runTime * 10 + player.animSeed) * 0.5;
        const shieldX = player.radius * 0.52;
        const shieldW = 18 + pulse;
        const shieldH = 23 + pulse * 0.8;
        ctx.save();
        ctx.rotate(facingAngle);
        if (rushActive) {
          const trailAlpha = 0.34 + Math.sin(state.runTime * 18) * 0.08;
          ctx.globalAlpha = trailAlpha;
          ctx.fillStyle = '#b8e4ff';
          for (let i = 0; i < 4; i += 1) {
            const tx = shieldX - 8 - i * 8;
            const tw = 8 + i * 2;
            const th = 4 + i;
            ctx.fillRect(tx - tw * 0.5, shieldBob - th * 0.5, tw, th);
          }
          ctx.globalAlpha = 1;
        }

        ctx.fillStyle = '#6fa0c5';
        ctx.beginPath();
        ctx.moveTo(shieldX - shieldW * 0.44, shieldBob - shieldH * 0.5);
        ctx.lineTo(shieldX + shieldW * 0.42, shieldBob - shieldH * 0.42);
        ctx.lineTo(shieldX + shieldW * 0.5, shieldBob + shieldH * 0.1);
        ctx.lineTo(shieldX, shieldBob + shieldH * 0.58);
        ctx.lineTo(shieldX - shieldW * 0.48, shieldBob + shieldH * 0.14);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#a7d8f8';
        ctx.beginPath();
        ctx.moveTo(shieldX - shieldW * 0.3, shieldBob - shieldH * 0.38);
        ctx.lineTo(shieldX + shieldW * 0.3, shieldBob - shieldH * 0.32);
        ctx.lineTo(shieldX + shieldW * 0.34, shieldBob + shieldH * 0.06);
        ctx.lineTo(shieldX, shieldBob + shieldH * 0.42);
        ctx.lineTo(shieldX - shieldW * 0.34, shieldBob + shieldH * 0.08);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#eaf7ff';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.fillStyle = '#dff2ff';
        ctx.fillRect(shieldX - 1.2, shieldBob - shieldH * 0.24, 2.4, shieldH * 0.44);
        ctx.fillRect(shieldX - shieldW * 0.16, shieldBob - 1.2, shieldW * 0.32, 2.4);

        ctx.fillStyle = '#f8fdff';
        ctx.fillRect(shieldX - shieldW * 0.2, shieldBob - shieldH * 0.28, 2, 2);
        ctx.fillRect(shieldX + shieldW * 0.14, shieldBob - shieldH * 0.2, 2, 2);
        ctx.fillRect(shieldX - shieldW * 0.18, shieldBob + shieldH * 0.04, 2, 2);
        ctx.fillRect(shieldX + shieldW * 0.12, shieldBob + shieldH * 0.12, 2, 2);

        if (flowActive) {
          const stored = Math.max(0, player.knightFlowStoredDamage || 0);
          const charge = clamp(stored / 260, 0, 1);
          const waveR = player.radius + 12 + charge * 12 + Math.sin(state.runTime * 13) * (2 + charge * 2);
          ctx.globalAlpha = 0.18 + charge * 0.24;
          ctx.fillStyle = withAlpha('#dff3ff', 0.52);
          ctx.beginPath();
          ctx.arc(0, 0, waveR * 0.84, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 1;
          ctx.strokeStyle = withAlpha('#d8f2ff', 0.9);
          ctx.lineWidth = 2.4 + charge * 1.8;
          ctx.beginPath();
          ctx.arc(0, 0, waveR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = withAlpha('#9fd8ff', 0.7 + charge * 0.2);
          ctx.lineWidth = 1.6 + charge * 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, waveR + 8 + Math.sin(state.runTime * 10) * 2, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = withAlpha('#a8dfff', 0.78);
          ctx.lineWidth = 1.8;
          const runeCount = 3 + Math.floor(charge * 4);
          for (let i = 0; i < runeCount; i += 1) {
            const a = state.runTime * (2.2 + charge) + i * (Math.PI * 2 / runeCount);
            const rx = Math.cos(a) * (player.radius + 16 + charge * 8);
            const ry = Math.sin(a) * (player.radius + 16 + charge * 8);
            ctx.beginPath();
            ctx.moveTo(rx, ry - 3);
            ctx.lineTo(rx + 3, ry);
            ctx.lineTo(rx, ry + 3);
            ctx.lineTo(rx - 3, ry);
            ctx.closePath();
            ctx.stroke();
          }

          ctx.globalAlpha = 0.58 + charge * 0.28;
          ctx.fillStyle = '#f3fbff';
          for (let i = 0; i < 5; i += 1) {
            const a = state.runTime * (3 + i * 0.22) + i * (Math.PI * 0.4);
            const r = player.radius + 20 + charge * 12;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * (r * 0.66);
            ctx.fillRect(Math.round(px - 1.5), Math.round(py - 1.5), 3, 3);
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      } else if (!isPaladinForm) {
        drawKnightSword(attackProgress, facingAngle, attacking);
      }
    } else if (player.classId === 'rogue') {
      if (isBaseRogueGhost) {
        const swirl = state.runTime * 9;
        for (let i = 0; i < 6; i += 1) {
          const t = i / 6;
          const a = swirl + t * Math.PI * 2;
          const r = player.radius + 10 + Math.sin(swirl * 0.6 + i) * 2;
          const sx = Math.cos(a) * r;
          const sy = Math.sin(a) * (r * 0.58);
          ctx.fillStyle = withAlpha(i % 2 === 0 ? '#f6fbff' : '#dff0ff', 0.6 - t * 0.3);
          ctx.fillRect(Math.round(sx - 1.5), Math.round(sy - 1.5), 3, 3);
        }
      } else {
        drawRogueDaggers(attackProgress, facingAngle, attacking);
      }
    } else if (player.classId === 'archer') {
      drawArcherBow(attackProgress, facingAngle, attacking);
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
    if (enemy.spiritSlave) {
      const glowPulse = Math.sin(state.runTime * 9 + enemy.animSeed * 1.2);
      const glowRadius = enemy.radius + 10 + glowPulse * 1.8;
      const slaveAura = ctx.createRadialGradient(
        enemy.x,
        enemy.y + pulse,
        enemy.radius * 0.35,
        enemy.x,
        enemy.y + pulse,
        glowRadius + 18
      );
      slaveAura.addColorStop(0, withAlpha('#f7fcff', 0.4));
      slaveAura.addColorStop(0.5, withAlpha('#d6eaff', 0.24));
      slaveAura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = slaveAura;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y + pulse, glowRadius + 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.globalAlpha = 0.45 + glowPulse * 0.1;
      ctx.strokeStyle = '#f4fbff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y + pulse, glowRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.34 + glowPulse * 0.06;
      ctx.strokeStyle = '#cfe3ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y + pulse, glowRadius + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(enemy.x, enemy.y + pulse + enemy.radius + 6, enemy.radius + 5, enemy.radius * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();

    const enemyFrames = enemy.spiritSlave
      ? (spriteLibrary.players.rogueGhost || spriteLibrary.players.rogue || [])
      : (spriteLibrary.enemies[enemy.typeId] || []);
    const frameIndex = enemyFrames.length > 1 ? (Math.floor(state.runTime * 7 + enemy.animSeed) % enemyFrames.length) : 0;
    const enemySprite = enemyFrames[frameIndex] || enemyFrames[0];
    const spiritScale = enemySprite ? clamp((enemy.radius * 2.7) / Math.max(1, enemySprite.width), 0.58, 1.18) : 1;
    const spriteScale = enemy.spiritSlave ? spiritScale : (enemy.elite ? 1.04 : 1);
    drawSpriteCentered(enemySprite, enemy.x, enemy.y + pulse, {
      scale: spriteScale,
      flipX: enemy.facingX < -0.08
    });

    if (enemy.spiritSlave) {
      ctx.save();
      for (let i = 0; i < 5; i += 1) {
        const angle = state.runTime * (1.8 + i * 0.13) + i * (Math.PI * 0.4) + enemy.animSeed * 0.07;
        const radius = enemy.radius + 8 + (i % 2) * 2;
        const orbX = enemy.x + Math.cos(angle) * radius;
        const orbY = enemy.y + pulse + Math.sin(angle) * (enemy.radius * 0.62 + 4);
        const size = i % 2 === 0 ? 3 : 2;
        ctx.fillStyle = withAlpha(i % 2 === 0 ? '#ffffff' : '#d9ebff', 0.86 - i * 0.1);
        ctx.fillRect(Math.round(orbX - size / 2), Math.round(orbY - size / 2), size, size);
      }
      ctx.restore();
    }

    if (enemy.hitFlash > 0 && enemySprite) {
      const w = enemySprite.width * spriteScale;
      const h = enemySprite.height * spriteScale;
      ctx.save();
      ctx.globalAlpha = Math.min(0.75, enemy.hitFlash / 0.12);
      ctx.fillStyle = enemy.spiritSlave ? '#eaf5ff' : '#ffffff';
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

    if ((enemy.rootTime || 0) > 0) {
      const rootAlpha = clamp(enemy.rootTime / 0.75, 0.2, 1);
      ctx.save();
      ctx.globalAlpha = rootAlpha * 0.75;
      ctx.strokeStyle = '#c7f3ad';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y + pulse + enemy.radius * 0.5, enemy.radius + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (enemy.spiritSlave) {
      ctx.save();
      const crestPulse = 0.7 + Math.sin(state.runTime * 10 + enemy.animSeed * 0.5) * 0.2;
      ctx.globalAlpha = crestPulse;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(enemy.x - 2, enemy.y - enemy.radius - 9, 4, 4);
      ctx.fillStyle = '#d6ebff';
      ctx.fillRect(enemy.x - 4, enemy.y - enemy.radius - 7, 3, 3);
      ctx.fillRect(enemy.x + 1, enemy.y - enemy.radius - 7, 3, 3);
      ctx.restore();
    }

    if (enemy.hp < enemy.maxHp) {
      drawHealthBar(
        enemy.x,
        enemy.y - enemy.radius - 12,
        enemy.radius * 1.8,
        5,
        enemy.hp / enemy.maxHp,
        enemy.spiritSlave ? '#d7ecff' : '#ff7d93'
      );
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
      const chargeGlow = ctx.createRadialGradient(
        boss.x,
        boss.y + pulse,
        boss.radius * 0.2,
        boss.x,
        boss.y + pulse,
        boss.radius + 44
      );
      chargeGlow.addColorStop(0, withAlpha(boss.accent || '#ffd0b0', 0.22));
      chargeGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = chargeGlow;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = boss.accent || '#ffd0b0';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 14 + Math.sin(state.runTime * 10) * 2, 0, Math.PI * 2);
      ctx.stroke();

      const windupPulse = 1 + Math.sin(state.runTime * 14 + boss.animSeed) * 0.08;
      ctx.save();
      ctx.translate(boss.x, boss.y + pulse);
      ctx.rotate(state.runTime * 1.8 + boss.animSeed * 0.06);
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = withAlpha(boss.accent || '#ffd0b0', 0.92);
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 3; i += 1) {
        const r = (boss.radius + 20 + i * 9) * windupPulse;
        drawDiamond(0, 0, r * 0.18, r * 0.18);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (boss.stunTime > 0) {
      ctx.strokeStyle = '#9fd4ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, boss.radius + 16 + Math.sin(state.runTime * 14) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    const bossFrames = spriteLibrary.bosses[boss.typeId] || [];
    if (!bossFrames.length) {
      drawBossSignatureModel(boss, pulse, state.runTime);
      drawBossUniqueEffects(boss, pulse, state.runTime);
    } else {
      ctx.save();
      ctx.globalAlpha = 0.2 + (boss.enraged ? 0.08 : 0);
      ctx.strokeStyle = withAlpha(boss.accent, 0.78);
      ctx.lineWidth = 2.2;
      const auraRadius = boss.radius + 22 + Math.sin(state.runTime * 2.8 + boss.animSeed) * 3;
      ctx.beginPath();
      ctx.arc(boss.x, boss.y + pulse, auraRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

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
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(7, 10, 18, 0.6)';
    ctx.strokeText(`${boss.name}  |  Round ${state.bossRound}`, world.width / 2, 16);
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
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = 'rgba(7, 10, 18, 0.58)';
    ctx.strokeText(`${Math.max(0, Math.ceil(boss.hp)).toLocaleString()} HP  |  ${actionLabel}`, world.width / 2, 46);
    ctx.fillText(`${Math.max(0, Math.ceil(boss.hp)).toLocaleString()} HP  |  ${actionLabel}`, world.width / 2, 46);
  }

  function getProjectileVisualTheme(projectile) {
    const type = String(projectile.type || '');
    if (projectile.owner === 'player') {
      if (/rogue-ghost-orb/i.test(type)) return 'rogueGhost';
      if (/dragon-lightning-stream/i.test(type)) return 'dragonLightning';
      if (/dragon-fire-stream/i.test(type)) return 'dragonFire';
      if (/paladin|holy-judgement/i.test(type)) return 'solar';
      if (/sniper|ricochet/i.test(type)) return 'archerCharged';
      if (/vampire|blood|bat/i.test(type)) return 'blood';
      if (/arcane-mage|ghost/i.test(type)) return 'arcane';
      if (/archer-charged-arrow/i.test(type)) return 'archerCharged';
      if (/archer-arrow/i.test(type)) return 'archerArrow';
      if (/shift-/i.test(type)) {
        if (/void|time|lunar|umbral/i.test(type)) return 'void';
        if (/thorn|acid|venom/i.test(type)) return 'venom';
        if (/anvil|bastion|iron/i.test(type)) return 'metal';
        if (/bone|catacomb/i.test(type)) return 'bone';
        if (/prism|glyph/i.test(type)) return 'arcane';
        if (/helios|solar|forge|magma/i.test(type)) return 'solar';
      }
      if (player && player.classId === 'wizard') return 'arcane';
      if (player && player.classId === 'rogue') return 'venom';
      return 'hero';
    }
    if (/void|event|umbral|lunar|chrono|time/i.test(type)) return 'void';
    if (/thorn|venom|acid|spore|toxin|hydra|bramble/i.test(type)) return 'venom';
    if (/ion|storm|volt|thunder|lightning|chain/i.test(type)) return 'storm';
    if (/forge|ember|magma|helios|sun|flare|lava|solar/i.test(type)) return 'solar';
    if (/rune|glyph|prism|crystal|arcane|beam/i.test(type)) return 'arcane';
    if (/blood|sanguine|hem|tithe/i.test(type)) return 'blood';
    if (/sand|dune|burrow/i.test(type)) return 'sand';
    if (/bone|grave|catacomb|ossuary|marrow/i.test(type)) return 'bone';
    if (/iron|warden|rail|scrap|bastion|tyrant|anvil|shrapnel/i.test(type)) return 'metal';
    return 'enemy';
  }

  function drawProjectiles() {
    projectiles.forEach((projectile) => {
      const alpha = clamp(projectile.life / projectile.maxLife, 0.16, 1);
      const angle = Math.atan2(projectile.vy, projectile.vx);
      const speed = Math.hypot(projectile.vx, projectile.vy);
      const isDragonStream = projectile.visualOnly && /dragon-(fire|lightning)-stream/i.test(String(projectile.type || ''));
      const isDragonFire = isDragonStream && /dragon-fire-stream/i.test(String(projectile.type || ''));
      const isRogueGhostOrb = /rogue-ghost-orb/i.test(String(projectile.type || ''));
      const trailLength = isDragonStream
        ? clamp(speed * 0.012, projectile.radius * 0.8, projectile.radius * 2.1)
        : clamp(speed * 0.045, projectile.radius * 2.8, projectile.radius * 9.2);
      const tx = projectile.x - Math.cos(angle) * trailLength;
      const ty = projectile.y - Math.sin(angle) * trailLength;
      const theme = getProjectileVisualTheme(projectile);
      const projectileFrames = spriteLibrary.projectiles[theme] || spriteLibrary.projectiles.enemy || [];
      const frameIndex = projectileFrames.length > 1
        ? (Math.floor(state.runTime * (projectile.owner === 'enemy' ? 11 : 14) + projectile.id * 0.37) % projectileFrames.length)
        : 0;
      const projectileSprite = projectileFrames[frameIndex] || projectileFrames[0];
      const spriteScale = clamp(projectile.radius / 6, 0.7, 1.9);

      if (isDragonStream) {
        if (isDragonFire) {
          // Fire cone is rendered in drawPlayer for a cleaner continuous effect.
          return;
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.globalCompositeOperation = 'source-over';
        if (projectileSprite) {
          const drawW = projectileSprite.width * (isDragonFire ? spriteScale * 1.06 : spriteScale * 0.92);
          const drawH = projectileSprite.height * (isDragonFire ? spriteScale * 1.14 : spriteScale * 0.96);
          ctx.translate(projectile.x, projectile.y);
          ctx.rotate(angle + Math.PI * 0.5);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(projectileSprite, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.rotate(-(angle + Math.PI * 0.5));
          ctx.translate(-projectile.x, -projectile.y);
        }

        const chunkSize = Math.max(2, Math.round(projectile.radius * 0.52));
        ctx.fillStyle = withAlpha(projectile.color, 0.95);
        ctx.fillRect(
          Math.round(projectile.x - chunkSize * 0.5),
          Math.round(projectile.y - chunkSize * 0.5),
          chunkSize,
          chunkSize
        );
        ctx.fillStyle = withAlpha(projectile.accent, 0.82);
        const inner = Math.max(1, Math.round(chunkSize * 0.52));
        ctx.fillRect(
          Math.round(projectile.x - inner * 0.5 + 1),
          Math.round(projectile.y - inner * 0.5),
          inner,
          inner
        );
        ctx.restore();
        return;
      }

      ctx.save();
      ctx.globalAlpha = alpha * 0.95;
      ctx.globalCompositeOperation = 'lighter';
      const trail = ctx.createLinearGradient(projectile.x, projectile.y, tx, ty);
      trail.addColorStop(0, withAlpha(projectile.color, isRogueGhostOrb ? 0.86 : 0.7));
      trail.addColorStop(1, withAlpha(projectile.accent, isRogueGhostOrb ? 0.08 : 0.02));
      ctx.strokeStyle = trail;
      ctx.lineWidth = projectile.radius * (isRogueGhostOrb ? 1.82 : 1.5);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(projectile.x, projectile.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      const glow = ctx.createRadialGradient(
        projectile.x,
        projectile.y,
        1,
        projectile.x,
        projectile.y,
        projectile.radius * (isRogueGhostOrb ? 4.4 : 3.2)
      );
      glow.addColorStop(0, projectile.accent);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, projectile.radius * (isRogueGhostOrb ? 4.2 : 3.2), 0, Math.PI * 2);
      ctx.fill();

      if (isRogueGhostOrb) {
        const spin = state.runTime * 9 + projectile.id * 0.35;
        for (let i = 0; i < 4; i += 1) {
          const a = spin + i * (Math.PI * 0.5);
          const r = projectile.radius + 5 + Math.sin(spin * 0.8 + i) * 1.4;
          const wx = projectile.x + Math.cos(a) * r;
          const wy = projectile.y + Math.sin(a) * r;
          const s = i % 2 === 0 ? 3 : 2;
          ctx.fillStyle = withAlpha(i % 2 === 0 ? '#ffffff' : '#ccecff', 0.8 - i * 0.1);
          ctx.fillRect(Math.round(wx - s / 2), Math.round(wy - s / 2), s, s);
        }
      }

      if (projectileSprite) {
        const drawW = projectileSprite.width * spriteScale;
        const drawH = projectileSprite.height * spriteScale;
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(angle + Math.PI * 0.5);
        ctx.imageSmoothingEnabled = false;
        ctx.globalAlpha = alpha;
        ctx.drawImage(projectileSprite, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      ctx.globalAlpha = alpha * 0.9;
      ctx.fillStyle = withAlpha(projectile.color, 0.95);
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, Math.max(1.5, projectile.radius * 0.66), 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha * 0.8;
      ctx.fillStyle = withAlpha(projectile.accent, 0.94);
      ctx.beginPath();
      ctx.arc(
        projectile.x + Math.cos(angle + Math.PI * 0.5) * projectile.radius * 0.25,
        projectile.y + Math.sin(angle + Math.PI * 0.5) * projectile.radius * 0.25,
        Math.max(1.2, projectile.radius * 0.28),
        0,
        Math.PI * 2
      );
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

  function drawArcherSnares() {
    if (!archerSnares.length) return;
    const t = state.runTime;
    archerSnares.forEach((snare, index) => {
      const alpha = clamp(snare.life / snare.maxLife, 0.16, 1);
      const pulse = 1 + Math.sin(t * 7 + index * 0.9) * 0.08;
      ctx.save();
      ctx.globalAlpha = alpha * 0.5;
      ctx.strokeStyle = '#bfeea0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(snare.x, snare.y, snare.radius * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = alpha * 0.25;
      ctx.fillStyle = '#8abf72';
      ctx.beginPath();
      ctx.arc(snare.x, snare.y, snare.radius * 0.74, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha * 0.7;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -t * 85;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(snare.x, snare.y, snare.radius * (0.58 + Math.sin(t * 6 + index) * 0.05), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    });
  }

  function drawArcherRainZone() {
    if (!player || player.classId !== 'archer' || player.evolvedId === 'sniper' || player.specialActiveTime <= 0) return;
    const zoneX = player.archerRainX || player.x;
    const zoneY = player.archerRainY || player.y;
    const radius = Math.max(90, player.archerRainRadius || 130);
    const alpha = clamp(player.specialActiveTime / 3.1, 0.24, 1);
    const spin = player.specialAux || 0;
    const pulse = 1 + Math.sin(state.runTime * 9.5 + player.animSeed) * 0.07;

    ctx.save();
    const fill = ctx.createRadialGradient(zoneX, zoneY, radius * 0.18, zoneX, zoneY, radius * 1.08);
    fill.addColorStop(0, withAlpha('#d9f8b9', 0.2 * alpha));
    fill.addColorStop(1, withAlpha('#d9f8b9', 0));
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(zoneX, zoneY, radius * 1.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.78 * alpha;
    ctx.strokeStyle = '#e8ffd2';
    ctx.lineWidth = 2.8;
    ctx.setLineDash([14, 8]);
    ctx.lineDashOffset = -state.runTime * 110;
    ctx.beginPath();
    ctx.arc(zoneX, zoneY, radius * pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 0.52 * alpha;
    ctx.strokeStyle = '#c6ec9f';
    ctx.lineWidth = 1.9;
    ctx.setLineDash([6, 7]);
    ctx.lineDashOffset = state.runTime * 95;
    ctx.beginPath();
    ctx.arc(zoneX, zoneY, radius * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.globalAlpha = 0.42 * alpha;
    ctx.strokeStyle = '#dff7bf';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 10; i += 1) {
      const lane = spin * 1.4 + i * 0.73;
      const laneDist = radius * (0.24 + ((Math.sin(lane * 1.8 + i * 0.9) + 1) * 0.5) * 0.66);
      const lx = zoneX + Math.cos(lane) * laneDist;
      const ly = zoneY + Math.sin(lane) * laneDist;
      ctx.beginPath();
      ctx.moveTo(lx + 2, ly - 18);
      ctx.lineTo(lx - 2, ly + 14);
      ctx.stroke();
    }

    const arrowCount = 6;
    for (let i = 0; i < arrowCount; i += 1) {
      const angle = spin + (Math.PI * 2 * i) / arrowCount;
      const dist = radius * (0.56 + Math.sin(state.runTime * 3 + i * 0.8) * 0.06);
      const ax = zoneX + Math.cos(angle) * dist;
      const ay = zoneY + Math.sin(angle) * dist;
      const heading = angle + Math.PI * 0.5;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(heading);
      ctx.globalAlpha = (0.5 + Math.sin(state.runTime * 8 + i) * 0.14) * alpha;
      ctx.strokeStyle = '#eaffd2';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.lineTo(0, -6);
      ctx.stroke();
      ctx.fillStyle = '#f8ffe9';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(4, -4);
      ctx.lineTo(-4, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#bfe98c';
      ctx.fillRect(-1.3, 2, 2.6, 6);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawParticles() {
    particles.forEach((particle) => {
      const alpha = clamp(particle.life / 0.4, 0, 1);
      const speed = Math.hypot(particle.vx || 0, particle.vy || 0);
      const stretch = clamp(speed * 0.01, 0, 6);
      const angle = Math.atan2(particle.vy || 0, particle.vx || 0);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.globalCompositeOperation = 'lighter';
      const glow = ctx.createRadialGradient(
        particle.x,
        particle.y,
        0.5,
        particle.x,
        particle.y,
        Math.max(2, particle.size * 2.8 + stretch * 0.6)
      );
      glow.addColorStop(0, withAlpha(particle.color || '#ffffff', 0.72));
      glow.addColorStop(1, withAlpha(particle.color || '#ffffff', 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, Math.max(1.8, particle.size * 2.2), 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha * 0.9;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();

      if (stretch > 1.2) {
        ctx.globalAlpha = alpha * 0.6;
        ctx.strokeStyle = withAlpha(particle.color || '#ffffff', 0.8);
        ctx.lineWidth = Math.max(1, particle.size * 0.9);
        ctx.beginPath();
        ctx.moveTo(
          particle.x - Math.cos(angle) * stretch,
          particle.y - Math.sin(angle) * stretch
        );
        ctx.lineTo(
          particle.x + Math.cos(angle) * stretch * 0.4,
          particle.y + Math.sin(angle) * stretch * 0.4
        );
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawEffects() {
    telegraphs.forEach((telegraph) => {
      const alpha = clamp(telegraph.life / telegraph.maxLife, 0, 1);
      ctx.save();
      if (telegraph.kind === 'line') {
        const dx = (telegraph.x2 || telegraph.x) - telegraph.x;
        const dy = (telegraph.y2 || telegraph.y) - telegraph.y;
        const ang = Math.atan2(dy, dx);
        const len = Math.hypot(dx, dy) || 1;
        const px = telegraph.x + dx * (1 - alpha);
        const py = telegraph.y + dy * (1 - alpha);

        ctx.globalAlpha = alpha * 0.24;
        ctx.strokeStyle = telegraph.color;
        ctx.lineWidth = telegraph.lineWidth + 4;
        ctx.beginPath();
        ctx.moveTo(telegraph.x, telegraph.y);
        ctx.lineTo(telegraph.x2, telegraph.y2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.86;
        ctx.strokeStyle = telegraph.color;
        ctx.lineWidth = telegraph.lineWidth;
        ctx.setLineDash([18, 11]);
        ctx.lineDashOffset = -state.runTime * 125;
        ctx.beginPath();
        ctx.moveTo(telegraph.x, telegraph.y);
        ctx.lineTo(telegraph.x2, telegraph.y2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.globalAlpha = alpha * 0.8;
        ctx.fillStyle = telegraph.color;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(2.2, telegraph.lineWidth * 0.75), 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha * 0.95;
        ctx.beginPath();
        ctx.moveTo(telegraph.x2, telegraph.y2);
        ctx.lineTo(telegraph.x2 - Math.cos(ang - 0.45) * Math.min(18, len * 0.14), telegraph.y2 - Math.sin(ang - 0.45) * Math.min(18, len * 0.14));
        ctx.lineTo(telegraph.x2 - Math.cos(ang + 0.45) * Math.min(18, len * 0.14), telegraph.y2 - Math.sin(ang + 0.45) * Math.min(18, len * 0.14));
        ctx.closePath();
        ctx.fillStyle = withAlpha(telegraph.color, 0.82);
        ctx.fill();
      } else {
        const radius = telegraph.radius || 0;
        const pulse = 1 + Math.sin(state.runTime * 8 + telegraph.x * 0.02 + telegraph.y * 0.01) * 0.06;
        const grad = ctx.createRadialGradient(telegraph.x, telegraph.y, radius * 0.25, telegraph.x, telegraph.y, radius * 1.05);
        grad.addColorStop(0, withAlpha(telegraph.color, 0.3 * alpha));
        grad.addColorStop(1, withAlpha(telegraph.color, 0));
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(telegraph.x, telegraph.y, radius * 1.06, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha * 0.86;
        ctx.strokeStyle = telegraph.color;
        ctx.lineWidth = telegraph.lineWidth;
        ctx.beginPath();
        ctx.arc(telegraph.x, telegraph.y, radius * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.7;
        ctx.setLineDash([8, 7]);
        ctx.lineDashOffset = -state.runTime * 90;
        ctx.lineWidth = Math.max(1.5, telegraph.lineWidth * 0.72);
        ctx.beginPath();
        ctx.arc(telegraph.x, telegraph.y, radius * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const segments = 8;
        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = withAlpha(telegraph.color, 0.95);
        ctx.lineWidth = Math.max(1, telegraph.lineWidth * 0.6);
        for (let i = 0; i < segments; i += 1) {
          const base = (Math.PI * 2 * i) / segments + state.runTime * 0.8;
          ctx.beginPath();
          ctx.arc(telegraph.x, telegraph.y, radius * 0.92, base, base + 0.22);
          ctx.stroke();
        }
      }
      ctx.restore();
    });

    effects.forEach((effect) => {
      const alpha = clamp(effect.life / effect.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha * 0.7;
      ctx.strokeStyle = withAlpha(effect.color, 0.95);
      ctx.lineWidth = effect.lineWidth + 1;
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = alpha * 0.24;
      const bloom = ctx.createRadialGradient(
        effect.x,
        effect.y,
        effect.radius * 0.2,
        effect.x,
        effect.y,
        effect.radius * 1.14
      );
      bloom.addColorStop(0, withAlpha(effect.color, 0.5));
      bloom.addColorStop(1, withAlpha(effect.color, 0));
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, effect.radius * 1.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    floatingTexts.forEach((text) => {
      const alpha = clamp(text.life / text.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = 'rgba(10, 14, 22, 0.62)';
      ctx.lineWidth = Math.max(1.2, text.fontSize * 0.1);
      ctx.fillStyle = text.color;
      ctx.font = `700 ${text.fontSize}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeText(text.text, text.x, text.y);
      ctx.fillText(text.text, text.x, text.y);
      ctx.restore();
    });
  }

  function drawPostProcess() {
    const t = state.runTime;
    const hpRatio = player ? clamp(player.hp / Math.max(1, player.maxHp), 0, 1) : 1;
    const danger = 1 - hpRatio;
    const energyBias = player ? clamp(player.energy / 260, 0, 1) : 0;

    const topTint = ctx.createLinearGradient(0, 0, 0, world.height);
    topTint.addColorStop(0, withAlpha(activeBoss && !activeBoss.dead ? '#ffb2a3' : '#9ec8ff', 0.08 + energyBias * 0.07));
    topTint.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = topTint;
    ctx.fillRect(0, 0, world.width, world.height);

    if (player) {
      const theme = getDashVisualPalette(player);
      const classAura = ctx.createRadialGradient(
        player.x,
        player.y,
        Math.max(18, player.radius * 0.6),
        player.x,
        player.y,
        Math.min(world.width, world.height) * 0.46
      );
      classAura.addColorStop(0, withAlpha(theme.accent, 0.16 + energyBias * 0.12));
      classAura.addColorStop(0.55, withAlpha(theme.core, 0.06 + energyBias * 0.05));
      classAura.addColorStop(1, withAlpha(theme.core, 0));
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = classAura;
      ctx.fillRect(0, 0, world.width, world.height);
      ctx.restore();
    }

    if (player && player.evolvedId) {
      const evolvedTint = player.evolvedId === 'paladin'
        ? { inner: '#ffe4b5', outer: '#ffbb71' }
        : (player.evolvedId === 'arcane_mage'
          ? { inner: '#ceddff', outer: '#8ca5ff' }
          : (player.evolvedId === 'vampire'
            ? { inner: '#ffb1c8', outer: '#b03b63' }
            : { inner: '#e4ffc8', outer: '#89bf7d' }));
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.14 + Math.sin(t * 6 + player.animSeed) * 0.02;
      const evolvedGlow = ctx.createRadialGradient(
        player.x,
        player.y,
        player.radius * 0.45,
        player.x,
        player.y,
        Math.min(world.width, world.height) * 0.66
      );
      evolvedGlow.addColorStop(0, withAlpha(evolvedTint.inner, 0.42));
      evolvedGlow.addColorStop(0.45, withAlpha(evolvedTint.outer, 0.16));
      evolvedGlow.addColorStop(1, withAlpha(evolvedTint.outer, 0));
      ctx.fillStyle = evolvedGlow;
      ctx.fillRect(0, 0, world.width, world.height);
      ctx.restore();
    }

    if (danger > 0.32) {
      ctx.save();
      ctx.globalAlpha = 0.16 + danger * 0.24;
      const warning = ctx.createRadialGradient(world.centerX, world.centerY, world.width * 0.2, world.centerX, world.centerY, world.width * 0.85);
      warning.addColorStop(0, 'rgba(255, 0, 0, 0)');
      warning.addColorStop(1, 'rgba(255, 76, 96, 0.6)');
      ctx.fillStyle = warning;
      ctx.fillRect(0, 0, world.width, world.height);
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = 0.07;
    ctx.strokeStyle = 'rgba(175, 194, 235, 0.26)';
    ctx.lineWidth = 1;
    for (let y = 0; y < world.height; y += 6) {
      const wave = Math.sin(t * 1.3 + y * 0.04) * 1.4;
      ctx.beginPath();
      ctx.moveTo(0, y + wave);
      ctx.lineTo(world.width, y - wave);
      ctx.stroke();
    }
    ctx.restore();

    if (player && (player.specialActiveTime > 0 || isDragonMounted(player))) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.13 + Math.sin(t * 9) * 0.02;
      const r = player.radius + 50 + Math.sin(t * 7 + player.animSeed) * 8;
      const aura = ctx.createRadialGradient(player.x, player.y, player.radius * 0.5, player.x, player.y, r);
      aura.addColorStop(0, withAlpha(player.glow || '#dfe9ff', 0.48));
      aura.addColorStop(1, withAlpha(player.glow || '#dfe9ff', 0));
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(player.x, player.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (activeBoss && !activeBoss.dead) {
      ctx.save();
      const bossGlow = ctx.createRadialGradient(
        activeBoss.x,
        activeBoss.y,
        activeBoss.radius * 0.6,
        activeBoss.x,
        activeBoss.y,
        activeBoss.radius * 4.8
      );
      bossGlow.addColorStop(0, withAlpha(activeBoss.accent || '#ffd2b8', 0.16));
      bossGlow.addColorStop(1, withAlpha(activeBoss.color || '#ff9f8a', 0));
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = bossGlow;
      ctx.beginPath();
      ctx.arc(activeBoss.x, activeBoss.y, activeBoss.radius * 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawVignette() {
    const edgeDarkness = activeBoss && !activeBoss.dead ? 0.4 : 0.32;
    const vignette = ctx.createRadialGradient(world.centerX, world.centerY, 120, world.centerX, world.centerY, world.width * 0.72);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, `rgba(0, 0, 0, ${edgeDarkness})`);
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, world.width, world.height);
  }

  function drawRebirthCutscene() {
    const scene = state.rebirthCutscene;
    if (!scene || state.phase !== 'rebirth_cutscene' || !player) return;

    const duration = Math.max(0.001, scene.duration || REBIRTH_CUTSCENE_DURATION);
    const progress = clamp((scene.time || 0) / duration, 0, 1);
    const intro = clamp((scene.time || 0) / 0.8, 0, 1);
    const outro = clamp((duration - (scene.time || 0)) / 0.7, 0, 1);
    const gate = clamp(Math.min(intro, outro), 0, 1);
    const barEase = gate * gate * (3 - 2 * gate);
    const t = scene.time || 0;
    const cx = world.centerX;
    const cy = world.centerY + 24;

    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, world.width, world.height);

    const tint = ctx.createLinearGradient(0, 0, 0, world.height);
    tint.addColorStop(0, withAlpha(scene.primary, 0.46));
    tint.addColorStop(0.5, withAlpha(scene.secondary, 0.18));
    tint.addColorStop(1, withAlpha(scene.shadow, 0.5));
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, world.width, world.height);

    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.34;
    if (scene.evolvedId === 'paladin') {
      const rays = 18;
      for (let i = 0; i < rays; i += 1) {
        const angle = t * 0.44 + (Math.PI * 2 * i) / rays;
        const len = world.width * 0.62;
        ctx.strokeStyle = i % 2 === 0 ? withAlpha(scene.accent, 0.55) : withAlpha(scene.secondary, 0.44);
        ctx.lineWidth = 2 + (i % 2);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
        ctx.stroke();
      }
    } else if (scene.evolvedId === 'arcane_mage') {
      ctx.strokeStyle = withAlpha(scene.accent, 0.58);
      ctx.lineWidth = 2.2;
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -t * 120;
      ctx.beginPath();
      ctx.arc(cx, cy, 190 + Math.sin(t * 3) * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 10; i += 1) {
        const angle = t * 0.9 + (Math.PI * 2 * i) / 10;
        const r = 118 + (i % 3) * 24;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        ctx.fillStyle = i % 2 === 0 ? withAlpha(scene.primary, 0.62) : withAlpha(scene.secondary, 0.58);
        drawDiamond(x, y, 6, 10);
        ctx.fill();
      }
    } else if (scene.evolvedId === 'vampire') {
      for (let i = 0; i < 14; i += 1) {
        const angle = t * (0.9 + i * 0.03) + i * 0.68;
        const r = 90 + (i % 5) * 30;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        const wing = 10 + Math.sin(t * 9 + i * 0.7) * 4;
        ctx.fillStyle = i % 2 === 0 ? withAlpha(scene.primary, 0.52) : withAlpha(scene.secondary, 0.48);
        ctx.beginPath();
        ctx.moveTo(x - wing, y);
        ctx.lineTo(x, y - wing * 0.55);
        ctx.lineTo(x + wing, y);
        ctx.lineTo(x, y + wing * 0.55);
        ctx.closePath();
        ctx.fill();
      }
    } else if (scene.evolvedId === 'sniper') {
      ctx.strokeStyle = withAlpha(scene.accent, 0.62);
      ctx.lineWidth = 1.7;
      for (let i = -4; i <= 4; i += 1) {
        const y = cy + i * 36 + Math.sin(t * 1.7 + i) * 6;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(world.width, y);
        ctx.stroke();
      }
      const scanX = ((t * 320) % (world.width + 180)) - 90;
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = withAlpha(scene.primary, 0.34);
      ctx.fillRect(scanX, 0, 44, world.height);
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = withAlpha(scene.accent, 0.76);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 196, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 220, cy);
      ctx.lineTo(cx + 220, cy);
      ctx.moveTo(cx, cy - 220);
      ctx.lineTo(cx, cy + 220);
      ctx.stroke();
    }

    const burstR = 84 + Math.sin(t * 5.6) * 8;
    const burst = ctx.createRadialGradient(cx, cy, 12, cx, cy, burstR * 2.7);
    burst.addColorStop(0, withAlpha(scene.accent, 0.64));
    burst.addColorStop(0.55, withAlpha(scene.primary, 0.2));
    burst.addColorStop(1, withAlpha(scene.primary, 0));
    ctx.globalAlpha = 0.55 + Math.sin(t * 7.5) * 0.06;
    ctx.fillStyle = burst;
    ctx.beginPath();
    ctx.arc(cx, cy, burstR * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    const spriteSet = spriteLibrary.players[scene.evolvedId] || spriteLibrary.players[player.classId] || [];
    const spriteFrame = spriteSet.length > 1 ? (spriteSet[Math.floor(t * 8) % Math.min(2, spriteSet.length)] || spriteSet[0]) : spriteSet[0];
    drawSpriteCentered(spriteFrame, cx, cy + 6, {
      scale: 3.2 + Math.sin(t * 4.2) * 0.08,
      alpha: 0.98
    });

    const barHeight = world.height * 0.19 * barEase;
    ctx.globalAlpha = 0.96;
    ctx.fillStyle = '#03050a';
    ctx.fillRect(0, 0, world.width, barHeight);
    ctx.fillRect(0, world.height - barHeight, world.width, barHeight);
    ctx.strokeStyle = withAlpha(scene.accent, 0.48);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, barHeight);
    ctx.lineTo(world.width, barHeight);
    ctx.moveTo(0, world.height - barHeight);
    ctx.lineTo(world.width, world.height - barHeight);
    ctx.stroke();

    const titleY = Math.max(84, barHeight * 0.64);
    const subtitleY = titleY + 34;
    ctx.textAlign = 'center';
    ctx.font = '700 58px "Bebas Neue", sans-serif';
    ctx.lineWidth = 6;
    ctx.strokeStyle = withAlpha(scene.shadow, 0.92);
    ctx.fillStyle = scene.accent;
    ctx.strokeText(scene.title, cx, titleY);
    ctx.fillText(scene.title, cx, titleY);

    ctx.font = '600 22px "Space Grotesk", sans-serif';
    ctx.lineWidth = 4;
    ctx.strokeStyle = withAlpha(scene.shadow, 0.75);
    ctx.fillStyle = withAlpha(scene.primary, 0.98);
    ctx.strokeText(scene.subtitle, cx, subtitleY);
    ctx.fillText(scene.subtitle, cx, subtitleY);

    const progressW = world.width * 0.32;
    const progressH = 10;
    const progressX = cx - progressW * 0.5;
    const progressY = world.height - Math.max(44, barHeight * 0.55);
    ctx.fillStyle = withAlpha(scene.shadow, 0.88);
    ctx.fillRect(progressX, progressY, progressW, progressH);
    ctx.fillStyle = withAlpha(scene.accent, 0.9);
    ctx.fillRect(progressX, progressY, progressW * progress, progressH);
    ctx.strokeStyle = withAlpha(scene.primary, 0.75);
    ctx.lineWidth = 2;
    ctx.strokeRect(progressX, progressY, progressW, progressH);

    ctx.font = '600 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = withAlpha(scene.accent, 0.95);
    ctx.fillText('REAWAKENING', cx, progressY - 10);
    ctx.restore();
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
    ctx.save();
    if (isTeamPlayActive()) {
      const camX = Number.isFinite(camera.x) ? camera.x : (player ? player.x : world.centerX);
      const camY = Number.isFinite(camera.y) ? camera.y : (player ? player.y : world.centerY);
      ctx.translate(world.centerX - camX, world.centerY - camY);
    }
    drawOrbs();
    drawPickups();
    drawArcherRainZone();
    drawArcherSnares();
    drawEnemies();
    drawProjectiles();
    drawBoss();
    drawPlayer();
    drawTeamRemotePlayers();
    drawPowerupEntities();
    drawParticles();
    drawEffects();
    drawPostProcess();
    ctx.restore();
    drawVignette();
    drawRebirthCutscene();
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
      if (teamText) teamText.textContent = 'Solo';
      return;
    }

    const displayMaxHp = player.devGodMode ? player.maxHp : (player.rogueGhostActive ? ROGUE_GHOST_MAX_HP : player.maxHp);
    hpFill.style.width = `${clamp((player.hp / Math.max(1, displayMaxHp)) * 100, 0, 100)}%`;
    hpText.textContent = `${Math.ceil(player.hp)} / ${displayMaxHp}`;

    const energyMeter = Math.min(100, player.energy % 100);
    energyFill.style.width = `${energyMeter}%`;

    let dashStatus = 'Dash Ready';
    if (isBaseKnightShieldMode(player)) {
      if ((player.knightFlowActiveTime || 0) > 0) {
        dashStatus = `Flow ${player.knightFlowActiveTime.toFixed(1)}s`;
      } else if ((player.knightFlowCooldown || 0) > 0) {
        dashStatus = `Flow CD ${player.knightFlowCooldown.toFixed(1)}s`;
      } else {
        dashStatus = 'Flow Ready (E)';
      }
    } else if (player.dashTime > 0) {
      dashStatus = `Dashing ${player.dashTime.toFixed(1)}s`;
    } else if (player.dashCooldown > 0) {
      dashStatus = `Dash CD ${player.dashCooldown.toFixed(1)}s`;
    }

    const shiftAbility = getActiveBossAbility();
    let shiftStatus = shiftAbility ? `Shift ${shiftAbility.name}` : 'Shift None';
    if (isArcaneDragonFormActive()) {
      shiftStatus = 'Shift Locked (Dragon Form)';
    } else if (shiftAbility) {
      if (player.bossAbilityCooldown > 0) {
        shiftStatus = `Shift CD ${player.bossAbilityCooldown.toFixed(1)}s`;
      } else {
        shiftStatus = `Shift Ready (${shiftAbility.name})`;
      }
    }

    let specialStatus = 'Q Ready';
    const isBaseKnight = player.classId === 'knight' && player.evolvedId !== 'paladin';
    const isBaseRogue = player.classId === 'rogue' && player.evolvedId !== 'vampire';
    if (isBaseKnight) {
      specialStatus = `Q Mode ${player.knightMode === 'shield' ? 'Shield' : 'Blade'}`;
    } else if (isBaseRogue) {
      if (player.rogueGhostActive) {
        specialStatus = 'Q Revert Rogue';
      } else if (player.specialCooldown > 0) {
        specialStatus = `Q Ghost CD ${player.specialCooldown.toFixed(1)}s`;
      } else {
        specialStatus = 'Q Ghost Ready';
      }
    } else if (player.evolvedId === 'vampire') {
      const batCount = Array.isArray(player.vampireBats) ? player.vampireBats.length : 0;
      specialStatus = `Q Blood Pact (${batCount}/${VAMPIRE_MAX_BATS}) -20% HP`;
    } else if (isArcaneDragonFormActive()) {
      specialStatus = `Q Toggle Form (${player.specialCooldown > 0 ? `${player.specialCooldown.toFixed(1)}s` : 'Ready'})`;
    } else if (player.specialActiveTime > 0) {
      specialStatus = `${player.specialName} ${player.specialActiveTime.toFixed(1)}s`;
    } else if (player.specialCooldown > 0) {
      specialStatus = `Q CD ${player.specialCooldown.toFixed(1)}s`;
    } else if (player.energy < player.specialCost) {
      specialStatus = `Q Needs ${player.specialCost} energy`;
    }

    if (player.devGodMode) {
      if (player.devBossFormActive) {
        const bossAbilities = getDevBossFormAbilities(player.devBossFormTypeId);
        const slotCooldowns = Array.isArray(player.devBossFormSlotCooldowns) ? player.devBossFormSlotCooldowns : [0, 0, 0];
        dashStatus = `E Revert (${player.devBossFormName || 'Boss Form'})`;
        shiftStatus = bossAbilities[1]
          ? (slotCooldowns[1] > 0
            ? `Shift ${bossAbilities[1].name} CD ${slotCooldowns[1].toFixed(1)}s`
            : `Shift ${bossAbilities[1].name}`)
          : 'Shift Boss Slot 2';
        specialStatus = bossAbilities[2]
          ? (slotCooldowns[2] > 0
            ? `Q ${bossAbilities[2].name} CD ${slotCooldowns[2].toFixed(1)}s`
            : `Q ${bossAbilities[2].name}`)
          : 'Q Boss Slot 3';
      } else if (player.devHeroCommandMode && player.specialActiveTime > 0 && devHeroAllies.length) {
        dashStatus = player.dashCooldown > 0
          ? `E Vanguard Dash CD ${player.dashCooldown.toFixed(1)}s`
          : 'E Vanguard Dash';
      } else {
        dashStatus = player.dashCooldown > 0
          ? `E Boss Form CD ${player.dashCooldown.toFixed(1)}s`
          : 'E Random Boss Form';
      }
      if (player.devBossFormActive) {
        // status already set above for boss-form inputs
      } else if (player.devHeroCommandMode && player.specialActiveTime > 0 && devHeroAllies.length) {
        shiftStatus = player.bossAbilityCooldown > 0
          ? `Shift Vanguard Q CD ${player.bossAbilityCooldown.toFixed(1)}s`
          : 'Shift Vanguard Q';
      } else if (player.devAnimalFormActive) {
        shiftStatus = `Shift ${player.devAnimalFormName || 'Animal'} ${Math.max(0, player.devAnimalFormTime || 0).toFixed(1)}s`;
      } else {
        shiftStatus = player.bossAbilityCooldown > 0
          ? `Shift Wildshape CD ${player.bossAbilityCooldown.toFixed(1)}s`
          : 'Shift Wildshape Ready';
      }
      if (player.devBossFormActive) {
        // status already set above for boss-form inputs
      } else if (player.specialActiveTime > 0 && devHeroAllies.length && player.devHeroCommandMode) {
        specialStatus = `Q Exit Vanguard (${player.specialActiveTime.toFixed(1)}s)`;
      } else if (player.specialActiveTime > 0 && devHeroAllies.length) {
        specialStatus = `Q Enter Vanguard (${player.specialActiveTime.toFixed(1)}s)`;
      } else if (player.specialCooldown > 0) {
        specialStatus = `Q Hero Vanguard CD ${player.specialCooldown.toFixed(1)}s`;
      } else {
        specialStatus = 'Q Summon 4 Heroes';
      }
      specialStatus += ' · X Self-Destruct';
    }

    const blessing = getActiveBossBlessing();
    const blessingStatus = blessing ? ` · Essence ${blessing.name}` : '';
    const rebirthStatus = player.rebirthCount > 0 ? ` · Rebirth ${player.rebirthCount}` : '';
    const rebirthBuffStatus = player.rebirthBuffs && player.rebirthBuffs.length > 0 ? ` · Buffs ${player.rebirthBuffs.length}/3` : '';
    const evolvedStatus = player.devGodMode ? ' · God' : (player.evolvedId ? ` · ${player.className}` : '');
    energyText.textContent = `${player.energy} (Lv.${player.energyLevel}/${REBIRTH_MAX_LEVEL})${evolvedStatus}${rebirthStatus} · ${dashStatus} · ${shiftStatus} · ${specialStatus} · Pickups One-shot${blessingStatus}${rebirthBuffStatus}`;

    timeText.textContent = formatTime(state.runTime);
    killsText.textContent = `${state.kills}`;

    if (activeBoss && !activeBoss.dead) {
      bossText.textContent = `${activeBoss.name} (${Math.ceil(activeBoss.hp).toLocaleString()} HP)`;
    } else {
      const left = Math.max(0, Math.ceil(state.nextBossTime - state.runTime));
      bossText.textContent = `In ${left}s`;
    }
    if (teamText) {
      if (state.team.enabled && state.team.connected && state.team.roomId) {
        const members = clamp(
          Math.max(Number(state.team.memberCount || 1), 1 + teamRemotePlayers.length),
          1,
          TEAM_MAX_PLAYERS
        );
        teamText.textContent = `${state.team.roomId} · ${members}/${TEAM_MAX_PLAYERS}`;
      } else if (state.team.enabled) {
        teamText.textContent = 'Connecting...';
      } else {
        teamText.textContent = 'Solo';
      }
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
    const tiny = width <= 80 || height <= 7;
    if (tiny) {
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, width, height);
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, width * clamped, height);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, width, height);
      return;
    }

    const border = '#eff4ff';
    ctx.fillStyle = withAlpha(bg, 0.9);
    ctx.fillRect(x, y, width, height);

    const fillWidth = width * clamped;
    if (fillWidth > 0.5) {
      const grad = ctx.createLinearGradient(x, y, x + width, y + height);
      grad.addColorStop(0, lightenColor(fill, 0.24));
      grad.addColorStop(0.55, fill);
      grad.addColorStop(1, darkenColor(fill, 0.2));
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, fillWidth, height);

      ctx.globalAlpha = 0.26;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 1, y + 1, Math.max(0, fillWidth - 2), Math.max(1, height * 0.36));
      ctx.globalAlpha = 1;
    }

    if (clamped < 0.28) {
      ctx.globalAlpha = 0.24 + Math.sin(state.runTime * 14) * 0.1;
      ctx.fillStyle = 'rgba(255, 80, 96, 0.7)';
      ctx.fillRect(x, y, width, height);
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = withAlpha(border, 0.32);
    ctx.lineWidth = 1.2;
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

  function blendColors(colorA, colorB, t) {
    const a = /^#([0-9a-f]{6})$/i.exec(colorA);
    const b = /^#([0-9a-f]{6})$/i.exec(colorB);
    if (!a || !b) return colorA;
    const mix = clamp(t, 0, 1);

    const ar = parseInt(a[1].slice(0, 2), 16);
    const ag = parseInt(a[1].slice(2, 4), 16);
    const ab = parseInt(a[1].slice(4, 6), 16);
    const br = parseInt(b[1].slice(0, 2), 16);
    const bg = parseInt(b[1].slice(2, 4), 16);
    const bb = parseInt(b[1].slice(4, 6), 16);

    const rr = Math.round(ar + (br - ar) * mix);
    const rg = Math.round(ag + (bg - ag) * mix);
    const rb = Math.round(ab + (bb - ab) * mix);
    return `#${rr.toString(16).padStart(2, '0')}${rg.toString(16).padStart(2, '0')}${rb.toString(16).padStart(2, '0')}`;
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

  function sanitizeTeamCode(value) {
    return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  }

  function generateTeamCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function setTeamStatusMessage(message, color = '#d5ddec') {
    if (!teamStatusText) return;
    teamStatusText.textContent = message;
    teamStatusText.style.color = color;
  }

  function refreshTeamMenuControls() {
    const enabled = !!(teamModeToggle && teamModeToggle.checked);
    if (!enabled) {
      setTeamStatusMessage('Solo run by default. Enable Team Mode to play co-op.');
      return;
    }

    const code = sanitizeTeamCode(teamCodeInput ? teamCodeInput.value : '');
    if (teamCodeInput) {
      teamCodeInput.value = code;
    }

    if (state.team.connected && state.team.roomId) {
      if (state.team.isLeader) {
        setTeamStatusMessage(`Leader of ${state.team.roomId}. Share code, then press Start to launch run.`, '#cbf3d3');
      } else if (state.team.runActive) {
        setTeamStatusMessage(`Team ${state.team.roomId} is live. Press Start to enter.`, '#d8f8d5');
      } else {
        setTeamStatusMessage(`Joined ${state.team.roomId}. Waiting for leader to start.`, '#ffe7b9');
      }
      return;
    }

    if (code) {
      setTeamStatusMessage(`Enter this code to join: ${code}. Or press Create Code to become leader.`, '#cfe5ff');
    } else {
      setTeamStatusMessage('Press Create Code to become leader, or enter a code to join.', '#d8f8d5');
    }
  }

  function resolveTeamEndpointCandidates() {
    function resolveAbsoluteUrl(value) {
      if (!value) return '';
      try {
        return new URL(value, window.location.href).toString();
      } catch (_error) {
        return '';
      }
    }

    function toTeamPathFromScorePath(pathname) {
      if (!pathname) return '';
      if (pathname.endsWith('/scores')) return pathname.slice(0, -('/scores'.length)) + '/team';
      if (pathname.endsWith('/scores/')) return pathname.slice(0, -('/scores/'.length)) + '/team/';
      if (pathname.endsWith('/api/scores')) return pathname.slice(0, -('/api/scores'.length)) + '/api/team';
      if (pathname.endsWith('/api/scores/')) return pathname.slice(0, -('/api/scores/'.length)) + '/api/team/';
      if (pathname.endsWith('/_functions/scores')) return pathname.slice(0, -('/_functions/scores'.length)) + '/_functions/team';
      if (pathname.endsWith('/_functions/scores/')) return pathname.slice(0, -('/_functions/scores/'.length)) + '/_functions/team/';
      if (pathname.endsWith('/.netlify/functions/scores')) return pathname.slice(0, -('/.netlify/functions/scores'.length)) + '/.netlify/functions/team';
      if (pathname.endsWith('/.netlify/functions/scores/')) return pathname.slice(0, -('/.netlify/functions/scores/'.length)) + '/.netlify/functions/team/';
      return '';
    }

    const queryEndpoint = (() => {
      try {
        const params = new URLSearchParams(window.location.search || '');
        return params.get('teamUrl') || '';
      } catch (_error) {
        return '';
      }
    })();
    const runtimeEndpoint = String(window.__GLOBAL_TEAM_URL || '').trim();
    const inferredFromLeaderboard = (() => {
      const urls = [];
      try {
        const params = new URLSearchParams(window.location.search || '');
        const fromQuery = (params.get('leaderboardUrl') || '').trim();
        if (fromQuery) urls.push(fromQuery);
      } catch (_error) {
        // ignore parse errors
      }
      const runtimeLb = String(window.__GLOBAL_LEADERBOARD_URL || '').trim();
      if (runtimeLb) urls.push(runtimeLb);
      const configuredFetch = String(LEADERBOARD_API.fetchUrl || '').trim();
      const configuredSubmit = String(LEADERBOARD_API.submitUrl || '').trim();
      if (configuredFetch) urls.push(configuredFetch);
      if (configuredSubmit) urls.push(configuredSubmit);

      const inferred = [];
      urls.forEach((raw) => {
        const abs = resolveAbsoluteUrl(raw);
        if (!abs) return;
        try {
          const parsed = new URL(abs);
          const teamPath = toTeamPathFromScorePath(parsed.pathname || '');
          if (teamPath) {
            inferred.push(`${parsed.origin}${teamPath}`);
          }
          inferred.push(`${parsed.origin}/api/team`);
          inferred.push(`${parsed.origin}/api/team/`);
          inferred.push(`${parsed.origin}/_functions/team`);
          inferred.push(`${parsed.origin}/_functions/team/`);
          inferred.push(`${parsed.origin}/.netlify/functions/team`);
          inferred.push(`${parsed.origin}/.netlify/functions/team/`);
        } catch (_error) {
          // ignore malformed urls
        }
      });
      return inferred;
    })();

    const rawCandidates = [
      queryEndpoint,
      runtimeEndpoint,
      ...inferredFromLeaderboard,
      TEAM_DEFAULT_ENDPOINT,
      '/api/team',
      '/api/team/',
      '/_functions/team',
      '/_functions/team/',
      '/.netlify/functions/team',
      '/.netlify/functions/team/'
    ].filter(Boolean);

    const seen = new Set();
    const resolved = [];
    rawCandidates.forEach((endpoint) => {
      const next = resolveAbsoluteUrl(endpoint) || endpoint;
      if (seen.has(next)) return;
      seen.add(next);
      resolved.push(next);
    });
    return resolved;
  }

  function resolveTeamEndpoint() {
    const endpoints = resolveTeamEndpointCandidates();
    return endpoints[0] || '';
  }

  async function requestTeamApi(payload) {
    const endpoints = resolveTeamEndpointCandidates();
    if (!endpoints.length) {
      return { ok: false, status: 0, data: { error: 'Team endpoint is not configured.' } };
    }

    let lastFailure = { ok: false, status: 0, data: { error: 'Network error while contacting team service.' } };
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload || {})
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_error) {
          data = null;
        }

        if (response.ok) {
          return {
            ok: true,
            status: response.status,
            data: data || {}
          };
        }

        const failure = {
          ok: false,
          status: response.status,
          data: data || {}
        };

        // Try fallback endpoints only for route/runtime mismatches.
        if (response.status === 404 || response.status === 405 || response.status === 502 || response.status === 503 || response.status === 504) {
          lastFailure = failure;
          continue;
        }
        if (!data || Object.keys(data).length === 0) {
          lastFailure = failure;
          continue;
        }

        return failure;
      } catch (_error) {
        lastFailure = {
          ok: false,
          status: 0,
          data: { error: 'Network error while contacting team service.' }
        };
      }
    }

    return lastFailure;
  }

  function isTeamPlayActive() {
    return !!(player && state.phase === 'playing' && state.team.enabled && state.team.connected && state.team.roomId && state.team.playerId);
  }

  function buildTeamSnapshot() {
    if (!player) return {};
    return {
      x: player.x,
      y: player.y,
      hp: player.hp,
      maxHp: player.maxHp,
      facingX: player.facing.x,
      facingY: player.facing.y,
      attacking: player.attackAnimTime > 0,
      dashing: player.dashTime > 0,
      special: player.specialActiveTime > 0,
      shift: player.bossAbilityCooldown > 0,
      devGodMode: !!player.devGodMode,
      devBossFormActive: !!player.devBossFormActive,
      devAnimalFormActive: !!player.devAnimalFormActive,
      devBossFormTypeId: player.devBossFormTypeId || '',
      devAnimalFormId: player.devAnimalFormId || '',
      evolvedId: player.evolvedId || '',
      classId: player.classId,
      className: player.className,
      attackCounter: player.teamAttackCounter || 0,
      dashCounter: player.teamDashCounter || 0,
      specialCounter: player.teamSpecialCounter || 0,
      shiftCounter: player.teamShiftCounter || 0,
      runTime: state.runTime
    };
  }

  function buildLobbySnapshot(identity) {
    return {
      x: world.centerX,
      y: world.centerY,
      hp: 100,
      maxHp: 100,
      facingX: 1,
      facingY: 0,
      attacking: false,
      dashing: false,
      special: false,
      shift: false,
      devGodMode: identity && identity.name === 'Developer',
      devBossFormActive: false,
      devAnimalFormActive: false,
      devBossFormTypeId: '',
      devAnimalFormId: '',
      evolvedId: '',
      classId: identity ? identity.classId : 'knight',
      className: identity ? identity.className : 'Knight',
      attackCounter: 0,
      dashCounter: 0,
      specialCounter: 0,
      shiftCounter: 0,
      runTime: state.runTime
    };
  }

  function stopTeamLobbyPolling() {
    if (teamLobbyPollHandle) {
      clearInterval(teamLobbyPollHandle);
      teamLobbyPollHandle = null;
    }
  }

  function resetTeamSessionLocalState() {
    stopTeamLobbyPolling();
    state.team.roomId = '';
    state.team.playerId = '';
    state.team.connected = false;
    state.team.memberCount = 1;
    state.team.isLeader = false;
    state.team.leaderId = '';
    state.team.runActive = false;
    state.team.runData = null;
    state.team.syncInFlight = false;
    state.team.lobbyInFlight = false;
    teamRemotePlayers = [];
    teamSyncTimer = 0;
  }

  function applyTeamConnectionState(data, options = {}) {
    if (!data) return;
    const { forceLeader = false } = options;
    state.team.enabled = true;
    state.team.connected = true;
    state.team.roomId = sanitizeTeamCode(data.roomId || state.team.roomId || '');
    state.team.playerId = String(data.playerId || state.team.playerId || '').trim();
    state.team.leaderId = String(data.leaderId || state.team.leaderId || '').trim();
    state.team.isLeader = forceLeader || (state.team.playerId && state.team.leaderId && state.team.playerId === state.team.leaderId);
    state.team.runData = data.run || state.team.runData || null;
    state.team.runActive = !!(state.team.runData && state.team.runData.active);
    const remoteCount = Array.isArray(data.players) ? data.players.length : 0;
    state.team.memberCount = clamp(1 + remoteCount, 1, TEAM_MAX_PLAYERS);
    if (teamCodeInput && state.team.roomId) {
      teamCodeInput.value = state.team.roomId;
    }
    ingestTeamPlayers(Array.isArray(data.players) ? data.players : []);
  }

  function ingestTeamPlayers(players = []) {
    const existing = new Map(teamRemotePlayers.map((member) => [member.id, member]));
    const next = [];
    const now = state.runTime;

    players.forEach((entry) => {
      if (!entry || !entry.id) return;
      const snapshot = entry.snapshot || {};
      const prev = existing.get(entry.id);
      const member = prev || {
        id: entry.id,
        name: entry.name || 'Ally',
        classId: entry.classId || snapshot.classId || 'knight',
        className: entry.className || snapshot.className || 'Ally',
        renderX: Number.isFinite(snapshot.x) ? snapshot.x : world.centerX,
        renderY: Number.isFinite(snapshot.y) ? snapshot.y : world.centerY,
        attackCounter: 0,
        dashCounter: 0,
        specialCounter: 0,
        shiftCounter: 0,
        pendingAttacks: 0,
        pendingDashes: 0,
        pendingSpecials: 0,
        pendingShifts: 0,
        lastSeen: now
      };
      member.name = entry.name || member.name;
      member.classId = entry.classId || snapshot.classId || member.classId;
      member.className = entry.className || snapshot.className || member.className;
      member.snapshot = snapshot;
      member.lastSeen = now;

      const attackCounter = Math.max(0, Math.floor(Number(snapshot.attackCounter || 0)));
      const dashCounter = Math.max(0, Math.floor(Number(snapshot.dashCounter || 0)));
      const specialCounter = Math.max(0, Math.floor(Number(snapshot.specialCounter || 0)));
      const shiftCounter = Math.max(0, Math.floor(Number(snapshot.shiftCounter || 0)));

      if (attackCounter > member.attackCounter) member.pendingAttacks += attackCounter - member.attackCounter;
      if (dashCounter > member.dashCounter) member.pendingDashes += dashCounter - member.dashCounter;
      if (specialCounter > member.specialCounter) member.pendingSpecials += specialCounter - member.specialCounter;
      if (shiftCounter > member.shiftCounter) member.pendingShifts += shiftCounter - member.shiftCounter;

      member.attackCounter = attackCounter;
      member.dashCounter = dashCounter;
      member.specialCounter = specialCounter;
      member.shiftCounter = shiftCounter;
      next.push(member);
    });

    teamRemotePlayers = next.filter((member) => now - (member.lastSeen || 0) <= TEAM_REMOTE_TIMEOUT);
  }

  async function createTeamLobby() {
    if (!teamModeToggle) return;
    if (state.phase !== 'menu') return;
    teamModeToggle.checked = true;
    state.team.enabled = true;
    const identity = getMenuPlayerIdentity();
    const userProvidedCode = !!sanitizeTeamCode(teamCodeInput ? teamCodeInput.value : '');
    let roomCode = sanitizeTeamCode(teamCodeInput ? teamCodeInput.value : '');
    if (!roomCode) {
      roomCode = generateTeamCode();
      if (teamCodeInput) teamCodeInput.value = roomCode;
    }

    if (state.team.connected) {
      await leaveTeamSession();
    }

    let result = null;
    const maxAttempts = userProvidedCode ? 1 : 8;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      setTeamStatusMessage(`Creating team ${roomCode}...`, '#cfe5ff');
      result = await requestTeamApi({
        action: 'create',
        roomId: roomCode,
        name: identity.name,
        classId: identity.classId,
        className: identity.className,
        snapshot: buildLobbySnapshot(identity)
      });

      if (result.ok && result.data && result.data.roomId && result.data.playerId) {
        break;
      }

      const reason = String((result && result.data && result.data.error) || '').toLowerCase();
      const codeConflict = result && result.status === 409 && reason.includes('code');
      if (!userProvidedCode && codeConflict && attempt < maxAttempts - 1) {
        roomCode = generateTeamCode();
        if (teamCodeInput) teamCodeInput.value = roomCode;
        continue;
      }
      break;
    }

    if (!result || !result.ok || !result.data || !result.data.roomId || !result.data.playerId) {
      let reason = result && result.data && result.data.error
        ? result.data.error
        : (result && result.status ? `Team service unavailable (HTTP ${result.status}).` : 'Could not create team code.');
      if (result && result.status === 404) {
        reason = 'Team service unavailable (HTTP 404). If embedded, add ?teamUrl=YOUR_BACKEND/_functions/team';
      }
      setTeamStatusMessage(reason, '#ffbac6');
      return;
    }

    applyTeamConnectionState(result.data, { forceLeader: true });
    refreshTeamMenuControls();
  }

  async function joinTeamLobby(roomCode, identity) {
    const normalized = sanitizeTeamCode(roomCode);
    if (!normalized) {
      setTeamStatusMessage('Enter a valid team code.', '#ffd4be');
      return false;
    }

    setTeamStatusMessage(`Joining ${normalized}...`, '#cfe5ff');
    const result = await requestTeamApi({
      action: 'join',
      roomId: normalized,
      name: identity.name,
      classId: identity.classId,
      className: identity.className,
      snapshot: buildLobbySnapshot(identity)
    });

    if (!result.ok || !result.data || !result.data.roomId || !result.data.playerId) {
      const reason = result && result.data && result.data.error ? result.data.error : `Could not join ${normalized}.`;
      setTeamStatusMessage(reason, '#ffbac6');
      return false;
    }

    applyTeamConnectionState(result.data);
    refreshTeamMenuControls();
    return true;
  }

  async function startTeamRun(identity) {
    if (!state.team.connected || !state.team.isLeader) {
      setTeamStatusMessage('Only the team leader can start the run.', '#ffd4be');
      return false;
    }
    const result = await requestTeamApi({
      action: 'start_run',
      roomId: state.team.roomId,
      playerId: state.team.playerId,
      name: identity.name,
      classId: identity.classId,
      className: identity.className,
      snapshot: buildLobbySnapshot(identity)
    });
    if (!result.ok) {
      const reason = result && result.data && result.data.error ? result.data.error : 'Could not start team run.';
      setTeamStatusMessage(reason, '#ffbac6');
      return false;
    }
    applyTeamConnectionState(result.data);
    setTeamStatusMessage(`Run started for team ${state.team.roomId}.`, '#cbf3d3');
    return true;
  }

  async function pollTeamLobbyState() {
    if (state.phase !== 'menu' || !state.team.enabled || !state.team.connected || !state.team.roomId || !state.team.playerId) {
      stopTeamLobbyPolling();
      return;
    }
    if (state.team.lobbyInFlight) return;
    state.team.lobbyInFlight = true;

    const identity = getMenuPlayerIdentity();
    const result = await requestTeamApi({
      action: 'sync',
      roomId: state.team.roomId,
      playerId: state.team.playerId,
      name: identity.name,
      classId: identity.classId,
      className: identity.className,
      snapshot: buildLobbySnapshot(identity)
    });
    state.team.lobbyInFlight = false;

    if (!result.ok) {
      if (result.status === 404) {
        setTeamStatusMessage('Team lobby not found. Create a new code.', '#ffbac6');
        state.team.connected = false;
        state.team.isLeader = false;
      }
      return;
    }

    applyTeamConnectionState(result.data);
    refreshTeamMenuControls();
    if (state.team.runActive && state.phase === 'menu') {
      stopTeamLobbyPolling();
      beginRunSession();
    }
  }

  function beginTeamLobbyPolling() {
    if (teamLobbyPollHandle) return;
    void pollTeamLobbyState();
    teamLobbyPollHandle = setInterval(() => {
      void pollTeamLobbyState();
    }, Math.max(350, TEAM_LOBBY_POLL_INTERVAL * 1000));
  }

  function applyTeamAssistAttack(member) {
    if (!member || !member.snapshot) return;
    const sx = Number(member.snapshot.x || member.renderX || player.x);
    const sy = Number(member.snapshot.y || member.renderY || player.y);
    const fx = Number(member.snapshot.facingX || 1);
    const fy = Number(member.snapshot.facingY || 0);
    const damage = Math.max(6, Math.round(player.baseDamage * TEAM_ASSIST_DAMAGE_MULT));
    damageTargetsInRange(sx + fx * 16, sy + fy * 16, 68, damage, {
      source: `team-${member.id}-attack`,
      knockback: 34,
      arcFacing: { x: fx, y: fy },
      arcDegrees: 230,
      includeBehindRadius: 16
    });
    pushRing(sx, sy, 24, '#d7f6ff', 0.12, 90, 2);
  }

  function applyTeamAssistDash(member) {
    if (!member || !member.snapshot) return;
    const sx = Number(member.snapshot.x || member.renderX || player.x);
    const sy = Number(member.snapshot.y || member.renderY || player.y);
    const fx = Number(member.snapshot.facingX || 1);
    const fy = Number(member.snapshot.facingY || 0);
    const ex = clamp(sx + fx * 120, 12, world.width - 12);
    const ey = clamp(sy + fy * 120, 12, world.height - 12);
    const damage = Math.max(8, Math.round(player.baseDamage * TEAM_ASSIST_DAMAGE_MULT * 1.25));
    damageTargetsInBeam(sx, sy, ex, ey, 20, damage, 62, `team-${member.id}-dash`);
    pushTelegraph({ kind: 'line', x: sx, y: sy, x2: ex, y2: ey, life: 0.1, color: '#d9e4ff', lineWidth: 3 });
  }

  function applyTeamAssistSpecial(member) {
    if (!member || !member.snapshot) return;
    const sx = Number(member.snapshot.x || member.renderX || player.x);
    const sy = Number(member.snapshot.y || member.renderY || player.y);
    const damage = Math.max(10, Math.round(player.baseDamage * TEAM_ASSIST_DAMAGE_MULT * 1.5));
    damageTargetsInRange(sx, sy, 108, damage, {
      source: `team-${member.id}-special`,
      knockback: 78,
      arcFacing: { x: 1, y: 0 },
      arcDegrees: 360,
      includeBehindRadius: 120
    });
    triggerChainLightning(sx, sy, damage * 0.72, 4, `team-${member.id}-special`);
    pushRing(sx, sy, 44, '#f4e3ff', 0.16, 130, 3);
  }

  function applyTeamAssistShift(member) {
    if (!member || !member.snapshot) return;
    const sx = Number(member.snapshot.x || member.renderX || player.x);
    const sy = Number(member.snapshot.y || member.renderY || player.y);
    const damage = Math.max(10, Math.round(player.baseDamage * TEAM_ASSIST_DAMAGE_MULT * 1.35));
    const target = findNearestHostileFrom(sx, sy);
    if (target) {
      const dx = target.x - sx;
      const dy = target.y - sy;
      const len = Math.hypot(dx, dy) || 1;
      const ex = clamp(sx + (dx / len) * 280, 14, world.width - 14);
      const ey = clamp(sy + (dy / len) * 280, 14, world.height - 14);
      damageTargetsInBeam(sx, sy, ex, ey, 24, damage, 72, `team-${member.id}-shift`);
      pushTelegraph({ kind: 'line', x: sx, y: sy, x2: ex, y2: ey, life: 0.12, color: '#cae0ff', lineWidth: 4 });
    } else {
      damageTargetsInRange(sx, sy, 88, damage, {
        source: `team-${member.id}-shift`,
        knockback: 58,
        arcFacing: { x: 1, y: 0 },
        arcDegrees: 360,
        includeBehindRadius: 100
      });
    }
  }

  function updateTeamRemotePlayers(dt) {
    if (!isTeamPlayActive() || !teamRemotePlayers.length) return;
    const blend = clamp(dt * 10, 0, 1);
    teamRemotePlayers.forEach((member) => {
      const tx = Number((member.snapshot && member.snapshot.x) || member.renderX || world.centerX);
      const ty = Number((member.snapshot && member.snapshot.y) || member.renderY || world.centerY);
      member.renderX += (tx - member.renderX) * blend;
      member.renderY += (ty - member.renderY) * blend;

      const attackBursts = Math.min(2, member.pendingAttacks || 0);
      for (let i = 0; i < attackBursts; i += 1) {
        applyTeamAssistAttack(member);
      }
      member.pendingAttacks = Math.max(0, (member.pendingAttacks || 0) - attackBursts);

      const dashBursts = Math.min(1, member.pendingDashes || 0);
      for (let i = 0; i < dashBursts; i += 1) {
        applyTeamAssistDash(member);
      }
      member.pendingDashes = Math.max(0, (member.pendingDashes || 0) - dashBursts);

      const specialBursts = Math.min(1, member.pendingSpecials || 0);
      for (let i = 0; i < specialBursts; i += 1) {
        applyTeamAssistSpecial(member);
      }
      member.pendingSpecials = Math.max(0, (member.pendingSpecials || 0) - specialBursts);

      const shiftBursts = Math.min(1, member.pendingShifts || 0);
      for (let i = 0; i < shiftBursts; i += 1) {
        applyTeamAssistShift(member);
      }
      member.pendingShifts = Math.max(0, (member.pendingShifts || 0) - shiftBursts);
    });
  }

  function updateTeamCamera(dt) {
    if (!player) return;
    if (isTeamPlayActive()) {
      const follow = clamp(dt * 9, 0, 1);
      camera.x += (player.x - camera.x) * follow;
      camera.y += (player.y - camera.y) * follow;
    } else {
      camera.x = player.x;
      camera.y = player.y;
    }
  }

  async function leaveTeamSession() {
    if (!state.team.connected || !state.team.roomId || !state.team.playerId) {
      state.team.enabled = false;
      resetTeamSessionLocalState();
      return;
    }
    const roomId = state.team.roomId;
    const playerId = state.team.playerId;
    state.team.enabled = false;
    resetTeamSessionLocalState();
    await requestTeamApi({
      action: 'leave',
      roomId,
      playerId
    });
  }

  function sendTeamLeaveBeacon() {
    if (!state.team.connected || !state.team.roomId || !state.team.playerId) return;
    const endpoint = resolveTeamEndpoint();
    if (!endpoint || !navigator.sendBeacon) return;
    const payload = {
      action: 'leave',
      roomId: state.team.roomId,
      playerId: state.team.playerId
    };
    try {
      navigator.sendBeacon(endpoint, new Blob([JSON.stringify(payload)], { type: 'application/json' }));
    } catch (_error) {
      // ignore unload errors
    }
  }

  async function syncTeamSession() {
    if (!isTeamPlayActive()) return;
    if (state.team.syncInFlight) return;
    state.team.syncInFlight = true;
    const result = await requestTeamApi({
      action: 'sync',
      roomId: state.team.roomId,
      playerId: state.team.playerId,
      name: player.name,
      classId: player.classId,
      className: player.className,
      snapshot: buildTeamSnapshot()
    });
    state.team.syncInFlight = false;

    if (!result.ok) {
      if (result.status === 404) {
        state.team.connected = false;
        state.team.isLeader = false;
        state.team.runActive = false;
        setTeamStatusMessage('Team session ended. Start a new run to reconnect.', '#ffbac6');
      }
      return;
    }

    applyTeamConnectionState(result.data);
  }

  function getTeamRemoteFrames(member) {
    const snapshot = member && member.snapshot ? member.snapshot : {};
    if (snapshot.devGodMode) {
      if (snapshot.devAnimalFormActive && snapshot.devAnimalFormId) {
        const animalBossId = DEV_GOD_ANIMAL_SPRITE_MAP[snapshot.devAnimalFormId];
        if (animalBossId && spriteLibrary.bosses[animalBossId]) {
          return spriteLibrary.bosses[animalBossId];
        }
      }
      if (snapshot.devBossFormActive && snapshot.devBossFormTypeId && spriteLibrary.bosses[snapshot.devBossFormTypeId]) {
        return spriteLibrary.bosses[snapshot.devBossFormTypeId];
      }
      return spriteLibrary.players.god || spriteLibrary.players.knight || [];
    }
    if (snapshot.evolvedId && spriteLibrary.players[snapshot.evolvedId]) {
      return spriteLibrary.players[snapshot.evolvedId];
    }
    return spriteLibrary.players[snapshot.classId] || spriteLibrary.players.knight || [];
  }

  function drawTeamRemotePlayers() {
    if (!isTeamPlayActive() || !teamRemotePlayers.length) return;
    teamRemotePlayers.forEach((member) => {
      const snapshot = member.snapshot || {};
      const frames = getTeamRemoteFrames(member);
      const attackFrame = (snapshot.attacking && frames.length >= 3)
        ? 2
        : (Math.floor(state.runTime * 7 + (member.id || '').length) % Math.max(1, Math.min(2, frames.length)));
      const frame = frames[attackFrame] || frames[0];
      const x = Number(member.renderX || snapshot.x || world.centerX);
      const y = Number(member.renderY || snapshot.y || world.centerY);
      if (!frame) {
        ctx.fillStyle = '#d3e5ff';
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawSpriteCentered(frame, x, y, {
          scale: snapshot.devGodMode ? 1.05 : 0.98,
          flipX: (snapshot.facingX || 1) < -0.03
        });
      }
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = '#d9ebff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 20 + Math.sin(state.runTime * 7 + (member.id || '').length) * 1.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ecf3ff';
      ctx.font = '600 11px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(member.name || 'Ally', x, y - 22);
      ctx.restore();
    });
  }

  function sanitizeTeamMemberNames(values, fallbackName = '') {
    const source = Array.isArray(values)
      ? values
      : (typeof values === 'string' ? values.split(',') : []);
    const out = [];
    const seen = new Set();
    source.forEach((raw) => {
      const name = String(raw || '').trim().slice(0, 20);
      if (!name) return;
      const key = name.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(name);
    });
    const fallback = String(fallbackName || '').trim().slice(0, 20);
    if (!out.length && fallback) {
      out.push(fallback);
    }
    return out.slice(0, TEAM_MAX_PLAYERS);
  }

  function normalizeLeaderboardEntry(entry) {
    const mode = String(entry.mode || 'solo').toLowerCase() === 'team' ? 'team' : 'solo';
    const name = String(entry.name || 'Player').slice(0, 20);
    const teamMembers = mode === 'team'
      ? sanitizeTeamMemberNames(entry.teamMembers, name)
      : [];
    return {
      name,
      classId: String(entry.classId || 'knight'),
      className: String(entry.className || 'Unknown'),
      mode,
      teamMembers,
      roomId: sanitizeTeamCode(entry.roomId || ''),
      runId: String(entry.runId || '').slice(0, 120),
      time: Number(entry.time || 0),
      kills: Number(entry.kills || 0),
      bossesDefeated: Number(entry.bossesDefeated || 0),
      energy: Number(entry.energy || 0),
      date: entry.date || new Date().toISOString()
    };
  }

  function sortLeaderboard(entries, limit = null) {
    const sorted = entries
      .map(normalizeLeaderboardEntry)
      .sort((a, b) => {
        if (b.time !== a.time) return b.time - a.time;
        if (b.kills !== a.kills) return b.kills - a.kills;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
    if (typeof limit === 'number') {
      return sorted.slice(0, Math.max(0, limit));
    }
    return sorted;
  }

  function getSelectedLeaderboardMode() {
    return teamModeToggle && teamModeToggle.checked ? 'team' : 'solo';
  }

  function getLeaderboardEntriesForMode(entries, mode) {
    const wanted = mode === 'team' ? 'team' : 'solo';
    return entries.filter((entry) => (entry.mode || 'solo') === wanted).slice(0, 10);
  }

  function updateLeaderboardTitles(mode) {
    const label = mode === 'team' ? 'Team' : 'Solo';
    if (leaderboardTitle) {
      leaderboardTitle.textContent = `Leaderboard · ${label}`;
    }
    if (gameOverLeaderboardTitle) {
      const runMode = state.lastRunScoreMode === 'team' ? 'Team' : 'Solo';
      gameOverLeaderboardTitle.textContent = `Top ${runMode} Survival Times`;
    }
  }

  function renderLeaderboard(entries, target, mode = 'solo') {
    target.innerHTML = '';
    const filtered = getLeaderboardEntriesForMode(entries, mode);
    if (!filtered.length) {
      const empty = document.createElement('li');
      empty.textContent = mode === 'team'
        ? 'No team runs yet. Create a team and post the first run.'
        : 'No solo runs yet. Start the first one.';
      target.appendChild(empty);
      return;
    }

    filtered.forEach((entry) => {
      const li = document.createElement('li');
      if (mode === 'team') {
        const members = entry.teamMembers && entry.teamMembers.length
          ? entry.teamMembers.join(', ')
          : entry.name;
        li.textContent = `${members} · ${formatTime(entry.time)} · ${entry.kills} kills`;
      } else {
        li.textContent = `${entry.name} · ${formatTime(entry.time)} · ${entry.className}`;
      }
      target.appendChild(li);
    });
  }

  function renderAllLeaderboards(options = {}) {
    const sidebarMode = options.sidebarMode || getSelectedLeaderboardMode();
    const gameOverMode = options.gameOverMode || state.lastRunScoreMode || 'solo';
    updateLeaderboardTitles(sidebarMode);
    renderLeaderboard(state.leaderboard, leaderboardList, sidebarMode);
    renderLeaderboard(state.leaderboard, gameOverLeaderboard, gameOverMode);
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

  function resolveLeaderboardEndpoint() {
    const queryEndpoint = (() => {
      try {
        const params = new URLSearchParams(window.location.search || '');
        return params.get('leaderboardUrl') || '';
      } catch (error) {
        return '';
      }
    })();
    const runtimeEndpoint = String(window.__GLOBAL_LEADERBOARD_URL || '').trim();
    const configuredFetch = String(LEADERBOARD_API.fetchUrl || '').trim();
    const configuredSubmit = String(LEADERBOARD_API.submitUrl || '').trim();
    const endpoint = queryEndpoint || runtimeEndpoint || configuredFetch || configuredSubmit || LEADERBOARD_DEFAULT_ENDPOINT;
    if (!endpoint) return '';
    try {
      return new URL(endpoint, window.location.href).toString();
    } catch (error) {
      return endpoint;
    }
  }

  async function loadLeaderboard() {
    const localFallback = sortLeaderboard(loadLocalLeaderboard());
    state.leaderboard = localFallback;

    if (!LEADERBOARD_API.enabled) {
      return;
    }

    const endpoint = resolveLeaderboardEndpoint();
    if (!endpoint) return;

    try {
      const response = await fetch(endpoint, {
        headers: LEADERBOARD_API.token ? { Authorization: `Bearer ${LEADERBOARD_API.token}` } : {}
      });
      if (!response.ok) return;
      const remote = await response.json();
      if (!Array.isArray(remote)) return;

      state.leaderboard = sortLeaderboard(remote);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES)));
    } catch (error) {
      console.warn('Failed to fetch remote leaderboard:', error);
      state.leaderboard = localFallback;
    }
  }

  async function saveScore(score) {
    if (!LEADERBOARD_API.enabled) {
      const local = loadLocalLeaderboard();
      local.push(normalizeLeaderboardEntry(score));
      state.leaderboard = sortLeaderboard(local);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES)));
      return;
    }

    const endpoint = resolveLeaderboardEndpoint();
    if (!endpoint) {
      const local = loadLocalLeaderboard();
      local.push(normalizeLeaderboardEntry(score));
      state.leaderboard = sortLeaderboard(local);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES)));
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(LEADERBOARD_API.token ? { Authorization: `Bearer ${LEADERBOARD_API.token}` } : {})
        },
        body: JSON.stringify(score)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      let remotePayload = null;
      try {
        remotePayload = await response.json();
      } catch (error) {
        remotePayload = null;
      }

      if (remotePayload && Array.isArray(remotePayload.topScores)) {
        state.leaderboard = sortLeaderboard(remotePayload.topScores);
      } else {
        await loadLeaderboard();
      }
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES)));
    } catch (error) {
      console.warn('Failed to submit remote leaderboard score:', error);
      const local = loadLocalLeaderboard();
      local.push(normalizeLeaderboardEntry(score));
      state.leaderboard = sortLeaderboard(local);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(state.leaderboard.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES)));
    }
  }

  init();
})();

/**
 * Dark War Studio — Template Configurations
 * Defines structured layout data for official 541 • PRIMΣ visual guides.
 */

const DW_TEMPLATES = {
  'equipment-staging': {
    id: 'equipment-staging',
    name: 'What is Staging? (Star Up)',
    category: 'mechanic',
    gameMarkLeft: 'DARK WAR',
    gameMarkRight: 'SURVIVAL',
    mainTitle: 'WHAT IS STAGING? (STAR UP)',
    subtitle: 'Understanding Equipment Tier Upgrades & Multipliers',
    leftCaption: 'EQUIPMENT STAGING OVERVIEW',
    panel1: 'Staging increases base stat scaling by converting duplicate blueprints into star tiers. Each star adds +15% total attributes.',
    panel2: 'Focus staging on Weapon and Armor first. Stat bonuses compound linearly per tier level.',
    statBoost: '+28.4% ATK & DEF MULTIPLIER',
    takeawayTitle: 'KEY TAKEAWAY',
    takeawayText: 'Always prioritize staging S-Tier heroes before upgrading secondary A-Tier equipment.',
    warningText: 'IMPORTANT: Staging resets equipment level to 1, but retains all spent blueprint resources!',
    watermark: '541 • PRIMΣ',
    referenceImage: 'skills/dark-war-studio/references/equipment-staging.png',
    description: 'Mechanic explanation guide with side-by-side screenshot and detailed stat panel callouts.'
  },

  'equipment-priority': {
    id: 'equipment-priority',
    name: 'Top 5 Heroes — Equipment Upgrade Priority',
    category: 'priority',
    gameMarkLeft: 'DARK WAR',
    gameMarkRight: 'SURVIVAL',
    mainTitle: 'TOP 5 HEROES — EQUIPMENT PRIORITY',
    subtitle: 'Optimal Gear Staging & Investment Order for Season 2',
    leftCaption: 'HERO ROW RANKINGS',
    panel1: 'Rank #1 Catherine: Prioritize Exclusive Weapon (Sharp Senses) to Lv 10 before secondary armor.',
    panel2: 'Rank #2 Rex: Focus Heavy Armor for Frontline Damage Reduction & Skill Cooldown.',
    statBoost: 'MAX ATK & DEF SCALING',
    takeawayTitle: 'STRATEGY RECOMMENDATION',
    takeawayText: 'Do not spread upgrade materials across all heroes. Concentrate resources on Top 2 Carry Heroes.',
    warningText: 'CAUTION: Avoid upgrading blue/purple gear past Tier 2; save gems for Golden S-Tier items!',
    watermark: '541 • PRIMΣ',
    referenceImage: 'skills/dark-war-studio/references/equipment-priority.png',
    description: 'Priority ranking guide with hero row highlights, equipment focus tags, and rationale sidebar.'
  },

  'exclusive-weapon-swap': {
    id: 'exclusive-weapon-swap',
    name: 'Exclusive Weapon Swap Guide',
    category: 'swap',
    gameMarkLeft: 'DARK WAR',
    gameMarkRight: 'SURVIVAL',
    mainTitle: 'EXCLUSIVE WEAPON SWAP EVENT',
    subtitle: 'Before & After Swap Transition Guidelines',
    leftCaption: 'BEFORE / AFTER COMPARISON',
    panel1: 'BEFORE: Catherine Lv 15 Sharp Senses (+450 ATK). Target hero Rex currently has unranked Collar.',
    panel2: 'AFTER: Transferred Lv 15 stats to Rex Collar. Catherine receives baseline Senses.',
    statBoost: '100% STAT TRANSFER SUCCESS',
    takeawayTitle: 'PREREQUISITES',
    takeawayText: 'Both heroes must belong to same tier category. Target weapon must not exceed current source rank.',
    warningText: 'NOTICE: Weapon Swap requires 1,000 Swap Scrolls during the active event window.',
    watermark: '541 • PRIMΣ',
    referenceImage: 'skills/dark-war-studio/references/exclusive-weapon-swap.png',
    description: 'Side-by-side comparison card guide with swap transition arrows and requirement strips.'
  },

  'third-skill-guide': {
    id: 'third-skill-guide',
    name: 'Hero Focus — Catherine & Rex Skill Guide',
    category: 'hero',
    gameMarkLeft: 'DARK WAR',
    gameMarkRight: 'SURVIVAL',
    mainTitle: 'CATHERINE — 3RD SKILL MILESTONES',
    subtitle: 'Sharp Senses Tooltip & Icon Unlock Breakdown',
    leftCaption: 'SKILL TOOLTIP & ICON VERIFICATION',
    panel1: 'Sharp Senses (3rd Skill) unlocks at Hero Lv 80. Increases critical hit chance by 18.5% on battle start.',
    panel2: 'Milestone 2: Adds bonus area-of-effect damage to frontline enemies every 4th basic strike.',
    statBoost: '+18.5% CRIT RATE & BURST DAMAGE',
    takeawayTitle: 'UPGRADE MILESTONE',
    takeawayText: 'Match the red skill icon with food & plus symbols to ensure active buff verification.',
    warningText: 'VERIFICATION: Always verify skill tooltip text from live game before committing skill skill books.',
    watermark: '541 • PRIMΣ',
    referenceImage: 'skills/dark-war-studio/references/third-skill-guide.png',
    description: 'Hero spotlight guide with skill tooltip zoom, icon callout, and upgrade milestones.'
  }
};

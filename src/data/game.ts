export type Tier = 'SSS' | 'SS' | 'S' | 'A' | 'B' | 'C'
export interface Fighter { name: string; tier: Tier; element: string; role: string; focus: string; note?: string; image?: string }
export const SOURCE_TIER = 'Gamegoin – Z Universe: Energy Burst Tier List (accessed Dec 22, 2026)'
export const SOURCE_CODES = 'Gamegoin – Z Universe: Energy Burst Codes, last updated Dec 18, 2026'
export const SOURCE_IMAGES = 'Character artwork: Dragon Ball API (dragonball-api.com) and Dragon Ball Wiki (Fandom, dragonball.fandom.com) – official Dragon Ball artwork, accessed Dec 23, 2026'
// Tier, element, role/focus originally transcribed from the Gamegoin tier list cited above. No stats invented beyond that source.
// v2.2 (Dec 23, 2026): community-adjusted tiers – Super Saiyan Blue Vegito A -> S, Toppo SS -> S (see their notes); all other tiers unchanged.
export const fighters: Fighter[] = [
  { name: 'Broly', tier: 'SSS', element: 'Dark', role: 'Warrior / Berserker', focus: 'Angry Rampage self-buff below 30% HP, death immunity', note: 'Current No. 1 pick according to the source tier list.' , image: 'https://dragonball-api.com/transformaciones/Broly_Super_Saiyajin_Legendario_1.webp' },
  { name: 'Vados and Champa', tier: 'SS', element: 'Light', role: 'Support', focus: 'Healing, debuff removal (up to 3)' , image: 'https://static.wikia.nocookie.net/dragonball/images/4/41/VadosWikia_%281%29.jpg/revision/latest/scale-to-width-down/338?cb=20170625154835' },
  { name: 'Golden Frieza', tier: 'SS', element: 'Light', role: 'Warrior / Rage Absorption', focus: 'Steals enemy Rage and shares it with allies – top Rage battery', note: 'Source notes his damage is still below top DPS like Caulifla.' , image: 'https://dragonball-api.com/transformaciones/freezer_gold.webp' },
  { name: 'Goku Black (Rose)', tier: 'SS', element: 'Dark', role: 'Warrior / Counterattack Execute', focus: 'DOT, Silence, Stun, Rage Lock, Lifesteal, True Damage, Execute', note: 'Editorial note (Fabian, 74h played): felt noticeably weaker in real fights than this ranking suggests – treat as to be verified in practice.' , image: 'https://static.wikia.nocookie.net/dragonball/images/1/13/Screenshot_%282%29.png/revision/latest/scale-to-width-down/400?cb=20190211123553' },
  { name: 'Super Saiyan 4 Vegeta', tier: 'SS', element: 'Light', role: 'Assassin / Assist Burst', focus: 'High single-target scaling, team Crit/ATK buffs' , image: 'https://dragonball-api.com/transformaciones/vegeta%20ssj4.webp' },
  { name: 'Super Saiyan Caulifla', tier: 'SS', element: 'Dark', role: 'Elemental / AOE Burst', focus: 'Best raw DPS numbers in the source list, strong survivability', note: 'Editorial anchor (Fabian): one of the strongest fighters in real gameplay.' , image: 'https://static.wikia.nocookie.net/dragonball/images/6/6b/Caulif.png/revision/latest/scale-to-width-down/266?cb=20170721060144' },
  { name: 'Kami Piccolo', tier: 'SS', element: 'Battle', role: 'Support / Ally Buff', focus: 'Team ATK, Lifesteal and Haste buffs' , image: 'https://dragonball-api.com/characters/picolo_normal.webp' },
  { name: 'Vegito', tier: 'SS', element: 'Light', role: 'Warrior / Tank', focus: 'Taunt, Stun, Damage Reduction, self-healing' , image: 'https://dragonball-api.com/transformaciones/Vegetto.webp' },
  { name: 'Tournament of Power No. 17', tier: 'SS', element: 'Dark', role: 'Support', focus: 'High healing, team Ultimate DMG Taken Reduction' , image: 'https://dragonball-api.com/characters/17_Artwork.webp' },
  { name: 'Jiren', tier: 'SS', element: 'Unknown', role: 'Warrior', focus: 'Limited UTR fighter – full skill details to be verified in game.', note: 'Added Dec 25, 2026 – not covered by the original Gamegoin list. SS placement is editorial: the site owner plays Jiren in his main team (Lv. 850, limited UTR) and community feedback rates the UTR fighters at the top.' , image: 'https://dragonball-api.com/characters/Jiren.webp' },
  { name: 'Super Saiyan Blue Goku', tier: 'S', element: 'Dark', role: 'Assassin / Burst Combo', focus: 'Destruction debuff: enemy DEF -20%; best Sub-DPS, pairs with Caulifla', note: 'Top of S tier: the best Sub-DPS in this range – pair him with Caulifla. His Destruction debuff cuts enemy DEF by 20%, but his own damage scaling keeps him below SS as a main DPS.' , image: 'https://dragonball-api.com/transformaciones/goku_ssjb.webp' },
  { name: 'Toppo', tier: 'S', element: 'Dark', role: 'Warrior', focus: 'Destruction State debuffs, True Damage, Collapse, revive once per battle', note: 'Community-adjusted v2 (Dec 23, 2026): moved down from SS to S – Revive, True Damage and Collapse are strong, but his damage and overall impact sit below the SS core.' , image: 'https://dragonball-api.com/characters/Toppo.webp' },
  { name: 'Zamasu', tier: 'S', element: 'Light', role: 'Support', focus: 'Revive, healing, offensive buffs' , image: 'https://static.wikia.nocookie.net/dragonball/images/5/59/Zamasu_DBS_Ep_53_006.png/revision/latest/scale-to-width-down/532?cb=20180820041712' },
  { name: 'Whis', tier: 'S', element: 'Light', role: 'Support / Soul Link', focus: 'Damage sharing, massive healing and shield, debuff dispel' , image: 'https://dragonball-api.com/characters/Whis_DBS_Broly_Artwork.webp' },
  { name: 'Goku Black', tier: 'S', element: 'Skill', role: 'Elemental / Imprison Core', focus: 'Imprison chance, guaranteed Weakness, HP regeneration' , image: 'https://static.wikia.nocookie.net/dragonball/images/1/13/Screenshot_%282%29.png/revision/latest/scale-to-width-down/400?cb=20190211123553' },
  { name: 'Super Saiyan Blue Vegeta', tier: 'S', element: 'Light', role: 'Elemental', focus: 'Teamwide ATK/Crit buff, self-healing' , image: 'https://dragonball-api.com/transformaciones/vegeta%20SSJB.webp' },
  { name: 'Mystic Gohan', tier: 'S', element: 'Dark', role: 'Elemental / Collapse Burst', focus: 'AOE, Collapse and Stun; grows stronger as enemies fall' , image: 'https://dragonball-api.com/transformaciones/gohan_ultimate.webp' },
  { name: 'Frieza', tier: 'S', element: 'SPD', role: 'Elemental', focus: 'Bleed-based damage, Silence' , image: 'https://dragonball-api.com/characters/Freezer.webp' },
  { name: 'Bojack', tier: 'S', element: 'Battle', role: 'Assassin', focus: 'AOE Silence chance, ATK steal, Burn' , image: 'https://static.wikia.nocookie.net/dragonball/images/2/29/Bojack.BojackUnbound.png/revision/latest/scale-to-width-down/600?cb=20230626181902' },
  { name: 'Super Saiyan Cabba', tier: 'S', element: 'Skill', role: 'Elemental / AOE Bleed', focus: 'Guaranteed Imprison, team DEF reduction on enemies' , image: 'https://static.wikia.nocookie.net/dragonball/images/8/8c/Cabba_Dragon_Ball_Super_Episode_37.png/revision/latest/scale-to-width-down/339?cb=20210419202430' },
  { name: 'Ginyu', tier: 'S', element: 'Skill', role: 'Warrior / Tank', focus: 'Taunt, Immobilize, self-healing' , image: 'https://dragonball-api.com/characters/ginyu.webp' },
  { name: 'Super Saiyan Blue Vegito', tier: 'S', element: 'Light', role: 'Elemental / Burst Control', focus: 'Random Potential buffs; high base stats (UTR)', note: 'Community-adjusted v2 (Dec 23, 2026): moved up from A to S – his UTR base stats and Potential upside are too high for A, but the kit is swingy: the Potential buffs are random and his skill scaling is low, so he earns S on stats and potential, not SS.' , image: 'https://dragonball-api.com/transformaciones/VEGITO%20SSJB.webp' },
  { name: 'Super Saiyan Kale', tier: 'A', element: 'Skill', role: 'Warrior', focus: 'Physical Enhancement stacks, HP-scaling damage' , image: 'https://static.wikia.nocookie.net/dragonball/images/d/df/Kale_01.png/revision/latest/scale-to-width-down/257?cb=20171227051452' },
  { name: 'Tournament of Power No. 18', tier: 'A', element: 'Dark', role: 'Warrior', focus: 'Collapse applier, Silence and Stun' , image: 'https://dragonball-api.com/characters/Androide_18_Artwork.webp' },
  { name: 'Android 21', tier: 'A', element: 'Skill', role: 'Support', focus: 'Debuff cleanse, shielding' , image: 'https://static.wikia.nocookie.net/dragonball/images/1/17/DBH_Universe_Mission_2_-_Android_21.png/revision/latest/scale-to-width-down/360?cb=20230807202034' },
  { name: 'Android 16', tier: 'A', element: 'SPD', role: 'Support / Battlefield Aura', focus: 'Ally HP and Crit Rate, Damage Reduction' , image: 'https://dragonball-api.com/characters/Androide_16.webp' },
  { name: 'Super Saiyan Trunks', tier: 'A', element: 'Battle', role: 'Elemental', focus: 'Burn DPS, heals when an enemy dies' , image: 'https://dragonball-api.com/transformaciones/trunks_ssj-removebg-preview.webp' },
  { name: 'Cell', tier: 'A', element: 'Battle', role: 'Assassin', focus: 'Stun and Knock-up, small self-healing' , image: 'https://dragonball-api.com/transformaciones/cell%20perfect.webp' },
  { name: 'Super Saiyan Gotenks', tier: 'A', element: 'Light', role: 'Assassin', focus: 'Single-target burst, Seal, self Haste' , image: 'https://dragonball-api.com/transformaciones/gotenks%20ssj.webp' },
  { name: 'Android 17', tier: 'A', element: 'Battle', role: 'Support', focus: 'Defensive healing and shield' , image: 'https://dragonball-api.com/characters/17_Artwork.webp' },
  { name: 'Cooler', tier: 'A', element: 'Skill', role: 'Warrior', focus: 'HP-scaling DPS, guaranteed Vulnerable' , image: 'https://static.wikia.nocookie.net/dragonball/images/4/4e/Cooler%27s_Revenge_-_Cooler_prepares_to_transform.png/revision/latest/scale-to-width-down/591?cb=20250111151725' },
  { name: 'Super Saiyan Gohan', tier: 'A', element: 'SPD', role: 'Warrior', focus: 'Bleed DPS, Dodge and Lifesteal' , image: 'https://dragonball-api.com/transformaciones/gohan_ssj-removebg-preview.webp' },
  { name: 'Majin Buu', tier: 'A', element: 'Skill', role: 'Elemental', focus: 'AOE Imprison, invincibility and HP regen on fatal damage' , image: 'https://dragonball-api.com/characters/BuuGordo_Universo7.webp' },
  { name: 'Full Power Master Roshi', tier: 'A', element: 'SPD', role: 'Warrior', focus: 'AOE Ultimate Silence, healing / Damage Reduction trade-off' , image: 'https://dragonball-api.com/characters/roshi.webp' },
  { name: 'East Supreme Kai Shin', tier: 'A', element: 'Skill', role: 'Support', focus: 'Single-target healing, revive, ATK buff' , image: 'https://dragonball-api.com/characters/Kaio-shin_del_este_Artwork.webp' },
  { name: 'Xiaofang', tier: 'A', element: 'SPD', role: 'Assassin', focus: 'Rare team Haste aura, enemy DEF reduction' , image: 'https://static.wikia.nocookie.net/dragonball/images/1/1c/Super_Hero_-_Pan_artwork_2.png/revision/latest/scale-to-width-down/289?cb=20250923210359' },
  { name: 'Ribrianne', tier: 'A', element: 'SPD', role: 'Support', focus: 'Healing, Physical DMG Reduction and DEF buffs' , image: 'https://static.wikia.nocookie.net/dragonball/images/4/41/Brianne_at_Tournament.png/revision/latest/scale-to-width-down/272?cb=20170703160022' },
  { name: 'Dabura', tier: 'A', element: 'Battle', role: 'Elemental', focus: 'Stun and Vulnerable on Burned targets' , image: 'https://static.wikia.nocookie.net/dragonball/images/a/ab/Dabura_becoming_Supreme_Demon_King_after_usurping_Abura.png/revision/latest/scale-to-width-down/600?cb=20250124223335' },
  { name: 'Kibito', tier: 'A', element: 'SPD', role: 'Warrior', focus: 'Team Stun, Bleed, Lifesteal' , image: 'https://dragonball-api.com/characters/Kibito_Artwork.webp' },
  { name: 'Android 13', tier: 'A', element: 'Skill', role: 'Elemental', focus: 'Enemy Haste and healing reduction via Weakness stacks' , image: 'https://dragonball-api.com/characters/Androide13normal.webp' },
  { name: 'Krillin', tier: 'B', element: 'SPD', role: 'Warrior', focus: 'Justice/Fearless stacks scale damage and tankiness' , image: 'https://dragonball-api.com/characters/Krilin_Universo7.webp' },
  { name: 'Android 18', tier: 'B', element: 'Battle', role: 'Assassin', focus: 'Burn DPS' , image: 'https://dragonball-api.com/characters/Androide_18_Artwork.webp' },
  { name: 'Super Saiyan Vegeta', tier: 'B', element: 'SPD', role: 'Elemental', focus: 'Execute follow-ups, defensive utility vs Weakened enemies' , image: 'https://dragonball-api.com/transformaciones/vegeta%20SSJ%20(2).webp' },
  { name: 'King Cold', tier: 'B', element: 'Battle', role: 'Warrior', focus: 'Burn, DEF buffs and shield' , image: 'https://static.wikia.nocookie.net/dragonball/images/2/22/King_Cold_episode_122.png/revision/latest/scale-to-width-down/600?cb=20241217033208' },
  { name: 'Pikkon', tier: 'B', element: 'Dark', role: 'Warrior', focus: 'High Taunt chance, Dodge into Haste' , image: 'https://static.wikia.nocookie.net/dragonball/images/b/b1/Pikkon_DBZ_Ep_198_003.png/revision/latest/scale-to-width-down/356?cb=20170916231851' },
  { name: 'Super Saiyan Son Goku', tier: 'B', element: 'Light', role: 'Elemental', focus: 'Damage on enemy defeat, small Dodge chance' , image: 'https://dragonball-api.com/transformaciones/goku_ssj.webp' },
  { name: 'Botamo', tier: 'B', element: 'Battle', role: 'Warrior', focus: 'Silence, death prevention, Burn' , image: 'https://static.wikia.nocookie.net/dragonball/images/f/f1/Botamo_Super_ep_32_HD_profile.png/revision/latest/scale-to-width-down/475?cb=20170724092514' },
  { name: 'Janemba', tier: 'C', element: 'Dark', role: 'Assassin', focus: 'Low-Rage damage – low scaling per source' , image: 'https://dragonball-api.com/transformaciones/Janemba_artwork_SDBH.webp' },
  { name: 'Wizard Babidi', tier: 'C', element: 'Battle', role: 'Elemental', focus: 'Crit stacking, single-target Burn' , image: 'https://dragonball-api.com/characters/Babidi_Artwork.webp' },
  { name: 'Frost', tier: 'C', element: 'Battle', role: 'Warrior', focus: 'Damage Reduction and self-healing, low damage per source' , image: 'https://static.wikia.nocookie.net/dragonball/images/4/4b/FrostFinalForm.png/revision/latest/scale-to-width-down/285?cb=20170724232039' },
  { name: 'Turles', tier: 'C', element: 'Skill', role: 'Assassin', focus: 'Imprison chance, low damage per source' , image: 'https://static.wikia.nocookie.net/dragonball/images/0/0b/The_Tree_of_Might_-_Turles_looking_down_at_Gohan.jpg/revision/latest/scale-to-width-down/576?cb=20261215030210' },
  { name: 'Uub', tier: 'C', element: 'Skill', role: 'Warrior', focus: 'Constant self-healing, low damage per source' , image: 'https://static.wikia.nocookie.net/dragonball/images/f/f8/Uub.jpg/revision/latest?cb=20171214122930' },
  { name: 'Kakunsa', tier: 'C', element: 'SPD', role: 'Elemental', focus: 'Many debuffs, low trigger chances per source' , image: 'https://static.wikia.nocookie.net/dragonball/images/5/58/Sanka2.png/revision/latest/scale-to-width-down/286?cb=20170810105434' },
  { name: 'Bardock', tier: 'C', element: 'Light', role: 'Elemental', focus: 'AOE DPS, guaranteed short Stun' , image: 'https://dragonball-api.com/characters/Bardock_Artwork.webp' },
  { name: 'Mr. Satan', tier: 'C', element: 'SPD', role: 'Elemental', focus: 'Bleed application, starting Rage' , image: 'https://dragonball-api.com/characters/Mr_Satan_DBSuper.webp' },
]
export interface Code { code: string; reward: string; added?: string }
export const codes: Code[] = [
  { code: 'DISCORD1218', reward: '5 Super Radar, 50k Zeni, 50k Hero EXP', added: 'Dec 18, 2026' },
  { code: 'DISCORD1211', reward: '200 Advancement Stone', added: 'Dec 11, 2026' },
  { code: 'DISCORD1204', reward: '5 Super Radar, 50k Zeni, 50k Hero EXP', added: 'Dec 4, 2026' },
  { code: 'DISCORD1127', reward: '200 Advancement Stone, 10 Advanced Radar, 288 Diamonds', added: 'Nov 27, 2026' },
  { code: 'DISCORD1120', reward: '5 Super Radar, 50k Zeni, 50k Hero EXP', added: 'Nov 20, 2026' },
  { code: 'DISCORD1113', reward: '200 Advancement Stone, 10 Advanced Radar, 288 Diamonds' },
  { code: 'DISCORD1106', reward: '5 Super Radar, 50k Zeni, 50k Hero EXP' },
  { code: 'HALLOWEEN26', reward: '200 Advancement Stone, 20 Advanced Radar, 888 Diamonds' },
  { code: 'DISCARD1030', reward: '200 Advancement Stone, 10 Advanced Radar, 288 Diamonds' },
  { code: 'DB666', reward: '20 Advanced Radar, 100k Zeni, 100 Diamonds' },
  { code: 'SA666', reward: '10 Advanced Radar, 200 Diamonds' },
  { code: 'SA999', reward: '3 Advanced Treasure Map, 50k Zeni' },
  { code: 'VIP666', reward: 'Free rewards – exact reward to be verified in game', added: 'Listed by other code trackers (Oct 2026), not on the Gamegoin list' },
]

// --- v2 helpers: slugs, meta roster, rule-based teammate picks ---------------

/** URL slug for a fighter name, e.g. "Goku Black (Rose)" -> "goku-black-rose". */
export function fighterSlug(name: string): string {
  return name.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}
/** Map slug -> fighter. Slugs are checked for collisions at build time by the
 *  sitemap generation and are unique for the current 55-fighter roster. */
export const fightersBySlug: Map<string, Fighter> = (() => {
  const m = new Map<string, Fighter>()
  for (const f of fighters) {
    const s = fighterSlug(f.name)
    if (m.has(s)) throw new Error(`Slug collision: ${s}`)
    m.set(s, f)
  }
  return m
})()

const tierRank: Record<Tier, number> = { SSS: 0, SS: 1, S: 2, A: 3, B: 4, C: 5 }
const roleHas = (f: Fighter, kw: string) => f.role.includes(kw)
const isSupport = (f: Fighter) => roleHas(f, 'Support')
const isTank = (f: Fighter) => roleHas(f, 'Tank')
const isDps = (f: Fighter) => !isSupport(f) && (roleHas(f, 'Warrior') || roleHas(f, 'Assassin') || roleHas(f, 'Elemental'))

/** Editorial synergy picks, purely rule-based from the roster data above:
 *  supports get top DPS + a tank, tanks get supports + DPS, DPS fighters get
 *  supports + a tank + another DPS. No in-game synergy effects are claimed. */
export function bestTeammates(f: Fighter): Fighter[] {
  const others = fighters.filter(o => o.name !== f.name)
  const byTier = (a: Fighter, b: Fighter) => tierRank[a.tier] - tierRank[b.tier] || fighters.indexOf(a) - fighters.indexOf(b)
  let picks: Fighter[]
  if (isSupport(f)) picks = [...others.filter(isDps).sort(byTier).slice(0, 3), ...others.filter(isTank).sort(byTier).slice(0, 1)]
  else if (isTank(f)) picks = [...others.filter(isSupport).sort(byTier).slice(0, 2), ...others.filter(isDps).sort(byTier).slice(0, 2)]
  else picks = [...others.filter(isSupport).sort(byTier).slice(0, 2), ...others.filter(isTank).sort(byTier).slice(0, 1), ...others.filter(isDps).sort(byTier).slice(0, 1)]
  return [...new Map(picks.map(p => [p.name, p])).values()].slice(0, 4)
}

export type MetaGroup = 'Core' | 'Strong' | 'Bench'
export interface MetaPick { name: string; group: MetaGroup; reason: string; editorial?: string }
/** The editor's known roster (Fabian's own fighters), ranked by long-term meta
 *  value – roles and synergies over momentary power. Reasons are derived only
 *  from the focus texts of the tier-list source above; the two editorial
 *  verdicts are Fabian's hands-on impressions (74h played), labelled as such. */
export const metaRoster: MetaPick[] = [
  { name: 'Super Saiyan Caulifla', group: 'Core', reason: 'Main DPS of the roster: the source list credits her with the best raw DPS numbers and strong survivability – she is the damage dealer everything else in the team is built around.', editorial: 'Editorial verdict (Fabian, 74h played): one of the strongest fighters in real fights – practice confirms the paper ranking here.' },
  { name: 'Golden Frieza', group: 'Core', reason: 'The team’s Rage battery: he steals enemy Rage and shares it with all allies, so the whole team’s Ultimates come out more often. A synergy piece first, damage dealer second – and hard to kill for a Warrior.' },
  { name: 'Kami Piccolo', group: 'Core', reason: 'Team-wide multiplier: ATK, Lifesteal and Haste buffs for all allies raise the output and sustain of every other slot at the same time.' },
  { name: 'Whis', group: 'Core', reason: 'The sustain core: damage sharing (Soul Link), massive healing and a shield, plus debuff dispel. He keeps the DPS alive long enough for the Rage engine and the buffs to pay off.' },
  { name: 'Super Saiyan Blue Vegeta', group: 'Strong', reason: 'Second buffer and hybrid damage: his teamwide ATK/Crit buff stacks on top of Piccolo’s buffs, and self-healing lets him stay in the fight without needing a support slot of his own.' },
  { name: 'Super Saiyan Blue Goku', group: 'Strong', reason: 'Sub-DPS next to Caulifla – the source list suggests exactly this pairing. Burst combo damage plus a DEF-reduction debuff that makes the main DPS hit harder.' },
  { name: 'Android 17', group: 'Strong', reason: 'Second sustain layer: defensive healing and a shield. Overlaps with Whis on paper, but valuable in modes where one support is not enough or the roster is split across teams.' },
  { name: 'Majin Buu', group: 'Bench', reason: 'Durable control option: AOE Imprison plus invincibility and HP regeneration on fatal damage. Situational – bring him when survivability and crowd control matter more than raw damage.' },
  { name: 'Goku Black (Rose)', group: 'Bench', reason: 'On paper an SS-tier kit (DOT, Silence, Stun, Rage Lock, Lifesteal, True Damage, Execute) – but he sits on the bench in this ranking on editorial grounds, see the note.', editorial: 'Editorial downgrade (Fabian, 74h played): in real fights he felt noticeably weaker than his SS ranking suggests. The source tier stays SS – this recommendation deliberately does not follow it until practice proves otherwise.' },
]

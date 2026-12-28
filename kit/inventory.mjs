// The full animation inventory for the viewer: every animation the engine
// draws, every variation axis (swing families, crest shapes, perch takes,
// three-point takes, tricks, vaults, dances), and every superseded version
// the commit history records — each with the commit that introduced it so
// the production tag can be computed mechanically (ancestor of the deployed
// commit = live; otherwise landed-not-live; era captures = historical).
//
// The production commit is resolved at catalog build time from the game
// registry's lastDeploy record.

// Swing take segments share the release srcFn; the pin (?take=N&vary=.75)
// selects the family. Only the cast-only families (5..13) get their own
// clips — the grounded families (1..4) fire from the idle cadence and ride
// the idle/walk/run clips; family 0 is the base pendulum on swing-point.
const TAKE_INTRO = {
  5: ['466e72e', '2026-12-21'], 6: ['466e72e', '2026-12-21'],
  7: ['12e788a', '2026-12-25'], 8: ['4ba8ea3', '2026-12-26'],
  9: ['cb4a941', '2026-12-26'], 10: ['f878417', '2026-12-26'],
  11: ['8850b45', '2026-12-26'], 12: ['70b6e09', '2026-12-27'],
  13: ['acdf63c', '2026-12-27'],
}
const SHAPE_INTRO = {
  0: ['9ae7db2', '2026-12-13'], 1: ['9ae7db2', '2026-12-13'],
  2: ['9ae7db2', '2026-12-13'], 3: ['9ae7db2', '2026-12-13'],
  4: ['12e788a', '2026-12-25'], 5: ['4ba8ea3', '2026-12-26'],
  6: ['cb4a941', '2026-12-26'], 7: ['f878417', '2026-12-26'],
  8: ['8850b45', '2026-12-26'], 9: ['70b6e09', '2026-12-27'],
  10: ['acdf63c', '2026-12-27'],
}
export const TAKE_NAMES = {
  0: 'The pendulum (base)', 1: 'The fast low pendulum', 2: 'The gather',
  3: 'The running exchange', 4: 'The turn across the body', 5: 'The speed line',
  6: 'The lazy hang', 7: 'The plumb', 8: 'The swan', 9: 'The swallow',
  10: 'The helix', 11: 'The sail', 12: 'The compass', 13: 'The kite',
}
export const SHAPE_NAMES = {
  0: 'The arch', 1: 'The hurdle', 2: 'The float', 3: 'The star',
  4: 'The reach', 5: 'The coil', 6: 'The pike', 7: 'The needle',
  8: 'The hammock', 9: 'The scroll', 10: 'The drop',
}

// Every current (non-era) clip the capture produces. intro = the commit the
// animation or variation first drew (for the production tag).
export const ITEMS = [
  // Motion
  {id:'idle', label:'Idle', group:'Motion', intro:['63b6f61','2026-12-13']},
  {id:'walk', label:'Walk', group:'Motion', intro:['9ae7db2','2026-12-13']},
  {id:'run', label:'Run', group:'Motion', intro:['9ae7db2','2026-12-13'],
    note:'the ground-run carriage (2b4bb97) rides this clip'},
  {id:'sprint', label:'Sprint', group:'Motion', intro:['9ae7db2','2026-12-13']},
  {id:'skid', label:'Skid', group:'Motion', intro:['9ae7db2','2026-12-13']},
  {id:'perch', label:'Perch (ledge crouch)', group:'Motion', intro:['6e98946','2026-12-23'],
    note:'redrawn d760f6b, arms solved d20caa8'},
  {id:'windup', label:'Wind-up crouch', group:'Motion', intro:['d6ff48b','2026-12-23']},
  // Held perch takes
  {id:'perch-hold', label:'Perch — gargoyle', group:'Held perch', intro:['6bd1685','2026-12-24'],
    note:'the beam plant; arms solved onto the deck by d20caa8'},
  {id:'perch-rest', label:'Perch — rest', group:'Held perch', intro:['6bd1685','2026-12-24'],
    note:'sits back with nothing to take; re-aimed 9a73bb4'},
  // Vaults (the obstacle stream: hurdle when rise<.57, the braced vault
  // above it, the speed vault out of a run, and the family-styled variants)
  {id:'vault-step', label:'Vault — the braced step (low)', group:'Vaults',
    intro:['4f55026','2026-12-28'], pin:'take=4&vary=.5',
    note:'the hurdle: rise under .57, one leg swung over'},
  {id:'vault', label:'Vault (braced)', group:'Vaults',
    intro:['6bd5b74','2026-12-28'], pin:'take=4&vary=.5',
    note:'the running vault physics 3.1: hand planted, hips over the top'},
  {id:'vault-speed', label:'The speed vault', group:'Vaults',
    intro:['3cee498','2026-12-28'], pin:'take=4&vary=.5',
    note:'taken out of a run: one hand on the top, hips rolled over it, both legs swept long to the free side'},
  {id:'vault-tuck', label:'Vault — the tuck variant', group:'Vaults',
    intro:['6bd5b74','2026-12-28'], pin:'take=2&vary=.5',
    note:'the gather family riding the vault'},
  {id:'vault-split', label:'Vault — the split variant', group:'Vaults',
    intro:['6bd5b74','2026-12-28'], pin:'take=1&vary=.5'},
  {id:'vault-turn', label:'Vault — the turn variant', group:'Vaults',
    intro:['6bd5b74','2026-12-28'], pin:'take=3&vary=.5'},
  // Air
  {id:'jump', label:'Jump', group:'Air', intro:['63b6f61','2026-12-13']},
  {id:'fall', label:'Fall (passive)', group:'Air', intro:['63b6f61','2026-12-13'],
    note:'rides the family pose into the universal descent take'},
  {id:'dive', label:'Dive (Q press)', group:'Air', intro:['63b6f61','2026-12-13'],
    note:'every tap redraws the family out of the fourteen weights'},
  {id:'descent-long', label:'Descent — the universal take', group:'Air',
    intro:['9ae7db2','2026-12-13'], note:'15 keyframes; shoulder-slip entry, mid-fall whole turn, streamline'},
  {id:'descent-steep', label:'Descent — steep headfirst entry', group:'Air',
    intro:['9ae7db2','2026-12-13'], note:'past 35 m/s the entry goes headfirst at clock 1.14'},
  {id:'spear', label:'The spear dive', group:'Air', intro:['9ae7db2','2026-12-13'],
    note:'dive stacked at 26→42 m/s, pinned on family 0 for the full spear arms'},
  {id:'wallrun', label:'Wall run', group:'Air', intro:['9ae7db2','2026-12-13'],
    note:'stride re-landed from the mp-port formulas (8253801, restored Dec 25)'},
  {id:'glide', label:'Glide (web wings)', group:'Air', intro:['66d1eb0','2026-12-21'],
    note:'fuel sweeps full to sag; the wing droops as it empties'},
  {id:'swim', label:'Swim', group:'Air', intro:['63b6f61','2026-12-13']},
  // Swing
  {id:'swing-point', label:'Swing (base pendulum, family 0)', group:'Swing',
    intro:['63b6f61','2026-12-13'], note:'the whip through the bottom of the arc landed 96a91ad'},
  {id:'swing-corner', label:'Swing around a corner', group:'Swing',
    intro:['9ae7db2','2026-12-13']},
  {id:'zip', label:'Zip line', group:'Swing', intro:['9ae7db2','2026-12-13'],
    note:'keeps working after the yank (b5f9335)'},
  {id:'line-idle', label:'Held-line idle (the dangle sway)', group:'Swing',
    intro:['93c2962','2026-12-24'], note:'hang still past ~3s and the hold sinks into the lazy dangle'},
  // Swing families (the cast-only takes 5..13)
  ...Object.entries(TAKE_INTRO).map(([n,[commit,date]])=>({
    id:`take-${n}-${{5:'speedline',6:'lazyhang',7:'plumb',8:'swan',9:'swallow',
      10:'helix',11:'sail',12:'compass',13:'kite'}[n]}`,
    label:TAKE_NAMES[n], group:'Swing families', intro:[commit,date],
    pin:`take=${n}&vary=.75`, note:'cast-only: offered only off a line',
  })),
  // Crest shapes (the release figures)
  ...Object.entries(SHAPE_INTRO).map(([n,[commit,date]])=>({
    id:`hang-${n}-${{0:'arch',1:'hurdle',2:'float',3:'star',4:'reach',5:'coil',
      6:'pike',7:'needle',8:'hammock',9:'scroll',10:'drop'}[n]}`,
    label:SHAPE_NAMES[n], group:'Crest shapes', intro:[commit,date],
    pin:`shape=${n}&vary=.3`, note:'the top-of-arc figure; pinned with ?shape=',
  })),
  // Landings
  {id:'land-step', label:'Landing — step', group:'Landings', intro:['63b6f61','2026-12-13']},
  {id:'land-crouch', label:'Landing — crouch', group:'Landings', intro:['63b6f61','2026-12-13']},
  {id:'land-roll', label:'Landing — roll', group:'Landings', intro:['63b6f61','2026-12-13']},
  {id:'land-three', label:'Three-point — thrown-back take', group:'Landings',
    intro:['6a6237c','2026-12-19'], pin:'vary=.1'},
  {id:'land-three-b', label:'Three-point — the bow take', group:'Landings',
    intro:['12e788a','2026-12-25'], pin:'vary=.9',
    note:'chest heights split per take in 4ed307a'},
  // Tricks (the release flourishes)
  {id:'trick-flip', label:'Trick — front flip (tuck)', group:'Tricks', intro:['0494f93','2026-12-14'], pin:'trick=flip'},
  {id:'trick-back', label:'Trick — backflip', group:'Tricks', intro:['0494f93','2026-12-14'], pin:'trick=back'},
  {id:'trick-front', label:'Trick — flat front tuck', group:'Tricks', intro:['0494f93','2026-12-14'], pin:'trick=front'},
  {id:'trick-twist', label:'Trick — twist', group:'Tricks', intro:['9ae7db2','2026-12-13'], pin:'trick=twist'},
  {id:'trick-barrel', label:'Trick — barrel roll', group:'Tricks', intro:['9ae7db2','2026-12-13'], pin:'trick=barrel'},
  {id:'trick-cork', label:'Trick — corkscrew', group:'Tricks', intro:['466e72e','2026-12-21'], pin:'trick=cork'},
  {id:'trick-double', label:'Trick — the double (two whole turns)', group:'Tricks', intro:['466e72e','2026-12-21'], pin:'trick=double',
    note:'called by direction since 95cdf35 (back→backflip, side→barrel, both→corkscrew)'},
  // Line work
  {id:'launch', label:'Line launch', group:'Line work', intro:['9ae7db2','2026-12-13']},
  {id:'hoist', label:'Ledge hoist', group:'Line work', intro:['9ae7db2','2026-12-13']},
  {id:'catch', label:'Line catch (arrest)', group:'Line work', intro:['9ae7db2','2026-12-13'],
    note:'envelope split: shoulders load fast, torso follows, legs trail (b713c9e + 850f60f)'},
  // Dances & emotes
  {id:'dance-moonwalk', label:'Moonwalk', group:'Dances', intro:['78b213a','2026-12-16']},
  {id:'dance-sway', label:'Hip sway', group:'Dances', intro:['78b213a','2026-12-16']},
  {id:'dance-gun', label:'Finger gun', group:'Dances', intro:['de363b1','2026-12-25'],
    note:'whole-body redraw: cocked hip, counter-tilted chest'},
  {id:'dance-wave', label:'Wave', group:'Dances', intro:['de363b1','2026-12-25']},
  {id:'dance-heart', label:'Heart', group:'Dances', intro:['78b213a','2026-12-16']},
  {id:'dance-box', label:'Boxing', group:'Dances', intro:['78b213a','2026-12-16']},
  {id:'dance-stretch', label:'Big stretch', group:'Dances', intro:['8edefce','2026-12-26']},
  {id:'dance-peace', label:'Peace sign', group:'Dances', intro:['8edefce','2026-12-26']},
  {id:'dance-bow', label:'Take a bow', group:'Dances', intro:['8edefce','2026-12-26']},
]

// The superseded versions: each era is a game commit whose capture build
// records the listed segments as they drew BEFORE the named change landed.
// Clip ids in the data dir are `<era>__<segment>`.
export const ERAS = [
  {id:'precarriage', commit:'2b4bb97^', date:'2026-12-27', chars:'all',
   label:'Run — before the ground-run carriage',
   segments:['run','walk','sprint','skid'],
   note:'the carriage layer (locomotion.patch, 2b4bb97) banks turns, drives off the mark, sits back to stop — the run before it carried no weight'},
  {id:'prevault', commit:'3cee498^', date:'2026-12-28', chars:'all',
   label:'Vault — before the speed-vault pose',
   segments:['vault-speed','vault'],
   note:'a run-vault drew the generic braced shape before 3cee498 gave the swept-legs speed vault'},
  {id:'preik', commit:'d20caa8^', date:'2026-12-26', chars:'all',
   label:'Perch — before the solved arms',
   segments:['perch-hold','perch-rest','perch'],
   note:'the gargoyle\u2019s arms were drawn from euler goals before the two-bone IK planted them (d41ca4f+a28ac70 landed take-aware)'},
  {id:'prereaim', commit:'93c2962', date:'2026-12-24', chars:'all',
   label:'Perch — the backswing gargoyle (the shipped fault)',
   segments:['perch-hold','perch-rest'],
   note:'the arm goals rode the backswing\u2019s negative swing — hands planted behind the hips, shoulders shrugged into a crab; re-aimed forward in 9a73bb4'},
  {id:'preledge', commit:'d760f6b^', date:'2026-12-26', chars:'all',
   label:'Perch — before the ledge crouch',
   segments:['perch'],
   note:'the perch drew as a squat before d760f6b made it a ledge crouch (knees forward and up, palm on the edge)'},
  {id:'prebow', commit:'12e788a^', date:'2026-12-25', chars:'all',
   label:'Three-point — single-take era',
   segments:['land-three'],
   note:'only the thrown-back take existed before 12e788a added the bow'},
  {id:'pre3ptchest', commit:'4ed307a^', date:'2026-12-26', chars:'all',
   label:'Three-point — before the chest-height split',
   segments:['land-three','land-three-b'],
   note:'both takes drew the same chest height before 4ed307a folded the bow deep and lifted the thrown-back'},
  {id:'precatch2', commit:'850f60f^', date:'2026-12-24', chars:'all',
   label:'Catch — stage one envelopes',
   segments:['catch'],
   note:'the torso recovers first, the legs trail — before stage two gave the shoulders their own fast load-and-spring'},
  {id:'precatch1', commit:'b713c9e^', date:'2026-12-24', chars:'all',
   label:'Catch — before the envelopes',
   segments:['catch'],
   note:'one blended arrest, no envelope split'},
  {id:'prezip', commit:'b5f9335^', date:'2026-12-27', chars:'all',
   label:'Zip — before the yank fix',
   segments:['zip'],
   note:'the zip stopped reading after the yank; b5f9335 keeps it alive with one knee drawn up'},
  {id:'prewhip', commit:'96a91ad^', date:'2026-12-26', chars:'all',
   label:'Swing — before the bottom-of-arc whip',
   segments:['swing-point'],
   note:'the swing whips through the bottom and opens its legs out front since 96a91ad'},
  {id:'pregunwave', commit:'de363b1^', date:'2026-12-25', chars:'all',
   label:'Gun & wave — before the whole-body redraw',
   segments:['dance-gun','dance-wave'],
   note:'the finger gun and the wave used less of the body before de363b1'},
  {id:'prebind', commit:'88c0b4d^', date:'2026-12-26', chars:'all',
   label:'Imported packs — before the bind re-aim (pins-in-armpits era)',
   segments:['idle','walk','swing-point'],
   note:'the imported packs inherited their rip\u2019s bind — 54-71\u00b0 arm binds drew pins-in-armpits and splayed legs; 88c0b4d re-aims the bind onto the tuned convention'},
  {id:'prewallrun', commit:'8253801^', date:'2026-12-24', chars:'all',
   label:'Wall run — before the upstream stride formulas',
   segments:['wallrun'],
   note:'the four stride formulas (8253801) draw as upstream drew the run'},
  {id:'unionwall', commit:'8fe9e90', date:'2026-12-25', chars:'all',
   label:'Wall run — the union travel-paced stride',
   segments:['wallrun'],
   note:'the consolidation\u2019s union drew a travel-paced stride — the formulas had not joined this line; restored by the fifteenth record'},
]

export const CHARACTERS = [
  {id:'spider', label:'Spider-Man (TASM2)', tag:null},
  {id:'gwen', label:'Spider-Gwen', tag:null},
  {id:'ghost', label:'Ghost Spider', tag:null},
  {id:'nia', label:'Nia', tag:null},
  {id:'tam', label:'Tam', tag:null},
  {id:'iron', label:'Iron Spider', tag:null},
  {id:'miles', label:'Miles Morales', tag:'retired'},
  {id:'miles-fn', label:'Miles (Fortnite)', tag:'retired'},
]

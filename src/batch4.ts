// Batch 4: reels built from the idea list. Each config is a list of scenes; `mk` lays them out back to back.
// Dog-only footage carries lines about the dog; bowls, printing and maps stay in their own cuts.
import type { ReelConfig } from "./Reel";

/* eslint-disable @typescript-eslint/no-explicit-any */
type V = [string, any?];
type Sc = { d: number; v: V | V[]; c?: any | any[]; vo?: string };

const DOGS = ["dog", "dog2"];
// where a caption can sit without covering the subject of each clip
const P: Record<string, { top: number; size: number; inline?: boolean }> = {
  d_laptop: { top: 1200, size: 80 }, d_sofa: { top: 1340, size: 80 }, d_studio: { top: 105, size: 72 },
  d_treat: { top: 1300, size: 80 }, d_grass: { top: 1150, size: 80 }, d_tongue: { top: 1320, size: 80 },
  d_lake: { top: 240, size: 84 }, d_kayak: { top: 260, size: 84 }, d_kayak2: { top: 260, size: 84 },
  d_balcony: { top: 240, size: 84 }, d_marina: { top: 260, size: 84 },
  dog: { top: 140, size: 62, inline: true }, dog2: { top: 140, size: 62, inline: true },
  qc_new: { top: 1400, size: 84 },
};

// seconds of footage in the short clips (longer ones never run out in a scene)
const LEN: Record<string, number> = {
  wv_2669: 17.3, wv_2670: 6.1, wv_2672: 12.4, wv_2673: 23.9, wv_2674: 10.6, wv_2680: 7.9, wv_2681: 7.8, wv_2683: 2.9, wv_2684: 5.7,
  fa_2531: 16.7, fa_2532: 8.5, fa_2555: 5.5, fa_2649: 11.6, fa_2650: 3.9, fa_2651: 12.1, fa_2652: 9, fa_2661: 6.1, fa_2559: 6.2, fa_2563: 8.3,
  d_tongue: 2.6, d_kayak: 2.3, d_kayak2: 1.4, d_rocks: 1.9, d_hill: 2.4, d_lake: 3.2, d_studio: 5.2, d_marina: 5, d_grass: 5.2, d_balcony: 5, d_swim: 5, d_sofa: 6.5,
  dog: 5, dog2: 3.1, name: 5, z_orange: 2.4, z_blue: 2.4, z_green: 2.4, z_pink: 2.4, z_mint: 2.4, b_coffee: 1.3, b_spools: 1.7, b_spool_terra: 4.7, spool: 4.45,
  t_blue1: 14.4, t_blue2: 10.7, t_blue3: 11.6, t_bluepull: 8.6, t_sup1: 12.4, t_sup3: 11, t_purple: 2.3, t_purplepull: 18.8, t_arch1: 7.3, t_arch2: 27.4, t_arch3: 4.5,
  f_kids1: 2.3, f_drawing: 2.6, f_tools: 3.1, w_8983: 3.1, w_8985: 4.1, w_8984: 9.2, w_8987: 7.3,
  fail: 4.4,
  pk_9336: 13.4, pk_9337: 8.5, pk_9338: 21.2, pk_9339: 7.1, pk_9340: 52.2, pk_9342: 24.3, pk_9360: 22.9, pk_9361: 13.4, pk_9362: 26, pk_9366: 9.4, pk_9367: 13.1, pk_9368: 10.2, pk_9369: 9.3, pk_9370: 13.1, pk_9371: 6.9, pk_9572: 7, pk_9600: 62.6, hc_9669: 18.2, hc_9699: 12.5, hc_9700: 7.5, hc_9713: 8, hc_9714: 9.4, hc_9715: 3.4, hc_9716: 11.4,
  mp_9372: 10.6, mp_9373: 11.2, mp_9374: 8.3, mp_9375: 9.8, mp_9376: 5.4, mp_9377: 8.7, mp_9378: 10.1,
  pu_6153: 10.2, pu_6154: 1.8, pu_6155: 1.6, pu_6156: 6.7, pu_6157: 20.9, pu_6158: 10.6, pu_6159: 8.6, pu_6160: 8, pu_9403: 4.2, pu_9404: 2.7, pu_9405: 5, pu_9406: 57.4, pu_9418: 16.4, pu_9427: 18.3, pu_9430: 9.1, pu_9433: 20.5, pu_9450: 18.2, pu_9499: 5.4, pu_9503: 18.8, pu_9507: 2.7, pu_9512: 60.5,
  se_6134: 9.7, se_6135: 10.2, se_6144: 6.7, se_6146: 5, se_6147: 4.5, se_6148: 4, se_6149: 6.5, se_6150: 5.9, se_6151: 3.6, se_6169: 11.7, se_6177: 6.8, se_6178: 8, se_6179: 7, se_9451: 4.6, se_9452: 84.4, se_9455: 21.6, se_9457: 10.8, se_9458: 12.3, se_9459: 5.9, se_9460: 7, se_9461: 4.2, se_9493: 16.4, se_9494: 6.9, se_9500: 5.4, se_9501: 7.6, se_9509: 3.2, se_9510: 9.1, se_9511: 74.6,
  br_6183: 8.4, br_6185: 7.7, br_9504: 53.9, br_9586: 4.5, br_9587: 3.3, br_9588: 2, br_9593: 15.7, br_9574: 7.3, se_6187: 24.4,
  t_long: 108, t_unpack: 11, t_load: 22, t_sup2: 2.1, t_bluewide: 1.5,
  t_fit: 18.1, t_join2: 8.4, t_join3: 7.3, t_join4: 9.1, t_close: 3.5, t_steel1: 5.9, t_steel2: 6.4, t_steel3: 6.7, th_join: 9.6,
  c_orange: 2.5, c_blue: 3, c_green: 3, c_mint: 2.4, c_diag: 2.5, c_pyr: 3, box: 1.55, p_mint_tall: 3, n_phoebe: 3.7, n_orange: 4.5, n_blue2: 4.3, n_green: 4.5, n_mint: 4.5, n_pinkbg: 5,
  th_p1: 8.5, th_p2: 11.1, th_p3: 9.4, th_p4: 9.4, p_blue_final: 8.6, p_cad_blue: 8.4, p_cad_blue2: 6.5, p_cad_green: 9.5, p_green_asm: 10.7, p_green_peel: 14.0, p_lineup: 7.4, p_mint_load: 18.0, p_mint_long: 22.0, p_mint_remove: 9.5, p_sup_blue: 10.6, p_sup_cream: 6.7, p_sup_grey: 14.0, p_tan_peel: 12.0, p_terra_bed: 7.3, p_terra_peel: 14.0, p_yellow: 18.0, p_yellow0: 10.0, p_yellow_remove: 11.9, r_dark: 15.3, r_grey: 8.3, r_greydiag: 12.2, r_nellie: 12.1, r_olive: 15.7, r_teo: 4.2, print_blue: 4.6, print_blue2: 5.0, print_close: 5.0, print_green: 5.0, print_mint: 11.0, print_wide: 6.0, w_8669: 4.9, w_8788: 8.6, w_8789: 12.0, w_8790: 8.9, w_8791: 13.9, w_8792: 7.7, w_8793: 9.3, w_8794: 12.6, w_8796: 14.6, w_8797: 19.0, w_8798: 7.6, w_8799: 18.0, w_8800: 4.9, w_8801: 9.3, w_8802: 11.2, w_8803: 23.3, w_8810: 7.1, w_8811: 7.2, w_8839: 11.1, w_8840: 13.1, w_8841: 10.3, w_8986: 11.6, k_blue: 12.4, k_bp: 7.3, k_bp2: 9.1, k_green: 7.5, k_green2: 8.2, k_orange: 7.6, k_orange2: 10.7, k_pink: 8.0, j_amy_lilac: 8.1, j_amy_table: 4.5, j_green: 7.5, j_green_wb: 10.4, j_olive: 9.6, n_amy_hands: 5.0, n_amy_rot: 5.0, n_blue: 4.5, n_green_wb: 5.0, n_jam: 4.3, n_join_wb: 6.0, n_lilac: 6.0, n_mint2: 6.0, n_mint_bed: 5.9, n_nellie: 6.1, n_nugget_wb: 4.0, n_pack: 16.0, n_trap: 4.6, n_workshop: 9.7, c_nugget: 4.0, b_terra: 7.3, b_terra2: 9.8, b_terra_asm: 9.2, b_yp: 7.0, b_yp2: 9.0, peel: 7.0, snap: 5.0, unbox: 9.7, bowl_mint: 9.0, toss_mint: 5.5, sky: 4.7, as_4268: 8.2, as_6831: 9.5, as_7051: 15.6, as_7673: 18.6, as_8171: 11.8,
};

const mk = (music: string, scenes: Sc[], extra: any[] = []): ReelConfig => {
  const cuts: any[] = [], captions: any[] = [...extra], vo: any[] = [];
  let f = 0;
  for (const sc of scenes) {
    const vs = (Array.isArray(sc.v[0]) ? sc.v : [sc.v]) as V[];
    let g = f;
    for (const [clip, o = {}] of vs) {
      const dur = o.dur ?? Math.round(sc.d / vs.length);
      const dogDefaults = DOGS.includes(clip) && !o.window ? { origin: "50% 0%", zoom: [1, 1.1] } : {};
      const len = LEN[clip];
      const fit = len ? Math.min(o.rate ?? 1, (len - (o.startFrom ?? 0) / 30 - 0.08) / (dur / 30)) : undefined;
      cuts.push({ clip, from: g, zoom: [1, 1.06], ...dogDefaults, ...o, ...(fit ? { rate: Math.max(0.3, fit) } : {}), dur });
      g += dur;
    }
    for (const c of sc.c ? (Array.isArray(sc.c) ? sc.c : [sc.c]) : []) captions.push({ from: f, dur: sc.d, ...c });
    if (sc.vo) vo.push({ file: sc.vo, from: f + 3 });
    f += sc.d;
  }
  return { music, duration: f, cuts, captions, vo };
};

// label (pink) + one or two lines, positioned for the clip it sits on
const L = (clip: string, label: string | null, a: string, b?: string, o: any = {}) => {
  const p = { ...(P[clip] ?? { top: 280, size: 86 }), ...o };
  const words: any[] = [];
  if (label) words.push({ t: label, at: 2, pink: true, size: o.labelSize });
  words.push({ t: a, at: label ? 14 : 3, br: !!label && !p.inline });
  if (b) words.push({ t: b, at: o.bAt ?? (label ? 44 : 30), br: true, pink: !label });
  if (o.boxed) for (const w of words) if (!w.pink) w.box = true;
  return { kind: "words", top: p.top, size: p.size, words: words.filter((w) => w.t !== "") };
};
const W = 560;
const rv = (subject: string, stars: number, text: string, by?: string) => ({ kind: "review", subject, stars, text, by, top: 84 });
const win = (pos: string, o: any = {}) => ({ zoom: [1, 1.04], window: { top: W, pos }, ...o });
const opts = (title: string, items: string[], o: any = {}) => ({
  kind: "card", title, titleSize: 84, top: 230, ...o,
  bullets: items.map((t, i) => ({ t, at: 18 + i * 22, mark: "ABCD"[i] })),
});
const stamp = (item: string, verdict: string, x: number, y: number, scale = 0.62) => ({ kind: "stamp", lines: [item, verdict], at: 16, x, y, scale });

export const batch4: Record<string, ReelConfig> = {
  // 1 — Your dog's love language
  Idea01LoveLanguage: mk("i01", [
    { d: 60, v: ["d_marina"], c: L("d_marina", null, "Your dog's", "love language", { size: 104 }) },
    { d: 90, v: ["d_laptop", { startFrom: 20 }], c: L("d_laptop", "Quality time", "Sits on your laptop.", "During the meeting.") },
    { d: 90, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", "Physical touch", "Must be carried.", "Like royalty.", { inline: true, size: 58 }) },
    { d: 90, v: ["d_grass", { startFrom: 40 }], c: L("d_grass", "Gifts", "Shows you the frisbee.", "Does not share it.") },
    { d: 90, v: ["d_treat", { startFrom: 200 }], c: L("d_treat", "Acts of service", "Offers to finish", "your dinner.") },
    { d: 90, v: ["dog2"], c: L("dog2", "Words of affirmation", "", "Only hears “dinner”.", { size: 58 }) },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Which one", "is yours?", { size: 100 }) },
  ]),

  // 3 — Your dog as a coworker
  Idea03Coworker: mk("i03", [
    { d: 60, v: ["d_balcony", { startFrom: 15 }], c: L("d_balcony", null, "Your dog", "as a coworker", { size: 104 }) },
    { d: 90, v: ["d_laptop", { startFrom: 60 }], c: L("d_laptop", "The Micromanager", "Watches you type.", "Sighs.") },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", "The Napper", "In every meeting.", "Camera off.") },
    { d: 90, v: ["d_treat", { startFrom: 300 }], c: L("d_treat", "The Lunch Thief", "“Are you going", "to finish that?”") },
    { d: 90, v: ["d_kayak", { rate: 0.7 }], c: L("d_kayak", "Works remotely", "Dials in", "from a boat.") },
    { d: 90, v: ["dog", { startFrom: 30 }], c: L("dog", "Quality Control", "Rejects everything.", "Loves the job.", { size: 60 }) },
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Tag your", "coworker.", { size: 80 }) },
  ]),

  // 6 — Dog bingo
  Idea06DogBingo: mk("i06", [
    { d: 45, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "Dog bingo:", "how many today?", { size: 96 }) },
    { d: 240, v: [["d_treat", { startFrom: 150, dur: 120 }], ["d_laptop", { dur: 120 }]], c: { kind: "bingo", title: "Dog bingo", step: 20, cells: ["Stole a sock", "Barked at nothing", "Begged at dinner", "Zoomies at 10 pm", "Was cute (free)", "Sat on the laptop", "Ignored their name", "Took the whole bed", "Acted starving"] } },
    { d: 75, v: ["dog2"], c: L("dog2", null, "Screenshot it.", "Send it to their other human.", { size: 60 }) },
  ]),

  // 8 — If my dog had a work profile
  Idea08WorkProfile: mk("i08", [
    { d: 60, v: ["d_lake"], c: L("d_lake", null, "If my dog had", "a work profile", { size: 100 }) },
    { d: 330, v: [["d_studio", { dur: 150, rate: 0.9, startFrom: 6, zoom: [1, 1.03], window: { bottom: 900, pos: "50% 22%" } }], ["dog", { dur: 180, startFrom: 20, zoom: [1, 1.03], window: { bottom: 900, pos: "50% 22%" } }]],
      c: { kind: "profile", top: 1040, name: "Amy", role: "Head of Quality Control · Lindom.home", about: "Barcelona · Open to: snacks", skills: [["Hearing cheese from three rooms away", "99+"], ["Staring until it works", "87"], ["Bowl inspection", "54"]] } },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Endorse your dog", "in the comments.", { size: 84 }) },
  ]),

  // 13 — A day in my life as Head of Quality Control (voiced)
  Idea13AmyDay: mk("i13", [
    { d: 75, v: ["dog", { startFrom: 20 }], c: L("dog", null, "A day in my life as", "Head of Quality Control", { size: 60 }), vo: "day_vo1" },
    { d: 75, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", "7:00", "Wake the human.", "With my face."), vo: "day_vo2" },
    { d: 75, v: ["d_kayak", { rate: 0.75 }], c: L("d_kayak", "8:30", "Commute."), vo: "day_vo3" },
    { d: 75, v: ["dog2"], c: L("dog2", "9:00", "Inspect the bowls.", "Still empty."), vo: "day_vo4" },
    { d: 75, v: ["p_mint_long", { startFrom: 200, rate: 2 }], c: L("p_mint_long", "11:00", "Supervise", "the machine."), vo: "day_vo5" },
    { d: 75, v: ["d_treat", { startFrom: 210 }], c: L("d_treat", "13:00", "Lunch", "negotiations."), vo: "day_vo6" },
    { d: 75, v: ["d_laptop", { startFrom: 30 }], c: L("d_laptop", "15:00", "Sit on", "the meeting."), vo: "day_vo7" },
    { d: 75, v: ["d_lake"], c: L("d_lake", "18:00", "Clock out.", "Hard day."), vo: "day_vo8" },
  ]),

  // 14 — Things I rejected this week
  Idea14Rejected: mk("i14", [
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Things I rejected", "this week") },
    { d: 60, v: ["d_laptop", { startFrom: 20 }], c: stamp("THE LAPTOP", "Rejected", 0, 440) },
    { d: 60, v: ["d_kayak"], c: stamp("THE BOAT", "Rejected", 0, -500) },
    { d: 60, v: ["dog2"], c: stamp("AN EMPTY BOWL", "Rejected", 270, -560, 0.5) },
    { d: 60, v: ["d_grass", { startFrom: 60 }], c: stamp("SHARING THE FRISBEE", "Rejected", 0, 380) },
    { d: 60, v: ["d_balcony", { startFrom: 30 }], c: stamp("COMING INSIDE", "Rejected", 0, -520) },
    { d: 90, v: ["d_treat", { startFrom: 300 }], c: stamp("THIS, HOWEVER", "Approved", 0, 560) },
  ]),

  // 16 — Dear diary (voiced)
  Idea16DearDiary: mk("i16", [
    { d: 90, v: ["dog2"], c: L("dog2", null, "Dear diary,", "day 412.", { size: 72 }), vo: "diary_vo1" },
    { d: 90, v: ["dog", { startFrom: 40 }], c: L("dog", null, "The bowl is empty.", "Again.", { size: 68 }), vo: "diary_vo2" },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "I have not eaten", "in eleven minutes."), vo: "diary_vo3" },
    { d: 90, v: ["d_treat", { startFrom: 210 }], c: L("d_treat", null, "The human says", "I “just had dinner”."), vo: "diary_vo4" },
    { d: 90, v: ["d_lake"], c: L("d_lake", null, "I remain", "brave.", { size: 104 }), vo: "diary_vo5" },
    { d: 90, v: ["d_tongue", { rate: 0.55 }], c: L("d_tongue", null, "Wait. The fridge opened.", "Never mind.", { size: 76 }), vo: "diary_vo6" },
  ]),

  // 18 — Interview with the boss
  Idea18Interview: mk("i18", [
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Interview", "with the boss", { size: 80 }) },
    { d: 90, v: ["dog", { startFrom: 20 }], c: L("dog", "What do you do here?", "", "Quality control.", { size: 58 }) },
    { d: 90, v: ["d_treat", { startFrom: 200 }], c: L("d_treat", "Biggest weakness?", "Cheese.", undefined, { labelSize: 62, size: 100 }) },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", "How do you handle stress?", "I lie down.", undefined, { labelSize: 58, size: 100 }) },
    { d: 90, v: ["d_kayak", { rate: 0.6 }], c: L("d_kayak2", "Where do you see yourself in five years?", "On a boat.", undefined, { labelSize: 50, size: 100 }) },
    { d: 90, v: ["d_laptop", { startFrom: 40 }], c: L("d_laptop", "Any questions for us?", "When is dinner.", undefined, { labelSize: 60, size: 96 }) },
  ]),

  // 19 — Performance review of my human
  Idea19HumanReview: mk("i19", [
    { d: 60, v: ["d_balcony", { startFrom: 15 }], c: L("d_balcony", null, "Performance review:", "my human", { size: 92 }) },
    { d: 105, v: ["dog2", win("50% 50%", { rate: 0.85 })], c: rv("Punctuality", 2, "Dinner was four minutes late.") },
    { d: 105, v: ["d_treat", win("50% 40%", { startFrom: 290 })], c: rv("Snack policy", 1, "Holds it. Makes me sit. Why.") },
    { d: 105, v: ["d_laptop", win("50% 35%", { startFrom: 20 })], c: rv("Focus", 2, "Stares at the laptop. Not at me.") },
    { d: 105, v: ["d_kayak", win("50% 90%", { rate: 0.6 })], c: rv("Adventures", 5, "Boat. Mountains. No notes.") },
    { d: 105, v: ["d_studio", win("50% 30%", { rate: 0.9 })], c: rv("Overall", 5, "Would adopt again.") },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Review your human", "below.", { size: 84 }) },
  ]),

  // 23 — Texts I'd get if my dog had a phone
  Idea23DogTexts: mk("i23", [
    { d: 60, v: ["dog2"], c: L("dog2", null, "Texts I'd get if", "my dog had a phone", { size: 62 }) },
    { d: 300, v: [["d_sofa", { dur: 150, startFrom: 55, rate: 0.5, zoom: [1, 1.03], window: { top: 1180, pos: "50% 42%" } }], ["d_balcony", { dur: 150, zoom: [1, 1.03], window: { top: 1180, pos: "50% 55%" } }]], c: { kind: "chat", name: "Amy", light: true, top: 70, msgs: [
      { t: "where are you", at: 8 }, { t: "you've been gone 4 hours", at: 44 }, { t: "It's been 6 minutes.", at: 84, me: true },
      { t: "the bowl is empty", at: 126 }, { t: "You ate at 6.", at: 166, me: true }, { t: "that was a different me", at: 204 }, { t: "come home. bring cheese.", at: 246 },
    ] } },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "What would", "yours text?", { size: 96 }) },
  ]),

  // 25 — Dog owner math
  Idea25OwnerMath: mk("i25", [
    { d: 60, v: ["dog", { startFrom: 30 }], c: L("dog", null, "Dog owner", "math", { size: 76 }) },
    { d: 75, v: ["b_coffee", { rate: 0.5 }], c: L("b_coffee", null, "Coffee, €4:", "“Too expensive.”") },
    { d: 75, v: ["name", { startFrom: 20 }], c: L("name", null, "Her name on a bowl:", "“Obviously.”") },
    { d: 75, v: ["d_treat", { startFrom: 300 }], c: L("d_treat", null, "Her snacks:", "hand-delivered.") },
    { d: 75, v: ["d_marina"], c: L("d_marina", null, "Her third harness:", "“She needs options.”", { size: 76 }) },
    { d: 75, v: ["d_kayak", { rate: 0.75 }], c: L("d_kayak", null, "Her holidays:", "better than mine.") },
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Add yours", "in the comments.") },
  ]),

  // 28 — Things in my house that belong to the dog now
  Idea28DogOwnsIt: mk("i28", [
    { d: 75, v: ["dog2"], c: L("dog2", null, "Things in my house that", "belong to the dog now", { size: 56 }) },
    { d: 60, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "", "The sofa.", { size: 110, bAt: 4 }) },
    { d: 60, v: ["d_laptop", { startFrom: 20 }], c: L("d_laptop", null, "", "My laptop.", { size: 110, bAt: 4 }) },
    { d: 60, v: ["d_balcony", { startFrom: 20 }], c: L("d_balcony", null, "", "The balcony.", { size: 110, bAt: 4 }) },
    { d: 60, v: ["d_kayak"], c: L("d_kayak", null, "", "The boat.", { size: 110, bAt: 4 }) },
    { d: 60, v: ["d_treat", { startFrom: 300 }], c: L("d_treat", null, "", "My snacks.", { size: 110, bAt: 4 }) },
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "", "Me.", { size: 110, bAt: 4 }) },
    { d: 90, v: ["name", { startFrom: 20 }], c: L("name", null, "At least her bowl", "has her name on it.") },
  ]),

  // 37 — We matched a bowl to our dog's fur
  Idea37FurColours: mk("i37", [
    { d: 75, v: ["d_studio", { startFrom: 6, origin: "50% 0%" }], c: L("d_studio", null, "We matched a bowl", "to our dog's fur.", { size: 68 }) },
    { d: 60, v: ["b_spools", { rate: 0.8 }], c: L("b_spools", null, "Found", "her colours.") },
    { d: 60, v: ["p_terra_bed", { rate: 1.6 }], c: L("p_terra_bed", null, "Printed", "them.") },
    { d: 60, v: ["p_terra_peel", { startFrom: 150, rate: 2.5 }] },
    { d: 75, v: ["b_terra_asm", { startFrom: 30, rate: 1.6 }], c: L("b_terra_asm", null, "Two halves.", "One cocker-coloured bowl.", { size: 72 }) },
    { d: 60, v: ["b_terra2", { startFrom: 150 }] },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "What colour", "is your dog?", { size: 96 }) },
  ]),

  // 12 — If dogs left reviews: every review is signed by the dog whose name is on the bowl in shot
  DogReviews: mk("music_reviews", [
    { d: 60, v: ["d_studio", { startFrom: 10, zoom: [1, 1.05], origin: "50% 0%" }], c: L("d_studio", null, "If dogs", "left reviews", { size: 80 }) },
    { d: 90, v: ["n_nellie", win("50% 40%", { startFrom: 90 })], c: rv("My name on it", 5, "Correct spelling. Rare.", "Nellie") },
    { d: 90, v: ["z_green", win("50% 60%", { rate: 0.75, snapAt: 40 })], c: rv("Two halves", 5, "One for dinner. One for second dinner.", "Nugget") },
    { d: 90, v: ["dog2", win("50% 50%")], c: rv("Current status", 1, "Empty. Again. Who is responsible?", "Amy") },
    { d: 90, v: ["z_mint", win("50% 45%", { rate: 0.75, snapAt: 40 })], c: rv("The steel bowl", 4, "Nice clang. Humans disagree.", "Jam") },
    { d: 90, v: ["b_yp2", win("50% 50%", { startFrom: 20 })], c: rv("Three colours", 5, "Loud. Like me.", "Teo") },
    { d: 90, v: ["b_terra2", win("50% 50%", { startFrom: 150 })], c: rv("Shared bowl", 3, "Chips eats faster. Unfair.", "Beef") },
    { d: 60, v: ["p_lineup", { rate: 1.3 }], c: L("p_lineup", null, "What would yours", "review?") },
  ]),

  // 33 (+31) — Every colour, rainbow order
  Idea33Rainbow: mk("i33", [
    { d: 45, v: ["p_lineup", { rate: 1.4 }], c: L("p_lineup", null, "Every colour.", "Rainbow order.", { size: 100 }) },
    ...([["b_terra", 60, "Terracotta"], ["c_orange", 10, "Orange"], ["b_yp", 20, "Yellow"], ["c_diag", 6, "Olive"], ["c_green", 30, "Green"], ["c_mint", 20, "Mint"], ["c_blue", 30, "Blue"], ["n_pinkbg", 100, "Pink"], ["n_nellie", 110, "White"]] as [string, number, string][])
      .map(([clip, startFrom, name]) => ({ d: 30, v: [clip, { startFrom, zoom: [1.03, 1.07] }] as V, c: { kind: "words", top: 280, size: 100, words: [{ t: name, at: 0, pink: true }] } })),
    { d: 60, v: ["n_blue2", { startFrom: 60 }], c: L("n_blue2", null, "Which one", "is yours?", { size: 100 }) },
  ]),

  // 35 — The drop: same clang three times, slower each time
  Idea35TheDrop: mk("i35", [
    { d: 60, v: ["z_mint", { snapAt: 30, zoom: [1.02, 1.05] }], c: L("z_mint", null, "Wait", "for it.", { size: 100 }) },
    { d: 75, v: ["z_mint", { startFrom: 15, rate: 0.5, snapAt: 30, zoom: [1.1, 1.14] }], c: L("z_mint", null, "", "Slower.", { size: 100, bAt: 2 }) },
    { d: 90, v: ["z_mint", { startFrom: 22, rate: 0.2667, snapAt: 30, zoom: [1.22, 1.28] }], c: L("z_mint", null, "", "Slooower.", { size: 100, bAt: 2 }) },
  ]),

  // 36 — Guess the second colour
  Idea36GuessHalf: mk("i36", [
    { d: 90, v: ["z_blue", { rate: 0.6667, snapAt: 45, zoom: [1, 1.03] }], c: [{ kind: "cover", until: 28 }, L("z_blue", null, "Guess the", "second colour", { size: 92 })] },
    { d: 90, v: ["z_pink", { rate: 0.6667, snapAt: 45, zoom: [1, 1.03] }], c: [{ kind: "cover", until: 28 }, L("z_pink", null, "", "And this one?", { size: 92, bAt: 2 })] },
    { d: 90, v: ["z_orange", { rate: 0.6667, snapAt: 45, zoom: [1, 1.03] }], c: [{ kind: "cover", until: 28 }, L("z_orange", null, "", "Last one.", { size: 92, bAt: 2 })] },
    { d: 45, v: ["p_lineup", { startFrom: 60 }], c: L("p_lineup", null, "", "How many did you get?", { size: 84, bAt: 2 }) },
  ]),

  // 40 — Help us rename this colour
  Idea40RenameColour: mk("i40", [
    { d: 60, v: ["c_mint", { startFrom: 10 }], c: L("c_mint", null, "Help us rename", "this colour.") },
    { d: 135, v: ["p_mint_tall", { rate: 0.6, zoom: [1.3, 1.34], y: 300 }], c: opts("Mint is boring", ["Toothpaste", "Fancy pistachio", "Spa day"]) },
    { d: 45, v: ["b_terra", { startFrom: 30 }], c: L("b_terra", null, "", "And this one?", { bAt: 2 }) },
    { d: 135, v: ["b_terra2", { startFrom: 150, zoom: [1.3, 1.34], y: 300 }], c: opts("Terracotta?", ["Expensive brick", "Mild sunburn", "Cocker spaniel"]) },
    { d: 45, v: ["p_lineup", { startFrom: 40 }], c: L("p_lineup", null, "", "Best name wins.", { bAt: 2 }) },
  ]),

  // 41 — Hours of printing in a few seconds
  Idea41Timelapse: mk("i41", [
    { d: 45, v: ["p_mint_load", { startFrom: 60, rate: 3 }], c: L("p_mint_load", null, "Hours of printing.", "In ten seconds.", { size: 92 }) },
    { d: 75, v: ["p_mint_long", { rate: 4 }] },
    { d: 75, v: ["p_mint_long", { startFrom: 330, rate: 4 }] },
    { d: 45, v: ["p_mint_tall", { rate: 2 }] },
    { d: 60, v: ["p_mint_remove", { rate: 3 }] },
    { d: 75, v: ["n_jam", { startFrom: 20 }], c: L("n_jam", null, "", "Worth the wait.", { bAt: 2 }) },
  ], [{ kind: "progress", from: 45, dur: 255 }]),

  // 42 — Guess what it's printing
  Idea42GuessPrint: mk("i42", [
    { d: 75, v: ["p_yellow0", { rate: 1.6 }], c: L("p_yellow0", null, "Guess what", "it's printing.", { size: 100 }) },
    { d: 135, v: ["p_yellow", { startFrom: 120, rate: 2.5 }], c: opts("Your guess?", ["Lampshade", "Plant pot", "Dog bowl", "Tiny UFO"]) },
    { d: 60, v: ["p_yellow_remove", { startFrom: 120, rate: 2.5 }], c: L("p_yellow_remove", null, "", "Final answer?", { bAt: 2 }) },
    { d: 90, v: ["b_yp", { startFrom: 20 }], c: L("b_yp", null, "C.", "Obviously.", { size: 110 }) },
  ]),

  // 47 — From screen to dinner
  Idea47ScreenToBowl: mk("i47", [
    { d: 75, v: ["p_cad_green", { rate: 1.6 }], c: L("p_cad_green", null, "It starts", "on a screen.", { size: 100 }) },
    { d: 60, v: ["print_green", { rate: 2 }], c: L("print_green", null, "", "Then layers.", { bAt: 2, size: 100 }) },
    { d: 60, v: ["p_green_peel", { startFrom: 30, rate: 3 }], c: L("p_green_peel", null, "", "Then this.", { bAt: 2, size: 100 }) },
    { d: 75, v: ["p_green_asm", { startFrom: 60, rate: 1.6 }], c: L("p_green_asm", null, "", "Then a snap.", { bAt: 2, size: 100 }) },
    { d: 60, v: ["n_nugget_wb", { startFrom: 20 }], c: L("n_nugget_wb", null, "", "Then a name.", { bAt: 2, size: 100 }) },
    { d: 75, v: ["dog2"], c: L("dog2", null, "", "Then dinner.", { bAt: 2, size: 76 }) },
  ]),

  // 52 — Satisfying support removal
  Idea52Supports: mk("i52", [
    { d: 135, v: ["p_sup_grey", { rate: 1.5 }], c: { kind: "words", from: 0, dur: 50, top: 280, size: 88, words: [{ t: "Oddly satisfying:", at: 2 }, { t: "support removal", at: 12, pink: true, br: true }] } },
    { d: 90, v: ["p_sup_blue", { rate: 1.6 }] },
    { d: 90, v: ["p_sup_cream", { startFrom: 20 }] },
    { d: 45, v: ["p_blue_final", { startFrom: 60 }], c: L("p_blue_final", null, "", "Clean.", { bAt: 2, size: 110 }) },
  ]),

  // 56 — Types of people who own a 3D printer
  Idea56PrinterPeople: mk("i56", [
    { d: 60, v: ["n_workshop", { rate: 2.5 }], c: L("n_workshop", null, "Types of people", "who own a 3D printer", { size: 84 }) },
    { d: 90, v: ["m_grey_print2", { rate: 1.3 }], c: L("x", "The “I could print that”", "Has never", "printed that.", { labelSize: 70 }) },
    { d: 90, v: ["p_yellow", { startFrom: 200, rate: 1.5 }], c: L("x", "The Night Shift", "Starts a 14-hour print", "at 11 pm.") },
    { d: 90, v: ["b_spool_terra"], c: L("x", "The Collector", "Forty spools.", "Uses grey.") },
    { d: 90, v: ["m_purple_macro"], c: L("x", "The Watcher", "Stares at the first layer.", "For twenty minutes.", { size: 78 }) },
    { d: 60, v: ["p_lineup", { rate: 1.2 }], c: L("x", null, "Which one", "are you?", { size: 100 }) },
  ]),

  // 60 — My printer's personality by time of day
  Idea60PrinterMoods: mk("i60", [
    { d: 60, v: ["p_mint_long", { rate: 2 }], c: L("x", null, "My printer's personality", "by time of day", { size: 80 }) },
    { d: 90, v: ["m_cyan_print"], c: L("x", "9 am", "Perfect first layer.", "Smug.") },
    { d: 90, v: ["print_close", { rate: 1.3 }], c: L("x", "2 pm", "Humming.", "Thriving.") },
    { d: 90, v: ["p_terra_bed"], c: L("x", "11 pm", "“Start a long one,", "what could go wrong?”", { size: 78 }) },
    { d: 90, v: ["m_purple_print2"], c: L("x", "3 am", "Makes a new noise.", "Just one.") },
    { d: 60, v: ["p_mint_tall", { rate: 0.6 }], c: L("x", "Morning", "Acts innocent.") },
  ]),

  // 63 — Signs you've been printing too long
  Idea63PrintingTooLong: mk("i63", [
    { d: 60, v: ["m_purple_print", { rate: 1.5 }], c: L("x", null, "Signs you've been", "printing too long", { size: 92 }) },
    { d: 90, v: ["p_mint_long", { startFrom: 300, rate: 1.5 }], c: L("x", "Sign 1", "You measure time", "in layers.") },
    { d: 90, v: ["b_spools", { rate: 0.55 }], c: L("x", "Sign 2", "You own more spools", "than plates.") },
    { d: 90, v: ["p_sup_cream", { startFrom: 20 }], c: L("x", "Sign 3", "Peeling this", "is your therapy.") },
    { d: 90, v: ["p_tan_peel", { startFrom: 60, rate: 2 }], c: L("x", "Sign 4", "“I could print that.”", "In every shop.") },
    { d: 60, v: ["p_yellow", { startFrom: 100 }], c: L("x", null, "How many?", "Be honest.", { size: 100 }) },
  ]),

  // 64 — Print this for your dog this weekend
  Idea64PrintThis: mk("i64", [
    { d: 60, v: ["p_cad_blue", { rate: 1.6 }], c: L("x", null, "Got a", "3D printer?", { size: 104 }) },
    { d: 75, v: ["p_cad_blue2", { rate: 1.2 }], c: L("x", null, "Print this for your dog", "this weekend.", { size: 80 }) },
    { d: 60, v: ["print_blue2", { startFrom: 20, rate: 1.5 }], c: L("x", null, "", "Print.", { bAt: 2, size: 110 }) },
    { d: 60, v: ["p_sup_blue", { startFrom: 60, rate: 2 }], c: L("x", null, "", "Peel.", { bAt: 2, size: 110 }) },
    { d: 75, v: ["z_blue", { snapAt: 30, zoom: [1.02, 1.05] }], c: L("x", null, "", "Snap.", { bAt: 24, size: 110 }) },
    { d: 75, v: ["p_blue_final", { startFrom: 40 }], c: L("x", null, "Done by Sunday.", "File's on our page.", { size: 80 }) },
  ]),

  // 71 — Two cities, one heart: guess the story
  Idea71MapStory: mk("i71", [
    { d: 75, v: ["m_grey_frame1", { rate: 1.3 }], c: L("x", null, "Two cities.", "One heart.", { size: 104 }) },
    { d: 150, v: ["m_grey_frame2", { zoom: [1.3, 1.34], y: 300 }], c: opts("Guess the story", ["Long distance", "Met there, live here", "Mum's city + mine", "Best friends abroad"]) },
    { d: 75, v: ["m_grey_frame1", { startFrom: 200 }], c: L("x", null, "Which one", "is yours?", { size: 100 }) },
  ]),

  // 73 — Where we met / where we live now
  Idea73MetLive: mk("i73", [
    { d: 75, v: ["m_cyan_hand"], c: L("x", null, "", "Where we met.", { bAt: 3, size: 96 }) },
    { d: 75, v: ["m_purple_hand", { startFrom: 30 }], c: L("x", null, "", "Where we live now.", { bAt: 3, size: 96 }) },
    { d: 90, v: ["m_cp_a", { startFrom: 20 }], c: L("x", null, "And everything", "in between.", { size: 96 }) },
    { d: 75, v: ["m_cp_c", { startFrom: 30 }], c: L("x", null, "What would your", "two cities be?", { size: 88 }) },
  ]),

  // 74 — For long-distance people
  Idea74LongDistance: mk("i74", [
    { d: 60, v: ["m_purple_close"], c: L("x", null, "", "Your city.", { bAt: 3, size: 104 }) },
    { d: 60, v: ["m_cyan_hand", { startFrom: 60 }], c: L("x", null, "", "Their city.", { bAt: 3, size: 104 }) },
    { d: 60, v: ["m_purple_macro2", { startFrom: 60, rate: 1.5 }], c: L("x", null, "Printed", "street by street.", { size: 88 }) },
    { d: 90, v: ["m_cp_zoom", { startFrom: 120 }], c: L("x", null, "", "Same wall.", { bAt: 3, size: 104 }) },
    { d: 75, v: ["m_cp_d", { startFrom: 150 }], c: L("x", null, "Send this to your", "long-distance person.", { size: 80 }) },
  ]),

  // 80 — Home is two places
  Idea80TwoHomes: mk("i80", [
    { d: 75, v: ["m_cream", { rate: 1.2 }], c: L("x", null, "", "Where you're from.", { bAt: 3, size: 92 }) },
    { d: 75, v: ["m_grey_peel", { startFrom: 300, rate: 1.5 }], c: L("x", null, "", "Where you live.", { bAt: 3, size: 92 }) },
    { d: 90, v: ["m_grey_frame2", { startFrom: 120 }], c: L("x", null, "You don't have to", "choose.", { size: 92 }) },
    { d: 75, v: ["m_grey_frame1", { startFrom: 150 }], c: L("x", null, "Home is", "two places.", { size: 104 }) },
    { d: 60, v: ["m_cp_b", { startFrom: 30 }], c: L("x", null, "Which two", "are yours?", { size: 100 }) },
  ]),

  // 91 — Printing a whole city
  Idea91PrintCity: mk("i91", [
    { d: 60, v: ["m_grey_print2", { rate: 1.6 }], c: L("x", null, "Printing", "a whole city.", { size: 100 }) },
    { d: 75, v: ["m_grey_print", { startFrom: 60, rate: 3 }], c: L("x", null, "", "Street by street.", { bAt: 3, size: 92 }) },
    { d: 75, v: ["m_purple_macro", { rate: 2 }] },
    { d: 60, v: ["m_cyan_print", { startFrom: 60 }] },
    { d: 75, v: ["m_cyan_peel", { startFrom: 60, rate: 3 }], c: L("x", null, "", "Then the second one.", { bAt: 3, size: 84 }) },
    { d: 90, v: ["m_cp_c", { startFrom: 30 }], c: L("x", null, "Two cities.", "One heart.", { size: 104 }) },
  ], [{ kind: "progress", from: 60, dur: 285 }]),

  // 92 — Thousands of tiny buildings
  Idea92TinyBuildings: mk("i92", [
    { d: 60, v: ["m_purple_macro2", { rate: 1.5, zoom: [1.1, 1.2] }], c: L("x", null, "", "Every street.", { bAt: 3, size: 104 }) },
    { d: 60, v: ["m_purple_macro", { startFrom: 120, zoom: [1.1, 1.2] }], c: L("x", null, "", "Every block.", { bAt: 3, size: 104 }) },
    { d: 60, v: ["m_purple_close", { zoom: [1.15, 1.3] }], c: L("x", null, "", "Every building.", { bAt: 3, size: 104 }) },
    { d: 75, v: ["m_cyan_hand", { zoom: [1.2, 1.35] }], c: L("x", null, "", "Tiny.", { bAt: 3, size: 120 }) },
    { d: 90, v: ["m_cp_a", { startFrom: 60 }], c: L("x", null, "Can you find", "your street?", { size: 96 }) },
  ]),
};

// ---- Batch 5: the rest of the idea list. Production numbers (about 700 layers, 6–7 h per half) come from the studio. ----
const big = (clip: string, t: string, o: any = {}) => L(clip, null, "", t, { bAt: 3, size: 100, ...o });

export const batch5: Record<string, ReelConfig> = {
  // 4 — Pick a bowl, get your dog's job title
  Idea04JobTitle: mk("i04", [
    { d: 60, v: ["p_lineup", { rate: 1.3 }], c: L("x", null, "Pick a bowl.", "Get your dog's job title.", { size: 80 }) },
    { d: 60, v: ["n_orange", { startFrom: 60, zoom: [1.17, 1.22], y: 150 }], c: L("x", "Orange", "Chief Barking Officer") },
    { d: 60, v: ["p_blue_final", { startFrom: 40 }], c: L("x", "Blue", "Head of Snacks") },
    { d: 60, v: ["n_green", { startFrom: 60 }], c: L("x", "Green", "Director of Naps") },
    { d: 60, v: ["c_mint", { startFrom: 10 }], c: L("x", "Mint", "VP of Zoomies") },
    { d: 60, v: ["b_terra", { startFrom: 60 }], c: L("x", "Terracotta", "Senior Sock Analyst") },
    { d: 60, v: ["b_yp2", { startFrom: 30 }], c: L("x", "Purple", "Intern. Forever.") },
    { d: 60, v: ["n_pinkbg", { startFrom: 20 }], c: L("x", null, "What's on their", "business card?", { size: 92 }) },
  ]),

  // 9 — My dog's villain origin story
  Idea09Villain: mk("i09", [
    { d: 60, v: ["d_lake"], c: L("d_lake", null, "My dog's", "villain origin story", { size: 92 }) },
    { d: 75, v: ["dog2"], c: L("dog2", null, "It was 6:01.", "The bowl was empty.", { size: 66 }) },
    { d: 75, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "She waited.", "Nobody came.") },
    { d: 75, v: ["d_marina", { startFrom: 60 }], c: { kind: "words", top: 1420, size: 80, words: [{ t: "Something changed", at: 3 }, { t: "that day.", at: 30, pink: true, br: true }] } },
    { d: 75, v: ["d_treat", { startFrom: 300 }], c: L("d_treat", null, "Now she takes", "what she wants.") },
    { d: 75, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "(Dinner was at 6:03.)", undefined, { size: 64 }) },
  ]),

  // 15 — My schedule vs my dog's
  Idea15Schedules: mk("i15", [
    { d: 60, v: ["d_balcony", { startFrom: 15 }], c: L("d_balcony", null, "My schedule", "vs my dog's", { size: 104 }) },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", "7:00", "Me: snooze.", "Her: staring at me.") },
    { d: 90, v: ["d_laptop", { startFrom: 20 }], c: L("d_laptop", "10:00", "Me: in a meeting.", "Her: also in the meeting.") },
    { d: 90, v: ["d_treat", { startFrom: 290 }], c: L("d_treat", "13:00", "Me: a sandwich.", "Her: half the sandwich.") },
    { d: 90, v: ["d_marina"], c: L("d_marina", "18:00", "Me: tired.", "Her: walk. Now.") },
    { d: 90, v: ["d_sofa", { rate: 0.6 }], c: L("x", "23:00", "Me: the edge of the sofa.", "Her: the sofa.", { top: 240, size: 78 }) },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Sound", "familiar?", { size: 100 }) },
  ]),

  // 17 — Amy rates dog names (the names embossed on the bowls)
  Idea17AmyRatesNames: mk("i17", [
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Amy rates", "dog names", { size: 80 }) },
    { d: 90, v: ["n_nugget_wb", win("50% 75%", { startFrom: 20 })], c: rv("Nugget", 5, "Edible. Strong start.") },
    { d: 90, v: ["p_blue_final", win("50% 50%", { startFrom: 40 })], c: rv("Bo", 3, "Efficient. A bit lazy.") },
    { d: 90, v: ["n_nellie", win("50% 40%", { startFrom: 90 })], c: rv("Nellie", 4, "Somebody's grandma. Respect.") },
    { d: 90, v: ["n_jam", win("50% 70%", { startFrom: 40 })], c: rv("Jam", 5, "Also edible. I see a pattern.") },
    { d: 90, v: ["n_phoebe", win("50% 55%", { startFrom: 20 })], c: rv("Phoebe", 2, "Too many letters to ignore.") },
    { d: 90, v: ["name", win("50% 85%", { startFrom: 20 })], c: rv("Amy", 5, "Perfect. No notes.") },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Drop your dog's name.", "Amy will rate it.", { size: 76 }) },
  ]),

  // 20 — What I think the printer is
  Idea20PrinterByDog: mk("i20", [
    { d: 60, v: ["dog", { startFrom: 20 }], c: L("dog", null, "What my dog thinks", "the printer is", { size: 62 }) },
    { d: 75, v: ["print_close", { rate: 1.4 }], c: L("x", null, "A loud box.", "It never stops.") },
    { d: 75, v: ["p_mint_long", { startFrom: 240, rate: 2 }], c: L("x", null, "It makes bowls.", "Only bowls.") },
    { d: 75, v: ["p_mint_tall", { rate: 0.7 }], c: L("x", null, "Never", "food.") },
    { d: 75, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "I have filed", "a complaint.") },
    { d: 60, v: ["d_lake"], c: L("d_lake", null, "Zero stars.", "Would bark at again.", { size: 84 }) },
  ]),

  // 21 — Things dog owners say
  Idea21OwnersSay: mk("i21", [
    { d: 60, v: ["d_marina"], c: L("d_marina", null, "Things dog owners say", "with a straight face", { size: 80 }) },
    { d: 90, v: ["d_laptop", { startFrom: 20 }], c: L("d_laptop", null, "“She's helping", "me work.”") },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", null, "“She's not allowed", "on the sofa.”") },
    { d: 90, v: ["d_treat", { startFrom: 200 }], c: L("d_treat", null, "“It's her favourite.", "She told me.”") },
    { d: 90, v: ["d_kayak", { rate: 0.65 }], c: L("d_kayak", null, "“She needed", "a holiday.”") },
    { d: 90, v: ["name", { startFrom: 20 }], c: L("x", null, "“It has her name on it", "so she knows it's hers.”", { size: 76 }) },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "Which one", "have you said?", { size: 96 }) },
  ]),

  // 30 — Before dog / after dog
  Idea30BeforeAfter: mk("i30", [
    { d: 60, v: ["d_hill", { rate: 0.8 }], c: L("x", null, "Before dog", "/ after dog", { size: 104 }) },
    { d: 90, v: ["d_rocks", { rate: 0.6 }], c: L("x", "Weekends", "Before: brunch.", "After: a mountain at 7 am.", { size: 78 }) },
    { d: 90, v: ["d_sofa", { startFrom: 60 }], c: L("d_sofa", "The sofa", "Before: mine.", "After: hers.") },
    { d: 90, v: ["d_laptop", { startFrom: 20 }], c: L("d_laptop", "Work calls", "Before: on mute.", "After: barking.") },
    { d: 90, v: ["d_swim"], c: L("x", "Holidays", "Before: city breaks.", "After: anything with a lake.", { size: 78 }) },
    { d: 90, v: ["dog2"], c: L("dog2", "Shopping", "Before: shoes.", "After: bowls.", { size: 58 }) },
    { d: 75, v: ["d_tongue", { rate: 0.6 }], c: L("d_tongue", null, "Worth it?", "Obviously.", { size: 100 }) },
  ]),

  // 38 — Colour combos that shouldn't work but do
  Idea38ColourCombos: mk("i38", [
    { d: 60, v: ["p_lineup", { startFrom: 30 }], c: L("x", null, "Colour combos that", "shouldn't work but do", { size: 84 }) },
    { d: 75, v: ["b_yp2", { startFrom: 20 }], c: L("x", "Purple + yellow + grey", "Chaos.", "Somehow perfect.", { labelSize: 70 }) },
    { d: 75, v: ["n_green", { startFrom: 50 }], c: L("x", "Olive + hot pink", "Sounds wrong.", "Looks right.", { labelSize: 76 }) },
    { d: 75, v: ["b_terra2", { startFrom: 150 }], c: L("x", "Terracotta + sand", "Basically", "a cocker spaniel.", { labelSize: 76 }) },
    { d: 75, v: ["n_orange", { startFrom: 60, zoom: [1.17, 1.22], y: 150 }], c: L("x", "Orange + white", "Traffic cone", "but chic.", { labelSize: 76 }) },
    { d: 75, v: ["n_blue2", { startFrom: 60 }], c: L("x", "Blue + stone", "The sensible one.", "Every family has one.", { labelSize: 76, size: 78 }) },
    { d: 60, v: ["n_pinkbg", { startFrom: 60 }], c: L("x", null, "Your wildest", "combo?", { size: 100 }) },
  ]),

  // 43 — What one spool becomes
  Idea43OneSpool: mk("i43", [
    { d: 60, v: ["spool", { startFrom: 10 }], c: L("x", null, "", "One spool.", { bAt: 3, size: 110 }) },
    { d: 60, v: ["p_mint_load", { startFrom: 90, rate: 3 }] },
    { d: 75, v: ["p_mint_long", { startFrom: 150, rate: 4 }], c: L("x", null, "About", "700 layers.", { size: 104 }) },
    { d: 60, v: ["p_mint_remove", { rate: 3 }] },
    { d: 75, v: ["n_mint", { zoom: [1.14, 1.19], y: 120 }], c: L("x", null, "", "One bowl.", { bAt: 3, size: 110 }) },
    { d: 60, v: ["b_spools", { rate: 0.8 }], c: L("x", null, "What would you make", "with the next one?", { size: 80 }) },
  ]),

  // 44 — Things nobody tells you about 3D printing (voiced)
  Idea44NobodyTells: mk("i44", [
    { d: 90, v: ["n_workshop", { rate: 2 }], c: L("x", null, "Things nobody tells you", "about 3D printing", { size: 80 }), vo: "nt_vo1" },
    { d: 90, v: ["p_yellow", { startFrom: 150, rate: 2 }], c: L("x", "It's slow", "One bowl:", "6-12 hours."), vo: "nt_vo2" },
    { d: 90, v: ["p_yellow0", { startFrom: 90, rate: 1.5 }], c: L("x", null, "The first layer", "decides everything."), vo: "nt_vo3" },
    { d: 90, v: ["p_sup_grey", { rate: 1.5 }], c: L("x", null, "Printing is only", "half the job."), vo: "nt_vo4" },
    { d: 90, v: ["p_mint_long", { startFrom: 330, rate: 2 }], c: L("x", null, "One bowl:", "about 700 layers."), vo: "nt_vo5" },
    { d: 90, v: ["p_mint_tall", { rate: 0.8 }], c: L("x", null, "And yes,", "we watch every one."), vo: "nt_vo6" },
  ]),

  // 49 — How many layers is a dog bowl?
  Idea49Layers: mk("i49", [
    { d: 75, v: ["print_close", { rate: 1.5 }], c: L("x", null, "How many layers", "is a dog bowl?", { size: 96 }) },
    { d: 135, v: ["p_mint_long", { startFrom: 200, rate: 2 }], c: opts("Your guess?", ["70", "300", "700", "2,000"]) },
    { d: 90, v: ["n_jam", { startFrom: 30 }], c: L("x", "C", "About 700.", "Every single one printed.", { size: 84 }) },
    { d: 90, v: ["z_green", { rate: 0.75, snapAt: 40, zoom: [1.02, 1.05] }], c: L("x", null, "A double bowl:", "6-7 hours per half.", { size: 84 }) },
    { d: 60, v: ["n_nugget_wb", { startFrom: 30 }], c: L("x", null, "Did you", "guess it?", { size: 100 }) },
  ]),

  // 61 — Explaining 3D printing to my mum
  Idea61ExplainingToMum: mk("i61", [
    { d: 60, v: ["m_grey_print2", { rate: 1.5 }], c: L("x", null, "Explaining 3D printing", "to my mum", { size: 88 }) },
    { d: 330, v: [["p_yellow", { dur: 165, startFrom: 120, rate: 1.5, zoom: [1, 1.03], window: { top: 1350, pos: "50% 60%" } }], ["p_green_asm", { dur: 165, startFrom: 60, zoom: [1, 1.03], window: { top: 1350, pos: "50% 80%" } }]],
      c: { kind: "chat", name: "Mum", status: "online · typing with one finger", light: true, top: 70, msgs: [
        { t: "so it's a printer", at: 8 }, { t: "Yes.", at: 40, me: true }, { t: "for paper", at: 72 }, { t: "For plastic. In layers.", at: 108, me: true },
        { t: "can it print a dog bowl", at: 150 }, { t: "That's literally my job.", at: 190, me: true }, { t: "how long does it take", at: 228 }, { t: "6-7 hours per half.", at: 262, me: true }, { t: "the shop takes 10 minutes", at: 296 },
      ] } },
    { d: 60, v: ["n_nugget_wb", { startFrom: 20 }], c: L("x", null, "Send this to someone", "who's had this chat.", { size: 78 }) },
  ]),

  // 69 — Design with me
  Idea69DesignWithMe: mk("i69", [
    { d: 75, v: ["p_cad_blue", { rate: 1.5 }], c: L("x", null, "Design with me:", "a dog bowl", { size: 96 }) },
    { d: 75, v: ["p_cad_blue2"], c: L("x", null, "Split it", "into two halves.") },
    { d: 90, v: ["p_cad_green", { rate: 1.4 }], c: L("x", null, "Pick colours.", "Add a name.") },
    { d: 60, v: ["print_green", { rate: 2 }], c: big("x", "Send to print.") },
    { d: 75, v: ["p_green_asm", { startFrom: 150 }], c: big("x", "Hello, Nugget.") },
  ]),

  // 70 — If filament was free
  Idea70FreeFilament: mk("i70", [
    { d: 75, v: ["b_spool_terra"], c: L("x", null, "If filament", "was free…", { size: 104 }) },
    { d: 75, v: ["p_terra_bed", { rate: 1.5 }], c: L("x", null, "…what would you", "print first?", { size: 92 }) },
    { d: 75, v: ["p_lineup", { rate: 1.2 }], c: big("x", "Wrong answers only.", { size: 88 }) },
  ]),

  // 75 — The city where it started / the city where it stayed
  Idea75StartedStayed: mk("i75", [
    { d: 75, v: ["m_cream", { startFrom: 60 }], c: L("x", null, "The city", "where it started.", { size: 92 }) },
    { d: 75, v: ["m_grey_peel", { startFrom: 420, rate: 1.3 }], c: L("x", null, "The city", "where it stayed.", { size: 92 }) },
    { d: 90, v: ["m_grey_frame2", { startFrom: 200 }], c: L("x", null, "One heart", "between them.", { size: 96 }) },
    { d: 75, v: ["m_grey_frame1", { startFrom: 60 }], c: L("x", null, "Tag the person", "you started it with.", { size: 84 }) },
  ]),

  // 78 — Best friends, different countries
  Idea78BestFriends: mk("i78", [
    { d: 75, v: ["m_cp_d", { startFrom: 20 }], c: L("x", null, "Best friends.", "Different countries.", { size: 92 }) },
    { d: 60, v: ["m_purple_hand", { startFrom: 120 }], c: big("x", "Their city.") },
    { d: 60, v: ["m_cyan_hand", { startFrom: 30 }], c: big("x", "Yours.") },
    { d: 90, v: ["m_cp_zoom", { startFrom: 60 }], c: L("x", null, "Zero distance", "on this wall.", { size: 96 }) },
    { d: 75, v: ["m_cp_b", { startFrom: 120 }], c: L("x", null, "Send this", "to your person.", { size: 96 }) },
  ]),
};

// ---- Batch 6: quality-control reel built on the workshop clip of Amy watching the bench, plus Spanish versions ----
const qc = (music: string, t: string[][], stampLines: [string, string]) => mk(music, [
  { d: 75, v: ["qc_new", { rate: 0.8, zoom: [1, 1.04] }], c: L("qc_new", null, t[0][0], t[0][1]) },
  { d: 60, v: ["print_close", { rate: 1.5, zoom: [1.08, 1.2] }], c: L("x", null, t[1][0], t[1][1]) },
  { d: 60, v: ["z_pink", { snapAt: 30, zoom: [1.02, 1.05] }], c: L("x", null, "", t[2][0], { bAt: 26, size: 104 }) },
  { d: 75, v: ["qc_new", { startFrom: 70, rate: 0.8, zoom: [1, 1.04] }], c: L("qc_new", null, t[3][0], t[3][1]) },
  { d: 60, v: ["dog", { startFrom: 60 }], c: L("dog", null, "", t[4][0], { bAt: 3, size: 76 }) },
  { d: 60, v: ["box", { rate: 0.72, zoom: [1.02, 1.1] }], c: { kind: "stamp", lines: stampLines, at: 5 } },
  { d: 75, v: ["qc_new", { startFrom: 125, rate: 0.55, zoom: [1.04, 1.1] }], c: L("qc_new", null, t[5][0], t[5][1]) },
]);

const pickEs = (clip: string, o: any, color: string, a: string, b: string) => ({ d: 90, v: [clip, o] as V, c: L(clip, color, a, b, { size: 80 }) });

export const batch6: Record<string, ReelConfig> = {
  QualityControl: qc("qc_en", [["Every order has", "a supervisor."], ["She watches", "every layer."], ["Every snap."], ["Every move", "we make."], ["Every bowl."], ["Quality control", "never blinks."]], ["QUALITY CHECK", "Approved"]),
  QualityControlEs: qc("qc_es", [["Cada pedido tiene", "una supervisora."], ["Vigila", "cada capa."], ["Cada clic."], ["Cada cosa", "que hacemos."], ["Cada cuenco."], ["Control de calidad:", "nunca parpadea."]], ["CONTROL DE CALIDAD", "Aprobado"]),

  // "Pick a bowl" in Spanish
  EsEligeUnCuenco: mk("es_pick", [
    { d: 75, v: [["n_orange", { startFrom: 60, dur: 15 }], ["n_blue2", { startFrom: 70, dur: 15 }], ["n_green", { startFrom: 70, dur: 15 }], ["n_mint", { startFrom: 60, dur: 15 }], ["n_pinkbg", { startFrom: 100, dur: 15 }]],
      c: { kind: "words", top: 300, size: 100, words: [{ t: "Elige un cuenco.", at: 2 }, { t: "Adivino cómo es", at: 30, br: true, size: 76 }, { t: "tu perro.", at: 38, pink: true, br: true, size: 76 }] } },
    pickEs("n_orange", { zoom: [1.17, 1.22], y: 150 }, "Naranja", "Carreras a las 3 a. m.", "Cero remordimientos."),
    pickEs("n_blue2", {}, "Azul", "Te juzga en silencio.", "Siempre tiene razón."),
    pickEs("n_green", {}, "Verde", "Se hace el hambriento.", "Comió hace diez minutos."),
    pickEs("n_mint", { zoom: [1.14, 1.19], y: 120 }, "Menta", "Un angelito.", "Roba calcetines."),
    { d: 90, v: ["dog", { startFrom: 20 }], c: L("dog", "Rosa", "La jefa.", "Tú solo vives en su casa.") },
    { d: 60, v: ["n_pinkbg", { startFrom: 20, rate: 1.3 }], c: L("x", null, "¿Cuál es", "el tuyo?", { size: 100 }) },
  ]),

  // "Texts I'd get if my dog had a phone" in Spanish
  EsMensajes: mk("es_texts", [
    { d: 60, v: ["dog2"], c: L("dog2", null, "Mensajes que recibiría", "si mi perra tuviera móvil", { size: 56 }) },
    { d: 300, v: [["d_sofa", { dur: 150, startFrom: 55, rate: 0.5, zoom: [1, 1.03], window: { top: 1180, pos: "50% 42%" } }], ["d_balcony", { dur: 150, zoom: [1, 1.03], window: { top: 1180, pos: "50% 55%" } }]],
      c: { kind: "chat", name: "Amy", status: "en línea · esperando en la puerta", light: true, top: 70, msgs: [
        { t: "dónde estás", at: 8 }, { t: "llevas 4 horas fuera", at: 44 }, { t: "Han pasado 6 minutos.", at: 84, me: true },
        { t: "el cuenco está vacío", at: 126 }, { t: "Comiste a las 6.", at: 166, me: true }, { t: "esa era otra yo", at: 204 }, { t: "vuelve. trae queso.", at: 246 },
      ] } },
    { d: 60, v: ["d_tongue"], c: L("d_tongue", null, "¿Qué te escribiría", "el tuyo?", { size: 88 }) },
  ]),

  // "Things I rejected this week" in Spanish
  EsRechazado: mk("es_rejected", [
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: L("d_studio", null, "Cosas que he rechazado", "esta semana", { size: 66 }) },
    { d: 60, v: ["d_laptop", { startFrom: 20 }], c: stamp("EL PORTÁTIL", "Rechazado", 0, 440) },
    { d: 60, v: ["d_kayak"], c: stamp("EL BARCO", "Rechazado", 0, -500) },
    { d: 60, v: ["dog2"], c: stamp("UN CUENCO VACÍO", "Rechazado", 270, -560, 0.5) },
    { d: 60, v: ["d_grass", { startFrom: 60 }], c: stamp("COMPARTIR EL FRISBEE", "Rechazado", 0, 380) },
    { d: 60, v: ["d_balcony", { startFrom: 30 }], c: stamp("ENTRAR EN CASA", "Rechazado", 0, -520) },
    { d: 90, v: ["d_treat", { startFrom: 300 }], c: stamp("ESTO, EN CAMBIO", "Aprobado", 0, 560) },
  ]),

  // "Things in my house that belong to the dog now" in Spanish
  EsYaEsSuyo: mk("es_owns", [
    { d: 75, v: ["dog2"], c: L("dog2", null, "Cosas de mi casa que", "ahora son de la perra", { size: 58 }) },
    { d: 60, v: ["d_sofa", { startFrom: 60 }], c: big("d_sofa", "El sofá.", { size: 110, top: 1340 }) },
    { d: 60, v: ["d_laptop", { startFrom: 20 }], c: big("d_laptop", "Mi portátil.", { size: 110, top: 1200 }) },
    { d: 60, v: ["d_balcony", { startFrom: 20 }], c: big("d_balcony", "El balcón.", { size: 110, top: 240 }) },
    { d: 60, v: ["d_kayak"], c: big("d_kayak", "El barco.", { size: 110, top: 260 }) },
    { d: 60, v: ["d_treat", { startFrom: 300 }], c: big("d_treat", "Mis snacks.", { size: 110, top: 1300 }) },
    { d: 60, v: ["d_studio", { startFrom: 10, origin: "50% 0%" }], c: big("d_studio", "Yo.", { size: 110, top: 105 }) },
    { d: 90, v: ["name", { startFrom: 20 }], c: L("x", null, "Al menos su cuenco", "lleva su nombre.") },
  ]),

  // "Home is two places" in Spanish
  EsDosLugares: mk("es_homes", [
    { d: 75, v: ["m_cream", { rate: 1.2 }], c: big("x", "De donde eres.", { size: 92 }) },
    { d: 75, v: ["m_grey_peel", { startFrom: 300, rate: 1.5 }], c: big("x", "Donde vives.", { size: 92 }) },
    { d: 90, v: ["m_grey_frame2", { startFrom: 120 }], c: L("x", null, "No tienes que", "elegir.", { size: 92 }) },
    { d: 75, v: ["m_grey_frame1", { startFrom: 150 }], c: L("x", null, "Tu hogar son", "dos lugares.", { size: 100 }) },
    { d: 60, v: ["m_cp_b", { startFrom: 30 }], c: L("x", null, "¿Cuáles son", "los tuyos?", { size: 100 }) },
  ]),
};

// ---- Batch 7: oddly-satisfying set — pulling prints off the bed, slow snaps, printing in every colour. Almost no text. ----
const pull = (clip: string, startFrom: number, rate: number, c?: any) => ({ d: 75, v: [clip, { startFrom, rate, zoom: [1.02, 1.08] }] as V, c });
const col = (clip: string, startFrom: number, rate: number, name: string) =>
  ({ d: 45, v: [clip, { startFrom, rate, zoom: [1.04, 1.12] }] as V, c: { kind: "words", top: 280, size: 96, words: [{ t: name, at: 0, pink: true }] } });

export const batch7: Record<string, ReelConfig> = {
  // pulling finished bowl parts off the printer
  SatisfyingPeel: mk("sat_peel", [
    pull("peel", 0, 1.6, L("x", null, "The best part", "of the job.", { size: 96 })),
    pull("p_green_peel", 80, 2),
    pull("p_terra_peel", 30, 2.5),
    pull("p_mint_remove", 30, 1.6),
    pull("p_yellow_remove", 120, 1.6),
    pull("p_tan_peel", 30, 2, L("x", null, "", "Which colour next?", { bAt: 20, size: 88 })),
  ]),

  // peeling printed cities off the bed
  SatisfyingMapPeel: mk("sat_maps", [
    { d: 90, v: ["m_grey_peel", { rate: 3, zoom: [1.02, 1.08] }], c: L("x", null, "Peeling a city", "off the printer.", { size: 92 }) },
    { d: 90, v: ["m_cyan_peel", { startFrom: 60, rate: 3, zoom: [1.02, 1.08] }] },
    { d: 90, v: ["m_purple_peel", { rate: 3, zoom: [1.02, 1.08] }], c: L("x", null, "", "One more?", { bAt: 50, size: 100 }) },
  ]),

  // five snaps in slow motion; each lands at local frame 60
  SatisfyingSlowSnaps: mk("sat_snaps", ["z_pink", "z_orange", "z_green", "z_blue", "z_mint"].map((clip, i) => ({
    d: 90, v: [clip, { rate: 0.5, snapAt: 60, zoom: [1.04, 1.16] }] as V,
    c: i === 0 ? L("x", null, "Snaps,", "but slow.", { size: 104 }) : i === 4 ? L("x", null, "", "Favourite?", { bAt: 66, size: 100 }) : undefined,
  }))),

  // printing in every colour, one beat-and-a-half each
  SatisfyingColours: mk("sat_colours", [
    col("print_close", 0, 1.5, "Cream"),
    col("print_green", 30, 1.5, "Olive"),
    col("print_blue2", 80, 1, "Blue"),
    col("p_mint_long", 330, 2, "Mint"),
    col("p_yellow", 180, 2, "Yellow"),
    col("p_terra_bed", 90, 1.5, "Terracotta"),
    { d: 75, v: ["p_lineup", { rate: 1.2 }], c: L("x", null, "Which one", "is yours?", { size: 100 }) },
  ]),

  // close-ups of the nozzle, slowed down
  SatisfyingJustWatch: mk("sat_watch", [
    { d: 120, v: ["print_close", { startFrom: 60, rate: 0.6, zoom: [1.15, 1.3] }], c: { kind: "words", dur: 60, top: 280, size: 110, words: [{ t: "Just", at: 2 }, { t: "watch.", at: 12, pink: true }] } },
    { d: 120, v: ["p_mint_long", { startFrom: 420, rate: 0.8, zoom: [1.1, 1.25] }] },
    { d: 120, v: ["print_blue", { startFrom: 20, rate: 0.6, zoom: [1.02, 1.12] }] },
  ]),
};

// ---- Batch 8: forty more. S() = one scene: duration, clip, optional pink label, one or two lines. ----
const S = (d: number, clip: string, label: string | null, a: string, b?: string, v: any = {}, o: any = {}) => ({ d, v: [clip, v] as V, c: L(clip, label, a, b, o) });
const FACE = { startFrom: 60 };               // d_sofa close-up of the face
const BEG = { startFrom: 210 };               // d_treat: staring at the snack
const WIDE = { top: 240 };                    // caption on top for wide shots where the dog sits low
const chatWin = (clip: string, dur: number, pos: string, o: any = {}) => [clip, { dur, zoom: [1, 1.03], window: { top: 1180, pos }, ...o }] as V;
const ab = (d: number, a: [string, any, string], b: [string, any, string], title: string) => ({
  d, v: [[a[0], { ...a[1], dur: d / 2 }], [b[0], { ...b[1], dur: d / 2 }]] as V[],
  c: [{ kind: "words", top: 250, size: 76, words: [{ t: title, at: 2 }] }, { kind: "words", dur: d / 2, top: 360, size: 96, words: [{ t: "A · " + a[2], at: 2, pink: true }] }, { kind: "words", top: 360, size: 96, words: [{ t: "B · " + b[2], at: d / 2 + 2, pink: true }] }],
});

export const batch8: Record<string, ReelConfig> = {
  N01DogCeo: mk("n01", [
    S(60, "d_studio", null, "If my dog", "ran the company", { startFrom: 10, origin: "50% 0%" }),
    S(75, "d_sofa", "Meetings", "On the sofa.", "Lying down.", FACE),
    S(75, "d_marina", "Dress code", "Harness.", "Pink.", { rate: 0.55 }),
    S(75, "d_treat", "Lunch break", "All day.", "Mandatory.", BEG),
    S(75, "d_kayak", "Remote work", "From a boat.", undefined, {}),
    S(75, "dog", "Annual bonus", "", "A full bowl.", { startFrom: 30 }, { size: 60 }),
    S(60, "d_tongue", null, "Would you", "work for her?", {}, { size: 96 }),
  ]),
  N02WhyStaring: mk("n02", [
    S(60, "d_sofa", null, "Reasons my dog", "is staring at me", FACE),
    S(75, "d_treat", "Reason 1", "I have food.", undefined, BEG),
    S(75, "d_laptop", "Reason 2", "I'm working.", "Unacceptable.", { startFrom: 20 }),
    S(75, "dog2", "Reason 3", "", "It's 5:59.", {}, { size: 60 }),
    S(75, "d_balcony", "Reason 4", "I went inside", "without her.", { startFrom: 20 }),
    S(75, "d_studio", "Reason 5", "No reason.", undefined, { startFrom: 10, origin: "50% 0%" }, { inline: true, size: 58 }),
  ]),
  N03DogTranslator: mk("n03", [
    S(60, "d_marina", null, "Dog to human", "translator", {}, { size: 100 }),
    S(75, "d_tongue", "“Woof.”", "Feed me."),
    S(75, "d_marina", "“Woof woof.”", "A bird.", "Two kilometres away.", { startFrom: 60 }, { top: 1420 }),
    S(75, "d_sofa", "*sigh*", "You have", "disappointed me.", FACE),
    S(75, "d_treat", "*stare*", "That's mine.", "You know it's mine.", BEG),
    S(75, "dog2", "*silence*", "", "Something is being destroyed.", {}, { size: 52 }),
  ]),
  N04NapReviews: mk("n04", [
    S(60, "d_sofa", null, "Places I've napped,", "reviewed", { rate: 0.8 }, WIDE),
    { d: 90, v: ["d_sofa", win("50% 40%", { startFrom: 60, rate: 0.6 })], c: rv("The sofa", 5, "Not allowed. Excellent.") },
    { d: 90, v: ["d_laptop", win("50% 35%", { startFrom: 20 })], c: rv("The laptop", 3, "Warm. Humans complain.") },
    { d: 90, v: ["d_grass", win("50% 20%", { startFrom: 40 })], c: rv("The lawn", 4, "Good smells. Bring a frisbee.") },
    { d: 90, v: ["d_kayak", win("50% 90%", {})], c: rv("The boat", 2, "Wobbly. No blanket.") },
    { d: 90, v: ["d_balcony", win("50% 55%", { startFrom: 20 })], c: rv("The balcony chair", 5, "Sun. View. Mine now.") },
    S(60, "d_tongue", null, "Where does", "yours nap?", {}, { size: 96 }),
  ]),
  N05ToxicTraits: mk("n05", [
    S(60, "d_studio", null, "My dog's", "toxic traits", { startFrom: 10, origin: "50% 0%" }, { size: 80 }),
    S(75, "d_laptop", null, "Sits on", "my work.", { startFrom: 20 }),
    S(75, "d_treat", null, "Eye contact", "while I eat.", BEG),
    S(75, "d_grass", null, "Wants the frisbee thrown.", "Won't bring it back.", { startFrom: 40 }, { size: 70 }),
    S(75, "d_sofa", null, "Takes the whole sofa.", "Sighs at me.", FACE, { size: 76 }),
    S(75, "dog", null, "", "Still the best thing in the house.", { startFrom: 30 }, { size: 52 }),
  ]),
  N06StarterPack: mk("n06", [
    S(45, "d_tongue", null, "Dog parent", "starter pack", {}, { size: 96 }),
    { d: 240, v: [["d_balcony", { dur: 120 }], ["d_marina", { dur: 120 }]], c: { kind: "bingo", title: "Starter pack", step: 20, cells: ["Hair on everything", "800 photos of one nap", "A voice for the dog", "Treats in every pocket", "(spoiled)", "Cancelled plans", "Bowl with their name", "Talks about poop", "“She's not spoiled”"] } },
    S(75, "dog2", null, "How many do you own?", "Tag one who has them all.", {}, { size: 56 }),
  ]),
  N07MainCharacter: mk("n07", [
    S(60, "d_lake", null, "Signs your dog is", "the main character", {}, { size: 88 }),
    S(75, "d_marina", null, "Wind in the ears.", "Every single walk.", { rate: 0.55 }),
    S(75, "d_kayak", null, "Sits at the front", "of the boat."),
    S(75, "d_studio", null, "Gets carried.", "Like luggage. Like royalty.", { startFrom: 10, origin: "50% 0%" }, { size: 60 }),
    S(75, "d_rocks", null, "Poses on", "every mountain."),
    S(75, "name", null, "Has her name", "on the bowl.", { startFrom: 20 }),
  ]),
  N08ThisOrThat: mk("n08", [
    S(60, "d_tongue", null, "This or that:", "dog edition", {}, { size: 96 }),
    S(75, "d_sofa", "Sleeps", "On the sofa", "or on you?", FACE),
    S(75, "d_treat", "Begs", "With the eyes", "or with the paw?", BEG),
    S(75, "d_swim", "Water", "Jumps in", "or just watches?", {}, { top: 230, size: 76 }),
    S(75, "d_grass", "Fetch", "Brings it back", "or keeps it?", { startFrom: 40 }),
    S(75, "dog2", "Dinner", "", "Inhales it or negotiates?", {}, { size: 54 }),
    S(60, "d_balcony", null, "Send it to someone", "who has to answer.", { startFrom: 20 }, { size: 80 }),
  ]),
  N09OutOfOffice: mk("n09", [
    S(60, "dog", null, "Asking the Head of QC", "a quick question", { startFrom: 20 }, { size: 58 }),
    { d: 270, v: [chatWin("d_kayak", 135, "50% 95%"), chatWin("d_swim", 135, "50% 40%")], c: { kind: "chat", name: "Amy", status: "out of office", light: true, top: 70, msgs: [
      { t: "Amy, did you check the orders?", at: 8, me: true }, { t: "out of office", at: 50 }, { t: "Until when?", at: 88, me: true }, { t: "on a boat", at: 124 },
      { t: "That's not a date.", at: 162, me: true }, { t: "back never. send snacks.", at: 204 },
    ] } },
    S(60, "d_lake", null, "Tag a coworker", "who's like this.", {}, { size: 88 }),
  ]),
  N10JudgesMe: mk("n10", [
    S(60, "d_sofa", null, "Things my dog", "judges me for", FACE),
    S(75, "d_laptop", null, "My typing", "speed.", { startFrom: 20 }),
    S(75, "d_treat", null, "Eating", "without sharing.", BEG),
    S(75, "dog2", null, "", "Serving dinner at 6:02.", {}, { size: 62 }),
    S(75, "d_balcony", null, "Going inside", "too early.", { startFrom: 20 }),
    S(75, "d_studio", null, "Putting her down.", undefined, { startFrom: 10, origin: "50% 0%" }, { size: 72 }),
  ]),
  N11AmysWeek: mk("n11", [
    S(60, "d_studio", null, "My dog's", "week ahead", { startFrom: 10, origin: "50% 0%" }, { size: 80 }),
    S(60, "d_sofa", "Monday", "Rest.", undefined, FACE),
    S(60, "d_laptop", "Tuesday", "Help with emails.", undefined, { startFrom: 20 }),
    S(60, "d_treat", "Wednesday", "Negotiate snacks.", undefined, BEG),
    S(60, "d_grass", "Thursday", "Guard the frisbee.", undefined, { startFrom: 40 }),
    S(60, "d_kayak", "Friday", "Leave early. Boat."),
    S(75, "d_rocks", "Weekend", "Conquer a mountain."),
  ]),
  N12TheWWord: mk("n12", [
    S(75, "d_sofa", null, "Me: “Do you want to go", "for a w-”", FACE, { size: 72 }),
    S(60, "d_tongue", null, "", "Her:", {}, { bAt: 2, size: 110 }),
    { d: 30, v: ["d_hill"] }, { d: 30, v: ["d_rocks"] }, { d: 30, v: ["d_swim", { startFrom: 30 }] }, { d: 30, v: ["d_kayak"] },
    S(75, "d_lake", null, "Four hours later.", "Still not tired.", {}, { size: 88 }),
  ]),
  N13TravelReviews: mk("n13", [
    S(60, "d_lake", null, "Amy reviews", "her holidays", {}, { size: 96 }),
    { d: 90, v: ["d_swim", win("50% 40%")], c: rv("The lake", 5, "Wet. Cold. Perfect.") },
    { d: 90, v: ["d_kayak", win("50% 90%")], c: rv("Boat trip", 2, "No squirrels. Just water.") },
    { d: 90, v: ["d_rocks", win("50% 85%")], c: rv("The mountain", 4, "Great smells. Too many stairs.") },
    { d: 90, v: ["d_marina", win("50% 70%")], c: rv("The marina", 3, "Boats I'm not allowed on.") },
    { d: 90, v: ["dog2", win("50% 50%")], c: rv("Home", 5, "Has my bowl. Nothing beats it.") },
  ]),
  N14GreenFlags: mk("n14", [
    S(60, "d_tongue", null, "Green flags", "in a dog owner", {}, { size: 96 }),
    S(75, "d_studio", null, "Carries the dog", "when she's “tired”.", { startFrom: 10, origin: "50% 0%" }, { size: 62 }),
    S(75, "d_treat", null, "Always has", "a snack on them.", BEG),
    S(75, "d_kayak", null, "Plans holidays", "around the dog."),
    S(75, "d_laptop", null, "Lets her join", "the meeting.", { startFrom: 20 }),
    S(75, "name", null, "Put her name", "on the bowl.", { startFrom: 20 }),
  ]),

  N15BowlOrNot: mk("n15", [
    S(60, "p_yellow0", null, "Bowl or", "not a bowl?", { rate: 1.6 }, { size: 104 }),
    S(60, "p_yellow", null, "", "Bowl.", { startFrom: 200, rate: 2 }, { bAt: 30, size: 120 }),
    S(60, "m_grey_print", null, "", "Not a bowl. A city.", { startFrom: 60, rate: 2 }, { bAt: 30, size: 84 }),
    S(60, "p_terra_bed", null, "", "Bowl.", { rate: 1.5 }, { bAt: 30, size: 120 }),
    S(60, "m_purple_macro", null, "", "Also a city.", {}, { bAt: 30, size: 100 }),
    S(75, "p_mint_long", null, "Bowl.", "You're getting good at this.", { startFrom: 330, rate: 2 }, { size: 76 }),
  ]),
  N16GuessTheName: mk("n16", [
    S(60, "p_lineup", null, "Guess the name", "on the bowl", { rate: 1.3 }, { size: 96 }),
    { d: 120, v: ["c_green", { startFrom: 0, rate: 0.7, zoom: [1.3, 1.34], y: 300 }], c: opts("Green one?", ["Kale", "Pickle", "Nugget", "Shrek"]) },
    S(60, "n_nugget_wb", null, "", "Nugget.", { startFrom: 30 }, { bAt: 2, size: 120 }),
    { d: 120, v: ["c_mint", { rate: 0.6, zoom: [1.3, 1.34], y: 300 }], c: opts("Mint one?", ["Minty", "Jam", "Toothpaste", "Pistachio"]) },
    S(60, "n_jam", null, "", "Jam.", { startFrom: 60 }, { bAt: 2, size: 120 }),
    S(60, "n_pinkbg", null, "What would", "yours say?", { startFrom: 20 }, { size: 100 }),
  ]),
  N17BowlPersonalities: mk("n17", [
    S(60, "p_lineup", null, "If our colours", "were people", { rate: 1.3 }, { size: 96 }),
    S(75, "n_orange", "Orange", "Talks too loud.", "Great at parties.", { startFrom: 60, zoom: [1.17, 1.22], y: 150 }),
    S(75, "n_blue2", "Blue", "Has a spreadsheet", "for everything.", { startFrom: 60 }),
    S(75, "c_mint", "Mint", "Does yoga.", "Tells you about it.", { startFrom: 10 }),
    S(75, "b_terra2", "Terracotta", "Just got back", "from Tuscany.", { startFrom: 150 }),
    S(75, "n_pinkbg", "Pink", "Main character.", "Knows it.", { startFrom: 20 }),
    S(60, "b_yp2", null, "Which one", "are you?", { startFrom: 20 }, { size: 100 }),
  ]),
  N18VoteCombo: mk("n18", [
    S(60, "p_lineup", null, "You pick", "the next colour combo", { rate: 1.3 }, { size: 84 }),
    ab(120, ["n_orange", { startFrom: 60, zoom: [1.17, 1.22], y: 150 }, "Orange"], ["n_blue2", { startFrom: 60 }, "Blue"], "Round 1"),
    ab(120, ["c_green", { startFrom: 20 }, "Olive + pink"], ["b_terra2", { startFrom: 5 }, "Terracotta"], "Round 2"),
    ab(120, ["c_mint", { startFrom: 10 }, "Mint"], ["b_yp2", { startFrom: 20 }, "Purple + yellow"], "Final"),
    S(60, "n_pinkbg", null, "Comment", "your three letters.", { startFrom: 20 }, { size: 92 }),
  ]),
  N19StartedGoing: mk("n19", [
    S(75, "p_cad_green", "How it started", "A file on a laptop.", undefined, { rate: 1.5 }),
    S(75, "dog2", "How it's going", "", "Dinner.", {}, { size: 60 }),
    S(75, "spool", "How it started", "A roll of plastic.", undefined, { startFrom: 10 }),
    S(75, "c_mint", "How it's going", "Jam's bowl.", undefined, { startFrom: 10 }),
    S(75, "m_grey_print2", "How it started", "One thin layer.", undefined, { rate: 1.5 }),
    S(75, "m_grey_frame1", "How it's going", "Two cities, one wall.", undefined, { startFrom: 60 }),
  ]),
  N20StartToFinish: mk("n20", [
    S(60, "b_spool_terra", null, "", "Spool.", {}, { bAt: 2, size: 120 }),
    S(60, "p_terra_bed", null, "", "Print.", { rate: 1.6 }, { bAt: 2, size: 120 }),
    S(60, "p_terra_peel", null, "", "Peel.", { startFrom: 30, rate: 2.5 }, { bAt: 2, size: 120 }),
    S(60, "b_terra_asm", null, "", "Snap.", { startFrom: 30, rate: 1.6 }, { bAt: 2, size: 120 }),
    S(75, "b_terra2", null, "", "Dinner.", { startFrom: 150 }, { bAt: 2, size: 120 }),
  ], [{ kind: "progress", from: 0, dur: 240 }]),
  N21PackWithMe: mk("n21", [
    S(75, "n_pack", null, "Pack an order", "with us.", { rate: 2.5 }, { size: 100 }),
    { d: 75, v: ["n_pack", { startFrom: 190, rate: 2.5 }] },
    { d: 75, v: ["n_pack", { startFrom: 330, rate: 2 }] },
    { d: 60, v: ["box", { rate: 0.72, zoom: [1.02, 1.1] }], c: { kind: "stamp", lines: ["QUALITY CHECK", "Approved"], at: 5 } },
    S(75, "qc_new", null, "Supervised,", "as always.", { startFrom: 125, rate: 0.55 }),
  ]),
  N22WhichHalf: mk("n22", [
    S(75, "z_pink", null, "Left: food.", "Right: water.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "z_blue", null, "Or left: food.", "Right: more food.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "z_orange", null, "Or one each,", "for two dogs.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "dog2", null, "", "What goes in yours?", {}, { size: 62 }),
  ]),

  N23ExpectationReality: mk("n23", [
    S(60, "n_workshop", null, "3D printing:", "expectation vs reality", { rate: 2 }, { size: 84 }),
    S(75, "p_cad_blue", "Expectation", "Press print.", "Done.", { rate: 1.5 }),
    S(75, "p_mint_long", "Reality", "Watch it", "for 6-12 hours.", { startFrom: 200, rate: 2 }),
    S(75, "p_mint_remove", "Expectation", "It pops", "right off.", { rate: 1.6 }),
    S(75, "p_sup_grey", "Reality", "Twenty minutes", "of this.", { rate: 1.5 }),
    S(75, "n_jam", null, "Worth it.", "Every time.", { startFrom: 40 }, { size: 100 }),
  ]),
  N24PrinterSounds: mk("n24", [
    S(60, "print_close", null, "Printer sounds,", "translated", { rate: 1.3 }, { size: 96 }),
    S(75, "p_yellow", "“Bzzzt.”", "Working.", "Leave me alone.", { startFrom: 180, rate: 1.5 }),
    S(75, "m_cyan_print", "“Click.”", "Thinking.", undefined, { startFrom: 60 }),
    S(75, "p_terra_bed", "“Whirr.”", "Nearly there.", "(Three more hours.)", {}),
    S(75, "p_mint_tall", "Silence", "Done.", "Or something is very wrong.", {}, { size: 76 }),
  ]),
  N25StagesOfWaiting: mk("n25", [
    S(60, "p_mint_load", null, "Stages of waiting", "for a print", { startFrom: 60, rate: 3 }, { size: 92 }),
    S(75, "p_mint_long", "Hour 1", "Excited.", undefined, { rate: 2 }),
    S(75, "p_mint_long", "Hour 3", "Just checking.", undefined, { startFrom: 240, rate: 2 }),
    S(75, "p_mint_long", "Hour 6", "Checking again.", undefined, { startFrom: 450, rate: 2 }),
    S(75, "p_mint_tall", "Hour 9", "It's fine.", "I'm fine."),
    S(75, "p_mint_remove", "Done", "Start another one", "immediately.", { rate: 1.6 }),
  ]),
  N26TalkToPrinter: mk("n26", [
    S(60, "m_purple_print", null, "Things I say", "to my printer", { rate: 1.5 }, { size: 100 }),
    S(75, "m_cyan_print", null, "“Good first layer.", "Proud of you.”", { startFrom: 40 }, { size: 80 }),
    S(75, "p_yellow", null, "“Please", "don't.”", { startFrom: 150, rate: 1.5 }, { size: 104 }),
    S(75, "p_terra_bed", null, "“You've", "got this.”", {}, { size: 104 }),
    S(75, "print_close", null, "“We don't talk", "about last week.”", { rate: 1.3 }, { size: 84 }),
    S(60, "p_mint_tall", null, "What do you say", "to yours?", {}, { size: 88 }),
  ]),
  N27SpoolToBowl: mk("n27", [
    S(60, "b_spool_terra", null, "What will", "it become?", {}, { size: 104 }),
    S(60, "b_terra", null, "", "This.", { startFrom: 60 }, { bAt: 2, size: 120 }),
    S(60, "spool", null, "", "And this one?", { startFrom: 10 }, { bAt: 2, size: 100 }),
    S(60, "c_mint", null, "", "This.", { startFrom: 10 }, { bAt: 2, size: 120 }),
    S(60, "b_spools", null, "", "And these two?", {}, { bAt: 2, size: 100 }),
    S(75, "b_terra_asm", null, "One bowl,", "two colours.", { startFrom: 150 }, { size: 100 }),
  ]),
  N28Layers700: mk("n28", [
    S(60, "print_green", null, "700 layers.", "Twelve seconds.", { rate: 2 }, { size: 100 }),
    { d: 60, v: ["print_green", { startFrom: 60, rate: 2.5 }] },
    { d: 75, v: ["p_green_peel", { startFrom: 80, rate: 2 }] },
    { d: 75, v: ["p_green_asm", { startFrom: 60, rate: 1.6 }] },
    S(90, "n_nugget_wb", null, "Layer 700:", "Nugget's dinner.", { startFrom: 20 }, { size: 92 }),
  ], [{ kind: "progress", from: 0, dur: 270 }]),
  N29DetailsNobodyNotices: mk("n29", [
    S(60, "n_pinkbg", null, "Details nobody notices", "(we do)", { startFrom: 20 }, { size: 84 }),
    S(75, "name", "1", "The name is printed in,", "not stuck on.", { startFrom: 20 }, { size: 76 }),
    S(75, "z_mint", "2", "The steel bowl", "lifts out.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "c_green", "3", "The base is", "a second colour.", { startFrom: 20 }),
    S(75, "z_pink", "4", "Two halves.", "One snap.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(60, "p_lineup", null, "Which one did", "you spot first?", { rate: 1.2 }, { size: 88 }),
  ]),
  N30WhyTwoHalves: mk("n30", [
    S(75, "z_orange", null, "Why is it", "in two halves?", { snapAt: 30, zoom: [1.02, 1.05] }, { size: 100 }),
    S(75, "z_blue", "1", "Two colours.", "Your pick.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "p_green_peel", "2", "Each half fits", "on the printer.", { startFrom: 80, rate: 2 }),
    S(75, "z_green", "3", "And this", "never gets old.", { rate: 0.6, snapAt: 50, zoom: [1.04, 1.12] }),
  ]),

  N32CloserThanTheyLook: mk("n32", [
    S(75, "m_purple_hand", null, "Far apart", "on a map.", { startFrom: 30 }, { size: 104 }),
    S(75, "m_cyan_hand", null, "Hours apart", "by plane.", {}, { size: 104 }),
    S(90, "m_cp_zoom", null, "Side by side", "on a wall.", { startFrom: 120 }, { size: 104 }),
    S(75, "m_cp_b", null, "Who's in", "your other city?", { startFrom: 60 }, { size: 96 }),
  ]),
  N33SmallGift: mk("n33", [
    S(75, "m_cp_b", null, "“It's just", "a small thing.”", {}, { size: 100 }),
    S(75, "m_cp_a", null, "", "The small thing:", { startFrom: 20 }, { bAt: 3, size: 96 }),
    S(90, "m_cp_zoom", null, "The street where you met.", "And the one you live on now.", { startFrom: 150 }, { size: 68 }),
    S(75, "m_cp_d", null, "Send this to someone", "who needs a hint.", { startFrom: 150 }, { size: 80 }),
  ]),
  N34MovedAway: mk("n34", [
    S(75, "m_cream", null, "", "You moved away.", { rate: 1.2 }, { bAt: 3, size: 96 }),
    S(75, "m_grey_peel", null, "", "They stayed.", { startFrom: 420, rate: 1.3 }, { bAt: 3, size: 100 }),
    S(90, "m_grey_frame2", null, "Still on", "the same wall.", { startFrom: 200 }, { size: 100 }),
    S(75, "m_grey_frame1", null, "Send this to", "the one who stayed.", { startFrom: 60 }, { size: 84 }),
  ]),
  N35PaletteVote: mk("n35", [
    S(60, "m_cp_c", null, "Same idea.", "Three palettes.", { startFrom: 30 }, { size: 100 }),
    S(75, "m_grey_frame1", "A", "Stone + red heart", undefined, { startFrom: 30 }),
    S(75, "m_cp_b", "B", "Sky + lilac", undefined, { startFrom: 60 }),
    S(75, "m_cream", "C", "All cream", undefined, { startFrom: 30 }),
    S(60, "m_grey_frame2", null, "A, B or C?", undefined, { startFrom: 200 }, { size: 110 }),
  ]),
  N36GiftsRanked: mk("n36", [
    S(60, "m_cp_d", null, "Anniversary gifts,", "ranked by lifespan", { startFrom: 20 }, { size: 84 }),
    S(75, "b_coffee", "A fancy coffee", "Ten minutes."),
    S(75, "d_treat", "Chocolate", "One evening.", "(The dog is watching.)", BEG),
    S(90, "m_cp_zoom", "Your two cities", "On the wall", "for good.", { startFrom: 120 }),
    S(60, "m_cp_c", null, "What's the best gift", "you ever got?", { startFrom: 60 }, { size: 80 }),
  ]),
  N37WhereHeartGoes: mk("n37", [
    S(75, "m_grey_frame1", null, "Where does", "the heart go?", { rate: 1.3 }, { size: 104 }),
    { d: 150, v: ["m_grey_frame2", { zoom: [1.3, 1.34], y: 300 }], c: opts("The heart goes…", ["Where we met", "Exactly halfway", "At the airport", "On the good bakery"]) },
    S(75, "m_cp_a", null, "Where would", "you put yours?", { startFrom: 60 }, { size: 96 }),
  ]),
  N38EveryCouple: mk("n38", [
    S(60, "m_cp_b", null, "Every couple", "has two cities", {}, { size: 100 }),
    S(75, "m_cyan_hand", null, "", "Where you met.", {}, { bAt: 3, size: 96 }),
    S(75, "m_purple_hand", null, "Where you argued", "about furniture.", { startFrom: 60 }, { size: 84 }),
    S(75, "m_purple_close", null, "", "Where you made up.", {}, { bAt: 3, size: 92 }),
    S(90, "m_cp_zoom", null, "Which two", "are yours?", { startFrom: 150 }, { size: 100 }),
  ]),

  N39EsBingo: mk("n39", [
    S(45, "d_sofa", null, "Bingo perruno:", "¿cuántas hoy?", FACE, { size: 92 }),
    { d: 240, v: [["d_treat", { startFrom: 150, dur: 120 }], ["d_laptop", { dur: 120 }]], c: { kind: "bingo", title: "Bingo perruno", step: 20, cells: ["Robó un calcetín", "Ladró a la nada", "Pidió en la cena", "Carreras a las 22 h", "Fue adorable (gratis)", "Se sentó en el portátil", "Ignoró su nombre", "Ocupó toda la cama", "Se hizo el hambriento"] } },
    S(75, "dog2", null, "Haz captura.", "Envíasela a su otro humano.", {}, { size: 56 }),
  ]),
  N40EsCompanero: mk("n40", [
    S(60, "d_balcony", null, "Tu perro como", "compañero de trabajo", { startFrom: 15 }, { size: 84 }),
    S(90, "d_laptop", "La controladora", "Te mira escribir.", "Suspira.", { startFrom: 60 }),
    S(90, "d_sofa", "La de la siesta", "En cada reunión.", "Cámara apagada.", FACE),
    S(90, "d_treat", "La ladrona de comida", "“¿Te vas a", "acabar eso?”", { startFrom: 300 }, { labelSize: 70 }),
    S(90, "d_kayak", "Teletrabajo", "Se conecta", "desde un barco."),
    S(90, "dog", "Control de calidad", "Lo rechaza todo.", "Le encanta su trabajo.", { startFrom: 30 }, { size: 54 }),
    S(60, "d_studio", null, "Etiqueta a", "tu compañero.", { startFrom: 10, origin: "50% 0%" }, { size: 80 }),
  ]),
  N31EsResenas: mk("n31", [
    S(60, "d_studio", null, "Si los perros", "dejaran reseñas", { startFrom: 10, zoom: [1, 1.05], origin: "50% 0%" }, { size: 76 }),
    { d: 90, v: ["n_nellie", win("50% 40%", { startFrom: 90 })], c: rv("Mi nombre", 5, "Bien escrito. Raro.", "Nellie") },
    { d: 90, v: ["z_green", win("50% 60%", { rate: 0.75, snapAt: 40 })], c: rv("Dos mitades", 5, "Una para cenar. Otra para la segunda cena.", "Nugget") },
    { d: 90, v: ["dog2", win("50% 50%")], c: rv("Estado actual", 1, "Vacío. Otra vez. ¿Quién es el responsable?", "Amy") },
    { d: 90, v: ["z_mint", win("50% 45%", { rate: 0.75, snapAt: 40 })], c: rv("El cuenco de acero", 4, "Suena genial. Los humanos no opinan igual.", "Jam") },
    { d: 90, v: ["b_terra2", win("50% 50%", { startFrom: 5 })], c: rv("Cuenco compartido", 3, "Chips come más rápido. Injusto.", "Beef") },
    S(60, "p_lineup", null, "¿Qué reseña", "dejaría el tuyo?", { rate: 1.3 }),
  ]),
};

// ---- Batch 9: the studio and the wall map of where orders have gone (opened 1 June 2026; 42 cities in 18 countries;
// yellow star = a physical order, pink star = a digital STL file; no stars in Africa, almost none in Asia). ----
const M = (d: number, clip: string, label: string | null, a: string, b?: string, v: any = {}, o: any = {}) =>
  ({ d, v: [clip, { zoom: [1, 1.05], ...v }] as V, c: L("x", label, a, b, { boxed: true, size: 88, top: 250, ...o }) });
const mapWin = (o: any = {}) => ({ zoom: [1, 1.04], window: { top: W, pos: "50% 50%" }, ...o });

export const batch9: Record<string, ReelConfig> = {
  WmOpened: mk("wm1", [
    M(90, "w_8799", null, "We opened", "4 months ago.", { rate: 1.5 }, { size: 104 }),
    M(75, "w_8799", null, "Here's where our orders", "have been.", { startFrom: 170, rate: 1.4 }),
    M(75, "w_8789", "North America", "USA · Canada", "13 cities", {}, { bAt: 40 }),
    M(75, "w_8800", "Latin America", "8 countries", "Puerto Rico to Argentina", { startFrom: 75 }, { size: 80 }),
    M(90, "w_8790", "Europe", "6 countries", "13 cities", { startFrom: 150, rate: 0.45 }, { top: 1320 }),
    M(60, "w_8802", "Australia", "2 cities.", "The long way round.", { startFrom: 285 }, { size: 80, bAt: 30 }),
    M(75, "w_8788", null, "42 cities. 18 countries.", "Where next?", { rate: 0.8 }, { size: 84 }),
  ]),
  WmTinyStudio: mk("wm2", [
    M(75, "w_8803", null, "A tiny studio", "in Barcelona.", { rate: 1.5 }, { size: 104 }),
    M(60, "w_8803", null, "", "One wall of tools.", { startFrom: 190, rate: 1.5 }, { bAt: 3 }),
    M(60, "w_8794", null, "", "One workbench.", { startFrom: 20 }, { bAt: 3 }),
    { d: 60, v: ["qc_new", { startFrom: 125, rate: 0.55, zoom: [1.04, 1.1] }], c: L("qc_new", null, "", "One supervisor.", { bAt: 3 }) },
    M(90, "w_8794", null, "And one", "very big map.", { startFrom: 200 }, { size: 104 }),
    M(75, "w_8798", null, "42 cities", "so far."),
  ]),
  WmStars: mk("wm3", [
    M(90, "w_8810", null, "A star for every place", "our orders land.", { startFrom: 60 }, { size: 84 }),
    { d: 60, v: ["w_8789", { rate: 1.3 }] }, { d: 60, v: ["w_8800", { startFrom: 75 }] }, { d: 60, v: ["w_8790", { startFrom: 150, rate: 0.6 }] }, { d: 60, v: ["w_8790", {}] },
    M(90, "w_8811", null, "We keep needing", "more stars.", { startFrom: 60 }, { size: 96 }),
  ]),
  WmHowFar: mk("wm5", [
    M(75, "w_8788", null, "How far can", "a dog bowl travel?", {}, { size: 96 }),
    M(75, "w_8790", "Start", "Barcelona.", undefined, { startFrom: 150, rate: 0.5 }, { top: 1350 }),
    M(90, "w_8800", "Finish", "São Paulo.", "8,800 km.", { startFrom: 60 }),
    M(75, "w_8802", "Even further", "Australia.", "15,000+ km.", { startFrom: 285 }),
    M(75, "w_8797", null, "Where should the", "next one land?", { startFrom: 170 }),
  ]),
  WmBeFirst: mk("wm12", [
    M(60, "w_8788", null, "Our map", "has a problem.", {}, { size: 104 }),
    M(75, "w_8801", "Africa", "Zero stars.", undefined, { startFrom: 135, rate: 0.4 }),
    M(75, "w_8789", "Asia", "One. In Turkey.", undefined, { startFrom: 215, rate: 0.5 }),
    M(90, "w_8801", null, "Japan? India?", "Kenya? South Africa?", { startFrom: 150 }),
    M(75, "w_8810", null, "Be our", "first star there.", { startFrom: 60 }, { size: 100 }),
  ]),
  WmTwoStars: mk("wm13", [
    M(75, "w_8798", null, "Two kinds of stars", "on our wall.", {}),
    M(90, "w_8790", "Yellow", "A parcel", "flew there.", { startFrom: 150, rate: 0.45 }, { top: 1320 }),
    M(90, "w_8800", "Pink", "A file did.", "Printed right there.", { startFrom: 75 }),
    M(75, "w_8789", null, "Same bowl.", "Two ways to travel.", { startFrom: 10 }),
    M(60, "w_8802", null, "Which star", "would you be?"),
  ]),
  WmPrintedFarAway: mk("wm14", [
    M(90, "w_8800", null, "This bowl was printed in a city", "we've never been to.", { startFrom: 60 }, { size: 60 }),
    S(75, "p_cad_green", null, "We sent", "a file.", { rate: 1.5 }, { size: 100 }),
    S(75, "print_green", null, "Someone pressed print", "8,000 km away.", { rate: 2 }, { size: 84 }),
    M(75, "w_8789", null, "No parcel.", "No waiting.", { startFrom: 100 }, { size: 100 }),
    M(75, "w_8811", null, "It still gets", "a star.", { startFrom: 60 }, { size: 100 }),
  ]),
  WmAmyReviews: mk("wm16", [
    { d: 60, v: ["w_8669", { zoom: [1, 1.04] }], c: L("x", null, "The Head of QC reviews", "our expansion", { top: 240, size: 76 }) },
    { d: 105, v: ["w_8789", mapWin()], c: rv("North America", 5, "Many stars. Many dogs, I assume.") },
    { d: 105, v: ["w_8790", mapWin({ startFrom: 150, rate: 0.4 })], c: rv("Europe", 4, "Walking distance. Sort of.") },
    { d: 105, v: ["w_8802", mapWin({ startFrom: 285 })], c: rv("Australia", 2, "Too far to sniff.") },
    { d: 105, v: ["w_8801", mapWin({ startFrom: 135, rate: 0.3 })], c: rv("Africa", 1, "No stars. Unacceptable.") },
    { d: 60, v: ["w_8669", { startFrom: 70, zoom: [1, 1.04] }], c: L("x", null, "She expects", "improvement.", { top: 240, size: 92 }) },
  ]),
  WmAmysDream: mk("wm18", [
    S(75, "d_studio", null, "My dog's", "business plan:", { startFrom: 10, origin: "50% 0%" }, { size: 80 }),
    M(75, "w_8810", null, "", "A star in every city", { startFrom: 60 }, { bAt: 3, size: 84 }),
    { d: 75, v: ["w_8669", { zoom: [1, 1.04] }], c: L("x", null, "", "…that has a dog.", { top: 240, size: 96, bAt: 3 }) },
    M(75, "w_8788", null, "So.", "Every city.", {}, { size: 110 }),
    M(75, "w_8798", null, "Progress:", "42 cities."),
    S(60, "d_tongue", null, "She's not", "worried.", {}, { size: 96 }),
  ]),
  WmStudioTour: mk("wm19", [
    M(45, "w_8803", null, "", "Studio tour.", { rate: 2 }, { bAt: 2, size: 110 }),
    M(30, "w_8803", null, "", "The printer.", { startFrom: 60 }, { bAt: 0 }),
    M(30, "w_8803", null, "", "The tools.", { startFrom: 210 }, { bAt: 0 }),
    M(30, "w_8794", null, "", "The workbench.", { startFrom: 30 }, { bAt: 0 }),
    M(30, "p_lineup", null, "", "Fresh bowls.", { startFrom: 30 }, { bAt: 0 }),
    M(30, "b_spools", null, "", "The colours.", {}, { bAt: 0 }),
    { d: 30, v: ["qc_new", { startFrom: 125, rate: 0.55 }], c: L("qc_new", null, "", "The boss.", { bAt: 0 }) },
    M(60, "w_8794", null, "", "And the map.", { startFrom: 215 }, { bAt: 2, size: 104 }),
    M(75, "w_8798", null, "42 cities", "in 4 months."),
  ]),
  WmOneMoreStar: mk("wm20", [
    M(105, "w_8810", null, "", "One more star.", { rate: 1.9 }, { bAt: 60, size: 104 }),
    M(105, "w_8811", null, "", "And one more.", { rate: 1.9 }, { bAt: 60, size: 104 }),
    M(60, "w_8788", null, "", "Where's yours?", {}, { bAt: 3, size: 104 }),
  ]),

  // every city on the wall, one name per beat-third
  WmRollCall: (() => {
    const names = (list: string[], from: number, each: number, top: number) =>
      list.map((t, i) => ({ kind: "words", from: from + i * each, dur: each, top, size: 100, words: [{ t, at: 0, pink: true }] }));
    const na = ["Bronx", "Brooklyn", "Camp Hill", "Evans", "Fulshear", "Kirkland", "Pearl River", "San Diego", "Torrance", "Wilmington", "Woodland", "Toronto", "Angus", "Gurabo"];
    const la = ["São Paulo", "Alegre", "Bebedouro", "Casa", "Francisco Beltrão", "Varginha", "Buenos Aires", "Huechuraba", "Bogotá", "Belén", "Guayaquil", "Chaclacayo"];
    const eu = ["Barcelona", "Mutxamel", "Sant Antoni", "Aurich", "Düsseldorf", "Elsenfeld", "Köln", "Remagen", "Amersfoort", "Houten", "Ljubljana", "Rohrbach", "Sirnach", "Bozdoğan"];
    const au = ["Mossman", "Palm Beach"];
    return mk("wm21", [
      M(60, "w_8788", null, "42 cities.", "Is yours here?", {}, { size: 104 }),
      { d: 140, v: ["w_8789", { rate: 0.6, zoom: [1, 1.05] }] },
      { d: 120, v: ["w_8800", { startFrom: 75, rate: 0.6, zoom: [1, 1.05] }] },
      { d: 140, v: ["w_8790", { startFrom: 150, rate: 0.3, zoom: [1, 1.05] }] },
      { d: 40, v: ["w_8802", { startFrom: 285, zoom: [1, 1.05] }] },
      M(75, "w_8798", null, "18 countries.", "Add your city.", {}, { size: 100 }),
    ], [...names(na, 60, 10, 280), ...names(la, 200, 10, 280), ...names(eu, 320, 10, 1350), ...names(au, 460, 20, 280)]);
  })(),
};

// ---- Batch 10: "new day, new star" (map, hand placing a star with tweezers) and the new three-colour model as an STL drop ----
const STL_END = (clip: string, v: any = {}) => ({ d: 90, v: [clip, { zoom: [1, 1.06], ...v }] as V,
  c: { kind: "words", top: 280, size: 96, words: [{ t: "STL file", at: 3, box: true }, { t: "now on", at: 12, br: true, box: true }, { t: "Etsy & Patreon", at: 22, pink: true, br: true }] } });

export const batch10: Record<string, ReelConfig> = {
  // 1 — straight: new day, new star
  StarDay1: mk("sd1", [
    M(75, "w_8840", null, "New day.", "New star.", { rate: 0.9 }, { size: 110 }),
    M(105, "w_8840", null, "", "Another order landed.", { startFrom: 70, rate: 1.4 }, { bAt: 30, size: 88, top: 1350 }),
    M(90, "w_8841", null, "Our orders map", "keeps growing.", { rate: 1.6 }),
    M(60, "w_8841", null, "Where's", "the next one?", { startFrom: 180, rate: 1.2 }, { size: 100 }),
  ]),
  // 2 — the other side of the world
  StarDay2: mk("sd2", [
    M(75, "w_8839", null, "Today's star:", "the other side of the world.", { rate: 0.9 }, { size: 80 }),
    M(105, "w_8839", null, "", "Tweezers out.", { startFrom: 80, rate: 1.3 }, { bAt: 20, size: 96, top: 1400 }),
    M(90, "w_8841", null, "One star", "for every order.", { rate: 1.6 }),
    M(60, "w_8841", null, "Will yours", "be next?", { startFrom: 200, rate: 1.2 }, { size: 100 }),
  ]),
  // 3 — morning routine
  StarDay3: mk("sd3", [
    M(60, "w_8841", null, "Our morning", "routine", { startFrom: 60, rate: 1.4 }, { size: 104 }),
    S(60, "b_coffee", "1", "Coffee.", undefined, { rate: 0.6 }, { size: 100 }),
    S(60, "d_laptop", "2", "Check the orders.", undefined, { startFrom: 20 }, { size: 84 }),
    M(105, "w_8840", "3", "A new star", "on the map.", { startFrom: 40, rate: 1.4 }, { top: 1350 }),
    M(75, "w_8841", null, "Best part", "of the day.", { startFrom: 120, rate: 1.4 }, { size: 100 }),
  ]),
  // 4 — slow and quiet
  StarDay4: mk("sd4", [
    M(150, "w_8840", null, "", "One more star.", { startFrom: 40, rate: 0.75 }, { bAt: 90, size: 100 }),
    M(120, "w_8839", null, "", "And another.", { startFrom: 60, rate: 0.75 }, { bAt: 60, size: 100, top: 1400 }),
    M(75, "w_8841", null, "Our orders map,", "one star at a time.", { rate: 1.3 }, { size: 84 }),
  ]),
  // 5 — POV: you just ordered
  StarDay5: mk("sd5", [
    M(75, "w_8841", null, "POV: you just ordered", "from Lindom.home", { startFrom: 30, rate: 1.2 }, { size: 80 }),
    M(105, "w_8840", null, "This happens", "the next morning.", { startFrom: 40, rate: 1.4 }, { top: 1300 }),
    M(90, "w_8839", null, "We shipped it?", "Yellow star.", { startFrom: 90, rate: 1.4 }),
    M(90, "w_8841", null, "You printed our file?", "Pink star.", { startFrom: 0, rate: 1 }),
    M(60, "w_8841", null, "Either way,", "you're on the wall.", { startFrom: 210, rate: 1.2 }, { size: 88 }),
  ]),

  // the new three-colour model (TEO lettering in shot) as an STL drop — five takes
  Stl3Drop: mk("tc1", [
    S(60, "b_yp", null, "New model.", "Just dropped.", { startFrom: 20 }, { size: 104 }),
    { d: 60, v: ["p_yellow0", { rate: 1.6 }] },
    { d: 60, v: ["p_yellow", { startFrom: 150, rate: 2.5 }] },
    { d: 60, v: ["p_yellow_remove", { startFrom: 120, rate: 1.6 }] },
    { d: 75, v: ["b_yp2", { startFrom: 20 }], c: L("x", null, "Three colours.", "One bowl.", { size: 100 }) },
    STL_END("b_yp", { startFrom: 60 }),
  ]),
  Stl3Colours: mk("tc2", [
    S(60, "b_yp2", null, "Three colours.", "One bowl.", { startFrom: 20 }, { size: 104 }),
    S(45, "b_yp", "Purple.", "", undefined, { startFrom: 0, zoom: [1.2, 1.3] }, { size: 110 }),
    S(45, "p_yellow", "Yellow.", "", undefined, { startFrom: 200, zoom: [1.1, 1.2] }, { size: 110 }),
    S(45, "p_yellow0", "Grey.", "", undefined, { startFrom: 60, zoom: [1.1, 1.2] }, { size: 110 }),
    S(75, "b_yp2", null, "Our newest", "model.", { startFrom: 120 }, { size: 104 }),
    STL_END("b_yp", { startFrom: 90 }),
  ]),
  Stl3PrintIt: mk("tc3", [
    S(60, "p_yellow0", null, "Got a", "3D printer?", { rate: 1.6 }, { size: 104 }),
    S(75, "p_yellow", null, "Our newest bowl", "is now an STL.", { startFrom: 150, rate: 2 }, { size: 88 }),
    S(60, "p_yellow_remove", null, "", "Print it.", { startFrom: 120, rate: 1.6 }, { bAt: 3, size: 110 }),
    S(60, "b_yp", null, "", "Pick your colours.", { startFrom: 20 }, { bAt: 3, size: 96 }),
    STL_END("b_yp2", { startFrom: 20 }),
  ]),
  Stl3Satisfying: mk("tc4", [
    S(60, "p_yellow0", null, "", "Watch it grow.", { rate: 1.5 }, { bAt: 3, size: 104 }),
    { d: 75, v: ["p_yellow", { startFrom: 60, rate: 3 }] },
    { d: 75, v: ["p_yellow", { startFrom: 300, rate: 3 }] },
    { d: 60, v: ["p_yellow_remove", { startFrom: 150, rate: 1.6 }] },
    { d: 60, v: ["b_yp", { startFrom: 20 }], c: L("x", null, "", "Done.", { bAt: 3, size: 120 }) },
    STL_END("b_yp2", { startFrom: 60 }),
  ], [{ kind: "progress", from: 60, dur: 210 }]),
  Stl3Approved: mk("tc5", [
    S(60, "d_studio", null, "New model.", "Sent for inspection.", { startFrom: 10, origin: "50% 0%" }, { size: 72 }),
    { d: 75, v: ["b_yp", { startFrom: 20 }], c: { kind: "stamp", lines: ["QUALITY CHECK", "Approved"], at: 14, y: 560, scale: 0.7 } },
    S(60, "p_yellow", null, "Three colours.", "One bowl.", { startFrom: 180, rate: 2 }, { size: 96 }),
    S(60, "dog", null, "", "Amy's verdict: yes.", { startFrom: 30 }, { bAt: 3, size: 70 }),
    STL_END("b_yp2", { startFrom: 30 }),
  ]),
};

// ---- Batch 11: THEO (blue + purple double bowl) process, joins, and pulls off the printer. Bowls only — no map footage mixed in. ----
const CARD = (d: number, photo: string, label: string | null, a: string, b?: string, o: any = {}) =>
  ({ d, v: [photo, { photo: "card", zoom: [1, 1.04] }] as V, c: L("x", label, a, b, { top: 170, size: 84, ...o }) });
const FULL = (d: number, photo: string, label: string | null, a: string, b?: string, o: any = {}) =>
  ({ d, v: [photo, { photo: "full", zoom: [1, 1.08] }] as V, c: L("x", label, a, b, { size: 96, ...o }) });
const letters = (word: string, from: number, each: number) =>
  word.split("").map((ch, i) => ({ kind: "words", from: from + i * each, dur: word.length * each - i * each + 30, top: 260, size: 150, words: [{ t: word.slice(0, i + 1), at: 0, pink: true }] }));

export const batch11: Record<string, ReelConfig> = {
  // THEO reels: full process on video — blue half printing (t_blue*), off the bed (t_bluepull), cleanup (t_sup*),
  // purple half (th_p*, t_purplepull), inner parts (t_arch*, t_fit), the snap (th_join, t_join*), steel bowls (t_steel*), close-up (t_close).
  Theo01Story: mk("th1", [
    S(60, "t_blue1", null, "This is how", "Theo's bowl was made.", { rate: 1.6 }, { size: 84 }),
    S(45, "t_bluepull", null, "", "Blue half: done.", { startFrom: 60, rate: 1.5 }, { bAt: 3, size: 96 }),
    S(45, "t_sup3", null, "", "Clean it up.", { startFrom: 30, rate: 1.8 }, { bAt: 3, size: 100 }),
    S(45, "th_p2", null, "", "Purple half.", { startFrom: 120, rate: 2 }, { bAt: 3, size: 104 }),
    S(45, "t_purplepull", null, "", "Off the bed.", { startFrom: 120, rate: 1.6 }, { bAt: 3, size: 104 }),
    S(60, "t_fit", null, "", "The inside parts.", { startFrom: 150, rate: 1.6 }, { bAt: 3, size: 96 }),
    S(60, "th_join", null, "", "Snap.", { startFrom: 150, rate: 1.2 }, { bAt: 26, size: 120 }),
    S(45, "t_steel1", null, "", "Steel bowls in.", { startFrom: 30, rate: 1.4 }, { bAt: 3, size: 96 }),
    S(60, "t_close", null, "Theo's", "bowl.", { rate: 0.9 }, { size: 110 }),
  ]),
  Theo02BlueOrPurple: mk("th2", [
    S(60, "t_blue2", null, "Blue?", undefined, { rate: 1.4 }, { size: 120 }),
    S(60, "th_p4", null, "Or purple?", undefined, { rate: 1.6 }, { size: 120 }),
    S(75, "th_join", null, "Theo said:", "both.", { startFrom: 140, rate: 1.1 }, { size: 110 }),
    S(60, "t_close", null, "Which half", "would you pick?", { rate: 0.9 }, { size: 92 }),
  ]),
  Theo03Spell: mk("th3", [
    { d: 150, v: ["t_close", { rate: 0.7, zoom: [1.02, 1.12] }] },
    S(75, "t_steel3", null, "", "Spelled with love.", { startFrom: 60 }, { bAt: 3, size: 100 }),
  ], [...letters("THEO", 10, 25), { kind: "words", from: 120, dur: 30, top: 470, size: 70, words: [{ t: "(and two colours)", at: 0, box: true }] }]),
  Theo04Timelapse: mk("th4", [
    S(45, "t_blue3", null, "6-7 hours", "per half.", { rate: 2.5 }, { size: 104 }),
    { d: 45, v: ["t_blue1", { startFrom: 90, rate: 3 }] },
    { d: 45, v: ["t_blue2", { rate: 3 }] },
    { d: 45, v: ["th_p3", { startFrom: 90, rate: 3 }] },
    { d: 45, v: ["th_p1", { startFrom: 120, rate: 3 }] },
    { d: 45, v: ["th_p4", { rate: 3 }] },
    S(75, "th_join", null, "", "Worth every layer.", { startFrom: 150, rate: 1.2 }, { bAt: 30, size: 96 }),
  ], [{ kind: "progress", from: 0, dur: 270 }]),
  Theo05Guess: mk("th5", [
    S(75, "t_arch1", null, "Guess what", "these become.", { rate: 0.9 }, { size: 100 }),
    S(75, "t_sup1", "Hint", "A dog eats", "from it.", { rate: 1.6 }),
    S(75, "t_fit", null, "", "Getting closer…", { startFrom: 150, rate: 1.4 }, { bAt: 3, size: 100 }),
    S(75, "th_join", null, "", "This.", { startFrom: 150, rate: 1.1 }, { bAt: 26, size: 130 }),
    S(45, "t_close", null, "Did you", "get it?", { rate: 1 }, { size: 104 }),
  ]),
  Theo06Steps: mk("th6", [
    S(45, "t_blue1", "1", "Print the blue half.", undefined, { startFrom: 60, rate: 2 }, { size: 88 }),
    S(45, "t_bluepull", "2", "Take it off.", undefined, { startFrom: 60, rate: 1.5 }, { size: 96 }),
    S(45, "t_sup3", "3", "Clean it up.", undefined, { startFrom: 60, rate: 2 }, { size: 96 }),
    S(45, "t_purplepull", "4", "Purple half: same.", undefined, { startFrom: 120, rate: 1.8 }, { size: 88 }),
    S(45, "t_fit", "5", "Fit the inside.", undefined, { startFrom: 180, rate: 1.6 }, { size: 96 }),
    S(45, "th_join", "6", "Snap.", undefined, { startFrom: 165, rate: 1.2 }, { size: 110 }),
    S(45, "t_steel2", "7", "Steel bowls.", undefined, { startFrom: 90, rate: 1.4 }, { size: 96 }),
    S(60, "t_close", null, "Theo's bowl,", "step by step.", { rate: 0.9 }, { size: 96 }),
  ]),
  Theo07Satisfying: mk("th7", [
    S(105, "t_blue2", null, "", "Blue.", { rate: 0.7, zoom: [1.1, 1.22] }, { bAt: 20, size: 110 }),
    S(105, "th_p2", null, "", "Purple.", { startFrom: 150, rate: 0.6, zoom: [1.1, 1.25] }, { bAt: 20, size: 110 }),
    S(90, "t_sup3", null, "", "Clean.", { startFrom: 60, rate: 0.8 }, { bAt: 20, size: 110 }),
    S(90, "th_join", null, "", "Click.", { startFrom: 150, rate: 0.7 }, { bAt: 40, size: 110 }),
  ]),
  Theo08Pov: mk("th8", [
    S(60, "t_blue3", null, "POV: you ordered", "a bowl for Theo", { rate: 2 }, { size: 88 }),
    S(45, "t_blue1", null, "", "We print it.", { startFrom: 90, rate: 2 }, { bAt: 3, size: 104 }),
    S(45, "t_sup1", null, "", "We clean it.", { startFrom: 60, rate: 1.6 }, { bAt: 3, size: 104 }),
    S(45, "th_p4", null, "", "Twice.", { startFrom: 60, rate: 2 }, { bAt: 3, size: 110 }),
    S(60, "t_fit", null, "", "We build it.", { startFrom: 180, rate: 1.5 }, { bAt: 3, size: 104 }),
    S(60, "t_join4", null, "", "We snap it.", { startFrom: 60, rate: 1.2 }, { bAt: 3, size: 104 }),
    S(60, "t_steel3", null, "And it's on its way", "to Theo.", { startFrom: 60 }, { size: 88 }),
  ]),
  Theo09Day: mk("th9", [
    S(75, "t_blue1", "Morning", "The blue half", "starts printing.", { rate: 1.6 }),
    S(75, "th_p2", "Afternoon", "Now the purple.", undefined, { startFrom: 90, rate: 2 }),
    S(75, "t_sup3", "Evening", "Cleaning up", "every edge.", { startFrom: 30, rate: 1.5 }),
    S(75, "th_join", "Night", "Snap.", "Theo's bowl.", { startFrom: 150, rate: 1.2 }),
    S(60, "t_close", null, "One bowl.", "One long day.", { rate: 0.9 }, { size: 104 }),
  ]),
  Theo10Ready: mk("th10", [
    S(75, "t_purplepull", null, "Dear Theo,", "your bowl is almost ready.", { startFrom: 90, rate: 1.4 }, { size: 84 }),
    S(75, "t_fit", null, "Putting it", "together…", { startFrom: 150, rate: 1.5 }),
    S(75, "t_steel1", null, "Steel bowls in.", undefined, { startFrom: 20, rate: 1 }, { size: 100 }),
    S(75, "t_close", null, "See you", "at dinner.", { rate: 0.8 }, { size: 104 }),
  ]),

  // joins
  Join01Rate: mk("jn1", [
    S(60, "z_orange", "1", "Rate the click.", undefined, { snapAt: 30, zoom: [1.02, 1.05] }, { size: 96 }),
    S(60, "z_blue", "2", "", undefined, { snapAt: 30, zoom: [1.02, 1.05] }, { size: 96 }),
    S(60, "z_green", "3", "", undefined, { snapAt: 30, zoom: [1.02, 1.05] }, { size: 96 }),
    S(60, "z_pink", "4", "", undefined, { snapAt: 30, zoom: [1.02, 1.05] }, { size: 96 }),
    S(75, "t_join3", "5", "", undefined, { startFrom: 60 }, { size: 96 }),
    S(60, "j_amy_lilac", null, "Best one?", "1 to 5.", { startFrom: 60 }, { size: 104 }),
  ]),
  Join02Couples: mk("jn2", [
    S(75, "t_join2", null, "He was blue.", "She was purple.", { rate: 1.1 }, { size: 96 }),
    S(60, "th_join", null, "", "They clicked.", { startFrom: 150, rate: 1.2 }, { bAt: 3, size: 110 }),
    S(60, "z_pink", null, "Cream and pink:", "a classic.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(60, "z_orange", null, "Opposites", "attract.", { snapAt: 30, zoom: [1.02, 1.05] }),
    S(75, "j_olive", null, "Some just fit", "at an angle.", { startFrom: 20 }),
    S(60, "j_amy_lilac", null, "Tag your", "other half.", { startFrom: 90 }, { size: 104 }),
  ]),
  Join03SlowMo: mk("jn3", [
    S(105, "th_join", null, "", "Wait for the click.", { startFrom: 165, rate: 0.45, zoom: [1.05, 1.15] }, { bAt: 10, size: 96 }),
    S(90, "z_blue", null, "", "Again.", { rate: 0.5, snapAt: 60, zoom: [1.04, 1.16] }, { bAt: 10, size: 110 }),
    S(90, "z_green", null, "", "Slower.", { rate: 0.4, snapAt: 75, zoom: [1.04, 1.16] }, { bAt: 10, size: 110 }),
  ]),
  Join04WhichHalf: mk("jn4", [
    S(90, "t_join4", null, "Blue half", "or purple half?", { rate: 1 }, { size: 100 }),
    S(75, "z_pink", null, "Cream", "or pink?", { snapAt: 50, rate: 0.75 }, { size: 110 }),
    S(75, "z_orange", null, "White", "or orange?", { snapAt: 50, rate: 0.75 }, { size: 110 }),
    S(60, "j_green", null, "Comment", "your half.", { startFrom: 60 }, { size: 104 }),
  ]),
  Join05EveryColour: mk("jn5", [
    S(45, "b_terra_asm", "Terracotta", "", undefined, { startFrom: 60, rate: 1.6 }, { size: 100 }),
    S(45, "j_green", "Olive + pink", "", undefined, { startFrom: 30, rate: 1.2 }, { size: 100 }),
    S(45, "j_olive", "Olive + stone", "", undefined, { startFrom: 60, rate: 1.4 }, { size: 96 }),
    S(45, "z_orange", "Orange", "", undefined, { startFrom: 10, snapAt: 20, zoom: [1.02, 1.05] }, { size: 100 }),
    S(45, "z_blue", "Blue + stone", "", undefined, { startFrom: 10, snapAt: 20, zoom: [1.02, 1.05] }, { size: 96 }),
    S(45, "z_pink", "Cream + pink", "", undefined, { startFrom: 10, snapAt: 20, zoom: [1.02, 1.05] }, { size: 96 }),
    S(60, "th_join", "Blue + purple", "", undefined, { startFrom: 160, rate: 1.2 }, { size: 96 }),
    S(60, "j_amy_lilac", null, "Every colour", "clicks.", { startFrom: 90 }, { size: 104 }),
  ]),

  // pulls off the printer
  Pull01Fresh: mk("pl1", [
    S(45, "r_dark", null, "Fresh off", "the printer.", { startFrom: 90, rate: 2 }, { size: 104 }),
    { d: 45, v: ["r_grey", { startFrom: 50, rate: 1.5 }] },
    { d: 45, v: ["r_olive", { startFrom: 60, rate: 2 }] },
    { d: 45, v: ["r_greydiag", { startFrom: 90, rate: 2 }] },
    { d: 45, v: ["p_green_peel", { startFrom: 80, rate: 2 }] },
    { d: 45, v: ["p_terra_peel", { startFrom: 30, rate: 2.5 }] },
    { d: 45, v: ["p_yellow_remove", { startFrom: 120, rate: 1.6 }] },
    S(60, "r_nellie", null, "Still", "warm.", { startFrom: 90, rate: 1.5 }, { size: 110 }),
  ]),
  Pull02Rate: mk("pl2", [
    S(75, "r_grey", "1", "Rate the pull.", undefined, { startFrom: 40, rate: 1.4 }),
    S(75, "r_olive", "2", "", undefined, { startFrom: 60, rate: 1.8 }),
    S(75, "r_greydiag", "3", "", undefined, { startFrom: 90, rate: 1.8 }),
    S(75, "p_mint_remove", "4", "", undefined, { startFrom: 30, rate: 1.6 }),
    S(75, "r_nellie", "5", "", undefined, { startFrom: 60, rate: 1.6 }),
    S(60, "r_teo", null, "Best one?", "1 to 5.", {}, { size: 104 }),
  ]),
  Pull03PrinterPov: mk("pl3", [
    S(75, "r_dark", null, "6 hours of printing…", undefined, { startFrom: 30, rate: 1.5 }, { size: 88 }),
    S(75, "r_dark", null, "", "…and they just take it.", { startFrom: 120, rate: 2 }, { bAt: 3, size: 84 }),
    S(60, "r_olive", null, "", "Every. Single. Time.", { startFrom: 60, rate: 2 }, { bAt: 3, size: 96 }),
    S(60, "p_terra_peel", null, "No thank you.", "No goodbye.", { startFrom: 30, rate: 2.5 }),
    S(60, "r_grey", null, "Say thanks", "to your printer.", { startFrom: 50, rate: 1.5 }, { size: 96 }),
  ]),
  Pull04StillWarm: mk("pl4", [
    S(120, "r_greydiag", null, "", "Still warm.", { startFrom: 100, rate: 0.6, zoom: [1.05, 1.15] }, { bAt: 30, size: 110 }),
    S(105, "r_grey", null, "", "Slowly.", { startFrom: 60, rate: 0.6, zoom: [1.05, 1.15] }, { bAt: 30, size: 110 }),
    S(105, "r_nellie", null, "", "Gently.", { startFrom: 90, rate: 0.6, zoom: [1.05, 1.15] }, { bAt: 30, size: 110 }),
  ]),
  Pull05OffToBowl: mk("pl5", [
    S(60, "r_olive", null, "Off the printer…", undefined, { startFrom: 60, rate: 2 }, { size: 96 }),
    S(60, "j_olive", null, "", "…into a bowl.", { startFrom: 60 }, { bAt: 3, size: 96 }),
    { d: 45, v: ["p_terra_peel", { startFrom: 30, rate: 2.5 }] },
    { d: 45, v: ["b_terra2", { startFrom: 5 }] },
    { d: 45, v: ["p_yellow_remove", { startFrom: 120, rate: 1.6 }] },
    { d: 45, v: ["b_yp", { startFrom: 20 }] },
    { d: 45, v: ["p_green_peel", { startFrom: 80, rate: 2 }] },
    S(60, "n_nugget_wb", null, "Which one", "is yours?", { startFrom: 30 }, { size: 104 }),
  ]),
};

// Oval double bowls only, one snap per second, each snap on the beat (local frame 15). startFrom = snap time in clip − 0.5 s.
const SNAP1 = (clip: string, startFrom: number, label?: string) =>
  ({ d: 30, v: [clip, { startFrom, snapAt: 15, zoom: [1.03, 1.07] }] as V, c: label ? { kind: "words", top: 280, size: 100, words: [{ t: label, at: 0, pink: true }] } : undefined });
export const batch12: Record<string, ReelConfig> = {
  OvalSnaps: mk("ov1", [
    SNAP1("z_pink", 15, "Cream + pink"),
    SNAP1("z_orange", 15, "White + orange"),
    SNAP1("z_blue", 15, "Blue + stone"),
    SNAP1("z_green", 15, "Olive + pink"),
    SNAP1("th_join", 141, "Blue + purple"),
    SNAP1("j_amy_lilac", 69),
    SNAP1("t_join2", 133),
    SNAP1("j_green", 31),
    SNAP1("t_join4", 117),
    SNAP1("z_pink", 15),
    SNAP1("z_orange", 15),
    SNAP1("z_blue", 15),
    SNAP1("z_green", 15),
    { d: 60, v: ["th_join", { startFrom: 141, rate: 0.5, snapAt: 30, zoom: [1.04, 1.12] }], c: L("x", null, "", "Favourite?", { bAt: 30, size: 110 }) },
  ]),
};

// ---- Batch 13: oval double bowl joins held against the black wall (snap times found frame by frame), and process reels with repostable lines ----
const KS: Record<string, number> = { k_blue: 3.17, k_orange: 1.57, k_orange2: 1.69, k_green: 1.43, k_green2: 1.72, k_pink: 2.55, k_bp2: 1.38 };
// one join scene: `d` frames long, snap lands on local frame `at`, footage plays at `rate`
const KJ = (clip: string, d: number, at: number, rate = 1, zoom: [number, number] = [1.04, 1.1], c?: any) =>
  ({ d, v: [clip, { startFrom: Math.max(0, Math.round(KS[clip] * 30 - at * rate)), rate, snapAt: at, zoom }] as V, c });
const tag = (t: string) => ({ kind: "words", top: 280, size: 96, words: [{ t, at: 0, pink: true }] });
const FIVE = ["k_blue", "k_orange", "k_green", "k_pink", "k_bp2"];
const FIVE_ALT = ["k_blue", "k_orange2", "k_green2", "k_pink", "k_bp2"];
const NAMES: Record<string, string> = { k_blue: "Blue", k_orange: "Orange", k_orange2: "Orange", k_green: "Green", k_green2: "Green", k_pink: "Cream + pink", k_bp2: "Blue + purple" };

// a process montage under one quote that builds line by line
const Q = (music: string, cuts: [string, any][], lines: string[], each = 45, end?: string) => {
  const scenes: Sc[] = cuts.map(([clip, o]) => ({ d: each, v: [clip, { zoom: [1.02, 1.08], ...o }] as V }));
  const dur = scenes.reduce((a, s) => a + s.d, 0);
  const words = lines.map((t, i) => ({ t, at: 6 + i * 34, br: i > 0, box: !t.startsWith("*"), pink: t.startsWith("*") }));
  for (const w of words) w.t = w.t.replace(/^\*/, "");
  const extra: any[] = [{ kind: "words", from: 0, dur: end ? dur - 75 : dur, top: 250, size: 74, words }];
  if (end) extra.push({ kind: "words", from: dur - 75, dur: 75, top: 250, size: 84, words: [{ t: end, at: 3, pink: true }] });
  return mk(music, scenes, extra);
};

export const batch13: Record<string, ReelConfig> = {
  // joins — one model, five colours, black wall, held in hands
  BlackJoins1Beat: mk("bj1", [...FIVE.map((c) => KJ(c, 30, 15, 1, [1.04, 1.08], tag(NAMES[c]))), ...FIVE_ALT.map((c) => KJ(c, 30, 15)), ...FIVE.map((c) => KJ(c, 15, 8))]),
  BlackJoinsSlowMo: mk("bj2", FIVE.map((c, i) => KJ(c, 75, 45, 0.4, [1.06, 1.18], i === 0 ? tag("Wait for the click.") : undefined))),
  BlackJoinsClickClick: mk("bj3", [...FIVE.map((c) => KJ(c, 45, 25, 1, [1.06, 1.12])), ...FIVE_ALT.map((c) => KJ(c, 45, 25, 0.8, [1.1, 1.16]))]),
  BlackJoinsBuild: mk("bj4", [
    KJ("k_blue", 60, 30), KJ("k_orange", 60, 30), KJ("k_green", 30, 15), KJ("k_pink", 30, 15), KJ("k_bp2", 30, 15),
    KJ("k_orange2", 15, 8), KJ("k_green2", 15, 8), KJ("k_blue", 15, 8), KJ("k_pink", 15, 8), KJ("k_bp2", 15, 8), KJ("k_orange", 15, 8),
    KJ("k_bp2", 90, 45, 0.4, [1.06, 1.2], L("x", null, "", "Favourite?", { bAt: 50, size: 110 })),
  ]),

  // process + lines people want to repost
  QuoteJobs: Q("q1", [["t_blue1", { rate: 2 }], ["t_bluepull", { startFrom: 60, rate: 1.5 }], ["t_sup3", { startFrom: 30, rate: 2 }], ["th_p2", { startFrom: 120, rate: 2 }], ["t_fit", { startFrom: 150, rate: 1.6 }], ["n_pack", { startFrom: 120, rate: 2.5 }], ["t_steel1", { startFrom: 20 }]],
    ["Small business owner:", "designer.", "printer.", "packer.", "customer service.", "*and the dog's assistant."], 48, "Tag a small business owner."),
  QuoteLayers: Q("q2", [["print_green", { rate: 2 }], ["p_mint_long", { startFrom: 200, rate: 3 }], ["th_p4", { rate: 2 }], ["p_yellow", { startFrom: 150, rate: 2.5 }], ["t_blue2", { rate: 2 }], ["t_close", { rate: 0.9 }]],
    ["Nobody sees", "the 700 layers.", "*They see the bowl."], 50),
  QuotePrintedYet: Q("q3", [["p_yellow0", { rate: 1.6 }], ["p_yellow", { startFrom: 100, rate: 2 }], ["p_mint_long", { startFrom: 300, rate: 2 }], ["th_p3", { startFrom: 90, rate: 2 }], ["p_mint_remove", { rate: 1.6 }]],
    ["Running a small business:", "10% creating.", "*90% “is it printed yet?”"], 50, "Send this to someone who gets it."),
  QuoteWarehouse: Q("q4", [["w_8803", { rate: 1.5 }], ["t_sup1", { startFrom: 60, rate: 1.6 }], ["r_olive", { startFrom: 60, rate: 1.8 }], ["n_pack", { startFrom: 200, rate: 2.5 }], ["box", { rate: 0.6 }], ["qc_new", { startFrom: 125, rate: 0.55 }]],
    ["Every order is someone", "choosing a tiny studio", "over a giant warehouse.", "*We don't forget that."], 50),
  QuoteSlow: Q("q5", [["th_p2", { startFrom: 150, rate: 0.7 }], ["t_blue1", { startFrom: 60, rate: 0.8 }], ["t_sup3", { startFrom: 60, rate: 0.9 }], ["p_sup_cream", { startFrom: 20 }], ["t_steel3", { startFrom: 40 }]],
    ["Slow is not a bug.", "*Slow is the product."], 60),
  QuoteJustABowl: Q("q6", [["t_blue3", { rate: 2 }], ["th_p1", { startFrom: 90, rate: 2.5 }], ["t_sup3", { startFrom: 30, rate: 2 }], ["t_fit", { startFrom: 180, rate: 1.5 }], ["th_join", { startFrom: 141, rate: 1.1 }], ["dog", { startFrom: 30 }]],
    ["Behind every “just a bowl”:", "12 hours.", "2 colours.", "*1 very picky dog."], 48),
  QuoteEveryOrder: Q("q7", [["w_8840", { startFrom: 40, rate: 1.4 }], ["t_purplepull", { startFrom: 120, rate: 1.6 }], ["n_pack", { startFrom: 330, rate: 2 }], ["w_8839", { startFrom: 80, rate: 1.3 }], ["w_8841", { rate: 1.5 }]],
    ["Nobody tells you that", "running a small business means", "celebrating every single order.", "*Every. Single. One."], 55),
  QuoteFirstLayer: Q("q8", [["m_cyan_print", { rate: 1 }], ["p_yellow0", { startFrom: 60, rate: 1.4 }], ["print_close", { rate: 1.2 }], ["t_blue1", { rate: 1.5 }], ["th_p4", { rate: 1.4 }]],
    ["Your first layer", "doesn't have to be perfect.", "*It just has to stick."], 55, "Save this for a bad day."),
};

// ---- Batch 14: detailed THEO process, five takes. Footage map (seconds): t_long 3–12 unbag purple filament, 64–92 load the spool;
// t_load 0–16 clean the bed; t_unpack 0–5 unwrap steel bowls, 6–10 drop one into the blue half. ----
const TP = (d: number, clip: string, startSec: number, rate: number, label?: string | null, a?: string, b?: string, o: any = {}) =>
  ({ d, v: [clip, { startFrom: Math.round(startSec * 30), rate, zoom: [1.02, 1.08] }] as V, c: a !== undefined || label ? L("x", label ?? null, a ?? "", b, { size: 92, ...o }) : undefined });

export const batch14: Record<string, ReelConfig> = {
  // 1 — chaptered, from spool to bowl
  TheoProcess1: mk("tp1", [
    TP(60, "t_long", 4, 1.5, null, "From a spool", "to Theo's bowl.", { size: 96 }),
    TP(45, "t_long", 9, 1.4, "1", "Unbox the filament."),
    TP(45, "t_long", 70, 2, "2", "Load the spool."),
    TP(45, "t_load", 4, 1.5, "3", "Clean the bed."),
    TP(45, "t_bluewide", 0, 1, "4", "Print the blue half."),
    TP(45, "t_blue2", 2, 2.5, null),
    TP(45, "t_bluepull", 2, 1.5, "5", "Off the printer."),
    TP(45, "t_sup1", 1, 1.8, "6", "Clean every edge."),
    TP(30, "t_sup2", 0, 1, null),
    TP(45, "th_p3", 2, 2.5, "7", "Now the purple."),
    TP(45, "t_purplepull", 4, 1.6, null),
    TP(45, "t_arch2", 4, 1.5, "8", "The inside parts."),
    TP(45, "t_fit", 5, 1.6, null),
    TP(45, "th_join", 4.7, 1.1, "9", "Snap."),
    TP(45, "t_unpack", 1, 1.4, "10", "Steel bowls."),
    TP(45, "t_steel1", 0.6, 1, null),
    TP(60, "t_close", 0, 0.9, null, "Theo's", "bowl.", { size: 110 }),
  ]),
  // 2 — every step, no skipping: fast cuts and a progress bar
  TheoProcess2: mk("tp2", [
    TP(30, "t_long", 6, 2, null, "Every step.", "No skipping.", { size: 100 }),
    TP(20, "t_long", 10, 2), TP(20, "t_long", 75, 2.5), TP(20, "t_long", 86, 2.5), TP(20, "t_load", 3, 2), TP(20, "t_load", 10, 2),
    TP(20, "t_bluewide", 0, 1), TP(20, "t_blue1", 3, 3), TP(20, "t_blue3", 4, 3), TP(20, "t_blue2", 6, 3), TP(20, "t_bluepull", 3, 2),
    TP(20, "t_sup3", 1, 2), TP(20, "t_sup1", 5, 2), TP(20, "t_sup2", 0.5, 1.5), TP(20, "th_p1", 3, 3), TP(20, "th_p2", 5, 3), TP(20, "th_p4", 3, 3),
    TP(20, "t_purplepull", 5, 2), TP(20, "t_arch1", 1, 2), TP(20, "t_arch3", 1, 2), TP(20, "t_fit", 7, 2), TP(20, "t_fit", 10, 2),
    TP(30, "th_join", 4.9, 1), TP(20, "t_unpack", 2, 2), TP(20, "t_unpack", 7, 2), TP(20, "t_steel2", 3, 1.5), TP(20, "t_steel3", 2, 1.5),
    TP(60, "t_close", 0, 0.8, null, "27 steps later:", "Theo's bowl.", { size: 92 }),
  ], [{ kind: "progress", from: 30, dur: 540 }]),
  // 3 — five stages
  TheoProcess3: mk("tp3", [
    TP(45, "t_long", 9, 1.4, "Prep", "Fresh filament.", undefined, { size: 96 }),
    TP(45, "t_long", 80, 2, null, "", "Spool in.", { bAt: 3 }),
    TP(45, "t_load", 6, 1.5, null, "", "Clean bed.", { bAt: 3 }),
    TP(45, "t_blue1", 1, 2, "Print", "Blue half.", undefined, { size: 96 }),
    TP(45, "th_p2", 3, 2.5, null, "", "Purple half.", { bAt: 3 }),
    TP(45, "t_sup3", 0, 1.8, "Clean", "Every edge.", undefined, { size: 96 }),
    TP(45, "t_purplepull", 6, 1.5, null, "", "Off the bed.", { bAt: 3 }),
    TP(45, "t_arch2", 6, 1.6, "Build", "The inside.", undefined, { size: 96 }),
    TP(45, "t_fit", 6, 1.6, null),
    TP(45, "th_join", 4.7, 1.1, null, "", "Click.", { bAt: 14, size: 110 }),
    TP(45, "t_unpack", 6, 1.2, "Done", "Steel bowls in.", undefined, { size: 96 }),
    TP(60, "t_close", 0, 0.9, null, "Made for Theo.", undefined, { size: 100 }),
  ]),
  // 4 — POV: you're the purple filament
  TheoProcess4: mk("tp4", [
    TP(60, "t_long", 7, 1.3, null, "POV: you're", "the purple filament.", { size: 92 }),
    TP(45, "t_long", 12, 1.4, null, "", "Out of the bag.", { bAt: 3 }),
    TP(60, "t_long", 70, 2, null, "", "Into the machine.", { bAt: 3 }),
    TP(60, "th_p1", 2, 2, null, "", "Melted. Layer by layer.", { bAt: 3, size: 84 }),
    TP(45, "th_p4", 1, 2, null),
    TP(45, "t_purplepull", 5, 1.6, null, "", "Peeled off.", { bAt: 3 }),
    TP(45, "t_arch2", 8, 1.5, null, "", "Fitted.", { bAt: 3 }),
    TP(60, "th_join", 4.7, 1.1, null, "", "Meets the blue half.", { bAt: 3, size: 84 }),
    TP(45, "t_steel3", 1.5, 1.2, null),
    TP(60, "t_close", 0, 0.9, null, "Becomes", "Theo's dinner.", { size: 100 }),
  ]),
  // 5 — no story, just the process, slower and tactile
  TheoProcess5: mk("tp5", [
    TP(75, "t_long", 9, 0.8, null, "", "Making Theo's bowl.", { bAt: 10, size: 96 }),
    TP(60, "t_load", 8, 1, null),
    TP(75, "t_blue1", 5, 1, null),
    TP(60, "t_bluepull", 3, 0.9, null),
    TP(75, "t_sup1", 2, 0.9, null),
    TP(60, "th_p2", 6, 1, null),
    TP(60, "t_fit", 6, 1, null),
    TP(60, "th_join", 4.7, 0.7, null),
    TP(60, "t_unpack", 6, 0.9, null),
    TP(75, "t_close", 0, 0.7, null, "", "Theo.", { bAt: 20, size: 120 }),
  ]),
};

// ---- Batch 15: voiced. Each scene holds one VO line (scene length = line + breathing room, on the beat grid). ----
const VS = (d: number, clip: string, startSec: number, rate: number, vo: string, a: string, b?: string, o: any = {}) =>
  ({ d, v: [clip, { startFrom: Math.round(startSec * 30), rate, zoom: [1.02, 1.08] }] as V, c: L("x", null, a, b, { size: 84, bAt: 22, ...o }), vo });
// quote reels: the quote builds on screen in sync with the voice; footage cuts underneath every 1.5 s
const VQ = (music: string, prefix: string, lines: [string, number][], cuts: [string, number, number][], outro?: string) => {
  let f = 0; const words: any[] = []; const vo: any[] = [];
  lines.forEach(([t, d], i) => { words.push({ t, at: f + 4, br: i > 0, box: i < lines.length - 1, pink: i === lines.length - 1 }); vo.push({ file: `${prefix}vo${i + 1}`, from: f + 3 }); f += d; });
  const total = f + (outro ? 60 : 30);
  const each = Math.ceil(total / cuts.length / 15) * 15;
  const scenes: Sc[] = cuts.map(([clip, st, rate]) => ({ d: each, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.08] }] as V }));
  const cfg = mk(music, scenes, [{ kind: "words", from: 0, dur: f + 30, top: 250, size: 76, words }, ...(outro ? [{ kind: "words", from: f + 30, dur: each * cuts.length - f - 30, top: 250, size: 84, words: [{ t: outro, at: 2, pink: true }] }] : [])]);
  return { ...cfg, vo };
};

export const batch15: Record<string, ReelConfig> = {
  VoiceProcessA: mk("vp1", [
    VS(75, "t_long", 6, 1.4, "vpa_vo1", "This is how we make", "one custom bowl."),
    VS(75, "t_long", 72, 2, "vpa_vo2", "Fresh filament", "into the printer."),
    VS(75, "t_blue1", 2, 2.2, "vpa_vo3", "The blue half,", "layer by layer."),
    VS(75, "t_sup1", 1, 1.8, "vpa_vo4", "Every edge", "cleaned by hand."),
    VS(60, "th_p3", 2, 2.5, "vpa_vo5", "Same again:", "purple."),
    VS(75, "t_fit", 6, 1.6, "vpa_vo6", "Inside parts in.", "And… click.", { bAt: 30 }),
    { d: 30, v: ["th_join", { startFrom: Math.round(4.7 * 30 - 15), snapAt: 15, zoom: [1.04, 1.1] }] as V },
    VS(90, "t_steel1", 0.4, 1, "vpa_vo7", "Steel bowls in.", "Theo's bowl is ready."),
  ]),
  VoiceProcessB: mk("vp2", [
    VS(90, "t_bluewide", 0, 0.6, "vpb_vo1", "How is a 3D printed", "bowl made?", { size: 88 }),
    VS(75, "t_load", 4, 1.5, "vpb_vo2", "It starts with", "a clean print bed."),
    VS(75, "th_p2", 3, 3, "vpb_vo3", "Then", "6-12 hours of printing."),
    VS(75, "t_sup3", 0, 1.8, "vpb_vo4", "Supports off.", "Edges smoothed."),
    VS(60, "th_join", 4.2, 1, "vpb_vo5", "Two halves.", "One click.", { bAt: 16 }),
    VS(75, "t_close", 0, 0.8, "vpb_vo6", "And a name,", "made for one dog."),
  ]),
  VoiceQuotePatience: VQ("vq1", "vqc_", [["3D printing teaches you patience.", 90], ["Every object is built one layer at a time.", 90], ["Nothing worth making happens all at once.", 90]],
    [["th_p1", 2, 1.2], ["t_blue1", 4, 1.2], ["print_close", 2, 1], ["th_p4", 2, 1], ["t_blue2", 2, 1], ["t_close", 0, 0.7]], "Save this."),
  VoiceQuoteFirstLine: VQ("vq2", "vqd_", [["Every great thing starts as one thin line.", 90], ["Keep going.", 45], ["Layer by layer, it becomes something.", 75]],
    [["m_cyan_print", 0, 1], ["t_bluewide", 0, 0.6], ["th_p3", 1, 1.4], ["t_blue1", 6, 1.6], ["th_join", 4.4, 0.8], ["t_steel3", 1, 1]], "Send this to someone who needs it."),
};

// ---- Batch 16: joins in black & white that burst into colour on the click ----
const BW = (clip: string, d: number, at: number, rate = 1, zoom: [number, number] = [1.04, 1.1]) =>
  ({ d, v: [clip, { startFrom: Math.max(0, Math.round(KS[clip] * 30 - at * rate)), rate, snapAt: at, bw: true, zoom }] as V });
const bwRun = (order: string[], d: number, at: number) => order.map((c) => BW(c, d, at));
const capt = (from: number, dur: number, a: string, aAt: number, b: string, bAt: number) =>
  ({ kind: "words", from, dur, top: 280, size: 110, words: [{ t: a, at: aAt, box: true }, { t: b, at: bAt, pink: true, br: true }] });

export const batch16: Record<string, ReelConfig> = {
  BwAddColour: mk("bw1", [
    BW("k_blue", 60, 45), ...bwRun(["k_orange", "k_green", "k_pink", "k_bp2"], 30, 15),
    ...bwRun(["k_orange2", "k_green2", "k_blue", "k_pink", "k_bp2"], 30, 15), ...bwRun(["k_orange", "k_green", "k_blue", "k_pink"], 15, 8),
    BW("k_bp2", 90, 45, 0.5, [1.06, 1.18]),
  ], [capt(0, 60, "Just add", 3, "some colour.", 45), capt(390, 90, "Just add", 0, "some colour.", 45)]),
  BwClicks: mk("bw2", [
    BW("k_pink", 75, 60, 0.8), ...bwRun(["k_blue", "k_orange", "k_green", "k_bp2"], 30, 15),
    ...bwRun(["k_green2", "k_pink", "k_orange2", "k_blue", "k_bp2"], 30, 15),
    BW("k_orange", 90, 45, 0.45, [1.06, 1.18]),
  ], [capt(0, 75, "When everything just…", 3, "clicks.", 60), capt(345, 90, "When everything just…", 0, "clicks.", 45)]),
};

// ---- All our bowl models in one reel. Snap times (s): j_olive 1.15 (diagonal half seats), b_terra_asm 3.45 (second hand lets go),
// z_mint 1.0 (steel bowl drops in). On k_blue the second hand lets go ~1.6 s after the click and the bowl hangs from one hand. ----
const AT = (clip: string, snapSec: number, d: number, at: number, rate = 1, zoom: [number, number] = [1.03, 1.08]) =>
  ({ d, v: [clip, { startFrom: Math.max(0, Math.round(snapSec * 30 - at * rate)), rate, snapAt: at, zoom }] as V });
const MODEL = (from: number, dur: number, t: string) => ({ kind: "words", from, dur, top: 250, size: 92, words: [{ t, at: 2, pink: true }] });

export const batch17: Record<string, ReelConfig> = {
  // 15-second cut: same models, tighter
  AllModels15: mk("am2", [
    { d: 30, v: ["p_lineup", { rate: 1.5, zoom: [1, 1.06] }], c: L("x", null, "Every bowl", "we make.", { size: 104, bAt: 10 }) },
    KJ("k_orange", 15, 8), KJ("k_green", 15, 8), KJ("k_pink", 15, 8), KJ("k_bp2", 15, 8),
    AT("k_blue", 3.17, 90, 15),
    { d: 30, v: ["n_jam", { startFrom: 30, rate: 2, zoom: [1, 1.05] }] }, AT("z_mint", 1.0, 30, 15),
    AT("j_olive", 1.15, 30, 15),
    AT("b_terra_asm", 3.45, 45, 15),
    { d: 30, v: ["b_yp", { startFrom: 20, zoom: [1.03, 1.08] }] }, { d: 30, v: ["r_teo", { startFrom: 40, rate: 1.3, zoom: [1.03, 1.08] }] },
    { d: 60, v: ["p_lineup", { startFrom: 40, zoom: [1, 1.06] }], c: L("x", null, "Which one", "is yours?", { size: 104 }) },
  ], [
    MODEL(30, 150, "Magnetic Double"),
    { kind: "words", from: 150, dur: 30, top: 380, size: 70, words: [{ t: "Look, one hand.", at: 0, box: true }] },
    MODEL(180, 60, "Name & Paw"), MODEL(240, 30, "Diagonal Double"), MODEL(270, 45, "Pyramid Double"), MODEL(315, 60, "3 Layers"),
  ]),
  AllModels: mk("am1", [
    { d: 45, v: ["p_lineup", { rate: 1.3, zoom: [1, 1.06] }], c: L("x", null, "Every bowl", "we make.", { size: 104 }) },
    KJ("k_orange", 30, 15), KJ("k_green", 30, 15), KJ("k_pink", 30, 15), KJ("k_bp2", 30, 15),
    AT("k_blue", 3.17, 105, 15),
    { d: 60, v: ["n_jam", { startFrom: 10, rate: 1.5, zoom: [1, 1.05] }] }, AT("z_mint", 1.0, 30, 15),
    AT("j_olive", 1.15, 45, 15), { d: 30, v: ["c_diag", { startFrom: 20, zoom: [1.03, 1.08] }] },
    AT("b_terra_asm", 3.45, 60, 15), { d: 30, v: ["c_pyr", { startFrom: 30, zoom: [1.03, 1.08] }] },
    { d: 45, v: ["b_yp", { startFrom: 20, zoom: [1.03, 1.08] }] }, { d: 45, v: ["r_teo", { startFrom: 30, rate: 1.2, zoom: [1.03, 1.08] }] },
    { d: 60, v: ["p_lineup", { startFrom: 40, zoom: [1, 1.06] }], c: L("x", null, "Which one", "is yours?", { size: 104 }) },
  ], [
    MODEL(45, 225, "Magnetic Double"),
    { kind: "words", from: 228, dur: 42, top: 380, size: 70, words: [{ t: "Look, one hand.", at: 0, box: true }] },
    MODEL(270, 90, "Name & Paw"), MODEL(360, 75, "Diagonal Double"), MODEL(435, 90, "Pyramid Double"), MODEL(525, 90, "3 Layers"),
  ]),
};

export const batch18: Record<string, ReelConfig> = {
  // Theo's bowl, whole process in 14 s
  Theo15: mk("t15", [
    TP(30, "t_blue1", 0, 2, null, "Theo's bowl", "in 15 seconds.", { size: 100, bAt: 10 }),
    TP(15, "t_long", 9, 1.5), TP(15, "t_long", 75, 2.5), TP(15, "t_load", 5, 2), TP(15, "t_bluewide", 0, 1),
    TP(30, "t_blue1", 4, 3), TP(30, "t_bluepull", 3, 2), TP(30, "t_sup3", 1, 2), TP(30, "th_p2", 4, 3), TP(30, "t_purplepull", 5, 2), TP(30, "t_fit", 7, 2),
    AT("th_join", 5.2, 30, 15),
    TP(30, "t_unpack", 6, 1.5), TP(30, "t_steel1", 1, 1.2),
    TP(60, "t_close", 0, 0.8, null, "Theo's", "bowl.", { size: 110 }),
  ], [{ kind: "progress", from: 30, dur: 330 }]),
};

// ---- Batch 19: the user's own lines. The quote builds line by line (timing by word count) over matching footage. ----
const Q2 = (music: string, lines: string[], cuts: [string, number, number][], extra: any[] = []) => {
  const words: any[] = []; let f = 8;
  lines.forEach((t, i) => {
    const pink = t.startsWith("*"); const txt = t.replace(/^\*/, "");
    words.push({ t: txt, at: f, br: i > 0, box: !pink, pink });
    f += Math.max(24, txt.split(" ").length * 9);
  });
  const need = f + 75;
  const each = Math.max(45, Math.ceil(need / cuts.length / 15) * 15);
  const scenes: Sc[] = cuts.map(([clip, st, rate]) => ({ d: each, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.08] }] as V }));
  return mk(music, scenes, [{ kind: "words", from: 0, dur: each * cuts.length, top: 240, size: 72, words }, ...extra]);
};

export const batch19: Record<string, ReelConfig> = {
  F01OneFile: Q2("f01", ["This took one file,", "two colors,", "*and about a day of waiting."],
    [["p_cad_green", 0, 1.5], ["th_p1", 1, 2.5], ["t_blue1", 3, 2.5], ["t_fit", 7, 1.6], ["th_join", 4.4, 1], ["t_close", 0, 0.8]]),
  F02Setup: Q2("f02", ["Nobody tells you", "the hardest part of running", "a 3D printing business", "is setting it up correctly -", "*not the printing."],
    [["w_8803", 0, 1.5], ["t_long", 70, 2.5], ["t_load", 3, 1.6], ["p_mint_load", 2, 2.5], ["p_yellow0", 1, 1.5], ["th_p2", 4, 2.5]]),
  F03NotCheap: Q2("f03", ["“3D printed” doesn't mean “cheap.”", "It means somebody chose", "*to do it their way."],
    [["t_sup3", 0, 1.6], ["t_fit", 6, 1.5], ["th_join", 4.4, 1], ["t_steel1", 0.5, 1], ["t_close", 0, 0.8]]),
  F04OneStep: Q2("f04", ["There's one step in this process", "that decides if the whole thing looks", "handmade or homemade.", "*Stick around."],
    [["th_p1", 1, 2], ["t_blue1", 2, 2.5], ["t_bluepull", 2, 1.5], ["t_purplepull", 4, 1.6], ["t_sup1", 0, 1.4], ["t_sup3", 0, 1.4], ["t_sup2", 0, 1]]),
  F05Fine: Q2("f05", ["If your 3D printed product looks “fine,”", "you skipped a step.", "*“Fine” is not a compliment."],
    [["t_bluepull", 2, 1.5], ["t_sup1", 1, 1.6], ["p_sup_grey", 2, 1.5], ["t_sup3", 2, 1.6], ["t_close", 0, 0.8]]),
  F06Warehouse: Q2("f06", ["You don't need a warehouse", "to run a real business.", "*You need a printer that doesn't quit on you."],
    [["w_8803", 0, 1.5], ["p_mint_long", 200, 2.5], ["p_yellow", 150, 2.5], ["th_p2", 4, 2.5], ["n_pack", 4, 2.5], ["box", 0, 0.6]]),
  F13Inspector: Q2("f13", ["4 letters.", "Two colors.", "*One very opinionated quality inspector with a tail."],
    [["t_close", 0, 0.7], ["th_join", 4.4, 1], ["qc_new", 3, 0.8], ["dog", 1, 1], ["dog2", 0, 1]]),
  F14ShowingUp: Q2("f14", ["She didn't ask for a job.", "She just started showing up", "*every time something new came off the printer."],
    [["qc_new", 0, 0.8], ["t_bluepull", 2, 1.5], ["dog", 1, 1], ["r_teo", 1, 1.2], ["qc_new", 4, 0.6], ["d_studio", 0.3, 1]]),
  F15Minimalism: Q2("f15", ["Your dog doesn't care", "about minimalism.", "*Neither should their bowl."],
    [["d_tongue", 0, 0.8], ["b_yp", 0.6, 1], ["k_orange", 1, 1], ["k_pink", 2, 1], ["k_bp2", 0.8, 1], ["dog2", 0, 1]]),
  F16Materials: Q2("f16", ["There's a reason this bowl", "has two different materials in it,", "*and it's not for looks."],
    [["t_unpack", 0, 1.4], ["t_unpack", 6, 1.2], ["t_steel1", 0.5, 1], ["z_mint", 0.3, 1], ["t_steel3", 1, 1], ["n_jam", 0.3, 1.5]]),
  F23TwoFiles: Q2("f23", ["Two files.", "One license upgrade.", "The difference between a hobby", "*and something you can actually sell."],
    [["p_cad_blue", 0, 1.5], ["p_cad_blue2", 0, 1.2], ["print_blue2", 0.5, 1.5], ["p_sup_blue", 2, 2], ["p_blue_final", 1, 1]]),
  F24OneLine: Q2("f24", ["There's one line in every STL license", "*that most people never read until it's too late."],
    [["p_cad_green", 0, 1.4], ["p_cad_blue", 1, 1.4], ["print_green", 0.5, 2], ["p_green_peel", 2, 2], ["n_nugget_wb", 0.5, 1]]),
  F25BeforeAfter: Q2("f25", ["Before: a file sitting", "in your downloads folder.", "*After: a certificate with your name on it", "*and the right to actually sell."],
    [["p_cad_blue", 0, 1.2], ["p_cad_blue2", 0, 1.2], ["print_blue", 0.5, 1.2], ["p_blue_final", 1, 1], ["n_pack", 4, 2.5], ["box", 0, 0.6]]),
  F31Handmade: Q2("f31", ["“3D printed” isn't a downgrade", "from “handmade.”", "On a small scale,", "*it basically is handmade."],
    [["t_sup3", 0, 1.5], ["t_fit", 5, 1.5], ["t_unpack", 6, 1.2], ["th_join", 4.4, 1], ["t_steel3", 1, 1], ["t_close", 0, 0.8]]),
};

// ---- Batch 20: family studio, models, licences, map (new star clips w_8983–8987), studio details, STL ----
const LAB = (clip: string, d: number, st: number, rate: number, t: string, o: any = {}) =>
  ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.08] }] as V, c: L("x", null, "", t, { bAt: 4, size: 96, boxed: true, ...o }) });

export const batch20: Record<string, ReelConfig> = {
  FamilyStudio: mk("fs1", [
    { d: 75, v: ["f_kids2", { startFrom: 30, rate: 0.9, zoom: [1, 1.05] }], c: L("x", null, "This is what we mean when we say", "“small family studio.”", { size: 76, boxed: true }) },
    LAB("f_kids3", 60, 2, 1, "The team."),
    LAB("qc_new", 60, 2, 0.8, "Head of quality control."),
    LAB("f_kids2", 60, 6, 1, "Junior makers."),
    LAB("f_drawing", 45, 0.3, 1, "Art department."),
    LAB("f_kids3", 60, 11, 1, "Everyone helps."),
    LAB("dog2", 60, 0, 1, "Even the dog.", { top: 140, size: 80 }),
  ]),
  Personality: mk("ps1", [
    { d: 75, v: ["d_tongue", { rate: 0.6 }], c: L("d_tongue", null, "Because your dog deserves a bowl", "that matches their personality.", { size: 70, boxed: true }) },
    { ...KJ("k_orange", 45, 22), c: tag("Loud.") }, { ...KJ("k_blue", 45, 22), c: tag("Calm.") }, { ...KJ("k_green", 45, 22), c: tag("Grounded.") },
    { ...KJ("k_pink", 45, 22), c: tag("Sweet.") }, { ...KJ("k_bp2", 45, 22), c: tag("A bit of both.") },
    { d: 60, v: ["dog", { startFrom: 30 }], c: L("dog", null, "", "Which one is yours?", { bAt: 4, size: 76 }) },
  ]),
  LicenseChoice: mk("lc1", [
    LAB("p_cad_blue", 60, 0, 1.4, "Print it for your dog…"),
    LAB("print_blue2", 45, 0.5, 1.5, "…in any colour."),
    LAB("p_blue_final", 45, 1, 1, "Done by Sunday."),
    LAB("n_pack", 60, 4, 2.5, "…or sell the printed ones."),
    { d: 105, v: ["box", { rate: 0.5, zoom: [1.3, 1.34], y: 300 }], c: { kind: "card", title: "Choose your license", titleSize: 80, top: 230, bullets: [{ t: "Personal: print for your own dog", at: 20, mark: "1" }, { t: "Commercial: sell what you print", at: 44, mark: "2" }] } },
  ]),
  MapStarA: mk("ms1", [
    LAB("w_8983", 60, 0, 1, "Every day…"),
    LAB("w_8985", 75, 0.5, 1, "…a new star on our map."),
    LAB("w_8986", 75, 3, 1.4, "One star. One order."),
    LAB("w_8987", 75, 0, 1.4, "Where should the next one go?", { size: 80 }),
  ]),
  MapStarB: mk("ms2", [
    LAB("w_8987", 60, 0, 1.6, "Our orders map."),
    LAB("w_8984", 75, 1.5, 1.4, "New day."),
    LAB("w_8986", 75, 5, 1.3, "New star."),
    LAB("w_8983", 60, 1, 1, "And counting."),
    LAB("w_8987", 60, 3.5, 1, "Will you be next?"),
  ]),
  StudioDetails: mk("sd6", [
    { d: 60, v: ["w_8799", { rate: 1.6, zoom: [1, 1.05] }], c: L("x", null, "What a real family studio", "looks like", { size: 84, boxed: true }) },
    LAB("f_drawing", 45, 0.2, 1, "The art."), LAB("f_kids3", 45, 13, 1, "The team."), LAB("f_tools", 45, 0, 1, "The tools."),
    LAB("w_8803", 45, 1, 1.5, "The printers."), LAB("w_8987", 45, 1, 1.5, "The map."), LAB("w_8794", 45, 1, 1.4, "The workbench."),
    LAB("qc_new", 60, 4, 0.6, "The boss."),
  ]),
  StartedHere: mk("sh7", [
    { d: 90, v: ["w_8799", { rate: 0.9, zoom: [1, 1.06] }], c: L("x", null, "", "This all started here.", { bAt: 6, size: 96, boxed: true }) },
    LAB("w_8803", 60, 0, 1, "A small room in Barcelona."),
    LAB("w_8794", 60, 0.5, 1, "One workbench."),
    LAB("w_8787", 1, 0, 1, ""),
  ].filter((x: any) => (x.v as V)[0] !== "w_8787").concat([
    LAB("p_lineup", 60, 0.5, 1, "Our bowls."),
    LAB("w_8987", 60, 1, 1.2, "Our orders, around the world."),
    LAB("qc_new", 60, 4, 0.6, "Still the same room."),
  ])),
  StlHowTo: mk("st8", [
    LAB("p_cad_blue", 60, 0, 1.4, "Got a 3D printer?"),
    LAB("p_cad_blue2", 45, 0, 1.2, "1. Download the STL."),
    LAB("print_blue2", 45, 0.5, 1.5, "2. Print."),
    LAB("p_sup_blue", 45, 2, 2, "3. Clean up."),
    { ...KJ("k_blue", 45, 25), c: L("x", null, "", "4. Snap.", { bAt: 25, size: 96, boxed: true }) },
    LAB("p_blue_final", 60, 1, 1, "Personal or commercial license.", { size: 80 }),
  ]),
  StlColours: mk("st9", [
    LAB("p_cad_green", 60, 0, 1.4, "One STL file."),
    { ...KJ("k_orange", 30, 15), c: tag("Orange?") }, { ...KJ("k_green", 30, 15), c: tag("Green?") }, { ...KJ("k_pink", 30, 15), c: tag("Pink?") },
    { ...KJ("k_blue", 30, 15), c: tag("Blue?") }, { ...KJ("k_bp2", 30, 15), c: tag("Two colours?") },
    LAB("p_lineup", 60, 0.5, 1, "Your printer. Your colours."),
  ]),
};

// ---- Batch 21: the failed "spaghetti" print (fail.mp4: wide shot of the tangle 0–2.2 s, close-up of the empty bed 2.6–4.4 s), and THEO in Spanish ----
export const batch21: Record<string, ReelConfig> = {
  FailExpectation: mk("fl1", [
    LAB("t_blue1", 60, 2, 2, "What we planned:"),
    LAB("fail", 75, 0, 0.6, "What we got:"),
    LAB("fail", 60, 2.4, 0.6, "Spaghetti.", { size: 104 }),
    LAB("t_load", 45, 4, 1.6, "Clean the bed."),
    LAB("t_blue1", 45, 6, 2.5, "Try again."),
    LAB("t_close", 60, 0, 0.8, "Worth it."),
  ]),
  FailNobodyPosts: mk("fl2", [
    { d: 90, v: ["fail", { rate: 0.5, zoom: [1, 1.08] }], c: L("x", null, "The part of 3D printing", "nobody posts.", { size: 88, boxed: true }) },
    { d: 60, v: ["fail", { startFrom: 70, rate: 0.6, zoom: [1.05, 1.15] }], c: L("x", null, "", "It happens.", { bAt: 6, size: 100, boxed: true }) },
    LAB("t_long", 45, 72, 2.5, "Check the setup."),
    LAB("t_load", 45, 4, 1.6, "Clean the bed."),
    LAB("t_blue1", 45, 4, 2.5, "Start again."),
    LAB("t_close", 60, 0, 0.8, "And move on."),
  ]),
  FailRate: mk("fl3", [
    { d: 105, v: ["fail", { rate: 0.4, zoom: [1, 1.1] }], c: L("x", null, "Rate this print", "1 to 10.", { size: 100, boxed: true }) },
    { d: 45, v: ["fail", { startFrom: 80, rate: 0.8, zoom: [1.05, 1.12] }], c: L("x", null, "", "(It was supposed to be a bowl.)", { bAt: 4, size: 72, boxed: true }) },
    LAB("t_close", 60, 0, 0.8, "This is the bowl."),
    { d: 45, v: ["fail", { startFrom: 20, rate: 1 }], c: L("x", null, "", "Comment your worst fail.", { bAt: 4, size: 80 }) },
  ]),
  EsFailExpectation: mk("fl4", [
    LAB("t_blue1", 60, 2, 2, "Lo que planeamos:"),
    LAB("fail", 75, 0, 0.6, "Lo que salió:"),
    LAB("fail", 60, 2.4, 0.6, "Espaguetis.", { size: 104 }),
    LAB("t_load", 45, 4, 1.6, "Limpiar la cama."),
    LAB("t_blue1", 45, 6, 2.5, "Volver a empezar."),
    LAB("t_close", 60, 0, 0.8, "Vale la pena."),
  ]),
  EsFailNobodyPosts: mk("fl5", [
    { d: 90, v: ["fail", { rate: 0.5, zoom: [1, 1.08] }], c: L("x", null, "La parte de la impresión 3D", "que nadie publica.", { size: 80, boxed: true }) },
    { d: 60, v: ["fail", { startFrom: 70, rate: 0.6, zoom: [1.05, 1.15] }], c: L("x", null, "", "Pasa.", { bAt: 6, size: 110, boxed: true }) },
    LAB("t_long", 45, 72, 2.5, "Revisa la configuración.", { size: 84 }),
    LAB("t_load", 45, 4, 1.6, "Limpia la cama."),
    LAB("t_blue1", 45, 4, 2.5, "Empieza de nuevo."),
    LAB("t_close", 60, 0, 0.8, "Y sigue adelante."),
  ]),
  EsFailRate: mk("fl6", [
    { d: 105, v: ["fail", { rate: 0.4, zoom: [1, 1.1] }], c: L("x", null, "Puntúa esta impresión", "del 1 al 10.", { size: 92, boxed: true }) },
    { d: 45, v: ["fail", { startFrom: 80, rate: 0.8, zoom: [1.05, 1.12] }], c: L("x", null, "", "(Iba a ser un cuenco.)", { bAt: 4, size: 76, boxed: true }) },
    LAB("t_close", 60, 0, 0.8, "Este es el cuenco."),
    { d: 45, v: ["fail", { startFrom: 20, rate: 1 }], c: L("x", null, "", "Cuéntanos tu peor fallo.", { bAt: 4, size: 80 }) },
  ]),

  // Spanish
  EsTheoProceso: mk("et1", [
    TP(60, "t_long", 6, 1.4, null, "Así hacemos", "el cuenco de Theo.", { size: 92 }),
    TP(45, "t_long", 72, 2.5, "1", "Cargamos el filamento."),
    TP(45, "t_load", 4, 1.6, "2", "Limpiamos la cama."),
    TP(45, "t_blue1", 2, 2.5, "3", "Imprimimos la mitad azul."),
    TP(45, "t_sup3", 0, 1.8, "4", "Repasamos cada borde."),
    TP(45, "th_p2", 3, 2.5, "5", "Ahora, la morada."),
    TP(45, "t_fit", 6, 1.6, "6", "Las piezas de dentro."),
    { ...AT("th_join", 5.2, 45, 22), c: L("x", "7", "¡Clic!", undefined, { size: 110 }) },
    TP(60, "t_close", 0, 0.8, null, "El cuenco", "de Theo.", { size: 110 }),
  ]),
  EsTheo15: mk("et2", [
    TP(30, "t_blue1", 0, 2, null, "El cuenco de Theo", "en 15 segundos.", { size: 92, bAt: 10 }),
    TP(15, "t_long", 9, 1.5), TP(15, "t_long", 75, 2.5), TP(15, "t_load", 5, 2), TP(15, "t_bluewide", 0, 1),
    TP(30, "t_blue1", 4, 3), TP(30, "t_bluepull", 3, 2), TP(30, "t_sup3", 1, 2), TP(30, "th_p2", 4, 3), TP(30, "t_purplepull", 5, 2), TP(30, "t_fit", 7, 2),
    AT("th_join", 5.2, 30, 15), TP(30, "t_unpack", 6, 1.5), TP(30, "t_steel1", 1, 1.2),
    TP(60, "t_close", 0, 0.8, null, "Hecho para", "Theo.", { size: 110 }),
  ], [{ kind: "progress", from: 30, dur: 330 }]),
  EsTheoPov: mk("et3", [
    TP(60, "t_long", 7, 1.3, null, "POV: eres", "el filamento morado.", { size: 92 }),
    TP(45, "t_long", 12, 1.4, null, "", "Fuera de la bolsa.", { bAt: 3 }),
    TP(60, "t_long", 70, 2, null, "", "Dentro de la máquina.", { bAt: 3 }),
    TP(60, "th_p1", 2, 2, null, "", "Capa a capa.", { bAt: 3 }),
    TP(45, "t_purplepull", 5, 1.6, null, "", "Fuera de la cama.", { bAt: 3 }),
    TP(60, "th_join", 4.7, 1.1, null, "", "Conoce a la mitad azul.", { bAt: 3, size: 84 }),
    TP(60, "t_close", 0, 0.9, null, "Y acaba siendo", "la cena de Theo.", { size: 92 }),
  ]),
};

// ---- Batch 22: STL / process hooks. Fast cuts (~1 s each) under a quote that builds line by line. ----
type Cut3 = [string, number, number, number?]; // clip, start (s), rate, frames (default 30)
const H = (music: string, lines: string[], cuts: Cut3[], o: { top?: number; size?: number; end?: string } = {}) => {
  const scenes: Sc[] = cuts.map(([clip, st, rate, d = 30]) => ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.03, 1.09] }] as V }));
  const total = scenes.reduce((a, x) => a + x.d, 0);
  const words: any[] = []; let f = 6;
  lines.forEach((t, i) => {
    const pink = t.startsWith("*"); const txt = t.replace(/^\*/, "");
    words.push({ t: txt, at: f, br: i > 0, box: !pink, pink });
    f += Math.max(20, txt.split(" ").length * 8);
  });
  const endFrom = o.end ? total - 60 : total;
  const extra: any[] = [{ kind: "words", from: 0, dur: endFrom, top: o.top ?? 240, size: o.size ?? 76, words }];
  if (o.end) extra.push({ kind: "words", from: endFrom, dur: 60, top: o.top ?? 240, size: 88, words: [{ t: o.end, at: 2, pink: true }] });
  return mk(music, scenes, extra);
};
// reusable runs of process footage
const PRINT: Cut3[] = [["t_bluewide", 0, 1], ["t_blue1", 3, 3], ["th_p3", 2, 3], ["print_close", 1, 2], ["p_mint_long", 200, 3], ["p_yellow", 150, 3], ["th_p2", 5, 3], ["t_blue2", 3, 3]];
const PULLS: Cut3[] = [["t_bluepull", 2, 1.5, 45], ["r_olive", 2, 1.8, 45], ["t_purplepull", 4, 1.6, 45], ["r_grey", 1.6, 1.4, 45], ["p_mint_remove", 1, 1.6, 45], ["r_greydiag", 3, 1.8, 45], ["p_yellow_remove", 4, 1.6, 45], ["r_nellie", 2, 1.6, 45], ["p_terra_peel", 1, 2.5, 45]];
const SNAPS: Cut3[] = [["k_orange", 1.07, 1], ["k_green", 0.93, 1], ["k_pink", 2.05, 1], ["k_blue", 2.67, 1], ["k_bp2", 0.88, 1]];

export const batch22: Record<string, ReelConfig> = {
  H01Barcelona: H("h01", ["Designed in Barcelona.", "*Printed all over the world", "*with our STL files."],
    [["w_8803", 0, 1.6, 45], ["p_cad_green", 0, 1.5, 45], ["p_cad_blue", 0, 1.5], ["print_green", 0.5, 2], ["t_blue1", 3, 3], ["t_sup3", 1, 2], ["th_join", 4.2, 1], ["w_8840", 2, 1.5, 45], ["w_8987", 0, 1.5, 45], ["w_8839", 3, 1.4, 45], ["w_8987", 3.5, 1.2, 45]]),
  H02Overnight: H("h02", ["My printer made this", "overnight while I slept.", "*You can print it too -", "*with our STL file."],
    [["p_yellow0", 0, 2], ["p_yellow", 60, 4], ["p_yellow", 250, 4], ["th_p1", 2, 4], ["th_p4", 1, 3], ["t_blue1", 6, 4], ["t_bluepull", 3, 1.5], ["t_sup3", 2, 2], ["th_join", 4.2, 1], ["t_steel1", 1, 1.2], ["t_close", 0, 0.8, 60]]),
  H03Satisfying: H("h03", ["The most", "*satisfying moment."], PULLS, { top: 240, size: 96 }),
  H04OnePiece: H("h04", ["No screws.", "No glue.", "*Prints in one piece."],
    [["p_yellow0", 0, 1.6], ["p_yellow", 80, 3], ["p_yellow", 300, 3], ["p_yellow", 450, 2.5], ["p_yellow_remove", 2, 1.6, 45], ["p_yellow_remove", 6, 1.6], ["b_yp", 0.5, 1, 45], ["r_teo", 1, 1.2, 45], ["b_yp2", 1, 1, 60]], { size: 96 }),
  H11Download: H("h11", ["Download.", "Slice.", "*Print.", "*That's it."],
    [["p_cad_blue", 0, 1.6], ["p_cad_blue2", 0, 1.4], ["p_cad_green", 1, 1.6], ["print_blue2", 0.5, 2], ["t_blue1", 2, 3], ["print_blue", 1, 2], ["t_bluepull", 2, 1.5], ["p_sup_blue", 2, 2], ["k_blue", 2.67, 1], ["p_blue_final", 1, 1, 45]], { size: 96 }),
  H12Tonight: H("h12", ["Got a printer?", "*You can have this by tonight."],
    [["k_bp2", 0.5, 1, 45], ["p_cad_blue", 0, 1.6], ["t_bluewide", 0, 1], ["t_blue1", 4, 4], ["th_p2", 4, 4], ["t_bluepull", 3, 1.5], ["t_sup1", 2, 2], ["t_fit", 7, 2], ["th_join", 4.2, 1], ["t_steel1", 1, 1.2], ["t_close", 0, 0.8, 45]], { size: 88 }),
  H18Idle: H("h18", ["Printer sitting idle?", "*Here's your weekend project."],
    [["p_terra_bed", 0, 1.4, 45], ["p_cad_green", 0, 1.6], ["print_green", 0.5, 2.5], ["p_green_peel", 2, 2.5], ["p_green_asm", 2, 1.6, 45], ["k_green", 0.93, 1], ["n_nugget_wb", 0.5, 1], ["p_lineup", 0.5, 1.2, 45]], { size: 88 }),
  H19LegallySell: H("h19", ["Printing to sell?", "*Here's a model you can legally sell."],
    [["p_lineup", 0, 1.4, 45], ...SNAPS, ["p_yellow", 200, 3], ["r_olive", 2, 1.8], ["n_pack", 4, 2.5, 45], ["n_pack", 12, 2.5], ["box", 0, 0.6, 45]], { size: 84, end: "Commercial license available." }),
  H24SixDesigns: H("h24", ["Want to sell dog bowls?", "Start with our 6 designs", "*+ a commercial license."],
    [["p_lineup", 0, 1.3, 45], ["k_orange", 1.07, 1], ["k_pink", 2.05, 1], ["c_diag", 0.5, 1], ["c_pyr", 0.5, 1], ["n_jam", 1, 1.6], ["b_yp", 0.5, 1], ["p_yellow", 200, 3], ["r_grey", 1.6, 1.4], ["n_pack", 4, 2.5, 45], ["box", 0, 0.6, 45]], { size: 80 }),
  H26TwelveHours: H("h26", ["12 hours of printing", "*in 15 seconds."],
    [["t_bluewide", 0, 1, 30], ["t_blue3", 0, 4], ["t_blue1", 2, 5], ["t_blue1", 9, 5], ["t_blue2", 3, 5], ["t_bluepull", 3, 1.5], ["th_p1", 1, 4], ["th_p3", 2, 5], ["th_p2", 4, 5], ["th_p4", 2, 5], ["t_purplepull", 5, 1.6], ["th_join", 4.2, 1, 45], ["t_close", 0, 0.8, 45]], { size: 92 }),
  H27ThisOne: H("h27", ["The most satisfying moment", "in 3D printing.", "*This one."],
    [["t_bluepull", 2, 1.2, 60], ["t_purplepull", 4, 1.3, 60], ["r_teo", 0.5, 1, 45], ["p_mint_remove", 1, 1.3, 45], ["r_nellie", 2, 1.4, 45], ["p_yellow_remove", 4, 1.4, 45]], { size: 84 }),
  H29Layer200: H("h29", ["Watch layer 200.", "*That's where the magic starts."],
    [["m_cyan_print", 0, 1, 45], ["print_close", 0, 1.3, 45], ["th_p3", 1, 2], ["th_p1", 2, 3], ["th_p2", 3, 3], ["th_p4", 1, 2], ["t_blue2", 3, 2.5], ["p_mint_tall", 0, 0.8, 45], ["t_close", 0, 0.8, 45]], { size: 88 }),
  H33Binned: H("h33", ["I binned 400g of filament", "*so you don't have to."],
    [["fail", 0, 0.6, 60], ["fail", 2.4, 0.6, 45], ["t_long", 72, 2.5], ["t_load", 4, 1.6], ["t_blue1", 3, 3], ["t_bluepull", 3, 1.5], ["t_sup3", 1, 2], ["th_join", 4.2, 1], ["t_close", 0, 0.8, 45]], { size: 84, end: "Our STL files are tested." }),
  H42DogsName: H("h42", ["A bowl with your dog's name on it.", "*Prints in one evening."],
    [["name", 0.5, 1, 45], ["n_nugget_wb", 0.5, 1], ["n_jam", 1, 1.6], ["t_close", 0, 0.9], ["n_nellie", 3, 1], ["print_green", 0.5, 2.5], ["p_green_peel", 2, 2.5], ["k_green", 0.93, 1], ["dog2", 0, 1, 45]], { size: 80 }),
  H47WouldYou: H("h47", ["Would you print this?"],
    [["t_close", 0, 0.8, 45], ["t_blue1", 3, 3], ["th_p2", 4, 3], ["t_sup3", 1, 2], ["th_join", 4.2, 1], ["b_yp", 0.5, 1], ["k_orange", 1.07, 1], ["k_bp2", 0.88, 1]], { size: 100, end: "Yes or no?" }),
  H50NextWeek: H("h50", ["What should I print next week?", "*The most-liked idea becomes an STL."],
    [["w_8803", 0, 1.6, 45], ["p_cad_green", 0, 1.5], ["print_close", 1, 2], ["p_yellow", 150, 3], ["th_p2", 4, 3], ["r_olive", 2, 1.8], ["p_lineup", 0.5, 1.2, 45]], { size: 80, end: "Comment your idea." }),
};

// ---- Batch 23: pumpkin (orange filament → model → print → off the bed → steel bowl in), new stars on the map ----
// pk_9371 spool in hand, pk_9370 unwrapping, pk_9340 spool on the printer, pk_9337–9339 model on the laptop, pk_9336 bed prep,
// pk_9342 first layers, pk_9360/61/62 the pumpkin growing, pk_9366/67 off the bed, pk_9368 in hand, pk_9369 steel bowl drops in at ~3.5 s
const PK_FULL: Cut3[] = [["pk_9371", 0.5, 1.4], ["pk_9370", 2, 2], ["pk_9340", 8, 3], ["pk_9337", 1, 1.5], ["pk_9336", 4, 1.6], ["pk_9342", 2, 3], ["pk_9342", 14, 3],
  ["pk_9360", 2, 3], ["pk_9362", 6, 3], ["pk_9361", 4, 2], ["pk_9360", 14, 3], ["pk_9366", 3, 1.4, 45], ["pk_9368", 1, 1, 45], ["pk_9369", 2.5, 1, 45]];

export const batch23: Record<string, ReelConfig> = {
  PkCozy: H("pk1", ["Your dog also needs", "*a cozy autumn vibe."],
    [["d_sofa", 1.5, 0.6, 45], ["pk_9342", 3, 3], ["pk_9360", 3, 3], ["pk_9362", 8, 3], ["pk_9366", 3, 1.4, 45], ["pk_9369", 2.5, 1, 60], ["d_tongue", 0, 0.6, 45]], { size: 88, end: "Pumpkin bowl season." }),
  PkFromSpool: H("pk2", ["From a spool of orange…", "*to a pumpkin."], PK_FULL, { size: 88 }),
  PkThreeUses: mk("pk3", [
    LAB("pk_9360", 60, 2, 2.5, "One pumpkin."),
    LAB("pk_9362", 45, 8, 3, "Three jobs."),
    { ...{ d: 75, v: ["pk_9369", { startFrom: 60, rate: 1, snapAt: 45, zoom: [1.03, 1.08] }] as V }, c: L("x", "1", "A dog bowl.", undefined, { size: 100 }) },
    { d: 60, v: ["pk_9368", { startFrom: 15, zoom: [1.03, 1.08] }], c: L("x", "2", "Storage.", "Treats, toys, leads.", { size: 92 }) },
    { d: 60, v: ["pk_9367", { startFrom: 240, rate: 1.2, zoom: [1.03, 1.08] }], c: L("x", "3", "Autumn decor.", undefined, { size: 100 }) },
    LAB("pk_9368", 60, 5, 0.8, "Which one is yours?"),
  ]),
  PkWatchGrow: H("pk4", ["Watch a pumpkin", "*grow on our printer."],
    [["pk_9342", 0, 2], ["pk_9342", 8, 3], ["pk_9342", 18, 3], ["pk_9360", 0, 3], ["pk_9360", 8, 3], ["pk_9360", 16, 3], ["pk_9362", 4, 3], ["pk_9362", 14, 3], ["pk_9361", 6, 2], ["pk_9366", 3, 1.4, 45], ["pk_9368", 2, 1, 45]], { size: 88 }),
  PkNotOnlyDogs: H("pk5", ["Not just for dogs.", "Snacks. Keys. Yarn.", "*Or just autumn on your shelf."],
    [["pk_9368", 0, 1, 45], ["pk_9337", 1, 1.6], ["pk_9340", 20, 3], ["pk_9342", 6, 3], ["pk_9360", 10, 3], ["pk_9362", 18, 3], ["pk_9367", 4, 1.6, 45], ["pk_9369", 2.5, 1, 45], ["pk_9368", 6, 0.8, 45]], { size: 80 }),

  MapStar1: H("ms3", ["New orders,", "*new stars."],
    [["mp_9373", 0, 1.2, 45], ["mp_9374", 1, 1.2, 45], ["mp_9375", 2, 1.2, 45], ["mp_9376", 0.5, 1, 45], ["mp_9378", 2, 1.2, 45], ["mp_9377", 1, 1.2, 45], ["mp_9372", 1, 1.2, 45]], { size: 100, end: "Where's yours?" }),
  MapStar2: H("ms4", ["Every star on this wall", "is an order", "*that found its home."],
    [["mp_9372", 0, 1.4, 45], ["mp_9378", 2, 1, 60], ["mp_9374", 1, 1, 60], ["mp_9377", 1.5, 1, 60], ["mp_9373", 5, 1.2, 45]], { size: 80, end: "Could the next one be you?" }),
  MapStar3: H("ms5", ["This week", "*on our orders map."],
    [["mp_9376", 0, 0.8, 45], ["mp_9378", 3, 1.4], ["mp_9374", 2, 1.4], ["mp_9375", 3, 1.4], ["mp_9377", 2, 1.4], ["mp_9373", 4, 1.4], ["mp_9372", 4, 1.2, 60]], { size: 96 }),
};

// ---- Batch 24: Pumba (green + grey wave double bowl) and Swane Eddy (sand + mauve double bowl, two names) process reels ----
// snap moments (halves fully together): pu_6158 5.8 s, se_6169 3.9 s, br_9574 0.95 s. No magnet shots (pu_9512, se_9509–9511, se_6151): the user asked to keep them out.
const PU_PROC: Cut3[] = [["pu_9403", 0.5, 1], ["pu_9406", 10, 4, 45], ["pu_9418", 1, 3, 45], ["pu_9427", 2, 4, 45],
  ["pu_9430", 2, 1.4], ["pu_9433", 3, 4, 45], ["pu_9499", 1, 2], ["pu_9450", 4, 1.6], ["pu_9503", 6, 1.6], ["pu_6153", 3, 1.5], ["pu_6156", 1, 1.2, 45]];
const SE_PROC: Cut3[] = [["se_9451", 0.5, 1], ["se_9452", 20, 4, 45], ["se_9457", 3, 1.6], ["se_9455", 2, 4, 45], ["se_9493", 4, 4, 45],
  ["se_9494", 1, 1.2], ["se_6134", 2, 1.4], ["se_6135", 3, 1.4], ["se_9458", 2, 1.6], ["se_6146", 1, 1.2, 45]];
const PU_SNAP = AT("pu_6158", 5.8, 150, 90, 1, [1.02, 1.08]); // whole join: halves apart → click → finished bowl
const SE_SNAP = AT("se_6169", 3.9, 150, 72, 1, [1.02, 1.08]);
const BR_SNAP = AT("br_9574", 0.95, 120, 28, 1, [1.02, 1.08]); // Bruno joined in hands on the black wall
// one shot per source clip in a process reel; clips filmed in the same set-up count as one (e.g. the steel bowls going in)
const SAME: Record<string, string> = { pu_6154: "pu_t", pu_6155: "pu_t", pu_6156: "pu_t", pu_6157: "pu_t", br_9586: "br_t", br_9587: "br_t", br_9588: "br_t",
  se_6146: "se_t", se_6147: "se_t", se_6148: "se_t", se_6149: "se_t", se_6150: "se_t" };
const dd = (cuts: Cut3[]) => { const seen = new Set<string>(); return cuts.filter(([c]) => { const k = SAME[c] ?? c; if (seen.has(k)) return false; seen.add(k); return true; }); };
// process cuts, then the snap as the last shot (it matters most)
const HS = (music: string, lines: string[], cuts0: Cut3[], snap: Sc, o: { top?: number; size?: number; end?: string } = {}) => {
  const cuts = dd(cuts0);
  const base = H(music, lines, cuts, { ...o, end: undefined });
  const scenes: Sc[] = cuts.map(([clip, st, rate, d = 30]) => ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.03, 1.09] }] as V }));
  const cfg = mk(music, [...scenes, snap]);
  const captions = base.captions.map((c: any) => ({ ...c, dur: cfg.duration - (o.end ? 75 : 0) }));
  if (o.end) captions.push({ kind: "words", from: cfg.duration - 75, dur: 75, top: o.top ?? 240, size: 92, words: [{ t: o.end, at: 32, pink: true }] });
  return { ...cfg, captions };
};

const BR_PROC: Cut3[] = [["br_9504", 4, 3, 60], ["br_6183", 0.3, 1.1, 75], ["br_9587", 0.2, 1, 45], ["br_9593", 0.3, 1.6, 60]];

export const batch24: Record<string, ReelConfig> = {
  PuProcess: HS("pu1", ["POV: you ordered", "a bowl for Pumba.", "*Here's every step."], PU_PROC, PU_SNAP, { size: 84, end: "Click." }),
  PuWave: HS("pu2", ["Green waves.", "Grey base.", "*Now watch it click."],
    [["pu_9405", 1, 1], ["pu_9406", 20, 3], ["pu_9418", 4, 2.5], ["pu_9418", 12, 2.5], ["pu_9427", 4, 3], ["pu_9427", 14, 2.5], ["pu_9430", 2, 1.4], ["pu_9433", 6, 3], ["pu_9499", 2, 2], ["pu_9503", 8, 1.6], ["pu_6153", 5, 1.4], ["pu_6157", 8, 2], ["pu_6154", 0.2, 1]], PU_SNAP, { size: 96 }),
  PuEvery: HS("pu3", ["Every bowl", "starts as a spool.", "*Wait for the click."],
    [["pu_9404", 0.3, 1], ["pu_9406", 30, 3], ["pu_9406", 48, 3], ["pu_9418", 6, 2.5], ["pu_9427", 8, 3], ["pu_9433", 6, 3], ["pu_9433", 15, 3], ["pu_9450", 4, 1.6], ["pu_9503", 10, 1.6], ["pu_6153", 6, 1.4], ["pu_6156", 3, 1.2]], PU_SNAP, { size: 88 }),
  PuTrying: HS("pu4", ["Trying out", "*our new model."], PU_PROC.slice(1, 15), PU_SNAP, { size: 100, end: "Verdict: it clicks." }),
  PuPrintIt: HS("pu5", ["Print it", "*for your dog."], [["pu_6160", 0.3, 1, 45], ...PU_PROC.slice(2)], PU_SNAP, { size: 104, end: "STL file available." }),
  SeProcess: HS("se1", ["Two dogs.", "One bowl.", "*Swane & Eddy."], SE_PROC, SE_SNAP, { size: 96, end: "Click." }),
  SeShare: HS("se2", ["When your dogs", "share dinner…", "*they share the bowl too."],
    [["se_9452", 40, 3], ["se_9457", 5, 1.6], ["se_9455", 4, 3], ["se_9455", 14, 3], ["se_9493", 6, 3], ["se_9493", 13, 3], ["se_9494", 3, 1.2], ["se_6134", 4, 1.2], ["se_6135", 5, 1.4], ["se_9458", 6, 1.6], ["se_6149", 0.3, 1.2], ["se_6146", 1, 1.2]], SE_SNAP, { size: 84 }),
  SeNames: HS("se3", ["Two names.", "Two colours.", "*Watch them click."],
    [["se_6144", 0.5, 0.8], ["se_9451", 1, 1], ["se_9452", 60, 3], ["se_9455", 10, 3], ["se_9493", 6, 3], ["se_9494", 2, 1.2], ["se_6134", 5, 1.4], ["se_6135", 4, 1.4], ["se_9458", 4, 1.6], ["se_6148", 0.3, 1.2]], SE_SNAP, { size: 96 }),
  SeTrying: HS("se4", ["Trying out", "*our new model."], SE_PROC.slice(1, 14), SE_SNAP, { size: 100, end: "Verdict: it clicks." }),
  SePrintIt: HS("se5", ["Print it", "*for your dog."], [["se_9494", 0.5, 1, 45], ...SE_PROC.slice(1)], SE_SNAP, { size: 104, end: "STL file available." }),
  SePacking: H("se6", ["Packing Swane & Eddy's bowl.", "*Off to its new home."],
    [["se_6169", 4.2, 1, 45], ["se_6187", 0.5, 1.2, 45], ["se_6187", 4, 1.4, 45], ["se_6187", 8, 1.6, 45], ["se_6187", 12, 1.6, 45], ["se_6187", 16, 1.6, 45], ["se_6187", 20, 1.4, 45], ["box", 0, 0.6, 45]], { size: 84, end: "Next stop: a very happy dog." }),
  BrProcess: HS("br1", ["Bruno's bowl,", "*start to finish."], BR_PROC, BR_SNAP, { size: 96, end: "Click." }),
  BrColours: HS("br2", ["Blue on top.", "Purple underneath.", "*Made for Bruno."], BR_PROC, BR_SNAP, { size: 96 }),
  BrTrying: HS("br3", ["Trying out", "*our new model."], BR_PROC.slice(1), BR_SNAP, { size: 100, end: "Verdict: it clicks." }),
  BrPrintIt: HS("br4", ["Print it", "*for your dog."], [["br_9588", 0.1, 0.7, 45], ...BR_PROC], BR_SNAP, { size: 104, end: "STL file available." }),
};

// every bowl model's whole join, back to back: ~1.5 s before the click, ~1 s after
const J = (clip: string, snapSec: number, label?: string, d = 75, rate = 1) => {
  const at = Math.min(45, Math.floor((snapSec * 30) / rate)); // output frames before the click
  return { d, v: [clip, { startFrom: Math.max(0, Math.round(snapSec * 30 - at * rate)), rate, snapAt: at, zoom: [1.03, 1.08] }] as V, c: label ? { kind: "words", top: 280, size: 92, words: [{ t: label, at: 0, pink: true }] } : undefined };
};
// [clip, click time (s), dog's name on the bowl, colour]; the newest bowls open the reels
const ALL_JOINS: [string, number, string, string][] = [
  ["br_9574", 0.95, "Bruno", "Blue + violet"], ["pu_6158", 5.8, "Pumba", "Green + grey"], ["k_orange", 1.57, "Nellie", "White + orange"], ["se_6169", 3.9, "Swane & Eddy", "Sand + mauve"],
  ["k_green", 1.43, "Nugget", "Olive + pink"], ["k_pink", 2.55, "Amy", "Cream + pink"], ["k_blue", 3.17, "Bo", "Blue + stone"], ["k_bp2", 1.38, "Theo", "Blue + purple"],
  ["b_terra_asm", 3.45, "Chips & Beer", "Terracotta + sand"], ["j_olive", 1.15, "Phoebe", "Olive + stone"],
];
// fast join: the halves' approach squeezed into half a second (whole join, sped up), the click on the beat, then real speed.
// slow = the last 0.3 s before the click and the click itself at 0.3x (speed ramp).
const JF = (clip: string, snapSec: number, o: { label?: string; after?: number; bw?: boolean; slow?: boolean } = {}) => {
  const lead = Math.min(snapSec, 1.2), after = o.after ?? 15, bw = !!o.bw;
  const v: V[] = o.slow
    ? [[clip, { startFrom: Math.round((snapSec - lead) * 30), rate: Math.max(1, ((lead - 0.3) * 30) / 15), dur: 15, zoom: [1.02, 1.05] }],
       [clip, { startFrom: Math.round((snapSec - 0.3) * 30), rate: 0.3, dur: 30 + after, snapAt: 30, zoom: [1.05, 1.12] }]]
    : [[clip, { startFrom: Math.round((snapSec - lead) * 30), rate: Math.max(1, (lead * 30) / 15), dur: 15, bw, snapAt: bw ? 999 : undefined, zoom: [1.02, 1.06] }],
       [clip, { startFrom: Math.round(snapSec * 30), rate: 1, dur: after, bw, snapAt: 0, zoom: [1.06, 1.1] }]];
  const pre = o.slow ? 45 : 15;
  return { d: pre + after, v, c: o.label ? { kind: "words", top: 330, size: 110, words: [{ t: o.label, at: pre, pink: true }] } : undefined } as Sc;
};
// the hook sits over the first joins, so the very first frame is already halves moving
const hook = (t: string, dur: number) => ({ kind: "words", from: 0, dur, top: 150, size: 80, words: [{ t, at: 0, box: true }] });
const joinsReel = (music: string, hookText: string | null, scenes: Sc[]) => {
  const cfg = mk(music, scenes);
  return { ...cfg, captions: hookText ? [hook(hookText, scenes[0].d + scenes[1].d), ...cfg.captions] : cfg.captions };
};
// separate videos per caption type: dogs' names, colours, no captions, slow-mo, black & white → colour on the click
export const batch26: Record<string, ReelConfig> = {
  JoinsAllBeat: joinsReel("ja1", "Every bowl has a name.", ALL_JOINS.map(([c, t, name], i) => JF(c, t, { label: name, after: i === 9 ? 60 : 30 }))),
  JoinsAllColours: joinsReel("ja4", "Every colour clicks.", ALL_JOINS.map(([c, t, , col], i) => JF(c, t, { label: col, after: i === 9 ? 60 : 30 }))),
  JoinsAllClicks: joinsReel("ja2", "Sound on.", ALL_JOINS.map(([c, t], i) => JF(c, t, { after: i === 9 ? 45 : 15 }))),
  JoinsAllSlow: joinsReel("ja3", "Slow-mo clicks.", ALL_JOINS.slice(0, 8).map(([c, t], i) => JF(c, t, { slow: true, after: i === 7 ? 45 : 15 }))),
  JoinsAllBw: joinsReel("ja5", "Just add some colour.", ALL_JOINS.map(([c, t], i) => JF(c, t, { bw: true, after: i === 9 ? 45 : 15 }))),
};

// ---- Batch 27: "process vs result" / "wait for the result": a labelled process run, then the full join as the reveal ----
const PVR = (music: string, hook: string, cuts0: Cut3[], snap: Sc, reveal: string) => {
  const cuts = dd(cuts0);
  const scenes: Sc[] = cuts.map(([clip, st, rate, d = 30]) => ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.03, 1.09] }] as V }));
  const cfg = mk(music, [...scenes, snap]);
  const proc = scenes.reduce((a, x) => a + x.d, 0);
  return { ...cfg, captions: [
    { kind: "words", from: 0, dur: proc, top: 220, size: 84, words: [{ t: hook, at: 4, box: true }] },
    { kind: "words", from: 0, dur: proc, top: 1500, size: 110, words: [{ t: "PROCESS", at: 10, pink: true }] },
    { kind: "words", from: proc, dur: cfg.duration - proc, top: 1500, size: 110, words: [{ t: "RESULT", at: 0, pink: true }] },
    { kind: "words", from: cfg.duration - 60, dur: 60, top: 220, size: 92, words: [{ t: reveal, at: 6, box: true }] },
  ] };
};
const TH_PROC: Cut3[] = [["t_long", 70, 2.5], ["t_load", 4, 1.6], ["t_blue1", 3, 3], ["t_blue2", 3, 3], ["t_bluepull", 3, 1.5], ["t_sup3", 1, 2], ["th_p2", 4, 3], ["th_p4", 2, 3], ["t_purplepull", 5, 1.6], ["t_fit", 7, 1.6], ["t_steel1", 1, 1.2]];
const TH_SNAP = AT("th_join", 5.2, 120, 50, 1, [1.02, 1.08]);

export const batch27: Record<string, ReelConfig> = {
  PvrPumba: PVR("pv1", "Process vs result.", PU_PROC, PU_SNAP, "Worth the wait."),
  PvrSwane: PVR("pv2", "Wait for the result…", SE_PROC, SE_SNAP, "Two dogs, one bowl."),
  PvrBruno: PVR("pv3", "Process vs result.", BR_PROC, BR_SNAP, "Bruno approved."),
  PvrTheo: PVR("pv4", "Wait for the result…", TH_PROC, TH_SNAP, "Hello, Theo."),
};

// ---- Batch 28: voiced process / 3D printing reels (Kokoro am_onyx) and "a new bowl every day of the week" ----
// VX: one voice line per scene; several shots can sit under one line
const VX = (d: number, shots: Cut3[], vo: string, a: string, b?: string, o: any = {}) => {
  const each = Math.round(d / shots.length);
  return { d, v: shots.map(([clip, st, rate], i) => [clip, { startFrom: Math.round(st * 30), rate, dur: i === shots.length - 1 ? d - each * i : each, zoom: [1.02, 1.08] }]) as V[], c: L("x", null, a, b, { size: 84, bAt: 22, ...o }), vo } as Sc;
};
const VJ = (snap: Sc, vo: string, a: string, b?: string, o: any = {}) => ({ ...snap, c: L("x", null, a, b, { size: 92, bAt: 20, ...o }), vo } as Sc);
const DAY = (clip: string, st: number, rate: number, day: string, vo: string, d = 30) =>
  ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.04, 1.1] }] as V, c: { kind: "words", top: 300, size: 150, words: [{ t: day, at: 0, pink: true }] }, vo } as Sc);

export const batch28: Record<string, ReelConfig> = {
  VoicePumba: mk("v5a", [
    VX(75, [["pu_9403", 0.5, 1]], "v5a_vo1", "This is how we make", "one dog bowl."),
    VX(75, [["pu_9405", 1, 1]], "v5a_vo2", "It starts with", "a spool of filament."),
    VX(105, [["pu_9406", 10, 4], ["pu_9433", 3, 4]], "v5a_vo3", "About 700 layers.", undefined, { bAt: 0 }),
    VX(75, [["pu_9427", 2, 4]], "v5a_vo4", "6-7 hours", "for each half."),
    VX(60, [["pu_9430", 2, 1.4]], "v5a_vo5", "Off the bed", "by hand."),
    VX(60, [["pu_6156", 1, 1.2]], "v5a_vo6", "Steel bowls in."),
    VJ(AT("pu_6158", 5.8, 90, 60, 1.5, [1.02, 1.08]), "v5a_vo7", "Two halves.", "One click.", { bAt: 30 }),
    VX(75, [["pu_6160", 0.5, 0.8]], "v5a_vo8", "Pumba's bowl", "is ready."),
  ]),
  VoiceThreeThings: mk("v5b", [
    VX(105, [["se_9452", 20, 4]], "v5b_vo1", "3 things nobody tells you", "about 3D printing.", { bAt: 30 }),
    VX(120, [["se_9455", 2, 4], ["se_9493", 4, 4]], "v5b_vo2", "1. It's slow.", "6-12 hours per bowl.", { bAt: 40 }),
    VX(105, [["se_9494", 1, 1.2], ["se_6134", 2, 1.4]], "v5b_vo3", "2. About", "700 layers.", { bAt: 30 }),
    VJ(AT("se_6169", 3.9, 150, 75, 1, [1.02, 1.08]), "v5b_vo4", "3. The best part", "lasts one second.", { bAt: 30 }),
  ]),
  VoiceBruno: mk("v5c", [
    VX(90, [["br_9588", 0.1, 0.7]], "v5c_vo1", "POV: you ordered a bowl", "with your dog's name.", { bAt: 30 }),
    VX(60, [["br_9504", 4, 3]], "v5c_vo2", "Filament in."),
    VX(60, [["br_6185", 0, 0.8]], "v5c_vo3", "The printer works", "all night."),
    VX(75, [["br_6183", 1.2, 1.2]], "v5c_vo4", "Off the bed", "by hand."),
    VX(60, [["br_9593", 0.3, 1.6]], "v5c_vo5", "Steel bowls in."),
    VJ(AT("br_9574", 0.95, 90, 57, 0.5, [1.02, 1.08]), "v5c_vo6", "Then the halves", "click together.", { bAt: 30 }),
    VX(60, [["br_9587", 0.2, 1]], "v5c_vo7", "Bruno's bowl,", "done."),
  ]),
  VoiceWhatIs: mk("v5d", [
    VX(75, [["print_close", 1, 1]], "v5d_vo1", "What is 3D printing,", "really?"),
    VX(90, [["m_cyan_print", 0, 1]], "v5d_vo2", "A hot nozzle melts", "a thin plastic thread."),
    VX(75, [["th_p3", 1, 2]], "v5d_vo3", "One layer", "at a time."),
    VX(75, [["t_blue1", 3, 4], ["th_p2", 4, 4]], "v5d_vo4", "Layer on layer,", "for hours."),
    VX(75, [["print_blue", 1, 2], ["p_sup_blue", 2, 2]], "v5d_vo5", "Until it becomes", "a real bowl."),
    VJ(AT("k_blue", 3.17, 105, 60, 1, [1.02, 1.08]), "v5d_vo6", "Designed in Barcelona.", "Printed for your dog.", { bAt: 40, size: 80 }),
  ]),
  WeekDays: mk("wk1", [
    VX(90, [["t_purplepull", 4, 1.6]], "wk_vo1", "Every day, a new bowl", "comes off our printer.", { bAt: 30 }),
    DAY("r_olive", 2, 1.8, "MONDAY", "wk_vo2"),
    DAY("t_bluepull", 2, 1.6, "TUESDAY", "wk_vo3"),
    DAY("br_6183", 1.2, 1.4, "WEDNESDAY", "wk_vo4"),
    DAY("p_mint_remove", 1, 1.6, "THURSDAY", "wk_vo5"),
    DAY("r_nellie", 2, 1.6, "FRIDAY", "wk_vo6"),
    DAY("p_yellow_remove", 4, 1.6, "SATURDAY", "wk_vo7"),
    DAY("r_grey", 1.6, 1.4, "SUNDAY?", "wk_vo8", 45),
    { ...DAY("p_terra_peel", 1, 2, "", "wk_vo9", 75), c: L("x", null, "We print", "one more.", { size: 110, bAt: 12 }) },
  ]),
};

// ---- Batch 29: horizontal (1920×1080) joins for Patreon / YouTube. hz_* clips are 4:3 windows cut around the bowl from the 4K originals
// (same timing as the vertical clips); fit "blur" puts the window in the middle over a blurred copy of itself. ----
const HJ = (clip: string, snapSec: number, o: { lead?: number; rate?: number; after?: number; label?: string; bw?: boolean } = {}) => {
  const lead = Math.min(snapSec, o.lead ?? 1.2), rate = o.rate ?? Math.max(1, (lead * 30) / 15), pre = Math.round((lead * 30) / rate), after = o.after ?? 15, bw = !!o.bw;
  const v: V[] = [[`hz_${clip}`, { startFrom: Math.round((snapSec - lead) * 30), rate, dur: pre, fit: "blur", bw, snapAt: bw ? 999 : undefined, zoom: [1, 1.03] }],
    [`hz_${clip}`, { startFrom: Math.round(snapSec * 30), rate: 1, dur: after, fit: "blur", bw, snapAt: 0, zoom: [1.03, 1.06] }]];
  return { d: pre + after, v, c: o.label ? { kind: "words", top: 50, size: 84, words: [{ t: o.label, at: pre, pink: true }] } : undefined } as Sc;
};
const hzHook = (t: string, dur: number) => ({ kind: "words", from: 0, dur, top: 50, size: 72, words: [{ t, at: 0, box: true }] });
const hzReel = (music: string, hookText: string | null, scenes: Sc[], hookDur?: number) => {
  const cfg = mk(music, scenes);
  return { ...cfg, captions: hookText ? [hzHook(hookText, hookDur ?? scenes[0].d), ...cfg.captions] : cfg.captions };
};
export const batch29: Record<string, ReelConfig> = {
  HzJoinsNames: hzReel("hz1", null, ALL_JOINS.map(([c, t, name], i) => HJ(c, t, { label: name, after: i === 9 ? 60 : 30 }))),
  HzJoinsBw: hzReel("hz2", "Just add some colour.", ALL_JOINS.map(([c, t], i) => HJ(c, t, { bw: true, after: i === 9 ? 45 : 15 })), 30),
  // real speed, whole join, no music: just the clicks
  HzJoinsAsmr: hzReel("hz3", "Sound on.", ALL_JOINS.map(([c, t], i) => HJ(c, t, { lead: 2, rate: 1, after: i === 9 ? 60 : 36 })), 45),
  // ~45 s for YouTube: every join at real speed with the dog's name, then all ten again at full speed
  HzJoinsLong: hzReel("hz4", "Every bowl. Every click.", [
    ...[ALL_JOINS[1], ALL_JOINS[0], ...ALL_JOINS.slice(2)].map(([c, t, name]) => HJ(c, t, { lead: 2, rate: 1, after: 45, label: name })), // Pumba first: its 2 s lead fits the hook
    ...ALL_JOINS.map(([c, t], i) => HJ(c, t, { after: i === 9 ? 75 : 15 })),
  ], 60),
};

// ---- Batch 30: formats from the reels that did well (примеры/удачные): one quiet line of serif text, script accent words,
// BEFORE / AFTER, "if this is your vibe", "me when I'm…", "POV: my morning routine", and the weekdays read slowly by one deep voice ----
type Shot = [string, number, number, number, any?]; // clip, start (s), rate, frames, extra cut options
const shots = (list: Shot[]): Sc[] => list.map(([clip, st, rate, d, o = {}]) => ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.07], ...o }] as V }));
const chic = (from: number, dur: number, top: number, words: any[], size = 72) => ({ kind: "chic", from, dur, top, size, words });
const W1 = (t: string, at = 4, f?: string, br?: boolean) => ({ t, at, f, br });
const reel = (music: string, list: (Shot | Sc)[], captions: any[]) => {
  const cfg = mk(music, list.flatMap((x) => (Array.isArray(x) ? shots([x]) : [x])));
  return { ...cfg, captions };
};
// BEFORE (first half) / AFTER (second half), 4 s each
const beforeAfter = (music: string, before: Shot, after: Shot, words: [any[], any[]], top = 330) =>
  reel(music, [before, after], [chic(0, before[3], top, words[0], 120), chic(before[3], after[3], top, words[1], 120)]);
const ME = (mood: string) => [W1("me when I'm", 2), W1(mood + ":", 8, "italic")];

export const batch30: Record<string, ReelConfig> = {
  // pumpkin: the new candy shot and the orange spool going into the printer
  PkBeforeAfter: beforeAfter("pa1", ["pk_9371", 0.5, 1, 120], ["pk_9572", 0, 0.9, 120], [[W1("BEFORE", 0, "bold")], [W1("AFTER", 0, "bold")]]),
  PkTrickOrTreat: reel("pa2", [
    ["pk_9572", 0, 1, 60], ["pk_9600", 1, 3, 24], ["pk_9600", 13, 3, 27], ["pk_9600", 36, 5, 27], ["pk_9360", 2, 8, 36], ["pk_9366", 4, 1.4, 33], ["pk_9572", 2.5, 0.8, 105],
  ], [
    chic(0, 60, 300, [W1("trick", 2, "script"), W1("or", 10), W1("treat?", 18, "script")]),
    chic(60, 147, 300, [W1("so we printed", 2), W1("the candy bowl", 10, "italic", true)]),
    chic(207, 105, 300, [W1("treat.", 2, "script", true)], 90),
  ]),
  PkPovOctober: reel("pa3", [
    ["pk_9600", 5.5, 2, 36], ["pk_9600", 17, 1.5, 33], ["pk_9600", 44, 3, 30], ["pk_9361", 1, 4, 36], ["pk_9367", 4, 1.5, 36], ["pk_9368", 1, 1, 39], ["pk_9572", 0, 1, 60],
  ], [chic(0, 270, 330, [W1("POV:", 2), W1("October", 2, "script"), W1("in our tiny studio", 2, undefined, true)], 64)]),

  // Pumba, Swane & Eddy, Bruno: a different format each
  BaPumba: beforeAfter("pa4", ["pu_9418", 0.3, 4, 120], ["pu_6160", 0.3, 1, 120], [[W1("BEFORE", 0, "bold")], [W1("AFTER", 0, "bold")]]),
  BaSwane: beforeAfter("pa5", ["se_9451", 0.3, 1, 120], ["se_6177", 0.3, 1, 120], [[W1("before", 0, "script")], [W1("after", 0, "script")]], 300),
  BaBruno: beforeAfter("pa6", ["br_9504", 6, 2, 120], ["br_9574", 1.3, 0.8, 120], [[W1("Process. Vs...?", 0, "bold")], [W1("Result.", 0, "bold")]], 300),
  VibeThree: reel("pa7", [["pu_6160", 0.5, 1, 75], ["se_6177", 0.5, 1, 60], ["br_9574", 1.3, 1, 60], ["se_6144", 0.3, 0.8, 90]], [
    chic(0, 75, 430, [W1("If this is your", 4), W1("vibe", 10, "script")], 66),
    chic(75, 60, 430, [W1("or this", 2)], 66),
    chic(135, 60, 430, [W1("or this", 2)], 66),
    chic(195, 90, 430, [W1("then you're in", 2), W1("the right place", 10, "italic", true)], 66),
  ]),
  MoneyBruno: reel("pa8", [["br_6183", 1.2, 1.3, 60], ["br_9593", 0.3, 1.6, 45], ["br_9586", 0.5, 1, 45], AT("br_9574", 0.95, 105, 19, 1, [1.02, 1.07])], [
    chic(0, 255, 240, [W1("money", 5), W1("can't", 20), W1("buy", 35, undefined, true), W1("happiness", 50, "italic"),
      W1("but", 80, undefined, true), W1("it", 92), W1("can", 104), W1("buy", 116, undefined, true), W1("you", 128), W1("this", 169, "script")], 84),
  ]),
  MeWhenThree: reel("pa9", [["se_9493", 4, 4, 60], ["pu_9406", 10, 3, 60], ["br_6185", 0, 1.2, 60], ["se_9457", 2, 2, 60], AT("pu_6158", 5.8, 90, 50, 1, [1.02, 1.07])], [
    chic(0, 60, 300, ME("sad")), chic(60, 60, 300, ME("tired")), chic(120, 60, 300, ME("stressed")), chic(180, 60, 300, ME("burnt out")), chic(240, 90, 300, ME("happy")),
  ]),
  MorningThree: reel("pa10", [["pu_9430", 2, 1.4, 45], ["br_6183", 1.2, 1.4, 45], ["se_6134", 2, 1.4, 45], ["pu_9450", 4, 1.6, 45], ["p_mint_remove", 1, 1.6, 45], ["se_9461", 0.3, 1, 45]], [
    chic(0, 270, 330, [W1("POV:", 2), W1("my morning routine", 2, "italic")], 64),
  ]),
  // like the weekdays reel that did well, but upbeat: a lively voice over music, script day names, one part off the printer per day, Sunday the whole bowl clicks
  DaysVoice: reel("pa11", [
    ...([["pu_9430", 2, 1.2], ["br_6185", 1, 1.2], ["se_6135", 3, 1.2], ["pk_9366", 4, 1.2], ["t_purplepull", 5, 1.4], ["pu_9450", 4, 1.4]] as [string, number, number][])
      .map(([c, st, r], i) => ({ ...shots([[c, st, r, 36]])[0], vo: `dv_vo${i + 1}` })),
    { ...AT("pu_6158", 5.8, 84, 40, 1, [1.02, 1.07]), vo: "dv_vo7" },
  ], ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d, i) => chic(i * 36, i === 6 ? 84 : 36, i === 6 ? 520 : 760, [W1(d, 0, "script")], 120))),
};

// ---- Batch 31: the pink honeycomb basket with a name, five different styles ----
export const batch31: Record<string, ReelConfig> = {
  HcBeforeAfter: beforeAfter("hc1", ["hc_9669", 6, 3, 120], ["hc_9713", 0, 1, 120], [[W1("BEFORE", 0, "bold")], [W1("AFTER", 0, "bold")]], 260),
  // game: the pattern so close it's unreadable, then zoom out to the basket
  HcGuess: reel("hc2", [
    ["hc_9700", 0.3, 0.6, 75, { zoom: [3, 2.6], origin: "62% 42%" }], ["hc_9700", 2.8, 1, 36, { zoom: [2.6, 1] }], ["hc_9713", 2, 1, 105],
  ], [
    chic(0, 111, 300, [W1("Guess what", 2), W1("we printed?", 8, "italic", true)], 84),
    chic(111, 105, 300, [W1("a", 2), W1("honeycomb", 6, "script"), W1("basket", 12, undefined, true)], 84),
  ]),
  VoiceHoneycomb: mk("hc3", [
    VX(90, [["hc_9669", 0.5, 1]], "hc_vo1", "We tried", "something new."),
    VX(90, [["hc_9669", 8, 3]], "hc_vo2", "A basket made of", "tiny hexagons."),
    VX(105, [["hc_9699", 4.5, 1.2]], "hc_vo3", "Printed", "in one piece."),
    VX(90, [["hc_9700", 0, 1]], "hc_vo4", "With a name", "on the front."),
    VX(105, [["hc_9716", 6.5, 1]], "hc_vo5", "What would you", "keep in it?"),
  ]),
  HcNameOnEverything: reel("hc4", [["hc_9714", 0.5, 1, 75], ["hc_9700", 1, 1, 75], ["hc_9713", 1.5, 1, 120]], [
    chic(0, 270, 210, [W1("kinda", 4), W1("chic", 10, "script"), W1("to have your name", 18, undefined, true), W1("on everything", 26, "italic", true)], 76),
  ]),
  HcHexagons: reel("hc5", [["hc_9669", 0, 1, 75], ["hc_9669", 6, 2, 90], ["hc_9699", 4.5, 1.2, 105], ["hc_9716", 1, 1, 75]], [
    chic(0, 165, 300, [W1("hexagon", 8, "script"), W1("by", 20), W1("hexagon", 32, "script", true)], 84),
    chic(270, 75, 300, [W1("done.", 2, "italic")], 84),
  ]),
};

// ---- Batch 32: one phrase per video (the user's list), each on its own footage: one bowl's process, another's, or several together ----
// two-line caption: serif + italic (chic) or the Playfair look with the pink accent (classic)
const two = (from: number, dur: number, a: string, b: string, o: { classic?: boolean; top?: number; size?: number; bAt?: number } = {}) =>
  o.classic ? { ...L("x", null, a, b, { size: o.size ?? 92, bAt: o.bAt ?? 24 }), top: o.top ?? 280, from, dur }
    : chic(from, dur, o.top ?? 300, [W1(a, 4), W1(b, o.bAt ?? 22, "italic", true)], o.size ?? 80);
const one = (from: number, dur: number, t: string, f = "serif", top = 300, size = 80) => chic(from, dur, top, [W1(t, 4, f)], size);
const total = (list: Shot[]) => list.reduce((a, x) => a + x[3], 0);
// voiced: one line per scene, the caption repeats the line
const said = (music: string, list: (Shot & { 5?: string })[], lines: [string, string?, any?][], vo: string) => {
  const cfg = mk(music, list.map(([clip, st, rate, d, o = {}], i) => ({ d, v: [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.07], ...o }] as V, vo: lines[i] ? `${vo}${i + 1}` : undefined })));
  let f = 0;
  const captions = list.map((x, i) => { const c = lines[i] ? chic(f, x[3], 300, [W1(lines[i][0], 4, lines[i][2]?.f), ...(lines[i][1] ? [W1(lines[i][1]!, 16, "italic", true)] : [])], lines[i][2]?.size ?? 80) : null; f += x[3]; return c; }).filter(Boolean);
  return { ...cfg, vo: cfg.vo.filter((v) => v.file), captions };
};
const S1: Shot[] = [["th_p4", 0, 2, 75], ["t_blue1", 1, 3, 60], ["t_purplepull", 5, 1.5, 45]];
const ASMR: Shot[] = [["as_6831", 2.4, 1, 96], ["as_4268", 5.6, 1, 60], ["as_7051", 3.8, 1, 78], ["as_7673", 9.8, 1, 54], ["as_8171", 6.6, 1, 60]];
const DAYS2: Shot[] = [["print_close", 0.5, 1, 45], ["print_green", 0.5, 1, 45], ["print_mint", 2, 2, 45], ["t_blue1", 4, 3, 45], ["pu_9427", 3, 4, 45], ["se_9455", 4, 4, 45], ["dog", 0.3, 1, 90]];

export const batch32: Record<string, ReelConfig> = {
  // 3D printing and the process
  F2Hair: reel("f2a", [...S1, AT("th_join", 5.2, 90, 45, 1, [1.02, 1.07])], [two(0, total(S1), "It starts as a line", "thinner than a hair.")]),
  F2Layers700: reel("f2b", [["pu_9427", 0, 6, 90], ["pu_9433", 2, 6, 75], ["pu_6160", 0.3, 1, 75]], [two(0, 240, "700 layers.", "Zero shortcuts.", { classic: true })]),
  F2Layer1: reel("f2c", [["print_mint", 0, 2, 90], ["p_mint_remove", 1, 1.4, 60], ["n_mint2", 0.3, 1, 75]], [chic(0, 225, 300, [W1("Layer 1", 4, "script"), W1("decides everything.", 20, "italic", true)], 84)]),
  F2Worrying: reel("f2d", [["th_p3", 0, 3, 105, { bw: true, snapAt: 999 }], ["r_olive", 2, 1.5, 105]], [
    one(0, 105, "11:47 pm", "serif", 260, 64), two(0, 105, "The printer", "does the work.", { top: 360 }),
    one(105, 105, "7:02 am", "serif", 260, 64), two(105, 105, "We do", "the worrying.", { top: 360 }),
  ]),
  F2Slow: reel("f2e", [["print_blue", 0.5, 0.5, 75], ["print_mint", 5, 0.5, 75], ["print_green", 0.5, 0.6, 75]], [chic(0, 225, 300, [W1("Slow", 4, "script"), W1("is the whole point.", 18, "italic", true)], 84)]),
  F2WatchClick: (() => { const sc = [JF("k_green", 1.43, { after: 30 }), JF("k_bp2", 1.38, { after: 30 }), JF("b_terra_asm", 3.45, { after: 60 })];
    const cfg = mk("f2f", sc); return { ...cfg, captions: [hook("Watch it click.", cfg.duration), ...cfg.captions] }; })(),
  F2SpoolSupper: reel("f2g", [["spool", 0.3, 1, 60], ["print_mint", 2, 4, 45], ["bowl_mint", 1, 1.2, 45], ["dog", 0.3, 1, 90]], [two(0, 240, "From spool", "to supper.")]),
  F2Patience: reel("f2h", [["se_9455", 2, 6, 75], ["se_9493", 4, 6, 60], ["se_6134", 2, 1.4, 60], ["se_6177", 0.3, 1, 75]], [
    two(0, 135, "It's not magic.", "", { classic: true }), two(135, 135, "It's 6-12 hours", "of patience.", { classic: true, bAt: 10 })]),
  // real sound of each part coming off the plate (pa_asmr.wav is cut from the same takes)
  F2BestSound: reel("f2i", ASMR, [two(0, total(ASMR), "The best sound", "in the studio.", { top: 250 })]),
  F2Hexagons: reel("f2j", [["hc_9715", 0.2, 1, 60], ["hc_9713", 3, 1, 75], ["hc_9700", 4, 1, 60]], [two(0, 195, "Hexagons,", "because why not.", { classic: true })]),
  F2Halves: reel("f2k", [["peel", 1, 1.5, 45], ["r_nellie", 2, 1.6, 45], AT("k_orange", 1.57, 105, 45, 1, [1.02, 1.07])], [two(0, 90, "Printed in halves.", ""), one(90, 105, "Finished as one.", "italic")]),
  F2NotEvery: reel("f2l", [["fail", 0, 0.75, 170]], [two(0, 170, "Not every print", "makes it.", { bAt: 40 })]),
  F2Lessons: reel("f2m", [["fail", 0, 1, 135, { zoom: [1.35, 1.05], origin: "50% 70%", bw: true, snapAt: 999 }]], [two(0, 135, "Some prints", "are lessons.", { classic: true })]),
  // STL files
  F2NeedFile: reel("f2n", [["k_bp", 4, 1, 75], ["p_cad_blue", 1, 1, 75], ["print_blue2", 0.5, 1, 60]], [two(0, 75, "You don't need our bowl.", "", { classic: true, size: 80 }), two(75, 135, "You need", "the file.", { classic: true })]),
  F2YourColors: reel("f2o", [["n_orange", 0.3, 1, 60], ["n_blue", 0.3, 1, 60], ["n_amy_rot", 0.3, 1, 90]], [two(0, 210, "Same file.", "Your colors.")]),
  F2HundredNames: reel("f2p", [["n_nellie", 1, 1, 45], ["name", 0.5, 1, 45], ["n_nugget_wb", 0.3, 1, 45], ["se_6144", 1.5, 1, 45], ["pu_6160", 3, 1, 60]], [two(0, 240, "One file.", "A hundred dogs' names.", { classic: true, size: 84 })]),
  F2Countries: reel("f2q", [["mp_9372", 1, 1, 75], ["w_8840", 3, 1, 60], ["w_8841", 1, 1, 75]], [two(0, 210, "Designed once.", "Printed in 18 countries.", { size: 76 })]),
  // commercial licence
  F2YourShop: reel("f2r", [["p_lineup", 0.3, 1, 90], ["c_pyr", 0.2, 1, 45], ["b_yp", 1, 1, 60]], [two(0, 195, "Your shop, your price,", "our design.", { classic: true, size: 84 })]),
  // small business
  F2Spaniel: reel("f2s", [["w_8791", 0.5, 1.5, 75], ["d_studio", 0.3, 1, 60], ["w_8794", 1, 1.5, 60]], [
    chic(0, 195, 260, [W1("Two printers.", 4), W1("One cocker spaniel.", 60, "italic", true), W1("A studio in Barcelona.", 120, undefined, true)], 72)]),
  F2Cities: reel("f2t", [["w_8810", 0.5, 1, 75], ["mp_9378", 1, 1, 75], ["w_8800", 0.5, 1, 45]], [chic(0, 195, 300, [W1("Since June 1:", 4), W1("42 cities.", 20, "script", true)], 84)]),
  F2EveryStar: reel("f2u", [["mp_9376", 0.3, 1, 75], ["w_8839", 3, 1, 45], ["d_sofa", 0.5, 1, 75]], [two(0, 120, "Every star is a dog somewhere", "with a new bowl.", { size: 70 }), one(120, 75, "like her.", "italic", 260)]),
  F2TinyBig: reel("f2v", [["w_8803", 0, 3, 120], ["w_8789", 1, 1, 60]], [two(0, 180, "Tiny studio.", "Big map.", { classic: true })]),
  F2FourPaws: reel("f2w", [["dog", 0, 1, 165]], [two(0, 165, "Our quality control", "has four paws.", { top: 240 })]),
  F2EveryPrint: reel("f2x", [["r_grey", 1.5, 1.4, 40], ["p_yellow_remove", 4, 1.6, 40], ["p_terra_peel", 1, 2, 40], ["r_greydiag", 2, 1.5, 40], ["p_tan_peel", 2, 1.6, 50]], [two(0, 210, "Small business means", "you see every print.", { size: 74 })]),
  F2Night: reel("f2y", [["th_p2", 1, 3, 75, { bw: true, snapAt: 999 }], ["n_pack", 4, 2, 60], ["box", 0, 1, 45]], [two(0, 75, "Built at night.", "", { classic: true }), two(75, 105, "Shipped", "in the morning.", { classic: true })]),
  F2Crowded: reel("f2z", [["mp_9372", 0, 1, 150, { zoom: [1, 1.6], origin: "40% 35%" }], ["w_8801", 1, 1, 60]], [two(0, 210, "The map is", "getting crowded.")]),
  // voiced, in the formats that did well
  VoiceProcessResult: said("f3a", [["n_green_wb", 0.3, 1, 105], ["k_green2", 0.5, 1, 105]], [["Process.", undefined, { f: "bold", size: 100 }], ["Result.", undefined, { f: "bold", size: 100 }]], "f3a_vo"),
  VoiceVibe: said("f3b", [["pk_9368", 1, 1, 75], ["hc_9713", 2, 1, 60], ["k_bp", 0.5, 1, 105]], [["If this is your vibe..."], ["or this..."], ["then you're in", "the right place."]], "f3b_vo"),
  VoiceMeWhen: said("f3c", [["p_yellow_remove", 4, 1.4, 90], ["th_p3", 0, 3, 90, { bw: true, snapAt: 999 }]], [["me when the print", "finishes:"], ["me when it's", "3 a.m.:"]], "f3c_vo"),
  VoiceWeekPrint: said("f3d", DAYS2, [["Monday:", "print."], ["Tuesday:", "print."], ["Wednesday:", "print."], ["Thursday:", "print."], ["Friday:", "print."], ["Saturday:", "print."], ["Sunday:", "Amy inspects."]], "f3d_vo"),
  VoiceAddColor: said("f3e", (["c_orange", "c_blue", "c_green", "c_mint", "c_nugget"] as string[]).map((c, i) => [c, 0, 1, i === 4 ? 66 : 40, { bw: true, snapAt: 14 }] as Shot), [["Add some color."]], "f3e_vo"),
  VoiceHome: said("f3f", [["print_wide", 0.5, 1, 90], ["w_8669", 0.3, 1, 105]], [["Home is where", "the printer hums."]], "f3f_vo"),
  // Spanish
  EsCapas700: reel("f4a", [["t_blue1", 1, 5, 75], ["th_p2", 1, 5, 75], ["k_bp", 0.5, 1, 60]], [two(0, 210, "700 capas.", "Ningún atajo.", { classic: true })]),
  EsBarcelona: reel("f4b", [["w_8798", 0.3, 1, 75], ["mp_9377", 1, 1, 75]], [two(0, 150, "Diseñado en Barcelona.", "Impreso en todo el mundo.", { size: 72 })]),
  EsImpresora: reel("f4c", [["print_wide", 0.5, 1, 60], ["p_cad_green", 1, 1, 60], ["print_green", 0.5, 1, 60]], [two(0, 60, "Tu impresora", "está lista.", { classic: true }), two(60, 120, "¿Y tú?", "", { classic: true })]),
};

// ---- Batch 33: trend formats from the user's list: "what you see vs", "the tool / the fuel", "tell me … without telling me", POV,
// expectation vs reality, unpopular opinion, "this is your sign", split-screen "yes… but", "how to catch", a day in the life ----
const low = (from: number, dur: number, t: string) => chic(from, dur, 1330, [W1(t, 2, "italic")], 120); // the "POV: when your dog is your inspiration" look
const persist = (dur: number, a: string, b: string, top = 260, size = 74) => chic(0, dur, top, [W1(a, 4), W1(b, 16, "italic", true)], size);
// split screen: top and bottom run their own shot lists at the same time
const splitReel = (music: string, top: Shot[], bottom: Shot[], captions: any[]) => {
  const cuts: any[] = [];
  for (const [half, list] of [["top", top], ["bottom", bottom]] as const) {
    let f = 0;
    for (const [clip, st, rate, d, o = {}] of list) {
      const len = LEN[clip], fit = len ? Math.max(0.3, Math.min(rate, (len - st - 0.08) / (d / 30))) : rate;
      cuts.push({ clip, from: f, dur: d, startFrom: Math.round(st * 30), rate: fit, zoom: [1.02, 1.06], split: half, window: { pos: "50% 78%" }, ...o }); // the bowl sits low in most takes
      f += d;
    }
  }
  return { music, duration: total(top), cuts, captions, vo: [] } as ReelConfig;
};
const SEE: Shot[] = [["pu_9406", 10, 4, 30], ["pu_9418", 0.5, 6, 40], ["pu_9427", 1, 6, 40], ["pu_9433", 2, 6, 40], ["pu_9430", 2, 1.4, 40]];

export const batch33: Record<string, ReelConfig> = {
  F3SeeVs700: reel("g1", [["pu_6160", 0.3, 1, 75], ...SEE, AT("pu_6158", 5.8, 75, 40, 1, [1.02, 1.07])], [
    one(0, 75, "what you see", "italic", 300, 88), chic(75, 265, 300, [W1("vs. what took", 2), W1("700 layers", 8, "script", true)], 88)]),
  F3ToolInspWork: reel("g2", [["print_close", 0.5, 1, 50], ["d_sofa", 1, 1, 50], AT("k_orange", 1.57, 70, 30, 1, [1.02, 1.07])], [
    low(0, 50, "the tool."), low(50, 50, "the inspiration."), low(100, 70, "the work.")]),
  F3ToolFuel: reel("g3", [["print_wide", 0.5, 1, 45], ["b_coffee", 0, 1, 36], ["d_studio", 0.3, 1, 45], ["n_amy_hands", 0.3, 1, 60]], [
    low(0, 45, "the tool."), low(45, 36, "the fuel."), low(81, 45, "the inspiration."), low(126, 60, "the work.")]),
  F3TellStudio: reel("g4", [["mp_9376", 0.3, 1, 45], ["b_spools", 0, 1, 45], ["fail", 2, 1, 45], ["w_8669", 0.3, 1, 75]], [
    persist(210, "tell me you run a 3D print studio", "without telling me", 250, 66)]),
  F3TellSpoiled: reel("g5", [["name", 0.5, 1, 50], ["n_amy_rot", 0.3, 1, 45], ["sky", 0.5, 1, 45], ["d_laptop", 0.3, 1, 75]], [
    persist(215, "tell me your dog is spoiled", "without telling me", 250, 66)]),
  F3PovCheck: reel("g6", [["p_yellow_remove", 1, 1.2, 120], ["b_yp", 0.5, 1, 60]], [persist(180, "POV: you check the printer", "after a 6-hour print", 250, 70)]),
  F3PovQC: reel("g7", [["dog", 0.3, 1, 90], ["d_studio", 0.3, 1, 60]], [persist(150, "POV: your QC inspector", "has four paws", 230, 76)]),
  F3ExpReal: reel("g8", [["n_pinkbg", 0.3, 1, 75], ["fail", 0, 1, 105]], [chic(0, 75, 280, [W1("EXPECTATION", 0, "bold")], 96), chic(75, 105, 280, [W1("REALITY", 0, "bold")], 96)]),
  F3UnpopSlow: reel("g9", [["print_green", 0.5, 0.5, 75], ["t_close", 0.2, 0.8, 75], ["print_blue", 0.5, 0.5, 75]], [
    chic(0, 225, 260, [W1("unpopular opinion:", 4), W1("slow prints look better", 18, "italic", true)], 76)]),
  F3UnpopFood: reel("g10", [["k_blue", 0.5, 1, 90], ["t_steel2", 0.5, 1.2, 60], ["pu_6156", 1, 1.2, 45]], [
    chic(0, 90, 240, [W1("unpopular opinion:", 4), W1("a 3D printed bowl", 16, "italic", true), W1("doesn't need to touch food", 16, "italic", true)], 72),
    chic(90, 105, 240, [W1("that's what", 2), W1("the steel bowl is for.", 10, "italic", true)], 76)]),
  F3SignDog: reel("g11", [["print_close", 1, 1, 60], AT("k_pink", 2.55, 75, 40, 1, [1.02, 1.07]), ["d_tongue", 0.2, 1, 60]], [
    chic(0, 195, 260, [W1("this is your", 4), W1("sign", 10, "script"), W1("to print something", 22, undefined, true), W1("for your dog", 30, "italic", true)], 76)]),
  F3SignPrinter: reel("g12", [["unbox", 0.5, 1.5, 45], ["t_load", 4, 2, 45], ["print_mint", 2, 3, 45], ["r_grey", 1.5, 1.4, 60]], [
    chic(0, 195, 260, [W1("this is your", 4), W1("sign", 10, "script"), W1("to finally use", 22, undefined, true), W1("that printer", 30, "italic", true)], 76)]),
  F3YesSteel: splitReel("g13", [["print_blue2", 0.5, 1, 90], ["print_mint", 3, 2, 90]], [["t_steel1", 0.5, 1, 90], ["bowl_mint", 1, 1, 90]], [
    chic(0, 180, 110, [W1("yes, it's 3D printed.", 4, "italic")], 72), chic(0, 180, 1010, [W1("but the bowl is steel.", 30, "italic")], 72)]),
  F3YesLook: splitReel("g14", [["se_9455", 2, 6, 90], ["se_9493", 4, 6, 90]], [["se_6177", 0.3, 1, 180]], [
    chic(0, 180, 110, [W1("yes, it took 12 hours.", 4, "italic")], 72), chic(0, 180, 1010, [W1("but look at it.", 40, "italic")], 72)]),
  F3Lucky: reel("g15", [["t_load", 4, 2, 45], ["fail", 1, 1, 60], ["print_close", 0, 1, 45], ["p_tan_peel", 2, 1.6, 45]], [
    persist(195, "\u201cyou are so lucky", "to have a 3D printer\u201d", 250, 72),
    one(0, 45, "setup", "italic", 1480, 70), one(45, 60, "fail", "italic", 1480, 70), one(105, 45, "again", "italic", 1480, 70), one(150, 45, "finally", "italic", 1480, 70)]),
  // the pull at the end plays its real sound (g16.wav: music, then the take's own audio)
  F3Catch: reel("g16", [["unbox", 3, 1.2, 60], ["print_mint", 0, 1.5, 60], ["as_6831", 2.4, 1, 96]], [
    persist(216, "how to catch", "a 3D printing person:", 250, 80),
    one(0, 60, "a new spool", "italic", 1480, 66), one(60, 60, "a fresh first layer", "italic", 1480, 66), one(120, 96, "this sound", "italic", 1480, 66)]),
  F3AmyQC: reel("g17", [["d_treat", 3, 1, 75], ["dog2", 0, 1, 90]], [two(0, 75, "some people", "call her Amy."), two(75, 90, "we call her", "quality control.")]),
  F3DayInLife: reel("g18", [["b_coffee", 0, 1, 36], ["unbox", 4, 2, 40], ["print_wide", 0.5, 1.5, 40], ["d_sofa", 1, 1, 45], ["r_olive", 2, 1.5, 45], AT("k_bp2", 1.38, 60, 30, 1, [1.02, 1.07]), ["n_pack", 4, 2, 45]], [
    persist(116, "a day in the life", "of a tiny print studio", 250, 76),
    ...([["8:00", "coffee"], ["8:15", "new spool"], ["9:00", "print"], ["13:00", "lunch break"], ["16:00", "off the printer"], ["17:00", "click"], ["18:00", "packing"]] as [string, string][])
      .map(([t, w], i) => { const at = [0, 36, 76, 116, 161, 206, 266][i], d = [36, 40, 40, 45, 45, 60, 45][i]; return chic(at, d, 1440, [W1(t, 0), W1(w, 0, "italic", true)], 70); }),
  ]),
};

// ---- Batch 34: the user's second trend list: POV, tell me without telling me, unpopular opinion, split-screen yes… but, this is your sign,
// expectation vs reality, 5 stages, red flags, "Do it anyway" (like example 528C1FFD), iykyk ----
const unpop = (dur: number, b: string, top = 260) => chic(0, dur, top, [W1("unpopular opinion:", 4), W1(b, 18, "italic", true)], 76);
const sign = (dur: number, a: string, b: string) => chic(0, dur, 260, [W1("this is your", 4), W1("sign", 10, "script"), W1(a, 22, undefined, true), W1(b, 30, "italic", true)], 72);
const bottom = (from: number, dur: number, t: string, size = 66) => one(from, dur, t, "italic", 1460, size);
const NAPS = { bw: true, snapAt: 999 };


// the user wants the pink highlight back: chic captions become the bold "words" look, accent (italic/script/bold) words on the pink block
const pinkify = (cfgs: Record<string, ReelConfig>): Record<string, ReelConfig> => Object.fromEntries(Object.entries(cfgs).map(([id, c]) => [id, {
  ...c, captions: c.captions.map((x: any) => {
    if (x.kind === "chic") return { kind: "words", from: x.from, dur: x.dur, top: x.top, size: Math.round((x.size ?? 72) * 1.2),
      words: x.words.map((w: any) => ({ t: w.t, at: w.at, br: w.br, pink: !!w.f && w.f !== "serif" })) };
    if (x.kind === "words") return { ...x, size: x.words.some((w: any) => w.box) ? Math.round((x.size ?? 70) * 1.2) : x.size, words: x.words.map((w: any) => (w.box ? { ...w, box: false, pink: true } : w)) };
    return x;
  }),
}]));
export const batch34: Record<string, ReelConfig> = pinkify({
  // POV
  P4OneMore: reel("tr1", [["b_spools", 0, 1, 45], ["p_lineup", 0.3, 1, 75], ["unbox", 3, 1.2, 60], ["print_wide", 0.5, 1, 60]], [
    persist(240, "POV: you said ‘just one more print’", "4 spools ago", 250, 64)]),
  P4At98: reel("tr2", [["print_close", 0, 0.5, 150, { zoom: [1.02, 1.3] }], ["r_grey", 1.5, 1.4, 60]], [
    persist(210, "POV: the print is at 98%", "and you're scared to breathe", 250, 68), one(0, 150, "98%", "serif", 820, 160)]),
  P4FirstLayerMovie: reel("tr3", [["print_mint", 0, 1, 150], ["n_mint_bed", 0.3, 1, 75]], [persist(225, "POV: you watch the first layer", "like it's a movie", 250, 68)]),
  // real sound of the support coming off (h4.wav: the take's own audio under quiet music)
  P4Supports: reel("tr4", [["t_sup1", 1, 1, 210]], [persist(210, "POV: the supports came off", "in one piece", 250, 72)]),
  P4WhatToday: reel("tr5", [["d_studio", 0.3, 1, 75], ["print_wide", 0.5, 1, 150]], [
    two(0, 75, "POV: someone asks", "what you did today", { top: 250, size: 70 }), one(75, 150, "you watched a printer.", "italic", 300, 84)]),
  P4TwoBabies: reel("tr6", [["th_p3", 0, 2, 90, NAPS], ["w_8669", 0.3, 1, 105, NAPS]], [
    persist(195, "POV: you're a dog owner", "AND a 3D printer owner", 250, 66), bottom(90, 105, "two babies to check at night.", 62)]),
  // tell me without telling me
  P4TellPrinter: reel("tr7", [["f_tools", 0, 1, 50], ["p_sup_cream", 1, 1, 50], ["b_spools", 0, 1, 45], ["n_jam", 0.3, 1, 60]], [
    persist(205, "tell me you own a 3D printer", "without telling me", 250, 68)]),
  P4TellSetup: reel("tr8", [["j_amy_table", 0.3, 1, 60], ["n_amy_hands", 0.3, 1, 60], ["dog2", 0, 1, 90]], [
    persist(210, "tell me your dog has a better setup than you", "without telling me", 250, 62)]),
  // unpopular opinion
  P4UnpopFirstLayer: reel("tr9", [["print_green", 0.5, 0.6, 105], ["p_mint_remove", 1, 1.4, 60], ["n_mint", 0.3, 1, 60]], [unpop(225, "the first layer is the best part")]),
  P4UnpopTherapy: reel("tr10", [["p_sup_grey", 1, 1.2, 105], ["p_sup_blue", 1, 1.2, 105]], [
    chic(0, 210, 260, [W1("unpopular opinion:", 4), W1("removing supports", 18, "italic", true), W1("is cheaper than therapy", 18, "italic", true)], 74)]),
  P4UnpopFast: reel("tr11", [["print_blue", 0.5, 0.5, 90], ["p_blue_final", 0.5, 1, 90]], [chic(0, 180, 250, [W1("unpopular opinion:", 4), W1("a fast print", 18, "italic", true), W1("isn't always a good print", 18, "italic", true)], 72)]),
  // yes… but, split screen
  P4YesCar: splitReel("tr12", [["print_wide", 0.5, 1, 90], ["print_close", 0.5, 1, 90]], [["n_trap", 0.3, 1, 90, { window: { pos: "50% 55%" } }], ["n_jam", 0.3, 1, 90, { window: { pos: "50% 60%" } }]], [
    chic(0, 180, 110, [W1("yes, I have a 3D printer.", 4, "italic")], 70), chic(0, 180, 1010, [W1("no, I can't print you a car.", 30, "italic")], 70)]),
  P4YesAgain: splitReel("tr13", [["fail", 0, 1, 135], ["print_close", 2, 1, 45]], [["print_green", 0.5, 1, 75], ["p_green_peel", 3, 1.5, 105]], [
    chic(0, 180, 110, [W1("yes, it failed.", 4, "italic")], 72), chic(0, 180, 1010, [W1("yes, I'm printing it again.", 30, "italic")], 72)]),
  P4YesPlastic: splitReel("tr14", [["print_blue2", 0.5, 1, 90], ["r_olive", 2, 1.5, 90]], [["t_steel3", 1, 1, 90], ["n_mint_bed", 1, 1, 90]], [
    chic(0, 180, 110, [W1("yes, it's plastic.", 4, "italic")], 72), chic(0, 180, 1010, [W1("no, the food never touches it.", 30, "italic")], 70)]),
  // this is your sign
  P4SignFriend: reel("tr15", [["print_blue2", 0.5, 1, 50], ["p_green_peel", 3, 1.6, 50], AT("k_orange", 1.57, 80, 40, 1, [1.02, 1.07])], [
    sign(180, "to send this to your friend", "with a 3D printer")]),
  P4SignWeekend: reel("tr16", [["f_tools", 0, 1, 60], ["hc_9716", 1, 1, 60], ["pk_9572", 0, 1, 75]], [sign(195, "to print something useful", "this weekend")]),
  // expectation vs reality, what I bought / what I got
  P4ExpHobby: reel("tr17", [["print_close", 0.5, 1, 60], ["w_8803", 0, 3, 150]], [
    two(0, 60, "expectation:", "one printer as a hobby.", { top: 260, size: 74 }), one(60, 150, "reality:", "italic", 260, 90)]),
  P4BoughtGot: reel("tr18", [["r_dark", 0, 1, 60], ["mp_9374", 0.5, 1, 120, { zoom: [1, 1.4] }]], [
    two(0, 60, "what I bought:", "a 3D printer.", { top: 260 }), two(60, 120, "what I got:", "a map full of stars.", { top: 260 })]),
  P4QuickPrint: reel("tr19", [["print_green", 0.5, 1, 60], ["se_9455", 2, 6, 75], ["se_9493", 4, 6, 60], ["se_6177", 0.3, 1, 60]], [
    chic(0, 60, 260, [W1("expectation:", 4), W1("“it's a quick print”", 14, "italic", true)], 76),
    one(60, 195, "reality:", "italic", 260, 90), { kind: "timer", from: 60, dur: 135, to: 708, top: 760, size: 170 }, one(60, 135, "hours printing", "italic", 960, 56)]),
  // lists people save
  P4FiveStages: reel("tr20", [["unbox", 3, 1.2, 45], ["print_mint", 0, 1, 50], ["w_8669", 0.3, 1, 45], ["print_close", 1, 1, 45], ["pu_6160", 0.3, 1, 75]], [
    persist(260, "the 5 stages", "of a 3D print:", 250, 76),
    ...["hope.", "first layer panic.", "pretending not to check.", "checking.", "love."].map((t, i) => bottom([0, 45, 95, 140, 185][i], [45, 50, 45, 45, 75][i], `${i + 1}. ${t}`))]),
  P4RedFlags: reel("tr21", [["p_cad_green", 1, 1, 75], ["print_green", 0.5, 0.6, 75], ["k_green2", 0.5, 1, 60]], [
    one(0, 210, "3D printing red flags:", "serif", 250, 80),
    chic(0, 75, 900, [W1("“can't you just print it?”", 6, "italic")], 72), chic(75, 75, 900, [W1("“why does it take so long?”", 6, "italic")], 72)]),
  // love, Amy
  P4LoveLanguage: reel("tr22", [["p_yellow0", 3, 1, 105], ["b_yp2", 0.5, 1, 75]], [
    chic(0, 180, 260, [W1("my love language:", 4), W1("a clean first layer", 18, "script", true)], 76)]),
  P4CantLeave: reel("tr23", [["d_balcony", 0.3, 1, 75], ["th_p1", 1, 2, 105]], [
    two(0, 75, "me explaining why", "I can't leave the house:", { top: 260, size: 72 }), two(75, 105, "the print has", "2 hours left.", { top: 260 })]),
  // like the example that did well: one small centred line per shot, "Do it anyway." on the click
  P4DoItAnyway: reel("tr24", [["b_coffee", 0, 1, 36], ["fail", 1, 1, 45], ["th_p3", 0, 2, 45, NAPS], AT("k_pink", 2.55, 90, 40, 1, [1.02, 1.07])], [
    ...["Do it tired.", "Do it with a failed print.", "Do it at 3 a.m.", "Do it anyway."].map((t, i) => chic([0, 36, 81, 126][i], [36, 45, 45, 90][i], 900, [W1(t, 0, i === 3 ? "italic" : undefined)], 64))]),
  P4Iykyk: reel("tr25", [["fail", 0, 0.8, 150, { zoom: [1.7, 1.5], origin: "50% 62%" }]], [one(0, 150, "if you know, you know.", "italic", 900, 72)]),
  P4LayerOneFails: reel("tr26", [["fail", 2, 1, 60], ["print_mint", 0, 1, 60], ["r_nellie", 2, 1.6, 45], ["n_nellie", 1, 1, 60]], [
    two(0, 225, "send this to someone", "who needs to hear:", { top: 250, size: 70 }), chic(60, 165, 1380, [W1("it's okay if layer 1 fails.", 4, "italic")], 76)]),
});

// ---- Batch 35: the hexagon model as an STL (basket with or without a name, or a dog-bowl stand; no footage of the stand yet), and the three new map takes ----
// hx_9820: the lilac one off the printer, hx_9827: the lilac "MIA" one in hand; hc_*: the pink basket from batch 31
const boxed = (from: number, dur: number, t: string, top = 160, size = 70) => ({ kind: "words", from, dur, top, size, words: [{ t, at: 0, box: true }] });
export const batch35: Record<string, ReelConfig> = pinkify({
  HxNewModel: reel("hxm1", [["hx_9820", 1, 1.3, 120], ["hx_9827", 0.3, 1, 105]], [
    chic(0, 120, 260, [W1("new model:", 4), W1("hexagons", 14, "script", true)], 84), two(120, 105, "now available", "as an STL file", { top: 260, size: 80 })]),
  // pick one: the format the user loved
  HxPinkOrLilac: splitReel("hxm3", [["hc_9714", 0.5, 1, 180, { window: { pos: "50% 45%" } }]], [["hx_9827", 0.3, 1, 180, { window: { pos: "50% 40%" } }]], [
    chic(0, 180, 110, [W1("pink", 4, "script")], 72), chic(0, 180, 1010, [W1("or lilac?", 30, "script")], 72)]),
  HxPovName: reel("hxm4", [["hc_9669", 8, 3, 60], ["hc_9699", 4.5, 1.2, 75], ["hc_9700", 0, 1, 90]], [
    persist(225, "POV: you print your dog's name", "in hexagons", 250, 68)]),
  HxStlInfo: reel("hxm5", [["hc_9669", 0, 1, 45], ["hx_9820", 5, 1.2, 60], ["hc_9713", 1, 1, 60], ["hx_9827", 3, 1, 60], ["hxp_bruno", 0.5, 1, 90]], [
    boxed(0, 45, "hexagons", 160, 90), boxed(45, 60, "one STL file", 160), boxed(105, 120, "a basket, with a name or without", 160, 60),
    boxed(225, 90, "or a stand for your dog's bowl", 160)]),
  // hxp_*: the listing's pictures (CLARA basket, BRUNO bowl stand) as slow full-screen pans; light backgrounds, so boxed captions
  HxTwoWays: reel("hxm2", [["hc_9669", 4, 3, 60], ["hxp_clara", 0, 1, 90], ["hxp_bruno", 0, 1, 105]], [
    boxed(0, 60, "one STL file, two ways:", 160), boxed(60, 90, "a basket, with a name or without", 160, 60), boxed(150, 105, "or a stand for your dog's bowl", 160)]),
  HxToysDinner: reel("hxm6", [["hx_9827", 1, 1, 60], ["hxp_clara", 0.5, 1, 75], ["hxp_bruno", 0.5, 1, 90]], [
    boxed(0, 60, "same hexagons, two jobs:", 170, 70), boxed(60, 75, "for her toys", 170, 84), boxed(135, 90, "for his dinner", 170, 84)]),
  // the formats that did well, on the hexagons
  HxProcessResult: beforeAfter("hxm7", ["hc_9669", 3, 4, 120], ["hc_9700", 0.3, 1, 120], [[W1("Process.", 0, "bold")], [W1("Result.", 0, "bold")]], 300),
  HxBeforeAfter: beforeAfter("hxm8", ["hx_9820", 0.2, 1, 105], ["hx_9827", 0.3, 1, 120], [[W1("before", 0, "script")], [W1("after", 0, "script")]], 300),
  HxNewDrop: reel("hxm9", [["hc_9669", 0.5, 1, 30], ["hc_9669", 10, 5, 30], ["hx_9820", 5, 1.4, 45], ["hc_9715", 0.5, 1, 30], ["hc_9713", 2, 1, 36], ["hx_9827", 2, 1, 69]], [
    chic(0, 240, 300, [W1("NEW", 0, "bold"), W1("MODEL", 6, "bold")], 120), chic(171, 69, 1420, [W1("STL file", 4, "italic")], 80)]),
  HxKidsOrDog: reel("hxm10", [["hc_9669", 6, 3, 60], ["hxp_clara", 0.5, 1, 90], ["hxp_bruno", 0.5, 1, 105]], [
    boxed(0, 60, "print it", 170, 84), boxed(60, 90, "for your kids", 170, 84), boxed(150, 105, "or your dog", 170, 84)]),
  // three new pins: Europe, Australia, the Americas
  MapThisWeek: reel("mq1", [["mp_0172", 1.5, 1, 75], ["mp_0173", 3, 1.2, 75], ["mp_0175", 0.5, 1, 90]], [
    boxed(0, 75, "new stars: Europe", 150, 64), boxed(75, 75, "new stars: Australia", 150, 64), boxed(150, 90, "new stars: the Americas", 150, 64)]),
  MapPovOrder: reel("mq2", [["mp_0175", 0.5, 1, 75], ["mp_0172", 1.5, 1.4, 60], ["mp_0173", 3, 1.4, 75]], [
    boxed(0, 210, "POV: every new order gets a star on our map", 150, 60)]),
});

// ---- Batch 36: every bowl we make, one per second on the beat, the dog's name on the pink block, then the lineup ----
const EVERY: [string, number, string][] = [
  ["n_amy_rot", 0.5, "Amy"], ["b_yp2", 0.5, "Theo"], ["p_blue_final", 0.5, "Bo"], ["k_orange", 3, "Nellie"], ["n_nugget_wb", 0.5, "Nugget"],
  ["n_phoebe", 0.3, "Phoebe"], ["b_terra2", 5, "Chips & Beer"], ["n_mint2", 3.5, "Jam"], ["pu_6160", 0.5, "Pumba"],
  ["se_6177", 0.5, "Swane & Eddy"], ["br_9574", 2.5, "Bruno"],
];
export const batch36: Record<string, ReelConfig> = {
  EveryBowl: mk("eb1", [
    ...EVERY.map(([clip, st, name], i) => ({ d: 30, v: [clip, { startFrom: Math.round(st * 30), zoom: [1.03, 1.08] }] as V,
      c: { kind: "words", top: 300, size: 96, words: i === 0 ? [{ t: "every bowl we make:", at: 0 }, { t: name, at: 4, pink: true, br: true }] : [{ t: name, at: 0, pink: true }] } } as Sc)),
    { d: 75, v: ["p_lineup", { startFrom: 30, zoom: [1, 1.06] }], c: { kind: "words", top: 300, size: 100, words: [{ t: "which one", at: 2 }, { t: "is yours?", at: 14, pink: true, br: true }] } },
  ]),
};

// one bowl per model, no repeats. Models that are printed in halves show their whole join (click on the cut's snapAt); the others are held.
// The hexagon stand is only a picture, left out; no "which one is yours" ending (user).
const MODELS8: Sc[] = [
  AT("k_orange", 1.57, 60, 36, 1, [1.02, 1.07]), // oval magnetic double
  { d: 40, v: ["n_mint2", { startFrom: 105, zoom: [1.03, 1.08] }] }, // Name & Paw
  AT("j_olive", 1.15, 60, 34, 1, [1.02, 1.07]), // diagonal
  AT("b_terra_asm", 3.45, 60, 36, 1, [1.02, 1.07]), // pyramid
  { d: 40, v: ["b_yp2", { startFrom: 15, zoom: [1.03, 1.08] }] }, // 3 layers
  AT("pu_6158", 5.8, 66, 40, 1, [1.02, 1.07]), // Pumba's wave
  AT("se_6169", 3.9, 66, 40, 1, [1.02, 1.07]), // Swane & Eddy's
  AT("br_9574", 0.95, 75, 28, 1, [1.02, 1.07]), // Bruno's
];
batch36.AllModels9 = mk("mdl1", MODELS8.map((sc, i) => ({ ...sc,
  c: { kind: "words", top: 300, size: 96, words: [...(i === 0 ? [{ t: "all our bowl models:", at: 0 }] : []), { t: `${i + 1} / ${MODELS8.length}`, at: i === 0 ? 4 : 0, pink: true, br: i === 0 }] } } as Sc)));


// ---- Batch 37: the kids' SKÅDIS pegboard set (sk_*). Girls only from behind (sk_0284; sk_0289 only before 3 s, a second child walks in after).
// Every reel mixes process (printing, pulls, assembly) with finished pieces in hand and on the wall. Pink highlights via pinkify. ----
const SKP: Record<string, Shot> = { // printing
  bunny: ["sk_0211", 3, 3, 36], pink: ["sk_0181", 0.5, 2, 36], lilac: ["sk_0169", 3, 2, 36], small: ["sk_0340", 2, 1.5, 36], pink2: ["sk_0180", 4, 2, 36], pinkClose: ["sk_6253", 3, 1.5, 36] };
const SKO: Record<string, Shot> = { // off the printer / assembly
  bunny: ["sk_0209", 2, 1.4, 36], drawers: ["sk_0258", 2, 1.5, 36], drawersL: ["sk_0256", 4, 1.5, 36], parts: ["sk_0324", 8, 1.5, 36],
  scallop: ["sk_0170", 6, 1.5, 36], stripes: ["sk_0326", 3, 2, 36], spool: ["sk_0278", 2, 2, 36], build: ["sk_0276", 4, 2, 36],
  lilacSmall: ["sk_6265", 4, 1.5, 36], pinkParts: ["sk_6267", 4, 1.5, 36] };
const SKD: Record<string, Shot> = { // finished, in hand
  baskets: ["sk_0188", 0.5, 1.2, 36], drawers: ["sk_0281", 3, 1, 36], drawers2: ["sk_0282", 1, 1, 36], scallop: ["sk_0171", 1, 1, 36],
  hook: ["sk_0375", 1, 1, 36], lamp: ["sk_0378", 2, 1, 36] };
const SKW: Record<string, Shot> = { // on the wall
  wall: ["sk_0221", 0.3, 1, 75], room: ["sk_0222", 0, 1, 60], bunny: ["sk_0215", 1.8, 1, 45], basket: ["sk_0213", 1, 1, 45], drawers: ["sk_0291", 1, 1, 45],
  stripes: ["sk_0328", 6, 1, 45], hook: ["sk_0380", 5, 1, 45], lamp: ["sk_0390", 1, 1, 50], lampOn: ["sk_0389", 4, 1, 60], lights: ["sk_0387", 3, 1, 45] };
const d = (x: Shot, dur: number): Shot => [x[0], x[1], x[2], dur, x[4]];
// labels at the bottom, one per group of shots
const labelled = (music: string, groups: [string, Shot[]][], head: any[] = [], size = 70) => {
  const list = groups.flatMap(([, g]) => g); let f = 0;
  const labels = groups.map(([t, g]) => { const c = bottom(f, total(g), t, size); f += total(g); return c; });
  return { list, cfg: reel(music, list, [...head.map((h) => (typeof h === "function" ? h(total(list)) : h)), ...labels]) };
};
const KIDS: Record<string, ReelConfig> = {
  SkPrinted: labelled("ks1", [["a bunny cup", [d(SKP.bunny, 30), SKW.bunny]], ["a basket", [d(SKP.pink, 30), SKW.basket]], ["tiny drawers", [d(SKO.drawers, 30), SKW.drawers]],
    ["a hook for teddies", [d(SKD.hook, 30), SKW.hook]], ["a heart lamp", [d(SKD.lamp, 30), SKW.lamp]]], [(n: number) => persist(n, "what we 3D printed", "for our kids' room", 230, 72)]).cfg,
  SkNewSet: reel("ks3", [d(SKP.pink, 30), d(SKD.baskets, 30), d(SKO.drawersL, 30), d(SKD.drawers, 30), d(SKD.lamp, 30), d(SKD.scallop, 30), d(SKD.hook, 30), SKW.wall], [
    two(0, 210, "our new STL set:", "kids' pegboard", { top: 260, size: 80 }), one(210, 75, "STL files", "italic", 260, 90)]),
  SkDad: reel("ks4", [SKO.scallop, SKO.drawers, SKO.bunny, SKO.parts, SKO.lilacSmall, SKO.drawersL, SKO.pinkParts, SKO.stripes, SKD.drawers2, SKW.wall], [
    persist(399, "POV: you're a dad of 2 girls", "and this is what you 3D print", 230, 68)]),
  SkBeforeAfter: reel("ks5", [["sk_0213", 0.2, 0.2, 90], SKW.wall, d(SKW.stripes, 40), d(SKW.hook, 40), ["sk_0432", 2, 1.5, 45], d(SKW.lamp, 45)], [
    chic(0, 90, 260, [W1("BEFORE", 0, "bold")], 120), chic(90, 245, 260, [W1("AFTER", 0, "bold")], 120)]),
  SkTellMe: reel("ks6", [SKW.room, SKP.bunny, ["sk_0284", 4, 1, 60], SKO.bunny, SKO.pinkParts, SKW.stripes, ["sk_0432", 22, 1.5, 45], SKW.lights], [
    persist(363, "tell me you have a 3D printer and kids", "without telling me", 230, 66)]),
  SkSheAsked: reel("ks7", [["sk_0289", 0.3, 1, 75], SKP.bunny, SKP.lilac, d(SKO.bunny, 40), SKO.stripes, ["sk_0215", 6, 1, 50]], [
    one(0, 75, "POV: she asked.", "serif", 260, 84), one(75, 198, "dad printed.", "italic", 260, 90)]),
  SkProcessProduct: reel("ks10", [SKP.pink2, SKP.pinkClose, SKP.bunny, SKO.drawers, d(SKW.wall, 45), SKD.drawers2, SKW.lamp], [
    chic(0, 144, 260, [W1("The process.", 0, "bold")], 120), chic(144, 131, 260, [W1("The product.", 0, "bold")], 120)]),
  SkRate: reel("ks13", [SKW.room, d(SKD.baskets, 30), d(SKD.drawers, 30), d(SKD.lamp, 30), SKW.stripes, ["sk_0432", 16, 1.5, 45], SKW.lampOn], [persist(300, "rate our kids' pegboard", "1-10", 230, 76)]),
  SkYesBut: splitReel("ks15", [d(SKP.pinkClose, 60), d(SKP.small, 60), d(SKO.drawersL, 60)], [["sk_0284", 4, 1, 90, { window: { pos: "50% 40%" } }], ["sk_0289", 0.3, 0.9, 90, { window: { pos: "50% 40%" } }]], [
    chic(0, 180, 110, [W1("yes, it's 3D printed.", 4, "italic")], 70), chic(0, 180, 1010, [W1("but it survived two girls.", 30, "italic")], 70)]),
  SkToolInspWork: reel("ks17", [d(SKP.small, 50), ["sk_0284", 6, 1, 55], d(SKW.wall, 40), d(SKW.lamp, 45)], [low(0, 50, "the tool."), low(50, 55, "the inspiration."), low(105, 85, "the work.")]),
  // the rest of the user's phrases
  SkIdeas: labelled("ks2", [["1. a cup with bunny ears", [d(SKD.scallop, 30), SKW.bunny]], ["2. tiny drawers", [d(SKD.drawers2, 30), SKW.drawers]], ["3. a basket", [d(SKD.baskets, 30), SKW.basket]],
    ["4. a hook for teddies", [d(SKD.hook, 30), SKW.hook]], ["5. a heart lamp", [d(SKD.lamp, 30), SKW.lampOn]]], [(n: number) => persist(n, "pegboard ideas", "for a kids' room", 230, 76)]).cfg,
  SkNeverBuy: labelled("ks8", [["pencil cups", [SKO.stripes, SKW.stripes]], ["storage baskets", [d(SKP.pink2, 30), d(SKD.baskets, 40)]], ["little drawers", [SKO.drawersL, d(SKD.drawers, 40)]],
    ["a night light", [d(SKD.lamp, 36), SKW.lampOn]]], [(n: number) => persist(n, "things I'd never buy again", "because we can print them", 230, 68)]).cfg,
  SkGirlDad: reel("ks9", [d(SKP.bunny, 24), d(SKO.drawers, 24), d(SKP.pinkClose, 24), d(SKP.lilac, 24), d(SKO.parts, 24), d(SKO.lilacSmall, 24), d(SKO.stripes, 24), d(SKO.bunny, 24), ["sk_0222", 0, 1, 45], d(SKW.wall, 75)], [
    chic(0, 192, 260, [W1("girl dad", 4, "italic"), W1("+ 3D printer", 30, undefined, true)], 84), chic(192, 120, 260, [W1("girl dad", 0, "italic"), W1("+ 3D printer", 0, undefined, true), W1("= this wall", 6, "italic", true)], 84)]),
  SkSunday: reel("ks11", [SKO.spool, SKP.bunny, SKO.pinkParts, SKO.build, ["sk_0212", 1, 1.5, 45], ["sk_0379", 3, 1.5, 45], ["sk_0432", 22, 1.5, 45], SKW.lampOn], [
    persist(339, "what 3D printing parents", "do on a Sunday", 230, 76)]),
  // the wall filling up piece by piece
  SkGrows: reel("ks12", [["sk_0212", 2, 1.5, 45], ["sk_0214", 8, 2, 45], ["sk_0215", 8, 2, 45], d(SKO.stripes, 30), SKW.stripes, ["sk_0379", 4, 1.5, 45], ["sk_0432", 3, 1.5, 45], SKW.lampOn], [
    persist(360, "a kids' room", "that grows with them", 230, 80), bottom(200, 160, "one piece at a time.", 70)]),
  SkSign: reel("ks14", [SKP.lilac, SKO.scallop, d(SKD.drawers2, 40), SKW.bunny, SKW.lamp], [sign(207, "to print something", "for your kids' room")]),
  SkDayInLife: (() => { const steps: [string, string, Shot][] = [["8:00", "new spool", SKO.spool], ["9:00", "print", d(SKP.pink, 40)], ["12:00", "off the printer", d(SKO.drawers, 40)],
    ["15:00", "assembly", d(SKO.stripes, 40)], ["17:00", "on the wall", ["sk_0212", 1, 1.5, 45]], ["19:00", "lights on", d(SKW.lamp, 60)]];
    let f = 0; const caps = steps.map(([t, w, sh]) => { const c = chic(f, sh[3], 1440, [W1(t, 0), W1(w, 0, "italic", true)], 70); f += sh[3]; return c; });
    return reel("ks16", steps.map((x) => x[2]), [persist(f, "day in the life of a tiny print studio:", "kids' room edition", 230, 64), ...caps]); })(),
  SkItems: labelled("ks18", [["cups", [d(SKP.bunny, 30), d(SKD.scallop, 30)]], ["baskets", [d(SKP.pink, 30), d(SKD.baskets, 30)]], ["drawers", [d(SKO.drawersL, 30), d(SKD.drawers, 30)]],
    ["hooks", [d(SKD.hook, 40)]], ["a night light", [d(SKD.lamp, 30), d(SKW.lamp, 40)]]], [(n: number) => persist(n, "kids' room items", "you can 3D print yourself", 230, 72)], 80).cfg,
};
export const batch37: Record<string, ReelConfig> = pinkify(KIDS);

// ---- Batch 38: the honeycomb double bowl (hb_*): printed in halves, joins at hb_0399 2.5 s (in hand, black wall) and hb_0397 5.45 s (on the desk) ----
export const batch38: Record<string, ReelConfig> = pinkify({
  HbNewModel: reel("hb1", [["hb_0374", 4, 4, 45], ["hb_6272", 3, 1.5, 45], AT("hb_0399", 2.5, 75, 40, 1, [1.02, 1.07]), ["hb_0415", 0.3, 1, 90]], [
    persist(255, "new model:", "the honeycomb bowl", 240, 84)]),
  HbProcessResult: beforeAfter("hb2", ["hb_0374", 2, 4, 105], ["hb_0399", 7.5, 1, 120], [[W1("Process.", 0, "bold")], [W1("Result.", 0, "bold")]], 260),
  HbSteps: reel("hb3", [["hb_0374", 6, 4, 45], ["hb_0395", 3, 1.5, 45], AT("hb_0397", 5.45, 60, 36, 1, [1.02, 1.07]), ["hb_0397", 13, 1.5, 50], ["hb_0415", 0.3, 1, 90]], [
    persist(290, "from printer", "to dinner", 240, 84),
    ...([[0, 45, "print"], [45, 45, "off the printer"], [90, 60, "click"], [150, 50, "add the bowls"], [200, 90, "dinner's ready"]] as [number, number, string][]).map(([f, n, t]) => bottom(f, n, t, 72))]),
  HbClick: reel("hb4", [AT("hb_0397", 5.45, 75, 45, 1, [1.02, 1.1]), AT("hb_0399", 2.5, 90, 45, 1, [1.02, 1.1]), ["hb_0415", 0.3, 1, 90]], [one(0, 165, "watch it click.", "italic", 260, 90)]),
  HbFromBasket: reel("hb5", [["hc_9713", 1, 1, 60], ["hb_0374", 8, 4, 45], AT("hb_0399", 2.5, 60, 30, 1, [1.02, 1.07]), ["hb_0415", 0.3, 1, 90]], [
    two(0, 60, "you loved", "the hexagon basket", { top: 260, size: 80 }), two(60, 195, "so we made", "a dog bowl", { top: 260, size: 84 })]),
});

// ---- Batch 39: dog owner + 3D printer. Fast cuts on the beat (15 frames), process + bowls on the black wall, joins with their click (JF),
// new music styles (trap, reggaeton, garage, afro, synthwave, disco). Pink highlights via pinkify. ----
const BK: Record<string, Shot> = { // bowls held against the black wall
  orange: ["c_orange", 0.2, 1, 30], blue: ["c_blue", 0.3, 1, 30], green: ["c_green", 0.3, 1, 30], mint: ["c_mint", 0.3, 1, 30], pyr: ["c_pyr", 0.3, 1, 30],
  diag: ["c_diag", 0.3, 1, 30], amy: ["n_amy_hands", 0.3, 1, 30], amyRot: ["n_amy_rot", 0.5, 1, 30], theo: ["b_yp2", 0.5, 1, 30], bo: ["p_blue_final", 0.5, 1, 30],
  pumba: ["pu_6160", 0.5, 1, 30], swane: ["se_6177", 0.5, 1, 30], bruno: ["br_9574", 2.5, 1, 30], honey: ["hb_0399", 7, 1, 30], jam: ["n_mint2", 3.5, 1, 30],
  terra: ["b_terra", 0.5, 1, 30], phoebe: ["n_phoebe", 0.3, 1, 30], olive: ["j_green", 4, 1, 30], nellie: ["k_orange2", 5, 1, 30], toss: ["toss_mint", 1, 1, 30] };
const PR: Record<string, Shot> = { // process
  close: ["print_close", 1, 2, 30], mint: ["print_mint", 0, 2, 30], green: ["print_green", 0.5, 1.5, 30], blue: ["print_blue2", 0.5, 1.5, 30], theo: ["t_blue1", 2, 4, 30],
  pumba: ["pu_9427", 1, 6, 30], swane: ["se_9455", 2, 6, 30], honey: ["hb_0374", 4, 4, 30], bruno: ["br_9504", 6, 4, 30], wide: ["print_wide", 0.5, 1, 30],
  pull: ["as_6831", 2.4, 1, 30], olive: ["r_olive", 2, 1.5, 30], mintOff: ["p_mint_remove", 1, 1.6, 30], terraOff: ["p_terra_peel", 1, 2, 30],
  purpleOff: ["t_purplepull", 5, 1.6, 30], blueOff: ["t_bluepull", 2, 1.5, 30], yellowOff: ["p_yellow_remove", 4, 1.6, 30], spool: ["unbox", 3, 1.5, 30] };
const D = (x: Shot, dur: number): Shot => [x[0], x[1], x[2], dur, x[4]];
const sumD = (list: (Shot | Sc)[]) => list.reduce((a, x) => a + (Array.isArray(x) ? x[3] : (x as Sc).d), 0);
const fast = (music: string, list: (Shot | Sc)[], caps: (n: number) => any[]) => reel(music, list, caps(sumD(list)));
// labels at the bottom over a run of shots
const runs = (groups: [string, (Shot | Sc)[]][], size = 72) => { let f = 0; return groups.map(([t, g]) => { const c = bottom(f, sumD(g), t, size); f += sumD(g); return c; }); };

export const batch39: Record<string, ReelConfig> = pinkify({
  DgFirstPrint: fast("dg1", [PR.spool, PR.close, PR.mintOff, JF("k_pink", 2.55, { after: 30 }), D(BK.orange, 30), D(BK.blue, 30), D(BK.mint, 45)],
    (n) => [persist(n, "what dog owners print first", "when they get a 3D printer", 230, 70), bottom(150, n - 150, "a dog bowl. obviously.", 74)]),
  DgPov: fast("dg2", [PR.green, PR.blueOff, JF("k_green", 1.43, { after: 30 }), ["dog", 0.3, 1, 60], D(BK.green, 30), D(BK.olive, 30)],
    (n) => [persist(n, "POV: you're a dog owner", "and you have a 3D printer", 230, 72)]),
  DgBeforeMyself: (() => { const g: [string, (Shot | Sc)[]][] = [["a bowl", [D(PR.blue, 15), D(BK.blue, 30)]], ["another bowl", [D(PR.close, 15), D(BK.orange, 30)]],
    ["a bowl with her name", [D(BK.amy, 45)]], ["a bowl in mint", [D(PR.mint, 15), D(BK.mint, 30)]], ["a double bowl that clicks", [JF("k_bp2", 1.38, { after: 30 })]], ["for me: nothing yet.", [["dog2", 0, 1, 75]]]];
    return fast("dg3", g.flatMap((x) => x[1]), (n) => [persist(n, "things I 3D printed for my dog", "before anything for myself", 230, 66), ...runs(g)]); })(),
  DgEquals: fast("dg4", [D(PR.close, 15), D(PR.mint, 15), D(PR.pumba, 15), D(PR.swane, 15), D(PR.theo, 15), D(PR.honey, 15), D(BK.orange, 15), D(BK.blue, 15), D(BK.green, 15), D(BK.mint, 15), D(BK.pyr, 15), D(BK.honey, 45)],
    () => [chic(0, 90, 260, [W1("dog owner", 2), W1("+ 3D printer", 20, "italic", true)], 84), chic(90, 140, 260, [W1("dog owner", 0), W1("+ 3D printer", 0, "italic", true), W1("= this", 4, "italic", true)], 84)]),
  DgTellMe: fast("dg5", [D(BK.amy, 30), D(PR.mint, 30), JF("k_orange", 1.57, { after: 30 }), ["dog", 0.3, 1, 45], D(BK.terra, 30), ["d_balcony", 0.3, 1, 45]],
    (n) => [persist(n, "tell me you're a dog owner with a 3D printer", "without telling me", 230, 64)]),
  DgDogThinks: fast("dg6", [D(PR.wide, 45), D(BK.orange, 30), D(BK.green, 30), D(BK.amy, 30), JF("k_pink", 2.55, { after: 30 }), ["dog2", 0, 1, 60]],
    (n) => [persist(n, "what my dog thinks", "the 3D printer is for", 230, 76), bottom(n - 60, 60, "her dinner.", 80)]),
  DgEveryOwner: (() => { const g: [string, (Shot | Sc)[]][] = [["1. a bowl with their name", [D(PR.close, 15), D(BK.amyRot, 45)]], ["2. a double bowl that clicks", [JF("k_orange", 1.57, { after: 30 })]],
    ["3. a bowl in their colours", [D(BK.mint, 30), D(BK.blue, 30), D(BK.pyr, 30)]], ["4. a honeycomb one", [D(PR.honey, 15), AT("hb_0399", 2.5, 60, 30, 1, [1.02, 1.07])]]];
    return fast("dg7", g.flatMap((x) => x[1]), (n) => [persist(n, "things every dog owner", "should 3D print at least once", 230, 70), ...runs(g)]); })(),
  DgSign: fast("dg8", [D(PR.blue, 30), D(PR.terraOff, 30), JF("b_terra_asm", 3.45, { after: 30 }), ["b_terra2", 5, 1, 45], ["dog", 0.3, 1, 60]],
    (n) => [sign(n, "to print something", "for your dog")]),
  DgPersonality: (() => { const g: [string, (Shot | Sc)[]][] = [["", [JF("k_orange", 1.57, { after: 30 })]], ["orange: the zoomies", [D(BK.nellie, 45)]], ["mint: the cuddler", [D(BK.jam, 45)]],
    ["terracotta: the foodie", [D(BK.terra, 45)]], ["blue: the good boy", [D(BK.bo, 45)]], ["honeycomb: the diva", [D(BK.honey, 60)]]];
    return fast("dg9", g.flatMap((x) => x[1]), (n) => [persist(n, "pick a bowl,", "I'll guess your dog's personality", 230, 70), ...runs(g).slice(1)]); })(),
  DgInspiration: fast("dg10", [["d_sofa", 1, 1, 45], D(PR.close, 30), ["pu_9430", 2, 1.4, 30], JF("pu_6158", 5.8, { after: 30 }), D(BK.amy, 45)],
    (n) => [low(0, n, "when your dog is your inspiration")]),
  DgBeLike: fast("dg11", [D(PR.wide, 30), ...(["orange", "blue", "green", "mint", "pyr", "diag", "amy", "theo", "bo", "pumba", "swane", "bruno", "honey", "jam", "terra", "phoebe"] as string[]).map((k) => D(BK[k], 15))],
    (n) => [persist(n, "dog owners with a 3D printer", "be like:", 230, 70)]),
  DgAmyQC: fast("dg12", [["d_studio", 0.3, 1, 60], D(PR.mint, 30), D(BK.blue, 30), ["hb_0415", 0.3, 1, 90]],
    () => [two(0, 60, "some people", "call her Amy.", { top: 90, size: 84 }), two(60, 150, "we call her", "quality control.", { top: 240, size: 84 })]),
  DgDayInLife: (() => { const steps: [string, string, Shot | Sc][] = [["7:00", "breakfast", ["dog", 0.3, 1, 36]], ["8:00", "new spool", D(PR.spool, 36)], ["9:00", "print", D(PR.pumba, 36)],
    ["13:00", "walk", ["d_grass", 0.5, 1, 36]], ["16:00", "off the printer", D(PR.terraOff, 36)], ["17:00", "click", JF("b_terra_asm", 3.45, { after: 30 })], ["19:00", "QC", ["dog2", 0, 1, 60]]];
    let f = 0; const caps = steps.map(([t, w, sh]) => { const n = sumD([sh]); const c = chic(f, n, 1440, [W1(t, 0), W1(w, 0, "italic", true)], 70); f += n; return c; });
    return reel("dg13", steps.map((x) => x[2]), [persist(f, "a day in the life of a dog owner", "with a 3D printer", 230, 66), ...caps]); })(),
  DgSendThis: fast("dg14", [D(PR.mint, 30), D(PR.purpleOff, 30), JF("k_bp2", 1.38, { after: 30 }), D(BK.green, 30), AT("hb_0399", 2.5, 45, 30, 1, [1.02, 1.07]), D(BK.amy, 45)],
    (n) => [persist(n, "send this to a dog owner", "who just got a 3D printer", 230, 70)]),
  DgOvernight: fast("dg15", [["th_p3", 0, 2, 60, NAPS], JF("k_pink", 2.55, { after: 30 }), ["dog", 0.3, 1, 90]],
    () => [one(0, 105, "printed overnight.", "serif", 260, 84), one(105, 90, "approved by breakfast.", "italic", 260, 84)]),
  DgToolInspWork: fast("dg16", [D(PR.blue, 45), ["dog2", 0, 1, 45], AT("hb_0399", 2.5, 60, 30, 1, [1.02, 1.07]), D(BK.honey, 30)],
    () => [low(0, 45, "the tool."), low(45, 45, "the inspiration."), low(90, 90, "the work.")]),
  DgBeigeOver: fast("dg17", [["se_6177", 0.5, 1, 45, NAPS], D(BK.orange, 15), D(BK.honey, 15), D(BK.blue, 15), D(BK.mint, 15), D(BK.amy, 15), D(BK.green, 15), D(BK.bruno, 15), D(BK.pyr, 15), JF("k_pink", 2.55, { after: 30 })],
    () => [chic(0, 45, 260, [W1("pov:", 2), W1("beige era is over", 8, "italic", true)], 84), chic(45, 210, 260, [W1("pov:", 0), W1("beige era is over", 0, "italic", true)], 84)]),
  DgWtfBeige: fast("dg18", [D(BK.honey, 15), D(BK.nellie, 15), D(BK.bo, 15), D(BK.jam, 15), D(BK.olive, 15), D(BK.pumba, 15), D(BK.theo, 15), D(BK.terra, 15), JF("k_orange", 1.57, { after: 15 }), JF("k_green", 1.43, { after: 15 }), JF("k_bp2", 1.38, { after: 30 })],
    (n) => [persist(n, "pov:", "wtf is beige", 240, 90)]),
});

// voiced "beige era is now officially over" (Kokoro am_michael): "So, the beige era?" (plain "Beige era" is heard as "Bays era") over the beige bowl in black & white, "Now officially over." as the colour starts
batch39.VoiceBeigeOver = pinkify({ x: reel("dgv1", [
  { ...shots([["se_6177", 0.5, 1, 45, NAPS]])[0], vo: "bg_vo1" } as Sc,
  { ...shots([D(BK.orange, 15)])[0], vo: "bg_vo2" } as Sc,
  ...shots([D(BK.honey, 15), D(BK.blue, 15), D(BK.mint, 15), D(BK.amy, 15), D(BK.green, 15), D(BK.bruno, 15), D(BK.pyr, 15)]),
  JF("k_pink", 2.55, { after: 30 }),
], [chic(0, 45, 260, [W1("beige era", 2)], 90), chic(45, 165, 260, [W1("beige era", 0), W1("is now officially over", 4, "italic", true)], 84)]) }).x;

// ---- Batch 40: "wait until you see", "started as an STL file", "favorite print yet" (a flower pot / flower holder take and a bowl take each),
// and two plate-pull compilations. fp_*: stacking flower pot, fh_*: hexagon plant trellis. No map pulls. ----
const PULLS2: Shot[] = [["r_olive", 2, 1.5, 30], ["p_mint_remove", 1, 1.6, 30], ["t_purplepull", 5, 1.6, 30], ["hb_6272", 3, 1.5, 30], ["p_yellow_remove", 4, 1.6, 30],
  ["pu_9430", 2, 1.4, 30], ["br_6183", 1.2, 1.3, 30], ["p_terra_peel", 1, 2, 30], ["se_6134", 2, 1.4, 30], ["as_5733", 4, 1.5, 30], ["r_grey", 1.5, 1.4, 45]];
// real sound: each take at real speed around its pull, windows picked by the loudest moment of the take; sv5/sv10 are mixed with scripts/mix_real.py (sv5.wav carries the takes' own audio under quiet music)
export const ASMR2: Shot[] = [["as_7687", 5.9, 1, 45], ["as_6831", 2.6, 1, 60], ["as_7051", 4.2, 1, 60], ["as_4268", 5.6, 1, 45]]; // no as_7057 / as_7673 (empty plate), no as_8171 / r_teo (steel bowl going into Theo)
export const batch40: Record<string, ReelConfig> = pinkify({
  SvWaitPot: fast("sv1", [["fp_0551", 0.5, 1, 45], ["fp_0551", 4, 1.5, 45], ["fp_0552", 0.3, 1, 60], ["fp_0552", 2.5, 1.2, 60], ["fp_0552", 7.5, 1, 60]],
    (n) => [persist(n, "wait until you see", "what this becomes", 230, 80), bottom(210, 60, "a flower pot.", 80)]),
  SvWaitBowl: fast("sv2", [["pu_9403", 0.5, 1, 45], ["pu_9427", 1, 6, 30], ["pu_9433", 2, 6, 30], ["pu_9430", 2, 1.4, 30], JF("pu_6158", 5.8, { after: 30 }), ["pu_6160", 0.5, 1, 45]],
    (n) => [persist(n, "wait until you see", "what this becomes", 230, 80), bottom(180, n - 180, "a bowl for Pumba.", 80)]),
  SvStlFlower: fast("sv3", [["fh_6263", 1, 1.5, 45], ["fh_0353", 1, 1.5, 45], ["fh_0355", 20, 3, 45], ["fh_0356", 1, 1, 75]],
    (n) => [persist(n, "this started", "as an STL file", 230, 84)]),
  SvStlBowl: fast("sv4", [["p_cad_blue", 1, 1, 45], ["t_blue1", 2, 4, 30], ["th_p4", 1, 3, 30], ["t_bluepull", 2, 1.5, 30], JF("k_bp2", 1.38, { after: 30 }), ["t_steel1", 0.5, 1, 45]],
    (n) => [persist(n, "this started", "as an STL file", 230, 84)]),
  SvFavPot: fast("sv6", [["fp_0551", 4, 1.5, 45], ["fp_0552", 0.3, 1, 45], ["fp_0552", 2.5, 1.2, 60], ["fp_0552", 7.4, 1, 75]],
    (n) => [persist(n, "this might be", "my favorite print yet", 230, 80)]),
  SvFavBowl: fast("sv7", [D(BK.orange, 15), D(BK.mint, 15), D(BK.bruno, 15), D(BK.pumba, 15), D(BK.swane, 15), D(BK.theo, 15), D(PR.honey, 30), AT("hb_0399", 2.5, 45, 30, 1, [1.02, 1.07]), ["hb_0415", 0.3, 1, 90]],
    (n) => [persist(n, "this might be", "my favorite print yet", 230, 80)]),
  SvMostSatisfying: fast("sv8", PULLS2, (n) => [persist(n, "the most satisfying part", "of 3D printing", 230, 80)]),
  SvOddly: fast("sv5", ASMR2, (n) => [persist(n, "3D printing is", "oddly satisfying", 230, 84), bottom(0, n, "sound on", 60)]),
});

// ---- Batch 41: BamBam (pink + purple double bowl, bb_*: spools, loading, printing, joins at bb_0619 1.95 s in hand and bb_0617 4.2 s on the desk),
// bigger plate-pull compilations, every bowl incl. BamBam, a dog-owner POV with the new Amy take, and the family studio.
// Kids only from behind: f_kids3 whole, f_kids2 zoomed off the little one in the chair, kf_4573/4574/4576/4581 (first upload: kids with dad at the studio desk, from behind; later parts show faces); f_kids1/ks_*/desk show faces. ----
const BB_SNAP_HAND = (d = 60, lead = 30) => AT("bb_0619", 1.95, d, lead, 1, [1.02, 1.07]);
const PULLS3: Shot[] = [...PULLS2.slice(0, -1), ["t_bluepull", 2, 1.5, 30], ["p_tan_peel", 2, 1.6, 30], ["r_nellie", 2, 1.6, 30],
  ["p_green_peel", 3, 1.6, 30], ["hb_0395", 3, 1.5, 30], ["r_grey", 1.5, 1.4, 30]];
export const ASMR3: Shot[] = [...ASMR2, ["as_5825", 2.6, 1, 45], ["as_5733", 4.5, 1, 45]];
const KIDS3: Shot = ["f_kids3", 6.5, 1, 75], KIDS2: Shot = ["f_kids2", 7, 1, 60, { zoom: [1.5, 1.55], origin: "50% 22%" }], QC: Shot = ["qc_new", 2.6, 1, 60, { zoom: [1.4, 1.45], origin: "20% 80%" }];
export const batch41: Record<string, ReelConfig> = pinkify({
  BmWait: fast("bm1", [["bb_0591", 0.5, 1, 30], ["bb_0592", 0.5, 1.5, 30], ["bb_0598", 2, 4, 30], ["bb_0598", 12, 4, 30], JF("bb_0619", 1.95, { after: 30 }), ["bb_0619", 6, 1, 60]],
    (n) => [persist(n, "wait until you see", "what this becomes", 230, 80), bottom(165, n - 165, "a bowl for BamBam.", 80)]),
  BmStl: fast("bm2", [["bb_0588", 45, 2, 30], ["bb_0598", 6, 4, 30], ["bb_0598", 18, 4, 30], AT("bb_0617", 4.2, 60, 36, 1, [1.02, 1.07]), ["bb_0617", 7, 1.5, 45], ["bb_0619", 6, 1, 45]],
    (n) => [persist(n, "this started", "as an STL file", 230, 84)]),
  BmFav: fast("bm3", [["bb_0618", 0.3, 1, 45], BB_SNAP_HAND(60, 30), ["bb_0617", 12, 1.5, 45], ["bb_0589", 0, 1, 30], ["bb_0619", 4, 1, 60]],
    (n) => [persist(n, "this might be", "my favorite print yet", 230, 80)]),
  BmBeforeAfter: beforeAfter("bm4", ["bb_0589", 0, 0.5, 105], ["bb_0619", 3, 1, 120], [[W1("BEFORE", 0, "bold")], [W1("AFTER", 0, "bold")]], 260),
  SvMostSatisfying2: fast("sv9", PULLS3, (n) => [persist(n, "the most satisfying part", "of 3D printing", 230, 80)]),
  SvOddly2: fast("sv10", ASMR3, (n) => [persist(n, "3D printing is", "oddly satisfying", 230, 84), bottom(0, n, "sound on", 60)]),
  DgWtfBeige2: fast("bm7", [D(BK.honey, 15), ["bb_0619", 6, 1, 15], D(BK.nellie, 15), D(BK.bo, 15), D(BK.jam, 15), D(BK.olive, 15), D(BK.pumba, 15), D(BK.theo, 15),
    D(BK.terra, 15), D(BK.bruno, 15), D(BK.swane, 15), D(BK.amy, 15), JF("k_orange", 1.57, { after: 15 }), JF("hb_0399", 2.5, { after: 15 }), JF("bb_0619", 1.95, { after: 30 })],
    (n) => [persist(n, "pov:", "wtf is beige", 240, 90)]),
  DgPovBeing: fast("bm8", [["am_0601", 1, 1, 60], D(PR.close, 30), ["bb_0598", 12, 4, 30], JF("bb_0619", 1.95, { after: 30 }), D(BK.amy, 30), ["dog", 0.3, 1, 60]],
    (n) => [persist(n, "pov: being a dog owner", "with a 3D printer", 230, 76)]),
  FamStudioReal: fast("bm9", [["kf_4581", 0.3, 1, 60], ["kf_4573", 6, 1, 45], ["n_workshop", 1, 2, 45], ["kf_4574", 0.3, 1, 60], KIDS3, ["w_8791", 0.5, 1.5, 45], ["kf_4576", 0.5, 1, 45], D(PR.terraOff, 30)],
    (n) => [persist(n, "pov: this is how a family 3D printing studio", "really looks like", 230, 62)]),
  FamStudioMean: fast("bm10", [["w_8803", 0, 3, 60], ["kf_4576", 0.5, 1, 60], ["kf_4573", 6.5, 1, 45], ["kf_4581", 2, 1, 45], KIDS2, ["kf_4574", 8, 1, 45], ["n_pack", 4, 2, 45]],
    (n) => [persist(n, "pov: this is what we mean by", "“we are a small family 3D studio”", 230, 62)]),
});

// ---- Batch 42: the tulip pot (tp_*: spool in hand, pot and saucer off the printer, pot set on its saucer and turned on the black wall) ----
export const batch42: Record<string, ReelConfig> = pinkify({
  TulipPot: fast("tlp1", [["tp_0796", 2, 1, 30], ["tp_0776", 0.3, 1, 30], ["tp_0776", 2.8, 1.3, 45], ["tp_0791", 3.4, 1.5, 45], ["tp_0793", 1.2, 1.2, 60], ["tp_0793", 10.4, 1, 75]],
    (n) => [persist(n, "wait until you see", "what this becomes", 230, 80), one(210, n - 210, "a tulip pot.", "italic", 450, 90)]),
  TulipStl: fast("tlp2", [["tp_0791", 0.5, 1, 30], ["tp_0791", 3.4, 1.5, 45], ["tp_0776", 2.8, 1.3, 45], ["tp_0793", 0.3, 1.2, 75], ["tp_0793", 11, 1, 75]],
    (n) => [persist(n, "this started", "as an STL file", 230, 84)]), // the pot fills the lower half, so the answer sits under the hook
});

// ---- Batch 43: the user's theme list (3D printing in-jokes, STL / licences, bowls & dogs, kids' pegboard, family studio).
// Rules: bowls end on the black wall; plate pulls are bowls only; maps never share a reel with bowls; kids only from behind; nothing over Amy's face. ----
const G = (t: string, shots: (Shot | Sc)[]): [string, (Shot | Sc)[]] => [t, shots];
const listReel = (music: string, a: string, b: string, groups: [string, (Shot | Sc)[]][], size = 70, hs = 68) =>
  fast(music, groups.flatMap((g) => g[1]), (n) => [persist(n, a, b, 230, hs), ...runs(groups, size)]);
// caption A over the first `cut` frames, then B (A stays as the white line)
const flip = (music: string, list: (Shot | Sc)[], a: string, cut: number, b: string, size = 76) =>
  fast(music, list, (n) => [chic(0, cut, 250, [W1(a, 2)], size), chic(cut, n - cut, 250, [W1(a, 0), W1(b, 4, "italic", true)], size)]);
const BLUR: Shot[] = [D(PR.close, 15), D(PR.mint, 15), D(PR.green, 15), D(PR.blue, 15), D(PR.theo, 15), D(PR.pumba, 15), D(PR.swane, 15), D(PR.honey, 15),
  ["bb_0598", 12, 4, 15], ["tp_0776", 0.3, 1, 15], D(PR.bruno, 15), ["print_wide", 0.5, 1, 15]];
const KF = { a: ["kf_4581", 0.3, 1, 45] as Shot, b: ["kf_4573", 6, 1, 45] as Shot, c: ["kf_4574", 0.3, 1, 45] as Shot, d: ["kf_4576", 0.5, 1, 45] as Shot };
const MAP: Record<string, Shot> = { pin: ["mp_0604", 1, 1, 60], pin2: ["mp_0606", 2, 1, 60], eu: ["mp_9376", 0.3, 1, 45], world: ["mp_9372", 0.5, 1, 60, { zoom: [1, 1.3] }],
  aus: ["w_8839", 3, 1, 45], am: ["w_8841", 1, 1, 45], close: ["mp_0605", 0, 1, 15], wall: ["w_8810", 0.5, 1, 45], new1: ["mp_0172", 1.5, 1, 45], new2: ["mp_0173", 3, 1.2, 45], new3: ["mp_0175", 0.5, 1, 45] };

export const batch43: Record<string, ReelConfig> = pinkify({
  // 3D printing, for makers
  QSatOnly: listReel("q01", "things only 3D printing people", "find satisfying", [G("a clean first layer", [D(PR.green, 30)]), G("the plate pop", [["as_6831", 2.6, 1, 45]]),
    G("the click", [JF("k_green", 1.43, { after: 30 })]), G("a full spool", [["bb_0591", 0.5, 1, 30]]), G("this.", [D(BK.honey, 45)])]),
  QUnderstand: fast("q02", [["fail", 1, 1, 30], ["th_p3", 0, 3, 30, NAPS], D(PR.close, 30), ["as_7051", 4.2, 1.2, 30], JF("k_bp2", 1.38, { after: 30 }), D(BK.theo, 45)],
    (n) => [persist(n, "3D printing people", "will understand", 230, 80)]),
  QFiveTypes: listReel("q03", "the 5 types of people", "with a 3D printer", [G("1. checks the print every 5 min", [D(PR.close, 45)]), G("2. owns 40 spools", [["b_spools", 0, 1, 45]]),
    G("3. prints only for the dog", [D(BK.amy, 45)]), G("4. calls this “research”", [["fail", 1, 1, 45]]), G("5. all of the above", [["print_wide", 0.5, 1, 60]])], 62),
  QHearVs: fast("q04", [["print_wide", 0.5, 1, 90, NAPS], D(PR.close, 45), ["as_7687", 5.9, 1, 45]],
    () => [chic(0, 90, 250, [W1("what non-printers hear:", 2), W1("noise.", 14, "italic", true)], 74), chic(90, 90, 250, [W1("what we hear:", 2), W1("progress.", 14, "italic", true)], 74)]),
  QSpaghetti: fast("q05", [["fail", 0, 0.7, 75, { zoom: [1.1, 1.5], origin: "50% 60%" }], ["fail", 2.5, 0.6, 75, { zoom: [1.5, 1.05] }]],
    (n) => [persist(n, "if you know, you know:", "the spaghetti moment", 230, 80)]),
  QJustCheck: fast("q06", [D(PR.wide, 45), D(PR.close, 60), ["print_blue", 0.5, 0.5, 60], ["print_mint", 5, 0.5, 60]],
    () => [chic(0, 45, 250, [W1("me: I'll just check the print.", 2)], 72), chic(45, 180, 250, [W1("also me, 40 minutes later:", 2, "italic")], 72)]),
  QNeverDo: listReel("q07", "things I said I'd never do", "before I got a 3D printer", [G("check a print at 3 a.m.", [["th_p3", 0, 2, 45, NAPS]]), G("own this many spools", [["b_spools", 0, 1, 45]]),
    G("name my printer", [["print_wide", 0.5, 1, 45]]), G("print my dog a bowl. or five.", [D(BK.orange, 15), D(BK.mint, 15), D(BK.blue, 15), D(BK.amy, 30)])], 64),
  QCameraRoll: fast("q08", BLUR, (n) => [persist(n, "my camera roll is", "90% prints in progress", 230, 80)]),
  QTooLong: listReel("q09", "signs you've been", "3D printing too long", [G("you hear the click in your sleep", [JF("k_orange", 1.57, { after: 30 })]), G("you know every spool by colour", [["b_spools", 0, 1, 45]]),
    G("you plan dinner around a print", [D(PR.swane, 45)]), G("your dog has more bowls than you", [D(BK.jam, 15), D(BK.olive, 15), D(BK.honey, 15), ["dog", 0.3, 1, 45]])], 62, 76),
  QPlatePop: fast("q10", [["as_6831", 2.6, 1, 60], ["as_4268", 5.6, 1, 45], ["as_5825", 2.6, 1, 45], ["as_7051", 4.2, 1, 60]],
    (n) => [persist(n, "the plate pop", "is my ASMR", 230, 84), bottom(0, n, "sound on", 60)]),
  QFailTeachers: fast("q11", [["fail", 1, 1, 60], D(PR.close, 30), ["as_7687", 5.9, 1.2, 30], JF("b_terra_asm", 3.45, { after: 30 }), D(BK.terra, 45)],
    (n) => [chic(0, n, 250, [W1("unpopular opinion:", 4), W1("failed prints are", 18, "italic", true), W1("the best teachers", 18, "italic", true)], 74)]),
  QNobodyTells: listReel("q12", "things nobody tells you", "about your first 3D printer", [G("you'll watch it for hours", [D(PR.close, 45)]), G("the first print will fail", [["fail", 1, 1, 45]]),
    G("you'll need more spools", [["unbox", 3, 1.5, 45]]), G("it's so worth it", [JF("k_pink", 2.55, { after: 30 }), D(BK.amy, 30)])], 66),
  Q700Layers: fast("q13", [["se_9451", 0.5, 1, 30], ["se_9452", 10, 8, 45], ["se_9455", 2, 8, 45], ["se_9493", 4, 8, 45], ["se_6134", 2, 1.4, 30], JF("se_6169", 3.9, { after: 30 }), D(BK.swane, 30)],
    (n) => [persist(n, "what 700 layers look like", "in 10 seconds", 230, 76)]),
  QNetflix: fast("q14", [["w_8669", 0.3, 1, 60], D(PR.close, 60), ["print_mint", 3, 0.5, 60]],
    () => [chic(0, 60, 90, [W1("normal people:", 2), W1("Netflix.", 12, "italic", true)], 80), chic(60, 120, 90, [W1("us:", 2), W1("watching the printer.", 12, "italic", true)], 80)]),
  QTellMyself: listReel("q15", "things I'd tell myself", "before my first print", [G("clean the plate", [["t_load", 4, 2, 45]]), G("slow is fine", [["print_mint", 0, 0.5, 45]]),
    G("it's okay to fail", [["fail", 1, 1, 45]]), G("the click is worth it", [JF("k_blue", 3.17, { after: 30 })]), G("print one for the dog", [["dog", 0.3, 1, 45]])], 68),
  QJustPlastic: fast("q16", [D(BK.blue, 60), ["t_blue1", 2, 8, 30], ["th_p2", 2, 8, 30], ["t_blue2", 2, 8, 30], JF("k_bp2", 1.38, { after: 30 }), D(BK.theo, 30)],
    () => [chic(0, 60, 250, [W1("“it's just plastic.”", 2)], 84), chic(60, 165, 250, [W1("it's 6 hours", 2), W1("of patience.", 10, "italic", true)], 84)]),

  // STL files and printing to sell
  QLicence10: listReel("q26", "what a commercial license means", "(in 10 seconds)", [G("you buy the file once", [["p_cad_blue", 1, 1, 45]]), G("print it as often as you like", [["t_blue1", 2, 6, 30], ["t_bluepull", 2, 1.5, 30]]),
    G("sell the prints in your shop", [["p_lineup", 0.3, 1, 60]]), G("the design stays ours", [D(BK.theo, 45)])], 62, 66),
  QFileVsProduct: splitReel("q27", [["p_cad_green", 1, 1, 90, { window: { pos: "50% 50%" } }], ["print_green", 0.5, 1, 90]], [["c_green", 0.3, 1, 90, { window: { pos: "50% 55%" } }], ["n_green", 2, 1, 90, { window: { pos: "50% 55%" } }]], [
    chic(0, 180, 110, [W1("buying the file:", 4), W1("print it again and again", 4, "italic", true)], 60), chic(0, 180, 1010, [W1("buying the product:", 30), W1("one bowl", 30, "italic", true)], 60)]),
  QWhyFiles: listReel("q28", "why we sell files,", "not just bowls", [G("your colours", [D(BK.orange, 30), D(BK.blue, 30)]), G("no shipping across the world", [["box", 0, 0.7, 45]]),
    G("your printer, your rules", [["print_wide", 0.5, 1, 45]]), G("same click", [JF("k_green", 1.43, { after: 30 })])], 66),
  QKitchens: fast("q29", [MAP.world, MAP.new1, MAP.new2, MAP.am, MAP.aus], (n) => [persist(n, "one file,", "printed in kitchens around the world", 230, 70)]),
  QAcrossOcean: fast("q30", [MAP.pin2, MAP.am, MAP.new3, MAP.eu], (n) => [persist(n, "POV: someone across the ocean", "just printed your design", 230, 70)]),
  QPersonalVsCommercial: splitReel("q31", [["n_amy_hands", 0.3, 1, 180, { window: { pos: "50% 55%" } }]], [["p_lineup", 0.3, 1, 180, { window: { pos: "50% 50%" } }]], [
    chic(0, 180, 110, [W1("personal license:", 4), W1("for your dog", 4, "italic", true)], 62), chic(0, 180, 1010, [W1("commercial license:", 30), W1("for your shop", 30, "italic", true)], 62)]),
  QRedFlags: listReel("q32", "red flags", "when buying STL files to sell", [G("no license in writing", [["p_cad_green", 1, 1, 45]]), G("no real prints, only renders", [["p_cad_blue2", 1, 1, 45]]),
    G("nobody tested it", [["fail", 1, 1, 45]]), G("“just trust me”", [["fail", 3, 0.7, 45]])], 64, 72),
  QGreenFlags: listReel("q33", "green flags", "when buying STL files to sell", [G("a clear commercial license", [["p_cad_blue", 1, 1, 45]]), G("real prints, real photos", [D(BK.orange, 20), D(BK.honey, 20)]),
    G("tested on real printers", [["as_6831", 2.6, 1.3, 40]]), G("parts that actually click", [JF("k_orange", 1.57, { after: 30 })]), G("a dog approved it", [["dog", 0.3, 1, 45]])], 62, 72),
  QPinkStar: fast("q34", [MAP.pin, ["mp_0605", 0, 1, 15, { zoom: [1.6, 1.7], origin: "35% 30%" }], MAP.new1, MAP.wall], (n) => [persist(n, "pink star =", "someone, somewhere, pressed print", 230, 70)]),
  QBarcelona: fast("q35", [["w_8803", 0, 3, 60], MAP.new2, MAP.new3, MAP.aus], (n) => [persist(n, "designed in Barcelona,", "printed wherever you are", 230, 74)]),
  QYourShop: fast("q36", [["p_cad_blue", 1, 1, 30], D(BK.orange, 15), D(BK.blue, 15), D(BK.mint, 15), D(BK.green, 15), D(BK.pyr, 15), D(BK.honey, 15), D(BK.jam, 15), ["p_lineup", 0.3, 1, 30], D(BK.honey, 30)],
    (n) => [chic(0, n, 250, [W1("our design,", 2), W1("your colors,", 20, "italic", true), W1("your shop", 60, "italic", true)], 80)]),

  // bowls and dogs
  QDogWouldPrint: listReel("q46", "things your dog would 3D print", "if they could", [G("a bigger bowl", [D(BK.honey, 45)]), G("a second bowl", [D(BK.nellie, 45)]),
    G("a bowl with her name", [D(BK.amy, 45)]), G("a third bowl", [D(BK.jam, 45)]), G("you know where this is going", [["dog2", 0, 1, 60]])], 66),
  QZodiac: listReel("q47", "which bowl colour matches", "your dog's zodiac sign", [G("fire signs: orange", [D(BK.nellie, 45)]), G("earth signs: olive", [D(BK.olive, 45)]),
    G("air signs: mint", [D(BK.jam, 45)]), G("water signs: blue", [D(BK.bo, 45)])], 72),
  QLoveLanguage: listReel("q48", "pick a colour, I'll tell you", "your dog's love language", [G("pink: cuddles", [D(BK.amy, 40)]), G("orange: snacks", [D(BK.orange, 40)]),
    G("blue: long walks", [D(BK.blue, 40)]), G("mint: belly rubs", [D(BK.mint, 40)]), G("honeycomb: zoomies", [D(BK.honey, 40)])], 72, 68),
  QSaysAboutYou: listReel("q49", "your dog's bowl", "says a lot about you", [G("pyramid: you love a plan", [D(BK.pyr, 45)]), G("wave: you go with the flow", [D(BK.pumba, 45)]),
    G("honeycomb: you're a little extra", [D(BK.honey, 45)]), G("her name on it: obsessed", [D(BK.amy, 45)])], 64, 78),
  QReasonLearned: fast("q50", [["d_sofa", 1, 1, 45], ["p_cad_blue", 1, 1, 30], D(PR.theo, 30), D(PR.blueOff, 30), JF("k_bp2", 1.38, { after: 30 }), D(BK.theo, 45)],
    (n) => [persist(n, "POV: your dog is the reason", "you learned 3D printing", 90, 70)]),
  QDogPeople: fast("q51", [["am_0601", 1, 1, 45], ["d_treat", 3, 1, 45], D(BK.amy, 30), ["w_8669", 0.3, 1, 45], ["dog2", 0, 1, 45]],
    (n) => [persist(n, "dog people", "will understand", 230, 84)]),
  QWhichPick: fast("q52", [D(BK.orange, 30), D(BK.honey, 30), D(BK.jam, 30), D(BK.pumba, 30), ["bb_0619", 6, 1, 30], D(BK.terra, 45)],
    (n) => [persist(n, "which bowl", "would your dog pick?", 230, 84), ...["1", "2", "3", "4", "5", "6"].map((t, i) => bottom(i * 30, i === 5 ? 45 : 30, t, 110))]),
  QDoesntCare: fast("q53", [["w_8669", 0.3, 1, 75], D(BK.honey, 15), D(BK.orange, 15), D(BK.pyr, 15), D(BK.mint, 15), JF("k_pink", 2.55, { after: 30 })],
    () => [chic(0, 75, 240, [W1("my dog doesn't care.", 2)], 84), chic(75, 105, 240, [W1("my dog doesn't care.", 0), W1("I care.", 4, "italic", true)], 84)]),
  QDogMoms: fast("q54", [["am_0601", 1, 1, 45], ["d_sofa", 1, 1, 45], ["p_cad_blue2", 1, 1, 30], D(BK.amy, 45), ["dog", 0.3, 1, 60]],
    (n) => [persist(n, "dog moms", "will get this", 90, 84)]),
  QAmyReview: fast("q55", [["hb_0374", 6, 4, 30], AT("hb_0399", 2.5, 60, 30, 1, [1.02, 1.07]), ["hb_0399", 7, 1, 45], ["hb_0415", 0.3, 1, 90]],
    (n) => [persist(n, "Amy's honest review", "of our newest bowl", 150, 76), one(30, 60, "the click: 10/10", "italic", 420, 80), one(90, 45, "the look: 10/10", "italic", 420, 80), one(135, 90, "the food: still waiting", "italic", 420, 80)]),

  // kids' pegboard (kids from behind only)
  QKidsRoom: fast("q71", [SKW.room, ["sk_0284", 4, 1, 45], d(SKW.wall, 45), SKW.lampOn], (n) => [persist(n, "what a 3D printing family's", "kids' room looks like", 230, 70)]),
  QDadsBeLike: fast("q72", [d(SKO.scallop, 24), d(SKO.drawers, 24), d(SKO.bunny, 24), d(SKO.parts, 24), d(SKO.lilacSmall, 24), d(SKO.pinkParts, 24), d(SKO.stripes, 24), d(SKW.wall, 60)],
    (n) => [persist(n, "dads with a 3D printer", "be like:", 230, 80)]),
  QKidsAsked: listReel("q73", "things my kids asked me", "to print this week", [G("a bunny cup", [d(SKP.bunny, 30), d(SKW.bunny, 30)]), G("tiny drawers", [d(SKO.drawers, 30), d(SKW.drawers, 30)]),
    G("a heart lamp", [d(SKD.lamp, 30), d(SKW.lampOn, 45)]), G("“more drawers”", [d(SKD.drawers2, 45)])], 72),
  QNoBeige: fast("q74", [d(SKD.baskets, 24), d(SKD.drawers, 24), d(SKD.lamp, 24), d(SKD.scallop, 24), d(SKW.stripes, 30), d(SKW.wall, 60)], (n) => [persist(n, "a kids' room", "with no beige allowed", 230, 80)]),
  QDopamine: fast("q75", [d(SKP.pink, 30), d(SKP.lilac, 30), d(SKW.bunny, 30), d(SKW.basket, 30), d(SKW.lights, 30), d(SKW.lampOn, 45)], (n) => [persist(n, "dopamine colours", "for a kids' room wall", 230, 80)]),
  QToyFloor: fast("q76", [["sk_0213", 0.2, 0.3, 45], ["sk_0432", 3, 1.5, 45], d(SKW.hook, 45), d(SKW.basket, 30), d(SKW.wall, 60)], (n) => [persist(n, "the pegboard that ended", "the toy-on-the-floor era", 230, 72)]),
  QKidLayout: fast("q77", [["sk_0289", 0.3, 1, 60], ["sk_0284", 4, 1, 45], ["sk_0432", 16, 1.5, 45], ["sk_0432", 22, 1.5, 45], d(SKW.stripes, 45)], (n) => [persist(n, "when your kid decides", "the pegboard layout", 230, 76)]),

  // studio, small business, family
  QTwoKidsDog: listReel("q91", "running a tiny print studio", "with two kids and a dog", [G("two kids", [KF.a, KF.c]), G("one dog", [["dog", 0.3, 1, 45]]), G("a few printers", [["print_wide", 0.5, 1, 45]]),
    G("a lot of bowls", [D(BK.orange, 15), D(BK.honey, 15), D(BK.jam, 15), ["bb_0619", 6, 1, 30]])], 74),
  QMonday: (() => { const steps: [string, string, Shot | Sc][] = [["8:00", "school run", ["d_grass", 0.5, 1, 36]], ["9:00", "prints on", ["print_wide", 0.5, 1, 36]],
    ["12:00", "off the printer", D(PR.terraOff, 36)], ["15:00", "kids are back", KF.d], ["17:00", "click", JF("b_terra_asm", 3.45, { after: 30 })], ["18:00", "packing", ["n_pack", 4, 2, 45]]];
    let f = 0; const caps = steps.map(([t, w, sh]) => { const n = sumD([sh]); const c = chic(f, n, 1440, [W1(t, 0), W1(w, 0, "italic", true)], 70); f += n; return c; });
    return reel("q92", steps.map((x) => x[2]), [persist(f, "what a family 3D print studio", "looks like on a Monday", 230, 66), ...caps]); })(),
  QBestPart: listReel("q93", "the best part of running", "a small print studio", [G("the first layer", [D(PR.green, 30)]), G("the plate pop", [["as_4268", 5.6, 1, 45]]), G("the click", [JF("k_orange", 1.57, { after: 30 })]),
    G("this crew", [KF.b, ["dog2", 0, 1, 45]])], 74),
  QSoundtrack: fast("q94", [["print_wide", 0.5, 1, 45], ["as_6831", 2.6, 1, 60], ["as_7051", 4.2, 1, 60], ["as_5825", 2.6, 1, 45]],
    (n) => [persist(n, "if our studio had a soundtrack,", "it'd be printer noises", 230, 70), bottom(0, n, "sound on", 60)]),
});

// ---- Batch 44: horizontal (1920×1080) "all our bowl models" for Patreon / YouTube: each model = a shot of it printing or coming off the plate,
// then its join (hz_*, HJ) or the finished bowl held on the black wall. hzv_* are 4:3 windows cut from the vertical clips, all shown with fit "blur". ----
const HV = (clip: string, st: number, rate: number, d: number, extra: any = {}): Sc => ({ d, v: [`hzv_${clip}`, { startFrom: Math.round(st * 30), rate, fit: "blur", zoom: [1, 1.05], ...extra }] as V });
const HVJ = (clip: string, snapSec: number, after = 45, lead = 1.2): Sc => { // join from an hzv_ window, same shape as HJ
  const rate = Math.max(1, (lead * 30) / 15), pre = Math.round((lead * 30) / rate);
  return { d: pre + after, v: [[`hzv_${clip}`, { startFrom: Math.round((snapSec - lead) * 30), rate, dur: pre, fit: "blur", zoom: [1, 1.03] }],
    [`hzv_${clip}`, { startFrom: Math.round(snapSec * 30), rate: 1, dur: after, fit: "blur", snapAt: 0, zoom: [1.03, 1.06] }]] as V[] };
};
const hzLabel = (sc: Sc, t: string): Sc => ({ ...sc, c: { kind: "words", top: 50, size: 80, words: [{ t, at: 4, pink: true }] } });
const MODEL_RUN: [Sc, Sc, string][] = [
  [HV("print_close", 1, 1.5, 54), HJ("k_orange", 1.57, { after: 54 }), "Nellie"], // not r_nellie: too soft blown up to 1080p
  [HV("p_mint_remove", 1, 1.6, 54), HV("n_mint2", 3.5, 1, 69), "Jam"],
  [HV("r_greydiag", 3, 1.8, 54), HJ("j_olive", 1.15, { after: 54 }), "Phoebe"],
  [HV("p_terra_peel", 1, 2, 54), HJ("b_terra_asm", 3.45, { after: 54 }), "Chips & Beer"],
  [HV("p_yellow_remove", 4, 1.6, 54), HV("b_yp2", 0.5, 1, 69), "Theo"],
  [HV("pu_9427", 1, 6, 54), HJ("pu_6158", 5.8, { after: 54 }), "Pumba"],
  [HV("se_9455", 2, 6, 54), HJ("se_6169", 3.9, { after: 54 }), "Swane & Eddy"],
  [HV("br_6183", 1.2, 1.3, 54), HJ("br_9574", 0.95, { after: 54 }), "Bruno"],
  [HV("hb_0374", 4, 4, 54), HVJ("hb_0399", 2.5, 54), "Honeycomb"],
  [HV("bb_0598", 12, 4, 54), HVJ("bb_0619", 1.95, 54), "BamBam"],
];
export const batch44: Record<string, ReelConfig> = {
  HzAllModels: hzReel("hzm1", "All our bowl models", [
    HV("b_spools", 0, 1, 45), HV("print_wide", 0.5, 1, 90),
    ...MODEL_RUN.flatMap(([a, b, name]) => [a, hzLabel(b, name)]),
  ], 135),
};

// ---- Batch 45: Frank (blue + aqua double bowl, fr_*: spool unpacked, first layer, printing close-ups, pulls; joins at fr_1061 1.1 s in hand,
// fr_1053 1.9 s on the black table, fr_6349 12.7 s on the desk) and Ravi (white + pink single bowl on the black wall, rv_*).
// fr_1062 has the world map behind the bowls, left out; the custom-order take (co_6328) isn't a bowl. ----
export const batch45: Record<string, ReelConfig> = pinkify({
  FkWait: fast("fk1", [["fr_0970", 1, 1.2, 30], ["fr_1002", 2, 2, 30], ["fr_0997", 4, 3, 30], ["fr_0966", 1, 1.4, 45], JF("fr_1061", 1.1, { after: 30 }), ["fr_1060", 1, 1, 60]],
    (n) => [persist(n, "wait until you see", "what this becomes", 230, 80), bottom(165, n - 165, "a bowl for Frank.", 80)]),
  FkProcessResult: beforeAfter("fk2", ["fr_6344", 20, 6, 105], ["fr_1060", 0.5, 1, 120], [[W1("Process.", 0, "bold")], [W1("Result.", 0, "bold")]], 260),
  FkFirstLayer: fast("fk3", [["fr_1002", 1, 1, 45], ["fr_6343", 5, 4, 30], ["fr_6346", 20, 6, 30], ["fr_6348", 2, 1.5, 45], JF("fr_1053", 1.9, { after: 30 }), ["fr_1060", 3, 1, 45]],
    (n) => [persist(n, "POV: you watch the first layer", "like it's a movie", 230, 70)]),
  FkClick: fast("fk4", [JF("fr_6349", 12.7, { after: 30 }), JF("fr_1053", 1.9, { after: 30 }), JF("fr_1061", 1.1, { after: 60 })], (n) => [persist(n, "watch it", "click.", 230, 90)]),
  RvSimple: fast("rv1", [["rv_1048", 0.3, 1, 60], ["rv_1064", 3, 1, 45], ["rv_1065", 2, 1, 45], ["rv_1048", 3.5, 1, 60]],
    (n) => [persist(n, "one bowl.", "one name.", 230, 90), bottom(150, n - 150, "for Ravi.", 84)]),
  NewThisWeek: fast("fk5", [D(PR.close, 30), JF("fr_1061", 1.1, { after: 45 }), ["rv_1048", 0.3, 1, 60]],
    (n) => [persist(n, "new on our", "black wall this week", 230, 76), bottom(30, 60, "Frank", 90), bottom(90, n - 90, "Ravi", 90)]),
});

// ---- Batch 46: oval double joins only, black & white until the click (colour on the snap); every join incl. Honeycomb, BamBam and Frank;
// the custom order (epoxy mold + cookie cutter, co_6328: hands only, laid out → fitted → packed → FRAGILE box) ----
const JFC = (clip: string, snapSec: number, after = 30): Sc => { // like JF, but grey before the click and colour from it
  const lead = Math.min(snapSec, 1.2);
  return { d: 15 + after, v: [[clip, { startFrom: Math.round((snapSec - lead) * 30), rate: Math.max(1, (lead * 30) / 15), dur: 15, bw: true, snapAt: 999, zoom: [1.02, 1.06] }],
    [clip, { startFrom: Math.round(snapSec * 30), rate: 1, dur: after, snapAt: 0, zoom: [1.06, 1.1] }]] as V[] };
};
const OVALS: [string, number][] = [["k_orange", 1.57], ["k_green", 1.43], ["k_pink", 2.55], ["k_blue", 3.17], ["k_bp2", 1.38], ["fr_1053", 1.9], ["fr_1061", 1.1]];
const ALL_JOINS2: [string, number, string][] = [...ALL_JOINS.map(([c, t, n]) => [c, t, n] as [string, number, string]), ["hb_0399", 2.5, "Honeycomb"], ["bb_0619", 1.95, "BamBam"], ["fr_1061", 1.1, "Frank"]];
export const batch46: Record<string, ReelConfig> = pinkify({
  OvalBwJoins: joinsReel("jv1", "Just add some colour.", OVALS.map(([c, t], i) => JFC(c, t, i === OVALS.length - 1 ? 60 : 30))),
  EveryJoin2: ((c: ReelConfig) => ({ ...c, captions: c.captions.map((x: any) => (x.top === 150 ? { ...x, top: 110, size: 60 } : x)) }))(joinsReel("jv2", "Every bowl has a name.", ALL_JOINS2.map(([c, t, name], i) => JF(c, t, { label: name, after: i === ALL_JOINS2.length - 1 ? 60 : 30 })))), // smaller hook, clear of the name labels
  CustomOrder: fast("co1", [["co_6328", 0, 1.5, 45], ["co_6328", 3, 2, 60], ["co_6328", 8.5, 1.5, 45], ["co_6328", 17.5, 2, 45], ["co_6328", 23.6, 1.3, 45]],
    (n) => [persist(n, "working on a fully custom order today:", "an epoxy mold and a cookie cutter", 120, 62),
      ...([[0, 45, "the parts"], [45, 60, "fitting them together"], [105, 45, "checking every piece"], [150, 45, "packing"], [195, 45, "off it goes"]] as [number, number, string][]).map(([f, d, t]) => bottom(f, d, t, 72))]),
});

// ---- Batch 47: vertical twin of HzAllModels: every bowl, its pull off the printer, then its join (or the bowl held on the black wall), name on the pink block ----
const PULL_RUN: [Shot, Sc, string][] = [
  [["r_nellie", 2, 1.6, 30], JF("k_orange", 1.57, { after: 30 }), "Nellie"],
  [["p_green_peel", 3, 1.6, 30], JF("k_green", 1.43, { after: 30 }), "Nugget"],
  [["p_mint_remove", 1, 1.6, 30], shots([["n_mint2", 3.5, 1, 45]])[0], "Jam"],
  [["r_olive", 2, 1.5, 30], JF("j_olive", 1.15, { after: 30 }), "Phoebe"],
  [["p_terra_peel", 1, 2, 30], JF("b_terra_asm", 3.45, { after: 30 }), "Chips & Beer"],
  [["p_yellow_remove", 4, 1.6, 30], shots([["b_yp2", 0.5, 1, 45]])[0], "Theo"],
  [["pu_9430", 2, 1.4, 30], JF("pu_6158", 5.8, { after: 30 }), "Pumba"],
  [["se_6134", 2, 1.4, 30], JF("se_6169", 3.9, { after: 30 }), "Swane & Eddy"],
  [["br_6183", 1.2, 1.3, 30], JF("br_9574", 0.95, { after: 30 }), "Bruno"],
  [["hb_6272", 3, 1.5, 30], JF("hb_0399", 2.5, { after: 30 }), "Honeycomb"],
  [["bb_0598", 12, 4, 30], JF("bb_0619", 1.95, { after: 30 }), "BamBam"],
  [["fr_0966", 1, 1.4, 30], JF("fr_1061", 1.1, { after: 30 }), "Frank"],
  [["rv_1064", 2.5, 1, 30], shots([["rv_1048", 0.3, 1, 60]])[0], "Ravi"],
];
export const batch47: Record<string, ReelConfig> = pinkify({
  AllPullsBowls: (() => {
    const list: (Shot | Sc)[] = PULL_RUN.flatMap(([p, b]) => [p, b]);
    let f = 0; const labels: any[] = [];
    for (const [p, b, name] of PULL_RUN) { f += p[3]; labels.push(one(f, b.d, name, "italic", 300, 96)); f += b.d; }
    return fast("ap1", list, (n) => [chic(0, 30, 300, [W1("all our bowls", 0)], 84), ...labels]);
  })(),
});

// ---- Batch 48: hexagon plant trellis: off the printer (fh_6263), assembled (fh_sk = the user's own assembly cut, sped up), in the pot (fh_0356) ----
export const batch48: Record<string, ReelConfig> = pinkify({
  PlantsPrint: fast("pl1", [["fh_6263", 1, 1.5, 45], ["fh_sk", 1, 4, 30], ["fh_sk", 21, 4, 30], ["fh_sk", 28, 4, 30], ["fh_sk", 38.5, 2, 45], ["fh_0356", 0.5, 1, 45], ["fh_0356", 6, 1, 60]],
    (n) => [chic(0, 180, 230, [W1("print it", 4, "italic"), W1("for your plants", 16, "italic", true)], 90), // both on the pink block: white text vanishes on the white table
      chic(180, n - 180, 1380, [W1("print it", 0, "italic"), W1("for your plants", 0, "italic", true)], 90)]), // in the pot the trellis fills the top, so the caption moves down
});

// ---- Batch 49: one part off the printer, then that same bowl assembled on the black wall, for every bowl with a pull take
// (no pull take for BamBam, Ravi, Bo or Amy's cream/pink, so they're left out) ----
const PART_THEN_BOWL: [Shot, Shot, string][] = [
  [["p_orange_4826", 4.4, 1.6, 42], ["k_orange2", 6, 1, 33], "Nellie"],
  [["p_green_peel", 3, 1.6, 42], ["c_green", 0.3, 1, 33], "Nugget"],
  [["p_mint_remove", 1, 1.6, 42], ["n_mint2", 3.5, 1, 33], "Jam"],
  [["r_olive", 2, 1.5, 42], ["c_diag", 0.3, 1, 33], "Phoebe"],
  [["p_terra_peel", 1, 2, 42], ["b_terra", 0.5, 1, 33], "Chips & Beer"],
  [["p_yellow_remove", 4, 1.6, 42], ["b_yp2", 0.5, 1, 33], "Teo"],
  [["t_purplepull", 5, 1.6, 42], ["k_bp2", 4, 1, 33], "Theo"],
  [["pu_9430", 2, 1.4, 42], ["pu_6160", 0.5, 1, 33], "Pumba"],
  [["se_6134", 2, 1.4, 42], ["se_6177", 0.5, 1, 33], "Swane & Eddy"],
  [["br_6183", 1.2, 1.3, 42], ["br_9574", 2.5, 1, 33], "Bruno"],
  [["bb_6282", 1.3, 1.6, 42], ["bb_0619", 4, 1, 33], "BamBam"],
  [["hb_6272", 3, 1.5, 42], ["hb_0399", 7, 1, 33], "Amy"],
  [["fr_0966", 1, 1.4, 42], ["fr_1060", 1, 1, 33], "Frank"],
  [["rv_1045", 2.1, 1.6, 42], ["rv_1048", 0.3, 1, 33], "Ravi"],
  [["ot_1215", 3, 1.6, 42], ["otn_1297", 0.3, 1, 48], "Otis"],
];
export const batch49: Record<string, ReelConfig> = pinkify({
  PartThenBowl: (() => {
    let f = 0; const labels: any[] = [];
    for (const [p, b, name] of PART_THEN_BOWL) { f += p[3]; labels.push(one(f, b[3], name, "italic", 300, 92)); f += b[3]; }
    return fast("ptb1", PART_THEN_BOWL.flatMap(([p, b]) => [p, b]), (n) => [chic(0, 42, 300, [W1("my camera roll", 0), W1("recently:", 0, "italic", true)], 70), ...labels]);
  })(),
});

// ---- Batch 50: Otis (green + sand wave double bowl, ot_*): pulls ot_1215 / ot_1223 (green) and ot_1228 (sand) on the black printer,
// halves pushed together on the desk ot_1229 (only 6-13 s and 18.5-22 s: a face is in frame at 1.5-5 s and 14-17.5 s), steel bowls in ot_1230,
// the dog on the rug in ot_1243 is Amy (our studio dog), not Otis; the click in hand on the black wall ot_1234 at 0.85 s (sound peak), finished on black ot_1240 / ot_1241, the dog on the rug ot_1243 (0-2.4 s) ----
export const batch50: Record<string, ReelConfig> = pinkify({
  OtWait: fast("ot1", [["ot_1215", 3, 1.6, 42], ["ot_1228", 1.2, 1.5, 42], ["ot_1223", 2.8, 1.6, 42], ["ot_1229", 7, 2.5, 39], JF("ot_1234", 0.85, { after: 30 }), ["otn_1298", 0.3, 1, 75]],
    (n) => [persist(n - 75, "wait until you see", "what this becomes", 230, 80), one(n - 75, 75, "a bowl for Otis.", "italic", 300, 86)]),
  OtProcessResult: beforeAfter("ot2", ["ot_1215", 2.2, 1.5, 105], ["otn_1297", 0.3, 1, 114], [[W1("Process.", 0, "bold")], [W1("Result.", 0, "bold")]], 260),
  OtClick: fast("ot3", [["ot_1223", 2.8, 1.6, 39], ["ot_1228", 1.2, 1.5, 39], JFC("ot_1234", 0.85, 45), ["otn_1297", 0.3, 1, 75]], (n) => [persist(n, "two colours.", "one click.", 230, 90)]),
  OtMeet: fast("ot4", [["ot_1243", 0.2, 1, 66], ["ot_1215", 3, 1.6, 36], ["ot_1228", 1.2, 1.6, 36], JF("ot_1234", 0.85, { after: 30 }), ["otn_1298", 0.3, 1, 75]],
    (n) => [one(0, 66, "this is Amy, our studio dog.", "italic", 260, 74), one(66, n - 141, "and today we made", "italic", 260, 80), one(n - 75, 75, "a bowl for Otis.", "italic", 260, 86)]),
  OtSteps: fast("ot5", [["ot_1224", 4, 2.5, 36], ["ot_1215", 3, 1.8, 36], ["ot_1228", 1.2, 1.8, 36], JF("ot_1234", 0.85, { after: 24 }), ["ot_1230", 4.6, 1.2, 45], ["ot_1243", 0.2, 1, 60], ["otn_1297", 0.3, 1, 60]],
    (n) => [one(0, 36, "1. new spool", "italic", 260, 76), one(36, 36, "2. print the green", "italic", 260, 76), one(72, 36, "3. print the sand", "italic", 260, 76), one(108, 39, "4. click", "italic", 260, 76),
      one(147, 45, "5. add the steel bowls", "italic", 260, 76), one(192, 60, "6. Amy checks it", "italic", 260, 76), one(252, n - 252, "done.", "italic", 260, 90)]),
  // spool change ot_1224: only the windows with no face (a face is in frame at 35-39 s and ~44 s)
  OtSpool: fast("ot6", [["ot_1224", 4, 2.5, 36], ["ot_1224", 48, 3, 33], ["ot_1224", 65, 3, 30], ["ot_1215", 3, 1.8, 36], ["ot_1228", 1.2, 1.8, 36], JF("ot_1234", 0.85, { after: 30 }), ["otn_1298", 0.3, 1, 75]],
    (n) => [persist(n - 75, "it all starts", "with a new spool", 230, 80), one(n - 75, 75, "Otis.", "italic", 300, 96)]),
});

// ---- Batch 51: the pulls reel, livelier: (1) the same bowls, shorter shots; (2) days of the week, one bowl a day, Sunday = Amy on the rug ----
const PTB = (name: string) => PART_THEN_BOWL.find((x) => x[2] === name)!;
const quick = ([p, b, name]: [Shot, Shot, string], pf: number, bf: number): [Shot, Shot, string] =>
  [[p[0], p[1] + (p[2] * (42 - pf)) / 60, p[2] * 1.15, pf] as Shot, [b[0], b[1], b[2], bf] as Shot, name];
export const batch51: Record<string, ReelConfig> = pinkify({
  // easy to print (one colour per part, no AMS) / easy to assemble (halves pushed together on the desk, face-free window) / easy to use (steel bowls in) / the click on black
  OtEasy: fast("ot7", [["ot_1215", 3, 1.6, 36], ["ot_1228", 1.2, 1.6, 36], ["ot_1229", 7, 1.5, 60], ["ot_1230", 1.8, 1.5, 60], JF("ot_1234", 0.85, { after: 24 }), ["otn_1298", 0.3, 1, 45]],
    (n) => [one(0, 72, "easy to print (no AMS)", "italic", 260, 62), one(72, 60, "easy to assemble", "italic", 260, 80),
      one(132, 60, "easy to use", "italic", 260, 80), one(192, n - 192, "Otis.", "italic", 300, 96)]),
  PartThenBowlFast: (() => {
    const list = PART_THEN_BOWL.map((x, i) => quick(x, i === 0 ? 36 : 24, i === PART_THEN_BOWL.length - 1 ? 45 : 21));
    let f = 0; const labels: any[] = [];
    for (const [p, b, name] of list) { f += p[3]; labels.push(one(f, b[3], name, "italic", 300, 92)); f += b[3]; }
    return fast("ptb2", list.flatMap(([p, b]) => [p, b]), () => [chic(0, 36, 300, [W1("my camera roll", 0), W1("recently:", 0, "italic", true)], 70), ...labels]);
  })(),
  PartThenBowlWeek: (() => {
    const days: [string, string][] = [["monday", "Nellie"], ["tuesday", "Jam"], ["wednesday", "Teo"], ["thursday", "Bruno"], ["friday", "BamBam"], ["saturday", "Otis"]];
    const list = days.map(([, n]) => quick(PTB(n), 30, 27));
    const shots: (Shot | Sc)[] = [...list.flatMap(([p, b]) => [p, b]), ["ot_1243", 0.2, 1, 66]];
    const caps: any[] = days.map(([d, n], i) => chic(i * 57, 57, 260, [W1(d + ":", 0), W1(n, 0, "italic", true)], 76));
    caps.push(chic(342, 66, 260, [W1("sunday:", 0), W1("Amy checks them all", 0, "italic", true)], 72));
    return fast("ptb3", shots, () => caps);
  })(),
});

// ---- Batch 52: all bowls, pull then result, five caption variants (hook / numbered / "off the plate" / layers / "a bowl for ...") ----
const ptbReel = (music: string, pf: number, bf: number, caps: { hook?: any[]; hookDur?: number; hookSize?: number; end?: string; src?: [Shot, Shot, string][]; pull?: (i: number, name: string) => string; bowl: (i: number, name: string) => string; size?: number }) => {
  const src = caps.src ?? PART_THEN_BOWL; const last = src.length - 1;
  const list = src.map((x, i) => quick(x, i === 0 && caps.hook ? caps.hookDur ?? 45 : pf, i === last ? bf + 24 : bf));
  let f = 0; const cs: any[] = [];
  list.forEach(([p, b, name], i) => {
    if (i === 0 && caps.hook) cs.push(chic(0, p[3], 300, caps.hook, caps.hookSize ?? 70));
    else if (caps.pull) cs.push(one(f, p[3], caps.pull(i, name), "italic", 300, caps.size ?? 80));
    f += p[3]; cs.push(one(f, b[3], caps.bowl(i, name), "italic", 300, caps.size ?? 88)); if (i === last && caps.end) cs.push(one(f, b[3], caps.end, "italic", 440, 66)); f += b[3];
  });
  return fast(music, list.flatMap(([p, b]) => [p, b]), () => cs);
};
export const batch52: Record<string, ReelConfig> = pinkify({
  PtbTellMe: ptbReel("pw1", 24, 21, { hook: [W1("tell me you print bowls", 0), W1("without telling me", 0, "italic", true)], hookDur: 54, hookSize: 78, bowl: (_, n) => n, size: 88 }),
  PtbNumbered: ptbReel("pw2", 27, 24, { bowl: (i, n) => `no. ${i + 1}: ${n}`, size: 80 }),
  PtbOffPlate: ptbReel("pw3", 24, 18, { pull: () => "off the plate", bowl: (_, n) => n }),
  PtbLayers: ptbReel("pw4", 24, 21, { hook: [W1("700 layers", 0), W1("per bowl", 0, "italic", true)], hookDur: 54, hookSize: 104, bowl: (_, n) => n }),
  PtbBowlFor: ptbReel("pw5", 33, 27, { hook: [W1("wait until you see", 0), W1("what this becomes", 0, "italic", true)], hookDur: 60, hookSize: 80, bowl: (_, n) => `a bowl for ${n}.`, size: 70 }),
});

// ---- Batch 53: the all-bowls pulls reel, STL versions ----
export const batch53: Record<string, ReelConfig> = pinkify({
  PtbStl: ptbReel("pst1", 24, 21, { hook: [W1("all of these started", 0), W1("as an STL file", 0, "italic", true)], hookDur: 57, hookSize: 80, bowl: (_, n) => n, end: "STL files for every bowl" }),
  PtbStlSteps: ptbReel("pst2", 27, 24, { hook: [W1("download.", 0), W1("slice.", 0, "italic", true), W1("print.", 0)], hookDur: 57, hookSize: 90, bowl: (_, n) => n, end: "your turn." }),
});

// ---- Batch 54: the single (round) bowls only, in a row: Jam (mint), Teo (three layers), Ravi (white + pink), Pumpkin (pk_*), single Honeycomb (hc_*, red). Everything else we make is a double bowl.
// Each: printing, the part comes off the plate, the finished bowl on the black wall (last shot of a bowl is always on black) ----
export const batch54: Record<string, ReelConfig> = pinkify({
  SingleBowls: (() => {
    // 7 bowls x (print 14 + off the plate 18 + finished 32 frames) = 448 frames, under 15 s
    const list: Shot[] = [
      ["print_mint", 1, 4.5, 14], ["p_mint_remove", 1, 3.5, 18], ["n_mint2", 3.5, 1, 32],
      ["p_yellow", 6, 4.5, 14], ["p_yellow_remove", 4, 3.5, 18], ["b_yp2", 0.5, 1, 32],
      ["rv_1045", 2.1, 4.5, 14], ["rv_1048", 0.3, 1.8, 50],
      ["pk_9362", 12.5, 4, 14], ["pk_9366", 4.4, 3.2, 18], ["pk_9369", 4.0, 1, 32],
      ["hc_9669", 5.5, 5, 14], ["hc_9699", 6.6, 3.2, 18], ["hc_9714", 2.0, 1, 32],
      ["fa_2531", 3.3, 4.5, 14, { zoom: [1.0, 1.0] }], ["fa_2649", 3.5, 3.2, 18, { zoom: [1.45, 1.5], origin: "42% 80%" }], ["fa_2661", 4.4, 0.65, 32],
      ["wv_2669", 10, 3.6, 14], ["wv_2673", 4.6, 3.2, 18], ["wv_2674", 8.0, 0.7, 32],
    ];
    const names: [number, string][] = [[2, "Jam"], [5, "Teo"], [7, "Ravi"], [10, "Pumpkin"], [13, "Honeycomb"], [16, "Facet"], [19, "Wave"]];
    let f = 0; const caps: any[] = [chic(0, 45, 300, [W1("print it for your dog", 0), W1("or for your shop", 0, "italic", true)], 70)];
    list.forEach((x, i) => { const nm = names.find(([k]) => k === i); if (nm) { const st = i === 2 ? 48 : f; caps.push(one(st, f + x[3] - st, nm[1], "italic", 300, 96)); } f += x[3]; });
    return fast("sb1", list, () => caps);
  })(),
});

// ---- Batch 55: Lia (pink + grey wave double bowl, li_*: parts li_2028 / li_2029 on the desk, joins li_2036 (click 1.85 s), finished li_2037 / li_2032 / li_2033,
// packing li_6476 / li_6478, both sped up; faces at li_6476 1.5-3 s and 13.5 s, li_6478 0.5-1.6 s, li_2028 0-3 s are skipped), the wave bowls in a row,
// the year recap, and the process + family studio (prn_1015-1018: dad and the kids are from behind except prn_1017 6.5-8.7 and prn_1018 6.2-7.8: dad in profile, skipped) ----
const LIA: [Shot, Shot, string] = [["li_2028", 44, 2, 42], ["li_2037", 2.2, 1, 48], "L\u00eda"];
export const batch55: Record<string, ReelConfig> = pinkify({
  LiaBeforeAfter: beforeAfter("la1", ["li_2028", 14, 4, 90], ["li_2037", 2.2, 1, 120], [[W1("before.", 0, "bold")], [W1("after.", 0, "bold")]], 260),
  LiaClick: fast("la2", [["li_2028", 44, 2, 45], JF("li_2036", 1.85, { after: 30 }), ["li_2037", 2.2, 1, 75]],
    (n) => [persist(n - 75, "from a pile of parts", "to a bowl", 230, 80), one(n - 75, 75, "L\u00eda.", "italic", 300, 96)]),
  LiaPack: fast("la3", [["li_6476", 0, 1.5, 22], ["li_6476", 3.4, 3, 94], ["li_6478", 2.2, 3, 90], ["li_2037", 2.2, 1, 75]],
    (n) => [chic(0, n - 75, 230, [W1("pack an order with me", 0, "italic", true)], 76), one(n - 75, 75, "L\u00eda.", "italic", 300, 96)]),
  WaveThree: fast("wv1", [["ot_1215", 3, 1.6, 42], JF("ot_1234", 0.85, { label: "Otis", after: 30 }), ["pu_9430", 2, 1.4, 42], JF("pu_6158", 5.8, { label: "Pumba", after: 30 }),
    ["li_2028", 44, 2, 42], JF("li_2036", 1.85, { label: "L\u00eda", after: 45 }), ["d_tongue", 0, 1, 63], ["dog2", 0.3, 1, 45]], (n) => [persist(n - 108, "our most popular model", "so far", 100, 66), one(n - 108, 108, "and many other happy dogs", "italic", 1460, 64),
      one(42, 45, "Otis", "italic", 330, 96), one(129, 45, "Pumba", "italic", 330, 96), one(216, 60, "L\u00eda", "italic", 330, 96)]),
  YearInBowls: ptbReel("yr1", 24, 21, { src: [...PART_THEN_BOWL, LIA], hook: [W1("2026 in bowls", 0), W1("our year and", 0, "italic", true), W1("most popular models", 0, "italic", true)], hookDur: 63, hookSize: 76, bowl: (_, n) => n, end: "thank you for 2026" }),
  ProcFamily: (() => {
    const L: (Shot | Sc)[] = [["prn_1015", 0.2, 1, 60], ["prn_1017", 3.4, 1, 45], ["p_mint_load", 5, 1.5, 45], D(PR.close, 45), ["p_green_peel", 3, 1.6, 42], ["c_green", 0.3, 1, 45],
      ["prn_1018", 0.2, 1, 60], ["ot_1243", 0.2, 1, 60], ["mp_9372", 0.5, 1, 60, { zoom: [1.1, 1.5] }]];
    const before = sumD(L.slice(0, 7));
    return fast("fam2", L, (n) => [persist(n, "how a bowl gets made", "in our family studio", 230, 70),
      ...runs([["the team", [L[0], L[1]]], ["a new spool", [L[2]]], ["printing", [L[3]]], ["off the plate", [L[4]]], ["a bowl", [L[5]]], ["made in Barcelona", [L[6]]]], 68),
      one(before, 60, "quality assistant", "italic", 440, 72), bottom(before + 60, 60, "printed all over the world", 72)]);
  })(),
});

// ---- Batch 56: ski day highlights (ski_*: 48 phone / action-cam clips of the kids on the slope). Close-ups with faces (ski_09, ski_35, ski_37, ski_47) and the
// kids facing the camera in the open are skipped or kept short; mostly distance shots, from behind, lift top-down views (helmets only) and the sunset ones ----
export const batch56: Record<string, ReelConfig> = pinkify({
  SkiHighlights: fast("sk9", [
    ["ski_16", 1, 1.2, 30], ["ski_48", 0.5, 1, 24], ["ski_13", 1, 1, 30], ["ski_14", 3, 1, 24], ["ski_18", 2, 1, 30], ["ski_36", 2, 1.4, 36], ["ski_19", 4, 1.2, 30],
    ["ski_08", 1, 1.2, 24], ["ski_23", 2, 1, 30], ["ski_33", 1, 1, 30], ["ski_43", 1, 1, 24], ["ski_11", 1, 1.6, 30], ["ski_41", 1, 1, 30], ["ski_07", 0.5, 1, 24],
    ["ski_32", 2, 1.4, 30], ["ski_17", 0.3, 1, 24], ["ski_38", 1, 1.3, 30], ["ski_27", 2, 1.2, 30], ["ski_12", 3, 1, 24], ["ski_45", 2, 1.1, 30], ["ski_34", 1, 1.3, 30], ["ski_08", 3, 1.3, 36],
  ], () => []),
});

// ---- Batch 57: New Year / 2026 recap themes (27 reels). Dog clips: no top caption over d_tongue / d_studio (head at the top). Kids: only from behind
// (prn_1016 0.2-3 s, prn_1015 0.2-4 s). Spanish versions for Reyes Magos. ----
const BKN: Record<string, Shot> = { otis: ["otn_1298", 0.3, 1, 45], otis2: ["otn_1297", 0.3, 1, 45], lia: ["li_2037", 2.2, 1, 45], ravi: ["rv_1048", 0.3, 1, 45], bamb: ["bb_0619", 4, 1, 45], frank: ["fr_1060", 1, 1, 45] };
const SPOOL: Shot = ["p_mint_load", 5, 1.5, 45];
export const batch57: Record<string, ReelConfig> = pinkify({
  // 2026 recap, studio and makers
  Ny01Leaving: listReel("ny01", "things we're leaving", "behind in 2026", [G("failed prints", [["fail", 1, 1, 45]]), G("tangled filament", [["fail", 2.5, 0.6, 45]]), G("beige", [D(BK.swane, 45)]), G("hello, colour", [D(BK.orange, 24), D(BK.pyr, 24), D(BKN.otis, 30)])], 68),
  Ny02FirstYear: fast("ny02", [D(PR.spool, 45), D(PR.close, 45), ["as_6831", 2.6, 1, 45], D(BK.amy, 45), D(BK.honey, 45), D(BKN.lia, 45)],
    (n) => [persist(n, "our first year", "as a tiny print studio", 230, 72), bottom(0, n, "since June 1", 64)]),
  Ny03InPrints: fast("ny03", [D(PR.close, 24), D(PR.green, 24), D(PR.blue, 24), D(PR.theo, 24), D(PR.pumba, 24), D(PR.swane, 24), D(PR.honey, 24), D(PR.bruno, 24), D(BKN.otis2, 36)],
    (n) => [persist(n, "2026", "in prints", 230, 104)]),
  Ny04MapFilled: fast("ny04", [MAP.pin, MAP.new1, MAP.new2, MAP.new3, MAP.eu, MAP.world, MAP.am, MAP.aus], (n) => [chic(0, n, 230, [W1("2026:", 0), W1("the year the map", 0, "italic", true), W1("filled up", 0, "italic", true)], 72)]),
  Ny05EveryStar: fast("ny05", [["mp_0605", 0, 1, 15, { zoom: [1.6, 1.7], origin: "35% 30%" }], MAP.pin2, MAP.wall, MAP.new3, MAP.close, MAP.world], (n) => [persist(n, "every star we added", "in 2026", 230, 78)]),
  Ny06NyePrinter: fast("ny06", [["print_wide", 0.5, 1, 60], D(PR.close, 60), ["print_mint", 3, 0.5, 60], ["th_p3", 0, 3, 45, NAPS]],
    (n) => [persist(n, "POV: your printer works", "through New Year's Eve", 230, 66), bottom(n - 90, 90, "11:59 pm", 80)]),
  Ny07Me2027: fast("ny07", [D(BK.orange, 24), D(BK.blue, 24), D(BK.green, 24), D(BK.mint, 24), D(BK.pyr, 24), D(BK.honey, 24), D(BKN.otis, 24), D(BKN.lia, 24), D(BKN.ravi, 24), D(BK.terra, 30)],
    (n) => [persist(n, "2027 me:", "more colors, no beige", 230, 80)]),
  Ny08NewSpool: fast("ny08", [D(PR.spool, 45), SPOOL, ["ot_1224", 4, 2.5, 36], ["ot_1224", 65, 3, 30], D(PR.close, 45), D(BK.mint, 45)], (n) => [persist(n, "new year,", "new spool", 230, 100)]),
  Ny09IfPrint: fast("ny09", [["fail", 1, 1, 60], ["fail", 2.5, 0.7, 45], ["ot_1215", 3, 1.6, 42], JF("ot_1234", 0.85, { after: 30 }), D(BKN.otis, 60)],
    (n) => [chic(0, n, 250, [W1("if 2026 was a print:", 2)], 72), bottom(0, 105, "it started like this", 70), bottom(105, n - 105, "and ended like this", 70)]),
  Ny10Sign: fast("ny10", [["p_lineup", 0.3, 1, 45], D(PR.close, 30), ["as_6831", 2.6, 1, 30], ["box", 0, 0.7, 30], D(BKN.lia, 30), MAP.world], (n) => [chic(0, n, 230, [W1("this is your sign", 0), W1("to start printing", 0, "italic", true), W1("to sell in 2027", 0, "italic", true)], 70)]),
  // New Year with the dog
  Ny21AmyResolutions: listReel("ny21", "Amy's", "2027 resolutions", [G("1. more treats", [["d_treat", 5, 1, 60]]), G("2. longer walks by the sea", [["d_marina", 0.5, 1, 60]]), G("3. a nap on every sofa", [["d_sofa", 1.5, 1, 60]]),
    G("4. supervise every print", [["ot_1243", 0.2, 1, 60]]), G("5. zero beige", [D(BK.honey, 45)])], 62, 76),
  Ny22NewBowl: fast("ny22", [D(BKN.lia, 36), D(BKN.otis, 36), D(BKN.ravi, 36), D(BK.honey, 36), ["dog2", 0, 1, 60]], (n) => [persist(n, "new year,", "new bowl", 230, 100)]),
  Ny28Pov1225: fast("ny28", [["print_wide", 0.5, 1, 60], D(PR.close, 45), ["n_pack", 4, 2.5, 45], ["box", 0, 0.7, 45], D(BKN.frank, 45)],
    (n) => [chic(0, n, 230, [W1("POV: you're a", 0), W1("3D printing person", 0), W1("and it's December 25", 0, "italic", true)], 64), bottom(n - 90, 90, "(the printer is still running)", 58)]),
  Ny29Santa: fast("ny29", [["n_workshop", 1, 2, 45], ["w_8791", 0.5, 1.5, 45], ["prn_1015", 0.2, 1, 60], ["li_6476", 3.4, 3, 60], ["w_8799", 0, 1.6, 45], D(BK.honey, 45)],
    (n) => [persist(n, "Santa's workshop", "(ours, in Barcelona)", 230, 80)]),
  // kids' pegboard (gifts)
  Ny37GiftsKids: listReel("ny37", "christmas gifts for kids", "you can 3D print", [G("a cup with bunny ears", [d(SKP.bunny, 30), SKW.bunny]), G("a basket", [d(SKD.baskets, 30), SKW.basket]), G("tiny drawers", [d(SKD.drawers, 30), SKW.drawers]),
    G("a hook for teddies", [d(SKD.hook, 30), SKW.hook]), G("a heart lamp", [d(SKD.lamp, 30), SKW.lampOn])], 62, 66),
  Ny38PrintedGirls: listReel("ny38", "what we printed", "for our girls this year", [G("our helpers", [["prn_1016", 0.2, 1, 45]]), G("a bunny cup", [d(SKP.bunny, 30), SKW.bunny]), G("a basket", [d(SKP.pink, 30), SKW.basket]),
    G("tiny drawers", [d(SKO.drawers, 30), SKW.drawers]), G("a heart lamp", [d(SKD.lamp, 30), SKW.lamp])], 62, 68),
  Ny39KidsGlow: fast("ny39", [["sk_0213", 0.2, 0.2, 90], SKW.wall, d(SKW.stripes, 40), d(SKW.hook, 40), ["sk_0432", 2, 1.5, 45], d(SKW.lamp, 45)],
    (n) => [persist(n, "kids' room glow-up", "for 2027", 230, 76), bottom(0, 90, "before", 70), bottom(90, n - 90, "after", 70)]),
  Ny40KidsAsked: listReel("ny40", "things our kids asked", "the printer for this year", [G("a bunny cup", [d(SKO.bunny, 30), SKW.bunny]), G("tiny drawers", [d(SKO.drawersL, 30), SKW.drawers]), G("a lamp that glows", [SKW.lampOn]),
    G("a hook for teddies", [d(SKD.hook, 30), SKW.hook]), G("and a bowl for Amy", [["dog2", 0, 1, 60]])], 60, 64),
  // Reyes Magos (Spanish)
  Ny41ReyesAmy: listReel("ny41", "lo que los Reyes", "trajeron a Amy", [G("un cuenco con su nombre", [["dog", 0.3, 1, 60]]), G("mucho cariño", [["am_0601", 2, 1, 60]]), G("premios, claro", [["d_treat", 5, 1, 60]]), G("y paseos junto al mar", [["d_marina", 0.5, 1, 60]])], 62, 74),
  Ny42ReyesImprimen: listReel("ny42", "los Reyes Magos", "imprimen en 3D", [G("Melchor carga el filamento", [SPOOL]), G("Gaspar vigila la primera capa", [D(PR.close, 45)]), G("Baltasar saca la pieza", [["as_6831", 2.6, 1, 45]]), G("y la entregan", [D(BKN.lia, 45)])], 58, 72),
  Ny43Carta: listReel("ny43", "carta a los Reyes Magos", "de una impresora 3D", [G("quiero más filamento", [D(PR.spool, 45)]), G("menos spaghetti", [["fail", 1, 1, 45]]), G("una primera capa perfecta", [D(PR.green, 45)]), G("y muchos perros felices", [["dog", 0.3, 1, 60]])], 60, 62),
  Ny442026Capas: fast("ny44", [D(PR.honey, 45), ["se_9452", 10, 8, 45], ["hb_0374", 4, 8, 45], D(PR.bruno, 45), JF("br_9574", 0.95, { after: 30 }), D(BKN.otis, 45)],
    (n) => [persist(n, "2026", "en capas", 230, 100), bottom(0, n, "cada cuenco: unas 700 capas", 58)]),
  Ny45Adios: fast("ny45", [["fail", 1, 1, 45], ["fail", 2.5, 0.6, 30], D(BK.swane, 30), D(BK.orange, 24), D(BK.blue, 24), D(BK.green, 24), D(BK.mint, 24), D(BKN.lia, 24), D(BKN.otis, 45)],
    (n) => [persist(n, "adiós 2026,", "hola 2027", 230, 90), bottom(n - 165, 165, "colores sí, beige cero", 66)]),
  // for makers
  Ny46Midnight: fast("ny46", [["print_wide", 0.5, 1, 60], D(PR.close, 60), ["print_mint", 5, 0.5, 60], D(PR.wide, 45)],
    (n) => [chic(0, n, 230, [W1("3D printing people", 0), W1("on New Year's Eve:", 0), W1("checking the printer", 0, "italic", true), W1("at midnight", 0, "italic", true)], 62)]),
  Ny47At1159: fast("ny47", [["print_wide", 0.5, 1, 60], D(PR.close, 60), ["print_blue", 0.5, 0.5, 60], D(PR.wide, 45)], (n) => [chic(0, 90, 230, [W1("me at 11:59 pm", 0), W1("on New Year's Eve:", 0)], 68), chic(90, n - 90, 230, [W1("me at 11:59 pm", 0), W1("on New Year's Eve:", 0), W1("is the print still going?", 0, "italic", true)], 68)]),
  Ny48Only2026: listReel("ny48", "things only 3D printing people", "did in 2026", [G("named a spool", [["unbox", 3, 1.5, 45]]), G("watched the first layer like a movie", [D(PR.green, 45)]), G("celebrated a perfect plate pop", [["as_6831", 2.6, 1, 45]]),
    G("grieved over spaghetti", [["fail", 1, 1, 45]]), G("said “just one more colour”", [["b_spools", 0, 1, 45]])], 50, 52),
  Ny49Filament: fast("ny49", [["b_spools", 0, 1, 60], ["unbox", 3, 1.5, 45], ["b_spools", 0, 0.7, 45], SPOOL, ["t_load", 4, 2, 45]], (n) => [persist(n, "the 3D printing resolution nobody keeps:", "“I'll organize my filament”", 230, 56)]),
});

// ---- Batch 58: the new map clips (Dec 26, IMG_2496-2530): the FINAL star placement only (one person, no fail, no head, no third hand), zoomed to the place:
// Americas (2524, 2520, 2510, 2518), Europe (2509, 2512, 2513, 2514), Asia-Pacific (2525b, 2525c); then the overview pan of the whole map (2530, latest).
// Skipped: head in frame (2517, 2525 start, 2511 at 34 s), a third hand (2502, 2507, 2509 first take, 2519, 2523), fails/double takes. ----
const ZA = { zoom: [1.5, 1.5] as [number, number], origin: "22% 42%" }, ZE = { zoom: [1.5, 1.5] as [number, number], origin: "88% 30%" }, ZP = { zoom: [1.4, 1.4] as [number, number], origin: "72% 72%" };
export const batch58: Record<string, ReelConfig> = pinkify({
  // v3: same cut with the 2026 results text; v4: same cut with no text at all
  MapNewStars3: (() => {
    const L: Shot[] = [
      ["mn_2509", 2.2, 0.85, 42, ZE],
      ["mn_2510", 3.3, 0.85, 46, ZA],
      ["mn_2512", 3.6, 0.85, 42, ZE],
      ["mn_2513", 3.0, 0.85, 35, ZE],
      ["mn_2514", 2.9, 0.85, 35, ZE],
      ["mn_2518", 3.1, 0.85, 42, ZA],
      ["mn_2520", 2.7, 0.85, 42, ZA],
      ["mn_2524", 3.6, 0.85, 42, ZA],
      ["mn_2525b", 3.4, 0.85, 49, ZP],
      ["mn_2525c", 1.6, 0.85, 35, ZP],
      ["mn_2530", 0, 1, 245]];
    const n = sumD(L); const over = 245;
    return fast("mp3", L, () => [chic(0, 75, 190, [W1("our 2026", 0, "italic", true)], 96), chic(75, n - 75, 190, [W1("orders landed", 0), W1("in 106 cities in 27 countries", 0, "italic", true)], 60)]);
  })(),
  MapNewStars4: (() => {
    const L: Shot[] = [
      ["mn_2509", 2.2, 0.85, 42, ZE],
      ["mn_2510", 3.3, 0.85, 46, ZA],
      ["mn_2512", 3.6, 0.85, 42, ZE],
      ["mn_2513", 3.0, 0.85, 35, ZE],
      ["mn_2514", 2.9, 0.85, 35, ZE],
      ["mn_2518", 3.1, 0.85, 42, ZA],
      ["mn_2520", 2.7, 0.85, 42, ZA],
      ["mn_2524", 3.6, 0.85, 42, ZA],
      ["mn_2525b", 3.4, 0.85, 49, ZP],
      ["mn_2525c", 1.6, 0.85, 35, ZP],
      ["mn_2530", 0, 1, 245]];
    return fast("mp4", L, () => []);
  })(),
  // v2: only the moment the star is pressed in and the hand leaves (about a second per take), slightly slowed (0.85x)
  MapNewStars2: (() => {
    const L: Shot[] = [
      ["mn_2509", 2.2, 0.85, 42, ZE],
      ["mn_2510", 3.3, 0.85, 46, ZA],
      ["mn_2512", 3.6, 0.85, 42, ZE],
      ["mn_2513", 3.0, 0.85, 35, ZE],
      ["mn_2514", 2.9, 0.85, 35, ZE],
      ["mn_2518", 3.1, 0.85, 42, ZA],
      ["mn_2520", 2.7, 0.85, 42, ZA],
      ["mn_2524", 3.6, 0.85, 42, ZA],
      ["mn_2525b", 3.4, 0.85, 49, ZP],
      ["mn_2525c", 1.6, 0.85, 35, ZP],
      ["mn_2530", 0, 1, 245]];
    const n = sumD(L); const over = 245;
    return fast("mp2", L, () => [chic(0, 75, 200, [W1("new stars", 0), W1("on our map", 0, "italic", true)], 84), chic(n - over, over, 200, [W1("the map", 0), W1("right now", 0, "italic", true)], 84)]);
  })(),
  MapNewStars: (() => {
    const L: Shot[] = [
      ["mn_2509", 0, 1.2, 80, ZE],
      ["mn_2510", 0.4, 1.3, 90, ZA],
      ["mn_2512", 0.5, 1.4, 90, ZE],
      ["mn_2513", 0, 1.4, 80, ZE],
      ["mn_2514", 0.3, 1.4, 84, ZE],
      ["mn_2518", 0.3, 1.3, 80, ZA],
      ["mn_2520", 0.3, 1.3, 80, ZA],
      ["mn_2524", 0.8, 1.3, 90, ZA],
      ["mn_2525b", 0.5, 1.3, 90, ZP],
      ["mn_2525c", 0, 1.1, 75, ZP],
      ["mn_2530", 0, 1, 250]];
    const n = sumD(L); const over = 250;
    return fast("mp1", L, () => [chic(0, 90, 200, [W1("new stars", 0), W1("on our map", 0, "italic", true)], 84), chic(n - over, over, 200, [W1("the map", 0), W1("right now", 0, "italic", true)], 84)]);
  })(),
  BowlsOnBlack: (() => { // every join (halves click together), single bowls: the steel bowl dropping in; no text
    const joins: Sc[] = [...ALL_JOINS2.filter(([c]) => c !== "fr_1061").map(([c, t]) => [c, t] as [string, number]), ["fr_1061", 1.1], ["ot_1234", 0.85], ["li_2036", 2.5]].map(([c, t]) => JF(c as string, t as number, { after: 21 }));
    const singles: Shot[] = [["z_mint", 0.2, 1, 42], ["rv_1065", 1.1, 1, 48], ["pk_9369", 2.6, 1, 48]];
    return fast("bk1", [...joins, ...singles], () => []);
  })(),
});

// ---- Batch 59: Facet (single bowl: faceted pink base with a zigzag rim, white top with a paw, steel bowl; fa_*). Printing fa_2531 / fa_2532, the base off the plate fa_2555 (plate crack 1.16 s),
// the white top seats at 9.2 s in fa_2649, the steel bowl drops at 2.24 s in fa_2652, finished on black fa_2651 / fa_2661. The base as a crown on the younger girl: fa_2559 (from behind only until 5.1 s,
// her face shows after), fa_2563 (all from behind until 3 s, then dad in profile) ----
const FZ = { zoom: [1.45, 1.5] as [number, number], origin: "42% 80%" }, FH = { zoom: [1.22, 1.26] as [number, number], origin: "45% 74%" }, FB = { zoom: [1.25, 1.32] as [number, number], origin: "45% 62%" };
const FZ0 = { zoom: [1.0, 1.0] as [number, number] };
const FA = {
  pull: ["fa_2649", 3.5, 1, 45, FZ] as Shot, // the pink base comes off the plate (fa_2649, 3.5-5 s)
  top: (after: number): Shot => ["fa_2649", 6.8, 1.6, 45 + after, { ...FZ, snapAt: 45 }],
  steel: (after: number): Shot => ["fa_2652", 1.34, 0.9, 30 + after, { ...FH, snapAt: 30 }],
  done: ["fa_2661", 4.4, 0.65, 75] as Shot,
};
const faCrown = (music: string, l: [string, string][]) => fast(music, [["fa_2559", 2.6, 1, 75, { y: 60, zoom: [1.08, 1.1] }], ["fa_2563", 0.2, 1, 45, { zoom: [1.5, 1.6], origin: "10% 45%" }], FA.top(30), FA.steel(30), FA.done],
  (n) => [[0, 120, 110], [120, 135, 230], [n - 75, 75, 230]].map(([f, d, top], i) => chic(f, d, top, [W1(l[i][0], 0), W1(l[i][1], i ? 8 : 0, "italic", true)], 66)));
export const batch59: Record<string, ReelConfig> = pinkify({
  FaCrown: faCrown("fa1", [["she thinks", "it's a crown"], ["we think", "it's a bowl"], ["the dog thinks", "it's dinner"]]),
  FaCrownEs: faCrown("fa2", [["ella cree que es", "una corona"], ["nosotros, que es", "un comedero"], ["el perro, que es", "la cena"]]),
  FaSteps: fast("fa3", [["fa_2531", 3.3, 1.4, 45], FA.pull, FA.top(30), FA.steel(30), FA.done],
    (n) => ([[0, 90, "magenta", "goes first"], [90, 75, "white", "goes on top"], [165, 60, "steel", "goes in"], [225, n - 225, "dinner", "goes here"]] as [number, number, string, string][]).map(([f, d, a, b]) => chic(f, d, 230, [W1(a, 0, "italic"), W1(b, 0)], 78))),
  FaBeforeAfter: beforeAfter("fa4", ["fa_2532", 0.3, 1, 90], ["fa_2651", 4.6, 0.8, 105, FB], [[W1("before.", 0, "bold")], [W1("after.", 0, "bold")]], 260),
  FaSteel: fast("fa5", [["fa_2661", 2, 0.65, 60], FA.steel(45), ["fa_2651", 4.8, 0.8, 75, FB]],
    (n) => [chic(0, 60, 230, [W1("yes,", 0), W1("it's 3D printed", 0, "italic", true)], 76), chic(60, n - 60, 230, [W1("but the bowl", 0), W1("is steel", 0, "italic", true)], 76), one(135, n - 135, "food and water only touch the steel", "serif", 1460, 46)]),
  FaNoAms: fast("fa6", [["fa_2532", 1, 1.6, 45], FA.pull, FA.top(30), ["fa_2652", 3.1, 0.9, 75, FH]], (n) => [persist(n, "two colours.", "no AMS.", 230, 90)]),
  // the takes' own sound is mixed under the music (mix_real.py), so these shots run at 1x
  FaSounds: fast("fa7", [["fa_2649", 3.5, 1, 60, FZ], ["fa_2649", 8.2, 1, 60, { ...FZ, snapAt: 30 }], ["fa_2652", 1.24, 1, 60, { ...FH, snapAt: 30 }], FA.done],
    (n) => [one(0, 60, "crack.", "italic", 260, 96), one(60, 60, "stack.", "italic", 260, 96), one(120, 60, "clink.", "italic", 260, 96), one(180, n - 180, "dinner.", "italic", 260, 96)]),
  FaEasy: fast("fe1", [["fa_2531", 3.3, 1.4, 36, FZ0], FA.pull, FA.top(54), FA.steel(18), FA.done],
    (n) => [chic(0, 72, 230, [W1("easy to print", 0), W1("(no AMS)", 0, "italic", true)], 78), chic(72, 99, 230, [W1("easy to assemble", 0), W1("(glue in)", 0, "italic", true)], 78), chic(171, n - 171, 230, [W1("easy to use", 0), W1("(steel bowl drops in)", 0, "italic", true)], 78)]),
});

// ---- Batch 60: family studio reels from the process folder: kf_4573/4574/4576/4581 (the kids sort printed pieces, dad at the printers; backs, hair and hands only;
// kf_4581 4.2-6.8 s skipped: dad's face turns), prn_1015-1018 (safe windows as in batch 55), f_tools (pegboard), f_drawing (kids' drawing), qc_new (quality assistant) ----
export const batch60: Record<string, ReelConfig> = pinkify({
  FamHelpers: fast("ff1", [["pf_2568", 0.3, 1, 54], ["kf_4581", 0.2, 1, 45], ["kf_4573", 0.2, 1, 60], ["pf_2569", 1, 1, 54], ["fa_2559", 2.6, 1, 54, { y: 60, zoom: [1.08, 1.1] }], ["kf_4576", 8, 1, 60], ["kf_4573", 6.8, 1, 54], ["kf_4581", 7.2, 1, 45]],
    (n) => [chic(0, 267, 230, [W1("our little", 0), W1("helpers", 0, "italic", true)], 92), chic(267, 114, 230, [W1("sorting", 0), W1("the prints", 0, "italic", true)], 84), chic(381, n - 381, 230, [W1("Saturday", 0), W1("shift", 0, "italic", true)], 92)]),
  FamPov: fast("ff2", [["prn_1015", 0.2, 1, 54], ["prn_1016", 0.2, 1, 54], ["pf_2569", 2, 1, 54], ["prn_1018", 0.2, 1, 60], ["fa_2559", 2.6, 1, 60, { y: 60, zoom: [1.08, 1.1] }], ["kf_4574", 5.5, 1, 60], ["pf_2580", 0.5, 1, 54], ["kf_4576", 8, 1, 60]],
    (n) => [chic(0, 108, 230, [W1("POV:", 0), W1("your family is your team", 0, "italic", true)], 80), one(108, 114, "dad runs the printers", "italic", 230, 72), one(222, 174, "the kids run quality control", "italic", 230, 66), one(396, n - 396, "small family studio", "italic", 230, 78)]),
  FamWeek: (() => {
    const days: [string, string, Shot][] = [["monday", "we print", D(PR.close, 45)], ["tuesday", "we pull", ["p_green_peel", 3, 1.6, 45]], ["wednesday", "we assemble", ["c_green", 0.3, 1, 45]],
      ["thursday", "we pack", ["li_6476", 3.4, 3, 45]], ["friday", "dad", ["pf_2569", 2, 1, 45]], ["saturday", "the kids sort", ["kf_4573", 6.8, 1, 45]]];
    const L: Shot[] = [...days.map((x) => x[2]), ["ot_1243", 0.2, 1, 60]];
    const caps: any[] = days.map(([d, t], i) => chic(i * 45, 45, 230, [W1(d + ":", 0), W1(t, 0, "italic", true)], 78));
    caps.push(bottom(270, 60, "sunday: Amy checks it all", 64));
    return fast("ff3", L, () => caps);
  })(),
  FamMean: fast("ff5", [["pf_2568", 0.3, 1, 54], ["kf_4581", 0.2, 1, 45], ["pf_2569", 3, 1, 54], ["kf_4573", 0.2, 1, 54], ["fa_2559", 2.6, 1, 54, { y: 60, zoom: [1.08, 1.1] }], ["kf_4574", 5.5, 1, 54], ["pf_2580", 0.5, 1, 45], ["kf_4576", 8, 1, 54], ["pf_2579", 0.2, 1, 60]],
    (n) => [chic(0, n, 230, [W1("this is what we mean", 0), W1("when we say", 0), W1("\u201ca small family studio\u201d", 0, "italic", true)], 70)]),
  FamTools: fast("ff4", [["f_tools", 0, 1, 45], ["f_drawing", 0.3, 1, 45], ["qc_new", 0.5, 0.8, 60], ["prn_1017", 3.4, 1, 45], ["fa_2563", 0.2, 1, 45, { zoom: [1.5, 1.6], origin: "10% 45%" }], ["pf_2579", 0.2, 1, 60], ["kf_4573", 6.8, 1, 75]],
    (n) => [one(0, 45, "tools.", "italic", 230, 100), one(45, 45, "inspiration.", "italic", 230, 92), bottom(90, 60, "quality control.", 84), one(150, 45, "work.", "italic", 230, 100), chic(195, n - 195, 230, [W1("this is what we mean", 0), W1("when we say", 0), W1("\u201ca family studio\u201d", 0, "italic", true)], 70)]),
});

// ---- Batch 61: voiced reels (Kokoro am_michael 1.1x; the Spanish one is macOS Eddy es_ES), one sentence per scene with process footage matched to the words; subtitles at the bottom ----
const VD: Record<string, number[]> = {
  vn1: [3.31, 3.57, 2.57, 1.81], vn2: [1.31, 3.58, 5.6, 0.64, 1.68, 1.49], vn3: [1.81, 1.59, 2.92, 1.52, 1.97], vn4: [2.03, 0.59, 4.11, 1.15, 2.91], vn5: [1.93, 1.5, 3.98, 1.18, 2.65],
  vn6: [2.24, 1.03, 4.86, 3.71],
  vf1: [1.52, 3.74, 0.77, 1.10, 1.78], vf2: [3.04, 2.14, 2.91, -2.0, 0.70], vf3: [1.95, 1.69, 1.78, 2.71, 1.14], vf4: [3.48, 0.93, 2.24, 1.45, 1.54, 1.75], vf5: [1.61, 3.08, 1.53, 2.18, 0.87],
  vf6: [1.76, 1.0, 1.39, 2.08, 2.76], vf7: [1.88, 2.22, 1.52, 1.46, 3.16], vf8: [2.6, 2.5, 1.31, 1.32, 1.23],
  ve1: [2.11, 2.08, 3.12, 1.37, 2.53], ve2: [1.09, 0.87, 3.49, 1.09, 1.44, 1.56], ve3: [2.92, 2.37, 2.30], ve4: [1.63, 1.38, 4.96, 2.62, 2.08], ve5: [5.11, 2.24, 1.33, 1.16, 2.28],
  vs1: [1.68, 1.79, 1.54, 2.89, 2.80], vs2: [3.87, 1.60, 1.56, 2.79, 0.55, 0.90], vs3: [2.03, 1.60, 1.07, 1.87, 1.39, 0.89, 1.47], vs4: [2.35, 1.06, 1.38, 3.24, 0.63, 1.12],
  vl1: [1.24, 1.43, 1.17, 4.94, 3.41, 1.06, 0.83], vl2: [2.33, 2.21, 1.27, 1.57, 1.81, 2.28, 1.51, 0.73], vl3: [2.64, 1.15, 1.66, 2.36, 1.09, 1.09], vn7: [1.23, 1.47, 2.76, 1.63, 1.5], vn8: [3.01, 4.44, 1.84, 1.7], vn9: [4.41, 3.46, 2.64, 1.54],
};
const vreel = (id: string, music: string, shots: Shot[][], texts: string[]) => {
  let f = 0, k = 0; const scs: Sc[] = []; const caps: any[] = [];
  VD[id].forEach((sec0, i) => {
    const sil = sec0 < 0, sec = Math.abs(sec0);
    const d = Math.round(sec * 30) + 8;
    const v = shots[i].map(([clip, st, rate, , o]) => [clip, { startFrom: Math.round(st * 30), rate, zoom: [1.02, 1.08], ...(o ?? {}) }] as V);
    scs.push({ d, v, ...(sil ? {} : { vo: `${id}_vo${++k}` }) });
    if (texts[i]) caps.push({ kind: "sub", from: f, dur: d, text: texts[i] });
    f += d;
  });
  return mk(music, scs, caps);
};
const X = (c: string, st: number, rate = 1): Shot => [c, st, rate, 0];
export const batch61: Record<string, ReelConfig> = pinkify({
  VoiceNight: vreel("vn1", "vm1", [[X("t_load", 4, 1.2)], [X("print_close", 1, 1), X("print_mint", 1, 1)], [X("p_mint_long", 8, 2.5)], [X("p_lineup", 0.5, 0.8)]],
    ["Before bed, we load the color, press print, and turn off the light.", "All night it draws one thin line... then another one on top.", "About seven hundred layers later, it's morning.", "And there's a dog bowl on the table."]),
  VoiceSpool: vreel("vn2", "vm2", [[X("spool", 0.1, 1)], [X("spool", 1.6, 0.75)], [X("print_mint", 0.5, 1.2), X("p_mint_long", 6, 1.5)], [X("p_mint_remove", 1, 1)], [X("bowl_mint", 1, 1)], [X("n_mint2", 3.5, 1)]],
    ["I used to be a spool.", "I sat on a shelf for weeks, next to a very smug pink one.", "Then someone picked me up, heated me to over two hundred degrees, and moved me around for hours.", "Rude.", "But now I have a name on me.", "And a dog who comes running."]),
  VoiceFail: vreel("vn3", "vm3", [[X("print_green", 0, 1)], [X("print_close", 0.5, 1)], [X("print_wide", 2, 1)], [X("fail", 0.2, 0.9)], [X("fail", 2.8, 0.8), X("b_spools", 0, 1), X("p_mint_load", 6, 1.3)]],
    ["This was going to be a dog bowl.", "The first layer was perfect.", "We even said it out loud: this one's going well.", "Never say that out loud.", "Same file, new spool, start again."]),
  VoicePress: vreel("vn4", "vm4", [[X("t_load", 9, 1.1)], [X("print_close", 2, 1)], [X("p_cad_green", 0.5, 1.2), X("p_cad_blue", 2, 1.2), X("print_blue", 0.5, 1)], [X("p_mint_load", 9, 1)], [X("print_mint", 0.5, 0.8)]],
    ["People ask: so you just press print?", "Yes.", "After we've drawn it, tested it, changed the angle, and printed it again.", "Then we press print.", "And then we stand there and watch the first layer anyway."]),
  VoiceMossman: vreel("vn5", "vm5", [[["mn_2530", 0, 1, 0, { zoom: [1.0, 1.25], origin: "88% 80%" }]], [["mn_2525b", 3.4, 0.85, 0, ZP]], [X("w_8987", 0, 0.9)], [["mn_2525c", 1.6, 0.85, 0, ZP]], [X("n_workshop", 1, 1)]],
    ["See this star, all the way down here?", "That's Mossman, Australia.", "Around fifteen thousand kilometers from our studio in Barcelona.", "We've never been there.", "But something we designed at this table has."]),
  VoiceFile: vreel("vn6", "vm6", [[X("w_8984", 0, 1)], [X("p_cad_blue", 0.5, 1)], [X("print_green", 0, 1), X("t_load", 12, 1.3), X("print_blue2", 0.5, 1)], [X("n_green", 0.3, 0.9), X("n_trap", 0.5, 1)]],
    ["Some of our bowls never go in a box.", "We send a file.", "Someone on the other side of the world picks a color, presses print, and goes to sleep.", "In the morning they have a bowl we designed... and we've never touched it."]),
  VoiceClick: (() => {
    const c = vreel("vn7", "vm7", [[X("print_green", 0.5, 1.2)], [X("print_mint", 1, 1.2)], [X("b_spools", 0, 1), X("p_lineup", 0.5, 1)], [["k_bp2", 0.24, 0.6, 0, {}]], [["k_bp2", 1.38, 1, 0, { snapAt: 0, zoom: [1.06, 1.12] }]]], 
      ["This side took a night.", "This side took another one.", "Different colors, different spools, two separate prints.", "And then there's this one second...", "...that we never get tired of."]);
    return c;
  })(),
  VoiceMap: vreel("vn8", "vm8", [[X("w_8983", 0, 1)], [X("print_close", 0.5, 1), X("kf_4573", 0.2, 1), X("ot_1243", 0.2, 1)], [X("w_8985", 0, 1), X("w_8986", 3, 1)], [["mn_2530", 0, 1, 0, { zoom: [1.0, 1.0] }]]],
    ["On June first, this wall had an empty map on it.", "One printer, two kids, and one cocker spaniel who thinks she runs the place.", "We put up a star for every order.", "We're going to need a bigger map."]),
  VoiceNightEs: vreel("vn9", "vm9", [[X("p_mint_load", 9, 1), X("print_blue2", 0.5, 1)], [X("print_green", 0.5, 1), X("print_blue", 1, 1)], [X("print_wide", 3, 2.2)], [X("n_nellie", 3, 0.9)]],
    ["Antes de dormir, cargamos el color, le damos a imprimir y apagamos la luz.", "Toda la noche dibuja una l\u00ednea finita... y luego otra encima.", "Unas setecientas capas despu\u00e9s, ya es de d\u00eda.", "Y hay un comedero en la mesa."]),
});

// ---- Batch 63: more voiced reels. vf* = Facet / Wave stories, ve* = how-to, vs* = share-with-a-friend, vl* = commercial licence. Negative seconds in VD = a silent scene (the take's own sound is mixed into the music) ----
const FZV = { zoom: [1.45, 1.5] as [number, number], origin: "42% 80%" };
export const batch63: Record<string, ReelConfig> = pinkify({
  VoiceFaCrown: vreel("vf1", "mf1", [[X("fa_2531", 10, 1.5)], [X("fa_2531", 3.3, 1.6), ["fa_2649", 3.5, 1, 0, FZV]], [X("fa_2559", 1.7, 1)], [X("fa_2559", 3.2, 1)], [X("fa_2532", 3, 1)]],
    ["We designed a dog bowl.", "We printed the base, took it off the plate, and put it down for one minute.", "One minute.", "Now it's a crown.", "We're going to need another base."]),
  VoiceFaSound: vreel("vf2", "mf2", [[X("fa_2531", 12, 1)], [X("fa_2532", 2, 1)], [X("fa_2531", 14, 1.5), X("fa_2555", 0, 0.34)], [X("fa_2555", 0.55, 1)], [["fa_2649", 3.8, 1, 0, FZV]]],
    ["There's a sound every 3D printing person knows.", "It's not the motors. It's not the fan.", "You wait for hours, you bend the plate a little, and...", "", "that one."]),
  VoiceFaBoss: vreel("vf3", "mf3", [[X("hb_0374", 2, 1.5)], [X("hb_0395", 3, 1.2)], [X("d_sofa", 1.4, 0.8)], [X("hb_0399", 0.3, 1)], [X("ot_1243", 0.2, 1)]],
    ["Our boss has never touched the printer.", "She doesn't know what a layer is.", "She sleeps through most of the work.", "But no bowl feels finished until she's had a look.", "Her name is Amy."]),
  VoiceFaSteel: vreel("vf4", "mf4", [[X("fa_2531", 4, 1.2)], [X("fa_2532", 4, 1)], [["fa_2650", 0.3, 0.9, 0, { zoom: [1.3, 1.4], origin: "45% 70%" }]], [X("fa_2651", 0.5, 1)], [X("fa_2652", 1.34, 0.9)], [X("fa_2661", 4.4, 0.65)]],
    ["People ask if a 3D printed bowl is safe to eat from.", "Fair question.", "So we don't ask the plastic to do that job.", "The print is the stand.", "The food goes in the steel.", "Everyone does what they're good at."]),
  VoiceFaWhite: vreel("vf5", "mf5", [[X("wv_2672", 5, 1)], [X("fa_2531", 10, 1.5), X("print_mint", 3, 1), X("p_lineup", 3, 0.8)], [["fa_2649", 6.8, 1, 0, FZV]], [X("fa_2651", 0.3, 0.8)], [X("fa_2661", 4.4, 0.65)]],
    ["Nobody picks white first.", "They pick pink. They pick mint. They pick the loud ones.", "And then they put white next to it...", "and suddenly the pink looks twice as pink.", "You're welcome."]),
  VoiceFaFive: vreel("vf6", "mf6", [[X("fa_2532", 0, 0.8)], [X("fa_2532", 1.6, 0.8)], [X("fa_2532", 2.4, 0.8)], [X("fa_2532", 3.7, 0.8)], [X("fa_2532", 5.5, 0.8)]],
    ["I'm just going to check the printer.", "That's what I said.", "That was twenty minutes ago.", "Nothing is wrong. Nothing needs me.", "It's just going round... and round... and round."]),
  VoiceFaPair: vreel("vf7", "mf7", [[X("wv_2681", 0, 0.8)], [X("wv_2680", 1.5, 0.8)], [X("fa_2651", 0.3, 0.6)], [X("wv_2674", 8, 0.7)], [X("wv_2681", 4.5, 0.6)]],
    ["These two came from the same table.", "Same white, same paw, same steel bowl.", "One came out all corners.", "The other one, all curves.", "If you have two dogs, you already know how this works."]),
  VoiceFaEs: vreel("vf8", "mf8", [[X("ot_1243", 0.2, 1)], [X("fa_2531", 8, 1.5)], [["fa_2649", 7, 1, 0, FZV]], [X("fa_2652", 1.34, 0.9)], [X("fa_2661", 4.4, 0.65)]],
    ["Mi perra no sabe qu\u00e9 es una impresora 3D.", "No sabe qu\u00e9 es una capa, ni un dise\u00f1o.", "Solo sabe una cosa:", "cuando suena el acero...", "es la hora de cenar."]),
  VoiceTwoParts: vreel("ve1", "me1", [[X("wv_2669", 8, 1.3)], [X("wv_2672", 5, 1)], [X("wv_2670", 3, 1), X("wv_2672", 6.5, 1.2)], [X("wv_2673", 10.9, 1.1)], [X("wv_2674", 8, 0.7)]],
    ["Why do we print this bowl in two parts?", "Because each part gets its own color.", "One spool at a time, no color changes halfway.", "Then the two halves meet...", "and the line between them is perfectly clean."]),
  VoiceLetGo: vreel("ve2", "me2", [[X("fa_2531", 14, 1)], [X("fa_2555", 0, 0.5)], [X("fa_2649", 0, 0.7)], [X("fa_2649", 1, 0.6)], [X("fa_2555", 0, 0.45)], [X("fa_2555", 0.8, 1)]],
    ["The print is done.", "Don't touch it.", "The plate is still warm, and the plastic is still holding on.", "Let it cool down.", "Then bend the plate a little...", "and it lets go by itself."]),
  VoiceFirstLayer: vreel("ve3", "me3", [[X("print_green", 0, 0.8)], [X("print_wide", 3, 1)], [X("fail", 0.2, 1)]],
    ["If you only watch one layer, watch the first one.", "If it sticks, you can go and live your life.", "If it doesn't, you're about to make spaghetti."]),
  VoiceStl: vreel("ve4", "me4", [[X("p_cad_blue", 0.5, 1)], [X("p_cad_green", 0.5, 1)], [X("print_close", 0.5, 0.8), X("print_blue", 0, 1), X("print_wide", 3, 1.5)], [X("fa_2531", 10, 1.2)], [X("print_green", 0.5, 1), X("w_8984", 1, 1)]],
    ["An STL is not a bowl.", "It's the shape of a bowl.", "You open it in a slicer, choose your settings, and your printer builds it line by line.", "So the same file can be pink in Barcelona...", "and green on the other side of the world."]),
  VoiceWhySteel: vreel("ve5", "me5", [[X("print_close", 0.5, 0.7), ["wv_2672", 6.5, 0.8, 0, { zoom: [1.3, 1.4], origin: "50% 70%" }]], [X("fa_2661", 2, 0.65)], [X("fa_2652", 0, 1)], [X("fa_2652", 3.4, 0.9)], [X("fa_2650", 0.9, 0.8)]],
    ["Printed plastic has tiny lines between the layers, and they're hard to clean properly.", "That's why the food never touches the print.", "The print holds the bowl.", "The bowl is steel.", "And the steel comes out, so you can wash it."]),
  VoiceDict: vreel("vs1", "ms1", [[X("print_wide", 0, 1)], [X("print_green", 0, 1)], [X("print_blue", 0, 1)], [X("p_cad_blue", 1, 1)], [X("b_spools", 0, 1), X("spool", 0.1, 1)]],
    ["3D printing dictionary.", "\u2018Five minutes left\u2019 means twenty.", "\u2018Last print today\u2019 means no.", "\u2018I\u2019ll just change one setting\u2019 means goodbye, weekend.", "And \u2018I don\u2019t need another spool\u2019... has never been true."]),
  VoiceRules: vreel("vs2", "ms2", [[X("print_wide", 1, 1)], [X("print_close", 0.5, 1)], [X("fa_2531", 10, 1.5)], [X("p_lineup", 2, 0.8)], [X("wv_2674", 8, 0.7)], [X("n_mint2", 3.5, 1)]],
    ["If you live with someone who has a 3D printer, here are the rules.", "Don't walk hard near the printer.", "Don't ask how long it takes.", "And when they hand you a small plastic thing and say \u2018look\u2019...", "look.", "And say wow."]),
  VoiceStages: vreel("vs3", "ms3", [[X("print_wide", 3, 1)], [X("fail", 0.1, 0.55)], [X("fail", 0.9, 0.55)], [X("fail", 1.8, 0.55)], [X("fail", 2.8, 0.55)], [X("b_spools", 0, 1)], [X("print_green", 0, 1.2)]],
    ["The five stages of a failed print.", "Denial: it'll fix itself.", "Anger: who touched it?", "Bargaining: maybe I can glue it.", "Sadness: six hours.", "Acceptance:", "...same file, start again."]),
  VoiceGift: vreel("vs4", "ms4", [[X("print_close", 0.5, 1)], [X("print_blue", 0.3, 1)], [X("print_green", 0.3, 1)], [X("n_workshop", 1, 0.9)], [X("p_lineup", 0.5, 1)], [X("n_mint2", 3.5, 1)]],
    ["Never tell people you have a 3D printer.", "First it's a hook.", "Then it's a phone stand.", "Then your aunt sends you a photo and asks, \u2018can you make this?\u2019", "...Yes.", "Of course I can."]),
  VoiceLicense: vreel("vl1", "ml1", [[X("p_cad_blue", 0.5, 1)], [X("p_lineup", 0.5, 1)], [X("p_cad_green", 1, 1)], [X("print_mint", 1, 1.5), X("n_mint2", 3, 1), X("d_tongue", 0, 1)], [X("p_lineup", 3, 0.8), X("wv_2681", 0, 0.8)], [X("p_cad_blue", 3, 1)], [X("wv_2674", 8, 0.7)]],
    ["You bought an STL.", "Can you sell what you print?", "Not automatically.", "With our files, the personal license is included: print for yourself, for your dog.", "If you want to sell the prints, you add the commercial license.", "Two different things.", "Now you know."]),
  VoiceLicense20: vreel("vl2", "ml2", [[X("p_lineup", 0.3, 1)], [X("n_mint2", 3.5, 1)], [X("b_yp2", 0.5, 1)], [X("rv_1048", 0.3, 1)], [X("pk_9369", 4, 1)], [X("hc_9714", 2, 1)], [X("fa_2661", 4.4, 0.65)], [X("wv_2674", 8, 0.7)]],
    ["Our commercial license, in twenty seconds.", "Can you sell the bowls you print? Yes.", "How many? No limit.", "On any platform? Yes.", "Can you resell the file? No.", "Can you say you designed it? Also no.", "You get a signed PDF.", "That's it."]),
  VoiceWeDraw: vreel("vl3", "ml3", [[X("w_8983", 0, 1)], [X("w_8985", 0, 1)], [X("print_green", 0.5, 1)], [X("print_blue", 0.5, 1), X("n_green", 0.3, 1)], [X("p_cad_green", 1, 1)], [X("n_mint", 0.3, 1)]],
    ["Somewhere, someone is selling a bowl we designed.", "And we're happy about it.", "They have our commercial license.", "They picked the colors, they printed it, they packed it.", "We drew the lines.", "They made it real."]),
});


// ---- Batch 62: Wave single (wv_*; pink base + white top with a paw, wavy join, steel bowl). wv_2669 pink print (wide, zooms in 6.5-8 s), wv_2672 white print (zooms in 4-6.5 s), wv_2670 pink base lifted 3.3 s,
// wv_2673 white pulled (crack 5.2 s), top seats on the base at 12.15 s, steel drops 21.65 s; wv_2674 in hand on black; wv_2680/2681/2683 next to Facet on black, wv_2684 pans from both bowls up to the map ----
const WS = {
  lift: (d: number): Shot => ["wv_2670", 3.0, 1.0, d],
  join: (after: number): Shot => ["wv_2673", 10.9, 1.25, 30 + after, { snapAt: 30 }],
};
export const batch62: Record<string, ReelConfig> = pinkify({
  WsCatch: fast("ws1", [["wv_2674", 6.3, 1, 45], WS.lift(45), ["wv_2672", 6.4, 1.4, 45], WS.join(30), ["wv_2680", 3.8, 0.6, 75]],
    (n) => [chic(0, 45, 230, [W1("how to catch", 0), W1("a wave:", 0, "italic", true)], 92), chic(45, 45, 230, [W1("print", 0), W1("the bottom", 0, "italic", true)], 88), chic(90, 45, 230, [W1("print", 0), W1("the top", 0, "italic", true)], 88),
      chic(135, 60, 230, [W1("let them", 0), W1("meet", 0, "italic", true)], 88), one(195, n - 195, "caught it.", "italic", 260, 96)]),
  WsOneMore: fast("ws2", [["wv_2669", 6.3, 1.2, 60], ["wv_2672", 4.6, 1.2, 60], WS.join(45), ["wv_2674", 3.4, 0.8, 75]],
    (n) => [chic(0, 60, 230, [W1("\u201cjust one more", 0), W1("print\u201d", 0, "italic", true)], 84), chic(60, 60, 230, [W1("ok,", 0), W1("two", 0, "italic")], 100), chic(120, 75, 230, [W1("well, now they", 0), W1("need each other", 0, "italic", true)], 78), one(195, n - 195, "good night.", "italic", 260, 96)]),
  WsSea: fast("ws3", [["wv_2669", 10, 1.3, 45], WS.lift(45), WS.join(30), ["wv_2674", 8.0, 0.7, 90]], (n) => [chic(0, n, 230, [W1("tell me you live", 0), W1("by the sea", 0, undefined, true), W1("without telling me", 10, "italic", true)], 78)]),
  WsSeaEs: fast("ws4", [["wv_2672", 6.4, 1.4, 45], WS.lift(45), WS.join(30), ["wv_2681", 4.8, 0.45, 90]], (n) => [chic(0, n, 230, [W1("dime que vives", 0), W1("cerca del mar", 0, undefined, true), W1("sin dec\u00edrmelo", 10, "italic", true)], 78)]),
  WsPick: fast("ws5", [["wv_2681", 0, 0.7, 60], ["fa_2651", 4.75, 0.8, 60, FB], ["wv_2674", 8.0, 0.7, 60], ["wv_2681", 2.4, 0.5, 60], ["wv_2680", 3.8, 0.6, 60], ["wv_2683", 0.9, 0.75, 75]],
    (n) => [chic(0, 60, 230, [W1("which bowl", 0), W1("is your dog?", 0, "italic", true)], 88), ...([["zigzag:", "zoomies at 11 pm"], ["wave:", "asleep by 9"], ["zigzag:", "barks at the TV"], ["wave:", "says hi to the burglar"]] as [string, string][]).map(([a, b], i) => chic(60 + i * 60, 60, 230, [W1(a, 0), W1(b, 0, "italic", true)], 74)),
      chic(300, n - 300, 230, [W1("so...", 0), W1("which one?", 0, "italic", true)], 88)]),
  WsMap: fast("ws6", [FA.top(15), WS.join(30), ["wv_2684", 0, 0.6, 60], ["wv_2684", 1.2, 1, 135]],
    () => [chic(0, 120, 230, [W1("fresh off", 0), W1("the printer", 0, "italic", true)], 88), chic(120, 60, 230, [W1("where will they", 0), W1("land first?", 0, "italic", true)], 88)]),
});

// ---- Batch 64: New Year 2027. Ny* = no voice (caption at the top), Voice* (ny1-ny11) = voiced with a headline on top and subtitles below.
// Never the yexplorer unboxing (unbox, spool, t_unpack, bb_0588). ----
const nyr = (music: string, list: (Shot | Sc)[], a: string, b?: string, size = 76) =>
  fast(music, list, (n) => [chic(0, n, 230, b ? [W1(a, 0), W1(b, 0, "italic", true)] : [W1(a, 0, "italic", true)], size)]);
const HD = { zoom: [1.3, 1.45] as [number, number], origin: "60% 40%" };
export const batch64: Record<string, ReelConfig> = pinkify({
  NyOnlyOne: nyr("nm0", [["print_close", 0, 1, 48], ["print_mint", 2, 1.2, 48], ["print_green", 0, 1, 48], ["print_blue", 0, 1, 48], ["print_wide", 2, 1, 48], ["print_mint", 6, 1, 48]], "the only one working", "on january 1", 74),
  NyNewSpool: nyr("nm1", [["t_load", 4, 1.2, 54], ["p_mint_load", 9, 1, 54], ["b_spools", 0, 1, 45], ["bb_0591", 0.3, 1, 45], ["print_mint", 0, 1, 60]], "starting the new year", "with a new spool", 74),
  NyCleanTable: nyr("nm2", [["as_6831", 5.5, 1, 54], ["n_workshop", 0.3, 1, 54], ["t_bluepull", 6.5, 1, 45], ["p_mint_remove", 6.5, 1, 45], ["print_close", 0, 1, 60]], "starting the new year with", "a clean printer table", 66),
  Ny1Hangover: nyr("ny_1", [["print_wide", 3, 1, 60], ["print_close", 0.5, 1, 60], ["print_mint", 4, 1, 60], ["print_blue", 0, 1, 60]], "the only one in this house", "without a hangover", 64),
  Ny2Fireworks: nyr("ny_2", [["print_blue2", 0, 1, 60], ["print_wide", 0, 1, 60], ["print_green", 0, 1, 60], ["print_blue2", 1.5, 1, 45]], "he didn't even stop", "for the fireworks", 70),
  Ny3Layer: nyr("ny_3", [["print_close", 1, 1, 54, HD], ["print_blue", 0, 1, 54, HD], ["print_mint", 5, 1, 54, HD], ["print_green", 0.5, 1, 54, HD]], "everyone: resting.", "him: layer 214", 74),
  Ny4FirstLayer: nyr("ny_4", [["print_mint", 0, 1, 60], ["print_close", 0, 1, 60], ["print_green", 0, 1, 60]], "first layer", "of 2027", 90),
  Ny5Crack: nyr("ny_5", [["fa_2649", 3.5, 1, 60, FZ], ["fa_2555", 0.55, 1, 60], ["fa_2661", 4.4, 0.65, 60]], "first \u201ccrack\u201d", "of 2027", 90),
  Ny6Click: nyr("ny_6", [JF("k_pink", 2.55, { after: 30 }), JF("k_bp2", 1.38, { after: 30 }), JF("br_9574", 0.95, { after: 45 })], "first \u201cclick\u201d", "of 2027", 90),
  Ny7Party: nyr("ny_7", [["print_blue2", 0, 1, 150], ["print_wide", 0, 1, 150]], "our new year's party", undefined, 84),
  Ny8Perfect: nyr("ny_8", [["print_mint", 0, 1, 60], ["print_close", 0, 1, 60], ["print_green", 0, 1, 60], ["print_mint", 5.5, 1, 60]], "starting the new year with", "a perfect first layer", 66),
  Ny9Plate: nyr("ny_9", [["as_6831", 6, 1, 54], ["t_bluepull", 6.5, 1, 45], ["bb_0591", 0.3, 1, 54], ["b_spools", 0, 1, 45], ["p_mint_load", 10, 1, 45]], "starting the new year with", "an empty plate and a full spool", 52),
  Ny10Colour: nyr("ny_10", [["bb_0591", 0.3, 1, 48], ["b_spools", 0, 1, 42], ["p_mint_load", 10, 1, 48], ["hb_0399", 7, 1, 48], ["p_lineup", 3.5, 1, 48]], "starting the new year with", "a color we can't explain", 64),
  Ny11OneSmall: nyr("ny_11", [["bb_0617", 3, 1, 60], ["bb_0598", 6, 1, 60], ["bb_6282", 2, 1, 60], ["bb_0617", 14, 1, 60]], "starting the new year with", "\u201cjust one small print\u201d", 64),
  Ny12Spaghetti: nyr("ny_12", [["print_close", 0, 1, 45], ["print_green", 0, 1, 45], ["fail", 0, 0.95, 100]], "starting the new year with", "spaghetti. not the food", 64),
  Ny13Boss: nyr("ny_13", [["ot_1243", 0.2, 1, 60], ["d_sofa", 1.4, 0.8, 60], ["hb_0399", 7, 1, 45], ["n_amy_rot", 0.5, 1, 45]], "starting the new year", "with the same boss", 74),
  Ny14Minutes: nyr("ny_14", [["t_load", 4, 1, 60, { zoom: [2.2, 2.2], origin: "25% 82%" }], ["print_close", 2, 1, 60], ["print_mint", 3, 1, 60], ["print_blue", 0, 1, 60]], "new year, same", "5 minutes left", 84),
  Ny15Same: nyr("ny_15", [["p_mint_load", 9, 1, 45], ["print_mint", 3, 1, 45], ["n_workshop", 3.5, 1, 45], ["as_6831", 2.4, 1, 45]], "new year, new spool,", "same printer, same studio", 64),
  Ny16Watch: nyr("ny_16", [["t_load", 8, 1, 60], ["print_mint", 0, 1, 60], ["print_close", 0, 1, 60]], "new year,", "same me watching the first layer", 60),
  Ny17Breath: nyr("ny_17", [JF("k_pink", 2.55, { slow: true, after: 30 }), JF("k_bp2", 1.38, { slow: true, after: 30 })], "2027 and I still hold", "my breath for this part", 66),
  Ny18Clog: nyr("ny_18", [["print_close", 2, 1, 48], ["print_blue", 0, 1, 48], ["print_mint", 3, 1, 48], ["print_green", 0, 1, 48]], "his only resolution:", "don't clog", 84),
  Ny19Layers: nyr("ny_19", [["print_mint", 7, 1, 54], ["print_wide", 3, 1, 54], ["print_close", 0, 1, 54, HD], ["print_blue", 1, 1, 54]], "he doesn't have goals.", "he has layers", 72),
  Ny20Complaints: fast("ny_20", [["print_wide", 0, 1, 45], ["print_close", 3, 1, 45], ["print_mint", 6, 1, 45], ["fail", 0.2, 1, 100]],
    (n) => [one(0, 45, "no holidays.", "italic", 230, 84), one(45, 45, "no weekends.", "italic", 230, 84), one(90, 45, "no complaints.", "italic", 230, 84), chic(135, n - 135, 230, [W1("ok,", 0), W1("some complaints", 0, "italic", true)], 80)]),
  Ny21Es: nyr("ny_21", [["print_close", 0.5, 1, 54], ["print_mint", 1, 1, 54], ["print_green", 0, 1, 54], ["print_wide", 3, 1, 54], ["print_blue", 0, 1, 45]], "el \u00fanico que trabaja", "el 1 de enero", 74),
  Ny22Es: nyr("ny_22", [["t_load", 4, 1.2, 54], ["p_mint_load", 9, 1, 54], ["bb_0591", 0.3, 1, 45], ["b_spools", 0, 1, 45], ["print_mint", 0, 1, 60]], "empezando el a\u00f1o", "con bobina nueva", 76),
  // no voice
  NyInOut: fast("ny_in", [["p_lineup", 0.3, 1, 60], ["hb_0399", 7, 1, 60], ["t_long", 0.3, 1, 60], ["bb_0591", 0.3, 1, 60]],
    () => [["out:", "beige bowls"], ["in:", "this pink"], ["out:", "40 open spools"], ["in:", "41 open spools"]].map(([a, b], i) => chic(i * 60, 60, 230, [W1(a, 0), W1(b, 0, "italic", true)], 84))),
  NyCountdown: fast("ny_cd", [["t_bluepull", 1.5, 1, 30], ["p_green_peel", 3, 1, 30], ["as_6831", 2.4, 1, 30], ["p_mint_remove", 1, 1, 30], ["t_purplepull", 5, 1, 30], JF("k_pink", 2.55, { after: 75, label: "2027" })],
    (n) => [...[5, 4, 3, 2, 1].map((x, i) => chic(i * 30, 30, 300, [W1(String(x), 0, "italic", true)], 190)), chic(165, n - 165, 230, [W1("2027", 0, "italic", true)], 150)]),
  NyColour: nyr("ny_col", [["fa_2531", 3.3, 1.4, 54, FZ0], ["hb_0374", 4, 4, 45], ["hb_0399", 7, 1, 54], ["hc_9714", 2, 1, 45], ["fa_2661", 4.4, 0.65, 60]], "color of the year", "2027", 88),
  NyLoop: fast("ny_loop", [0, 1, 2, 3, 4].map((): Shot => ["wv_2673", 11.0, 1, 60, { snapAt: 35, zoom: [1.05, 1.05] }]),
    (n) => [chic(0, 150, 230, [W1("you can leave", 0), W1("after one.", 0, "italic", true)], 84), chic(150, n - 150, 230, [W1("(you won't)", 0, "italic", true)], 100)]),
  NyGuess: fast("ny_gs", [["print_mint", 0, 1, 75], ["print_mint", 6, 1, 75], ["p_lineup", 6, 1, 75]],
    (n) => [one(0, 75, "guess what it is", "italic", 230, 88), chic(75, 75, 230, [W1("hint:", 0), W1("it holds dinner", 0, "italic", true)], 78), one(150, n - 150, "a dog bowl.", "italic", 230, 96)]),
  NySounds: fast("ny_snd", [["fa_2649", 3.5, 1, 75, FZ], ["hb_0399", 2.0, 1, 75, { snapAt: 15 }], ["fa_2652", 1.34, 1, 75, { ...FH, snapAt: 15 }]],
    () => [chic(0, 225, 230, [W1("let 2027 bring", 0), W1("more sounds like this", 0, "italic", true)], 68)]),
});

Object.assign(VD, {
  ny1: [3.37, 2.21, 1.60, 1.84, 1.36, 1.33], ny2: [3.57, 1.32, 1.54, 2.96, 2.82], ny3: [1.6, 1.73, 1.29, 1.6, 1.3, 1.03], ny4: [2.25, 1.26, 1.72, 1.11, 3.87, 1.47],
  ny5: [5.05, 1.56, 2.00, 1.53, 1.69], ny6: [1.20, 1.50, 2.02, 1.46, 1.96, 0.92], ny7: [2.20, 2.59, 2.04, 3.73, 1.08], ny8: [2.34, 2.38, 1.60, 2.10, 1.94],
  ny9: [1.36, 1.52, 1.16, 1.06, 0.80, 1.60, 2.54], ny10: [2.40, 1.01, 0.82, 2.82], ny11: [2.63, 1.60, 1.35, 2.60, 2.20, 1.03],
});
const vny = (id: string, music: string, shots: Shot[][], texts: string[], a: string, b: string) => {
  const c = vreel(id, music, shots, texts);
  return { ...c, captions: [chic(0, c.duration, 200, [W1(a, 0), W1(b, 0, "italic", true)], 62), ...c.captions] };
};
export const batch65: Record<string, ReelConfig> = pinkify({
  VoiceNyResolutions: vny("ny1", "nv1", [[X("print_wide", 0.5, 1)], [X("b_spools", 0, 1), X("bb_0591", 0.3, 1)], [X("p_cad_green", 0.5, 1)], [X("bb_6282", 2, 1)], [X("print_blue2", 0, 1)], [X("fail", 0.2, 0.9)]],
    ["My 3D printing resolutions for 2027.", "Finish one spool before opening another.", "Label my files properly.", "Stop printing things I don't need.", "...It's January first.", "I've already broken two."], "my 3D printing", "resolutions for 2027"),
  VoiceNyFinal: vny("ny2", "nv2", [[X("p_cad_blue", 0.5, 1)], [X("p_cad_green", 0.5, 1)], [X("p_cad_blue2", 0.5, 1)], [X("p_cad_green", 5, 1)], [X("print_close", 0.5, 1), X("print_mint", 3, 1)]],
    ["In 2027, I will name my files like an adult.", "No more 'bowl final'.", "No more 'bowl final two'.", "No more 'bowl final, really final, use this one'.", "...Anyway, this is 'bowl 2027 final'."], "2027 resolution:", "name files like an adult"),
  VoiceNyMidnight: vny("ny3", "nv3", [[X("print_close", 1, 1)], [X("print_wide", 3, 1)], [X("print_blue", 0, 1)], [X("print_mint", 5, 1)], [["print_close", 3, 1, 0, HD]], [["k_pink", 2.0, 1, 0, { snapAt: 17, zoom: [1.04, 1.08] }]]],
    ["Ten. Nine. Eight.", "Everyone is looking at the clock.", "I'm looking at the printer.", "Three. Two. One.", "...Layer two hundred.", "Happy New Year."], "midnight, seen by", "a 3D printing person"),
  VoiceNyGift: vny("ny4", "nv4", [[X("p_mint_load", 9, 1)], [X("t_load", 4, 1.2)], [X("print_close", 0.5, 1)], [X("print_mint", 3, 1)], [X("print_green", 0, 1), X("print_blue", 0, 1)], [X("as_6831", 2.4, 1)]],
    ["So you got a 3D printer for Christmas.", "Congratulations.", "This week you'll print a little boat.", "Next week, a hook.", "By February, you'll be explaining layer height to people who didn't ask.", "Welcome. We're all like this."], "so you got a printer", "for christmas"),
  VoiceNyLiveWith: vny("ny5", "nv5", [[X("n_workshop", 0.5, 1)], [X("f_tools", 0, 1)], [X("b_spools", 0, 1), X("p_mint_load", 9, 1)], [X("fail", 0.2, 1)], [X("print_mint", 3, 1)]],
    ["If someone in your house got a 3D printer this Christmas, here's your 2027.", "You will own many small hooks.", "You will hear the word 'filament' at dinner.", "And everything that breaks...", "will be: 'easy, I'll print one'."], "living with a printer:", "your 2027 forecast"),
  VoicePrinterSpeaks: vny("ny6", "nv6", [[X("print_close", 1, 1)], [X("p_cad_green", 0.5, 1)], [X("print_mint", 2, 1)], [X("print_wide", 3, 1)], [X("print_blue2", 0, 1)], [X("bb_0591", 0.3, 1)]],
    ["Hi. It's your printer.", "I saw your resolutions.", "Gym, sleep, less screen time. Lovely.", "You also wrote 'print less'.", "We both know that one's not happening.", "...Load the pink."], "a message from", "your printer"),
  VoiceNyPredictions: vny("ny7", "nv7", [[X("print_wide", 0.5, 1)], [X("print_mint", 0, 1), X("p_mint_long", 8, 2.5)], [X("p_lineup", 0.5, 0.8)], [X("print_close", 0, 1)], [X("print_green", 0.5, 1)]],
    ["My predictions for 2027.", "You will say 'five more minutes' to a six hour print.", "You will buy a color you already have.", "And one day, for no reason at all, the first layer will be perfect.", "Enjoy that day."], "my predictions", "for 2027"),
  VoiceNyFirstPrint: vny("ny8", "nv8", [[X("t_load", 12, 1)], [X("t_load", 16, 1)], [X("b_spools", 0, 1), X("p_mint_load", 9, 1)], [X("print_mint", 0, 1)], [X("print_wide", 3, 1), X("bb_0617", 3, 1)]],
    ["First print of the year? Do three things.", "Wash the plate with warm water and dish soap.", "Check your filament is dry.", "And watch the first layer until the end.", "Then go and enjoy the holidays."], "first print of the year:", "3 things to do"),
  VoiceNyNewbie: vny("ny9", "nv9", [[X("print_wide", 0.5, 1)], [X("p_cad_blue", 0.5, 1)], [X("print_close", 3, 1)], [X("p_cad_green", 1, 1)], [X("print_green", 0, 1)], [X("as_6831", 2.4, 1)], [X("fail", 0.5, 1)]],
    ["New printer, first week?", "Don't change twenty settings.", "Print something small.", "Change one thing.", "Print it again.", "That's how everyone learns.", "Slowly, and with a box of ugly little prints."], "new printer,", "first week"),
  VoiceNyFirstPrintWhat: vny("ny10", "nv10", [[X("print_wide", 3, 1)], [X("print_close", 2, 1)], [X("print_blue", 0, 1)], [X("n_mint2", 3.5, 1), X("hb_0399", 7, 1)]],
    ["What should you print first in 2027?", "Not the dragon.", "Not the boat.", "Print something for someone who'll use it every day."], "what to print", "first in 2027"),
  VoiceNyFirstBowl: vny("ny11", "nv11", [[X("print_mint", 0, 1)], [X("print_mint", 5, 1)], [X("bb_0617", 3, 1)], [X("b_terra", 0.5, 1)], [X("print_close", 0, 1)], [["k_bp2", 0.7, 1, 0, { snapAt: 20, zoom: [1.04, 1.08] }]]],
    ["This is the first bowl of 2027.", "It doesn't know where it's going yet.", "Maybe to a big dog.", "Maybe to a very small one with a big opinion.", "Right now it's just one line, going round.", "Happy New Year."], "the first bowl", "of 2027"),
});

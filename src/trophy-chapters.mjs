import { crossbellAchievementKey } from './crossbell-achievement-keys.mjs';
import { completionRoutes } from './completion-routes.mjs';
import { chapterNotes } from './completion-notes.mjs';

// A chapter clear is automatic. Side activities are optional checkpoints,
// never additional unlock conditions. Use the final segment of a split act.
const milestones = {
  'sky-fc': [4, 'pro ch1 ch2 ch3 finale'],
  'sky-sc': [3, 'pro ch1 ch2 ch3 ch4 ch5 ch6 ch7 ch8 finale'],
  'sky-3rd': [3, 'ch0 ch1 ch2 ch3 ch4 ch5 ch6 ch7 finale'],
  'cold-steel': [43, 'pro ch1 ch2 ch3 ch4 ch5 ch6 finale'],
  'cold-steel-2': [44, 'pro a1-3 inter a2-4 finale side epilogue'],
  'cold-steel-3': [47, 'pro ch1-field ch2-field ch3-field ch4-field finale'],
  'cold-steel-4': [45, 'pro a1-3 fragment a2-4 a3-2 prelude finale'],
  reverie: [38, 'pro ch1 ch1 ch1 ch2 ch2 ch3 ch3 ch3 ch4 ch4 ch4 finale'],
};
const bell = {
  AR_PROROGUE_CLEAR: 'pro', AR_1ST_CLEAR: 'ch1', AR_2ND_CLEAR: 'ch2', AR_3RD_CLEAR: 'ch3',
  AR_4TH_CLEAR: 'ch4', AR_5TH_CLEAR: 'fragment', AR_INT_CLEAR: 'inter', AR_LAST_CLEAR: 'finale',
};

export function storyCheckpoint(game, id, steamRows) {
  let chapter = bell[crossbellAchievementKey(game, id)];
  const data = milestones[game];
  if (data) {
    const [start, list] = data;
    const ps = /^psn-\d+-(\d+)$/.exec(id);
    const cle = /^NEW_ACHIEVEMENT_(\d+)_(\d+)$/.exec(id);
    const sky = /^CLEAR(?:PROLOGUE|CHAPTER(\d+))$/.exec(id);
    let offset;
    if (ps) offset = Number(ps[1]) - start;
    else if (cle) offset = 32 * (Number(cle[1]) - 1) + Number(cle[2]) - start;
    else if (sky) offset = Number(sky[1] ?? 0);
    else if (id.includes('SCENARIO_')) {
      const suffix = id.slice(id.indexOf('SCENARIO_'));
      offset = steamRows.findIndex(([key]) => key.endsWith(suffix)) - start;
    }
    chapter = list.split(' ')[offset];
  }
  if (!chapter) return;
  const section = completionRoutes[game]?.chapters.find(([name]) => name === chapter);
  if (!section) throw new Error('Unknown chapter: ' + game + '/' + chapter);
  const notes = chapterNotes[game]?.[chapter];
  return { chapter, note: notes?.quest ?? notes?.item };
}

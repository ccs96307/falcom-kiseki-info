// Run after build.mjs. This tests what ships, including edition grouping and
// localizations, rather than counting keys in the editorial dictionaries.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { games } from './games.mjs';
import { languages, pagePath } from './layout.mjs';
import { consoleTrophies } from './console-trophies.mjs';
import { crossbellRecordReferences } from './trophy-platforms.mjs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const steam = JSON.parse(read('steam-achievement-lists.json'));
const psn = JSON.parse(read('psn-trophy-lists.json'));
const unescape = str => str.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const plain = str => unescape(str.replace(/<[^>]+>/g, '')).trim();
const report = new Map();
const missing = [];
const stats = new Map();
const guideRefs = new Set();
const totals = { games: 0, editions: 0, rows: 0, spoiler: 0, general: 0, pending: 0 };
function expectedSets(game) {
  const sets = new Map(), groups = new Set();
  for (const [key, [app, rows]] of Object.entries(steam)) {
    if (key === game || key === game + '-cle') sets.set('steam-' + app, rows.map(([key]) => key));
  }
  for (const { id, platform } of consoleTrophies[game] ?? []) {
    const table = Array.isArray(psn[id]) ? id : psn[id];
    const group = platform + ':' + table;
    if (groups.has(group)) continue;
    groups.add(group);
    sets.set('psn-' + id, psn[table].map(([n]) => 'psn-' + id + '-' + n));
  }
  if (game === 'cold-steel') sets.set('switch', psn[2059].map(([i]) => 'psn-2059-' + i));
  if (game === 'cold-steel-2') sets.set('switch', ['psn-2690-1','psn-2690-2']);
  if (crossbellRecordReferences[game]) sets.set('switch', steam[game][1].map(([key]) => key).filter(key => key !== 'ALL_ACHIEVEMENTS'));
  return sets;
}

for (const { id: game, title } of games) {
  const expected = expectedSets(game);
  const count = { sets: expected.size, steam: 0, psn: 0, switch: 0, masked: 0, general: 0 };
  if (expected.size) totals.games++;
  else missing.push(game);
  totals.editions += expected.size;
  for (const locale of languages) {
    const doc = read('../docs/' + pagePath(locale, 'guides/' + game + '/') + 'index.html');
    assert(!doc.includes('class="spoiler-mask" open'));
    const editions = [...doc.matchAll(/<details class="trophy-edition" data-edition="([^"]+)">[\s\S]*?<strong>([^<]*)<\/strong>[\s\S]*?<ul class="trophy-list">([\s\S]*?)<\/ul>/g)];
    assert.deepEqual(editions.map(m => m[1]).sort(), [...expected.keys()].sort(), game + ' sets ' + locale);
    for (const [, set, name, content] of editions) {
      const rows = [...content.matchAll(/<li class="trophy-entry" data-guidance="(\w+)" data-record="([^"]+)">([\s\S]*?)<\/li>/g)];
      assert.deepEqual(rows.map(row => unescape(row[2])), expected.get(set), game + ' IDs for ' + set);
      for (const [, quality, id, body] of rows) {
        const key = [game, set, id].join(':');
        const spoiler = body.includes('class="spoiler-mask"');
        const heading = plain(body.match(/<h4>([^<]+)/)?.[1] ?? '');
        const fields = [...body.matchAll(/<dd>(.*?)<\/dd>/g)].map(m => plain(m[1]));
        const [condition, tip] = fields;
        const refs = [...body.matchAll(/<a href="(https:[^"]+)"/g)].map(m => unescape(m[1]));
        for (const [, anchor] of body.matchAll(/href="#([^"]+)"/g)) assert(doc.includes('id="' + anchor + '"'), key + ': missing ' + anchor);
        assert(heading && condition && tip && !/undefined|NaN/.test(body), 'Empty field ' + key);
        assert(!/^(?:跟隨逐章攻略|依逐章攻略|隨主線自動取得)/.test(tip) || spoiler, 'Exposed story milestone ' + key);
        assert.notEqual(tip, condition, 'Condition copied verbatim ' + key);
        assert(refs.length >= 2 && refs.every(url => new URL(url).protocol === 'https:'), 'No source pair ' + key);
        assert(body.indexOf('class="trophy-refs"') > body.indexOf('data-trophy-method'), key);
        if (spoiler) {
          const protectedPart = body.match(/<details class="spoiler-mask">[\s\S]+?<\/summary>\s*<div class="spoiler-content">([\s\S]+?)<\/details>/)?.[1];
          for (const needle of ['<h4>', 'data-trophy-condition', 'data-trophy-method', 'trophy-refs']) assert(protectedPart?.includes(needle), key);
        }
        if (!report.has(key)) {
          report.set(key, { title: title['zh-Hant'], name: plain(name), id, spoiler, quality, refs, copies: [] });
          count[set.split('-')[0]]++;
          totals.rows++;
          if (spoiler) { count.masked++; totals.spoiler++; }
          if (quality === 'general') { count.general++; totals.general++; }
          if (quality === 'pending') totals.pending++;
        }
        const record = report.get(key);
        assert.equal(record.spoiler, spoiler, 'Locale-dependent mask ' + key);
        assert.equal(record.quality, quality, 'Locale-dependent guidance ' + key);
        assert.equal(record.refs[1], refs[1], 'Locale-dependent guide ' + key);
        record.copies.push([heading, condition, tip]);
        guideRefs.add(refs[1]);
      }
    }
  }
  if (expected.size) stats.set(game, count);
}
for (const [key, { copies }] of report) assert.equal(copies.length, languages.length, key);
for (const [game, set, id, expected] of [
  ['sky-fc','steam-251150','DEFEATLORENCE',true],
  ['sky-fc','steam-251150','CLEARPROLOGUE',true],
  ['sky-fc','steam-251150','ALLACHIEVEMENTS',false],
  ['sky-1st','psn-36022','psn-36022-36',true],
  ['nayuta','steam-1732390','BOSS14',true],
  ['ys-vs-trails','psn-36814','psn-36814-34',false],
]) assert.equal(report.get([game, set, id].join(':'))?.spoiler, expected, id);
console.table(Object.fromEntries(stats));
console.log({ ...totals, copies: totals.rows * languages.length, guideRefs: guideRefs.size, noSet: missing });
assert.equal(totals.general, 0, 'A general fallback needs a game-specific review');
assert.equal(totals.pending, 0, 'Unreviewed entries');
if (process.argv[2]) {
  const columns = ['作品','版本','資料鍵','防雷','說明類別','條件出處','攻略參考',...languages.flatMap(l => ['名稱','條件','操作'].map(f => l + ' ' + f))];
  const quote = value => '"' + String(value).replace(/^[=+\-@]/, "'$&").replaceAll('"','""') + '"';
  const rows = [...report.values()].map(r => [r.title,r.name,r.id,r.spoiler ? '遮罩' : '公開',r.quality,r.refs[0],r.refs[1],...r.copies.flat()]);
  writeFileSync(process.argv[2], '\ufeff' + [columns,...rows].map(row => row.map(quote).join(',')).join('\r\n') + '\r\n');
}

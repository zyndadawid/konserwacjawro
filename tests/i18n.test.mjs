import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInstance } from 'i18next';
import { readFileSync, existsSync } from 'node:fs';
import { resources, translationReport } from '../scripts/translations.mjs';
import { allowedLanguage, readPreference } from '../src/i18n/language.js';
import { resolveContent, resolveDocument } from '../src/i18n/content.js';
import { issues } from '../src/data/issues.js';
import { documents } from '../src/data/documents.js';
import { people } from '../src/data/people.js';
import { editorialTeamData } from '../src/data/editorialTeam.js';
import { scientificBoardData } from '../src/data/scientificBoardData.js';
import { rewieverLists } from '../src/data/rewievers.js';
import { navigation } from '../src/data/navigation.js';
import { footerLinks } from '../src/data/footer.js';

test('PL is default; EN requires protected preview and unsupported preferences are ignored', () => {
  assert.equal(allowedLanguage('en', false), 'pl');
  assert.equal(allowedLanguage('en', true), 'en');
  assert.equal(allowedLanguage('de', true), 'pl');
  assert.equal(readPreference({getItem: () => null}, true), 'pl');
  assert.equal(readPreference({getItem: () => {throw Error('blocked');}}, true), 'pl');
  assert.equal(readPreference({getItem: () => 'en'}, true), 'en');
});
test('i18next switches UI language, interpolates issue data and falls back without claiming translation', async () => {
  const i18n = createInstance();
  await i18n.init({resources:structuredClone(resources), lng:'pl', fallbackLng:'pl', keySeparator:false, defaultNS:'ui', returnNull:false});
  assert.equal(i18n.t('nav.authors'), 'Dla autorów');
  await i18n.changeLanguage('en');
  assert.equal(i18n.t('nav.authors'), 'For authors');
  assert.equal(i18n.t('issue.title', {number:3, year:2026}), 'No. 3, 2026');
  const pending = {...resources, en:{...resources.en, content:{...resources.en.content, 'policy.body':null, 'institution.name':null}}};
  assert.deepEqual(resolveContent(pending, 'policy.body', 'en'), {value:resources.pl.content['policy.body'], language:'pl', missing:true});
  i18n.addResource('en', 'content', 'institution.name', null);
  assert.equal(i18n.t('institution.name', {ns:'content'}), resources.pl.content['institution.name']);
});
test('partial metadata translations fall back independently and never mutate shared records', () => {
  const key=issues[0].sections[0].articles[0].titleKey;
  const original=resources.en.content[key];
  const partial={...resources,en:{...resources.en,content:{...resources.en.content,[key]:'Test translation','policy.body':null}}};
  assert.deepEqual(resolveContent(partial,key,'en'),{value:'Test translation',language:'en',missing:false});
  assert.equal(resolveContent(partial,'policy.body','en').missing,true);
  assert.equal(resources.en.content[key],original);
  assert.equal(resolveDocument({files:{pl:'/pl.pdf',en:'/en.pdf'}},'en').href,'/en.pdf');
  assert.deepEqual(resolveDocument({files:{pl:'/pl.pdf',en:null}},'en'),{href:'/pl.pdf',language:'pl',missing:true});
});
test('translation inventory is explicit, valid and complete for UI', () => {
  const report=translationReport();assert.deepEqual(report.errors,[]);assert.deepEqual(report.missing.ui,[]);
  assert.ok(report.missing.content.every(key => resources.en.content[key] == null || resources.en.content[key] === ''));
  assert.ok(report.missing.documents.every(id => !documents[id].files.en));
});
test('all 56 articles, covers, document references and personal identities remain valid', () => {
  assert.deepEqual(issues.map(i=>i.slug),['issue-1-2022','issue-2-2024','issue-3-2026']);
  const ids=new Set();let count=0;
  for(const issue of issues){
    assert.ok(existsSync(new URL('../public'+issue.cover,import.meta.url)));
    for(const key of ['pdfId','contentsPdfId'])if(issue[key])assert.ok(documents[issue[key]]);
    for(const section of issue.sections){
      assert.ok(section.titleKey in resources.pl.content);
      for(const article of section.articles){
        count++;assert.ok(!ids.has(article.id));ids.add(article.id);
        assert.ok(article.titleKey in resources.pl.content);assert.ok(article.authorIds.every(id=>people[id]));
        if(article.pdfId)assert.ok(documents[article.pdfId]);
      }
    }
  }
  assert.equal(count,56);
  for(const member of [...editorialTeamData,...scientificBoardData])assert.ok(people[member.personId]);
  for(const list of rewieverLists)assert.ok(list.reviewerIds.every(id=>people[id]));
  assert.equal(new Set(Object.values(people).map(p=>p.name)).size,Object.keys(people).length);
});
test('recent corrections, stable routes and mission anchor are retained', () => {
  assert.deepEqual(editorialTeamData.map(m=>people[m.personId].name),['dr hab. Michał Matuszczyk','dr Maria Nitka','mgr Barbara Jamska']);
  assert.equal(people[scientificBoardData[1].personId].name,'dr hab. Jerzy J. Kunicki-Goldfinger');
  assert.equal(navigation[0].children[0].path,'/journal/policy#misja-i-zakres');
  assert.ok(resources.pl.content['policy.body'].some(block=>block.id==='misja-i-zakres'));
  for(const item of [...navigation.flatMap(item=>[item,...(item.children||[])]),...footerLinks])assert.ok(resources.pl.ui[item.labelKey] && resources.en.ui[item.labelKey]);
  const source=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
  assert.match(source, /HashRouter/);assert.match(source, /<PasswordGate>/);
});

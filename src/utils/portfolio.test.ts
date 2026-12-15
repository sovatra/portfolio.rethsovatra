import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILLS } from '../data/portfolioData';
import {
  calculatePortraitTilt,
  filterProjects,
  filterSkills,
  formatPhnomPenhTime,
  getNextTheme,
  getSeasonForDate,
  parsePageFromHash,
  resolveAssetUrl,
  resolveEffectiveSeason,
  resolveInitialLanguage,
  resolveInitialSeason,
  resolveInitialTheme,
  validateContactForm,
} from './portfolio';

test('parsePageFromHash resolves valid routes and falls back to home', () => {
  assert.equal(parsePageFromHash('#projects'), 'projects');
  assert.equal(parsePageFromHash('#/Skills'), 'skills');
  assert.equal(parsePageFromHash('#education'), 'education');
  assert.equal(parsePageFromHash('#contact'), 'contact');
  assert.equal(parsePageFromHash('#unknown-section'), 'home');
  assert.equal(parsePageFromHash(''), 'home');
});

test('theme helpers toggle and resolve all 6 vibes accurately', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'matcha');
  assert.equal(getNextTheme('matcha'), 'sunset');
  assert.equal(getNextTheme('sunset'), 'kampot');
  assert.equal(getNextTheme('kampot'), 'mekong');
  assert.equal(getNextTheme('mekong'), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('matcha', false), 'matcha');
  assert.equal(resolveInitialTheme('sunset', true), 'sunset');
  assert.equal(resolveInitialTheme('kampot', false), 'kampot');
  assert.equal(resolveInitialTheme('mekong', false), 'mekong');
  assert.equal(resolveInitialTheme('invalid-vibe', true), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
});

test('language, Phnom Penh time, and portrait tilt helpers behave deterministically', () => {
  assert.equal(resolveInitialLanguage('km'), 'km');
  assert.equal(resolveInitialLanguage('en'), 'en');
  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage('fr'), 'en');

  const sampleUtc = new Date('2026-12-13T12:30:00Z');
  assert.equal(formatPhnomPenhTime(sampleUtc), '07:30 PM ICT');

  assert.deepEqual(calculatePortraitTilt(200, 200, 400, 400, 6), {
    rotateX: 0,
    rotateY: 0,
    shiftX: 0,
    shiftY: 0,
  });
  assert.deepEqual(calculatePortraitTilt(400, 0, 400, 400, 6), {
    rotateX: 6,
    rotateY: 6,
    shiftX: 10,
    shiftY: -8,
  });
  assert.deepEqual(calculatePortraitTilt(10, 10, 0, 0, 6), {
    rotateX: 0,
    rotateY: 0,
    shiftX: 0,
    shiftY: 0,
  });
});

test('seasonal calendar maps all 12 months and honors manual or off overrides', () => {
  assert.equal(getSeasonForDate(new Date('2026-12-13T12:00:00Z')), 'christmas');
  assert.equal(getSeasonForDate(new Date('2026-01-20T12:00:00Z')), 'spring');
  assert.equal(getSeasonForDate(new Date('2026-03-10T12:00:00Z')), 'spring');
  assert.equal(getSeasonForDate(new Date('2026-04-14T12:00:00Z')), 'khmer_new_year');
  assert.equal(getSeasonForDate(new Date('2026-07-15T12:00:00Z')), 'monsoon');
  assert.equal(getSeasonForDate(new Date('2026-10-05T12:00:00Z')), 'monsoon');
  assert.equal(getSeasonForDate(new Date('2026-11-18T12:00:00Z')), 'water_festival');

  assert.equal(resolveInitialSeason(null), 'auto');
  assert.equal(resolveInitialSeason('invalid'), 'auto');
  assert.equal(resolveInitialSeason('khmer_new_year'), 'khmer_new_year');
  assert.equal(resolveInitialSeason('off'), 'off');

  const decDate = new Date('2026-12-13T12:00:00Z');
  assert.equal(resolveEffectiveSeason('auto', decDate), 'christmas');
  assert.equal(resolveEffectiveSeason('off', decDate), 'off');
  assert.equal(resolveEffectiveSeason('water_festival', decDate), 'water_festival');

  assert.equal(
    resolveAssetUrl('src/assets/images/sovatra_portrait_cutout.png', '/'),
    '/src/assets/images/sovatra_portrait_cutout.png'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/Reth_Sovatra_CV_e1c6644a.pdf', '/portfolio.rethsovatra'),
    '/portfolio.rethsovatra/assets/aistudio/Reth_Sovatra_CV_e1c6644a.pdf'
  );
});

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, PROJECTS.length);
  const webProjects = filterProjects(PROJECTS, 'Web & Code');
  assert.equal(webProjects.length, 2);
  assert.ok(webProjects.every((p) => p.category === 'Web & Code'));

  const canvaMatches = filterProjects(PROJECTS, 'All', 'Canva');
  assert.equal(canvaMatches.length, 1);
  assert.equal(canvaMatches[0]?.id, 'social-content-studio');

  const emptyMatches = filterProjects(PROJECTS, 'Systems & OS', 'Canva');
  assert.equal(emptyMatches.length, 0);
});

test('filterSkills filters accurately by domain', () => {
  assert.equal(filterSkills(SKILLS, 'All').length, SKILLS.length);
  const codingSkills = filterSkills(SKILLS, 'Coding & Web');
  assert.equal(codingSkills.length, 2);
  assert.ok(codingSkills.every((s) => s.domain === 'Coding & Web'));
});

test('validateContactForm enforces required fields and format without silent fallbacks', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: '',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Maya Lin',
    email: 'maya@studio.example',
    topic: 'Internship / Junior Role',
    message: 'Would love to chat about a web and content internship with our team.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

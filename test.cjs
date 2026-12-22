const test = require('node:test');
const assert = require('node:assert/strict');
const { plan } = require('./app.js');

test('eight and a half hours allow the longest route after margins', () => {
  const trip = plan('08:00', '16:30');
  assert.equal(trip.available, 360);
  assert.equal(trip.start, '09:00');
  assert.equal(trip.back, '15:00');
  assert.match(trip.advice, /Artemis/);
  assert.equal(trip.reduced, false);
  assert.doesNotMatch(plan('08:00', '16:29').advice, /Artemis/);
});

test('six hours can fit a short trip but five and a half needs confirmation', () => {
  assert.match(plan('08:00', '14:00').advice, /Consider/);
  assert.match(plan('08:00', '13:59').advice, /written/);
  assert.match(plan('08:00', '13:30').advice, /written/);
  assert.match(plan('08:00', '13:29').advice, /custom/);
});

test('custom reserves affect the schedule and small margins are flagged', () => {
  const trip = plan('06:09', '15:30', '45', '120');
  assert.equal(trip.start, '06:54');
  assert.equal(trip.back, '13:30');
  assert.equal(trip.available, 396);
  assert.equal(trip.reduced, true);
});

test('reject invalid, overnight, missing and fully reserved windows', () => {
  for (const input of [
    ['08:00', '08:00'],
    ['21:00', '01:30'],
    ['24:00', '14:00'],
    ['07:60', '14:00'],
    ['', '14:00'],
    ['08:00', '10:30'],
    ['08:00', '16:00', ''],
    ['08:00', '16:00', -1],
    ['08:00', '16:00', 10, 90.5],
    ['08:00', '16:00', 241, 10],
  ])
    assert.throws(() => plan(...input));
});

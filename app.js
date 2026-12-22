'use strict';

function minutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    throw new Error('Enter a docking time and an all-aboard time.');
  }
  const [hours, mins] = value.split(':').map(Number);
  return hours * 60 + mins;
}

function clock(time) {
  return [Math.floor(time / 60), time % 60].map((part) => String(part).padStart(2, '0')).join(':');
}

function allowance(value) {
  if (!/^\d+$/.test(String(value)) || Number(value) > 240) {
    throw new Error('Enter whole minutes from 0 to 240 for both margins.');
  }
  return Number(value);
}

function plan(arrival, aboard, ashore = 60, margin = 90) {
  const dock = minutes(arrival);
  const deadline = minutes(aboard);
  if (deadline <= dock) {
    throw new Error(
      'All aboard must be later than docking. Use this tool for same-day visits only.',
    );
  }
  const start = dock + allowance(ashore);
  const back = deadline - allowance(margin);
  const available = back - start;
  if (available <= 0) {
    throw new Error('The two margins use the entire visit. Ask about options close to the port.');
  }
  // Compare the upper end of each range before suggesting a route.
  let advice;
  if (available >= 360) {
    advice =
      'You have time on paper for the 5–6 hour Ephesus and Artemis route or the 3–3½ hour short visit.';
  } else if (available >= 210) {
    advice = 'Consider the 3–3½ hour short visit. The 5–6 hour route could overrun this window.';
  } else if (available >= 180) {
    advice =
      'Only the low end of a 3–3½ hour visit might fit. Ask for written confirmation of a shorter plan.';
  } else {
    advice =
      'Less than three hours remain. Ask for a custom plan before considering a trip to Ephesus.';
  }
  return {
    available,
    advice,
    arrival,
    aboard,
    start: clock(start),
    back: clock(back),
    reduced: Number(ashore) < 60 || Number(margin) < 90,
  };
}

function mount() {
  const el = (id) => document.getElementById(id);
  const defaults = { arrival: '08:00', aboard: '16:30', ashore: '60', margin: '90' };
  function render() {
    let trip;
    try {
      trip = plan(...Object.keys(defaults).map((id) => el(id).value));
    } catch (error) {
      el('remaining').textContent = 'Check times';
      el('advice').textContent = error.message;
      el('timeline').hidden = true;
      return;
    }
    el('timeline').hidden = false;
    const mins = trip.available;
    el('remaining').textContent = Math.floor(mins / 60) + ' h ' + (mins % 60) + ' min';
    el('advice').textContent = trip.advice;
    el('dock-at').textContent = trip.arrival;
    el('start-at').textContent = trip.start;
    el('back-at').textContent = trip.back;
    el('board-at').textContent = trip.aboard;
    el('margin-note').textContent = trip.reduced
      ? 'You reduced a margin below the planning default. Confirm that change before relying on this estimate.'
      : 'Recheck your boarding deadline on the day. If docking is delayed, enter the actual time.';
  }
  for (const id of Object.keys(defaults)) el(id).addEventListener('input', render);
  el('reset-window').addEventListener('click', () => {
    for (const [id, value] of Object.entries(defaults)) el(id).value = value;
    render();
  });
  render();
}

if (typeof module !== 'undefined') module.exports = { plan };
if (typeof document !== 'undefined') mount();

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}

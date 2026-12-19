import { calculate } from './calculator.js';
import { createChart } from './chart.js';
import { buildTimeline, countMonths } from './timeline.js';
import { validate } from './validation.js';

const $ = (id) => document.getElementById(id);
const STAGES = ['prospects', 'leads', 'customers'];
const chart = createChart($('chart'));

const formatNumber = (value, digits = 0) =>
  value.toLocaleString('en', { maximumFractionDigits: digits });

// Only the symbol changes: amounts are not converted between currencies.
function renderCurrency() {
  for (const symbol of document.querySelectorAll('.symbol')) symbol.textContent = $('currency').value;
}

function renderSliders() {
  for (const id of ['lead-rate', 'prospect-rate']) {
    const { min, max, value } = $(id);
    $(id).style.setProperty('--fill', `${((value - min) / (max - min)) * 100}%`);
    $(`${id}-value`).textContent = `${Number(value).toFixed(2)}%`;
  }
}

// Without a result (invalid input) the cards show a dash instead of stale numbers.
function renderCards(result) {
  for (const stage of STAGES) {
    const share = result?.shares[stage];
    $(`${stage}-count`).textContent = result ? formatNumber(result[stage]) : '–';
    $(`${stage}-share`).textContent = result ? `${formatNumber(share, 2)}%` : '';
    $(`${stage}-bar`).style.width = `${share ?? 0}%`;
  }
}

function renderErrors(errors) {
  for (const id of ['start', 'end', 'revenue', 'order']) {
    $(id).setAttribute('aria-invalid', String(id in errors));
    const message = errors[id] ?? '';
    if ($(`${id}-error`).textContent !== message) $(`${id}-error`).textContent = message;
  }
}

function update() {
  const input = {
    start: $('start').value,
    end: $('end').value,
    revenue: $('revenue').valueAsNumber,
    orderValue: $('order').valueAsNumber,
    leadRate: $('lead-rate').valueAsNumber,
    prospectRate: $('prospect-rate').valueAsNumber,
  };
  const errors = validate(input);
  const result = Object.keys(errors).length ? null : calculate(input);

  renderCurrency();
  renderSliders();
  renderErrors(errors);
  renderCards(result);
  chart.update(result ? buildTimeline(result, countMonths(input.start, input.end)) : []);
}

document.addEventListener('input', update);
$('settings').addEventListener('submit', (event) => event.preventDefault());
update();

import { calculate } from './calculator.js';

const $ = (id) => document.getElementById(id);
const STAGES = ['prospects', 'leads', 'customers'];

const formatNumber = (value, digits = 0) =>
  value.toLocaleString('en', { maximumFractionDigits: digits });

function renderSliders() {
  for (const id of ['lead-rate', 'prospect-rate']) {
    const { min, max, value } = $(id);
    $(id).style.setProperty('--fill', `${((value - min) / (max - min)) * 100}%`);
    $(`${id}-value`).textContent = `${Number(value).toFixed(2)}%`;
  }
}

function renderCards(result) {
  for (const stage of STAGES) {
    const share = result.shares[stage];
    $(`${stage}-count`).textContent = formatNumber(result[stage]);
    $(`${stage}-share`).textContent = `${formatNumber(share, 2)}%`;
    $(`${stage}-bar`).style.width = `${share}%`;
  }
}

function update() {
  renderSliders();
  renderCards(calculate({
    revenue: $('revenue').valueAsNumber,
    orderValue: $('order').valueAsNumber,
    leadRate: $('lead-rate').valueAsNumber,
    prospectRate: $('prospect-rate').valueAsNumber,
  }));
}

document.addEventListener('input', update);
$('settings').addEventListener('submit', (event) => event.preventDefault());
update();

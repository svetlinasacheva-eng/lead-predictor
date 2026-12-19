// Returns an object of { fieldId: translationKey } for every invalid field.
export function validate({ revenue, orderValue, start, end }) {
  const errors = {};

  if (!Number.isFinite(revenue) || revenue < 0) errors.revenue = 'errorRevenue';
  if (!Number.isFinite(orderValue) || orderValue <= 0) errors.order = 'errorOrder';
  if (!start) errors.start = 'errorStart';
  if (!end) errors.end = 'errorEnd';
  else if (start && end <= start) errors.end = 'errorRange';

  return errors;
}

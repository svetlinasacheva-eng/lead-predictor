// Returns an object of { fieldId: message } for every invalid field.
export function validate({ revenue, orderValue, start, end }) {
  const errors = {};

  if (!Number.isFinite(revenue) || revenue < 0) errors.revenue = 'Enter 0 or more.';
  if (!Number.isFinite(orderValue) || orderValue <= 0) errors.order = 'Enter a value above 0.';
  if (!start) errors.start = 'Choose a start date.';
  if (!end) errors.end = 'Choose an end date.';
  else if (start && end <= start) errors.end = 'End date must be after the start date.';

  return errors;
}

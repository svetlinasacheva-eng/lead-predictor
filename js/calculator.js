// People come in whole numbers, so round up. The small tolerance stops
// floating-point noise from turning an exact 25 into 26, and Math.max keeps
// zero from becoming -0.
const wholePeople = (value) => Math.max(0, Math.ceil(value - 1e-9));

export function calculate({ revenue, orderValue, leadRate, prospectRate }) {
  const customers = wholePeople(revenue / orderValue);
  const leads = wholePeople((customers * 100) / leadRate);
  const prospects = wholePeople((leads * 100) / prospectRate);

  return {
    customers,
    leads,
    prospects,
    // Each stage as a percentage of all prospects.
    shares: {
      prospects: 100,
      leads: prospectRate,
      customers: (leadRate * prospectRate) / 100,
    },
  };
}

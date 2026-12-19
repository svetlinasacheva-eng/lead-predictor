# lead-predictor

A calculator that shows how many prospects, leads and customers a campaign needs to reach its revenue goal.

**Live site:** https://lead-predictor-calculator-rsn4.netlify.app

## Formulas

| Result | Formula | Example |
| --- | --- | --- |
| Customers | revenue / average order value | 10000 / 1000 = 10 |
| Leads | customers × 100 / lead response rate | 10 × 100 / 40 = 25 |
| Prospects | leads × 100 / prospect response rate | 25 × 100 / 20 = 125 |

People are rounded up to whole numbers at each step. The chart shows running totals for each campaign month. The currency selector changes only the symbol; it does not convert amounts.

## Run locally

The site is plain HTML, CSS and JavaScript with [Chart.js](https://www.chartjs.org/) and has no build step. Serve the folder with any static server, for example:

```
npx serve
```

Run the tests with Node.js:

```
npm test
```

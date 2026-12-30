/* tools/data/everyday.js — Everyday calculators: age, percentage, date difference,
 * discount, fuel cost. Every string here is written for its own page; the build
 * script (tools/build-site.js) turns each entry into an HTML page and a page script. */

module.exports = [
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    group: 'Everyday',
    question: 'How old am I, exactly?',
    title: 'Age Calculator: Exact Age in Years, Months & Days',
    desc: 'Enter your date of birth to get your exact age in years, months and days, the total days you have lived, and the days left until your next birthday.',
    answer: 'Born on 15 August 2000, you are 26 years, 4 months and 15 days old on 30 December 2026 — 9,633 days, and 228 days until your next birthday.',
    intro: 'This age calculator takes a date of birth and a second date — today by default — and returns the exact age in years, months and days, the total number of days between the two dates, and the countdown to the next birthday.',
    formula: 'Age = calendar difference between the date of birth and the as-of date. Total days = UTC day number of the as-of date − UTC day number of the date of birth.',
    formulaNote: 'Months are counted with the real length of each month, so 31 January to 1 March is one month and one day, never a negative number of days.',
    howto: [
      'Date of birth — the day you were born. The calendar picker accepts any date from 1900 onwards.',
      'As of date — the day to measure from. It starts on today\'s date; change it to find an age on any other day.',
      'The answer updates as soon as either date changes.'
    ],
    example: 'For a birth date of 15 August 2000 and an as-of date of 30 December 2026, the age is 26 years, 4 months and 15 days — 9,633 days lived. The next birthday falls on 15 August 2027, 228 days later.',
    readResult: 'The first three rows are the usual answer: years, months and days. Total days is the plain count between the two dates and is what most forms mean by "age in days". The last row counts the days from the as-of date to the next anniversary; a 29 February birthday falls on 28 February in a year without a 29 February.',
    assumptions: [
      'Uses the Gregorian calendar and counts whole calendar days.',
      'A 29 February birthday is treated as 28 February in a year that has no 29 February.',
      'Time of day and time zone are ignored — a date is a whole day.'
    ],
    mistakes: [
      'Reading 26 years and 4 months as 26.4 years. The month figure is 4 of 12, not 4 tenths.',
      'Using a birth date and an as-of date from different time zones; this calculator compares UTC day numbers, so the answer does not shift.',
      'Expecting a negative age when the as-of date is before the birth date — the calculator stops with a message instead.'
    ],
    faqs: [
      ['How is exact age calculated?', 'The calculator counts whole years first, then whole months from the last anniversary, then the days left over. The month step uses the real length of each month, so month-end dates never produce a negative day count.'],
      ['How do I find my age in days?', 'Enter your date of birth and leave the as-of date on today. The total days row is the number of days between the two dates — 15 August 2000 to 30 December 2026 is 9,633 days.'],
      ['What if I was born on 29 February?', 'The birthday is treated as 28 February in a year that has no 29 February. The year count still advances on that date.'],
      ['Can I find someone\'s age on a past date?', 'Yes. Change the as-of date to any date after the birth date; the answer is the age on that day.'],
      ['Does the age include the birthday day itself?', 'The age in years, months and days is the difference between the two dates. The next-birthday row counts the days from the as-of date to the next anniversary.']
    ],
    inputs: [
      { id: 'dob', label: 'Date of birth', type: 'date', value: '2000-08-15' },
      { id: 'asof', label: 'As of date', type: 'date', value: '2026-12-30', today: true }
    ],
    compute: function (v) { return core.calculateAge(v.dob, v.asof); },
    rows: [['Years', 'years', 'num'], ['Months', 'months', 'num'], ['Days', 'days', 'num'], ['Total days lived', 'totalDays', 'num'], ['Days to next birthday', 'daysUntilNextBirthday', 'num']],
    working: function (v, o) {
      return [
        'Date of birth ' + dateFmt(v.dob) + ', measured on ' + dateFmt(v.asof),
        'Whole years since birth: ' + o.years,
        'Whole months after the last anniversary: ' + o.months,
        'Days left over: ' + o.days,
        'Total days = ' + num(o.totalDays),
        'Age = ' + o.years + ' years, ' + o.months + ' months, ' + o.days + ' days'
      ];
    },
    related: ['date-difference-calculator', 'percentage-calculator', 'pregnancy-due-date-calculator']
  },

  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    group: 'Everyday',
    question: 'What is X% of a number?',
    title: 'Percentage Calculator: % of a Number, Change, Marks',
    desc: 'Work out X% of a number, what percent one number is of another, percentage increase or decrease, and exam marks percentage — with the sum shown.',
    answer: '15% of 2,000 is 300. 50 out of 200 is 25%. A rise from 100 to 120 is a 20% increase.',
    intro: 'This calculator handles the four percentage questions that come up most: a percentage of a number, one number as a percentage of another, the percentage change between two numbers, and marks as a percentage of the maximum.',
    formula: 'X% of Y = (X ÷ 100) × Y · X is what % of Y = (X ÷ Y) × 100 · % change = ((New − Old) ÷ Old) × 100 · Marks % = (Marks ÷ Maximum) × 100',
    formulaNote: 'Choose the mode first — the two values change meaning with it. In "X is what % of Y" the first value is the part and the second is the whole.',
    howto: [
      'Choose a calculation mode: X% of a number, X is what % of Y, percentage increase or decrease, or marks out of maximum.',
      'Enter the first value (X) and the second value (Y).',
      'The result and the calculation line update as you type.'
    ],
    example: '15% of 2,000 = (15 ÷ 100) × 2,000 = 300. 50 out of 200 = (50 ÷ 200) × 100 = 25%. From 100 to 120 = ((120 − 100) ÷ 100) × 100 = 20%.',
    readResult: 'The result row is the answer; the calculation row shows the same sum with your numbers. In change mode a negative result means a fall. Marks mode treats the first value as marks obtained and the second as the maximum.',
    assumptions: [
      'Results are computed to two decimal places.',
      'Change mode divides by the starting value (X), not the final one.',
      'Marks mode expects marks out of a maximum; it does not cap the result at 100%.'
    ],
    mistakes: [
      'Dividing by the new value in a percentage change. A rise from 100 to 120 is 20%, not 16.7%.',
      'Adding percentages that apply one after another. Two 10% discounts are 19% off, not 20%.',
      'Confusing percentage points with percent: 5% to 6% is one percentage point, but a 20% increase.',
      'Entering marks out of 100 when the paper is out of 80.'
    ],
    faqs: [
      ['How do I calculate a percentage of a number?', 'Multiply the number by the percentage and divide by 100. 15% of 2,000 is (15 × 2,000) ÷ 100 = 300. The first mode does this.'],
      ['How do I find what percent one number is of another?', 'Divide the part by the whole and multiply by 100. 50 out of 200 is (50 ÷ 200) × 100 = 25%. Use the second mode.'],
      ['How is percentage change calculated?', 'Subtract the old value from the new one, divide by the old value, and multiply by 100. From 100 to 120 is (120 − 100) ÷ 100 × 100 = 20%.'],
      ['How do I calculate my exam percentage?', 'Divide the marks you scored by the maximum marks and multiply by 100. 320 out of 400 is 80%. Use the marks mode.'],
      ['What is the difference between percent and percentage points?', 'A change from 5% to 6% is one percentage point but a 20% increase. Percentages compare a part to a whole; percentage points compare two percentages.']
    ],
    inputs: [
      { id: 'mode', label: 'Calculation mode', type: 'select', value: 'of', options: [['of', 'X% of a number'], ['whatPercent', 'X is what % of Y'], ['change', 'Percentage increase or decrease (X to Y)'], ['marks', 'Marks obtained (X) out of maximum (Y)']] },
      { id: 'valA', label: 'First value (X)', type: 'number', value: 15, min: 0, step: 1 },
      { id: 'valB', label: 'Second value (Y)', type: 'number', value: 2000, min: 0, step: 1 }
    ],
    compute: function (v) { return core.percentage(v.valA, v.valB, v.mode); },
    render: function (out, fmt) {
      var result = out.unit === '%' ? num(out.result) + '%' : fmt(out.result);
      return '<div class="stat-row"><span>Result</span><strong>' + result + '</strong></div>' +
        '<div class="stat-row"><span>Calculation</span><strong>' + out.summary + '</strong></div>';
    },
    working: function (v, o) {
      if (v.mode === 'of') {
        return ['Find ' + num(v.valA) + '% of ' + num(v.valB), '(' + num(v.valA) + ' ÷ 100) × ' + num(v.valB) + ' = ' + num(o.result), 'Answer: ' + num(o.result)];
      }
      if (v.mode === 'whatPercent') {
        return ['What percent is ' + num(v.valA) + ' of ' + num(v.valB) + '?', '(' + num(v.valA) + ' ÷ ' + num(v.valB) + ') × 100 = ' + num(o.result), 'Answer: ' + num(o.result) + '%'];
      }
      if (v.mode === 'change') {
        return ['Change from ' + num(v.valA) + ' to ' + num(v.valB), 'Difference = ' + num(v.valB) + ' − ' + num(v.valA) + ' = ' + num(o.diff), '(' + num(o.diff) + ' ÷ ' + num(v.valA) + ') × 100 = ' + num(o.result), 'Answer: ' + num(o.result) + '%'];
      }
      return ['Marks ' + num(v.valA) + ' out of ' + num(v.valB), '(' + num(v.valA) + ' ÷ ' + num(v.valB) + ') × 100 = ' + num(o.result), 'Answer: ' + num(o.result) + '%'];
    },
    related: ['discount-calculator', 'cgpa-calculator', 'age-calculator']
  },

  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    group: 'Everyday',
    question: 'How many days between two dates?',
    title: 'Date Difference Calculator: Days Between Two Dates',
    desc: 'Count the days between two dates — in years, months and days, and in weeks — with an option to include the end date in the count.',
    answer: 'From 1 January 2024 to 31 December 2024 is 365 days — 52 weeks and 1 day, or 0 years 11 months 30 days. Including the end date makes it 366 days.',
    intro: 'This calculator counts the days between any two dates and writes the same span in years, months and days, and in weeks. By default it counts up to the end date; tick "Include end date" to count both dates.',
    formula: 'Total days = UTC day number of the end date − UTC day number of the start date (+1 when "Include end date" is ticked).',
    formulaNote: 'Each date becomes a whole day number in UTC, so daylight saving and time zones cannot move the count. The years / months / days breakdown borrows from the real length of each month.',
    howto: [
      'Start date — the first day of the period.',
      'End date — the last day of the period.',
      'Tick "Include end date" to count both the first and the last day.'
    ],
    example: '1 January 2024 to 31 December 2024: 365 days (52 weeks and 1 day; 0 years, 11 months, 30 days). With "Include end date" ticked: 366 days (1 year, 0 months, 0 days).',
    readResult: 'Total days is the plain difference between the two dates. Weeks is that number divided by 7. The years, months and days row says the same span the way you would speak it. If the end date is earlier than the start, the dates are swapped and a note says so.',
    assumptions: [
      'Counts calendar days in the Gregorian calendar, leap years included.',
      'Weekends and public holidays are not excluded.',
      'Time of day is ignored — a date is a whole day.'
    ],
    mistakes: [
      'Forgetting to tick "Include end date" when counting leave: Monday to Friday is 5 days inclusive, 4 days exclusive.',
      'Using it as a working-day count — weekends and holidays have to be subtracted by hand.',
      'Counting a hotel stay: the number of nights is the exclusive count.',
      'Entering dates in dd/mm/yyyy order; the date picker stores them as yyyy-mm-dd.'
    ],
    faqs: [
      ['What if the end date is before the start date?', 'The calculator swaps them and shows the absolute difference, with a note that the dates were reversed.'],
      ['Does it count leap years?', 'Yes. 29 February is included in both the total days and the years / months / days breakdown when it falls inside the range.'],
      ['When should I tick "Include end date"?', 'When both the first and last day count — a five-day leave from Monday to Friday. Leave it unticked for elapsed time, such as nights in a hotel or days to a deadline.'],
      ['How do I count working days?', 'This calculator counts calendar days. Subtract the weekends — about two days in every seven — and any public holidays that fall in the range.'],
      ['How many days are in a financial year?', '1 April to 31 March is 365 days inclusive, or 366 when 29 February falls inside the period.']
    ],
    inputs: [
      { id: 'start', label: 'Start date', type: 'date', value: '2024-01-01' },
      { id: 'end', label: 'End date', type: 'date', value: '2024-12-31' },
      { id: 'inclusive', label: 'Include end date', type: 'checkbox', value: false }
    ],
    compute: function (v) { return core.dateDifference(v.start, v.end, v.inclusive); },
    render: function (out) {
      return '<div class="stat-row"><span>Total days</span><strong>' + num(out.totalDays) + '</strong></div>' +
        '<div class="stat-row"><span>Weeks</span><strong>' + out.weeks + ' weeks, ' + out.remainingDays + ' days</strong></div>' +
        '<div class="stat-row"><span>Years, months, days</span><strong>' + out.years + ' years, ' + out.months + ' months, ' + out.days + ' days</strong></div>' +
        (out.reversed ? '<p class="calc-short-note">The end date was earlier than the start date, so the absolute difference is shown.</p>' : '');
    },
    working: function (v, o) {
      return [
        'From ' + dateFmt(v.start) + ' to ' + dateFmt(v.end) + (v.inclusive ? ' (end date counted)' : ''),
        'Days = ' + num(o.totalDays),
        'Weeks = ' + o.weeks + ' weeks and ' + o.remainingDays + (o.remainingDays === 1 ? ' day' : ' days'),
        'Calendar: ' + o.years + ' years, ' + o.months + ' months, ' + o.days + ' days',
        'Answer: ' + num(o.totalDays) + ' days'
      ];
    },
    related: ['age-calculator', 'percentage-calculator', 'emi-calculator']
  },

  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    group: 'Everyday',
    question: 'What is the final price after a discount?',
    title: 'Discount Calculator: Sale Price & Total Savings',
    desc: 'Find the final price after one or two discounts and the effective percentage off. Handles stacked offers like 20% off plus an extra 10%.',
    answer: 'A ₹2,000 jacket at 20% off plus an extra 10% costs ₹1,440 — you save ₹560, which is 28% off, not 30%.',
    intro: 'This calculator takes the original price and one or two percentage discounts and returns the discount amount, the final price you pay, and the effective total discount.',
    formula: 'Discount = Original price × (Discount % ÷ 100) · Final price = Original − Discount · Stacked: Final = Original × (1 − d1/100) × (1 − d2/100)',
    formulaNote: 'A second "extra" discount always applies to the price left after the first one — never to the original price.',
    howto: [
      'Original price (₹) — the MRP or listed price before any discount.',
      'Discount (%) — the first discount, e.g. 20 for 20% off.',
      'Additional discount (%) — optional second discount applied after the first. Leave it 0 for a single discount.'
    ],
    example: '₹2,000 with 20% off: ₹400 off, price ₹1,600. An extra 10% takes ₹160 off ₹1,600, leaving ₹1,440. Total saved ₹560 — an effective 28% discount.',
    readResult: 'Final price is what you pay. Total savings is the discount in rupees. Effective discount is the total saved as a share of the original price — that is the number to compare two offers with.',
    assumptions: [
      'Discounts are percentages of the price entered, before GST, delivery or platform fees.',
      'Results are rounded to two decimal places.',
      'A second discount is applied to the reduced price, not the original.'
    ],
    mistakes: [
      'Adding stacked discounts: 20% + 10% is 28%, not 30%.',
      'Applying the coupon to the original price instead of the reduced price.',
      'Reading "up to 30% off" as a flat 30%.',
      'Forgetting that GST is charged on the discounted price, not the MRP.'
    ],
    faqs: [
      ['Why is 20% + 10% off equal to 28%?', 'The second 10% applies to the already-reduced price (80% of the original), so it removes 8% of the original. 20% + 8% = 28%.'],
      ['How do I find the discount percentage from two prices?', 'Subtract the final price from the original, divide by the original, and multiply by 100. ₹2,000 to ₹1,440 is (2,000 − 1,440) ÷ 2,000 × 100 = 28%.'],
      ['Does this include GST?', 'No. If GST applies on the discounted price, run the final price through the GST calculator.'],
      ['How do I find the original price from a discounted price?', 'Divide the discounted price by (1 − discount ÷ 100). ₹1,440 after 28% off means the original was ₹1,440 ÷ 0.72 = ₹2,000.'],
      ['Is a discount the same as cashback?', 'No. A discount lowers the price you pay now. Cashback is credited later, often capped, and may only be usable on a future purchase.']
    ],
    inputs: [
      { id: 'price', label: 'Original price (₹)', type: 'number', value: 2000, min: 0, step: 50 },
      { id: 'discount', label: 'Discount (%)', type: 'number', value: 20, min: 0, max: 100, step: 1 },
      { id: 'extra', label: 'Additional discount (%, optional)', type: 'number', value: 10, min: 0, max: 100, step: 1 }
    ],
    compute: function (v) { return core.discount(v.price, v.discount, v.extra); },
    rows: [['Final price', 'finalPrice', 'money'], ['Total savings', 'totalSavings', 'money'], ['Effective discount', 'effectiveDiscountPercent', 'pct'], ['Price after first discount', 'priceAfterFirst', 'money']],
    working: function (v, o) {
      return [
        'Original price ' + inr(v.price) + ', first discount ' + v.discount + '%',
        'First discount = ' + inr(v.price) + ' × ' + v.discount + '% = ' + inr(o.firstDiscount),
        'Price after it = ' + inr(o.priceAfterFirst),
        v.extra > 0 ? 'Extra ' + v.extra + '% on ' + inr(o.priceAfterFirst) + ' = ' + inr(o.secondDiscount) : 'No second discount',
        'Final price = ' + inr(o.finalPrice) + ', saved ' + inr(o.totalSavings) + ' (' + o.effectiveDiscountPercent + '%)'
      ];
    },
    related: ['percentage-calculator', 'gst-calculator', 'fuel-cost-calculator']
  },

  {
    slug: 'fuel-cost-calculator',
    name: 'Fuel Cost Calculator',
    group: 'Everyday',
    question: 'What will this trip cost in fuel?',
    title: 'Fuel Cost Calculator: Trip Cost, Litres & Cost per km',
    desc: 'Work out the fuel needed and the cost of a trip from distance, mileage and fuel price — one-way or round trip — with litres and cost per km.',
    answer: 'A 150 km one-way drive, returned the same day at 15 km/L and ₹100 a litre, needs 20 litres and costs ₹2,000 — ₹6.67 per km.',
    intro: 'This fuel cost calculator works out how much fuel a trip needs and what it costs, from the distance, your vehicle\'s mileage and the price of petrol or diesel.',
    formula: 'Fuel needed (L) = Total distance ÷ Mileage (km/L) · Cost = Fuel needed × Fuel price (₹/L) · Cost per km = Cost ÷ Total distance',
    formulaNote: 'A round trip doubles the distance before anything else is calculated. Cost per km is simply the fuel price divided by the mileage.',
    howto: [
      'Distance (km) — the one-way distance. Choose round trip to double it.',
      'Mileage (km/L) — your vehicle\'s real-world mileage, not the brochure figure.',
      'Fuel price (₹/L) — today\'s price at your pump.',
      'Trip type — one-way, or round trip which doubles the distance.'
    ],
    example: '150 km each way at 15 km/L and ₹100 per litre: total distance 300 km; fuel 300 ÷ 15 = 20 litres; cost 20 × ₹100 = ₹2,000; cost per km ₹6.67.',
    readResult: 'Fuel required is the litres the trip will use. Total cost is those litres at the price you entered. Cost per km is the same figure divided by the distance — useful for comparing a bike with a car, or a petrol car with a diesel one.',
    assumptions: [
      'Fuel price is the one you enter; the calculator does not fetch live rates.',
      'Mileage is held constant for the whole trip.',
      'Tolls, parking, food and other travel costs are not included.'
    ],
    mistakes: [
      'Using the brochure mileage. Real mileage is lower in traffic and with the air-conditioning on.',
      'Entering the round-trip distance and also choosing round trip — the distance gets doubled twice.',
      'Forgetting that CNG is priced per kg and electricity per kWh — this calculator works in litres.',
      'Using one state\'s fuel price for a trip that crosses into another state.'
    ],
    faqs: [
      ['How is fuel cost calculated for a trip?', 'Multiply the distance by the fuel price and divide by the mileage: (distance ÷ mileage) × price. A 300 km trip at 15 km/L and ₹100 a litre costs (300 ÷ 15) × 100 = ₹2,000.'],
      ['How do I calculate the round-trip cost?', 'Enter the one-way distance and choose round trip, which doubles it before the fuel is worked out. 150 km one way becomes 300 km.'],
      ['What mileage should I use?', 'Your own tank-to-tank mileage over a few full tanks is more reliable than the brochure figure. City driving with the air-conditioning on is usually lower.'],
      ['Does this work for diesel, CNG or an electric car?', 'It works for petrol and diesel, which are priced per litre. CNG (₹ per kg) and electricity (₹ per kWh) need a different unit and are not covered.'],
      ['Does the cost include tolls?', 'No. The result is fuel only. Tolls, parking, food and stay are separate.']
    ],
    inputs: [
      { id: 'distance', label: 'Distance (km)', type: 'number', value: 150, min: 1, step: 5 },
      { id: 'mileage', label: 'Mileage (km/L)', type: 'number', value: 15, min: 1, step: 0.5 },
      { id: 'price', label: 'Fuel price (₹/L)', type: 'number', value: 100, min: 1, step: 1 },
      { id: 'trip', label: 'Trip type', type: 'select', value: 'round', options: [['oneway', 'One-way'], ['round', 'Round trip (×2)']] }
    ],
    compute: function (v) { return core.fuelCost(v.distance, v.mileage, v.price, v.trip === 'round'); },
    rows: [['Total distance', 'totalDistance', 'num'], ['Fuel required', 'fuelRequiredLitres', 'litres'], ['Total fuel cost', 'totalCost', 'money'], ['Cost per km', 'costPerKm', 'money']],
    working: function (v, o) {
      return [
        'Distance ' + num(v.distance) + ' km' + (o.isRoundTrip ? ' each way, so ' + num(o.totalDistance) + ' km round trip' : ''),
        'Fuel = ' + num(o.totalDistance) + ' ÷ ' + num(v.mileage) + ' = ' + num(o.fuelRequiredLitres) + ' litres',
        'Cost = ' + num(o.fuelRequiredLitres) + ' L × ₹' + num(v.price) + ' = ' + inr(o.totalCost),
        'Cost per km = ' + inr(o.totalCost) + ' ÷ ' + num(o.totalDistance) + ' = ₹' + o.costPerKm.toFixed(2),
        'Trip fuel cost = ' + inr(o.totalCost)
      ];
    },
    related: ['discount-calculator', 'percentage-calculator', 'date-difference-calculator']
  }
];

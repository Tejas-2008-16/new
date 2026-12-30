/* tools/data/health-study.js — BMI, pregnancy due date, CGPA. */

module.exports = [
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    group: 'Health & study',
    question: 'What is my body mass index?',
    title: 'BMI Calculator: Body Mass Index for Adults',
    desc: 'Enter your height and weight to get your BMI, the WHO weight category, and the healthy weight range for your height.',
    answer: 'At 170 cm and 65 kg, BMI is 22.5 — normal weight. The healthy weight range for 170 cm is 53.5 kg to 72 kg.',
    intro: 'This BMI calculator divides your weight in kilograms by the square of your height in metres and places the result in the WHO categories: underweight, normal, overweight or obese.',
    formula: 'BMI = weight (kg) ÷ height (m)²',
    formulaNote: 'Height is converted from centimetres to metres before squaring. The healthy range is the weight that would put your height at BMI 18.5 and 24.9.',
    howto: [
      'Height (cm) — your height in centimetres, e.g. 170.',
      'Weight (kg) — your weight in kilograms, e.g. 65.',
      'The BMI, category and healthy weight range update as you type.'
    ],
    example: '170 cm and 65 kg: 1.70 × 1.70 = 2.89; 65 ÷ 2.89 = 22.5. That is normal weight. The healthy range at 170 cm is 53.5 kg to 72 kg.',
    readResult: 'BMI is a single number for a whole population, not a diagnosis. The category row uses the WHO cut-offs — under 18.5, 18.5 to 24.9, 25 to 29.9, 30 and above. The healthy range shows what you would weigh at BMI 18.5 and 24.9 for your height.',
    assumptions: [
      'Uses the WHO adult cut-offs, which are the same for men and women.',
      'Designed for adults; children and teenagers are assessed on age-and-sex charts instead.',
      'Does not account for muscle mass, pregnancy or body-fat distribution.'
    ],
    mistakes: [
      'Squaring the height in centimetres. 170² = 28,900 gives a BMI of 0.002 — convert to metres first.',
      'Using BMI for a child or teenager; the adult cut-offs do not apply.',
      'Treating a single BMI reading as a diagnosis; waist measurement and body fat matter too.',
      'Measuring height with shoes on or at a different time of day.'
    ],
    faqs: [
      ['What is a healthy BMI?', 'The WHO adult range is 18.5 to 24.9. Below 18.5 is underweight, 25 to 29.9 is overweight, and 30 or more is obese.'],
      ['Is BMI different for men and women?', 'Not on the WHO adult scale — the same cut-offs apply to both. Body-fat percentage and waist measurement differ by sex, which is why BMI is only a first screen.'],
      ['What is the healthy weight for my height?', 'The calculator shows the range: the weight that puts your height at BMI 18.5 and at 24.9. At 170 cm that is 53.5 kg to 72 kg.'],
      ['Can I use this for a child?', 'No. Children and teenagers are assessed on age-and-sex growth charts, not the adult cut-offs.'],
      ['Does BMI account for muscle?', 'No. A muscular person can read as overweight on BMI while carrying little fat. Waist circumference adds context.']
    ],
    inputs: [
      { id: 'height', label: 'Height (cm)', type: 'number', value: 170, min: 50, max: 250, step: 1 },
      { id: 'weight', label: 'Weight (kg)', type: 'number', value: 65, min: 10, max: 300, step: 0.5 }
    ],
    compute: function (v) { return core.bmi(v.height, v.weight); },
    rows: [['BMI', 'bmi', 'num'], ['Category', 'category', 'text'], ['Healthy weight from', 'healthyMin', 'kg'], ['Healthy weight up to', 'healthyMax', 'kg']],
    working: function (v, o) {
      var m = (v.height / 100).toFixed(2);
      return [
        'Height ' + v.height + ' cm = ' + m + ' m, weight ' + v.weight + ' kg',
        'BMI = ' + v.weight + ' ÷ (' + m + ' × ' + m + ')',
        'BMI = ' + v.weight + ' ÷ ' + (Number(m) * Number(m)).toFixed(2) + ' = ' + o.bmi,
        'Category: ' + o.category,
        'Healthy range at this height: ' + o.healthyMin + ' kg to ' + o.healthyMax + ' kg'
      ];
    },
    related: ['pregnancy-due-date-calculator', 'age-calculator', 'percentage-calculator']
  },

  {
    slug: 'pregnancy-due-date-calculator',
    name: 'Pregnancy Due Date Calculator',
    group: 'Health & study',
    question: 'When is my due date?',
    title: 'Pregnancy Due Date Calculator: Naegele\'s Rule',
    desc: 'Enter the first day of your last period and your cycle length to estimate the due date, weeks pregnant today, and the trimester.',
    answer: 'A last period starting 1 October 2026, on a 28-day cycle, gives a due date of 8 July 2027 — 280 days later.',
    intro: 'This due date calculator uses Naegele\'s rule: 280 days from the first day of your last menstrual period, adjusted if your cycle is longer or shorter than 28 days.',
    formula: 'Due date = first day of last period + 280 days + (cycle length − 28)',
    formulaNote: 'A 30-day cycle adds 2 days; a 26-day cycle takes 2 days off. The 280 days count from the first day of the period, not from conception.',
    howto: [
      'First day of last period — the date your most recent period started.',
      'Cycle length (days) — 28 is the average; enter your own usual cycle.',
      'The due date, weeks pregnant today and the trimester update as you type.'
    ],
    example: 'Last period 1 October 2026 on a 28-day cycle: 1 October + 280 days = 8 July 2027. On 30 December 2026 that is 12 weeks and 6 days — the first trimester.',
    readResult: 'The due date is an estimate: only about 4% of babies arrive on it. Weeks pregnant counts from the first day of the last period, the convention every scan and clinic uses. The trimester line follows the usual 13-week and 26-week split.',
    assumptions: [
      'Assumes a regular cycle of the length you enter.',
      'Uses Naegele\'s rule — 280 days from the last period — which is an estimate, not a scan dating.',
      'Weeks pregnant is counted from today\'s date.'
    ],
    mistakes: [
      'Counting 280 days from conception instead of from the first day of the last period.',
      'Forgetting to change the cycle length if yours is not 28 days.',
      'Treating the due date as a fixed appointment — a first-trimester scan can revise it.'
    ],
    faqs: [
      ['How accurate is a due date from my last period?', 'It is an estimate. Only about 4% of babies are born on the due date, and most arrive within two weeks either side. A first-trimester scan can give a more accurate date.'],
      ['Why 280 days?', 'Naegele\'s rule counts 40 weeks from the first day of the last period, which assumes conception about 14 days later on a 28-day cycle.'],
      ['What if my cycle is longer than 28 days?', 'The calculator adds the difference: a 32-day cycle adds 4 days to the due date. A shorter cycle takes days off.'],
      ['How are weeks of pregnancy counted?', 'From the first day of your last period, not from conception. That is why a pregnancy is dated about two weeks ahead of conception.'],
      ['Can I use this if my periods are irregular?', 'The result is only a rough guide if your cycle is irregular. An early ultrasound is the reliable way to date the pregnancy.']
    ],
    inputs: [
      { id: 'lmp', label: 'First day of last period', type: 'date', value: '2026-10-01' },
      { id: 'cycle', label: 'Cycle length (days)', type: 'number', value: 28, min: 20, max: 45, step: 1 }
    ],
    compute: function (v) { return core.pregnancyDueDate(v.lmp, v.cycle); },
    render: function (out) {
      var due = out.dueDate.toISOString().slice(0, 10);
      return '<div class="stat-row"><span>Due date</span><strong>' + dateFmt(due) + '</strong></div>' +
        '<div class="stat-row"><span>Weeks pregnant today</span><strong>' + out.weeksPregnant + ' weeks, ' + out.daysPregnant + ' days</strong></div>' +
        '<div class="stat-row"><span>Days to go</span><strong>' + num(out.daysLeft) + '</strong></div>' +
        '<div class="stat-row"><span>Trimester</span><strong>' + (out.trimester || '—') + '</strong></div>';
    },
    working: function (v, o) {
      return [
        'First day of last period ' + dateFmt(v.lmp) + ', cycle ' + v.cycle + ' days',
        'Due date = ' + dateFmt(v.lmp) + ' + 280 days + (' + v.cycle + ' − 28)',
        'Due date = ' + dateFmt(o.dueDate.toISOString().slice(0, 10)),
        'Today that is ' + o.weeksPregnant + ' weeks and ' + o.daysPregnant + ' days pregnant',
        'Days to go: ' + num(o.daysLeft)
      ];
    },
    related: ['age-calculator', 'date-difference-calculator', 'bmi-calculator']
  },

  {
    slug: 'cgpa-calculator',
    name: 'CGPA Calculator',
    group: 'Health & study',
    question: 'What is my CGPA in percentage?',
    title: 'CGPA to Percentage Calculator (CBSE 9.5 Rule)',
    desc: 'Convert your CGPA to a percentage using the CBSE 9.5 multiplier or your own university\'s multiplier, and see the grade band.',
    answer: 'A CGPA of 8.4 at the CBSE 9.5 multiplier is 79.8% — a B+ / very good band.',
    intro: 'This CGPA calculator converts a cumulative grade point average on a 10-point scale into a percentage, using the CBSE 9.5 multiplier by default and any multiplier your university publishes.',
    formula: 'Percentage = CGPA × 9.5 (CBSE) — or CGPA × the multiplier your university uses',
    formulaNote: 'Universities differ: some use 9.5, some 10, some a table. The multiplier is an input for that reason.',
    howto: [
      'CGPA — your cumulative grade point average, between 0 and 10.',
      'Multiplier — 9.5 for the CBSE convention; change it to the one your university publishes.',
      'The percentage and grade band update as you type.'
    ],
    example: 'CGPA 8.4 × 9.5 = 79.8%. At a 10 multiplier the same CGPA is 84%.',
    readResult: 'The percentage is the number most application forms ask for. The grade band is a rough label: 90 and above A+, 80 to 89.9 A, 70 to 79.9 B+, 60 to 69.9 B, 50 to 59.9 C.',
    assumptions: [
      'Assumes a 10-point CGPA scale.',
      'The 9.5 multiplier is the CBSE convention, not a universal rule.',
      'Grade bands are indicative; your university\'s own classification applies.'
    ],
    mistakes: [
      'Using 9.5 when your university publishes a different multiplier.',
      'Converting a CGPA out of 4 with the 10-point formula.',
      'Multiplying by 10 instead of 9.5 and calling it the CBSE conversion.'
    ],
    faqs: [
      ['How do I convert CGPA to percentage?', 'Multiply the CGPA by 9.5 for the CBSE convention. A CGPA of 8.4 becomes 79.8%.'],
      ['Is the 9.5 multiplier official?', 'CBSE publishes it for its own grading scheme. Universities and other boards may use a different multiplier or a conversion table — check your marksheet.'],
      ['What is a good CGPA?', 'It depends on the course and the employer. Many universities classify 8.0 and above as first class with distinction; some cut-offs are set by the institution you apply to.'],
      ['Can I use this for a 4-point GPA?', 'No. This calculator assumes a 10-point CGPA scale. A 4-point GPA converts differently.'],
      ['What is the grade band shown?', 'It is an indicative label from the percentage — A+ at 90% and above, A at 80–89.9, B+ at 70–79.9, B at 60–69.9, C at 50–59.9.'],
      ['How do I convert a CGPA of 8 to percentage?', '8 × 9.5 = 76%. For any CGPA on the 10-point scale, multiply by the multiplier your board or university publishes — 9.5 for CBSE.'],
      ['Is the CGPA to percentage rule the same for every university?', 'No. Some universities use CGPA × 9.5, some CGPA × 10, and some publish a conversion table. Use the multiplier your own marksheet or university notice gives.']
    ],
    inputs: [
      { id: 'cgpa', label: 'CGPA (out of 10)', type: 'number', value: 8.4, min: 0, max: 10, step: 0.01 },
      { id: 'multiplier', label: 'Multiplier', type: 'number', value: 9.5, min: 1, max: 20, step: 0.1 }
    ],
    compute: function (v) { return core.cgpaToPercentage(v.cgpa, v.multiplier); },
    rows: [['Percentage', 'percentage', 'pct'], ['Grade band', 'grade', 'text']],
    working: function (v, o) {
      return [
        'CGPA ' + v.cgpa + ' on a 10-point scale, multiplier ' + v.multiplier,
        'Percentage = ' + v.cgpa + ' × ' + v.multiplier,
        'Percentage = ' + o.percentage + '%',
        'Grade band: ' + o.grade
      ];
    },
    related: ['percentage-calculator', 'salary-hike-calculator', 'age-calculator']
  }
];

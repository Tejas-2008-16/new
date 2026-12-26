# -*- coding: utf-8 -*-
"""Companion guides for the second Calculatorship build.

Block grammar:
  ("h2", text) ("h3", text) ("p", text) ("ul", [..]) ("ol", [..])
  ("table", [headers], [[row], ..]) ("formula", text) ("callout", text)
  ("warn", text)
"""

GUIDES = [

# ===================================================================== 1
{
    "slug": "how-much-loan-does-an-emi-support",
    "title": "How Much Loan Does an EMI of ₹25,000 Support?",
    "meta_title": "How Much Loan Does an EMI of ₹25,000 Support?",
    "desc": "The EMI formula read backwards: the loan a ₹25,000 monthly payment supports at 8.5% over 20 years, and why it is far smaller than EMI × months.",
    "standfirst": "Most calculators start with the loan and give you the payment. This is the same formula read the other way round — and the answer surprises people.",
    "calc": "reverse-emi-calculator",
    "related": ["loan-prepayment-savings", "sip-goal-calculation"],
    "body": [
        ("h2", "The question behind the calculator"),
        ("p", "You know roughly what you can set aside each month — say ₹25,000 — and you want to know what "
              "loan that supports. The usual EMI calculator cannot answer that: it takes a loan amount and "
              "gives you a payment."),
        ("p", "But it is the same equation, with a different letter as the unknown. Rearranged, it tells you "
              "the loan a given monthly payment can clear at a given rate over a given tenure."),

        ("h2", "The formula, read backwards"),
        ("formula", "P = EMI × [(1 + r)ⁿ − 1] ÷ [r × (1 + r)ⁿ]"),
        ("p", "P is the loan amount. EMI is the monthly payment you have in mind. r is the annual rate "
              "divided by 12 and then by 100 — so 8.5% a year is 0.0070833 a month. n is the tenure in "
              "months."),

        ("h2", "Worked example: ₹25,000 a month, 8.5%, 20 years"),
        ("formula", "r = 8.5 ÷ 12 ÷ 100 = 0.0070833"),
        ("formula", "n = 20 × 12 = 240"),
        ("formula", "P = 25,000 × [(1.0070833)²⁴⁰ − 1] ÷ [0.0070833 × (1.0070833)²⁴⁰] = ₹28,80,771"),
        ("p", "So a ₹25,000 monthly payment clears a loan of about ₹28.8 lakh over 20 years at 8.5%. "
              "You would pay ₹60,00,000 in all — ₹31,19,229 of it interest."),

        ("h2", "Why the loan is far smaller than EMI × months"),
        ("p", "₹25,000 × 240 = ₹60,00,000. It is tempting to think that is the loan. It is not — it is the "
              "total you hand over. Part of every instalment is the cost of borrowing, and over a 20-year "
              "loan that part is larger than the loan itself."),
        ("table", ["Item", "Amount"], [
            ["Loan the EMI supports", "₹28,80,771"],
            ["Total paid over 20 years", "₹60,00,000"],
            ["Of which interest", "₹31,19,229"],
            ["Interest as a share of the loan", "108%"],
        ]),

        ("h2", "What changes the answer"),
        ("p", "Same ₹25,000 a month, same 8.5% rate — only the tenure moves:"),
        ("table", ["Tenure", "Loan it supports", "Total interest"], [
            ["15 years", "₹25,38,742", "₹19,61,258"],
            ["20 years", "₹28,80,771", "₹31,19,229"],
            ["25 years", "₹31,04,714", "₹43,95,286"],
        ]),
        ("p", "Five extra years buy about ₹2.2 lakh more loan and add roughly ₹12.8 lakh of interest. "
              "That is the trade a longer tenure always makes: a bigger loan for the same payment, paid "
              "for much longer."),
        ("p", "The rate matters just as much. At 7.5% the same EMI supports about ₹30.2 lakh; at 9.5% it "
              "supports about ₹27.6 lakh. A one percentage point change is worth more than a year of tenure."),

        ("h2", "What a bank adds to the calculation"),
        ("p", "This is the arithmetic of the EMI, not a loan offer. A lender also looks at:"),
        ("ul", [
            "Your income — most lenders cap total EMIs at roughly 40–50% of monthly take-home.",
            "Existing EMIs and credit card dues, which count against that cap.",
            "Your credit score and repayment history.",
            "The property's valuation, in the case of a home loan.",
            "Processing fees, insurance and stamp duty, which are extra.",
        ]),
        ("p", "So the number here is the ceiling the EMI implies — the loan your lender is willing to give "
              "may be lower."),

        ("h2", "Where this is useful"),
        ("ul", [
            "Working out how much house a fixed monthly payment buys.",
            "Comparing two lenders: enter the same EMI at each rate and compare the loan amount.",
            "Checking whether a longer tenure really gets you a meaningfully bigger loan.",
            "Sanity-checking a loan offer: if the EMI quoted seems too low for the amount, the tenure or "
            "the rate is not what you think.",
        ]),
        ("callout", "Open the reverse EMI calculator and change one input at a time. The working steps "
                    "underneath show the same formula with your numbers."),
    ],
},

# ===================================================================== 2
{
    "slug": "loan-prepayment-savings",
    "title": "Loan Prepayment: What Does ₹2,000 Extra a Month Save?",
    "meta_title": "Loan Prepayment: What ₹2,000 Extra a Month Saves",
    "desc": "How an extra monthly payment cuts a loan short, why the saving is much larger than the amount paid, and a worked ₹30 lakh example.",
    "standfirst": "The saving is not the ₹2,000. It is the interest that ₹2,000 would have attracted for the remaining years of the loan.",
    "calc": "loan-prepayment-calculator",
    "related": ["how-much-loan-does-an-emi-support", "salary-hike-calculation"],
    "body": [
        ("h2", "Why a small extra payment saves so much"),
        ("p", "A loan is repaid on a reducing balance: each month you pay interest on what is still owed, "
              "and whatever is left of the instalment reduces the loan. Early on, most of the instalment "
              "is interest."),
        ("p", "On a ₹30,00,000 loan at 8.5% for 20 years, the EMI is ₹26,035. In the first month, ₹21,250 of "
              "that is interest and only ₹4,785 reduces the loan. Add ₹2,000 and the whole ₹2,000 goes to "
              "the loan — because the interest for the month has already been calculated."),

        ("h2", "How the calculator works it out"),
        ("p", "There is no single formula for a prepayment, because the balance changes every month. The "
              "calculator steps through the loan:"),
        ("formula", "each month: interest = balance × r, then balance = balance + interest − (EMI + extra)"),
        ("p", "It keeps going until the balance reaches zero, and counts the months. Doing the same loop "
              "without the extra gives the baseline to compare against."),

        ("h2", "Worked example: ₹2,000 extra on a ₹30,00,000 loan"),
        ("formula", "EMI = ₹26,035  ·  with ₹2,000 extra the payment is ₹28,035 a month"),
        ("formula", "The loan clears in 202 months instead of 240 — 38 months earlier"),
        ("formula", "Interest = ₹26,35,142 instead of ₹32,48,327 → saved ₹6,13,186"),
        ("p", "₹2,000 a month for about 202 months is roughly ₹4.04 lakh paid in. It removes ₹6.13 lakh of "
              "interest — so the saving is about 1.5 times what was paid extra."),

        ("h2", "What about a one-off prepayment?"),
        ("p", "A lump sum works the same way: it comes straight off the balance, so every later month "
              "charges less interest. The earlier it lands, the more it saves, because there are more "
              "months of interest that it prevents."),
        ("p", "The same total paid as one lump sum at the start and as small monthly extras will not give "
              "exactly the same answer — the monthly extras land gradually, so each one has slightly less "
              "time to work."),

        ("h2", "Is there a catch?"),
        ("ul", [
            "Prepayment penalty — many fixed-rate loans charge one; most floating-rate home loans do not. "
            "Check the loan agreement.",
            "Liquidity — money paid into a loan cannot be taken back out. Keep an emergency fund before "
            "you prepay.",
            "Tax — interest on a home loan can be deducted under the old regime; prepaying reduces that "
            "deduction. Under the new regime there is no such deduction, so the trade-off disappears.",
            "The rate — if the loan is cheap and you have a higher-rate debt elsewhere, clear that first.",
        ]),

        ("h2", "Extra payment or shorter tenure?"),
        ("p", "Both cut the interest bill by the same mechanism. A shorter tenure locks in the higher "
              "payment; an extra payment can be stopped any month. For flexibility, the extra payment is "
              "usually the easier commitment to keep."),
        ("p", "To compare, run the calculator with the extra payment, note the new tenure, then run it "
              "with that shorter tenure and no extra. The total interest should be close."),

        ("h2", "How to read the saving"),
        ("p", "The figure the calculator gives is interest you never pay — not money you receive. It is "
              "real, but it arrives over 16 years as smaller payments and an earlier finish. Treat it as "
              "the price of the loan you avoid, not as a return on an investment."),
        ("callout", "Change the extra payment to ₹1,000, ₹2,000 and ₹5,000 in the calculator and watch how "
                    "the months saved grow — the first ₹1,000 saves the most per rupee."),
    ],
},

# ===================================================================== 3
{
    "slug": "sip-goal-calculation",
    "title": "What Monthly SIP Reaches ₹1 Crore in 15 Years?",
    "meta_title": "What Monthly SIP Reaches ₹1 Crore in 15 Years?",
    "desc": "The SIP formula solved for the instalment: how much a month reaches a target, a worked ₹1 crore example, and how the answer moves with time and rate.",
    "standfirst": "A target and a date give you the instalment. Here is the arithmetic, and what happens to it when the date moves.",
    "calc": "sip-goal-calculator",
    "related": ["step-up-sip-explained", "lumpsum-vs-sip"],
    "body": [
        ("h2", "Start from the target"),
        ("p", "A SIP calculator usually answers \"what will ₹10,000 a month become?\". The more useful "
              "question is the other one: \"what will reach my target?\". It is the same formula, solved "
              "for the instalment instead of the corpus."),

        ("h2", "The formula, solved for the instalment"),
        ("formula", "P = FV × r ÷ [((1 + r)ⁿ − 1) × (1 + r)]"),
        ("p", "FV is your target. r is the monthly rate — annual ÷ 12 ÷ 100. n is the number of months. "
              "The (1 + r) at the end is there because each instalment goes in at the start of the month."),

        ("h2", "Worked example: ₹1 crore in 15 years at 12%"),
        ("formula", "r = 12 ÷ 12 ÷ 100 = 0.01   ·   n = 15 × 12 = 180"),
        ("formula", "Factor = [((1.01)¹⁸⁰ − 1) ÷ 0.01] × 1.01 = 504.58"),
        ("formula", "Monthly SIP = ₹1,00,00,000 ÷ 504.58 = ₹19,819"),
        ("p", "Total invested = ₹19,819 × 180 = ₹35,67,352. The other ₹64,32,648 is growth — nearly "
              "two-thirds of the target."),

        ("h2", "What if you start five years later?"),
        ("p", "Same target, same 12% assumption, 10 years instead of 15: the monthly SIP becomes about "
              "₹43,041 — more than double. Five years of compounding is worth more than double the "
              "contribution."),
        ("p", "That is the single most expensive thing about delaying. Try the years field at 20, 15, 10 "
              "and 5 and look at the four monthly figures together."),

        ("h2", "The rate you assume matters as much as the time"),
        ("table", ["Assumed return", "Monthly SIP for ₹1 crore in 15 years"], [
            ["8% a year", "₹28,707"],
            ["10% a year", "₹23,928"],
            ["12% a year", "₹19,819"],
            ["15% a year", "₹14,774"],
        ]),
        ("p", "The same target, the same 15 years, and the instalment ranges from ₹14,774 to ₹28,707. "
              "That range is the honest answer: nobody knows which rate will be delivered."),
        ("p", "A sensible way to use it: plan on the lower end. If the plan works at 10%, a good year is a "
              "bonus rather than a requirement."),

        ("h2", "Inflation: the target that quietly grows"),
        ("p", "₹1 crore in 15 years is not ₹1 crore today. At 6% inflation it buys what about ₹41 lakh "
              "buys now. If your goal is stated in today's money, either raise the target to the inflated "
              "figure or lower the assumed return by the inflation rate — both give the same answer."),

        ("h2", "What the number leaves out"),
        ("ul", [
            "Expense ratio — typically 0.2% to 1% a year, taken from the fund's NAV.",
            "Exit load — usually 1% if you redeem within a year.",
            "Tax on the gains — equity gains held over a year are taxed at the long-term rate, with an "
            "exemption limit.",
            "The step-up option — if your income rises, a smaller starting SIP with an annual step-up can "
            "reach the same target.",
        ]),
        ("callout", "Run the SIP goal calculator once at 10% and once at 12%. The difference is the cushion "
                    "your plan needs."),
    ],
},

# ===================================================================== 4
{
    "slug": "step-up-sip-explained",
    "title": "Step-Up SIP: What Happens When Your Instalment Rises 10% a Year",
    "meta_title": "Step-Up SIP Explained: What a 10% Annual Increase Does",
    "desc": "What a step-up SIP is, why it needs a month-by-month calculation, and a worked example showing what a 10% annual increase adds.",
    "standfirst": "A step-up SIP raises the instalment once a year. It is a small change to the payment and a large change to the answer.",
    "calc": "step-up-sip-calculator",
    "related": ["sip-goal-calculation", "lumpsum-vs-sip"],
    "body": [
        ("h2", "What a step-up SIP is"),
        ("p", "A step-up SIP raises your monthly instalment by a fixed percentage once a year. The usual "
              "reason is simple: your salary tends to rise, so the amount you can invest tends to rise "
              "with it."),
        ("p", "Everything else stays the same. The money is still invested monthly, in the same fund, at "
              "the same assumed rate. Only the size of the instalment changes."),

        ("h2", "Why the maths needs a loop"),
        ("p", "The ordinary SIP formula assumes the same payment every month. With a step-up, each "
              "12-month block has a different payment, so the calculator adds up the months one at a time:"),
        ("formula", "instalment in year k = P × (1 + s)ᵏ⁻¹   ·   each month compounds at r"),
        ("p", "P is the starting instalment, s is the step-up percentage, and r is the monthly rate. The "
              "calculator raises the instalment at the start of each 12-month block."),

        ("h2", "Worked example: ₹10,000 a month, 10% step-up, 12%, 10 years"),
        ("table", ["Year", "Monthly instalment"], [
            ["1", "₹10,000"],
            ["2", "₹11,000"],
            ["3", "₹12,100"],
            ["4", "₹13,310"],
            ["5", "₹14,641"],
            ["10", "₹23,579"],
        ]),
        ("p", "Total invested = ₹19,12,491. Value at the end = ₹33,74,326."),
        ("p", "Without the step-up, the same ₹10,000 starting SIP invests ₹12,00,000 and reaches "
              "₹23,23,391. The step-up adds ₹7,12,491 of contributions and ₹10,50,935 of final value."),

        ("h2", "What the step-up really adds"),
        ("p", "The extra ₹7.1 lakh is not the whole story. Each extra rupee is invested for the rest of "
              "the period, so it compounds too. That is why the final value rises by more than the extra "
              "paid in."),
        ("p", "A smaller step-up still does a lot: at 5% a year the same ₹10,000 starting SIP reaches "
              "₹27,86,942. At 0% it is ₹23,23,391. The first few points of step-up are the most valuable."),

        ("h2", "Choosing a step-up that fits"),
        ("ul", [
            "A step-up should follow your income, not lead it. 5–10% a year is a common range.",
            "The step-up is a plan, not a contract — you can pause it or lower it any year.",
            "If your income is flat, use no step-up and a higher starting amount instead.",
            "If you use a step-up, check that the instalment at the end of the period is still affordable.",
        ]),

        ("h2", "What the calculator leaves out"),
        ("ul", [
            "Expense ratio, exit load and tax — the same omissions as an ordinary SIP calculator.",
            "A rate that changes over time — the calculator uses one fixed rate.",
            "Inflation — a ₹33.7 lakh corpus in 10 years buys less than it does today.",
        ]),
        ("callout", "In the step-up SIP calculator, set the step-up to 0 and the page becomes an ordinary "
                    "SIP calculator — the comparison is built in."),
    ],
},

# ===================================================================== 5
{
    "slug": "lumpsum-vs-sip",
    "title": "Lumpsum vs SIP: Which Grows More Over 10 Years?",
    "meta_title": "Lumpsum vs SIP: Which Grows More Over 10 Years?",
    "desc": "The same amount invested at once against the same amount spread as a monthly SIP — the arithmetic, why the lumpsum wins on paper, and what the comparison hides.",
    "standfirst": "Same money, same rate, same period. The only difference is when it goes in — and that turns out to be the whole difference.",
    "calc": "lumpsum-vs-sip-calculator",
    "related": ["step-up-sip-explained", "sip-goal-calculation"],
    "body": [
        ("h2", "Two ways to invest the same money"),
        ("p", "Suppose you have ₹12,00,000 to invest over 10 years. You can put it in at once — a lumpsum "
              "— or spread it as a monthly SIP of ₹10,000 for 120 months. Same amount, same assumed "
              "return, same period."),
        ("p", "The calculator runs both and puts the answers side by side."),

        ("h2", "The comparison, worked"),
        ("formula", "Lumpsum: 12,00,000 × (1.12)¹⁰ = ₹37,27,018"),
        ("formula", "SIP: ₹12,00,000 ÷ 120 = ₹10,000 a month → ₹23,23,391"),
        ("table", ["Approach", "Invested", "Value after 10 years"], [
            ["Lumpsum on day one", "₹12,00,000", "₹37,27,018"],
            ["₹10,000 a month", "₹12,00,000", "₹23,23,391"],
            ["Difference", "—", "₹14,03,627"],
        ]),

        ("h2", "Why the lumpsum is ahead"),
        ("p", "Because every rupee is invested for the full ten years. In the SIP, the first instalment is "
              "in for 120 months, the last one for just one month — on average, money in a SIP is invested "
              "for about half the period."),
        ("p", "It is the same reason a step-up SIP beats a flat SIP: more money, invested earlier, "
              "compounds for longer."),

        ("h2", "What the comparison hides"),
        ("p", "This is arithmetic on a fixed rate. Real markets do not deliver a fixed rate — they go up "
              "and down, and the order matters."),
        ("ul", [
            "If the market falls after you invest, a lumpsum has the whole amount exposed. A SIP keeps "
            "buying at lower prices.",
            "If the market rises steadily, the lumpsum wins by even more than this shows.",
            "A SIP is also a budgeting device — most people do not have ₹12 lakh sitting idle.",
        ]),
        ("p", "So the calculator tells you what the timing is worth if the rate is steady. It cannot tell "
              "you which approach will do better, because that depends on what prices do after you start."),

        ("h2", "A middle case: the step-up SIP"),
        ("p", "A step-up SIP raises the instalment every year. It does not beat a lumpsum on the same "
              "arithmetic — nothing beats money invested earlier — but it closes part of the gap while "
              "matching a rising income."),

        ("h2", "How to read the answer"),
        ("p", "Treat the difference as the price of spreading your entry. If the gap is acceptable, the "
              "SIP buys you something real: less exposure to a single day's price, and a habit of "
              "investing every month."),
        ("callout", "Change the years field in the calculator from 10 to 20 and the gap widens sharply — "
                    "time is what the lumpsum is really buying."),
    ],
},

# ===================================================================== 6
{
    "slug": "salary-hike-calculation",
    "title": "Salary Hike Calculator: What a 15% Hike Means in Hand",
    "meta_title": "How a Salary Hike Turns Into In-Hand Pay",
    "desc": "How a percentage hike turns into a new CTC and a new monthly in-hand figure, a worked ₹12 lakh example, and why the in-hand rise is smaller than the hike.",
    "standfirst": "A hike is a percentage of the CTC, not of your take-home. Between the two sit tax, provident fund and professional tax.",
    "calc": "salary-hike-calculator",
    "related": ["loan-prepayment-savings", "how-much-loan-does-an-emi-support"],
    "body": [
        ("h2", "CTC is not in-hand"),
        ("p", "Your CTC is what the employer spends on you for the year. Your in-hand is what reaches your "
              "bank account each month, after provident fund, professional tax and income tax. A hike is "
              "applied to the CTC — so the in-hand rise is always smaller than the headline percentage."),

        ("h2", "Worked example: ₹12,00,000 and a 15% hike"),
        ("formula", "New CTC = ₹12,00,000 × 1.15 = ₹13,80,000"),
        ("formula", "Taxable = ₹13,80,000 − ₹75,000 standard deduction = ₹13,05,000"),
        ("formula", "Slab tax = ₹75,750   ·   cess 4% = ₹3,030   ·   total tax = ₹78,780"),
        ("formula", "In-hand = 13,80,000 − 78,780 − 21,600 (PF) − 2,400 (professional tax) = ₹12,77,220 a year"),
        ("formula", "Monthly = ₹1,06,435  (was ₹98,000)"),
        ("table", ["", "Before", "After"], [
            ["CTC", "₹12,00,000", "₹13,80,000"],
            ["Income tax", "₹0", "₹78,780"],
            ["Monthly in-hand", "₹98,000", "₹1,06,435"],
        ]),
        ("p", "The CTC rose 15% and the monthly in-hand rose about 8.6%."),

        ("h2", "Why the in-hand rise is smaller than the hike"),
        ("p", "Two things happen at once. The hike is a percentage of the CTC, which already includes "
              "employer contributions that never reach you. And above ₹12,00,000 of taxable income the "
              "rebate stops, so tax begins to apply to the increase."),

        ("h2", "The ₹12,00,000 cliff"),
        ("p", "Under the new regime, tax is nil when taxable income is up to ₹12,00,000. With the ₹75,000 "
              "standard deduction, that means a salary of up to ₹12,75,000 pays no tax at all."),
        ("p", "Cross that line and tax starts — but gently: a marginal-relief rule caps the tax at the "
              "amount by which taxable income exceeds ₹12,00,000. It is the following band that really "
              "bites."),

        ("h2", "What to check in the new offer letter"),
        ("ul", [
            "Is the hike on the fixed component, or does it include variable pay?",
            "What is the new basic salary? PF is 12% of basic, and gratuity is calculated from it.",
            "Has the employer changed the salary structure — allowances, PF, insurance — as well as the CTC?",
            "Is the new CTC inside the same tax regime you declared?",
            "Does the new CTC cross ₹12,75,000, where tax starts?",
        ]),

        ("h2", "What the calculator assumes"),
        ("ul", [
            "The new tax regime applies in both years.",
            "Employee PF of ₹21,600 a year and professional tax of ₹2,400 a year — adjust the inputs if "
            "yours differ.",
            "Salary only: no variable pay, bonus or perquisites.",
        ]),
        ("warn", "The tax figures are the FY 2026-27 new-regime slabs. Check them at incometax.gov.in "
                 "before relying on a number, and ask a tax professional about your own position."),
    ],
},

# ===================================================================== 7
{
    "slug": "gold-jewellery-price-calculation",
    "title": "How Gold Jewellery Is Priced: 22K, Making Charges and GST",
    "meta_title": "How Gold Jewellery Is Priced: 22K, Making Charges, GST",
    "desc": "The four parts of a gold jewellery price — metal value by purity, making charges, wastage and 3% GST — with a worked example.",
    "standfirst": "A gold price is four numbers added together. Knowing which is which is the difference between a fair bill and a confusing one.",
    "calc": "gold-jewellery-price-calculator",
    "related": ["fuel-cost-for-a-trip", "salary-hike-calculation"],
    "body": [
        ("h2", "The four parts of a gold price"),
        ("ol", [
            "Metal value — the weight multiplied by the rate for that purity.",
            "Making charges — the jeweller's charge for turning metal into a piece.",
            "Wastage — a charge for metal lost in making, where it applies.",
            "GST — 3% on the total.",
        ]),
        ("p", "The calculator covers the first, second and fourth. Wastage is usually a small percentage "
              "of the weight and is quoted separately — ask for it in writing."),

        ("h2", "Converting the 24K rate to 22K"),
        ("p", "The rate quoted in the news is the 24K rate, usually per 10 grams. Jewellery is mostly 22K "
              "or 18K, and the rate scales with purity:"),
        ("table", ["Purity", "Fraction of 24K", "A ₹75,000 / 10 g rate becomes"], [
            ["24K (999)", "24/24 = 1.000", "₹75,000"],
            ["22K (916)", "22/24 = 0.9167", "₹68,750"],
            ["18K (750)", "18/24 = 0.750", "₹56,250"],
        ]),
        ("formula", "Metal value = weight × (rate per 10 g ÷ 10) × (purity ÷ 24)"),

        ("h2", "Worked example: 10 g, 22K, 12% making charges"),
        ("table", ["Line", "Amount"], [
            ["Metal value (10 g × ₹7,500 × 22/24)", "₹68,750"],
            ["Making charges (12%)", "₹8,250"],
            ["Subtotal", "₹77,000"],
            ["GST at 3%", "₹2,310"],
            ["Total", "₹79,310"],
        ]),
        ("p", "The gold itself is ₹68,750 — 87% of the bill. The rest is the making charge and the tax on "
              "it."),

        ("h2", "Making charges"),
        ("p", "This is the jeweller's labour charge. It is quoted either as a percentage of the metal "
              "value or as a flat amount per gram — ask which, because the two give very different "
              "numbers on a heavy piece. It is negotiable, and it varies a lot between jewellers."),

        ("h2", "Wastage"),
        ("p", "Some jewellers add a wastage charge, usually a percentage of the weight, for metal lost "
              "during making. It is not the same as making charges. Ask for it to be shown separately on "
              "the bill."),

        ("h2", "GST"),
        ("p", "GST on gold jewellery is 3% of the total value — the metal plus making charges. It is "
              "charged on the full amount, not just the metal."),

        ("h2", "Hallmarking"),
        ("p", "Hallmarked jewellery carries a BIS mark and a six-digit HUID. The hallmarking charge is "
              "small and is not part of this calculation. Ask for the hallmark on the bill — it is what "
              "proves the purity you are paying for."),

        ("h2", "What the calculator leaves out"),
        ("ul", [
            "Wastage, if your jeweller charges it.",
            "Stone cost — diamonds and other stones are priced separately.",
            "Hallmarking charges.",
            "Any exchange or buy-back adjustment.",
        ]),
        ("callout", "Enter the rate your jeweller quotes and the weight on the piece, then compare the "
                    "total with the bill. The gap is usually wastage, stones or a making charge that "
                    "changed."),
    ],
},

# ===================================================================== 8
{
    "slug": "fuel-cost-for-a-trip",
    "title": "How to Calculate the Fuel Cost of a Trip",
    "meta_title": "How to Calculate the Fuel Cost of a Trip",
    "desc": "The fuel cost formula, a worked example, cost per kilometre, and why the brochure mileage figure makes the estimate too optimistic.",
    "standfirst": "Distance, mileage, price. Three numbers and a division — but the mileage you type decides whether the estimate is right.",
    "calc": "fuel-cost-calculator",
    "related": ["gold-jewellery-price-calculation", "salary-hike-calculation"],
    "body": [
        ("h2", "The formula"),
        ("formula", "Cost = distance ÷ mileage × price per litre"),
        ("p", "Distance is doubled for a round trip. Litres used is distance divided by mileage, and the "
              "cost is that multiplied by the price per litre."),

        ("h2", "Worked example: 500 km each way, 18 km/l, ₹105 a litre"),
        ("formula", "Round trip = 500 × 2 = 1,000 km"),
        ("formula", "Litres = 1,000 ÷ 18 = 55.56"),
        ("formula", "Cost = 55.56 × ₹105 = ₹5,833.33"),
        ("table", ["Line", "Value"], [
            ["Distance", "1,000 km"],
            ["Fuel needed", "55.56 litres"],
            ["Cost", "₹5,833.33"],
            ["Cost per km", "₹5.83"],
        ]),

        ("h2", "Cost per kilometre"),
        ("p", "Divide the cost by the distance and you get a number you can reuse: ₹5.83 per km here. It "
              "is the easiest way to compare two cars, or to add a detour without redoing the whole "
              "calculation."),

        ("h2", "Why the brochure mileage is optimistic"),
        ("p", "The mileage printed in a brochure comes from a standard test cycle — a flat track, steady "
              "speed, no traffic. Real driving is not that. Your actual mileage is usually 10–25% lower."),
        ("p", "Measure it over two or three full tanks: fill up, note the odometer, fill up again, and "
              "divide the distance by the litres you put in. That number is the one to type in."),

        ("h2", "AC, traffic and load"),
        ("ul", [
            "Air conditioning adds roughly 10–20% to fuel use in city traffic.",
            "Stop-start traffic is much worse than a highway cruise.",
            "A full car and a full boot cost more than an empty one.",
            "Tyre pressure matters — under-inflated tyres raise fuel use noticeably.",
        ]),
        ("p", "The easy way to account for all of it is to lower the mileage input rather than trying to "
              "model each effect separately."),

        ("h2", "What the number leaves out"),
        ("ul", [
            "Tolls — on a long trip these can be as much as the fuel.",
            "Parking, and any state permit or entry fee.",
            "Wear and tear — tyres, servicing and depreciation add to the real cost of driving.",
            "Driver fatigue stops, if they add distance.",
        ]),

        ("h2", "A quick way to check it"),
        ("p", "Before a long drive, note your odometer and fill the tank. On the way back, fill it again "
              "and note the litres. Distance ÷ litres is your real mileage for that trip — and it is "
              "often a surprise."),
        ("callout", "Switch the trip type in the fuel cost calculator between one way and round trip to "
                    "see both totals without retyping the distance."),
    ],
},
]

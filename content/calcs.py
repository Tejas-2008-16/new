# -*- coding: utf-8 -*-
"""Calculator definitions for the second Calculatorship build.

Eight calculators built around the questions the usual sites skip: the loan an
EMI supports, the interest a prepayment saves, the SIP that reaches a target,
what a hike is worth in hand, a step-up SIP, lumpsum vs SIP, gold jewellery
and the fuel cost of a trip.

Numbers in the copy are the values the engine produces for the default inputs.
"""

CALCS = [
    # ------------------------------------------------------- 1. Reverse EMI
    {
        "slug": "reverse-emi-calculator",
        "name": "Reverse EMI Calculator",
        "short": "Reverse EMI",
        "category": "Loans",
        "title": "Reverse EMI Calculator: How Much Loan Does Your EMI Support?",
        "desc": "Enter a monthly EMI, an interest rate and a tenure to see the loan amount it supports — the EMI formula solved for the loan instead of the payment.",
        "answer": "A ₹25,000 monthly EMI at 8.5% for 20 years supports a loan of about ₹28,80,771. You would repay ₹60,00,000 in all, of which ₹31,19,229 is interest.",
        "fields": [
            {"key": "emi", "label": "Monthly EMI (₹)", "value": 25000, "min": 500, "max": 500000, "step": 500},
            {"key": "rate", "label": "Interest rate (% p.a.)", "value": 8.5, "min": 1, "max": 30, "step": 0.05},
            {"key": "years", "label": "Tenure (years)", "value": 20, "min": 1, "max": 35, "step": 1},
        ],
        "formula": "P = EMI × [(1 + r)<sup>n</sup> − 1] ÷ [r × (1 + r)<sup>n</sup>]",
        "formula_note": "This is the EMI formula turned around. r is the annual rate ÷ 12 ÷ 100, n is the tenure "
                        "in months, and P is the loan amount those three numbers support.",
        "worked": "EMI ₹25,000 at 8.5% for 20 years: r = 0.0070833 and n = 240. "
                  "P = 25,000 × [(1.0070833)<sup>240</sup> − 1] ÷ [0.0070833 × (1.0070833)<sup>240</sup>] "
                  "= ₹28,80,771. Total paid = ₹25,000 × 240 = ₹60,00,000. Interest = ₹31,19,229.",
        "assumptions": [
            "A fixed interest rate for the whole tenure.",
            "Equal monthly instalments on a reducing balance.",
            "Processing fees, stamp duty, insurance and prepayment charges are excluded.",
        ],
        "faq": [
            ("How is this different from an EMI calculator?",
             "An EMI calculator takes a loan amount and gives the monthly payment. This does the opposite: it "
             "takes the payment you have in mind and works out the loan it supports."),
            ("Why is the loan smaller than EMI × months?",
             "Because part of every instalment is interest. Of ₹60,00,000 paid over 20 years, only ₹28,80,771 "
             "is the loan — the rest is the cost of borrowing it."),
            ("Does a longer tenure get me a bigger loan?",
             "Yes, at the same EMI. Stretching the tenure lowers the monthly payment for a given loan, so the "
             "same EMI supports a larger amount — and a larger total interest bill."),
            ("Is this the amount a bank will lend me?",
             "No. A bank also looks at your income, credit history and existing obligations. This is the "
             "arithmetic of the EMI, not a loan offer."),
        ],
        "related": ["loan-prepayment-calculator", "sip-goal-calculator", "salary-hike-calculator"],
        "guide": "how-much-loan-does-an-emi-support",
        "source": "Formula: the standard reducing-balance EMI equation, solved for the principal.",
    },

    # ------------------------------------------------ 2. Loan prepayment
    {
        "slug": "loan-prepayment-calculator",
        "name": "Loan Prepayment Calculator",
        "short": "Prepayment",
        "category": "Loans",
        "title": "Loan Prepayment Calculator: What Extra Payment Saves You",
        "desc": "See how much interest an extra monthly payment saves and how many months it cuts from a loan.",
        "answer": "Paying ₹2,000 extra every month on a ₹30,00,000 loan at 8.5% for 20 years clears it in 202 months instead of 240 and saves about ₹6.13 lakh in interest.",
        "fields": [
            {"key": "principal", "label": "Loan amount (₹)", "value": 3000000, "min": 10000, "max": 15000000, "step": 50000},
            {"key": "rate", "label": "Interest rate (% p.a.)", "value": 8.5, "min": 1, "max": 30, "step": 0.05},
            {"key": "years", "label": "Tenure (years)", "value": 20, "min": 1, "max": 35, "step": 1},
            {"key": "extra", "label": "Extra payment per month (₹)", "value": 2000, "min": 0, "max": 100000, "step": 500},
        ],
        "formula": "Each month: interest = balance × r, then balance = balance + interest − (EMI + extra)",
        "formula_note": "There is no short formula for this one, so the calculator steps through the loan month "
                        "by month with the extra payment added to the EMI.",
        "worked": "₹30,00,000 at 8.5% for 20 years: EMI ₹26,035. With ₹2,000 extra the payment is ₹28,035 a "
                  "month. Stepping through the balance, the loan clears in 202 months instead of 240 — 38 "
                  "months earlier — and interest falls from ₹32,48,327 to ₹26,35,142, a saving of ₹6,13,186.",
        "assumptions": [
            "The extra amount is paid every month from the first month.",
            "The interest rate stays fixed for the whole tenure.",
            "Any prepayment penalty is ignored — some fixed-rate loans charge one.",
        ],
        "faq": [
            ("Where does the extra payment go?",
             "Entirely to principal. The interest for the month is calculated on the balance before the "
             "payment, so every rupee of the extra cuts the balance that future interest is charged on."),
            ("Is it better to pay extra or take a shorter tenure?",
             "Both reduce the interest bill. Paying extra keeps the flexibility to stop; a shorter tenure locks "
             "in the higher payment. Compare the total interest in both cases."),
            ("Why does ₹2,000 a month save so much?",
             "Because the saving is not the ₹2,000 — it is the interest that ₹2,000 would have attracted for "
             "the remaining years. Early in a loan most of the EMI is interest, so the effect is largest then."),
            ("What if I pay a lump sum once instead?",
             "A lump sum has the same effect as the extra payments added together, applied at the point you "
             "pay it. The earlier it lands, the more it saves."),
        ],
        "related": ["reverse-emi-calculator", "sip-goal-calculator", "salary-hike-calculator"],
        "guide": "loan-prepayment-savings",
        "source": "Method: month-by-month amortisation of a reducing-balance loan.",
    },

    # ------------------------------------------------------- 3. SIP goal
    {
        "slug": "sip-goal-calculator",
        "name": "SIP Goal Calculator",
        "short": "SIP goal",
        "category": "Investing",
        "title": "SIP Goal Calculator: The Monthly SIP That Reaches Your Target",
        "desc": "Enter a target amount, a time horizon and an expected return to see the monthly SIP that reaches it, and how much of it is growth.",
        "answer": "To reach ₹1 crore in 15 years at an assumed 12% a year you would need to invest about ₹19,819 a month — ₹35.7 lakh in all, with the rest coming from growth.",
        "fields": [
            {"key": "target", "label": "Target amount (₹)", "value": 10000000, "min": 100000, "max": 100000000, "step": 100000},
            {"key": "years", "label": "Years to get there", "value": 15, "min": 1, "max": 40, "step": 1},
            {"key": "rate", "label": "Expected return (% p.a.)", "value": 12, "min": 1, "max": 30, "step": 0.5},
        ],
        "formula": "P = FV × r ÷ [((1 + r)<sup>n</sup> − 1) × (1 + r)]",
        "formula_note": "The SIP future-value formula solved for the instalment. FV is your target, r is the "
                        "monthly rate (annual ÷ 12 ÷ 100) and n is the number of months.",
        "worked": "₹1,00,00,000 in 15 years at 12%: r = 0.01 and n = 180. "
                  "The factor [((1.01)<sup>180</sup> − 1) ÷ 0.01] × 1.01 = 504.58, so the monthly SIP is "
                  "₹1,00,00,000 ÷ 504.58 = ₹19,819. Total invested = ₹35,67,352; the remaining ₹64,32,648 "
                  "is growth.",
        "assumptions": [
            "A fixed rate of return for the whole period.",
            "The instalment stays the same every month — for a rising instalment use the step-up SIP calculator.",
            "Expense ratio, exit load and tax are not deducted.",
        ],
        "faq": [
            ("What return should I enter?",
             "There is no right answer. 12% is a common illustration, not a forecast. Try 8% and 15% as well "
             "— the gap between the answers is the uncertainty in the plan."),
            ("What if I start five years later?",
             "The monthly amount rises sharply, because the years that do the compounding are gone. Try it: "
             "change the years field from 15 to 10."),
            ("Does this include inflation?",
             "No. A crore in 15 years will not buy what a crore buys today. If the goal is in today's money, "
             "either raise the target or lower the assumed return by the inflation rate."),
            ("What is a step-up SIP?",
             "One that raises the instalment every year. If your income grows, a smaller starting SIP with a "
             "step-up can reach the same target — see the step-up SIP calculator."),
        ],
        "related": ["step-up-sip-calculator", "lumpsum-vs-sip-calculator", "reverse-emi-calculator"],
        "guide": "sip-goal-calculation",
        "source": "Formula: future value of an annuity due, solved for the monthly instalment.",
    },

    # ---------------------------------------------------- 4. Step-up SIP
    {
        "slug": "step-up-sip-calculator",
        "name": "Step-Up SIP Calculator",
        "short": "Step-up SIP",
        "category": "Investing",
        "title": "Step-Up SIP Calculator: Raise Your SIP 10% a Year",
        "desc": "See what a SIP becomes when the instalment rises by a fixed percentage every year, and how much the step-up adds.",
        "answer": "₹10,000 a month at 12% for 10 years reaches ₹23.2 lakh. Raise the instalment 10% a year and it reaches ₹33.7 lakh — for ₹19.1 lakh invested instead of ₹12 lakh.",
        "fields": [
            {"key": "amount", "label": "Starting monthly SIP (₹)", "value": 10000, "min": 500, "max": 200000, "step": 500},
            {"key": "stepup", "label": "Annual step-up (%)", "value": 10, "min": 0, "max": 50, "step": 1},
            {"key": "rate", "label": "Expected return (% p.a.)", "value": 12, "min": 1, "max": 30, "step": 0.5},
            {"key": "years", "label": "Time period (years)", "value": 10, "min": 1, "max": 40, "step": 1},
        ],
        "formula": "Instalment at year k = P × (1 + s)<sup>k−1</sup>, compounding monthly at r",
        "formula_note": "P is the starting instalment, s is the step-up percentage and r is the monthly rate. "
                        "The calculator loops month by month and raises the instalment at the start of each "
                        "12-month block.",
        "worked": "₹10,000 a month, 10% step-up, 12% a year, 10 years: year 1 runs at ₹10,000 a month, year 2 "
                  "at ₹11,000, year 3 at ₹12,100, and so on. Total invested = ₹19,12,491. Value at the end = "
                  "₹33,74,326. Without the step-up, the same starting SIP invests ₹12,00,000 and reaches "
                  "₹23,23,391.",
        "assumptions": [
            "The step-up applies once a year, at the start of each 12-month block.",
            "Returns compound monthly at the rate you enter, held constant.",
            "Expense ratio, exit load and tax are not deducted.",
        ],
        "faq": [
            ("Why does the calculator not use one formula?",
             "Because the instalment changes every year. Each year has a different payment, so the calculator "
             "adds up the months one at a time instead of applying the annuity formula once."),
            ("Is a step-up the same as increasing my SIP manually?",
             "In effect, yes. A step-up simply automates the increase, so you do not have to remember to do it."),
            ("What if my income does not rise 10% a year?",
             "Then a smaller step-up — or none — is the honest choice. The step-up is a plan, not a promise; "
             "you can pause it."),
            ("How much does the step-up add?",
             "Here it adds ₹10.5 lakh to the final value for ₹7.1 lakh of extra contributions. The extra money "
             "compounds for the rest of the period, which is why the gain is larger than the extra paid in."),
        ],
        "related": ["sip-goal-calculator", "lumpsum-vs-sip-calculator", "reverse-emi-calculator"],
        "guide": "step-up-sip-explained",
        "source": "Method: month-by-month simulation with an annual instalment increase.",
    },

    # ------------------------------------------------- 5. Lumpsum vs SIP
    {
        "slug": "lumpsum-vs-sip-calculator",
        "name": "Lumpsum vs SIP Calculator",
        "short": "Lumpsum vs SIP",
        "category": "Investing",
        "title": "Lumpsum vs SIP Calculator: Which Grows More Over 10 Years?",
        "desc": "Compare investing an amount today against spreading the same amount as a monthly SIP, at the same rate and over the same period.",
        "answer": "₹12,00,000 invested at once at 12% for 10 years becomes ₹37,27,018. Spread as a ₹10,000 monthly SIP over the same period it reaches ₹23,23,391.",
        "fields": [
            {"key": "amount", "label": "Total amount (₹)", "value": 1200000, "min": 10000, "max": 50000000, "step": 10000},
            {"key": "years", "label": "Time period (years)", "value": 10, "min": 1, "max": 40, "step": 1},
            {"key": "rate", "label": "Expected return (% p.a.)", "value": 12, "min": 1, "max": 30, "step": 0.5},
        ],
        "formula": "Lumpsum: A = P (1 + r)<sup>t</sup>   ·   SIP: monthly P ÷ (12t) into the annuity-due formula",
        "formula_note": "Both sides use the same total amount and the same rate. The only difference is when "
                        "the money goes in: all at the start, or spread evenly across the months.",
        "worked": "₹12,00,000 at 12% for 10 years. Lumpsum: 12,00,000 × (1.12)<sup>10</sup> = ₹37,27,018. "
                  "SIP: ₹12,00,000 ÷ 120 months = ₹10,000 a month, which grows to ₹23,23,391. "
                  "Difference = ₹14,03,627.",
        "assumptions": [
            "The same rate applies to both options for the whole period.",
            "In the SIP case the amount is divided equally across the months.",
            "Tax, expense ratio and exit load are not deducted from either side.",
        ],
        "faq": [
            ("Why is the lumpsum ahead?",
             "Because every rupee is invested for the full ten years. In the SIP, the last instalment is "
             "invested for one month. Time in the market is the whole difference in this comparison."),
            ("Does that mean a lumpsum is better?",
             "No — this compares arithmetic, not outcomes. A lumpsum is exposed to the market from day one; a "
             "SIP buys in at many different prices. Which does better depends on what prices do after you "
             "start, and the calculator cannot know that."),
            ("How is the monthly SIP amount worked out?",
             "Total amount ÷ number of months. ₹12,00,000 over 10 years is ₹10,000 a month."),
            ("Can I compare a step-up SIP here?",
             "Not on this page. Use the step-up SIP calculator for a rising instalment."),
        ],
        "related": ["step-up-sip-calculator", "sip-goal-calculator", "reverse-emi-calculator"],
        "guide": "lumpsum-vs-sip",
        "source": "Formulas: compound growth for the lumpsum, annuity due for the SIP.",
    },

    # ---------------------------------------------------- 6. Salary hike
    {
        "slug": "salary-hike-calculator",
        "name": "Salary Hike Calculator",
        "short": "Salary hike",
        "category": "Salary",
        "title": "Salary Hike Calculator: What a 15% Hike Means in Hand",
        "desc": "Turn a percentage hike into the new CTC, the new monthly salary and the extra in-hand pay after income tax.",
        "answer": "A 15% hike on a ₹12,00,000 CTC takes it to ₹13,80,000 and lifts monthly in-hand from ₹98,000 to about ₹1,06,435 under the new regime.",
        "fields": [
            {"key": "ctc", "label": "Current annual CTC (₹)", "value": 1200000, "min": 200000, "max": 10000000, "step": 50000},
            {"key": "hike", "label": "Hike (%)", "value": 15, "min": 0, "max": 100, "step": 1},
        ],
        "formula": "New CTC = CTC × (1 + hike ÷ 100)   ·   In-hand = new CTC − income tax − PF − professional tax",
        "formula_note": "Income tax uses the new-regime FY 2026-27 slabs with the ₹75,000 standard deduction, "
                        "the rebate and the 4% cess. Employee PF is taken at ₹21,600 a year and professional "
                        "tax at ₹2,400 — change the inputs if yours differ.",
        "worked": "₹12,00,000 × 1.15 = ₹13,80,000. Taxable = 13,80,000 − 75,000 = ₹13,05,000. Slab tax "
                  "₹75,750 + 4% cess ₹3,030 = ₹78,780. In-hand = 13,80,000 − 78,780 − 21,600 − 2,400 = "
                  "₹12,77,220 a year, or ₹1,06,435 a month — against ₹98,000 before.",
        "assumptions": [
            "The new tax regime applies in both years.",
            "Employee PF of ₹21,600 a year and professional tax of ₹2,400 a year.",
            "Salary only — no variable pay, bonus or perquisites.",
        ],
        "faq": [
            ("Why is the in-hand rise smaller than the hike?",
             "Two reasons. The hike is a percentage of the CTC, not of the in-hand; and above ₹12,00,000 of "
             "taxable income the rebate stops, so tax starts to bite on the increase."),
            ("What if I am on the old regime?",
             "This calculator uses the new-regime slabs. Under the old regime the tax would be higher on the "
             "same salary unless you have deductions to claim."),
            ("Does the hike change my tax slab?",
             "Yes, it can push part of your income into the next band. Because each band applies only to the "
             "income inside it, the extra tax is smaller than the extra salary."),
            ("Is PF included in the in-hand figure?",
             "No. Employee PF is deducted before the in-hand figure is worked out; employer PF sits inside the "
             "CTC and never reaches your bank account."),
        ],
        "related": ["reverse-emi-calculator", "loan-prepayment-calculator", "sip-goal-calculator"],
        "guide": "salary-hike-calculation",
        "source": "Tax: FY 2026-27 new-regime slabs. Verify at incometax.gov.in.",
    },

    # ------------------------------------------------ 7. Gold jewellery
    {
        "slug": "gold-jewellery-price-calculator",
        "name": "Gold Jewellery Price Calculator",
        "short": "Gold price",
        "category": "Gold",
        "title": "Gold Jewellery Price Calculator: 22K, Making Charges and GST",
        "desc": "Work out what a piece of gold jewellery should cost: the metal value by purity, making charges and 3% GST.",
        "answer": "A 10 gram 22K piece at ₹75,000 per 10 grams with 12% making charges costs ₹79,310 including 3% GST — ₹68,750 of it is the gold itself.",
        "fields": [
            {"key": "weight", "label": "Weight (grams)", "value": 10, "min": 0.5, "max": 1000, "step": 0.5},
            {"key": "rate", "label": "Gold rate per 10 g, 24K (₹)", "value": 75000, "min": 5000, "max": 500000, "step": 500},
            {"key": "making", "label": "Making charges (%)", "value": 12, "min": 0, "max": 50, "step": 1},
        ],
        "selects": [
            {"key": "purity", "label": "Purity", "value": "22",
             "options": [["24", "24K (999)"], ["22", "22K (916)"], ["18", "18K (750)"]]},
        ],
        "formula": "Metal = weight × (rate ÷ 10) × (purity ÷ 24)   ·   Total = (metal + making) × 1.03",
        "formula_note": "The rate you enter is the 24K rate per 10 grams. Purity scales it down — 22K is 22/24 "
                        "of the 24K rate — and 3% GST is added on the metal plus making charges.",
        "worked": "10 g at ₹75,000 per 10 g, 22K, 12% making: metal = 10 × 7,500 × (22 ÷ 24) = ₹68,750. "
                  "Making = 12% of that = ₹8,250. Subtotal ₹77,000. GST at 3% = ₹2,310. Total = ₹79,310.",
        "assumptions": [
            "The rate you enter is the 24K rate per 10 grams.",
            "Making charges are a percentage of the metal value.",
            "GST is 3% on the metal plus making charges.",
            "Hallmarking charges, stone cost and wastage are not included.",
        ],
        "faq": [
            ("How do I convert a 24K rate to 22K?",
             "Multiply by 22 and divide by 24 — 91.67% of the 24K rate. For 18K, multiply by 18 and divide by "
             "24, which is 75%."),
            ("What are making charges?",
             "The jeweller's charge for turning the metal into a piece. It is usually a percentage of the "
             "metal value, sometimes a flat amount per gram — ask which, and get it on the bill."),
            ("Is GST 3% on gold?",
             "Yes, GST on gold jewellery is 3% of the total value including making charges. The calculator "
             "applies that rate."),
            ("What is wastage?",
             "A charge some jewellers add for metal lost in making the piece, usually a small percentage of "
             "the weight. It is not part of this calculation — check the bill."),
        ],
        "related": ["fuel-cost-calculator", "salary-hike-calculator", "sip-goal-calculator"],
        "guide": "gold-jewellery-price-calculation",
        "source": "GST rate on gold jewellery: 3%. The gold rate is whatever you enter.",
    },

    # ------------------------------------------------------ 8. Fuel cost
    {
        "slug": "fuel-cost-calculator",
        "name": "Fuel Cost Calculator",
        "short": "Fuel cost",
        "category": "Everyday",
        "title": "Fuel Cost Calculator: What a Trip Costs in Petrol or Diesel",
        "desc": "Enter the distance, your vehicle's mileage and the fuel price to get the cost of a trip and the cost per kilometre.",
        "answer": "A 500 km drive each way at 18 km/l and ₹105 a litre costs about ₹5,833 in fuel for the round trip — ₹5.83 per kilometre.",
        "fields": [
            {"key": "distance", "label": "Distance, one way (km)", "value": 500, "min": 1, "max": 5000, "step": 10},
            {"key": "mileage", "label": "Mileage (km per litre)", "value": 18, "min": 1, "max": 50, "step": 0.5},
            {"key": "price", "label": "Fuel price (₹ per litre)", "value": 105, "min": 30, "max": 300, "step": 1},
        ],
        "selects": [
            {"key": "trip", "label": "Trip type", "value": "round",
             "options": [["round", "Round trip (there and back)"], ["one", "One way only"]]},
        ],
        "formula": "Cost = distance ÷ mileage × price per litre",
        "formula_note": "Distance is doubled for a round trip. Litres used = distance ÷ mileage, and the cost "
                        "is that multiplied by the price per litre.",
        "worked": "500 km each way, 18 km/l, ₹105 a litre: round trip = 1,000 km. Litres = 1,000 ÷ 18 = 55.56. "
                  "Cost = 55.56 × 105 = ₹5,833.33. Cost per km = ₹5.83.",
        "assumptions": [
            "Fuel consumption matches the mileage you enter for the whole trip.",
            "Tolls, parking and any other charges are excluded.",
            "One driver, normal load, and a mix of road and traffic similar to your usual driving.",
        ],
        "faq": [
            ("Where do I find my car's mileage?",
             "The figure on the brochure is a test-cycle number. Your real mileage is usually lower — track it "
             "over two or three full tanks (distance ÷ litres) and use that."),
            ("Does the air conditioner change the cost?",
             "Yes. Running the AC increases fuel use, typically by around 10–20% in city traffic. Lower your "
             "mileage input to see the effect."),
            ("What about tolls and parking?",
             "Not included. This is the fuel cost only — add tolls, parking and any state permits separately."),
            ("Can I use this for a bike?",
             "Yes. Enter the bike's mileage and the fuel price; the formula is the same."),
        ],
        "related": ["gold-jewellery-price-calculator", "salary-hike-calculator", "reverse-emi-calculator"],
        "guide": "fuel-cost-for-a-trip",
        "source": "Pure arithmetic. No statutory rate applies.",
    },
]

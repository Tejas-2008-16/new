# -*- coding: utf-8 -*-
"""Key-takeaway bullets for each guide, official sources and keyword-led titles."""

TAKEAWAYS = {
    "how-much-loan-does-an-emi-support": [
        "The EMI formula read backwards: P = EMI × [(1 + r)ⁿ − 1] ÷ [r × (1 + r)ⁿ].",
        "A ₹25,000 EMI at 8.5% for 20 years supports a loan of about ₹28,80,771.",
        "You repay ₹60,00,000 in all — ₹31,19,229 of it interest, more than the loan.",
        "Stretching the tenure to 25 years raises the loan to ₹31.05 lakh but the interest to ₹43.95 lakh.",
    ],
    "loan-prepayment-savings": [
        "An extra payment goes entirely to principal — the month's interest is already calculated.",
        "₹2,000 extra a month on ₹30,00,000 at 8.5% for 20 years clears the loan in 202 months instead of 240.",
        "That saves about ₹6.13 lakh of interest — more than the ₹4.04 lakh paid extra.",
        "Early prepayments save the most: in month 1, ₹21,250 of the ₹26,035 EMI is interest.",
    ],
    "sip-goal-calculation": [
        "Monthly SIP = FV × r ÷ [((1 + r)ⁿ − 1) × (1 + r)] — the SIP formula solved for the instalment.",
        "₹1 crore in 15 years at 12% needs about ₹19,819 a month: ₹35.7 lakh invested, ₹64.3 lakh growth.",
        "Starting five years later (10 years instead of 15) raises the monthly amount to about ₹43,041.",
        "At 8% the same target needs ₹28,707 a month; at 15%, ₹14,774 — the rate assumption is the risk.",
    ],
    "step-up-sip-explained": [
        "A step-up SIP raises the instalment by a fixed percentage once a year.",
        "₹10,000 a month at 12% for 10 years reaches ₹23,23,391; with a 10% annual step-up, ₹33,74,326.",
        "The step-up adds ₹7.12 lakh of contributions and ₹10.5 lakh of final value.",
        "A 5% step-up still reaches ₹27,86,942 — the first few points of step-up do the most work.",
    ],
    "lumpsum-vs-sip": [
        "₹12,00,000 invested at once at 12% for 10 years becomes ₹37,27,018.",
        "The same amount as a ₹10,000 monthly SIP reaches ₹23,23,391 — ₹14,03,627 less.",
        "The lumpsum wins because every rupee is invested for the full ten years.",
        "The comparison assumes a steady rate; it cannot predict what the market does after you start.",
    ],
    "salary-hike-calculation": [
        "A hike applies to the CTC, not to your in-hand salary.",
        "₹12,00,000 + 15% = ₹13,80,000 CTC → about ₹1,06,435 a month in hand, against ₹98,000 before.",
        "The in-hand rise is about 8.6% because tax starts once taxable income crosses ₹12,00,000.",
        "With the ₹75,000 standard deduction, a salary up to ₹12,75,000 pays no tax under the new regime.",
    ],
    "gold-jewellery-price-calculation": [
        "Metal value = weight × (rate per 10 g ÷ 10) × (purity ÷ 24).",
        "A 10 g 22K piece at ₹75,000 per 10 g with 12% making charges costs ₹79,310 including 3% GST.",
        "22K is 22/24 (91.67%) of the 24K rate; 18K is 75%.",
        "Making charges are negotiable and can be a percentage or a flat amount per gram.",
    ],
    "fuel-cost-for-a-trip": [
        "Cost = distance ÷ mileage × price per litre — double the distance for a round trip.",
        "500 km each way at 18 km/l and ₹105 a litre costs ₹5,833.33 — ₹5.83 per km.",
        "The brochure mileage is optimistic; measure yours over two or three full tanks.",
        "AC adds roughly 10–20% to fuel use in city traffic.",
    ],
}

# Official sources linked from the calculator pages.
SOURCES = {
    "reverse-emi-calculator": [
        ("Reserve Bank of India — lending rates", "https://www.rbi.org.in/"),
    ],
    "loan-prepayment-calculator": [
        ("Reserve Bank of India — interest rate information", "https://www.rbi.org.in/"),
    ],
    "sip-goal-calculator": [
        ("AMFI — mutual fund NAVs and industry data", "https://www.amfiindia.com/"),
    ],
    "step-up-sip-calculator": [
        ("AMFI — mutual fund NAVs and industry data", "https://www.amfiindia.com/"),
    ],
    "lumpsum-vs-sip-calculator": [
        ("AMFI — mutual fund NAVs and industry data", "https://www.amfiindia.com/"),
    ],
    "salary-hike-calculator": [
        ("Income Tax Department — slabs, rebate and cess", "https://www.incometax.gov.in/"),
    ],
    "gold-jewellery-price-calculator": [
        ("CBIC — GST rate schedules", "https://www.cbic.gov.in/"),
        ("BIS — hallmarking", "https://www.bis.gov.in/"),
    ],
}

# Keyword-led <title> for the calculator pages (overrides the content default).
SEO_TITLE = {
    "reverse-emi-calculator": "Reverse EMI Calculator: How Much Loan Does Your EMI Support?",
    "loan-prepayment-calculator": "Loan Prepayment Calculator: What Extra Payment Saves You",
    "sip-goal-calculator": "SIP Goal Calculator: The Monthly SIP That Reaches Your Target",
    "step-up-sip-calculator": "Step-Up SIP Calculator: Raise Your SIP 10% a Year",
    "lumpsum-vs-sip-calculator": "Lumpsum vs SIP Calculator: Which Grows More Over 10 Years?",
    "salary-hike-calculator": "Salary Hike Calculator: What a 15% Hike Means in Hand",
    "gold-jewellery-price-calculator": "Gold Jewellery Price Calculator: 22K, Making Charges, GST",
    "fuel-cost-calculator": "Fuel Cost Calculator: What a Trip Costs in Petrol or Diesel",
}

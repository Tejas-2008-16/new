# -*- coding: utf-8 -*-
"""Extra guide sections, spliced in before each guide's closing callout."""

EXTRA = {

"fuel-cost-for-a-trip": [
    ("h2", "Planning a longer trip"),
    ("p", "For a multi-day drive the same formula works — add up the distance for each leg and run it "
          "once. Two things change on a long trip: the mileage usually improves, because most of the "
          "distance is highway cruising, and the cost of everything else rises."),
    ("p", "A rough budget: fuel is typically half of the running cost of a road trip. Tolls, parking, "
          "food and any overnight stay make up the rest. If the fuel figure is ₹5,833 for a 1,000 km "
          "round trip, budget somewhere near ₹10,000–12,000 for the whole drive."),
    ("h2", "Petrol or diesel — does it matter?"),
    ("p", "The formula is the same; only the mileage and the price change. A diesel car usually has a "
          "higher km/l figure and a different pump price, so run the calculator twice with each set of "
          "numbers if you are comparing two cars."),
    ("h2", "What to do with the number"),
    ("ul", [
        "Split it between passengers before you leave rather than after.",
        "Compare it with a train or bus fare for the same route — the difference is what the convenience "
        "is costing you.",
        "Use the cost-per-km figure to price a detour quickly: 120 km extra at ₹5.83 is about ₹700.",
    ]),
],

"lumpsum-vs-sip": [
    ("h2", "A third option: invest in tranches"),
    ("p", "A lumpsum and a monthly SIP are the two extremes. A middle path is to invest the amount in "
          "four or six tranches over a few months — a lumpsum spread over a year rather than over ten."),
    ("p", "On the same arithmetic, tranches land between the two answers. If ₹12,00,000 went in as "
          "₹2,00,000 every quarter for a year, the value after ten years would be closer to the lumpsum "
          "figure than the SIP figure, because most of the money is still invested for most of the "
          "period."),
    ("h2", "Why the answer is a straight line"),
    ("p", "Notice that the gap between the two answers grows with time. At 5 years the difference is "
          "small; at 20 years it is very large. That is compounding working on the extra years the "
          "lumpsum gets."),
    ("p", "It also means the comparison is most lopsided for long periods — and long periods are exactly "
          "when nobody can say what the market will do."),
    ("h2", "What to look at instead"),
    ("ul", [
        "Whether you can afford to part with the whole amount today without touching an emergency fund.",
        "Whether the money is a windfall you did not plan for, or savings you would otherwise invest "
        "monthly anyway.",
        "How you would feel if the market fell 20% the month after you invested — a SIP softens that, "
        "a lumpsum does not.",
    ]),
],

"salary-hike-calculation": [
    ("h2", "Reading the offer, not just the percentage"),
    ("p", "Two offers can both say \"15% hike\" and mean different things. The percentage is applied to "
          "the CTC — and a CTC can be built in different ways."),
    ("ul", [
        "A high basic means a higher provident fund contribution and a higher gratuity base. It also "
        "means more of your pay is locked into PF.",
        "A large variable component is not guaranteed — it depends on performance and on the company.",
        "Reimbursements are not part of fixed salary and usually need bills.",
        "Some employers include the employer's PF contribution in the CTC; others do not.",
    ]),
    ("h2", "A hike that crosses a slab"),
    ("p", "Because each tax band applies only to the income inside it, crossing into the next band does "
          "not tax the whole salary at the higher rate. A hike that takes you over a band boundary costs "
          "you the higher rate on the part above the boundary only."),
    ("p", "The one place it can feel sharp is the ₹12,00,000 rebate limit, where tax begins from zero. "
          "The marginal-relief rule softens that edge, but the in-hand rise is still noticeably smaller "
          "than the headline."),
    ("h2", "What to do with the number"),
    ("p", "Use it to check an offer letter before you sign: divide the new CTC by 12, subtract the tax "
          "the calculator gives, and see whether the monthly figure matches what you were told. If it "
          "does not, ask which component is different."),
],

"gold-jewellery-price-calculation": [
    ("h2", "Comparing two jewellers"),
    ("p", "The metal value should be the same everywhere — it is the rate for that day multiplied by the "
          "weight and the purity. What changes from shop to shop is the making charge, and sometimes "
          "wastage."),
    ("p", "So compare the making charge, not the total. A shop quoting 8% making against one quoting 18% "
          "on the same weight is the whole difference — about ₹6,875 on a 10 gram 22K piece at ₹75,000 "
          "per 10 grams."),
    ("h2", "Buying back"),
    ("p", "When you sell, jewellers usually pay on the metal value only — making charges and GST are not "
          "refunded. That is worth knowing before you compare a piece of plain jewellery with one that "
          "has heavy making charges: the second loses more of its value the day you buy it."),
    ("h2", "A checklist for the bill"),
    ("ul", [
        "Weight in grams, and the purity stamped on the piece (22K/916, 18K/750).",
        "The rate per 10 grams used for the day, written on the bill.",
        "Making charges, shown as a percentage or a per-gram amount.",
        "Wastage, if any, shown separately.",
        "GST at 3% on the total.",
        "The hallmark — a BIS mark with a six-digit HUID for each piece.",
    ]),
],

"step-up-sip-explained": [
    ("h2", "What a step-up does to a goal"),
    ("p", "A step-up is most useful when you have a target rather than a budget. To reach ₹1 crore in 15 "
          "years at 12%, a flat SIP needs about ₹19,819 a month. With a 10% annual step-up, the starting "
          "instalment falls to about ₹11,516."),
    ("p", "That is the trade: a lower amount today, in exchange for a rising one later. Total invested is "
          "₹43,90,562 instead of ₹35,67,352 — more money in, but much less of it up front."),
    ("h2", "Watch the last year"),
    ("p", "A 10% step-up for 15 years multiplies the instalment by about 3.8 — the year-15 payment is "
          "nearly four times the year-1 payment. Check that the final instalment is still affordable "
          "before you commit to the full period."),
    ("p", "If it is not, a 5% step-up gets most of the benefit at a much gentler end point."),
],

"sip-goal-calculation": [
    ("h2", "The same goal with a step-up"),
    ("p", "If your income rises each year, a step-up SIP reaches the same target from a lower starting "
          "instalment. To reach ₹1 crore in 15 years at 12%, the flat SIP is ₹19,819 a month; with a 10% "
          "annual step-up the starting figure is about ₹11,516."),
    ("p", "The total invested goes up — ₹43,90,562 instead of ₹35,67,352 — but far less of it is needed "
          "in the early years."),
    ("h2", "A quick sanity check"),
    ("ul", [
        "If the monthly SIP is more than about 20% of your take-home pay, the plan may be hard to keep up.",
        "If the target arrives in less than 5 years, the assumed return matters much less than how much "
        "you can put in.",
        "If the target is in today's money, raise it by inflation first — see the note above.",
    ]),
],

}

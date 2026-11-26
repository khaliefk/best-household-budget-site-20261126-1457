/* The Monthly Pot: opening figures for the Harper household, November 2026.
   Every page opens with real numbers so there is something to read. */
window.POT = {
  family: "The Harper household",
  month: "November 2026",
  paydays: [
    { id: "p1", date: "2026-11-01", what: "Priya — salary, Riverside Primary", amount: 3650 },
    { id: "p2", date: "2026-11-01", what: "Tom — salary, BrightSpark Electrical", amount: 3980 },
    { id: "p3", date: "2026-11-13", what: "Tom — weekend call-outs", amount: 520 },
    { id: "p4", date: "2026-11-21", what: "Priya — evening tutoring", amount: 240 }
  ],
  spending: [
    { id: "s1", date: "2026-11-02", what: "Tesco weekly shop", group: "Groceries", amount: 128.40 },
    { id: "s2", date: "2026-11-03", what: "Octopus Energy — electricity", group: "Bills", amount: 96.20 },
    { id: "s3", date: "2026-11-03", what: "Train season ticket top-up", group: "Travel", amount: 112.50 },
    { id: "s4", date: "2026-11-04", what: "Boots — prescription refill", group: "Health", amount: 29.60 },
    { id: "s5", date: "2026-11-06", what: "Friday night curry ingredients", group: "Groceries", amount: 41.75 },
    { id: "s6", date: "2026-11-07", what: "Cinema — Saturday with Mia", group: "Leisure", amount: 38.00 },
    { id: "s7", date: "2026-11-08", what: "Thames Water bill", group: "Bills", amount: 44.80 },
    { id: "s8", date: "2026-11-09", what: "Petrol — Tom's van", group: "Travel", amount: 62.00 },
    { id: "s9", date: "2026-11-10", what: "Tesco weekly shop", group: "Groceries", amount: 141.90 },
    { id: "s10", date: "2026-11-11", what: "Mia's school dinners", group: "Kids", amount: 58.50 },
    { id: "s11", date: "2026-11-12", what: "Broadband — Zen Internet", group: "Bills", amount: 32.00 },
    { id: "s12", date: "2026-11-13", what: "Winter boots — Mia", group: "Clothes", amount: 74.99 },
    { id: "s13", date: "2026-11-14", what: "Rent — November", group: "Housing", amount: 1350.00 },
    { id: "s14", date: "2026-11-14", what: "Takeaway Saturday", group: "Takeaway", amount: 36.40 },
    { id: "s15", date: "2026-11-15", what: "Tesco weekly shop", group: "Groceries", amount: 122.60 },
    { id: "s16", date: "2026-11-16", what: "Dentist — Mia check-up", group: "Health", amount: 65.00 },
    { id: "s17", date: "2026-11-17", what: "Petrol — Tom's van", group: "Travel", amount: 54.30 },
    { id: "s18", date: "2026-11-18", what: "Puzzle and crafts for rainy days", group: "Leisure", amount: 27.45 },
    { id: "s19", date: "2026-11-19", what: "School trip — Mia, science museum", group: "Kids", amount: 42.00 },
    { id: "s20", date: "2026-11-20", what: "Tesco weekly shop", group: "Groceries", amount: 136.80 },
    { id: "s21", date: "2026-11-21", what: "Birthday present — Grandad Joe", group: "Leisure", amount: 45.00 },
    { id: "s22", date: "2026-11-22", what: "Mobile plans, both", group: "Bills", amount: 58.00 },
    { id: "s23", date: "2026-11-23", what: "School shoes — Mia", group: "Clothes", amount: 49.50 },
    { id: "s24", date: "2026-11-24", what: "Lunch with colleagues", group: "Takeaway", amount: 24.75 },
    { id: "s25", date: "2026-11-25", what: "Tesco weekly shop", group: "Groceries", amount: 118.25 },
    { id: "s26", date: "2026-11-26", what: "Corner shop top-up", group: "Groceries", amount: 18.60 }
  ],
  plans: {
    Groceries: 600, Housing: 1350, Bills: 290, Travel: 210,
    Health: 140, Kids: 170, Takeaway: 70, Clothes: 160, Leisure: 150
  },
  targets: [
    { id: "t1", name: "Rainy-day fund", goal: 5000, banked: 3840, note: "Six months of rent, built a little at a time." },
    { id: "t2", name: "Summer holiday — Cornwall", goal: 1800, banked: 920, note: "A week by the sea in August." },
    { id: "t3", name: "New boiler fund", goal: 900, banked: 845, note: "The old one rattles every cold morning." },
    { id: "t4", name: "Mia's bike", goal: 280, banked: 130, note: "Birthday in April — she has picked the blue one." }
  ],
  groups: ["Groceries", "Housing", "Bills", "Travel", "Health", "Kids", "Takeaway", "Clothes", "Leisure", "Other"],
  tints: {
    Groceries: "#0f766e", Housing: "#1d4ed8", Bills: "#b45309",
    Travel: "#6d28d9", Health: "#be123c", Kids: "#c2410c",
    Takeaway: "#0369a1", Clothes: "#7c3aed", Leisure: "#db2777", Other: "#64748b"
  },
  notes: [
    "Groceries ran £108 over plan. One list, one shop a week, no midweek top-ups kept it close.",
    "Travel is £19 over plan. Two car trips a week swapped for the train saves about £35 next month.",
    "The boiler fund is £55 from done. Moving this month's leftover covers it."
  ]
};

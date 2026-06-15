/* GlyCockatiel — experiment data: Bovine Lactoferrin + Proteinase K
   ------------------------------------------------------------------
   To add a NEW experiment, copy this file, rename it, change the key
   in the line below, fill in the data, then add one <script> line to
   index.html. See CLAUDE.md for the full guide. Do NOT edit the
   renderer in index.html. */
window.EXPERIMENTS = window.EXPERIMENTS || {};
window.EXPERIMENTS["bovine-lactoferrin-pk"] = {
  name: "Bovine Lactoferrin + Proteinase K",
  subtitle: "Two-dimensional HPLC fractionation of the proteinase K digest",

  /* ----- FRACTIONATION -----
     methods[] renders as cards, each with a gradient figure (%A vs time).
       gradient : array of {t: minutes, a: %A} points; the figure draws a
                  line through them in order. Repeat a t value to draw a
                  vertical (step / cliff) change at that time.
       collect  : {from, to} minutes — shaded as the collection window. */
  fractionation: {
    note: "Two-dimensional fractionation. Verify every condition against your own validated SOP before use.",
    methods: [
      {
        name: "C18, Reversed Phase",
        tag: "1st dim",
        column: "Acclaim 120 C18 · 150 × 2.1 mm · 3 µm",
        solventA: "ACN",
        solventB: "DI water",
        collectText: "0–30 min · 2-min intervals",
        collect: { from: 0, to: 30 },
        gradient: [ {t:0, a:0}, {t:40, a:30}, {t:40, a:90}, {t:45, a:90}, {t:45, a:0}, {t:60, a:0} ],
        gradientText: "0–40 min: 0→30% A (elute) · step to 90% A at 40 min · 40–45 min: 90% A · step to 0% A at 45 min · 45–60 min: 0% A (balance)"
      },
      {
        name: "Amide-80, HILIC",
        tag: "2nd dim",
        column: "TSKgel amide-80 · 150 × 2.0 mm · 5 µm",
        solventA: "ACN",
        solventB: "DI water",
        collectText: "20–40 min · 2-min intervals",
        collect: { from: 20, to: 40 },
        gradient: [ {t:0, a:75}, {t:40, a:40}, {t:40, a:0}, {t:45, a:0}, {t:45, a:75}, {t:60, a:75} ],
        gradientText: "0–40 min: 75→40% A (elute) · step to 0% A at 40 min · 40–45 min: 0% A · step to 75% A at 45 min · 45–60 min: 75% A (balance)"
      }
    ]
  }
};

/* GlyCockatiel — experiment data: Proteinase K
   ------------------------------------------------------------------
   To add a NEW experiment, copy this file, rename it, change the key
   in the line below, fill in the data, then add one <script> line to
   index.html. See CLAUDE.md for the full guide. Do NOT edit the
   renderer in index.html. */
window.EXPERIMENTS = window.EXPERIMENTS || {};
window.EXPERIMENTS["proteinase-k"] = {
  name: "Proteinase K",
  subtitle: "Proteinase K digestion of protein samples",

  /* ----- REAGENT PREPARATION ----- */
  reagents: {
    location: "",
    buffers: [
      {
        name: "Ammonium bicarbonate (ABC)",
        stock: "0.05 M",
        totalVolume: "10 mL",
        components: [
          { name: "Ammonium bicarbonate", formula: "NH₄HCO₃", finalConc: "0.05 M", amount: "≈ 40 mg" }
        ],
        note: "Dissolve in water to 10 mL. Used as the base buffer for the digestion and to make up the DTT and IAA solutions."
      },
      {
        name: "DTT",
        stock: "0.1 M",
        totalVolume: "1 mL",
        components: [
          { name: "Dithiothreitol", formula: "C₄H₁₀O₂S₂", finalConc: "0.1 M", amount: "≈ 15.4 mg" }
        ],
        note: "Dissolve in <b>0.05 M ABC</b> to 1 mL. Prepare fresh."
      },
      {
        name: "IAA",
        stock: "0.1 M",
        totalVolume: "1 mL",
        components: [
          { name: "Iodoacetamide", formula: "C₂H₄INO", finalConc: "0.1 M", amount: "≈ 18.5 mg" }
        ],
        note: "Dissolve in <b>0.05 M ABC</b> to 1 mL. Light-sensitive — prepare fresh and keep in the dark."
      }
    ]
  },

  /* ----- PROTOCOL ----- */
  protocol: {
    note: "Verify every step against your own validated SOP before use.",
    steps: [
      { title: "Dissolve sample",   text: "Dissolve 0.5 mg protein in 112 µL of 0.05 M ammonium bicarbonate (ABC) for a total sample volume of 112 µL.", meta: "112 µL total" },
      { title: "Reduce",            text: "Add 12.5 µL of 0.1 M DTT in 0.05 M ABC and incubate.", meta: "60 °C · 45 min" },
      { title: "Cool",              text: "Cool the sample to room temperature.", meta: "" },
      { title: "Alkylate",          text: "Add 25 µL of 0.1 M IAA in 0.05 M ABC and incubate in the dark at room temperature.", meta: "RT, dark · 20 min" },
      { title: "Quench",            text: "Add 12.5 µL of 0.1 M DTT to quench any remaining IAA.", meta: "" },
      { title: "Digest",            text: "Add 1 µL proteinase K and incubate.", meta: "37 °C · overnight" }
    ]
  }
};

/* GlyCockatiel — experiment data: PNGase F
   ------------------------------------------------------------------
   To add a NEW experiment, copy this file, rename it, change the key
   in the line below, fill in the data, then add one <script> line to
   index.html. See CLAUDE.md for the full guide. Do NOT edit the
   renderer in index.html. */
window.EXPERIMENTS = window.EXPERIMENTS || {};
window.EXPERIMENTS["pngase-f"] = {
    name: "PNGase F",
    subtitle: "Release of N-linked glycans under denaturing conditions",

    /* ----- REAGENT PREPARATION ----- */
    reagents: {
      // Where the prepared stocks live. Leave "" to hide the location chip.
      location: "",

      // Each entry = one buffer/stock you prepare.
      buffers: [
        {
          name: "Glycoprotein Denaturing Buffer",
          stock: "10X",            // shown as a yellow badge; "" to hide
          totalVolume: "30 mL",    // shown as a volume badge; "" to hide
          components: [
            // formula is optional — use it for the chemical name/formula.
            { name: "SDS",  formula: "",  finalConc: "5%",     amount: "1.5 g"  },
            { name: "DTT",  formula: "",  finalConc: "400 mM", amount: "1.85 g" }
          ],
          note: ""                 // optional footnote on the card; "" to hide
        },
        {
          name: "Triton X-100",
          stock: "10X",
          totalVolume: "30 mL",
          components: [
            { name: "Triton X-100", formula: "", finalConc: "5% (v/v)", amount: "3.0 mL" }
          ],
          note: ""
        },
        {
          name: "GlycoBuffer 2",
          stock: "10X",
          totalVolume: "30 mL",
          components: [
            { name: "Sodium phosphate dibasic", formula: "Na₂HPO₄·2H₂O", finalConc: "500 mM", amount: "2.67 g" }
          ],
          note: "Titrate with HCl to <b>pH 7.5</b>."
        }
      ]
    },

    /* ----- PROTOCOL -----
       steps[] renders as a numbered sequence. Each step:
         title  : short summary (bold heading)
         text   : the instruction
         meta   : optional time/temp tag (e.g. "100 °C · 10 min"); "" to hide
       Set protocol.note to "" to hide the yellow disclaimer banner.        */
    protocol: {
      note: "Starting template based on the standard NEB denaturing reaction for these reagents. <b>Verify every step against your own validated SOP before use.</b>",
      steps: [
        { title:"Set up denaturation",  text:"Combine 1–20 µg glycoprotein, 1 µL of 10X Glycoprotein Denaturing Buffer, and water to a total of 10 µL.", meta:"10 µL total" },
        { title:"Denature",             text:"Heat the sample to denature the glycoprotein.", meta:"100 °C · 10 min" },
        { title:"Cool & spin",          text:"Chill on ice, then briefly centrifuge to collect the sample.", meta:"~10 s spin" },
        { title:"Set up the reaction",  text:"To the 10 µL denatured sample add 2 µL of 10X GlycoBuffer 2, 2 µL of 10% Triton X-100 (or NP-40), and 6 µL water for a 20 µL reaction.", meta:"20 µL total" },
        { title:"Add enzyme",           text:"Add 1–5 µL PNGase F and mix gently by pipetting — do not vortex.", meta:"" },
        { title:"Incubate",             text:"Incubate to release N-linked glycans. Extend the time for resistant substrates.", meta:"37 °C · 1 h" }
      ]
    }
};

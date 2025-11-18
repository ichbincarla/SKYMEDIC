import { ClinicalData } from '../types';

export const clinicalData: ClinicalData = {
  melasma: {
    name: "Melasma Treatment",
    color: "#059669",
    icon: "palette",
    wavelength: "630nm + 530nm (Red + Green)",
    studyDetails: {
      source: "Rivera Z, Rivera I, Lugo DA, Hagel I, Ollarves V. Aesthetic Medicine 2024; Vol. 10, N. 3: e2024022",
      evidenceLevel: "Published Clinical Trial",
      location: "Caracas, Venezuela",
      patients: 28,
      gender: "Female (100%)",
      ageRange: "45.7 ± 8.6 years",
      phototypes: { 
        "Type III": "71%", 
        "Type IV": "15.5%", 
        "Type V": "13.5%" 
      },
      followUp: "6 weeks post-treatment",
      evaluationMethods: ["Wood's lamp", "VISIA system", "3D Digital Photography"]
    },
    clinicalFindings: {
      vascularAlterations: "86% of patients presented red areas (vascular component)",
      previousTreatments: "75% had prior treatment failures with relapses within 2 years",
      improvement: "100% of patients showed visible improvement"
    },
    outcomes: [
      { 
        parameter: "Red Areas (Vascularization)", 
        result: "Significant improvement", 
        pValue: "p = 0.01", 
        significance: "Statistically significant" 
      },
      { 
        parameter: "Pigmentation Homogeneity", 
        result: "Significant improvement", 
        pValue: "p = 0.004", 
        significance: "Highly significant" 
      },
      { 
        parameter: "UV Spots", 
        result: "Improvement observed", 
        pValue: "Measured by VISIA", 
        significance: "Positive outcome" 
      },
      { 
        parameter: "Brown Spots (Melasma)", 
        result: "Visible reduction", 
        pValue: "Measured by VISIA", 
        significance: "Positive outcome" 
      }
    ],
    protocol: {
      phase1: {
        name: "Medical Peeling",
        duration: "3 minutes",
        pH: "3.0",
        components: [
          "Glycolic Acid 7% - Keratolytic",
          "Kojic Acid 5% - Tyrosinase inhibitor",
          "Mandelic Acid 10% - Fibroblast stimulation",
          "Salicylic Acid 2% - Bactericidal",
          "Phytic Acid 10% - Keratolytic & depigmenting",
          "Tranexamic Acid 5% - Tyrosinase inhibitor"
        ]
      },
      phase2: {
        name: "Photodynamic Serum",
        duration: "10 minutes incubation",
        components: [
          "Hyaluronic Acid HW 0.5% - Superficial hydration",
          "Hyaluronic Acid LW 0.3% - Deep hydration",
          "Colloidal Gold 2% - Photosensitizer",
          "Nicotinamide 1% - Antioxidant/Tyrosinase inhibitor",
          "Albatin 0.1% - Tyrosinase inhibitor",
          "Melanostatine 4% - Tyrosinase blocker",
          "Tyrostat 2% - Melanogenesis blocker",
          "Tranexamic Acid 2% - Tyrosinase inhibitor",
          "Luminia Granatum 1% - Antioxidant/Anti-inflammatory"
        ]
      },
      phase3: {
        name: "HDD Light Application (FOTOAGE)",
        wavelength: "530 ± 10nm (Green)",
        duration: "15 minutes",
        frequency: "73Hz (Nogier Frequency)",
        energy: "13.75 J/cm²"
      },
      phase4: {
        name: "Depigmenting Mask",
        duration: "30 min - 8 hours",
        components: [
          "Azelaic Acid 15%", "Ferulic Acid 5%", "Kojic Acid 5%", "Salicylic Acid 2%",
          "Phytic Acid 1%", "Arbutin 5%", "Albatin 0.1%", "Kopcinol 2%",
          "Melanostatine 4%", "Tyrostat 2%", "Tranexamic Acid 5%",
          "Turmeric Zen 2%", "Arabian Cotton 2%", "Luminia Granatum 1%"
        ]
      },
      homeCare: {
        name: "Home Treatment (1 month)",
        products: ["Depigmenting Serum 2x daily", "SPF 50+ every 3 hours"]
      }
    },
    mechanismOfAction: {
      photodynamic: "Colloidal gold nanoparticles (<100kDa) activated by green light (530nm) generate reactive oxygen species (ROS) and thermal energy via photoluminescence",
      melanogenesis: "Multiple tyrosinase inhibitors block melanin formation at different pathway stages",
      vascular: "Green light photobiomodulation reduces inflammation-induced angiogenesis",
      penetration: "Gold nanoparticles facilitate deeper penetration without triggering immune response"
    },
    evidenceBase: {
      "Clinical Trial Results": [
        "28 female patients, Fitzpatrick III-V, age 45.7 ± 8.6 years",
        "100% showed visible improvement in melasma lesions",
        "86% had vascular alterations (red areas)",
        "75% had previous treatment failures",
        "Red areas: p = 0.01 (significant)",
        "Pigmentation homogeneity: p = 0.004 (highly significant)"
      ]
    },
    safetyProfile: {
      adverseEvents: "No inflammatory complications reported",
      patientComfort: "No pain or significant discomfort",
      downtime: "Minimal to none",
      suitability: "All phototypes (III-V tested)"
    },
    conclusions: [
      "Photobiodynamic therapy demonstrated significant efficacy in melasma treatment",
      "Dual action: reduction of hyperpigmentation AND vascular component",
      "Superior safety profile (no ALA/MAL-related inflammation)",
      "Effective in recalcitrant cases (75% with previous failures)",
      "100% improvement with statistical significance (p<0.01)"
    ]
  },
  
  wrinkles: {
    name: "Anti-Aging & Rejuvenation",
    color: "#DC2626",
    icon: "sparkles",
    wavelength: "630nm ± 10nm (Red)",
    studyDetails: {
      source: "Matrixyl Synthe'6 ingredient studies - CASES documented in FOTOAGE-SKINOX presentation",
      evidenceLevel: "Ingredient clinical cases - In vitro, Ex vivo, and Clinical cases with before/after results",
      reference: "https://d1gm0mynlzh1bh.cloudfront.net/docs/0505/MATRIXYL-SYNTHE%25276%2BDATA.pdf"
    },
    outcomes: [
      { 
        parameter: "Collagen I Synthesis (in vitro)", 
        result: "+105% in fibroblasts", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "Collagen III Synthesis (in vitro)", 
        result: "+104% in fibroblasts", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "Collagen IV Synthesis (in vitro)", 
        result: "+42% in fibroblasts", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "HSP47 Protein (in vitro)", 
        result: "+123% - ensures collagen quality", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "Fibronectin (in vitro)", 
        result: "+59% in fibroblasts", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "Hyaluronic Acid (in vitro)", 
        result: "+174% in keratinocytes", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "Laminin-5 (in vitro)", 
        result: "+75% in keratinocytes", 
        pValue: "p < 0.01", 
        significance: "Matrixyl study" 
      },
      { 
        parameter: "LED Enhancement (ex vivo)", 
        result: "+12% with LED vs. without", 
        pValue: "p < 0.03", 
        significance: "Ex vivo on skin explants" 
      }
    ],
    clinicalCases: [
      {
        area: "Forehead Wrinkles",
        results: [
          "Lifting effect: +28%/T0, p<0.05 to +77%",
          "Wrinkle volume: -31%/T0, p=0.055 to -100%",
          "Maximum wrinkle depth: -16.3%/T0, p<0.05 to -62%"
        ]
      },
      {
        area: "Eye Contour",
        results: [
          "Lifting effect: +12.6%/placebo, p<0.05",
          "Wrinkle volume: -21.1%/placebo, p<0.05"
        ]
      },
      {
        timeline: "Before and After 2 months",
        note: "Visual results documented in presentation"
      }
    ],
    protocol: {
      phase1: {
        name: "Rejuvenation Peeling",
        duration: "3 minutes",
        pH: "2.0-3.0",
        components: [
          "Glycolic Acid 20% - Keratolytic",
          "Ferulic Acid 3% - Antioxidant/Keratolytic",
          "Mandelic Acid 10% - Fibroblast stimulation",
          "Lactic Acid 4.5% - Hydration/Fibroblast stimulation",
          "Salicylic Acid 2% - Bactericidal",
          "Citric Acid 1% - Depigmenting",
          "Kojic Acid 1% - Tyrosinase inhibitor"
        ]
      },
      phase2: {
        name: "Anti-Aging Photodynamic Serum",
        duration: "10-20 minutes incubation in darkness",
        components: [
          "Hyaluronic Acid HW 0.5% - Superficial hydration (1,000kDa - Flash effect)",
          "Hyaluronic Acid LW 0.4% - Deep hydration (100-300kDa - Plumping effect)",
          "Colloidal Gold 2% - Photosensitizer (<100kDa penetration)",
          "ALA 0.1% - Activates HSP70, generates Porphyrin IX",
          "Matrixyl Synthe'6 2% - Collagen synthesis (Palmitoyl-Lysyl-Dioxymethionyl-Lysine)",
          "Argirelox 10% - Neuromuscular relaxation (reversible tensor effect)",
          "Centella Reversa 3% - Phytopeptide anti-aging activator"
        ]
      },
      phase3: {
        name: "Red LED Therapy (FOTOAGE)",
        wavelength: "630 ± 10nm (Red)",
        duration: "15 minutes",
        frequency: "73Hz (Nogier Frequency)",
        energy: "16.75 J/cm²"
      },
      homeCare: {
        name: "Home Treatment (1 month)",
        products: [
          "Hyalurox Serum 2x daily: Gold 0.075%, HA LW 0.1%, Matrixyl 2%, Nicotinamide 1%, Argirelox 10%, Crosslinked HA 2%, Ascorbyl Glucoside 2%, Turmeric Zen 2%, Centella Reversa 2%, Arabian Cotton 2%",
          "Fotoskinox SPF 50+ every 3 hours"
        ]
      }
    },
    mechanismOfAction: {
      thermal: "ALA generates HSP70 heat shock proteins upon 630nm activation",
      photobiomodulation: "Red light at 73Hz stimulates fibroblast activity and collagen synthesis",
      peptides: "Matrixyl acts as matrikin, signaling ECM regeneration",
      neuromuscular: "Argirelox provides reversible muscle relaxation via SNARE complex competition"
    },
    evidenceBase: {
      "Matrixyl In Vitro Studies": [
        "Collagen I: +105% (p<0.01)",
        "Collagen III: +104% (p<0.01)",
        "Collagen IV: +42% (p<0.01)",
        "HSP47: +123% (p<0.01)",
        "Fibronectin: +59% (p<0.01)",
        "HA: +174% in keratinocytes (p<0.01)",
        "Laminin-5: +75% in keratinocytes (p<0.01)"
      ],
      "Ex Vivo LED Study": [
        "6 skin explants with experimental UVA/UVB aging",
        "LED 600-650nm, 10 min continuous, 8 sessions/12 days",
        "2% Matrixyl cream twice daily",
        "+12% collagen formation with LED vs. without (p<0.03)"
      ],
      "Clinical Cases Documented": [
        "Forehead: Lifting +28-77% (p<0.05), Wrinkle volume -31% to -100% (p=0.055), Depth -16.3% to -62% (p<0.05)",
        "Eye contour: Lifting +12.6%/placebo (p<0.05), Volume -21.1%/placebo (p<0.05)",
        "Before/After 2 months results shown in presentation"
      ]
    },
    safetyProfile: {
      note: "Based on ingredient studies and documented cases"
    },
    conclusions: [
      "Matrixyl Synthe'6 shows significant in vitro efficacy on multiple ECM components",
      "Clinical cases demonstrate lifting effects +28-77% and wrinkle reduction up to 100%",
      "LED enhancement documented: +12% collagen formation (p<0.03)",
      "Dual mechanism: collagen synthesis (Matrixyl) + neuromuscular relaxation (Argirelox)",
      "Before/after documentation at 2 months shows visible results"
    ]
  },

  rosacea: {
    name: "Rosacea & Redness",
    color: "#F59E0B",
    icon: "flame",
    wavelength: "630nm + 590nm (Red + Yellow)",
    studyDetails: {
      source: "Coralline P (Corallina officinalis) ingredient studies - documented in FOTOAGE-SKINOX presentation",
      evidenceLevel: "Ingredient studies with clinical application data (28-day study)",
      studyType: "In vitro studies + skin thermal conductivity measurements"
    },
    outcomes: [
      {
        parameter: "Cellular Respiration Efficiency",
        result: "10x greater than CaCl₂",
        pValue: "In vitro on human fibroblasts",
        significance: "Comparative ingredient study"
      },
      {
        parameter: "Calcium Penetration (Fluorescence)",
        result: "Higher and earlier calcium flash vs. CaCl₂",
        pValue: "Calcium-sensitive fluorescent probe",
        significance: "Cellular uptake study"
      },
      {
        parameter: "Skin Microcirculation (28-day study)",
        result: "Decreases via vasoconstriction",
        pValue: "Thermal conductivity measurement",
        significance: "Clinical application - Coralline 2.5% daily x 28 days"
      },
      {
        parameter: "Skin Redness",
        result: "Visible reduction",
        pValue: "28-day daily application study",
        significance: "Clinical outcome"
      }
    ],
    clinicalStudy: {
      ingredient: "Concentre Coralline 2.5%",
      duration: "Daily application during 28 days",
      measurement: "Skin thermal conductivity",
      result: "Decreases skin microcirculation (Vasoconstriction), and therefore, skin redness"
    },
    protocol: {
      phase1: {
        name: "Calming Peeling",
        duration: "3 minutes",
        pH: "1.7-2.7",
        components: [
          "Azelaic Acid 15% - Anti-inflammatory/Keratolytic",
          "Mandelic Acid 5% - Gentle exfoliation",
          "Phytic Acid 5% - Antioxidant/Keratolytic",
          "Lactic Acid 5% - Hydration/Tyrosinase inhibition"
        ]
      },
      phase2: {
        name: "Vascular Modulation Photodynamic Serum",
        duration: "10 minutes incubation",
        components: [
          "Hyaluronic Acid HW 0.5% - Superficial hydration",
          "Hyaluronic Acid LW 0.3% - Deep hydration",
          "Colloidal Gold 0.2% - Photosensitizer",
          "Melatonin 0.01% - Cell activation/Resilience",
          "Coralline P 3% - Calcium-peptide complex from Corallina officinalis",
          "Azeloglycine 5% - Bactericide/Hydration (more stable than azelaic acid)",
          "Arabian Cotton 2% - Antioxidant/Soothing"
        ]
      },
      phase3: {
        name: "Yellow LED Therapy (FOTOAGE)",
        wavelength: "590 ± 10nm (Yellow)",
        duration: "15 minutes",
        frequency: "73Hz (Nogier Frequency)",
        energy: "25.29 J/cm²"
      },
      homeCare: {
        name: "Home Treatment (1 month)",
        products: [
          "Redness Home Care Serum 2x daily: HA LW 0.5%, Crosslinked HA 2%, Melatonin 0.01%, Coralline P 3%, Azeloglycine 5%, Arabian Cotton 2%",
          "Fotoskinox SPF 50+ 2x daily"
        ]
      }
    },
    mechanismOfAction: {
      vascular: "Yellow light (590nm) produces vasoconstriction, reducing visible redness",
      oxygenation: "Coralline peptide-calcium complex improves mitochondrial respiration efficiency",
      inflammation: "Improved cellular O₂ reduces compensatory vasodilation",
      rosacea: "Adequate cellular oxygenation prevents microcirculation hyperactivity"
    },
    evidenceBase: {
      "Coralline P In Vitro Studies": [
        "Aqueous extract of Corallina officinalis with peptide carrier for calcium",
        "Stimulates cellular respiration 10x more effectively than CaCl₂",
        "Measurement: O₂ consumption in human fibroblast culture",
        "Calcium penetration: Higher and earlier fluorescence intensity vs. CaCl₂",
        "Peptide carrier enables immediate intracellular calcium availability"
      ],
      "Coralline P Clinical Application (28-day study)": [
        "Concentre Coralline 2.5%",
        "Daily application during 28 days",
        "Measurement: Skin thermal conductivity",
        "Result: Decreases skin microcirculation (Vasoconstriction)",
        "Outcome: Reduces skin redness"
      ],
      "Coralline Mechanism": [
        "Calcium essential for mitochondrial respiration",
        "Improved cellular respiration → cells need less O₂ from circulation",
        "Decreased O₂ demand prevents compensatory vasodilation",
        "Exerts vasoconstrictor activity on blood vessels",
        "Addresses root cause: cellular oxygen dysregulation"
      ],
      "Azeloglycine Studies": [
        "More stable than azelaic acid alone",
        "Efficacy test: Inhibits IL-1α and pro-inflammatory cytokines",
        "Depigmenting efficacy evaluation",
        "Sebometry evaluation",
        "Hydration and elasticity assessment",
        "VEGF inhibition",
        "Tyrosinase inhibition",
        "Provides: Brightness, hydration, elasticity, tone unification",
        "Suitable for phototypes II-IV"
      ]
    },
    safetyProfile: {
      note: "Based on 28-day application study and ingredient safety data"
    },
    conclusions: [
      "Coralline P demonstrates 10x greater cellular respiration efficiency vs. standard calcium (in vitro)",
      "28-day study shows measurable reduction in skin microcirculation via vasoconstriction",
      "Clinical outcome: Visible reduction in skin redness after 28 days daily application",
      "Mechanism addresses root cause: cellular oxygenation optimization",
      "Dual approach: cellular metabolism normalization (Coralline) + vascular constriction (yellow light)",
      "Peptide carrier technology enables superior calcium bioavailability"
    ]
  },

  acne: {
    name: "Acne & Blemish Treatment",
    color: "#2563EB",
    icon: "alert",
    wavelength: "630nm + 425nm (Red + Blue)",
    studyDetails: {
      source: "Protocol based on blue light PDT principles with ingredient mechanism documentation",
      evidenceLevel: "Protocol documentation with ingredient mechanism studies (no clinical trial data)",
      note: "STUDIES sections in presentation document ingredient mechanisms (Turmeria Zen, Quora Noni) but no clinical outcome data"
    },
    protocol: {
      phase1: {
        name: "Antibacterial Peeling",
        duration: "3 minutes",
        pH: "2.0-3.0",
        components: [
          "Azelaic Acid 10% - Bactericide",
          "Mandelic Acid 10% - Fibroblast stimulation",
          "Salicylic Acid 10% - Bactericide/Keratolytic"
        ]
      },
      phase2: {
        name: "Photodynamic Bactericidal Serum",
        duration: "10 minutes incubation in darkness",
        components: [
          "Hyaluronic Acid HW 0.3% - Superficial hydration",
          "Hyaluronic Acid LW 0.5% - Deep hydration",
          "Tepezcohuite Extract 2% - Antibacterial/Regenerative (trace minerals)",
          "ALA 0.2% - Photosensitizer targeting bacterial porphyrins",
          "Turmeric Zen 3% - Anti-inflammatory/Regenerating",
          "Quora Noni 2% - Inhibits bacterial communication (quorum sensing)"
        ]
      },
      phase3: {
        name: "Blue LED Therapy (FOTOAGE)",
        wavelength: "425 ± 10nm (Blue)",
        duration: "15 minutes",
        frequency: "584Hz (Nogier B Frequency)",
        energy: "22.84 J/cm²"
      },
      homeCare: {
        name: "Home Treatment (1 month)",
        products: [
          "Cleansing Soap 2x daily: Turmeric Zen 0.5%, Quora Noni 0.5%, Salicylic Acid 0.5%",
          "Blemish Serum 2x daily: Tepezcohuite 5%, Cytobiol Bardane 1%, Hyalosome EG-10 2%, Turmeric Zen 2%, Quora Noni 2%"
        ]
      }
    },
    mechanismOfAction: {
      photodynamic: "Blue light (425nm) activates bacterial porphyrins, converting ³O₂ to ¹O₂",
      bactericidal: "Singlet oxygen destroys P. acnes mitochondria",
      selectivity: "Porphyrins preferentially accumulate in bacteria vs. normal cells",
      regeneration: "Anti-inflammatory agents promote healing post-bacterial elimination",
      quorumSensing: "Quora Noni disrupts bacterial communication"
    },
    evidenceBase: {
      "Blue Light PDT Mechanism": [
        "425nm targets P. acnes bacteria",
        "Bacteria contain high porphyrin concentrations",
        "ALA 0.2% enhances bacterial porphyrin production",
        "Porphyrin activation: singlet → triplet state transition",
        "Converts ³O₂ to highly reactive ¹O₂",
        "Selective bacterial mitochondria destruction"
      ],
      "Ingredient Documentation": [
        "Turmeric Zen: Anti-inflammatory and regenerating properties",
        "Quora Noni: Inhibits bacterial quorum sensing (macrobiotic communication)",
        "Tepezcohuite: Trace minerals, antibacterial and regenerative",
        "Azelaic Acid: Bactericidal and keratolytic",
        "NOTE: Presentation shows 'STUDIES: FOTOAGE - SKIN OX' sections but contains only ingredient mechanism descriptions, not clinical outcome data"
      ]
    },
    safetyProfile: {
      note: "No published clinical trial safety data available"
    },
    conclusions: [
      "Protocol based on established blue light PDT principles",
      "Mechanism well-characterized: selective bacterial porphyrin activation",
      "ALA enhancement increases bacterial porphyrin for improved targeting",
      "Selectivity via preferential porphyrin accumulation in bacteria",
      "Combined: photodynamic elimination + anti-inflammatory regeneration",
      "IMPORTANT: No clinical trial outcome data available in documentation"
    ]
  }
};
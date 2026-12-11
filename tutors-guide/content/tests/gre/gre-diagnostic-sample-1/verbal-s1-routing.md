---
sectionId: "gre-s1-v1"
sectionTitle: "Verbal Reasoning - Section 1 (Routing)"
sectionOrder: 1
timeLimit: 480
questions:
  - id: "gre-s1-v1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Text Completion"
    skill: "Single Blank"
    difficulty: "Easy"
    prompt: |
      Select the single best answer choice to complete the sentence.

      Far from being the ______ figure that contemporary political cartoons often depicted, the nineteenth-century diplomat was, according to newly released private correspondence, remarkably willing to compromise when negotiations stalled.
    explanation: |
      *"Far from being"* sets up a direct contrast with *"remarkably willing to compromise,"* requiring **intransigent** (stubbornly refusing to compromise).
    options:
      - id: "A"
        text: "conciliatory"
      - id: "B"
        text: "intransigent"
      - id: "C"
        text: "mercurial"
      - id: "D"
        text: "diffident"
      - id: "E"
        text: "garrulous"

  - id: "gre-s1-v1-q2"
    questionNumber: 2
    questionType: "TC_MULTI"
    layout: "single"
    correctAnswer: ["A", "E"]
    domain: "Text Completion"
    skill: "Double Blank"
    difficulty: "Medium"
    prompt: |
      For each blank, select one entry from the corresponding column of choices. Fill all blanks in the way that best completes the text.

      Because early seismographs were extraordinarily sensitive to ambient vibrations from passing wagons and ocean surf, nineteenth-century geophysicists initially struggled to **(i)** ______ genuine tectonic tremors from background noise, a limitation that led many skeptics to **(ii)** ______ the instruments' practical utility.
    explanation: |
      Geophysicists struggled to separate (**disentangle**) real tremors from ambient noise, causing skeptics to belittle (**disparage**) the instruments' usefulness.
    blankGroups:
      - blankIndex: 0
        label: "Blank (i)"
        options:
          - id: "A"
            text: "disentangle"
          - id: "B"
            text: "exacerbate"
          - id: "C"
            text: "corroborate"
      - blankIndex: 1
        label: "Blank (ii)"
        options:
          - id: "D"
            text: "extol"
          - id: "E"
            text: "disparage"
          - id: "F"
            text: "obscure"

  - id: "gre-s1-v1-q3"
    questionNumber: 3
    questionType: "MS"
    layout: "single"
    minSelections: 2
    maxSelections: 2
    correctAnswer: ["A", "D"]
    domain: "Sentence Equivalence"
    skill: "Equivalent Meaning Pairs"
    difficulty: "Medium"
    prompt: |
      Select the **two** answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole **and** produce completed sentences that are alike in meaning.

      Although the committee's initial report was dismissed by industry insiders as hopelessly naive, subsequent regulatory failures proved that the panel's warnings had been remarkably ______.
    explanation: |
      *"Although"* contrasts being dismissed as naive with accurately foreseeing future regulatory failures (**prescient** and **far-sighted**).
    options:
      - id: "A"
        text: "prescient"
      - id: "B"
        text: "derivative"
      - id: "C"
        text: "fatuous"
      - id: "D"
        text: "far-sighted"
      - id: "E"
        text: "supercilious"
      - id: "F"
        text: "hackneyed"

  - id: "gre-s1-v1-q4"
    questionNumber: 4
    questionType: "MS"
    layout: "split"
    minSelections: 1
    correctAnswer: ["A", "C"]
    domain: "Reading Comprehension"
    skill: "Inference (Multi-Select)"
    difficulty: "Hard"
    stimulus: |
      **[S1]** Paleoclimatologists reconstructing mid-Holocene sea-surface temperatures in the tropical Pacific have long relied on the ratio of oxygen-18 to oxygen-16 ($\delta^{18}\text{O}$) preserved in fossilized coral skeletons. **[S2]** Traditionally, elevated $\delta^{18}\text{O}$ values in corals from that epoch were interpreted as straightforward evidence of cooler surface waters, because corals incorporate heavier oxygen isotopes more readily as water temperatures decline. **[S3]** However, this single-variable interpretation conflicts with magnesium-to-calcium ($\text{Mg/Ca}$) ratios measured in the very same coral specimens, which indicate that mid-Holocene tropical waters were at least as warm as modern averages. **[S4]** Resolving this discrepancy requires accounting for local seawater salinity, since evaporation preferentially removes lighter oxygen-16 isotopes and leaves behind isotope-enriched surface water even when temperatures remain high. **[S5]** Consequently, paleoclimate models that treat coral $\delta^{18}\text{O}$ solely as a thermal proxy risk mistaking arid, high-evaporation periods for episodes of regional cooling.
    prompt: |
      Consider each of the choices separately and select **all** that apply.

      Based on the passage, which of the following can be inferred about mid-Holocene tropical Pacific corals?
    explanation: |
      **Choices A and C are supported:** Sentences [S2] and [S4] establish that coral $\delta^{18}\text{O}$ responds to both temperature and evaporation-driven salinity, and [S5] notes that ignoring salinity can mistake warm, arid periods for cooling. Choice B makes an unsupported absolute claim that $\text{Mg/Ca}$ ratios are completely unaffected by salinity.
    options:
      - id: "A"
        text: "Their $\\delta^{18}\\text{O}$ values are influenced by both water temperature and local evaporation rates."
      - id: "B"
        text: "Their $\\text{Mg/Ca}$ ratios are unaffected by changes in seawater salinity."
      - id: "C"
        text: "Interpreting their $\\delta^{18}\\text{O}$ values without accounting for salinity can lead to an underestimation of past sea-surface temperatures."
---
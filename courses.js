// ─────────────────────────────────────────────────────────────────────────
// Course catalogue for Vertex Pharma Academy.
// Each course = modules (reading + "on the bench" application notes) + a quiz.
// This file is the single source of truth for course content — edit here to
// add/change courses, no other file needs to change.
// ─────────────────────────────────────────────────────────────────────────

export const courses = [
  {
    slug: "ai-in-drug-discovery",
    title: "AI in Drug Discovery",
    category: "AI & Machine Learning",
    level: "Foundation → Intermediate",
    minutes: 140,
    tagline: "How machine learning is compressing a 10-year pipeline into 2.",
    summary:
      "A practical tour of where AI actually sits in the discovery pipeline today — target ID, virtual screening, generative molecule design, and trial optimisation — with a bench-side view of what each model changes about your daily workflow.",
    modules: [
      {
        id: "aidd-1",
        title: "Where AI fits in the pipeline",
        content: `Drug discovery has five classic stages: target identification, hit discovery, lead optimisation, preclinical testing, and clinical trials. Historically each stage took months to years of manual, trial-and-error work.

AI doesn't replace any stage — it compresses the search space inside each one. A target identification team that used to manually mine 200 papers a week can now have a language model triage 5,000 papers and surface the 30 worth a human read. A screening chemist who tested 10,000 compounds physically can now have a model pre-rank 10 million virtual compounds and only synthesise the top 200.

**On the bench tomorrow:** if your team maintains an internal compound library or a literature-review backlog, the first AI win is almost never a fancy model — it's using a retrieval or summarisation tool to cut your reading/triage time before you touch anything wet-lab.`,
        onTheJob:
          "Use AI-assisted literature triage before starting a new target — sort papers by relevance before reading, don't replace reading.",
        quiz: [
          {
            q: "Which best describes AI's role across the drug discovery pipeline?",
            options: [
              "It replaces the need for wet-lab experiments entirely",
              "It narrows the search space so humans validate fewer, better candidates",
              "It is only useful in clinical trial paperwork",
              "It has no proven use before Phase III",
            ],
            answer: 1,
          },
          {
            q: "A screening chemist wants to cut down which compounds get physically synthesised. What's the AI-appropriate first step?",
            options: [
              "Synthesise all candidates, then use AI to summarise the results",
              "Skip synthesis and trust the model's prediction as final",
              "Use a virtual screening model to rank compounds before synthesis",
              "Ask AI to redesign the chemistry lab's floor plan",
            ],
            answer: 2,
          },
        ],
      },
      {
        id: "aidd-2",
        title: "Machine learning for target identification",
        content: `Target identification asks: which protein, gene, or pathway should we intervene on to treat this disease? ML models here typically work on two kinds of data — omics data (genomics, proteomics, transcriptomics) and biomedical literature/knowledge graphs.

A knowledge-graph model links "gene A is overexpressed in disease B, and gene A interacts with protein C" across thousands of papers, surfacing non-obvious targets a single researcher would take years to connect by hand.

**Common failure mode:** treating a model's target ranking as ground truth. These models surface *candidates worth validating*, not answers. Every AI-suggested target still needs orthogonal wet-lab confirmation (e.g., CRISPR knockdown, expression assays) before it enters a program.

**On the bench tomorrow:** if your team gets an AI-generated target shortlist, the correct next step is always designing a validation experiment — not moving straight to lead optimisation.`,
        onTheJob:
          "Treat AI target shortlists as a hypothesis-generation step; always pair with an orthogonal validation assay before committing resources.",
        quiz: [
          {
            q: "What kind of data do target-identification ML models most often combine?",
            options: [
              "Only clinical trial enrollment numbers",
              "Omics data and biomedical literature/knowledge graphs",
              "Marketing survey data",
              "Manufacturing line throughput data",
            ],
            answer: 1,
          },
          {
            q: "An AI model ranks Gene X as the top target. What should happen next?",
            options: [
              "Move directly into lead optimisation",
              "Publish the target as validated",
              "Design a wet-lab validation experiment (e.g. knockdown assay)",
              "Discard all other candidates permanently",
            ],
            answer: 2,
          },
        ],
      },
      {
        id: "aidd-3",
        title: "Generative models for molecule design",
        content: `Generative chemistry models (e.g. variational autoencoders, diffusion models, graph-based generators) propose entirely new molecular structures optimised for target properties — binding affinity, solubility, low toxicity — rather than searching an existing library.

Think of it as the difference between browsing a catalogue (virtual screening) and asking a designer to sketch something new that fits a brief (generative design). The "brief" is a set of property constraints your team defines: molecular weight range, predicted binding score, synthesizability score.

**Key caveat:** a generated molecule that looks perfect on paper may be extremely hard or impossible to synthesise. Modern pipelines pair generative models with a synthesizability score (e.g. SAScore) so chemists aren't handed unmakeable structures.

**On the bench tomorrow:** when reviewing AI-generated candidate structures, always check the synthesizability score alongside the predicted activity score — a high-activity, low-synthesizability molecule is a dead end, not a shortcut.`,
        onTheJob:
          "When screening generative-model output, filter by synthesizability score first, then rank by predicted activity — not the other way round.",
        quiz: [
          {
            q: "How does generative molecule design differ from virtual screening?",
            options: [
              "Generative design searches an existing compound library; screening invents new molecules",
              "Generative design proposes novel structures; screening ranks an existing library",
              "They are identical techniques with different names",
              "Generative design is only used after Phase I trials",
            ],
            answer: 1,
          },
          {
            q: "A generative model outputs a molecule with excellent predicted binding but a very poor synthesizability score. What's the right move?",
            options: [
              "Prioritise it immediately for synthesis",
              "Ignore synthesizability — activity is all that matters",
              "Treat it as low-priority until a more synthesizable analogue is found",
              "Approve it for clinical trials",
            ],
            answer: 2,
          },
        ],
      },
      {
        id: "aidd-4",
        title: "AI in clinical trial design & monitoring",
        content: `Beyond the lab bench, AI supports trials in three concrete ways: (1) patient cohort identification — matching electronic health records against trial eligibility criteria far faster than manual chart review, (2) predicting patient dropout risk so site teams can intervene early, and (3) anomaly detection in safety/adverse-event data streams.

None of these replace a clinical safety officer's judgment — they route attention. A dropout-risk model doesn't decide who leaves a trial; it flags which patients a coordinator should proactively call this week.

**On the bench tomorrow:** if you work adjacent to trial operations, the useful question to ask an AI vendor demo is not "can it predict X?" but "what does a coordinator do differently on a Tuesday because of this prediction?" If there's no clear workflow answer, the tool isn't ready to deploy.`,
        onTheJob:
          "Evaluate any clinical AI tool by the concrete action it changes for a coordinator or safety officer that week — not just its predictive accuracy.",
        quiz: [
          {
            q: "What is a realistic, current use of AI in clinical trial operations?",
            options: [
              "Fully automating adverse-event decision-making without human review",
              "Flagging patients at higher dropout risk so coordinators can follow up",
              "Replacing informed consent procedures",
              "Setting drug dosages without physician input",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "aidd-5",
        title: "Ethics, bias, and regulatory considerations",
        content: `AI models trained on historical pharma data inherit historical bias — e.g. underrepresentation of certain demographics in genomics datasets can make a target-ID model less reliable for those populations. Regulators (FDA, EMA) increasingly expect documented model validation, not just accuracy metrics.

Three things every pharma AI user should be able to answer about a model they rely on: what data it was trained on, what its known limitations/failure modes are, and who is accountable when it's wrong. If you can't answer these three, treat the model's output as a rough draft, not a decision.

**On the bench tomorrow:** keep a simple log (even a shared spreadsheet) of which AI tools you used to inform a decision and what human validation followed. This is exactly the kind of audit trail regulators and internal QA will ask for.`,
        onTheJob:
          "Log which AI tool informed a decision and what human validation step followed — build the audit trail as you go, not after the fact.",
        quiz: [
          {
            q: "Why might an AI target-identification model underperform for certain patient populations?",
            options: [
              "AI models are immune to data bias",
              "Training data may underrepresent those populations, embedding historical bias",
              "Regulators require this outcome",
              "It only affects marketing models, not scientific ones",
            ],
            answer: 1,
          },
          {
            q: "What should you be able to state about any AI model you rely on for a real decision?",
            options: [
              "Its training data, known limitations, and who is accountable if it's wrong",
              "Only its licensing cost",
              "The name of the engineer who built it",
              "Nothing — trust the vendor's marketing claims",
            ],
            answer: 0,
          },
        ],
      },
    ],
  },

  {
    slug: "python-for-drug-discovery",
    title: "Python for Drug Discovery",
    category: "Programming",
    level: "Foundation → Intermediate",
    minutes: 160,
    tagline: "The Python you actually need at the bench — not a CS degree.",
    summary:
      "Python fundamentals taught through real pharma tasks: cleaning assay data, plotting dose-response curves, and using RDKit to handle molecular structures — so every exercise mirrors something you'll do this month.",
    modules: [
      {
        id: "pydd-1",
        title: "Python fundamentals, refreshed for lab data",
        content: `You don't need to become a software engineer to get enormous value from Python — you need enough to stop re-typing the same Excel steps every week.

Core building blocks worth knowing cold: variables, lists, dictionaries, for-loops, and functions. In a pharma context, a "list" is usually a column of sample IDs; a "dictionary" is usually a lookup table (e.g. {"sample_01": 0.42, "sample_02": 0.51} mapping sample IDs to absorbance readings).

\`\`\`python
readings = {"sample_01": 0.42, "sample_02": 0.51, "sample_03": 0.39}
average = sum(readings.values()) / len(readings)
print(f"Average absorbance: {average:.2f}")
\`\`\`

**On the bench tomorrow:** the very first automation win for most lab scientists is a script that reads a plate-reader export and computes summary stats — something you'll otherwise redo by hand every single run.`,
        onTheJob:
          "Write one script that reads your instrument's export file and prints summary stats — even 10 lines saves hours over a year of repeated runs.",
        quiz: [
          {
            q: "In a lab context, what does a Python dictionary most naturally represent?",
            options: [
              "A single number",
              "A lookup table, like sample ID mapped to a reading",
              "An image file",
              "A hardware driver",
            ],
            answer: 1,
          },
          {
            q: "What is the main day-to-day benefit of a basic 10-line automation script for a bench scientist?",
            options: [
              "It replaces the need for lab notebooks",
              "It saves repeated manual work across many experimental runs",
              "It automatically passes regulatory audits",
              "It eliminates the need for a plate reader",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "pydd-2",
        title: "pandas for assay & experiment data",
        content: `pandas is the library that turns Python into "Excel with superpowers." A DataFrame is a table — rows are samples, columns are measurements — and once your data is in one, filtering, grouping, and computing statistics across thousands of rows takes one line instead of a hundred clicks.

\`\`\`python
import pandas as pd

df = pd.read_csv("assay_results.csv")
# Flag any well with signal below the detection threshold
df["flag_low_signal"] = df["signal"] < 0.05
# Average signal per compound, across replicate wells
summary = df.groupby("compound_id")["signal"].mean()
\`\`\`

**On the bench tomorrow:** any task that involves "average my replicates" or "find all wells that failed QC" is a two-line pandas operation once your data is in a CSV — no more manual filtering in a spreadsheet with 5,000 rows.`,
        onTheJob:
          "Export instrument data to CSV and use pandas groupby to compute per-compound averages instead of manual spreadsheet filtering.",
        quiz: [
          {
            q: "What is a pandas DataFrame best thought of as?",
            options: [
              "A single image file",
              "A table of rows and columns, like a spreadsheet",
              "A password manager",
              "A 3D molecular viewer",
            ],
            answer: 1,
          },
          {
            q: "Which pandas operation would you use to get the average signal per compound across replicate wells?",
            options: [
              "df.delete()",
              "df.groupby('compound_id')['signal'].mean()",
              "df.plot()",
              "df.encrypt()",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "pydd-3",
        title: "RDKit: handling molecules in code",
        content: `RDKit is the standard open-source cheminformatics library. It lets you represent molecules as SMILES strings (a compact text format for chemical structure) and compute properties — molecular weight, LogP, number of rotatable bonds — directly in code.

\`\`\`python
from rdkit import Chem
from rdkit.Chem import Descriptors

mol = Chem.MolFromSmiles("CC(=O)OC1=CC=CC=C1C(=O)O")  # aspirin
print(Descriptors.MolWt(mol))       # molecular weight
print(Descriptors.MolLogP(mol))     # predicted lipophilicity
\`\`\`

**On the bench tomorrow:** if you maintain a compound list in a spreadsheet with a SMILES column, RDKit can compute Lipinski "Rule of Five" properties for your entire list in seconds — a check that otherwise takes a manual property lookup per molecule.`,
        onTheJob:
          "Run a batch RDKit script over your compound spreadsheet's SMILES column to auto-flag Lipinski Rule-of-Five violations before synthesis requests.",
        quiz: [
          {
            q: "What is a SMILES string?",
            options: [
              "A statistical significance test",
              "A compact text representation of a molecule's structure",
              "A type of lab equipment",
              "A file format for images only",
            ],
            answer: 1,
          },
          {
            q: "What is RDKit primarily used for?",
            options: [
              "Managing employee schedules",
              "Computing molecular properties and structures in code",
              "Running clinical trial statistics only",
              "Encrypting lab data",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "pydd-4",
        title: "Plotting dose-response and QC data",
        content: `A picture of your data catches problems a table hides. Matplotlib (and the friendlier seaborn wrapper) turns a dataframe into a dose-response curve, a QC control chart, or a histogram of replicate variance in a few lines.

\`\`\`python
import matplotlib.pyplot as plt

plt.plot(doses, responses, marker="o")
plt.xscale("log")
plt.xlabel("Dose (log scale)")
plt.ylabel("Response (%)")
plt.title("Dose-response curve")
plt.savefig("dose_response.png")
\`\`\`

**On the bench tomorrow:** plotting your QC control samples over time (a "run chart") makes instrument drift visible weeks before it would show up as a failed validation — this is one of the highest-value five-minute habits a script can give you.`,
        onTheJob:
          "Plot QC control samples as a run chart over time to catch instrument drift before it causes a failed validation.",
        quiz: [
          {
            q: "Why plot dose-response data instead of only reading the summary table?",
            options: [
              "Plots are required by law for every dataset",
              "Visual patterns like drift or outliers are often invisible in raw tables",
              "Plots replace the need for statistics",
              "Tables cannot store dose data",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "pydd-5",
        title: "Automating routine reports",
        content: `Once you can read data, transform it, and plot it, the last piece is scheduling or triggering the script so a report builds itself. Even without full automation infrastructure, a single script that a technician runs at the end of each week — producing a formatted summary and chart — turns a half-day report task into a five-minute one.

**On the bench tomorrow:** identify the one report you dread writing most. It is very likely 80% the same steps every time — that repetition is exactly what a script should absorb, leaving you to review and interpret rather than reformat.`,
        onTheJob:
          "Pick your most repetitive weekly report and convert its formatting steps into a reusable script — review and interpret, don't reformat.",
        quiz: [
          {
            q: "What is the biggest practical win of automating a routine report with a script?",
            options: [
              "It eliminates the need for a scientist to review results",
              "It removes repetitive formatting work, freeing time for interpretation",
              "It is required by FDA regulation",
              "It makes the data more accurate automatically",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "cheminformatics-fundamentals",
    title: "Cheminformatics Fundamentals",
    category: "AI & Machine Learning",
    level: "Foundation",
    minutes: 90,
    tagline: "The bridge between chemistry and computation.",
    summary:
      "Molecular representations, similarity searching, QSAR modelling basics, and how structure connects to predicted activity — the vocabulary that makes every AI drug-discovery tool make sense.",
    modules: [
      {
        id: "chem-1",
        title: "Representing molecules for computers",
        content: `Computers can't "see" a molecule the way a chemist draws it — they need a text or graph encoding. The three most common: SMILES (compact text string), molecular fingerprints (a bit-vector encoding of substructures), and graph representations (atoms as nodes, bonds as edges) used by modern graph neural networks.

**On the bench tomorrow:** when a vendor tool asks for a "fingerprint radius" or "SMILES input," you now know exactly what data format it wants and can prepare your compound list accordingly.`,
        onTheJob:
          "Recognise SMILES vs fingerprint inputs so you can correctly prep compound lists for any cheminformatics tool your team adopts.",
        quiz: [
          {
            q: "Which is NOT a common way to represent a molecule for computational analysis?",
            options: ["SMILES string", "Molecular fingerprint", "Graph representation", "PDF scan of a hand drawing"],
            answer: 3,
          },
        ],
      },
      {
        id: "chem-2",
        title: "Similarity searching",
        content: `"Find me molecules like this one" is one of the most common cheminformatics tasks — used to expand a hit series or find backup compounds. Similarity is computed by comparing fingerprints using a metric like the Tanimoto coefficient (0 = no shared substructures, 1 = identical).

**On the bench tomorrow:** if a lead compound shows toxicity late in development, a similarity search against your internal library is the fastest way to identify backup candidates that share the desired activity but differ enough to avoid the same liability.`,
        onTheJob:
          "Run a similarity search against your compound library whenever a lead shows a late-stage liability, to surface backups quickly.",
        quiz: [
          {
            q: "What does a Tanimoto coefficient of 1 indicate?",
            options: ["No structural similarity", "Identical or highly overlapping structures", "A failed assay", "A regulatory violation"],
            answer: 1,
          },
        ],
      },
      {
        id: "chem-3",
        title: "QSAR: structure-activity relationships",
        content: `QSAR (Quantitative Structure-Activity Relationship) models predict a biological property — potency, toxicity, solubility — directly from molecular structure, trained on your team's historical assay data. They are only as good as the data they're trained on: a QSAR model trained on 50 compounds from one chemical series will not reliably predict activity for a very different scaffold.

**On the bench tomorrow:** before trusting a QSAR prediction for a new compound, check whether it falls within the "applicability domain" — i.e., is it chemically similar to the training set — or you're extrapolating into a blind spot.`,
        onTheJob:
          "Check a QSAR model's applicability domain before trusting its prediction on a structurally novel compound.",
        quiz: [
          {
            q: "Why might a QSAR model give an unreliable prediction for a new compound?",
            options: [
              "QSAR models never make mistakes",
              "The compound may fall outside the model's applicability domain (too different from training data)",
              "QSAR only works on proteins, never small molecules",
              "The compound must first be patented",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "bioinformatics-genomics-basics",
    title: "Bioinformatics & Genomics Basics",
    category: "AI & Machine Learning",
    level: "Foundation",
    minutes: 100,
    tagline: "Reading the genome as data, not just biology.",
    summary:
      "Sequence data formats, alignment basics, and how genomic and transcriptomic data feed target identification and biomarker discovery pipelines.",
    modules: [
      {
        id: "bio-1",
        title: "Sequence data 101",
        content: `Genomic data typically arrives in a few standard file formats: FASTA (raw sequences), FASTQ (sequences plus quality scores from sequencing machines), and VCF (variant calls — where a sample differs from a reference genome). Recognising these formats is the first step to working with any genomics pipeline or vendor tool.

**On the bench tomorrow:** if you receive a dataset and aren't sure what to do with a .fastq or .vcf file, you now know it's raw sequencing reads or variant calls respectively — this alone tells you which downstream tool it belongs to.`,
        onTheJob:
          "Identify incoming data files by extension (FASTA/FASTQ/VCF) to route them to the correct downstream analysis tool immediately.",
        quiz: [
          {
            q: "What does a VCF file typically contain?",
            options: [
              "Raw unprocessed sequencing reads",
              "Variant calls — differences between a sample and a reference genome",
              "Assay plate layouts",
              "Regulatory submission forms",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "bio-2",
        title: "From genes to targets",
        content: `Transcriptomic data (RNA expression levels) tells you which genes are active in disease tissue versus healthy tissue. A gene that's dramatically overexpressed in diseased tissue becomes a candidate biomarker or drug target — this is one of the main data sources feeding the target-ID stage covered in the AI in Drug Discovery course.

**On the bench tomorrow:** when reviewing an expression dataset, look for genes with both large fold-change AND statistical significance — a big fold-change with a poor p-value is noise, not a lead.`,
        onTheJob:
          "When screening expression data for target candidates, filter on both fold-change magnitude and statistical significance together.",
        quiz: [
          {
            q: "A gene shows a huge fold-change between diseased and healthy tissue but a poor (non-significant) p-value. What should you conclude?",
            options: [
              "It's automatically a strong target",
              "It's likely noise and needs more evidence before treating it as a lead",
              "It should be submitted to regulators immediately",
              "Fold-change alone is always sufficient evidence",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "data-science-for-pharma",
    title: "Data Science & Statistics for Pharma",
    category: "Data & Statistics",
    level: "Foundation → Intermediate",
    minutes: 120,
    tagline: "Statistics that make your experiments defensible.",
    summary:
      "Experimental design, p-values without the confusion, dose-response modelling, and the statistical thinking that stands up to internal QA and regulatory review.",
    modules: [
      {
        id: "stat-1",
        title: "Experimental design that survives scrutiny",
        content: `The most common statistical failure in pharma isn't a wrong formula — it's a poorly designed experiment that no formula can rescue. Before running any assay, ask: what's my control? How many replicates justify a real effect versus noise? Is there a confound (e.g., plate position, day-of-run) I haven't controlled for?

**On the bench tomorrow:** randomising sample position across a plate (instead of always running treatment in column 1-6 and control in 7-12) removes an entire class of confound before you ever touch statistics.`,
        onTheJob:
          "Randomise treatment/control positions on assay plates to eliminate positional confounds before any statistical analysis.",
        quiz: [
          {
            q: "What is the most common root cause of an indefensible experimental result?",
            options: [
              "Using the wrong statistical software",
              "Poor experimental design (e.g. confounds, no randomisation)",
              "Too many replicates",
              "Using Python instead of Excel",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "stat-2",
        title: "p-values and significance without the confusion",
        content: `A p-value answers one narrow question: assuming there's truly no effect, how likely is it we'd see data this extreme by chance? A small p-value (commonly <0.05) suggests the observed effect probably isn't random noise — it does NOT mean "there's a 95% chance the drug works," a very common misreading.

**On the bench tomorrow:** report effect size alongside p-value — a statistically significant but tiny effect (e.g., 1% improvement) may not be practically meaningful, even if p < 0.05.`,
        onTheJob:
          "Always report effect size next to p-value in results summaries so significance isn't confused with practical importance.",
        quiz: [
          {
            q: "Which is the correct interpretation of a p-value of 0.03?",
            options: [
              "There's a 97% chance the treatment works",
              "Assuming no true effect, data this extreme would occur about 3% of the time by chance",
              "The drug is definitely safe",
              "3% of patients responded",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "stat-3",
        title: "Dose-response modelling basics",
        content: `Most dose-response relationships follow an S-shaped (sigmoidal) curve, fit with a 4-parameter logistic model to extract IC50/EC50 — the dose producing half-maximal effect. Understanding this shape helps you sanity-check software output: a fitted curve that's linear or has no plateau usually means your dose range didn't bracket the actual response window.

**On the bench tomorrow:** if your IC50 fit looks unstable or your confidence interval is enormous, the fix is usually adding more dose points near the inflection, not changing the model.`,
        onTheJob:
          "When an IC50 fit is unstable, add more dose points near the curve's inflection region rather than switching statistical models.",
        quiz: [
          {
            q: "What does IC50 represent?",
            options: [
              "The dose that kills 50% of test animals",
              "The dose producing half-maximal effect/inhibition",
              "50% of the total compound library",
              "A regulatory approval threshold",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "regulatory-gxp-compliance",
    title: "Regulatory & GxP Compliance",
    category: "Compliance & Quality",
    level: "Foundation",
    minutes: 80,
    tagline: "GMP, GLP, GCP, and data integrity — the rules the whole industry runs on.",
    summary:
      "What GxP actually means day to day, the ALCOA+ data integrity principles, and how 21 CFR Part 11 shapes any digital record you touch.",
    modules: [
      {
        id: "gxp-1",
        title: "GMP, GLP, GCP — what's the difference?",
        content: `The "Good Practice" family of regulations covers different stages: GLP (Good Laboratory Practice) governs non-clinical safety studies, GMP (Good Manufacturing Practice) governs production and quality of the actual drug product, and GCP (Good Clinical Practice) governs the ethical and scientific conduct of clinical trials. Nearly everyone in a pharma company operates under at least one of these, whether or not their job title says "quality."

**On the bench tomorrow:** knowing which GxP regime governs your specific work tells you exactly which documentation standard applies to your notebook entries and data files.`,
        onTheJob:
          "Identify which GxP regime (GLP/GMP/GCP) governs your specific role so you apply the right documentation standard by default.",
        quiz: [
          {
            q: "Which regulation governs the ethical and scientific conduct of clinical trials?",
            options: ["GLP", "GMP", "GCP", "None of these apply to trials"],
            answer: 2,
          },
        ],
      },
      {
        id: "gxp-2",
        title: "ALCOA+ and data integrity",
        content: `ALCOA+ is the industry shorthand for what makes a data record trustworthy: Attributable, Legible, Contemporaneous, Original, Accurate — plus Complete, Consistent, Enduring, and Available. In practice this means: sign and date entries as you make them (not days later), never use pencil or erase entries, and never let a "corrected" spreadsheet cell silently overwrite the original value without an audit trail.

**On the bench tomorrow:** if you ever need to fix a data entry, strike through (don't erase), write the correction beside it, and initial/date the change — this single habit satisfies most ALCOA+ requirements at once.`,
        onTheJob:
          "Correct data entries by strike-through with initials and date rather than erasing — satisfies ALCOA+ in one habit.",
        quiz: [
          {
            q: "Under ALCOA+ principles, how should an incorrect data entry be corrected?",
            options: [
              "Erase it completely and rewrite",
              "Strike through, write the correction beside it, initial and date the change",
              "Delete the row from the spreadsheet",
              "Leave it uncorrected to preserve originality",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "gxp-3",
        title: "21 CFR Part 11: electronic records & signatures",
        content: `Any electronic record or e-signature used to support a regulated decision (lab results, batch records, trial data) falls under FDA's 21 CFR Part 11 — which requires audit trails, access controls, and validated systems. This is why your LMS, ELN, or LIMS login is tied to your individual identity rather than a shared password: an e-signature must be uniquely attributable to one person.

**On the bench tomorrow:** never share your login credentials for any system that stores regulated data, even "just for a minute" to help a colleague — it breaks the individual-attribution requirement that Part 11 exists to protect.`,
        onTheJob:
          "Never share login credentials for regulated systems — every e-signature must be traceable to exactly one individual.",
        quiz: [
          {
            q: "Why should you never share your login for a system that stores regulated (GxP) data?",
            options: [
              "It's only a company policy, not a legal requirement",
              "21 CFR Part 11 requires e-signatures/actions be attributable to one individual",
              "Shared logins are fine as long as IT approves",
              "It only matters for financial systems",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "data-privacy-in-pharma",
    title: "Data Privacy & Security in Pharma",
    category: "Compliance & Quality",
    level: "Foundation",
    minutes: 70,
    tagline: "Handling patient and trial data the way the law — and trust — requires.",
    summary:
      "HIPAA and GDPR basics for anyone touching patient-linked data, de-identification, and the everyday habits that prevent the most common data breaches.",
    modules: [
      {
        id: "priv-1",
        title: "HIPAA and GDPR — the essentials",
        content: `HIPAA (US) and GDPR (EU) both restrict how personally identifiable patient data can be collected, stored, and shared — but GDPR applies more broadly (any EU resident's data, regardless of your company's location) and gives individuals stronger rights to request deletion of their data. If your trials or data touch EU patients, GDPR obligations apply even if your company is US-based.

**On the bench tomorrow:** before exporting any dataset that includes patient identifiers to a shared drive or personal device, check whether it needs de-identification first — this is the single most common compliance gap.`,
        onTheJob:
          "Check whether any dataset with patient identifiers needs de-identification before it's exported or shared — the most common compliance gap.",
        quiz: [
          {
            q: "If a US-based company runs a trial that includes EU patients, which regulation applies?",
            options: [
              "Only HIPAA, since the company is US-based",
              "GDPR applies to the EU patients' data regardless of company location",
              "Neither applies until commercial launch",
              "Only local hospital policy applies",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "priv-2",
        title: "De-identification in practice",
        content: `De-identification means removing or masking direct identifiers (name, exact birthdate, address) so a dataset can't reasonably be traced back to an individual. A common mistake is removing the obvious fields (name) but leaving a combination of quasi-identifiers (zip code + birthdate + sex) that can still re-identify someone when cross-referenced with public data.

**On the bench tomorrow:** when preparing a dataset for a broader internal audience, check for quasi-identifier combinations, not just obvious name/ID fields.`,
        onTheJob:
          "Check combinations of quasi-identifiers (zip + birthdate + sex), not just removing obvious name fields, when de-identifying a dataset.",
        quiz: [
          {
            q: "What is a common mistake in de-identifying patient data?",
            options: [
              "Removing too many fields",
              "Leaving quasi-identifier combinations (e.g. zip+birthdate+sex) that can re-identify someone",
              "Using encryption at all",
              "Storing data on a validated system",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  {
    slug: "lab-safety-precautions",
    title: "Laboratory Safety & Precautions",
    category: "Safety",
    level: "Mandatory — All Staff",
    minutes: 100,
    tagline: "The course everyone takes, because everyone works around the same hazards.",
    summary:
      "PPE selection, chemical handling and storage, spill response, biosafety levels, and emergency protocols — the non-negotiables of a safe working environment.",
    modules: [
      {
        id: "safe-1",
        title: "Personal protective equipment (PPE)",
        content: `PPE is your last line of defence, not your first — engineering controls (fume hoods, biosafety cabinets) and safe procedures come first, PPE covers what those controls don't eliminate. Minimum standard lab PPE: closed-toe shoes, safety glasses/goggles, a lab coat, and gloves matched to the specific hazard (nitrile for most chemicals, but check compatibility for exotic solvents).

**Rule of thumb:** if you're not sure which glove material handles a given chemical, check the manufacturer's chemical compatibility chart before starting — different gloves fail against different solvents in minutes.

**On the bench tomorrow:** never wear the same gloves between a chemical bench and a keyboard/door handle — this is one of the most common cross-contamination routes in a working lab.`,
        onTheJob:
          "Remove gloves before touching keyboards, doors, or phones — the most common source of cross-contamination in daily lab work.",
        quiz: [
          {
            q: "What is the correct hierarchy of hazard control?",
            options: [
              "PPE first, then engineering controls",
              "Engineering controls and safe procedures first, PPE as the last line of defence",
              "PPE is the only control needed",
              "Signage alone is sufficient",
            ],
            answer: 1,
          },
          {
            q: "Why should gloves be removed before touching a keyboard or door handle?",
            options: [
              "It's more comfortable",
              "To prevent cross-contamination of shared surfaces",
              "Gloves damage keyboards",
              "There is no safety reason, only habit",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "safe-2",
        title: "Chemical handling & storage",
        content: `Chemical incompatibility is one of the most preventable lab hazards. Oxidizers must never be stored near flammables; acids must be stored separately from bases and from cyanide-containing compounds (mixing releases toxic gas); and every container needs a legible label — "unknown white powder" is a hazard in itself.

**On the bench tomorrow:** before storing any new chemical, check its Safety Data Sheet (SDS) storage section — most incompatibility incidents come from skipping this two-minute check.`,
        onTheJob:
          "Check the SDS storage section before placing any new chemical on a shelf — prevents the majority of incompatibility incidents.",
        quiz: [
          {
            q: "Why must acids and cyanide-containing compounds never be stored together?",
            options: [
              "It's only an aesthetic/organisational preference",
              "Mixing can release toxic gas",
              "They have the same shelf life",
              "No real risk, just an outdated rule",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "safe-3",
        title: "Spill response & emergency protocols",
        content: `The first 30 seconds of a spill response matter most: alert nearby colleagues, contain the spill only if you can do so safely without exposure, and evacuate if the material is volatile, unknown, or if you're not trained on that specific hazard's spill kit. Never attempt to clean an unknown chemical spill alone.

Know before you need it: the location of the nearest eyewash station, safety shower, and fire extinguisher for your specific work area — not just "somewhere in the building."

**On the bench tomorrow:** locate your nearest eyewash station and safety shower today if you don't already know them by heart — in an actual chemical splash to the eyes, 10 seconds of hesitation matters.`,
        onTheJob:
          "Know the exact location of your nearest eyewash station and safety shower before you ever need them — locate them today.",
        quiz: [
          {
            q: "What is the correct first response to an unknown chemical spill?",
            options: [
              "Clean it up alone immediately to prevent spread",
              "Alert colleagues, evacuate if unknown/volatile, and do not attempt cleanup alone",
              "Ignore it if it's a small amount",
              "Cover it with any available cloth and leave",
            ],
            answer: 1,
          },
          {
            q: "Why should you know your eyewash station location in advance rather than looking for signage during an incident?",
            options: [
              "Signage is often removed",
              "Seconds matter in a chemical splash to the eyes",
              "It's a compliance checkbox with no real benefit",
              "Eyewash stations are optional in most labs",
            ],
            answer: 1,
          },
        ],
      },
      {
        id: "safe-4",
        title: "Biosafety levels & practices",
        content: `Biosafety Levels (BSL 1-4) define containment requirements based on the risk of the biological agent being handled — BSL-1 for agents not known to cause disease in healthy adults, up to BSL-4 for dangerous, exotic pathogens with no available treatment. Most pharma R&D labs operate at BSL-1 or BSL-2, where the key everyday practices are: no eating/drinking at the bench, decontaminate surfaces before and after work, and never mouth-pipette (ever, under any circumstance).

**On the bench tomorrow:** if you're ever asked to work with a new cell line or biological sample and you don't know its BSL requirement, stop and confirm before proceeding — this is a fast question with a slow-motion consequence if skipped.`,
        onTheJob:
          "Confirm the BSL requirement for any unfamiliar cell line or biological sample before proceeding — a two-minute check with high downside if skipped.",
        quiz: [
          {
            q: "What distinguishes higher Biosafety Levels (e.g., BSL-3/4) from lower ones?",
            options: [
              "Higher BSL levels involve less paperwork",
              "Higher BSL levels handle agents with greater risk, requiring stricter containment",
              "BSL level is chosen at random per lab",
              "BSL only applies to clinical trial sites, not R&D labs",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },
];

export function getCourse(slug) {
  return courses.find((c) => c.slug === slug) || null;
}

export function courseModuleCount(course) {
  return course.modules.length;
}

export function courseQuizCount(course) {
  return course.modules.reduce((n, m) => n + (m.quiz?.length || 0), 0);
}

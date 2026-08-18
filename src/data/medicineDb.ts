import { MedicineInfo } from '../types';

export const MEDICINE_DATABASE: MedicineInfo[] = [
  {
    id: 'augmentin',
    name: 'Augmentin (Amoxicillin / Clavulanate Potassium)',
    genericName: 'Amoxicillin and Clavulanate Potassium',
    brandNames: ['Augmentin', 'Clavam', 'Augmentin DUO'],
    drugClass: 'Penicillin-Class Antibiotic & Beta-Lactamase Inhibitor',
    indications: [
      'Bacterial sinusitis (confirmed or severe)',
      'Bacterial pneumonia & lower respiratory infections',
      'Acute bacterial otitis media (ear infections)',
      'Complicated skin & soft tissue bacterial infections'
    ],
    usageDirections: 'Take exactly as directed by your doctor. Best taken at the start of a meal or with food to enhance absorption and minimize gastrointestinal upset. Complete the full prescribed course even if symptoms improve early.',
    commonSideEffects: [
      'Mild diarrhea or loose stools',
      'Nausea or mild vomiting',
      'Mild stomach cramps',
      'Mild skin rash or candidiasis (oral/vaginal yeast)'
    ],
    precautions: [
      'STRICT CONTRAINDICATION in patients with confirmed penicillin or cephalosporin anaphylaxis.',
      'History of Augmentin-associated cholestatic jaundice or hepatic impairment.',
      'Dose adjustment required in renal impairment (reduced GFR).'
    ],
    drugInteractions: [
      'Oral anticoagulants (Warfarin) — can increase bleeding tendency (INR elevation).',
      'Methotrexate — may decrease methotrexate clearance and increase toxicity.',
      'Probenecid — elevates and prolongs blood levels of amoxicillin.'
    ],
    foodInteractions: [
      'Take at the start of a meal to reduce nausea. Avoid consuming with high alcohol intake.'
    ],
    missedDoseGuidance: 'Take the missed dose as soon as you remember with a light snack. However, if it is almost time for the next dose, skip the missed dose and resume your regular schedule. Never take two doses at once.',
    storage: 'Store reconstituted liquid suspension in refrigerator (2°C to 8°C) and discard after 10-14 days. Store dry tablets below 25°C away from moisture.',
    whenToSeekHelp: [
      'Sudden hives, facial swelling, difficulty breathing, or severe wheezing (Anaphylaxis)',
      'Watery, severe diarrhea with fever and abdominal cramps (C. difficile colitis)',
      'Yellowing of skin or eyes (Jaundice / hepatitis signs)'
    ],
    requiresPrescription: true,
    isAntibiotic: true
  },
  {
    id: 'amoxicillin',
    name: 'Amoxicillin',
    genericName: 'Amoxicillin Trihydrate',
    brandNames: ['Amoxil', 'Trimox', 'Moxatag'],
    drugClass: 'Aminopenicillin Antibiotic',
    indications: [
      'Confirmed Strep pharyngitis (Strep throat)',
      'Acute bacterial otitis media',
      'Susceptible bacterial skin infections',
      'Dental abscesses'
    ],
    usageDirections: 'Take with or without food every 8 or 12 hours depending on prescription. Swallow whole with a full glass of water. Complete the entire course.',
    commonSideEffects: [
      'Mild nausea',
      'Loose stools',
      'Mild headache'
    ],
    precautions: [
      'Contraindicated in penicillin allergy.',
      'If given during infectious mononucleosis (Epstein-Barr virus), a non-allergic maculopapular rash frequently develops.',
      'Caution in patients with asthma or severe allergies.'
    ],
    drugInteractions: [
      'Allopurinol — increased risk of rash.',
      'Warfarin — may enhance anticoagulant effect.'
    ],
    foodInteractions: ['Can be taken with or without food.'],
    missedDoseGuidance: 'Take as soon as remembered. If close to next dose, skip and continue standard schedule.',
    storage: 'Store tablets/capsules at room temperature away from excessive heat and humidity.',
    whenToSeekHelp: [
      'Severe skin peeling or blistering rash',
      'Difficulty breathing or throat tightness',
      'Persistent severe diarrhea'
    ],
    requiresPrescription: true,
    isAntibiotic: true
  },
  {
    id: 'azithromycin',
    name: 'Azithromycin',
    genericName: 'Azithromycin',
    brandNames: ['Zithromax', 'Z-Pak', 'AzaSite'],
    drugClass: 'Macrolide Antibiotic',
    indications: [
      'Atypical bacterial pneumonia (e.g. Mycoplasma pneumoniae)',
      'Chlamydia trachomatis infections',
      'Acute bacterial exacerbations of COPD (selected cases)',
      'Skin infections in penicillin-allergic patients'
    ],
    usageDirections: 'Usually taken once daily for 3 to 5 days (e.g. 500mg day 1, then 250mg days 2-5). May be taken with food if stomach upset occurs.',
    commonSideEffects: [
      'Nausea and vomiting',
      'Abdominal pain or cramping',
      'Diarrhea',
      'Headache'
    ],
    precautions: [
      'Risk of QT prolongation and cardiac arrhythmia, especially in patients with known cardiac conduction defects or electrolyte disturbances.',
      'Caution in severe hepatic impairment.'
    ],
    drugInteractions: [
      'Antacids containing aluminum or magnesium (reduce peak absorption; space out by 2 hours).',
      'Antiarrhythmic agents (Amiodarone, Sotalol) — additive QT prolongation risk.',
      'Digoxin — may increase digoxin serum levels.'
    ],
    foodInteractions: ['Extended-release oral suspension must be taken on an empty stomach; tablets can be taken with or without food.'],
    missedDoseGuidance: 'Take as soon as remembered on that day. Do not double up the daily dose.',
    storage: 'Store tablets at room temperature away from moisture.',
    whenToSeekHelp: [
      'Palpitations, dizziness, or fainting episodes',
      'Severe watery diarrhea',
      'Signs of liver dysfunction (dark urine, yellow eyes)'
    ],
    requiresPrescription: true,
    isAntibiotic: true
  },
  {
    id: 'metformin',
    name: 'Metformin',
    genericName: 'Metformin Hydrochloride',
    brandNames: ['Glucophage', 'Fortamet', 'Glumetza'],
    drugClass: 'Biguanide Antidiabetic Agent',
    indications: [
      'Type 2 Diabetes Mellitus glycemic management',
      'Prediabetes management under clinical supervision',
      'Polycystic Ovary Syndrome (PCOS insulin resistance)'
    ],
    usageDirections: 'Take with meals (usually breakfast and dinner) to reduce GI side effects. Extended-release (ER) tablets should be swallowed whole with the evening meal—do not crush or chew.',
    commonSideEffects: [
      'Nausea and diarrhea (especially when initiating therapy)',
      'Metallic taste in mouth',
      'Abdominal bloating and flatulence'
    ],
    precautions: [
      'Boxed warning: Lactic Acidosis (rare but severe, heightened risk in severe kidney impairment, dehydration, or heavy alcohol use).',
      'Must temporarily hold before iodinated radiocontrast procedures if eGFR is 30-60 mL/min.',
      'Contraindicated if eGFR < 30 mL/min.'
    ],
    drugInteractions: [
      'Contrast media — risk of acute renal failure.',
      'Excessive alcohol consumption — heightens lactic acidosis risk.',
      'Cimetidine — may increase metformin concentrations.'
    ],
    foodInteractions: [
      'Take with meals. Long-term use can reduce Vitamin B12 absorption; periodic B12 level monitoring is recommended.'
    ],
    missedDoseGuidance: 'Take with food as soon as you remember. Skip if it is time for your next scheduled meal dose.',
    storage: 'Store at 20°C to 25°C away from excessive moisture and light.',
    whenToSeekHelp: [
      'Extreme fatigue, muscle weakness, severe stomach discomfort, slow heartbeat, or trouble breathing (Lactic acidosis signs)',
      'Severe ongoing vomiting and dehydration'
    ],
    requiresPrescription: true,
    isAntibiotic: false
  },
  {
    id: 'lisinopril',
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    brandNames: ['Zestril', 'Prinivil', 'Qbrelis'],
    drugClass: 'ACE Inhibitor (Angiotensin-Converting Enzyme)',
    indications: [
      'Hypertension (high blood pressure)',
      'Heart Failure management',
      'Post-Myocardial Infarction cardiovascular protection'
    ],
    usageDirections: 'Take once daily at approximately the same time each day, with or without food. Drink plenty of water throughout the day.',
    commonSideEffects: [
      'Persistent dry hacking cough',
      'Dizziness or lightheadedness when standing up quickly (orthostatic hypotension)',
      'Headache',
      'Mild fatigue'
    ],
    precautions: [
      'BOXED WARNING: Fetal toxicity — STRICTLY CONTRAINDICATED in pregnancy.',
      'Risk of Angioedema (swelling of lips, tongue, face, or airway) — immediate discontinuation required.',
      'Can increase serum potassium (hyperkalemia) and alter renal function.'
    ],
    drugInteractions: [
      'Potassium supplements or potassium-sparing diuretics (Spironolactone) — high risk of hyperkalemia.',
      'NSAIDs (Ibuprofen, Naproxen) — may reduce antihypertensive effect and worsen kidney function.',
      'Lithium — Lisinopril may increase lithium toxicity.'
    ],
    foodInteractions: ['Avoid salt substitutes that contain potassium without physician guidance.'],
    missedDoseGuidance: 'Take as soon as remembered that day. Skip if next dose is due within 8 hours.',
    storage: 'Store between 15°C and 30°C in a dry container.',
    whenToSeekHelp: [
      'Swelling of face, lips, tongue, or throat causing difficulty swallowing or breathing',
      'Fainting or severe dizziness',
      'Chest pain or irregular heartbeat'
    ],
    requiresPrescription: true,
    isAntibiotic: false
  },
  {
    id: 'atorvastatin',
    name: 'Atorvastatin',
    genericName: 'Atorvastatin Calcium',
    brandNames: ['Lipitor', 'Torvast', 'Atorvalip'],
    drugClass: 'HMG-CoA Reductase Inhibitor (Statin)',
    indications: [
      'Hypercholesterolemia & mixed dyslipidemia',
      'Primary and secondary cardiovascular event prevention'
    ],
    usageDirections: 'Take once daily at any time of day (often taken with the evening meal), with or without food. Maintain a heart-healthy diet.',
    commonSideEffects: [
      'Mild muscle aches or joint stiffness',
      'Mild constipation or diarrhea',
      'Headache'
    ],
    precautions: [
      'Contraindicated in active liver disease or unexplained persistent elevation of serum transaminases.',
      'Discontinue if pregnant or planning pregnancy.',
      'Report unexplained muscle pain, tenderness, or weakness (rare risk of rhabdomyolysis).'
    ],
    drugInteractions: [
      'CYP3A4 inhibitors (Clarithromycin, Itraconazole, Ketoconazole) — increase statin concentration and myopathy risk.',
      'Cyclosporine and Gemfibrozil — heightened muscle toxicity.'
    ],
    foodInteractions: [
      'Avoid large quantities of grapefruit juice (>1 liter daily) as it inhibits CYP3A4 metabolism.'
    ],
    missedDoseGuidance: 'If more than 12 hours have passed since missed dose, skip and take next regularly scheduled dose.',
    storage: 'Store at 20°C to 25°C.',
    whenToSeekHelp: [
      'Severe unexplained muscle pain, tenderness, or dark brown/tea-colored urine',
      'Unusual fatigue, abdominal pain, yellowing of skin/eyes'
    ],
    requiresPrescription: true,
    isAntibiotic: false
  },
  {
    id: 'omeprazole',
    name: 'Omeprazole',
    genericName: 'Omeprazole',
    brandNames: ['Prilosec', 'Losec', 'Omesec'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    indications: [
      'Gastroesophageal Reflux Disease (GERD) & heartburn',
      'Gastric and duodenal ulcer treatment & prevention',
      'Erosive esophagitis healing',
      'H. pylori eradication (as part of combination regimen)'
    ],
    usageDirections: 'Take once daily in the morning, 30 to 60 minutes BEFORE breakfast. Swallow capsules or tablets whole; do not crush or chew.',
    commonSideEffects: [
      'Headache',
      'Abdominal pain or constipation',
      'Nausea or flatulence'
    ],
    precautions: [
      'Long-term use (>1 year) is linked to decreased Vitamin B12, magnesium, and calcium absorption (osteoporosis fracture risk).',
      'May increase risk of Clostridioides difficile-associated diarrhea.',
      'Symptomatic response does not preclude the presence of gastric malignancy.'
    ],
    drugInteractions: [
      'Clopidogrel (Plavix) — Omeprazole inhibits CYP2C19, significantly reducing clopidogrel activation and antiplatelet efficacy.',
      'Iron supplements, Ketoconazole, Atazanavir — reduced absorption due to higher gastric pH.'
    ],
    foodInteractions: ['Must be taken on an empty stomach before meals for optimal acid-suppression activation.'],
    missedDoseGuidance: 'Take before the next meal if remembered that day. Do not double doses.',
    storage: 'Store at room temperature in moisture-resistant container.',
    whenToSeekHelp: [
      'Difficulty or pain with swallowing, vomiting blood, or black tarry stools',
      'Severe persistent watery diarrhea',
      'Sudden muscle spasms or tremors (low magnesium)'
    ],
    requiresPrescription: false,
    isAntibiotic: false
  },
  {
    id: 'ibuprofen',
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    brandNames: ['Advil', 'Motrin', 'Nurofen', 'Brufen'],
    drugClass: 'Non-Steroidal Anti-Inflammatory Drug (NSAID)',
    indications: [
      'Mild to moderate inflammatory pain & headache',
      'Musculoskeletal pain & arthritis',
      'Dysmenorrhea (menstrual cramps)',
      'Fever reduction'
    ],
    usageDirections: 'Take with food or milk to minimize stomach irritation. Use the lowest effective dose for the shortest duration necessary.',
    commonSideEffects: [
      'Stomach upset or heartburn',
      'Nausea',
      'Mild dizziness'
    ],
    precautions: [
      'Boxed warnings: Gastrointestinal bleeding/ulceration and cardiovascular thrombotic risk.',
      'Caution in renal impairment, heart failure, and uncontrolled hypertension.',
      'STRICTLY CONTRAINDICATED in late pregnancy (third trimester — premature closure of ductus arteriosus).'
    ],
    drugInteractions: [
      'Aspirin / Blood Thinners (Warfarin, Apixaban) — greatly increases bleeding risk.',
      'ACE Inhibitors / ARBs / Diuretics — "Triple Whammy" acute kidney injury risk.',
      'Lithium / Methotrexate — reduces renal clearance.'
    ],
    foodInteractions: ['Always take with meals, milk, or a full glass of water. Avoid regular alcohol use.'],
    missedDoseGuidance: 'If taken on a regular schedule, take when remembered unless almost time for next dose.',
    storage: 'Store at 20°C to 25°C away from excessive moisture.',
    whenToSeekHelp: [
      'Black tarry stools, vomiting material resembling coffee grounds (GI bleed)',
      'Swelling in legs, rapid weight gain, or decreased urination',
      'Chest pain or sudden numbness'
    ],
    requiresPrescription: false,
    isAntibiotic: false
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol / Acetaminophen',
    genericName: 'Acetaminophen / Paracetamol',
    brandNames: ['Tylenol', 'Panadol', 'Calpol'],
    drugClass: 'Non-Opioid Analgesic & Antipyretic',
    indications: [
      'Mild to moderate pain relief (headache, toothache, muscle aches)',
      'Fever reduction in adults and pediatrics'
    ],
    usageDirections: 'Adult standard dosage: 500mg to 1000mg every 4 to 6 hours as needed. DO NOT exceed 3000mg to 4000mg in 24 hours from all sources combined.',
    commonSideEffects: [
      'Well tolerated when taken at recommended dosages.',
      'Rare: mild nausea or rash.'
    ],
    precautions: [
      'HEPATOTOXICITY: Acute overdose or combining with chronic heavy alcohol use can cause fatal liver necrosis.',
      'Check all other cold, cough, or pain medications for hidden acetaminophen to prevent accidental duplicate overdose.',
      'Dose reduction advised in chronic hepatic disease or malnutrition.'
    ],
    drugInteractions: [
      'Chronic high doses combined with Warfarin may mildly elevate INR.',
      'Alcohol — accelerates toxic metabolite (NAPQI) generation.'
    ],
    foodInteractions: ['Can be taken with or without food. Avoid excessive alcohol.'],
    missedDoseGuidance: 'Taken as-needed. Do not take extra doses to make up for a missed dose.',
    storage: 'Store at room temperature.',
    whenToSeekHelp: [
      'Accidental ingestion exceeding maximum daily allowance (seek poison control / emergency immediately)',
      'Nausea, upper right abdominal pain, yellowing skin'
    ],
    requiresPrescription: false,
    isAntibiotic: false
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol / Albuterol Inhaler',
    genericName: 'Albuterol / Salbutamol Sulfate',
    brandNames: ['Ventolin', 'ProAir', 'Proventil'],
    drugClass: 'Short-Acting Beta-2 Adrenergic Agonist (SABA Bronchodilator)',
    indications: [
      'Acute bronchospasm relief in asthma and COPD',
      'Exercise-induced bronchospasm prevention'
    ],
    usageDirections: 'Inhale 1 to 2 puffs every 4 to 6 hours as needed for shortness of breath or wheezing. Use a spacer device if coordinated breath actuation is difficult. Rinse mouth with water after use.',
    commonSideEffects: [
      'Tremors or hand shakiness',
      'Rapid heart rate (tachycardia) or palpitations',
      'Nervousness or headache'
    ],
    precautions: [
      'Frequent use (>2 times per week for acute symptoms) indicates sub-optimal asthma control requiring physician review of anti-inflammatory controller therapy.',
      'Caution in cardiovascular disorders, arrhythmias, hypertension, and hyperthyroidism.'
    ],
    drugInteractions: [
      'Non-selective Beta-blockers (Propranolol, Carvedilol) — antagonize bronchodilator effect and may trigger bronchospasm.'
    ],
    foodInteractions: ['No major food interactions. Limit high caffeine intake to avoid excessive palpitations.'],
    missedDoseGuidance: 'Use only when needed for symptoms, or as prescribed before physical exertion.',
    storage: 'Store canister between 15°C and 25°C away from direct sunlight and puncture risks.',
    whenToSeekHelp: [
      'Inability to speak in full sentences due to breathlessness',
      'Rescue inhaler is not providing relief or relief lasts less than 2 hours (Seek emergency care immediately)'
    ],
    requiresPrescription: true,
    isAntibiotic: false
  },
  {
    id: 'ozempic',
    name: 'Ozempic (Semaglutide)',
    genericName: 'Semaglutide',
    brandNames: ['Ozempic', 'Wegovy', 'Rybelsus'],
    drugClass: 'GLP-1 Receptor Agonist',
    indications: [
      'Type 2 Diabetes Mellitus glycemic control',
      'Major adverse cardiovascular event risk reduction in T2D adults with established CVD'
    ],
    usageDirections: 'Subcutaneous injection once weekly on the same day each week, any time of day, with or without food. Initiated at 0.25mg weekly for 4 weeks, then titrated up as directed by doctor.',
    commonSideEffects: [
      'Nausea, vomiting, diarrhea, or constipation',
      'Abdominal pain or reduced appetite',
      'Mild fatigue'
    ],
    precautions: [
      'Boxed warning: Thyroid C-cell tumors in rodent studies (contraindicated in personal/family history of MTC or MEN 2).',
      'Risk of acute pancreatitis and gallbladder disease.',
      'Hydration is essential to prevent acute kidney injury secondary to severe GI volume depletion.'
    ],
    drugInteractions: [
      'Insulin or Sulfonylureas — increased risk of hypoglycemia; doctor may lower concurrent secretagogue dose.',
      'Delayed gastric emptying may modestly alter absorption of oral medications.'
    ],
    foodInteractions: ['Eat smaller portions slowly; avoid fatty, spicy foods to minimize nausea.'],
    missedDoseGuidance: 'Administer within 5 days of the missed dose. If more than 5 days have passed, skip the missed dose and resume next scheduled dose.',
    storage: 'Store unused pens in refrigerator (2°C to 8°C). Once in use, pen can be kept at room temperature (below 30°C) or in refrigerator for up to 56 days.',
    whenToSeekHelp: [
      'Severe, persistent abdominal pain radiating to the back with or without vomiting (Pancreatitis)',
      'Severe vision changes',
      'Signs of severe allergic reaction'
    ],
    requiresPrescription: true,
    isAntibiotic: false
  }
];

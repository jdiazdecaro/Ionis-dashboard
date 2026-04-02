import React, { useState, useEffect } from 'react';

const diseases = [
  // ============= APPROVED MEDICINES =============
  {
    id: 'fcs',
    name: 'Familial Chylomicronemia Syndrome',
    abbrev: 'FCS',
    drug: 'TRYNGOLZA™ (olezarsen)',
    target: 'ApoC-III',
    partner: 'Ionis Owned',
    category: 'Cardiometabolic',
    status: 'FDA Approved',
    statusYear: 'Dec 2024',
    description: 'Familial chylomicronemia syndrome (FCS) is a rare, genetic metabolic disorder characterized by severely elevated plasma triglycerides (>880 mg/dL) due to absence of functional lipoprotein lipase. Patients experience recurrent acute pancreatitis, eruptive xanthomas, lipemia retinalis, and hepatosplenomegaly.',
    prevalence: '1-2 per 1,000,000 (classical estimate); 13 per 1,000,000 (Johns Hopkins study)',
    incidence: 'Extremely rare; ~5 patients identified per 2.3 million records',
    globalBurden: 'Estimated 3,000-6,000 patients in the US',
    keyFindings: [
      'Classical prevalence estimate of 1:1,000,000 may underestimate true burden',
      'Johns Hopkins retrospective review found prevalence of 13 per 1,000,000',
      'Multifactorial chylomicronemia syndrome (MCS) is 40-60x more prevalent than FCS',
      'Pancreatitis rates: 100% in FCS vs 17.8% in secondary hypertriglyceridemia'
    ],
    references: [
      { authors: 'Pallazola V, et al.', year: 2019, title: 'Prevalence of familial chylomicronemia syndrome in a quaternary care center', journal: 'Eur J Prev Cardiol', citations: 19 },
      { authors: 'Warden B, et al.', year: 2020, title: 'Chylomicronemia syndrome: Familial or not?', journal: 'J Clin Lipidol', citations: 27 },
      { authors: 'Tripathi M, et al.', year: 2020, title: 'Prevalence of probable FCS in Southern California', journal: 'Endocr Pract', citations: 5 }
    ],
    regulatory: {
      fda: 'Approved December 19, 2024 as first-ever therapy for FCS',
      ema: 'CHMP positive opinion received; EU approval pending'
    }
  },
  {
    id: 'hae',
    name: 'Hereditary Angioedema',
    abbrev: 'HAE',
    drug: 'DAWNZERA™ (donidalorsen)',
    target: 'PKK',
    partner: 'Ionis Owned',
    category: 'Other',
    status: 'FDA Approved',
    statusYear: 'Aug 2025',
    description: 'Hereditary angioedema (HAE) is a rare genetic disorder caused by C1 esterase inhibitor (C1-INH) deficiency or dysfunction. Patients experience recurrent, unpredictable episodes of severe swelling affecting the skin, gastrointestinal tract, and upper airway, which can be life-threatening.',
    prevalence: '1.22 per 100,000 (global pooled); 1.1-1.6 per 100,000 (Europe/North America)',
    incidence: '0.12-0.30 per 100,000 patient-years (estimated)',
    globalBurden: '~50,000 patients worldwide; 6,000-10,000 in the US',
    keyFindings: [
      'HAE Type 1 accounts for ~81% of cases; Type 2 ~9%',
      'Slight female predominance observed',
      'Diagnostic delay ranges from 3.9 to 26 years',
      'Risk of death from asphyxiation: 8.6%',
      'Lower prevalence reported in Asia and Africa vs Europe/North America'
    ],
    references: [
      { authors: 'Fisch SA, et al.', year: 2025, title: 'Worldwide Prevalence of HAE: Systematic Review and Meta-Analysis', journal: 'Int Arch Allergy Immunol', citations: 1 },
      { authors: 'Aygören-Pürsün E, et al.', year: 2018, title: 'Epidemiology of Bradykinin-mediated angioedema', journal: 'Orphanet J Rare Dis', citations: 144 },
      { authors: 'Guan X, et al.', year: 2024, title: 'Epidemiology, economic, and humanistic burden of HAE', journal: 'Orphanet J Rare Dis', citations: 11 }
    ],
    regulatory: {
      fda: 'Approved August 21, 2025 - first RNA-targeted therapy for HAE',
      ema: 'Approved January 2026'
    }
  },
  {
    id: 'sma',
    name: 'Spinal Muscular Atrophy',
    abbrev: 'SMA',
    drug: 'SPINRAZA® (nusinersen) + Salanersen',
    target: 'SMN2',
    partner: 'Biogen',
    category: 'Neurology',
    status: 'FDA Approved',
    statusYear: '2016',
    description: 'Spinal muscular atrophy (SMA) is a recessive neuromuscular disorder caused by bi-allelic mutations in the SMN1 gene, resulting in progressive motor neuron degeneration. SMA Type I (infantile-onset) is the most severe form, accounting for ~60% of cases. Salanersen is an oral SMN2 splice modifier in Phase 2 development.',
    prevalence: '1-2 per 100,000 persons',
    incidence: '1 in 10,000 live births',
    globalBurden: '~30,000-35,000 patients in the US; ~50,000-60,000 in Europe',
    keyFindings: [
      'SMA Type I accounts for ~60% of all cases',
      'Carrier frequency higher in Caucasian and Asian vs Black populations',
      'Newborn screening has transformed early detection',
      '82.7% of Japanese cases occur before age 2 years',
      'Higher carrier frequency: 1 in 40-60 in general population'
    ],
    references: [
      { authors: 'Verhaart IEC, et al.', year: 2017, title: 'Prevalence, incidence and carrier frequency of 5q-linked SMA', journal: 'Orphanet J Rare Dis', citations: 553 },
      { authors: 'Ito M, et al.', year: 2021, title: 'Epidemiological investigation of SMA in Japan', journal: 'Brain Dev', citations: 27 },
      { authors: 'Roxburgh R, et al.', year: 2025, title: 'Epidemiology of SMA in New Zealand', journal: 'J Neuromuscul Dis', citations: 0 }
    ],
    regulatory: {
      fda: 'SPINRAZA: First approved treatment for SMA (December 2016); Salanersen: Phase 2',
      ema: 'SPINRAZA approved June 2017'
    }
  },
  {
    id: 'attrpn',
    name: 'ATTR Polyneuropathy',
    abbrev: 'ATTR-PN',
    drug: 'WAINUA™ (eplontersen)',
    target: 'TTR',
    partner: 'AstraZeneca',
    category: 'Neurology',
    status: 'FDA Approved',
    statusYear: '2023',
    description: 'Hereditary transthyretin-mediated amyloid polyneuropathy (ATTRv-PN) is caused by misfolded transthyretin protein deposits affecting peripheral nerves. Patients experience progressive sensorimotor and autonomic neuropathy.',
    prevalence: '6.1 per million (US) to 232 per million (Portugal endemic)',
    incidence: '0.8-2.7 per million annually (ATTRv)',
    globalBurden: '~10,000 ATTR-FAP patients globally',
    keyFindings: [
      'Endemic areas: Portugal, Sweden, Japan (specific TTR mutations)',
      'Val30Met most common mutation globally',
      'Average diagnostic delay: 4 years',
      'Disease progression leads to severe disability',
      'Without treatment, median survival 7-12 years from onset'
    ],
    references: [
      { authors: 'Delgado D, et al.', year: 2025, title: 'Epidemiology of ATTR amyloidosis: systematic literature review', journal: 'Orphanet J Rare Dis', citations: 11 },
      { authors: 'Schmidt HH, et al.', year: 2018, title: 'Estimating the global prevalence of ATTR-FAP', journal: 'Muscle Nerve', citations: 184 }
    ],
    regulatory: {
      fda: 'Approved December 2023 for ATTRv-PN',
      ema: 'Approved 2025 for ATTRv-PN'
    }
  },
  {
    id: 'sod1als',
    name: 'SOD1-ALS',
    abbrev: 'SOD1-ALS',
    drug: 'QALSODY® (tofersen)',
    target: 'SOD1',
    partner: 'Biogen',
    category: 'Neurology',
    status: 'FDA Approved',
    statusYear: '2023',
    description: 'SOD1-ALS is a genetic form of amyotrophic lateral sclerosis caused by mutations in the superoxide dismutase 1 gene. It accounts for ~2% of all ALS and ~12-20% of familial ALS cases.',
    prevalence: '~2,876 prevalent SOD1-ALS cases globally (2020 estimate)',
    incidence: '~946 incident SOD1-ALS cases per year globally',
    globalBurden: '~2-3% of all ALS cases; ~12-20% of familial ALS',
    keyFindings: [
      '53% of SOD1-ALS cases occur in sporadic (not familial) ALS',
      'Total ALS prevalence: 5-7 per 100,000',
      'Over 200 different SOD1 mutations identified',
      'D90A most common mutation in Europe; A4V aggressive in North America',
      'Family history does not capture all genetic ALS cases'
    ],
    references: [
      { authors: 'Brown CA, et al.', year: 2021, title: 'Estimated prevalence and incidence of ALS and SOD1/C9orf72 variants', journal: 'Neuroepidemiology', citations: 118 },
      { authors: 'Wolfson C, et al.', year: 2023, title: 'Global prevalence and incidence of ALS', journal: 'Neurology', citations: 34 }
    ],
    regulatory: {
      fda: 'Approved April 2023 (accelerated approval)',
      ema: 'Approved February 2024'
    }
  },

  // ============= PHASE 3 =============
  {
    id: 'angelman',
    name: 'Angelman Syndrome',
    abbrev: 'AS',
    drug: 'Obudanersen (ION582)',
    target: 'UBE3A-ATS',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 3',
    statusYear: 'Breakthrough Therapy',
    description: 'Angelman syndrome is a rare neurogenetic disorder caused by loss of maternal UBE3A gene expression on chromosome 15q11.2-q13. It presents with severe intellectual disability, happy demeanor, ataxia, seizures, and profound developmental delays.',
    prevalence: '1 in 21,000 worldwide; 1 in 24,580 live births (Denmark)',
    incidence: '~500 new cases annually in the US',
    globalBurden: '~15,000-20,000 patients in the US',
    keyFindings: [
      '~70% have deletion of 15q11-q13',
      'Mean age at diagnosis: 21 months (deletion) vs 46 months (UPD/mutation)',
      '34% also meet criteria for autism spectrum disorder',
      'No approved disease-modifying treatments currently',
      'Seizures occur in 80-90% of patients'
    ],
    references: [
      { authors: 'Mertz LB, et al.', year: 2013, title: 'Angelman syndrome in Denmark: birth incidence and genetic findings', journal: 'Am J Med Genet A', citations: 96 },
      { authors: 'Wheeler A, et al.', year: 2017, title: 'Unmet clinical needs and burden in Angelman syndrome', journal: 'Orphanet J Rare Dis', citations: 101 },
      { authors: 'Richards C, et al.', year: 2015, title: 'Prevalence of ASD in genetic disorders', journal: 'Lancet Psychiatry', citations: 322 }
    ],
    regulatory: {
      fda: 'Breakthrough Therapy Designation (September 2025); Phase 3 REVEAL study initiated',
      ema: 'Orphan designation'
    }
  },
  {
    id: 'alexander',
    name: 'Alexander Disease',
    abbrev: 'AxD',
    drug: 'Zilganersen',
    target: 'GFAP',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 3',
    statusYear: 'Fast Track',
    description: 'Alexander disease is an ultra-rare, progressive leukodystrophy caused by dominant mutations in the GFAP gene. It leads to neurological deterioration including loss of motor function, seizures, difficulty swallowing, and bulbar dysfunction.',
    prevalence: '1 in 2.7 million (historical); 6.8 per 100,000 (UK Biobank carrier analysis suggests underdiagnosis)',
    incidence: 'Extremely rare; <500 cases reported worldwide historically',
    globalBurden: 'Estimated 1,000-3,000 patients globally (potentially more if underdiagnosed)',
    keyFindings: [
      'Three forms: infantile, juvenile, adult-onset',
      'UK Biobank data suggests prevalence much higher than historical estimates',
      'Pathological hallmark: Rosenthal fiber deposition in astrocytes',
      'No approved disease-modifying therapies',
      'Carrier frequency ~1 in 4,435 (UK Biobank)'
    ],
    references: [
      { authors: 'Gagliardi D, et al.', year: 2024, title: 'GFAP variants in UK Biobank: underdiagnosis of Alexander disease', journal: 'J Neurol Neurosurg Psychiatry', citations: 0 },
      { authors: 'Vaia Y, et al.', year: 2023, title: 'Type I Alexander disease classification update', journal: 'Mol Genet Metab', citations: 5 }
    ],
    regulatory: {
      fda: 'Fast Track Designation (October 2024); FDA submission planned 2026',
      ema: 'Orphan designation'
    }
  },
  {
    id: 'shtg',
    name: 'Severe Hypertriglyceridemia',
    abbrev: 'sHTG',
    drug: 'Olezarsen (ApoC-III)',
    target: 'ApoC-III',
    partner: 'Ionis Owned',
    category: 'Cardiometabolic',
    status: 'Phase 3',
    statusYear: '',
    description: 'Severe hypertriglyceridemia (sHTG) is characterized by triglyceride levels >500 mg/dL, placing patients at high risk for acute pancreatitis and cardiovascular disease. Unlike FCS, sHTG can be primary or secondary/acquired.',
    prevalence: '1.14% (TG >500 mg/dL); 0.19% (TG >886 mg/dL); 0.80% primary sHTG (US)',
    incidence: '24-39 per 100,000 person-years',
    globalBurden: '~3.8 million adults with TG >500 mg/dL in the US',
    keyFindings: [
      'TG >500 mg/dL threshold most commonly used for sHTG definition',
      'Higher prevalence in US and China compared to Europe',
      'Severe HTG more prevalent in males and younger age groups',
      'Associated with increased cardiovascular disease and pancreatitis risk',
      'Standardization of nomenclature and definitions needed'
    ],
    references: [
      { authors: 'Baass A, et al.', year: 2025, title: 'Prevalence, incidence, and definition of severe hypertriglyceridemia: A comprehensive review', journal: 'J Clin Lipidol', citations: 0 },
      { authors: 'Ain Q, et al.', year: 2025, title: 'Trends and prevalence of severe hypertriglyceridemia in Pakistan', journal: 'J Clin Lipidol', citations: 0 },
      { authors: 'Barrera Echegoyen FX, et al.', year: 2022, title: 'Hypertriglyceridemia in type 2 diabetes', journal: 'J Diabetes Complications', citations: 10 }
    ],
    regulatory: {
      fda: 'Phase 3 CORE and CORE2 trials ongoing',
      ema: 'Pending Phase 3 results'
    }
  },
  {
    id: 'presodals',
    name: 'Presymptomatic SOD1-ALS',
    abbrev: 'Pre-SOD1',
    drug: 'Tofersen (ATLAS)',
    target: 'SOD1',
    partner: 'Biogen',
    category: 'Neurology',
    status: 'Phase 3',
    statusYear: '',
    description: 'Presymptomatic SOD1-ALS refers to individuals who carry pathogenic SOD1 mutations but have not yet developed clinical symptoms. The ATLAS trial is evaluating tofersen for disease prevention in these at-risk individuals.',
    prevalence: '~1.1 per 100,000 expected to develop SOD1-ALS (UK Biobank); 93.4% of carriers asymptomatic',
    incidence: 'Variable penetrance by mutation type',
    globalBurden: 'Estimated 4x more carriers than clinically diagnosed patients',
    keyFindings: [
      'UK Biobank identified 122 individuals with pathogenic SOD1 variants; 93.4% asymptomatic',
      'Expected prevalence 4x higher than clinical estimates',
      'Blood neurofilament light chain (NfL) increases presymptomatically',
      'First-ever prevention trial in genetic ALS (ATLAS)',
      'Incomplete and age-related penetrance explains underdiagnosis'
    ],
    references: [
      { authors: 'Gagliardi D, et al.', year: 2025, title: 'High Prevalence of SOD1 Pathogenic Variants in UK Biobank', journal: 'Preprint', citations: 0 },
      { authors: 'Benatar M, et al.', year: 2023, title: 'Presymptomatic ALS: from characterization to prevention', journal: 'Curr Opin Neurol', citations: 14 },
      { authors: 'Brown CA, et al.', year: 2021, title: 'Estimated prevalence of SOD1/C9orf72 ALS', journal: 'Neuroepidemiology', citations: 118 }
    ],
    regulatory: {
      fda: 'ATLAS Phase 3 prevention trial ongoing',
      ema: 'Regulatory pathway being established for presymptomatic treatment'
    }
  },
  {
    id: 'fusals',
    name: 'FUS-ALS',
    abbrev: 'FUS-ALS',
    drug: 'Ulefnersen',
    target: 'FUS',
    partner: 'Otsuka',
    category: 'Neurology',
    status: 'Phase 3',
    statusYear: '',
    description: 'FUS-ALS is a genetic form of amyotrophic lateral sclerosis caused by mutations in the FUS gene. It is characterized by early onset and rapid progression compared to other ALS forms.',
    prevalence: '0.3-0.9% of all ALS patients carry FUS mutations',
    incidence: 'Rare; ~30-90 new FUS-ALS cases per year in US (estimated)',
    globalBurden: '~300-900 FUS-ALS patients globally',
    keyFindings: [
      'FUS-ALS characterized by early onset and rapid progression',
      'Most FUS mutations disrupt nuclear localization',
      'Different mutations cause markedly different age at onset',
      'FUS also implicated in ~5% of frontotemporal dementia',
      'Antisense oligonucleotide silencing of FUS in development'
    ],
    references: [
      { authors: 'Moens TG, et al.', year: 2025, title: 'ALS caused by FUS mutations: advances with broad implications', journal: 'Lancet Neurology', citations: 16 },
      { authors: 'Talbott E, et al.', year: 2016, title: 'The epidemiology of amyotrophic lateral sclerosis', journal: 'Handbook Clin Neurol', citations: 352 }
    ],
    regulatory: {
      fda: 'Phase 3 trial ongoing',
      ema: 'Orphan designation'
    }
  },
  {
    id: 'igan',
    name: 'IgA Nephropathy',
    abbrev: 'IgAN',
    drug: 'Sefaxersen',
    target: 'Complement Factor B',
    partner: 'Roche',
    category: 'Other',
    status: 'Phase 3',
    statusYear: '',
    description: 'IgA nephropathy (Berger disease) is the most common primary glomerulonephritis worldwide. It is caused by IgA immune complex deposition in the glomerular mesangium, leading to progressive kidney damage.',
    prevalence: '45 per million/year (Japan); 31 per million/year (France); higher in Asia',
    incidence: '0-10.7 per 100,000/year (varies by region and screening practices)',
    globalBurden: 'Most common primary glomerular disease globally; millions affected',
    keyFindings: [
      'IgAN more frequent in Asian populations due to screening programs',
      'Considerable geographic variation: west to east, south to north gradient',
      'High lifetime risk of kidney failure despite historical "indolent" label',
      'Genetic risk alleles explain some regional heterogeneity',
      'Many patients underdiagnosed due to lack of screening'
    ],
    references: [
      { authors: 'Ghaddar M, et al.', year: 2025, title: 'IgA Nephropathy: Epidemiology and Disease Risk Across the World', journal: 'Semin Nephrol', citations: 4 },
      { authors: 'Schena F, et al.', year: 2018, title: 'Epidemiology of IgA Nephropathy: A Global Perspective', journal: 'Semin Nephrol', citations: 317 },
      { authors: 'Zaidi O, et al.', year: 2024, title: 'IgA nephropathy epidemiology in APAC countries', journal: 'BMC Nephrology', citations: 12 }
    ],
    regulatory: {
      fda: 'Phase 3 ongoing',
      ema: 'Phase 3 ongoing'
    }
  },
  {
    id: 'apol1ckd',
    name: 'APOL1-Mediated Kidney Disease',
    abbrev: 'APOL1-CKD',
    drug: 'Opemalirsen',
    target: 'APOL1',
    partner: 'AstraZeneca',
    category: 'Other',
    status: 'Phase 3',
    statusYear: '',
    description: 'APOL1-mediated kidney disease is caused by high-risk variants in the APOL1 gene, which are common in individuals of African ancestry. These variants increase risk of focal segmental glomerulosclerosis and progressive CKD.',
    prevalence: '29.7% biallelic variants; 43% monoallelic variants (West African population)',
    incidence: '25% higher CKD risk with biallelic variants; 18% higher with monoallelic',
    globalBurden: 'Affects millions of individuals of African ancestry globally',
    keyFindings: [
      'APOL1 risk variants common in African ancestry populations (evolved for Trypanosoma resistance)',
      'Biallelic variants: 84% higher odds of FSGS; 25% higher odds of CKD',
      'Monoallelic variants also associated with increased CKD risk (18% higher)',
      'Major contributor to racial disparities in kidney disease',
      'High-risk variants present in ~13% of African Americans'
    ],
    references: [
      { authors: 'Gbadegesin R, et al.', year: 2024, title: 'APOL1 Bi- and Monoallelic Variants and CKD in West Africans', journal: 'N Engl J Med', citations: 18 },
      { authors: 'Ekulu P, et al.', year: 2020, title: 'Association of APOL1 with kidney disease in children', journal: 'Pediatr Nephrol', citations: 16 },
      { authors: 'Duran C, et al.', year: 2019, title: 'APOL1 Risk Variants in Afro-Descendants with CKD', journal: 'Int J Nephrol', citations: 9 }
    ],
    regulatory: {
      fda: 'Phase 3 ongoing',
      ema: 'Phase 3 ongoing'
    }
  },
  {
    id: 'lpa',
    name: 'Lp(a)-Elevated Cardiovascular Disease',
    abbrev: 'Lp(a)-CVD',
    drug: 'Pelacarsen',
    target: 'Apo(a)',
    partner: 'Novartis',
    category: 'Cardiometabolic',
    status: 'Phase 3',
    statusYear: '',
    description: 'Elevated lipoprotein(a) [Lp(a)] is a genetically determined, causal risk factor for atherosclerotic cardiovascular disease and aortic valve stenosis. Currently, no approved therapies specifically lower Lp(a).',
    prevalence: '~20% of global population at high risk due to elevated Lp(a); up to 1 billion people',
    incidence: '>25% of ASCVD patients have Lp(a) >50 mg/dL',
    globalBurden: '~1 billion people at high risk globally',
    keyFindings: [
      'One in five people at high CVD risk due to high Lp(a)',
      'Lp(a) levels >90% genetically determined',
      'Highest levels in people of African ancestry; lowest in East Asia',
      '17% higher in post-menopausal women vs men',
      'Causally associated with coronary disease, stroke, and aortic stenosis'
    ],
    references: [
      { authors: 'Nordestgaard B, et al.', year: 2024, title: 'Lipoprotein(a) and cardiovascular disease', journal: 'Lancet', citations: 87 },
      { authors: 'Arsenault B, et al.', year: 2022, title: 'Lp(a) and cardiovascular/valvular diseases: genetic epidemiology', journal: 'Atherosclerosis', citations: 81 },
      { authors: 'Nissen S, et al.', year: 2022, title: 'Lp(a) levels in global ASCVD population', journal: 'Open Heart', citations: 88 }
    ],
    regulatory: {
      fda: 'Lp(a)HORIZON Phase 3 cardiovascular outcomes trial ongoing',
      ema: 'Phase 3 ongoing'
    }
  },
  {
    id: 'attrcm',
    name: 'ATTR Cardiomyopathy',
    abbrev: 'ATTR-CM',
    drug: 'Eplontersen',
    target: 'TTR',
    partner: 'AstraZeneca',
    category: 'Cardiometabolic',
    status: 'Phase 3',
    statusYear: 'CARDIO-TTRansform',
    description: 'Transthyretin amyloid cardiomyopathy (ATTR-CM) is caused by misfolded TTR protein deposition in the heart, leading to restrictive cardiomyopathy. It includes hereditary (ATTRv-CM) and more common wild-type (ATTRwt-CM) forms.',
    prevalence: '6.3% in HFpEF with wall thickening; 28% in elderly with red flags; significantly underdiagnosed',
    incidence: '14.4-26.7 per million annually (ATTRwt)',
    globalBurden: 'Estimated 300,000-500,000 patients globally; vast majority undiagnosed',
    keyFindings: [
      '18-28% of elderly with HF, CTS, and/or LV hypertrophy have undiagnosed ATTR-CM',
      'Prevalence increases dramatically with age (>40% in those ≥85 years)',
      'Much more common in males (10.1%) vs females (2.2%)',
      'Wild-type ATTR-CM accounts for ~95% of cases in screening studies',
      'Systematic screening dramatically increases diagnosis rates'
    ],
    references: [
      { authors: 'Yun S, et al.', year: 2024, title: 'International prevalence of ATTR-CM in HFpEF', journal: 'Amyloid', citations: 7 },
      { authors: 'AbouEzzeddine O, et al.', year: 2021, title: 'Prevalence of ATTR-CM in HFpEF', journal: 'JAMA Cardiol', citations: 134 },
      { authors: 'Aimo A, et al.', year: 2025, title: 'ATTR-CM prevalence in elderly with red flags (CAPTURE study)', journal: 'Eur Heart J Suppl', citations: 0 }
    ],
    regulatory: {
      fda: 'CARDIO-TTRansform Phase 3 results expected 2026',
      ema: 'Phase 3 ongoing'
    }
  },

  // ============= PHASE 2 =============
  {
    id: 'msa',
    name: 'Multiple System Atrophy',
    abbrev: 'MSA',
    drug: 'ION464',
    target: 'SNCA (α-synuclein)',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 2',
    statusYear: '',
    description: 'Multiple system atrophy is a progressive neurodegenerative disorder characterized by autonomic dysfunction, parkinsonism, and cerebellar ataxia. MSA-P (parkinsonian) and MSA-C (cerebellar) are the two main subtypes. ION464 also being evaluated for Parkinson\'s disease.',
    prevalence: '0.5-17 per 100,000 (varies by region); 12.4 per 100,000 US (age-adjusted)',
    incidence: '0.49-3.0 per 100,000 person-years',
    globalBurden: '~41,000 patients in the US; higher prevalence in Japan (17 per 100,000)',
    keyFindings: [
      'Mean age at onset: 55-65 years',
      'Median survival: 6-10 years from symptom onset',
      'Male predominance (crude prevalence: 2.75 vs 1.19 per 100,000)',
      'Higher prevalence in Japan (17 per 100,000) vs Europe',
      'Diagnostic delay: ~36 months'
    ],
    references: [
      { authors: 'Kaplan S.', year: 2024, title: 'Prevalence of MSA: A literature review', journal: 'Rev Neurol', citations: 11 },
      { authors: 'Kaplan S, et al.', year: 2023, title: 'Prevalence and incidence of MSA in the USA', journal: 'Park Relat Disord', citations: 5 },
      { authors: 'Erro Aguirre ME, et al.', year: 2024, title: 'Epidemiology of MSA in Navarre, Spain', journal: 'J Neurol', citations: 5 }
    ],
    regulatory: {
      fda: 'Phase 2 data expected',
      ema: 'No specific designation'
    }
  },
  {
    id: 'alzheimer',
    name: "Alzheimer's Disease",
    abbrev: 'AD',
    drug: 'IONIS-MAPTRx',
    target: 'TAU',
    partner: 'Biogen',
    category: 'Neurology',
    status: 'Phase 2',
    statusYear: '',
    description: "Alzheimer's disease is the most common cause of dementia, characterized by amyloid-β plaques and tau neurofibrillary tangles. Tau shows stronger correlation with symptom severity than amyloid, making it an attractive therapeutic target.",
    prevalence: '~47 million globally (2020); ~6 million in US; projected >130 million by 2050',
    incidence: 'Increases exponentially with age',
    globalBurden: '~47 million patients; leading cause of dementia; ~$355 billion annual cost (US)',
    keyFindings: [
      'Most common cause of dementia in elderly',
      'Tau pathology correlates better with symptoms than amyloid',
      'Lifetime risk: 41.9% (women) vs 33.6% (men) with biomarker positivity',
      'MCI to AD dementia progression: 40-75% depending on biomarkers',
      'Diagnostic delay and underdiagnosis remain significant challenges'
    ],
    references: [
      { authors: 'Congdon E, et al.', year: 2023, title: 'Tau-targeting therapies for Alzheimer disease', journal: 'Nature Rev Neurol', citations: 183 },
      { authors: 'Tahami Monfared A, et al.', year: 2022, title: 'Alzheimers Disease: Epidemiology and Clinical Progression', journal: 'Neurol Ther', citations: 376 },
      { authors: 'Kim AY, et al.', year: 2024, title: 'Alzheimers disease treatment–yesterday, today, tomorrow', journal: 'Front Pharmacol', citations: 47 }
    ],
    regulatory: {
      fda: 'Phase 2 ongoing',
      ema: 'Phase 2 ongoing'
    }
  },
  {
    id: 'acutehtn',
    name: 'Acute Severe Hypertension',
    abbrev: 'Acute HTN',
    drug: 'Tonlamarsen',
    target: 'Angiotensinogen',
    partner: 'Kardigan',
    category: 'Cardiometabolic',
    status: 'Phase 2',
    statusYear: '',
    description: 'Acute severe/resistant hypertension represents a critical unmet need, with approximately 10% of treated hypertensive patients having true-resistant hypertension despite optimal therapy with ≥3 medications.',
    prevalence: '10.3% true-resistant HTN among treated hypertensives; 31.1% global HTN prevalence (1.39 billion)',
    incidence: 'Hypertension prevalence increasing globally',
    globalBurden: '~1.39 billion people with hypertension globally; ~140 million with resistant HTN',
    keyFindings: [
      'True-resistant hypertension: 10.3% of treated patients',
      'Resistant HTN highest in CKD patients (22.9%)',
      'Global hypertension prevalence: 31.1% of adults',
      'Higher HTN prevalence in LMICs (31.5%) vs high-income countries (28.5%)',
      'Leading cause of cardiovascular disease and premature death worldwide'
    ],
    references: [
      { authors: 'Noubiap J, et al.', year: 2018, title: 'Global prevalence of resistant hypertension: meta-analysis', journal: 'Heart', citations: 262 },
      { authors: 'Mills K, et al.', year: 2020, title: 'The global epidemiology of hypertension', journal: 'Nature Rev Nephrol', citations: 2809 }
    ],
    regulatory: {
      fda: 'Phase 2 ongoing',
      ema: 'Phase 2 ongoing'
    }
  },
  {
    id: 'shtg2',
    name: 'Severe Hypertriglyceridemia',
    abbrev: 'sHTG-775',
    drug: 'ION775 (ApoC-III)',
    target: 'ApoC-III',
    partner: 'Ionis Owned',
    category: 'Cardiometabolic',
    status: 'Phase 2',
    statusYear: '',
    description: 'ION775 is a next-generation ApoC-III targeting antisense therapy for severe hypertriglyceridemia, designed with improved potency and dosing convenience.',
    prevalence: '1.14% (TG >500 mg/dL); 0.19% (TG >886 mg/dL)',
    incidence: '24-39 per 100,000 person-years',
    globalBurden: '~3.8 million adults with TG >500 mg/dL in the US',
    keyFindings: [
      'Next-generation ApoC-III inhibitor with improved properties',
      'sHTG associated with pancreatitis and cardiovascular disease',
      'Targeting same pathway as approved TRYNGOLZA (olezarsen)',
      'Potential for improved dosing convenience',
      'Multiple mechanisms contribute to elevated triglycerides'
    ],
    references: [
      { authors: 'Baass A, et al.', year: 2025, title: 'Prevalence, incidence, and definition of severe hypertriglyceridemia', journal: 'J Clin Lipidol', citations: 0 }
    ],
    regulatory: {
      fda: 'Phase 2 ongoing',
      ema: 'Phase 2 ongoing'
    }
  },

  // ============= PHASE 1/2 =============
  {
    id: 'prion',
    name: 'Prion Disease',
    abbrev: 'PrD',
    drug: 'ION717',
    target: 'PRNP',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 1/2',
    statusYear: '',
    description: 'Prion diseases are fatal, transmissible neurodegenerative disorders caused by misfolded prion proteins (PrP). They include sporadic Creutzfeldt-Jakob disease (sCJD), genetic forms (gCJD, FFI, GSS), and acquired forms (vCJD, iCJD).',
    prevalence: '~1 per 1,000,000 per year (incidence = prevalence due to rapid fatality)',
    incidence: '0.85-1.0 per 1,000,000 per year globally',
    globalBurden: '27,872 total cases reported globally 1993-2020; ~500 deaths/year in US',
    keyFindings: [
      'Sporadic CJD accounts for ~85% of cases',
      'Genetic forms: ~11% of cases',
      'Median survival: ~6 months from diagnosis',
      'Japan has highest genetic prion disease proportion (V180I mutation)',
      '232 vCJD cases reported worldwide (mostly UK)'
    ],
    references: [
      { authors: 'Gao L, et al.', year: 2024, title: 'Updated global epidemiology atlas of human prion diseases', journal: 'Front Public Health', citations: 8 },
      { authors: 'Nozaki I, et al.', year: 2010, title: 'Prospective 10-year surveillance of prion diseases in Japan', journal: 'Brain', citations: 189 },
      { authors: 'Sun Y, et al.', year: 2020, title: 'Incidence and mortality of prion diseases in Taiwan', journal: 'Clin Epidemiol', citations: 15 }
    ],
    regulatory: {
      fda: 'IND active; Phase 1/2 trial ongoing',
      ema: 'No specific designation yet'
    }
  },
  {
    id: 'pmd',
    name: 'Pelizaeus-Merzbacher Disease',
    abbrev: 'PMD',
    drug: 'ION356',
    target: 'PLP1',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 1',
    statusYear: '',
    description: 'Pelizaeus-Merzbacher disease is an X-linked leukodystrophy caused by mutations in the PLP1 gene, resulting in hypomyelination of the central nervous system. It primarily affects males and causes progressive neurological deterioration.',
    prevalence: '1 in 200,000-500,000 males; part of leukodystrophy spectrum (2.05-3.04 per 100,000)',
    incidence: 'Rare; <100 new cases per year in US',
    globalBurden: 'Estimated 1,000-2,500 patients globally',
    keyFindings: [
      'X-linked inheritance; primarily affects males',
      'Part of the hypomyelinating leukodystrophy spectrum',
      'Three clinical forms: connatal (severe), classic, and spastic paraplegia',
      'Pelizaeus-Merzbacher-like disease may be more prevalent than classic PMD',
      'No approved disease-modifying treatments'
    ],
    references: [
      { authors: 'Valk J, et al.', year: 2019, title: 'Pelizaeus-Merzbacher disease', journal: 'Dev Med Child Neurol', citations: 131 },
      { authors: 'Alfadhel M, et al.', year: 2021, title: 'Leukodystrophy Spectrum in Saudi Arabia', journal: 'Front Pediatrics', citations: 21 }
    ],
    regulatory: {
      fda: 'Phase 1 ongoing',
      ema: 'Orphan designation'
    }
  },
  {
    id: 'mecp2',
    name: 'MECP2 Duplication Syndrome',
    abbrev: 'MDS',
    drug: 'ION440',
    target: 'MECP2',
    partner: 'Ionis Owned',
    category: 'Neurology',
    status: 'Phase 1',
    statusYear: '',
    description: 'MECP2 duplication syndrome is a rare X-linked neurodevelopmental disorder caused by duplication of the MECP2 gene. It primarily affects males and causes intellectual disability, developmental delay, hypotonia, seizures, and recurrent respiratory infections.',
    prevalence: '1 in 150,000 live births (males); 0.65 per 100,000 all births (Australia)',
    incidence: '0.07-0.12 per 100,000 person-years',
    globalBurden: 'Estimated 2,000-5,000 patients globally',
    keyFindings: [
      'Almost exclusively affects males',
      'Birth prevalence: 1/100,000 for males (Australia)',
      'Recurrent pneumonia in 75% of patients; major cause of mortality',
      'Only 50% survive past age 25',
      'Related to Rett syndrome (loss-of-function in same gene)'
    ],
    references: [
      { authors: 'Giudice-Nairn P, et al.', year: 2019, title: 'Incidence, prevalence and clinical features of MECP2 duplication syndrome in Australia', journal: 'J Paediatr Child Health', citations: 32 },
      { authors: 'Ta D, et al.', year: 2022, title: 'A brief history of MECP2 duplication syndrome: 20 years of clinical understanding', journal: 'Orphanet J Rare Dis', citations: 31 }
    ],
    regulatory: {
      fda: 'Phase 1 ongoing',
      ema: 'Orphan designation'
    }
  },
  {
    id: 'plncm',
    name: 'PLN Cardiomyopathy',
    abbrev: 'PLN-CM',
    drug: 'ION826',
    target: 'PLN',
    partner: 'AstraZeneca',
    category: 'Cardiometabolic',
    status: 'Phase 1',
    statusYear: '',
    description: 'Phospholamban (PLN) cardiomyopathy is a genetic heart disease caused by mutations in the PLN gene, most notably the R14del mutation common in the Netherlands. It leads to arrhythmogenic cardiomyopathy and/or dilated cardiomyopathy with high risk of heart failure and sudden death.',
    prevalence: 'R14del: ~1,600 identified carriers in Netherlands; 25% of Dutch heart transplants; 3-5% of cardiomyopathy cases',
    incidence: 'Rare globally; founder effect in Netherlands',
    globalBurden: '~700 symptomatic R14del carriers in Netherlands; rare elsewhere',
    keyFindings: [
      'R14del most prevalent cardiomyopathy-related mutation in Netherlands',
      '~25% of Dutch cardiac transplant patients carry R14del',
      '~1,600 carriers identified in Netherlands (founder effect from ~1300 AD)',
      'Characterized by low-voltage ECG and high ventricular arrhythmia frequency',
      'Gene therapy in development for PLN cardiomyopathy'
    ],
    references: [
      { authors: 'Hof I, et al.', year: 2018, title: 'Prevalence and cardiac phenotype of patients with PLN mutation', journal: 'Neth Heart J', citations: 66 },
      { authors: 'Deiman F, et al.', year: 2025, title: 'DECIPHER-PLN cohort: R14del cardiomyopathy', journal: 'Neth Heart J', citations: 2 },
      { authors: 'van der Meer P, et al.', year: 2023, title: 'Cardiomyopathy due to PLN mutation', journal: 'Ned Tijdschr Geneeskd', citations: 2 }
    ],
    regulatory: {
      fda: 'Phase 1 ongoing',
      ema: 'Phase 1 ongoing'
    }
  },
  {
    id: 'hd993',
    name: "Huntington's Disease (SNP-selective)",
    abbrev: 'HD-SNP',
    drug: 'ION993',
    target: 'HTT-SNP',
    partner: 'Roche',
    category: 'Neurology',
    status: 'Phase 1',
    statusYear: '',
    description: 'ION993 is a SNP-selective antisense oligonucleotide designed to selectively silence the mutant huntingtin allele while preserving wild-type HTT expression. This approach may address limitations of non-selective HTT lowering.',
    prevalence: '4.88 per 100,000 (global pooled); 5.70 per 100,000 (Europe/NA/Australia)',
    incidence: '0.48 per 100,000 person-years',
    globalBurden: '~30,000 symptomatic patients in US; ~200,000 at-risk',
    keyFindings: [
      'Significantly lower HD prevalence in Asian populations (0.40 per 100,000)',
      'HD prevalence increasing 15-20% per decade (improved diagnosis, survival)',
      'Mean age of onset: 35-45 years',
      'SNP-selective approach targets ~50% of HD patients with specific haplotypes',
      'Aims to preserve wild-type HTT function unlike non-selective approaches'
    ],
    references: [
      { authors: 'Medina A, et al.', year: 2022, title: 'Prevalence and Incidence of HD: Updated Systematic Review', journal: 'Movement Disorders', citations: 146 },
      { authors: 'Pringsheim T, et al.', year: 2012, title: 'Incidence and prevalence of HD: systematic review', journal: 'Movement Disorders', citations: 565 }
    ],
    regulatory: {
      fda: 'Phase 1 ongoing',
      ema: 'Phase 1 ongoing'
    }
  },

  // ============= PARTNERED =============
  {
    id: 'huntington',
    name: "Huntington's Disease",
    abbrev: 'HD',
    drug: 'Tominersen',
    target: 'HTT',
    partner: 'Roche',
    category: 'Neurology',
    status: 'Partnered',
    statusYear: 'Roche',
    description: "Huntington's disease is an inherited neurodegenerative disorder caused by CAG repeat expansion in the HTT gene. It causes progressive chorea, cognitive decline, and psychiatric symptoms, typically manifesting in mid-adulthood.",
    prevalence: '4.88 per 100,000 (global pooled); 5.70 per 100,000 (Europe/NA/Australia)',
    incidence: '0.48 per 100,000 person-years',
    globalBurden: '~30,000 symptomatic patients in US; ~200,000 at-risk',
    keyFindings: [
      'Significantly lower prevalence in Asian populations (0.40 per 100,000)',
      'Prevalence increasing 15-20% per decade (improved diagnosis, survival)',
      'Mean age of onset: 35-45 years',
      'Juvenile HD (<20 years): ~5-10% of cases',
      'Difference explained by huntingtin gene haplotype distribution'
    ],
    references: [
      { authors: 'Medina A, et al.', year: 2022, title: 'Prevalence and Incidence of HD: Updated Systematic Review', journal: 'Movement Disorders', citations: 146 },
      { authors: 'Pringsheim T, et al.', year: 2012, title: 'Incidence and prevalence of HD: systematic review', journal: 'Movement Disorders', citations: 565 },
      { authors: 'Rawlins M, et al.', year: 2016, title: 'The Prevalence of Huntingtons Disease', journal: 'Neuroepidemiology', citations: 202 }
    ],
    regulatory: {
      fda: 'GENERATION-HD1 trial discontinued 2021; ongoing development',
      ema: 'Ongoing partnership with Roche'
    }
  },
  {
    id: 'pv',
    name: 'Polycythemia Vera',
    abbrev: 'PV',
    drug: 'Sapablursen',
    target: 'TMPRSS6',
    partner: 'Ono',
    category: 'Other',
    status: 'Partnered',
    statusYear: 'Ono',
    description: 'Polycythemia vera is a chronic myeloproliferative neoplasm characterized by increased red blood cell production, often with elevated white cells and platelets. It carries significant thrombotic risk and can progress to myelofibrosis or acute leukemia.',
    prevalence: '28.6 per 100,000 (Germany); 22-44 per 100,000 (US estimates)',
    incidence: '2.6-3.3 per 100,000 per year',
    globalBurden: '~150,000-200,000 patients in the US',
    keyFindings: [
      'JAK2 V617F mutation present in >95% of cases',
      'Peak incidence in ages 50-70 years',
      '83% of patients at high thromboembolic risk',
      'Hydroxyurea is first-line; ~64% develop intolerance/resistance',
      'Increasing incidence over time (better ascertainment)'
    ],
    references: [
      { authors: 'Manz KC, et al.', year: 2025, title: 'Prevalence, incidence, and thromboembolic events in PV', journal: 'Ann Hematol', citations: 0 },
      { authors: 'Berglund S, et al.', year: 1992, title: 'Incidence of polycythemia vera in a defined population', journal: 'Eur J Haematol', citations: 67 }
    ],
    regulatory: {
      fda: 'Fast Track & Orphan Drug Designation; Ono advancing Phase 3',
      ema: 'Ono Phase 3 development'
    }
  },
  {
    id: 'hbv',
    name: 'Chronic Hepatitis B',
    abbrev: 'CHB',
    drug: 'Bepirovirsen',
    target: 'HBV',
    partner: 'GSK',
    category: 'Other',
    status: 'Partnered',
    statusYear: 'GSK',
    description: 'Chronic hepatitis B is a serious viral infection causing liver inflammation, cirrhosis, and hepatocellular carcinoma. While more common than other rare diseases, achieving functional cure remains a major unmet need.',
    prevalence: '3.61% globally (~248 million HBsAg+ individuals)',
    incidence: 'Variable by region; declining with vaccination',
    globalBurden: '~248 million chronic carriers; ~900,000 deaths annually',
    keyFindings: [
      'Highest endemicity: Africa (8.83%), Western Pacific (5.26%)',
      'Wide variation: 0.20% (Mexico) to 22.38% (South Sudan)',
      'Functional cure (<5%) with current therapies',
      'Major risk factor for liver cancer and cirrhosis',
      'Vaccination has dramatically reduced pediatric infection rates'
    ],
    references: [
      { authors: 'Schweitzer A, et al.', year: 2015, title: 'Worldwide prevalence of chronic HBV: systematic review', journal: 'Lancet', citations: 2420 },
      { authors: 'Ott JJ, et al.', year: 2012, title: 'Global epidemiology of HBV infection', journal: 'Vaccine', citations: 1813 },
      { authors: 'Schmit N, et al.', year: 2020, title: 'Global burden of chronic HBV infection', journal: 'Int J Epidemiol', citations: 59 }
    ],
    regulatory: {
      fda: 'B-Well 1 & B-Well 2 Phase 3 positive; filings planned Q1 2026',
      ema: 'Regulatory filings planned 2026'
    }
  }
];

export default function IonisRareDiseaseDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const cardsPerView = 3;

  const culturePrinciples = [
    "WE KNOW that patients depend on us.",
    "WE ARE RESPONSIBLE for helping to create the future.",
    "WE BELIEVE that the future will be defined by outstanding people and we are committed to recruiting, developing, motivating and rewarding them.",
    "WE ARE COMMITTED to planned and well-managed change.",
    "WE HAVE THE COURAGE to tackle tough problems with determination and humor.",
    "WE KNOW that we depend on each other. We treat one another fairly and with respect. We are committed to the well-being and growth of every person in the organization.",
    "WE STRIVE for excellence. Mistakes made in the pursuit of challenging objectives are accepted.",
    "WE ENCOURAGE diversity in our work force. Prejudicial barriers to human potential and productivity are foreign to our values.",
    "WE BELIEVE that open debate and the free expression of ideas from all individuals lead to the best decisions. We interrogate concepts. We challenge hypotheses. We support people.",
    "WE ARE COMMITTED to getting the job done efficiently, on time and with the resources available.",
    "WE HAVE A PASSION to learn, to build, to grow, to create, to develop and to market new drugs."
  ];
  const [principleIndex, setPrincipleIndex] = useState(0);
  const [principleFade, setPrincipleFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrincipleFade(false);
      setTimeout(() => {
        setPrincipleIndex(i => (i + 1) % culturePrinciples.length);
        setPrincipleFade(true);
      }, 600);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const totalCitations = diseases.reduce((sum, d) => 
    sum + d.references.reduce((s, r) => s + r.citations, 0), 0
  );

  const filteredDiseases = diseases.filter(d => {
    if (filterCategory !== 'all' && d.category !== filterCategory) return false;
    if (filterStatus !== 'all') {
      if (filterStatus === 'approved' && !d.status.includes('Approved')) return false;
      if (filterStatus === 'phase3' && !d.status.includes('Phase 3')) return false;
      if (filterStatus === 'phase2' && !d.status.includes('Phase 2')) return false;
      if (filterStatus === 'phase1' && !d.status.includes('Phase 1')) return false;
      if (filterStatus === 'partnered' && !d.status.includes('Partnered')) return false;
    }
    return true;
  });

  const getStatusStyle = (status) => {
    if (status.includes('Approved')) return { background: '#a0005a', color: 'white' };
    if (status.includes('Phase 3')) return { background: '#d70264', color: 'white' };
    if (status.includes('Phase 2')) return { background: '#eb6e0f', color: 'white' };
    if (status.includes('Phase 1')) return { background: '#E8E8E8', color: '#333' };
    if (status.includes('Partnered')) return { background: '#F5F5F5', color: '#a0005a', border: '1px solid #a0005a' };
    return { background: '#E8E8E8', color: '#333' };
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Neurology': return '#2563eb';
      case 'Cardiometabolic': return '#dc2626';
      case 'Other': return '#059669';
      default: return '#666';
    }
  };

  // Count by status
  const approvedCount = diseases.filter(d => d.status.includes('Approved')).length;
  const phase3Count = diseases.filter(d => d.status.includes('Phase 3')).length;
  const phase2Count = diseases.filter(d => d.status.includes('Phase 2')).length;
  const phase1Count = diseases.filter(d => d.status.includes('Phase 1')).length;
  const partneredCount = diseases.filter(d => d.status.includes('Partnered')).length;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FFFFFF',
      fontFamily: "'Source Sans Pro', 'Segoe UI', -apple-system, sans-serif",
      color: '#333333'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700&display=swap');
        
        * { box-sizing: border-box; }
        
        .ionis-header-bar {
          height: 4px;
          background: linear-gradient(90deg, #a0005a 0%, #d70264 100%);
        }
        
        .nav-pill-bar {
          display: inline-flex;
          background: #f3f3f3;
          border-radius: 999px;
          padding: 4px;
          gap: 2px;
        }
        .nav-item {
          position: relative;
          padding: 12px 28px;
          border: none;
          background: transparent;
          color: #666666;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border-radius: 999px;
          font-family: inherit;
          display: flex;
          align-items: center;
        }
        .nav-item:hover {
          color: #a0005a;
          background: rgba(160, 0, 90, 0.06);
        }
        .nav-item.active {
          color: white;
          background: #a0005a;
        }
        .nav-dropdown {
          position: relative;
          display: flex;
          align-items: stretch;
        }
        .nav-dropdown .dropdown-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          min-width: 280px;
          z-index: 100;
          padding: 8px 0;
        }
        .nav-dropdown:hover .dropdown-menu {
          display: block;
        }
        .dropdown-menu a {
          display: block;
          padding: 10px 20px;
          color: #333;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.15s;
        }
        .dropdown-menu a:hover {
          background: #f5f0f3;
          color: #a0005a;
        }
        
        .disease-card {
          background: #FFFFFF;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          padding: 24px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .disease-card:hover {
          border-color: #a0005a;
          box-shadow: 0 4px 20px rgba(165, 0, 80, 0.1);
        }
        
        .stat-card {
          background: #FAFAFA;
          border: 1px solid #E8E8E8;
          border-radius: 8px;
          padding: 20px;
        }
        
        .ionis-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #a0005a;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          font-family: inherit;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .ionis-btn:hover {
          background: #7a0048;
        }
        
        .ionis-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          color: #a0005a;
          border: 2px solid #a0005a;
          padding: 10px 22px;
          border-radius: 25px;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .ionis-btn-outline:hover {
          background: #FFF5F8;
        }
        
        .reference-item {
          background: #FAFAFA;
          border-left: 4px solid #a0005a;
          padding: 16px 20px;
          margin: 12px 0;
          border-radius: 0 8px 8px 0;
        }
        
        .status-badge {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .category-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        
        .filter-select {
          padding: 8px 16px;
          border: 1px solid #E0E0E0;
          border-radius: 6px;
          font-family: inherit;
          font-size: 14px;
          background: #f5f5f5;
          color: #333;
          cursor: pointer;
        }
        .filter-select:focus {
          outline: none;
          border-color: #a0005a;
        }

        .diagonal-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 60px,
            rgba(165, 0, 80, 0.03) 60px,
            rgba(165, 0, 80, 0.03) 120px
          );
          pointer-events: none;
        }
        
        .pipeline-summary {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }
        .pipeline-summary-item {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }
      `}</style>

      {/* Development Banner */}
      <div style={{
        background: 'linear-gradient(90deg, #eb6e0f 0%, #d70264 100%)',
        color: 'white',
        padding: '10px 20px',
        textAlign: 'center',
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '0.5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10
      }}>
        <span style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '3px 10px',
          borderRadius: 4,
          fontSize: 11,
          fontWeight: 700,
          textTransform: 'uppercase'
        }}>BETA</span>
        <span>This dashboard is under active development. Data and features may change.</span>
      </div>

      {/* Header Bar */}
      <div className="ionis-header-bar"></div>

      {/* Header */}
      <header style={{
        background: '#FFFFFF',
        borderBottom: '1px solid #E0E0E0',
        padding: '16px 40px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              {/* Official Ionis Logo */}
              <svg width="160" height="55" viewBox="0 0 573.97 196.37" fill="none">
                <defs>
                  <linearGradient id="desktop-logo-linear-gradient" x1="322.75" y1="62.95" x2="375.92" y2="62.95" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#eb6e0f"></stop>
                    <stop offset="0.7" stopColor="#d70264"></stop>
                  </linearGradient>
                  <linearGradient id="desktop-logo-linear-gradient-2" x1="115.8" y1="254.62" x2="176.85" y2="254.62" gradientTransform="matrix(1, -0.02, 0.02, 1, 201.09, -216.03)" gradientUnits="userSpaceOnUse">
                    <stop offset="0.3" stopColor="#d70264"></stop>
                    <stop offset="1" stopColor="#a0005a"></stop>
                  </linearGradient>
                </defs>
                <g>
                  <rect fill="#a0005a" y="47.81" width="36.38" height="146.8"></rect>
                  <path fill="#a0005a" d="M132.68,44.81c42.8,0,74.9,32.1,74.9,74.9s-32.1,74.9-74.9,74.9-74.9-32.1-74.9-74.9,32.1-74.9,74.9-74.9m0,36.38C110,81.19,94.16,97,94.16,119.71s15.83,38.52,38.52,38.52,38.52-15.84,38.52-38.52-15.84-38.52-38.52-38.52"></path>
                  <polygon fill="#a0005a" points="322.52 125.41 261.93 48.17 261.69 47.85 261.68 47.85 261.66 47.83 261.64 47.85 228.98 47.85 228.98 194.61 265.36 194.61 265.36 111.48 330.47 194.61 360.65 194.61 360.65 91.19 322.52 125.41"></polygon>
                  <rect fill="#a0005a" x="390.6" y="47.8" width="36.38" height="146.8"></rect>
                  <path fill="#a0005a" d="M445.59,172l22.7-27.1C483,156.45,499,162.55,516,162.55c11.13,0,18-3.79,18-10.09V152c0-6.3-5.84-9.45-26-14.28-31.3-7.15-55.46-16-55.46-46v-.42c0-27.31,21.64-47.06,56.93-47.06,25,0,44.55,6.72,60.51,19.54L549.59,92.58c-13.44-9.66-28.15-14.49-41.18-14.49-9.87,0-15.7,4-15.7,9.45V88c0,6.72,6.05,9.61,26.63,14.29,33.22,7.55,54.63,19.93,54.63,45.8v.42c0,30-23.75,47.9-59.46,47.9C488.46,196.37,463.87,188.18,445.59,172Z"></path>
                  <g id="graphic">
                    <path fill="#eb6e0f" d="M322.75,119.21l32.3-29.59c8.53-7.5,13.42-17.3,13.42-28.66v-.14L322.75,102Z"></path>
                    <path fill="url(#desktop-logo-linear-gradient)" d="M322.75,95.81,362.37,60a39.67,39.67,0,0,0,13.55-29.86L322.75,77.57Z"></path>
                    <path fill="url(#desktop-logo-linear-gradient-2)" d="M382.38,0,322.75,52.86V71.11l46.05-41.3A39.48,39.48,0,0,0,382.38,0Z"></path>
                  </g>
                </g>
              </svg>
              <div style={{ borderLeft: '2px solid #a0005a', paddingLeft: 24, marginLeft: 8 }}>
                <span style={{
                  color: '#a0005a',
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.5px'
                }}>Epidemiology Dashboard</span>
              </div>
              </div> {/* end logo row */}

              {/* Navigation with Category Dropdowns */}
              <nav className="nav-pill-bar" style={{ marginTop: 12 }}>
                <button
                  className={`nav-item ${activeTab === 'overview' && !selectedDisease ? 'active' : ''}`}
                  onClick={() => { setActiveTab('overview'); setSelectedDisease(null); }}
                >
                  Overview
                </button>
                {['Neurology', 'Cardiometabolic', 'Other'].map(cat => (
                  <div key={cat} className="nav-dropdown">
                    <span className={`nav-item ${selectedDisease && selectedDisease.category === cat ? 'active' : ''}`}>
                      {cat === 'Other' ? 'Other Specialities' : cat}
                    </span>
                    <div className="dropdown-menu">
                      {diseases.filter(d => d.category === cat).map(d => (
                        <a
                          key={d.id}
                          onClick={() => { setActiveTab(d.id); setSelectedDisease(d); }}
                        >
                          {d.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div> {/* end left column */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '40px' }}>
        
        {activeTab === 'overview' && (
          <div>
            {/* Hero Section */}
            <section style={{ marginBottom: 48, position: 'relative' }}>
              <div style={{ 
                background: '#a0005a',
                borderRadius: 12,
                padding: '24px 48px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div className="diagonal-pattern" style={{
                  background: 'repeating-linear-gradient(-45deg, transparent, transparent 60px, rgba(255,255,255,0.03) 60px, rgba(255,255,255,0.03) 120px)'
                }}></div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <p style={{ fontSize: 24, lineHeight: 1.7, color: 'white', marginBottom: 28, maxWidth: 950, fontWeight: 400 }}>
                    Comprehensive epidemiology data across <strong style={{ color: 'white', fontWeight: 700 }}>{diseases.length} disease indications</strong> in 
                    Ionis Pharmaceuticals' pipeline, spanning <strong style={{ color: '#eb6e0f', fontWeight: 700 }}>neurology</strong>, 
                    <strong style={{ color: '#eb6e0f', fontWeight: 700 }}> cardiometabolic disease</strong>, and 
                    <strong style={{ color: '#eb6e0f', fontWeight: 700 }}> other high-need areas</strong>.
                  </p>
                  
                  {/* Pipeline Summary */}
                  <div className="pipeline-summary">
                    <span className="pipeline-summary-item" style={{ background: '#a0005a', color: 'white', border: '2.5px solid #eb6e0f' }}>
                      {approvedCount} Approved
                    </span>
                    <span className="pipeline-summary-item" style={{ background: '#d70264', color: 'white' }}>
                      {phase3Count} Phase 3
                    </span>
                    <span className="pipeline-summary-item" style={{ background: '#eb6e0f', color: 'white' }}>
                      {phase2Count} Phase 2
                    </span>
                    <span className="pipeline-summary-item" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                      {phase1Count} Phase 1
                    </span>
                    <span className="pipeline-summary-item" style={{ background: '#6b7280', color: 'white' }}>
                      {partneredCount} Partnered
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Filters */}
            <section style={{ marginBottom: 24, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: '#666' }}>Filter by:</span>
              <select 
                className="filter-select"
                value={filterCategory}
                onChange={(e) => { setFilterCategory(e.target.value); setCarouselIndex(0); }}
              >
                <option value="all">All Categories</option>
                <option value="Neurology">Neurology</option>
                <option value="Cardiometabolic">Cardiometabolic</option>
                <option value="Other">Other</option>
              </select>
              <select 
                className="filter-select"
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setCarouselIndex(0); }}
              >
                <option value="all">All Stages</option>
                <option value="approved">FDA Approved</option>
                <option value="phase3">Phase 3</option>
                <option value="phase2">Phase 2</option>
                <option value="phase1">Phase 1</option>
                <option value="partnered">Partnered</option>
              </select>
              <span style={{ color: '#888', fontSize: 14 }}>
                Showing {filteredDiseases.length} of {diseases.length} indications
              </span>
            </section>

            {/* Disease Carousel */}
            <section>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button
                  onClick={() => setCarouselIndex(Math.max(0, carouselIndex - cardsPerView))}
                  disabled={carouselIndex === 0}
                  style={{
                    width: 40, height: 40, borderRadius: '50%', border: '1px solid #ddd',
                    background: carouselIndex === 0 ? '#f5f5f5' : 'white',
                    color: carouselIndex === 0 ? '#ccc' : '#a0005a',
                    fontSize: 20, fontWeight: 700, cursor: carouselIndex === 0 ? 'default' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}
                >&#8249;</button>
                <div style={{ overflow: 'hidden', flex: 1 }}>
                  <div style={{
                    display: 'flex', gap: 24,
                    transform: `translateX(-${carouselIndex * (100 / cardsPerView + 24 * (cardsPerView - 1) / cardsPerView)}%)`,
                    transition: 'transform 0.4s ease'
                  }}>
                    {filteredDiseases.map(d => (
                      <div
                        key={d.id}
                        className="disease-card"
                        onClick={() => { setActiveTab(d.id); setSelectedDisease(d); }}
                        style={{ minWidth: `calc((100% - ${(cardsPerView - 1) * 24}px) / ${cardsPerView})`, flex: '0 0 auto' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                          <div>
                            <h4 style={{ margin: 0, fontSize: 17, color: '#333', fontWeight: 600 }}>{d.name} ({d.abbrev})</h4>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                              <span className="category-badge" style={{
                                background: `${getCategoryColor(d.category)}15`,
                                color: getCategoryColor(d.category)
                              }}>
                                {d.category}
                              </span>
                            </div>
                          </div>
                          <span className="status-badge" style={getStatusStyle(d.status)}>
                            {d.status}
                          </span>
                        </div>
                        <p style={{ color: '#666', fontSize: 14, margin: '12px 0', lineHeight: 1.5, textAlign: 'left' }}>
                          <strong style={{ color: '#333' }}>Drug:</strong> {d.drug}
                        </p>
                        <p style={{ color: '#666', fontSize: 13, margin: '8px 0', lineHeight: 1.5, textAlign: 'left' }}>
                          <strong style={{ color: '#555' }}>Target:</strong> {d.target}
                          {d.partner !== 'Ionis Owned' && <span style={{ color: '#888' }}> • {d.partner}</span>}
                        </p>
                        <p style={{ color: '#666', fontSize: 14, margin: 0, lineHeight: 1.5, textAlign: 'left' }}>
                          <strong style={{ color: '#333' }}>Prevalence:</strong> {d.prevalence.split(';')[0]}
                        </p>
                        <div style={{
                          marginTop: 16, paddingTop: 16, borderTop: '1px solid #E8E8E8',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}>
                          <span style={{ fontSize: 13, color: '#888' }}>
                            {d.references.length} references • {d.references.reduce((s, r) => s + r.citations, 0)} citations
                          </span>
                          <span style={{ fontSize: 13, color: '#a0005a', fontWeight: 600 }}>
                            View Details →
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setCarouselIndex(Math.min(filteredDiseases.length - cardsPerView, carouselIndex + cardsPerView))}
                  disabled={carouselIndex >= filteredDiseases.length - cardsPerView}
                  style={{
                    width: 40, height: 40, borderRadius: '50%', border: '1px solid #ddd',
                    background: carouselIndex >= filteredDiseases.length - cardsPerView ? '#f5f5f5' : 'white',
                    color: carouselIndex >= filteredDiseases.length - cardsPerView ? '#ccc' : '#a0005a',
                    fontSize: 20, fontWeight: 700,
                    cursor: carouselIndex >= filteredDiseases.length - cardsPerView ? 'default' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}
                >&#8250;</button>
              </div>
              <div style={{ textAlign: 'center', marginTop: 16, color: '#888', fontSize: 13 }}>
                {Math.min(carouselIndex + 1, filteredDiseases.length)}–{Math.min(carouselIndex + cardsPerView, filteredDiseases.length)} of {filteredDiseases.length}
              </div>
            </section>
          </div>
        )}

        {/* Individual Disease View */}
        {selectedDisease && (
          <div>
            <button 
              className="ionis-btn-outline" 
              onClick={() => { setActiveTab('overview'); setSelectedDisease(null); }}
            >
              ← Back to Overview
            </button>
            
            <div style={{ marginTop: 32 }}>
              {/* Disease Header */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start', 
                marginBottom: 32,
                paddingBottom: 24,
                borderBottom: '1px solid #E0E0E0'
              }}>
                <div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                    <span className="category-badge" style={{ 
                      background: `${getCategoryColor(selectedDisease.category)}15`, 
                      color: getCategoryColor(selectedDisease.category) 
                    }}>
                      {selectedDisease.category}
                    </span>
                    {selectedDisease.partner !== 'Ionis Owned' && (
                      <span style={{ fontSize: 13, color: '#888' }}>Partner: {selectedDisease.partner}</span>
                    )}
                  </div>
                  <h2 style={{ fontSize: 36, margin: 0, color: '#333', fontWeight: 300 }}>
                    {selectedDisease.name}
                  </h2>
                  <p style={{ color: '#a0005a', fontSize: 20, margin: '8px 0 0', fontWeight: 600 }}>
                    {selectedDisease.abbrev}
                  </p>
                </div>
                <span className="status-badge" style={{ 
                  ...getStatusStyle(selectedDisease.status),
                  fontSize: 14, 
                  padding: '10px 20px' 
                }}>
                  {selectedDisease.status} {selectedDisease.statusYear && `• ${selectedDisease.statusYear}`}
                </span>
              </div>

              {/* Drug Info Card */}
              <div style={{
                background: 'linear-gradient(135deg, #a0005a 0%, #d70264 100%)',
                borderRadius: 12,
                padding: 32,
                marginBottom: 32,
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start'
              }}>
                <div>
                  <div style={{ fontSize: 14, opacity: 0.9, marginBottom: 8, fontWeight: 600 }}>IONIS THERAPEUTIC</div>
                  <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>{selectedDisease.drug}</div>
                  <div style={{ fontSize: 14, opacity: 0.85 }}>Target: {selectedDisease.target}</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: 13, lineHeight: 1.8, opacity: 0.9 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.5px', marginBottom: 8 }}>REGULATORY STATUS</div>
                  <div>🇺🇸 {selectedDisease.regulatory.fda}</div>
                  <div>🇪🇺 {selectedDisease.regulatory.ema}</div>
                </div>
              </div>

              {/* Description */}
              <section style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 20, color: '#a0005a', marginBottom: 16, fontWeight: 700 }}>Disease Overview</h3>
                <p style={{ color: '#555', lineHeight: 1.9, fontSize: 16 }}>{selectedDisease.description}</p>
              </section>

              {/* Epidemiology Grid */}
              <section style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 20, color: '#a0005a', marginBottom: 20, fontWeight: 700 }}>Epidemiology</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
                  <div className="stat-card">
                    <div style={{ fontSize: 12, color: '#a0005a', marginBottom: 8, fontWeight: 700, letterSpacing: '0.5px' }}>PREVALENCE</div>
                    <div style={{ fontSize: 15, color: '#333', lineHeight: 1.6 }}>
                      {selectedDisease.prevalence}
                    </div>
                  </div>
                  <div className="stat-card">
                    <div style={{ fontSize: 12, color: '#a0005a', marginBottom: 8, fontWeight: 700, letterSpacing: '0.5px' }}>INCIDENCE</div>
                    <div style={{ fontSize: 15, color: '#333', lineHeight: 1.6 }}>
                      {selectedDisease.incidence}
                    </div>
                  </div>
                  <div className="stat-card">
                    <div style={{ fontSize: 12, color: '#a0005a', marginBottom: 8, fontWeight: 700, letterSpacing: '0.5px' }}>GLOBAL BURDEN</div>
                    <div style={{ fontSize: 15, color: '#333', lineHeight: 1.6 }}>
                      {selectedDisease.globalBurden}
                    </div>
                  </div>
                </div>
              </section>

              {/* Key Findings */}
              <section style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 20, color: '#a0005a', marginBottom: 20, fontWeight: 700 }}>Key Epidemiological Findings</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                  {selectedDisease.keyFindings.map((finding, i) => (
                    <li key={i} style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: 16, 
                      marginBottom: 16,
                      color: '#555',
                      fontSize: 15,
                      lineHeight: 1.6
                    }}>
                      <span style={{ 
                        color: '#a0005a', 
                        flexShrink: 0,
                        fontWeight: 700,
                        fontSize: 18
                      }}>•</span>
                      {finding}
                    </li>
                  ))}
                </ul>
              </section>


              {/* References */}
              <section>
                <h3 style={{ fontSize: 20, color: '#a0005a', marginBottom: 20, fontWeight: 700 }}>
                  Key References 
                  <span style={{ fontWeight: 400, color: '#888', fontSize: 14, marginLeft: 12 }}>
                    ({selectedDisease.references.reduce((s, r) => s + r.citations, 0)} total citations)
                  </span>
                </h3>
                {selectedDisease.references.map((ref, i) => (
                  <div key={i} className="reference-item">
                    <div style={{ fontSize: 15, color: '#333', marginBottom: 6, fontWeight: 600 }}>
                      {ref.authors} ({ref.year})
                    </div>
                    <div style={{ fontSize: 14, color: '#555', fontStyle: 'italic', marginBottom: 8 }}>
                      {ref.title}
                    </div>
                    <div style={{ fontSize: 13, color: '#888', display: 'flex', gap: 16 }}>
                      <span style={{ color: '#a0005a', fontWeight: 600 }}>{ref.journal}</span>
                      <span>📊 {ref.citations} citations</span>
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        background: '#FAFAFA',
        borderTop: '1px solid #E0E0E0',
        padding: '32px 40px',
        marginTop: 48
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ margin: '0 0 8px', color: '#666', fontSize: 13 }}>
            Data compiled from peer-reviewed literature via Consensus API (PubMed, Semantic Scholar)
          </p>
          <p style={{ margin: '0 0 8px', color: '#888', fontSize: 12 }}>
            Pipeline data from Ionis Pharmaceuticals (February 25, 2026) • Dashboard created for educational purposes • Not for promotional use
          </p>
          <p style={{ margin: 0, color: '#a0005a', fontSize: 13, fontWeight: 600 }}>
            Created by John D. Diaz-Decaro, PhD, MS
          </p>
        </div>
      </footer>
    </div>
  );
}

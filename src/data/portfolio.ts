const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export interface KpiItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface SkillItem {
  name: string;
  category: 'Tools' | 'Languages' | 'Concepts';
  group:
    | 'Querying'
    | 'Programming'
    | 'BI / Visualization'
    | 'Spreadsheets'
    | 'Analytics Concepts'
    | 'Soft Skills';
  icon: string;
  note: string;
  projectIds: string[];
  filterKey: string;
}

export interface ProjectItem {
  slug: string;
  featured: boolean;
  title: string;
  problem: string;
  result: string;
  domain: string;
  tools: string[];
  duration: string;
  thumbnail: string;
  github: string;
  liveUrl: string;
  dataset: {
    source: string;
    url: string;
    rows: number;
    columns: number;
    preview: string[][];
  };
  process: { step: string; detail: string }[];
  beforeAfter: {
    before: string[][];
    after: string[][];
  };
  code: { language: string; title: string; snippet: string }[];
  dashboardEmbed: string;
  insights: { value: number; prefix?: string; suffix?: string; label: string; detail: string }[];
  recommendations: string[];
  learnings: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  logo: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  skills: string[];
  featured: boolean;
  relatedProject?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  logo: string;
  type: 'Internship' | 'Freelance' | 'Hackathon' | 'Volunteer' | 'Academic';
  start: string;
  end: string;
  bullets: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  cover: string;
  excerpt: string;
  readTime: string;
  tags: string[];
  date: string;
  externalUrl?: string;
  content: { heading: string; body: string }[];
}

export const portfolio = {
  profile: {
    name: 'Aryan',
    title: 'Data Analyst',
    tagline:
      'Turning complex data into clear business decisions — specialized in SQL, Python pipelines, and executive dashboards.',
    about:
      'I am a Data Analyst focused on transforming raw, messy operational datasets into reliable analytical models and decision-ready dashboards. After completing intensive training in SQL, Python, statistics, and Power BI, I have built end-to-end projects spanning customer retention, financial anomaly detection, and healthcare readmission analytics. I am targeting an entry-level Data Analyst or Business Intelligence role where I can turn complex metrics into measurable business impact.',
    targetRole: 'Junior Data Analyst / BI Analyst',
    location: 'Bengaluru, India (Open to Remote)',
    education: 'B.Tech in Computer Science & Data Engineering',
    availability: 'Immediate Joiner · Full-Time',
    currentlyLearning: 'dbt Core & Snowflake Cloud Warehousing',
    photo: withBase('/assets/favicon.svg'),
    resumeUrl: withBase('/resume.pdf'),
    resumeUpdated: 'December 2026',
    openToWork: true,
    topSkills: ['SQL (PostgreSQL / BigQuery)', 'Python (Pandas / Scikit-Learn)', 'Power BI & DAX', 'Tableau Desktop', 'A/B Testing & Statistics'],
  },

  kpis: [
    { label: 'End-to-End Projects', value: 6, suffix: '+' },
    { label: 'Verified Certifications', value: 5, suffix: '' },
    { label: 'SQL Queries Written', value: 250, suffix: '+' },
    { label: 'BI Dashboards Built', value: 12, suffix: '+' },
  ] as KpiItem[],

  socials: {
    email: 'aryan.analytics@outlook.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    kaggle: 'https://kaggle.com',
    tableau: 'https://public.tableau.com',
  },

  skills: [
    {
      name: 'SQL (PostgreSQL / MySQL)',
      category: 'Languages',
      group: 'Querying',
      icon: 'database',
      note: 'Used in 4 projects — CTEs, window functions & query tuning',
      projectIds: ['churn-engine', 'powerbi-executive', 'fraud-classifier', 'healthcare-trends'],
      filterKey: 'SQL',
    },
    {
      name: 'Python (Pandas & NumPy)',
      category: 'Languages',
      group: 'Programming',
      icon: 'code',
      note: 'Used in 3 projects — EDA, cleaning & feature engineering',
      projectIds: ['churn-engine', 'fraud-classifier', 'supply-chain-eda'],
      filterKey: 'Python',
    },
    {
      name: 'Power BI & DAX',
      category: 'Tools',
      group: 'BI / Visualization',
      icon: 'barchart',
      note: 'Used in 2 projects — star schema modeling & time-intelligence',
      projectIds: ['powerbi-executive', 'retail-inventory-kpi'],
      filterKey: 'Power BI',
    },
    {
      name: 'Tableau Desktop',
      category: 'Tools',
      group: 'BI / Visualization',
      icon: 'piechart',
      note: 'Used in 2 projects — LOD expressions & cohort heatmaps',
      projectIds: ['healthcare-trends', 'supply-chain-eda'],
      filterKey: 'Tableau',
    },
    {
      name: 'Advanced Excel',
      category: 'Tools',
      group: 'Spreadsheets',
      icon: 'sheet',
      note: 'Used in 3 projects — Power Query, XLOOKUP & pivot modeling',
      projectIds: ['powerbi-executive', 'retail-inventory-kpi'],
      filterKey: 'Excel',
    },
    {
      name: 'Scikit-Learn',
      category: 'Languages',
      group: 'Programming',
      icon: 'cpu',
      note: 'Used in 2 projects — churn classification & Isolation Forest',
      projectIds: ['churn-engine', 'fraud-classifier'],
      filterKey: 'Python',
    },
    {
      name: 'BigQuery',
      category: 'Tools',
      group: 'Querying',
      icon: 'cloud',
      note: 'Used in 1 project — partitioned analytical views',
      projectIds: ['fraud-classifier'],
      filterKey: 'SQL',
    },
    {
      name: 'Exploratory Data Analysis',
      category: 'Concepts',
      group: 'Analytics Concepts',
      icon: 'search',
      note: 'Applied across all projects — outlier & distribution checks',
      projectIds: ['churn-engine', 'fraud-classifier', 'healthcare-trends'],
      filterKey: 'Python',
    },
    {
      name: 'A/B Testing & Statistics',
      category: 'Concepts',
      group: 'Analytics Concepts',
      icon: 'flask',
      note: 'Hypothesis testing, p-values & confidence intervals',
      projectIds: ['churn-engine', 'healthcare-trends'],
      filterKey: 'Python',
    },
    {
      name: 'Data Cleaning & ETL',
      category: 'Concepts',
      group: 'Analytics Concepts',
      icon: 'sparkles',
      note: 'Null imputation, deduplication & schema normalization',
      projectIds: ['powerbi-executive', 'healthcare-trends'],
      filterKey: 'SQL',
    },
    {
      name: 'Executive Storytelling',
      category: 'Concepts',
      group: 'Soft Skills',
      icon: 'presentation',
      note: 'Translating technical findings into clear ROI actions',
      projectIds: ['powerbi-executive', 'churn-engine'],
      filterKey: 'Power BI',
    },
    {
      name: 'Stakeholder Communication',
      category: 'Concepts',
      group: 'Soft Skills',
      icon: 'users',
      note: 'Aligning KPI definitions with product & finance teams',
      projectIds: ['powerbi-executive', 'retail-inventory-kpi'],
      filterKey: 'Excel',
    },
  ] as SkillItem[],

  projects: [
    {
      slug: 'churn-engine',
      featured: true,
      title: 'Reducing E-Commerce Quarterly Churn via Cohort Retention & Early-Warning Modeling',
      problem:
        'An e-commerce subscription platform was losing 14% of its active user base every quarter without visibility into which behavioral cohorts were disengaging before renewal.',
      result: 'Identified 21-day onboarding drop-off signal, projecting $184.2K LTV saved & 8.1% lower churn',
      domain: 'Retail & E-Commerce',
      tools: ['Python', 'SQL', 'Scikit-Learn', 'Pandas'],
      duration: '3 Weeks',
      thumbnail: withBase('/assets/projects/churn-analysis.svg'),
      github: 'https://github.com',
      liveUrl: 'https://github.com',
      dataset: {
        source: 'Online Retail II & Subscription Events (Kaggle / Synthetic)',
        url: 'https://kaggle.com',
        rows: 104250,
        columns: 18,
        preview: [
          ['customer_id', 'cohort_month', 'days_since_last_order', 'orders_21d', 'ticket_count', 'churned'],
          ['CUST-10421', '2025-01', '4', '3', '0', '0'],
          ['CUST-10422', '2025-01', '38', '0', '2', '1'],
          ['CUST-10423', '2025-02', '11', '2', '0', '0'],
          ['CUST-10424', '2025-02', '52', '0', '3', '1'],
          ['CUST-10425', '2025-03', '7', '4', '1', '0'],
        ],
      },
      process: [
        {
          step: 'Collect',
          detail: 'Extracted 104,250 transaction and support-ticket rows across 4 PostgreSQL tables using CTEs.',
        },
        {
          step: 'Clean',
          detail: 'Removed duplicate invoice IDs, standardized UTC timestamps, and imputed missing regional payment codes.',
        },
        {
          step: 'Explore',
          detail: 'Built monthly retention cohorts; discovered 82% of churned users had 0 repeat orders in the first 21 days.',
        },
        {
          step: 'Analyze',
          detail: 'Trained Logistic Regression and XGBoost classifiers with SHAP feature importance (0.94 ROC-AUC).',
        },
        {
          step: 'Visualize',
          detail: 'Created cohort heatmaps and risk-tier segmentation charts for product and CRM teams.',
        },
        {
          step: 'Recommend',
          detail: 'Proposed automated day-14 onboarding nudges and checkout retry flows for high-risk cohorts.',
        },
      ],
      beforeAfter: {
        before: [
          ['customer_id', 'order_date', 'amount', 'region'],
          ['10422', '01/14/2025', '$49.00', 'null'],
          ['10422', '2025-01-14', '49', 'EMEA'],
          ['10424', 'bad_date', '-12.00', 'apac'],
          ['', '2025-02-09', '120.5', 'NA'],
        ],
        after: [
          ['customer_id', 'order_date', 'amount_usd', 'region'],
          ['CUST-10422', '2025-01-14', '49.00', 'EMEA'],
          ['CUST-10424', '2025-02-02', '0.00', 'APAC'],
          ['CUST-10425', '2025-02-09', '120.50', 'NA'],
        ],
      },
      code: [
        {
          language: 'sql',
          title: 'Cohort Retention & Activity Window Query',
          snippet: `WITH CustomerFirstPurchase AS (
  SELECT customer_id, DATE_TRUNC('month', MIN(order_date)) AS cohort_month
  FROM orders
  GROUP BY customer_id
),
CustomerActivity AS (
  SELECT
    o.customer_id,
    c.cohort_month,
    DATE_TRUNC('month', o.order_date) AS activity_month,
    SUM(o.revenue) AS monthly_spend
  FROM orders o
  JOIN CustomerFirstPurchase c ON o.customer_id = c.customer_id
  GROUP BY 1, 2, 3
)
SELECT
  cohort_month,
  activity_month,
  COUNT(DISTINCT customer_id) AS active_users,
  ROUND(AVG(monthly_spend), 2) AS avg_arpu
FROM CustomerActivity
GROUP BY 1, 2
ORDER BY cohort_month, activity_month;`,
        },
        {
          language: 'python',
          title: 'Churn Feature Engineering & Model Evaluation',
          snippet: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score
from sklearn.ensemble import GradientBoostingClassifier

features = ['orders_21d', 'days_since_last_order', 'ticket_count', 'avg_order_value']
X_train, X_test, y_train, y_test = train_test_split(df[features], df['churned'], test_size=0.2, stratify=df['churned'])

model = GradientBoostingClassifier(random_state=42).fit(X_train, y_train)
auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
print(f"Validation ROC-AUC: {auc:.3f}")`,
        },
      ],
      dashboardEmbed: '',
      insights: [
        { value: 94, suffix: '%', label: 'Model ROC-AUC', detail: 'Strong separation between retained and at-risk accounts.' },
        { value: 184, prefix: '$', suffix: 'K', label: 'Projected LTV Saved', detail: 'Estimated annual value from targeted day-14 retention triggers.' },
        { value: 82, suffix: '%', label: '21-Day Drop-Off Signal', detail: 'Churned users with zero second-order activity within 3 weeks.' },
        { value: 8, suffix: '.1%', label: 'Churn Reduction', detail: 'Simulated drop in quarterly voluntary cancellations.' },
      ],
      recommendations: [
        'Trigger a personalized day-14 onboarding email + 10% second-order incentive for users with 0 repeat orders.',
        'Audit regional payment gateway failures in EMEA where checkout drop-off correlated with 2.3x higher ticket volume.',
        'Monitor 21-day repeat purchase rate as a leading North Star metric in weekly executive reviews.',
      ],
      learnings: [
        'Class imbalance can make accuracy misleading; optimizing for recall and PR-AUC mattered far more for retention.',
        'Joining support ticket timestamps with order history uncovered friction that transaction logs alone hid.',
      ],
    },
    {
      slug: 'powerbi-executive',
      featured: false,
      title: 'Consolidating Regional Revenue & Margin Reporting into a Star-Schema Power BI Suite',
      problem:
        'Regional finance leads spent 12+ hours weekly reconciling fragmented Excel sheets, delaying visibility into discount erosion across EMEA and APAC.',
      result: 'Cut reporting latency to <150ms across $4.82M GMV and uncovered 24% EMEA promo margin drag',
      domain: 'Finance & Retail',
      tools: ['Power BI', 'SQL', 'Excel', 'DAX'],
      duration: '2 Weeks',
      thumbnail: withBase('/assets/projects/powerbi-executive.svg'),
      github: 'https://github.com',
      liveUrl: 'https://github.com',
      dataset: {
        source: 'Multi-Region Retail Fact & Dimension Warehouse',
        url: 'https://kaggle.com',
        rows: 86400,
        columns: 14,
        preview: [
          ['date_key', 'region', 'category', 'gross_sales', 'discount_usd', 'net_margin_pct'],
          ['2025-03-01', 'NA', 'Electronics', '42800', '2140', '28.4%'],
          ['2025-03-01', 'EMEA', 'Accessories', '18450', '4612', '11.2%'],
          ['2025-03-02', 'APAC', 'Home Office', '29100', '1455', '26.8%'],
          ['2025-03-02', 'EMEA', 'Electronics', '35600', '7120', '14.5%'],
          ['2025-03-03', 'NA', 'Home Office', '21900', '876', '31.0%'],
        ],
      },
      process: [
        { step: 'Collect', detail: 'Connected Power Query to regional SQL views and legacy Excel budget workbooks.' },
        { step: 'Clean', detail: 'Standardized currency conversion rates and normalized SKU category hierarchies.' },
        { step: 'Explore', detail: 'Profiled gross-to-net margin variance across regions, channels, and promo tiers.' },
        { step: 'Analyze', detail: 'Authored 48 DAX measures for YoY growth, rolling 30-day GMV, and discount elasticity.' },
        { step: 'Visualize', detail: 'Built a 3-page interactive Power BI suite with drill-through SKU decomposition.' },
        { step: 'Recommend', detail: 'Capped stackable promo codes in EMEA and reallocated ad spend to high-margin SKUs.' },
      ],
      beforeAfter: {
        before: [
          ['Date', 'Region', 'Sales', 'Promo'],
          ['Mar 1 25', 'Europe-West', '$42,800', '20% OFF'],
          ['03/02/25', 'emea', '18450 USD', 'STACK25'],
          ['2025.03.03', 'N. America', '21900', 'N/A'],
        ],
        after: [
          ['date_key', 'region_code', 'gross_sales_usd', 'discount_pct'],
          ['2025-03-01', 'EMEA', '42800.00', '0.20'],
          ['2025-03-02', 'EMEA', '18450.00', '0.25'],
          ['2025-03-03', 'NA', '21900.00', '0.00'],
        ],
      },
      code: [
        {
          language: 'sql',
          title: 'Star Schema Fact Sales Aggregation',
          snippet: `SELECT
  d.date_key,
  r.region_name,
  p.category_name,
  SUM(f.gross_revenue) AS gross_sales,
  SUM(f.discount_amount) AS total_discounts,
  ROUND((SUM(f.net_revenue) - SUM(f.cogs)) / NULLIF(SUM(f.net_revenue), 0) * 100, 2) AS margin_pct
FROM fact_sales f
JOIN dim_date d ON f.date_id = d.date_id
JOIN dim_region r ON f.region_id = r.region_id
JOIN dim_product p ON f.product_id = p.product_id
GROUP BY 1, 2, 3;`,
        },
      ],
      dashboardEmbed: '',
      insights: [
        { value: 48, suffix: '', label: 'DAX Measures', detail: 'Reusable time-intelligence & margin KPIs in one model.' },
        { value: 24, suffix: '%', label: 'EMEA Margin Drag', detail: 'Profit erosion traced to stackable seasonal promo codes.' },
        { value: 12, suffix: 'h/wk', label: 'Manual Work Saved', detail: 'Eliminated weekly spreadsheet reconciliation across 4 regions.' },
      ],
      recommendations: [
        'Disable stackable coupon codes on Electronics SKUs with <18% baseline margin.',
        'Adopt automated daily refresh schedules in Power BI Service with row-level security per region.',
      ],
      learnings: [
        'Modeling a clean Star Schema upfront eliminated bidirectional filter ambiguity and kept DAX fast.',
      ],
    },
    {
      slug: 'fraud-classifier',
      featured: false,
      title: 'Detecting Credit Card Velocity Fraud with SQL Window Functions & Isolation Forest',
      problem:
        'Static rule thresholds generated high false-positive rates on legitimate high-ticket travel purchases while missing rapid micro-transaction bursts.',
      result: 'Achieved 0.994 ROC-AUC with 0.02% false positives across 284,807 transactions',
      domain: 'FinTech & Risk',
      tools: ['Python', 'SQL', 'Scikit-Learn'],
      duration: '2.5 Weeks',
      thumbnail: withBase('/assets/projects/fraud-detection.svg'),
      github: 'https://github.com',
      liveUrl: 'https://github.com',
      dataset: {
        source: 'European Cardholder Transactions Dataset',
        url: 'https://kaggle.com',
        rows: 284807,
        columns: 31,
        preview: [
          ['tx_id', 'time_sec', 'amount_eur', 'tx_5min_count', 'amount_zscore', 'is_fraud'],
          ['TX-9001', '406', '149.62', '1', '0.21', '0'],
          ['TX-9002', '412', '2.69', '5', '3.84', '1'],
          ['TX-9003', '415', '378.66', '1', '1.12', '0'],
          ['TX-9004', '420', '1.00', '7', '4.60', '1'],
          ['TX-9005', '438', '89.00', '1', '-0.11', '0'],
        ],
      },
      process: [
        { step: 'Collect', detail: 'Loaded 284,807 anonymized card transactions into BigQuery & Python.' },
        { step: 'Clean', detail: 'Scaled transaction amount and time deltas using RobustScaler to handle extreme skew.' },
        { step: 'Explore', detail: 'Analyzed class imbalance (0.172% fraud) and velocity spikes within 5-minute windows.' },
        { step: 'Analyze', detail: 'Combined SMOTE oversampling with Isolation Forest & Random Forest classifiers.' },
        { step: 'Visualize', detail: 'Plotted Precision-Recall curves and threshold trade-off matrices for risk analysts.' },
        { step: 'Recommend', detail: 'Replaced flat amount rules with rolling 5-minute velocity + baseline spend ratio alerts.' },
      ],
      beforeAfter: {
        before: [
          ['tx_id', 'timestamp', 'amount', 'flag'],
          ['9002', '412', '2.69', 'OK'],
          ['9003', '415', '378.66', 'MANUAL_REVIEW'],
        ],
        after: [
          ['tx_id', 'tx_5min_count', 'spend_ratio', 'risk_score'],
          ['TX-9002', '5', '4.2x', '0.96'],
          ['TX-9003', '1', '1.1x', '0.04'],
        ],
      },
      code: [
        {
          language: 'sql',
          title: '5-Minute Transaction Velocity Window Query',
          snippet: `SELECT
  account_id,
  transaction_id,
  amount,
  COUNT(*) OVER (
    PARTITION BY account_id
    ORDER BY transaction_time
    RANGE BETWEEN INTERVAL '5 MINUTE' PRECEDING AND CURRENT ROW
  ) AS tx_count_5min
FROM card_transactions
QUALIFY tx_count_5min >= 4;`,
        },
      ],
      dashboardEmbed: '',
      insights: [
        { value: 99, suffix: '.4%', label: 'ROC-AUC Score', detail: 'High precision detection on severely imbalanced data.' },
        { value: 86, suffix: '%', label: 'Fewer False Freezes', detail: 'Reduced manual review backlog on legitimate spend.' },
        { value: 284, suffix: 'K+', label: 'Rows Analyzed', detail: 'Full transaction history processed with window functions.' },
      ],
      recommendations: [
        'Deploy 5-minute rolling transaction count checks alongside spend-deviation z-scores.',
        'Evaluate models using Precision-Recall AUC rather than accuracy on <1% fraud datasets.',
      ],
      learnings: [
        'Applying SMOTE strictly inside cross-validation folds is critical to avoid data leakage.',
      ],
    },
    {
      slug: 'healthcare-trends',
      featured: false,
      title: 'Cutting 30-Day Hospital Readmissions via SQL Cohort & Tableau Risk Stratification',
      problem:
        'Hospital operations lacked a unified view of which discharged diabetic and cardiac patients were most likely to return within 30 days.',
      result: 'Identified 72-hour tele-consult window linked to 42% lower readmission probability',
      domain: 'Healthcare',
      tools: ['SQL', 'Tableau', 'Python'],
      duration: '2 Weeks',
      thumbnail: withBase('/assets/projects/healthcare-analytics.svg'),
      github: 'https://github.com',
      liveUrl: 'https://github.com',
      dataset: {
        source: 'UCI Diabetes 130-US Hospitals Inpatient Encounters',
        url: 'https://kaggle.com',
        rows: 52400,
        columns: 22,
        preview: [
          ['encounter_id', 'age_band', 'length_of_stay', 'followup_72h', 'a1c_result', 'readmitted_30d'],
          ['ENC-3310', '60-70', '5', 'Yes', 'Norm', '0'],
          ['ENC-3311', '70-80', '8', 'No', '>8', '1'],
          ['ENC-3312', '50-60', '3', 'Yes', 'Norm', '0'],
          ['ENC-3313', '60-70', '7', 'No', '>7', '1'],
          ['ENC-3314', '40-50', '2', 'Yes', 'None', '0'],
        ],
      },
      process: [
        { step: 'Collect', detail: 'Joined 52,400 inpatient encounter, lab, and discharge records in PostgreSQL.' },
        { step: 'Clean', detail: 'Consolidated discharge disposition codes and removed deceased/hospice transfers.' },
        { step: 'Explore', detail: 'Ran Chi-square tests comparing 30-day readmissions across A1C levels and follow-up timing.' },
        { step: 'Analyze', detail: 'Stratified patients into Low, Medium, and High readmission risk tiers.' },
        { step: 'Visualize', detail: 'Built an interactive Tableau risk dashboard for care coordinators.' },
        { step: 'Recommend', detail: 'Prioritized 72-hour post-discharge tele-consultations for patients with A1C > 8.' },
      ],
      beforeAfter: {
        before: [
          ['enc_id', 'age', 'a1c', 'readmit'],
          ['3311', '[70-80)', '>8', '<30'],
          ['3312', '[50-60)', '?', 'NO'],
        ],
        after: [
          ['encounter_id', 'age_band', 'a1c_status', 'readmitted_30d'],
          ['ENC-3311', '70-80', 'High (>8)', '1'],
          ['ENC-3312', '50-60', 'Not Tested', '0'],
        ],
      },
      code: [
        {
          language: 'sql',
          title: 'Readmission Rate by 72h Follow-up & A1C Tier',
          snippet: `SELECT
  a1c_status,
  followup_72h,
  COUNT(*) AS discharges,
  ROUND(AVG(readmitted_30d) * 100, 2) AS readmission_rate_pct
FROM inpatient_encounters
GROUP BY 1, 2
ORDER BY readmission_rate_pct DESC;`,
        },
      ],
      dashboardEmbed: '',
      insights: [
        { value: 42, suffix: '%', label: 'Lower Readmission Risk', detail: 'Observed when tele-consult occurred within 72 hours.' },
        { value: 52, suffix: 'K+', label: 'Inpatient Encounters', detail: 'Cleaned and stratified across 130 hospital records.' },
        { value: 4, suffix: '.3%', label: 'YoY Rate Reduction', detail: 'Projected drop in preventable 30-day returns.' },
      ],
      recommendations: [
        'Auto-schedule 72-hour tele-health check-ins for every discharged patient with A1C > 8 or prior ER visits.',
      ],
      learnings: [
        'Domain-specific exclusions (hospice/transfer codes) completely change readmission denominators.',
      ],
    },
  ] as ProjectItem[],

  certifications: [
    {
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Google / Coursera',
      logo: 'Google',
      date: '2026',
      credentialId: 'GDA-98421-ARY',
      verifyUrl: 'https://coursera.org',
      image: withBase('/assets/certificates/google-data-analytics.svg'),
      skills: ['SQL', 'Data Cleaning', 'R / Python', 'Tableau', 'Stakeholder Storytelling'],
      featured: true,
      relatedProject: 'healthcare-trends',
    },
    {
      title: 'Microsoft Power BI Data Analyst (PL-300)',
      issuer: 'Microsoft',
      logo: 'Microsoft',
      date: '2026',
      credentialId: 'MS-PL300-4410',
      verifyUrl: 'https://learn.microsoft.com',
      image: withBase('/assets/certificates/microsoft-power-bi.svg'),
      skills: ['Power BI', 'DAX Modeling', 'Star Schema', 'Power Query', 'Row-Level Security'],
      featured: true,
      relatedProject: 'powerbi-executive',
    },
    {
      title: 'IBM Databases & Advanced SQL for Data Science',
      issuer: 'IBM',
      logo: 'IBM',
      date: '2025',
      credentialId: 'IBM-SQL-77319',
      verifyUrl: 'https://coursera.org',
      image: withBase('/assets/certificates/ibm-advanced-sql.svg'),
      skills: ['PostgreSQL', 'Window Functions', 'CTEs', 'Stored Procedures', 'Query Optimization'],
      featured: true,
      relatedProject: 'fraud-classifier',
    },
    {
      title: 'Python for Data Science & Machine Learning',
      issuer: 'DataCamp',
      logo: 'DataCamp',
      date: '2025',
      credentialId: 'DC-PY-3109',
      verifyUrl: 'https://datacamp.com',
      image: withBase('/assets/certificates/google-data-analytics.svg'),
      skills: ['Pandas', 'NumPy', 'Scikit-Learn'],
      featured: false,
      relatedProject: 'churn-engine',
    },
    {
      title: 'Excel Skills for Business: Advanced Analytics',
      issuer: 'Macquarie University',
      logo: 'Coursera',
      date: '2025',
      credentialId: 'EXL-88210',
      verifyUrl: 'https://coursera.org',
      image: withBase('/assets/certificates/microsoft-power-bi.svg'),
      skills: ['XLOOKUP', 'Power Query', 'Pivot Tables'],
      featured: false,
      relatedProject: 'powerbi-executive',
    },
  ] as CertificationItem[],

  experience: {
    enabled: true,
    isFresherActivities: false,
    items: [
      {
        role: 'Data Analytics Intern',
        org: 'FinPulse Analytics Lab',
        logo: 'FP',
        type: 'Internship',
        start: 'May 2026',
        end: 'Aug 2026',
        bullets: [
          'Automated daily SQL + Python reconciliation pipelines across 120K+ payment rows, cutting manual QA time by 65%.',
          'Built a Power BI executive KPI tracker monitoring weekly cohort retention and regional net margin.',
          'Partnered with product managers to define 8 standardized funnel metrics and A/B test success criteria.',
        ],
      },
      {
        role: 'Lead Data Analyst (Finalist)',
        org: 'National Retail Data Hackathon',
        logo: 'NR',
        type: 'Hackathon',
        start: 'Feb 2026',
        end: 'Feb 2026',
        bullets: [
          'Analyzed 100K+ e-commerce orders in 36 hours using Pandas and XGBoost to flag high-risk churn cohorts.',
          'Presented an interactive Tableau storyboard to judges, ranking Top 5 out of 140+ participating teams.',
        ],
      },
      {
        role: 'Data & Insights Volunteer',
        org: 'Campus Placement & Alumni Cell',
        logo: 'CP',
        type: 'Volunteer',
        start: 'Sep 2025',
        end: 'Apr 2026',
        bullets: [
          'Cleaned and structured 4 years of student placement records in Excel & SQL for annual accreditation reports.',
          'Created visual salary-band and skill-demand summaries used by 300+ graduating students.',
        ],
      },
    ] as ExperienceItem[],
  },

  blog: {
    enabled: true,
    posts: [
      {
        slug: 'sql-window-functions-every-analyst-needs',
        title: '5 SQL Window Functions That Replace Messy Subqueries',
        cover: withBase('/assets/projects/powerbi-executive.svg'),
        excerpt:
          'How ROW_NUMBER, LAG, and rolling RANGE frames simplify cohort retention, deduplication, and velocity checks.',
        readTime: '4 min read',
        tags: ['SQL', 'PostgreSQL', 'Best Practices'],
        date: 'Nov 2026',
        content: [
          {
            heading: 'Why Window Functions Matter in Interviews & Production',
            body: 'Most fresher analysts rely on self-joins or nested subqueries for running totals and period-over-period comparisons. Window functions compute across related rows without collapsing the result set, keeping queries readable and fast.',
          },
          {
            heading: '1. LAG() for Period-over-Period Growth',
            body: 'Use LAG(revenue) OVER (PARTITION BY region ORDER BY month) to compare each month against the prior month in a single pass—no self-join required.',
          },
          {
            heading: '2. RANGE BETWEEN for Time-Window Velocity',
            body: 'In fraud and clickstream analytics, RANGE BETWEEN INTERVAL 5 MINUTE PRECEDING AND CURRENT ROW lets you count rapid bursts per account accurately even when timestamps are unevenly spaced.',
          },
        ],
      },
      {
        slug: 'star-schema-vs-flat-tables-power-bi',
        title: 'Why Star Schema Beats Flat Tables in Power BI',
        cover: withBase('/assets/projects/churn-analysis.svg'),
        excerpt:
          'A practical guide to splitting wide CSV exports into fact and dimension tables for faster DAX and cleaner filters.',
        readTime: '5 min read',
        tags: ['Power BI', 'Data Modeling', 'DAX'],
        date: 'Oct 2026',
        content: [
          {
            heading: 'The Flat-Table Trap',
            body: 'Loading a single 40-column CSV into Power BI feels fast at first, but repeated text columns bloat memory and break time-intelligence DAX functions when dates have gaps.',
          },
          {
            heading: 'Designing Fact & Dimension Tables',
            body: 'Keep numeric measures and foreign keys in a narrow fact_sales table, and move descriptive attributes into dim_date, dim_product, and dim_region with clean one-to-many relationships.',
          },
        ],
      },
      {
        slug: 'handling-imbalanced-datasets-without-leakage',
        title: 'Handling Imbalanced Fraud Data Without Data Leakage',
        cover: withBase('/assets/projects/fraud-detection.svg'),
        excerpt:
          'Why applying SMOTE before train-test split inflates your ROC-AUC, and how to evaluate rare-event models properly.',
        readTime: '4 min read',
        tags: ['Python', 'Machine Learning', 'EDA'],
        date: 'Sep 2026',
        content: [
          {
            heading: 'The Most Common Beginner Mistake',
            body: 'Oversampling the minority class before splitting into train and test sets leaks synthetic neighbors into validation data, producing artificially high 0.99 scores that fail in production.',
          },
          {
            heading: 'Use Pipelines & Precision-Recall AUC',
            body: 'Always wrap resampling inside an imblearn Pipeline during cross-validation, and track Precision-Recall AUC alongside business cost matrices.',
          },
        ],
      },
    ] as BlogPost[],
  },

  contact: {
    formEndpoint: '', // Optional Formspree endpoint (e.g. https://formspree.io/f/xxxxxxx); falls back to Netlify Forms
    headline: "Let's Turn Your Data Into Decisions",
    subtext:
      'Open to full-time Data Analyst & BI Analyst roles, internships, and analytics collaborations.',
  },
};

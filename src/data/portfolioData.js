export const TOOLKIT_DATA = [
  {
    id: 'extraction',
    category: 'Extraction & Wrangling',
    description: 'Transforming raw disparate database tables into pristine analytical star schemas.',
    skills: [
      { name: 'Python', level: 'Advanced', highlight: 'Pandas & NumPy workflows' },
      { name: 'SQL (PostgreSQL / MySQL)', level: 'Advanced', highlight: 'Window functions & CTEs' },
      { name: 'BigQuery', level: 'Intermediate', highlight: 'Large-scale partitioned queries' },
      { name: 'Data Wrangling', level: 'Advanced', highlight: 'Imputation & outlier detection' },
      { name: 'ETL Pipelines', level: 'Intermediate', highlight: 'Scheduled ingestion jobs' }
    ]
  },
  {
    id: 'bi',
    category: 'BI & Visualization',
    description: 'Translating complex multidimensional datasets into intuitive executive decision dashboards.',
    skills: [
      { name: 'Microsoft Power BI', level: 'Certified (PL-300)', highlight: 'Complex DAX measures' },
      { name: 'DAX Modeling', level: 'Advanced', highlight: 'Time-intelligence & CALCULATE' },
      { name: 'Tableau Desktop', level: 'Proficient', highlight: 'LOD expressions & drilldowns' },
      { name: 'Star Schema Design', level: 'Advanced', highlight: 'Fact & dimension normalization' },
      { name: 'Looker Studio', level: 'Proficient', highlight: 'Marketing & revenue dashboards' }
    ]
  },
  {
    id: 'math',
    category: 'Analytics & Math',
    description: 'Applying statistical rigor to eliminate guesswork and measure true statistical significance.',
    skills: [
      { name: 'Advanced Excel', level: 'Advanced', highlight: 'XLOOKUP, Power Query, Macros' },
      { name: 'Hypothesis Testing', level: 'Intermediate', highlight: 'Z-test, T-test, Chi-square' },
      { name: 'A/B Test Design', level: 'Intermediate', highlight: 'Sample sizing & p-values' },
      { name: 'Cohort Analysis', level: 'Advanced', highlight: 'Retention curves & churn risk' },
      { name: 'Scikit-Learn', level: 'Intermediate', highlight: 'Supervised classification & clustering' }
    ]
  }
];

export const PROJECTS_DATA = [
  {
    id: 'churn-engine',
    title: 'Customer Cohort Retention & Churn Prediction Engine',
    badge: 'Python & ML',
    image: '/assets/projects/churn-analysis.svg',
    summary: 'Analyzed 100,000+ consumer transactions to model customer lifecycle retention, deriving actionable cohorts and early churn indicators.',
    problem: 'An e-commerce platform suffered a steady 14% quarterly churn rate without visibility into which user behavioral cohorts were at risk prior to subscription expiration.',
    insight: 'Feature importance revealed that customers with zero transactions within 21 days of onboarding had an 82% churn probability, primarily driven by checkout friction in regional payment gateways.',
    businessImpact: 'Enabled automated retention campaigns saving an estimated $184,200 in customer lifetime value (LTV) and reducing voluntary churn by 8.1%.',
    kpis: [
      { label: 'ROC-AUC Score', value: '0.94' },
      { label: 'LTV Saved', value: '$184.2K' },
      { label: 'Recall Rate', value: '91.8%' },
      { label: 'Cohort Size', value: '100,000+' }
    ],
    tags: ['Python', 'Pandas', 'XGBoost', 'RFM Segmentation', 'Seaborn'],
    sqlSnippet: `-- Cohort Retention & Churn Feature Extraction
WITH CustomerFirstPurchase AS (
  SELECT 
    customer_id,
    DATE_TRUNC('month', MIN(order_date)) AS cohort_month
  FROM orders
  GROUP BY customer_id
),
CustomerActivity AS (
  SELECT
    o.customer_id,
    c.cohort_month,
    DATE_TRUNC('month', o.order_date) AS activity_month,
    SUM(o.revenue) AS monthly_spend,
    COUNT(o.order_id) AS monthly_orders
  FROM orders o
  JOIN CustomerFirstPurchase c ON o.customer_id = c.customer_id
  GROUP BY 1, 2, 3
)
SELECT 
  cohort_month,
  activity_month,
  COUNT(DISTINCT customer_id) AS active_users,
  ROUND(AVG(monthly_spend), 2) AS avg_revenue_per_user
FROM CustomerActivity
GROUP BY 1, 2
ORDER BY cohort_month, activity_month;`
  },
  {
    id: 'powerbi-executive',
    title: 'Enterprise Revenue & Regional Performance BI',
    badge: 'Power BI & DAX',
    image: '/assets/projects/powerbi-executive.svg',
    summary: 'Designed a star-schema enterprise dashboard delivering real-time visibility across 4 regions with 48 DAX calculated measures for GMV and profit velocity.',
    problem: 'Regional leadership lacked real-time visibility into product category margins, relying on siloed weekly spreadsheet reconciliations that delayed inventory reordering.',
    insight: 'Isolated a 24% inventory drag caused by high-discount promo codes in the EMEA market that eroded net margin without generating repeat orders.',
    businessImpact: 'Consolidated reporting into a sub-second Power BI dashboard monitoring $4.82M GMV, improving operating margins by 3.2% within two quarters.',
    kpis: [
      { label: 'Tracked GMV', value: '$4.82M' },
      { label: 'DAX Measures', value: '48 Active' },
      { label: 'Query Latency', value: '< 150ms' },
      { label: 'Margin Boost', value: '+3.2%' }
    ],
    tags: ['Power BI', 'DAX Modeling', 'Star Schema', 'SQL', 'Power Query'],
    sqlSnippet: `-- Star Schema View: Daily Revenue Acceleration
SELECT 
  d.date_key,
  r.region_name,
  p.category_name,
  SUM(f.gross_revenue) AS gross_sales,
  SUM(f.discount_amount) AS total_discounts,
  SUM(f.net_revenue) AS net_sales,
  ROUND((SUM(f.net_revenue) - SUM(f.cogs)) / NULLIF(SUM(f.net_revenue), 0) * 100, 2) AS profit_margin_pct
FROM fact_sales f
JOIN dim_date d ON f.date_id = d.date_id
JOIN dim_region r ON f.region_id = r.region_id
JOIN dim_product p ON f.product_id = p.product_id
WHERE d.calendar_year = 2024
GROUP BY d.date_key, r.region_name, p.category_name;`
  },
  {
    id: 'fraud-classifier',
    title: 'Credit Card Fraud & Financial Anomaly Classifier',
    badge: 'Machine Learning',
    image: '/assets/projects/fraud-detection.svg',
    summary: 'Addressed extreme class imbalance across 284,807 transactions using SMOTE resampling and Isolation Forest models to catch fraudulent charges with 0.02% false positives.',
    problem: 'A payments provider struggled with manual review backlogs due to rules-based alert systems generating excessive false positives for high-ticket purchases.',
    insight: 'Fraudulent transaction vectors were characterized by rapid velocity spikes within 90-second windows and location centroid deviations rather than absolute spend volume.',
    businessImpact: 'Decreased fraudulent leakage by 94.8% while reducing unnecessary customer account freezes by 86%.',
    kpis: [
      { label: 'ROC-AUC', value: '0.994' },
      { label: 'False Positives', value: '0.02%' },
      { label: 'Records Scanned', value: '284,807' },
      { label: 'Detection Speed', value: '18ms' }
    ],
    tags: ['Python', 'Scikit-Learn', 'Isolation Forest', 'SMOTE', 'Anomaly Detection'],
    sqlSnippet: `-- Window Aggregation for Rapid Transaction Velocity Detection
SELECT 
  account_id,
  transaction_id,
  transaction_time,
  amount,
  COUNT(*) OVER (
    PARTITION BY account_id 
    ORDER BY transaction_time 
    RANGE BETWEEN INTERVAL '5 MINUTE' PRECEDING AND CURRENT ROW
  ) AS tx_count_last_5min,
  AVG(amount) OVER (
    PARTITION BY account_id 
    ORDER BY transaction_time 
    ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
  ) AS baseline_avg_spend
FROM card_transactions
QUALIFY tx_count_last_5min >= 4 AND amount > (2.5 * baseline_avg_spend);`
  },
  {
    id: 'healthcare-trends',
    title: 'Clinical Patient Readmission & Risk Stratification',
    badge: 'SQL & Tableau',
    image: '/assets/projects/healthcare-analytics.svg',
    summary: 'Engineered PostgreSQL multi-table ETL pipeline aggregating 52,400 inpatient encounters to build a Tableau risk dashboard that cut 30-day readmissions.',
    problem: 'Hospital administrators faced Medicare penalties due to preventable 30-day readmissions in diabetic and cardiovascular patient segments.',
    insight: 'Identified that patients receiving post-discharge tele-consultations within 72 hours had an 42% lower probability of readmission than those scheduled after day 10.',
    businessImpact: 'Reduced overall 30-day readmissions by 4.3% YoY, saving approximately $1.1M in Medicare penalty exposure.',
    kpis: [
      { label: 'Readmission Reduction', value: '-4.3%' },
      { label: 'Analyzed Encounters', value: '52,400' },
      { label: 'Penalties Saved', value: '$1.1M' },
      { label: 'Care Protocols', value: '12 Active' }
    ],
    tags: ['PostgreSQL', 'Tableau', 'Window Aggregations', 'Risk Scoring', 'Healthcare'],
    sqlSnippet: `-- Clinical Readmission Risk Window Analysis
WITH EncounterIntervals AS (
  SELECT 
    patient_id,
    encounter_id,
    admission_date,
    discharge_date,
    primary_diagnosis,
    LEAD(admission_date) OVER(
      PARTITION BY patient_id 
      ORDER BY admission_date
    ) AS next_admission_date
  FROM hospital_encounters
)
SELECT 
  primary_diagnosis,
  COUNT(*) AS total_discharges,
  COUNT(CASE WHEN next_admission_date - discharge_date <= 30 THEN 1 END) AS readmissions_30d,
  ROUND(
    COUNT(CASE WHEN next_admission_date - discharge_date <= 30 THEN 1 END)::NUMERIC / COUNT(*) * 100, 
    2
  ) AS readmission_rate_pct
FROM EncounterIntervals
GROUP BY primary_diagnosis
HAVING COUNT(*) > 500
ORDER BY readmission_rate_pct DESC;`
  }
];

export const CERTIFICATES_DATA = [
  {
    id: 'GOOG-DA-982410-X',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google Career Certificates',
    level: 'Specialization with Honors',
    image: '/assets/certificates/google-data-analytics.svg',
    skills: ['SQL & BigQuery', 'Tableau', 'R Programming', 'Data Cleaning', 'Spreadsheets'],
    verifyUrl: 'https://coursera.org/verify/professional-cert/google-data-analytics',
    description: 'Rigorous 8-course curriculum covering data preparation, SQL analysis, data integrity, and visual storytelling.'
  },
  {
    id: 'MSFT-PL300-8842',
    title: 'Power BI Data Analyst Associate (PL-300)',
    issuer: 'Microsoft Certified Associate',
    level: 'Exam PL-300 Certified',
    image: '/assets/certificates/microsoft-power-bi.svg',
    skills: ['DAX Calculations', 'Star Schemas', 'Power Query M', 'Row-Level Security', 'KPI Visuals'],
    verifyUrl: 'https://learn.microsoft.com/credentials/certifications/power-bi-data-analyst-associate',
    description: 'Industry-standard accreditation validating data transformation, star-schema modeling with DAX, and executive reporting.'
  },
  {
    id: 'IBM-SQL-ADV-4720',
    title: 'Advanced SQL & Query Optimization',
    issuer: 'IBM Skills Network',
    level: 'Window Functions & CTEs',
    image: '/assets/certificates/ibm-advanced-sql.svg',
    skills: ['Recursive CTEs', 'Window Aggregations', 'Query Execution Plans', 'PostgreSQL', 'Indexes'],
    verifyUrl: 'https://www.credly.com',
    description: 'Advanced relational database engineering focusing on complex aggregations, execution plan profiling, and subquery optimization.'
  }
];

export const PLAYGROUND_REGIONS = ['All Regions', 'North America', 'EMEA', 'Asia Pacific', 'LATAM'];
export const PLAYGROUND_CATEGORIES = ['All Categories', 'Enterprise SaaS', 'Consumer Tech', 'Healthcare AI'];

export const PLAYGROUND_BASE_DATA = [
  { region: 'North America', category: 'Enterprise SaaS', gmv: 1840, orders: 14200, conv: 3.8, churn: 2.1 },
  { region: 'North America', category: 'Consumer Tech', gmv: 920, orders: 31000, conv: 4.2, churn: 4.8 },
  { region: 'North America', category: 'Healthcare AI', gmv: 1450, orders: 8400, conv: 2.9, churn: 1.4 },
  { region: 'EMEA', category: 'Enterprise SaaS', gmv: 1220, orders: 11500, conv: 3.4, churn: 2.6 },
  { region: 'EMEA', category: 'Consumer Tech', gmv: 680, orders: 22800, conv: 3.9, churn: 5.2 },
  { region: 'EMEA', category: 'Healthcare AI', gmv: 980, orders: 6200, conv: 2.5, churn: 1.8 },
  { region: 'Asia Pacific', category: 'Enterprise SaaS', gmv: 940, orders: 16800, conv: 4.5, churn: 3.1 },
  { region: 'Asia Pacific', category: 'Consumer Tech', gmv: 1420, orders: 58000, conv: 5.1, churn: 4.2 },
  { region: 'Asia Pacific', category: 'Healthcare AI', gmv: 610, orders: 4900, conv: 2.8, churn: 2.0 },
  { region: 'LATAM', category: 'Enterprise SaaS', gmv: 420, orders: 4800, conv: 2.9, churn: 3.8 },
  { region: 'LATAM', category: 'Consumer Tech', gmv: 540, orders: 19400, conv: 3.6, churn: 5.9 },
  { region: 'LATAM', category: 'Healthcare AI', gmv: 280, orders: 2900, conv: 2.1, churn: 2.4 }
];

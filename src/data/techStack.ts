export interface TechItem {
  code: string;
  name: string;
  enRole: string;
  idRole: string;
}

export const techStack: TechItem[] = [
  { code: 'LV', name: 'Laravel', enRole: 'Core Web Backend', idRole: 'Backend Web Inti' },
  { code: 'FL', name: 'Filament v3', enRole: 'Admin & Modules', idRole: 'Admin & Modul' },
  { code: 'N8', name: 'n8n', enRole: 'Workflow Engine', idRole: 'Mesin Otomasi' },
  { code: 'WA', name: 'WhatsApp API', enRole: 'Concierge & Sales', idRole: 'Concierge & Sales' },
  { code: 'RG', name: 'RAG / LLM', enRole: 'Grounded Agents', idRole: 'Agen Berbasis Data' },
  { code: 'PY', name: 'Python', enRole: 'AI & Data Pipelines', idRole: 'Pipeline AI & Data' },
  { code: 'OP', name: 'Optuna', enRole: 'ML Tuning', idRole: 'Tuning Model ML' },
  { code: 'ST', name: 'Streamlit', enRole: 'BI Dashboards', idRole: 'Dasbor BI' },
  { code: 'MY', name: 'MySQL', enRole: 'Relational Store', idRole: 'Basis Data Relasional' },
  { code: 'SV', name: 'Svelte / Vite', enRole: 'Frontend UI', idRole: 'Antarmuka Web' },
  { code: 'GL', name: 'GitLab', enRole: 'Branch Governance', idRole: 'Tata Kelola Git' },
  { code: 'GM', name: 'SEO & Maps', enRole: 'Local Discovery', idRole: 'Optimasi Pencarian' },
];

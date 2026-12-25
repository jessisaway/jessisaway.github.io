/* ==========================================================================
   Dados do Portfólio - Jessi (@jessisaway)
   Edite este arquivo para personalizar textos, projetos, fotos e estudos.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Jessi",
    handle: "@jessisaway",
    role: "Analytics Engineer & Data Analyst",
    location: "Araxá, MG · Brasil",
    availability: "Disponível para oportunidades em Dados & IA",
    email: "jessica08cristina@gmail.com",
    github: "https://github.com/jessisaway",
    linkedin: "https://www.linkedin.com/in/jessicacristina08",
    // Para usar uma foto local, salve em ./assets/foto.jpg e troque a URL abaixo:
    avatar: "https://avatars.githubusercontent.com/u/175492696?v=4",
    avatarCaption: "Jessi · @jessisaway",
  },

  collagePhotos: {
    top: {
      src: "./assets/personal/code-screen.jpg",
      alt: "Tela de código no VS Code em tema escuro",
      caption: "modo foco · código",
    },
    bottom: {
      src: "./assets/personal/cachorrinhas.jpg",
      alt: "Minhas duas cachorrinhas descansando na grama",
      caption: "minhas companheiras 🐾",
    },
    postcard: {
      src: "./assets/personal/snoopy-correio.jpg",
      alt: "Snoopy colocando uma carta na caixa de correio",
      caption: "manda um oi!",
    },
  },

  highlights: [
    {
      value: "-95% tempo ETL",
      label: "tuning SQL & Spark em cliente financeiro (Indicium AI)",
    },
    {
      value: "24 tabelas · 112 DAX",
      label: "Lakehouse Medallion, Forecast ML & RAG com guardrails",
    },
    {
      value: "99.441 pedidos",
      label: "Olist BI com 41 contratos DAX reconciliados com SQL",
    },
  ],

  categories: [
    { id: "all", label: "Todos" },
    { id: "bi-analytics", label: "BI & Analytics" },
    { id: "engenharia-etl", label: "Engenharia & ETL" },
    { id: "ml-nlp", label: "ML & NLP" },
    { id: "qualidade", label: "Qualidade & Ferramentas" },
  ],

  projects: [
    {
      id: "olist-analytics",
      repoName: "olist-analytics",
      index: "01",
      featured: true,
      category: "bi-analytics",
      categoryLabel: "BI & Analytics",
      title: "Olist Analytics - E-commerce & Experiência do Cliente",
      repoUrl: "https://github.com/jessisaway/olist-analytics",
      demoUrl:
        "https://www.figma.com/design/in9duTugQkJkSduHMgbB4y/Olist-Analytics-Dashboard-UI-Design",
      demoLabel: "Protótipo Figma",
      summary:
        "Análise end-to-end sobre 99.441 pedidos do e-commerce brasileiro. Separei fatos de pedidos, itens, pagamentos e avaliações em 8 tabelas Parquet no DuckDB/SQL, eliminando 28,55% de inflação nos pagamentos e reconciliando 41 contratos DAX no Power BI até o centavo.",
      problem:
        "A junção direta entre pedidos, itens, pagamentos e avaliações inflava os totais financeiros em 28,55% por granularidades distintas, além de datas ausentes e lacunas de cobertura que distorciam o cálculo de atraso e satisfação.",
      solution:
        "Modelagem dimensional em Star Schema no DuckDB/SQL com quatro fatos separados, validação automatizada de chaves e publicação em 8 Parquets reconciliados. Camada semântica em Power BI Desktop (PBIP) com 41 medidas DAX testadas e protótipo navegável aprovado no Figma.",
      metrics: [
        "99.441 pedidos (R$ 13,22M)",
        "28,55% inflação eliminada",
        "41 medidas DAX × SQL",
        "62,41% notas 1–2 em atrasos",
      ],
      stack: ["Python", "DuckDB", "SQL", "Parquet", "Power BI", "DAX", "Figma"],
      architecture: [
        "CSVs Brutos (9 arquivos)",
        "Profiling & Qualidade (Python/Pandas)",
        "Modelagem Dimensional (DuckDB/SQL)",
        "8 Tabelas Parquet Reconciliadas",
        "Power BI (41 DAX) & Figma",
      ],
      imageUrl: "./assets/projects/olist/visao-executiva.jpg",
      fallbackSrc: "./assets/collage/olist-editorial.jpg",
      gallery: [
        {
          src: "./assets/projects/olist/visao-executiva.jpg",
          label: "Visão Executiva",
          caption: "Visão Executiva · R$ 13,22 mi · +141,13% YoY",
        },
        {
          src: "./assets/projects/olist/produtos-clientes.jpg",
          label: "Produtos e Clientes",
          caption: "Produtos & Clientes · 93.358 clientes · 110.197 itens",
        },
        {
          src: "./assets/projects/olist/logistica-satisfacao.jpg",
          label: "Logística e Satisfação",
          caption: "Logística & Satisfação · 6,73× mais notas 1–2 em atrasos",
        },
      ],
      caption: "Visão Executiva · R$ 13,22 mi · +141,13% YoY",
    },
    {
      id: "market-tracker-pipeline",
      repoName: "market-tracker-pipeline",
      index: "02",
      featured: false,
      category: "engenharia-etl",
      categoryLabel: "Engenharia & ETL",
      title: "Market Tracker - Pipeline ETL & Câmbio",
      repoUrl: "https://github.com/jessisaway/market-tracker-pipeline",
      demoUrl: null,
      summary:
        "Pipeline de dados em Python que coleta cotações em tempo real (USD, EUR, BTC via AwesomeAPI), calcula spreads frente a metas corporativas, persiste histórico e entrega um dashboard em Streamlit com simulador de custos de importação.",
      problem:
        "Operações de importação perdem agilidade diante da volatilidade de câmbio e da falta de comparação rápida entre preço de mercado e meta interna.",
      solution:
        "Arquitetura em 4 camadas (Extract, Transform, Load, Serve): coleta REST com tratamento de falhas, cálculo de spread em Pandas, persistência dual (JSON + CSV) e dashboard interativo em Streamlit com alertas e calculadora de importação.",
      metrics: [
        "4 camadas (E-T-L-S)",
        "Tempo real via AwesomeAPI",
        "Simulador 60% imposto",
      ],
      stack: ["Python", "Pandas", "Streamlit", "REST API", "JSON/CSV"],
      architecture: [
        "Ingestão AwesomeAPI (main.py)",
        "Normalização & Spread (Pandas)",
        "Estado JSON + Histórico CSV",
        "Dashboard & Calculadora (Streamlit)",
      ],
      imageUrl: "./assets/collage/market-editorial.jpg",
      fallbackSrc: "./assets/collage/notebook-coffee.jpg",
      caption: "Extract → Transform → Load → Serve",
    },
    {
      id: "classificador-noticias-folha",
      repoName: "classificador-noticias-folha",
      index: "03",
      featured: false,
      category: "ml-nlp",
      categoryLabel: "ML & NLP",
      title: "Classificador de Notícias Folha/UOL",
      repoUrl: "https://github.com/jessisaway/classificador-noticias-folha",
      demoUrl: null,
      summary:
        "Pipeline completo de EDA, pré-processamento textual e classificação multiclasse de notícias brasileiras com NLP clássico (TfidfVectorizer + ComplementNB), servido via API Flask containerizada em Docker com top-3 probabilidades.",
      problem:
        "Categorizar automaticamente grandes volumes de notícias em editorias desbalanceadas com uma baseline leve, explicável e pronta para consumo HTTP.",
      solution:
        "Corte estratificado (classes ≥50 registros) sobre 32.020 artigos do dataset Folha/UOL, TF-IDF (unigramas e bigramas) + ComplementNB, métricas versionadas em JSON e API Flask com /health e /predict empacotada em Docker.",
      metrics: [
        "32.020 artigos (31 classes)",
        "64,8% acurácia · 0,61 F1-w",
        "API Flask + Docker",
      ],
      stack: ["Python", "Scikit-learn", "NLP / TF-IDF", "Flask", "Docker"],
      architecture: [
        "Dataset Folha/UOL (Kaggle)",
        "EDA & Corte Estratificado (≥50)",
        "TfidfVectorizer (1–2g) + ComplementNB",
        "Métricas (reports/metrics.json)",
        "API Flask (/health, /predict) + Docker",
      ],
      imageUrl:
        "https://raw.githubusercontent.com/jessisaway/classificador-noticias-folha/main/reports/figures/top_categories.png",
      fallbackSrc: "./assets/collage/analytics-desk.jpg",
      caption: "32k notícias · 31 classes · Flask API",
    },
    {
      id: "classificador-chaves-pix",
      repoName: "classificador-chaves-pix",
      index: "04",
      featured: false,
      category: "qualidade",
      categoryLabel: "Qualidade & Ferramentas",
      title: "Classificador & Auditor de Chaves Pix",
      repoUrl: "https://github.com/jessisaway/classificador-chaves-pix",
      demoUrl: null,
      summary:
        "Validação de dígitos verificadores, normalização e auditoria de chaves Pix (CPF, CNPJ, E-mail, Telefone e EVP) avulsas ou em lotes CSV com detecção de duplicatas em duas passadas, mascaramento e Web Worker. Feito em dupla no DiverseDEV (Mercado Eletrônico & Ada Tech).",
      problem:
        "Planilhas operacionais antes de importações misturam chaves inválidas, erros de dígito verificador e duplicatas, causando retrabalho e risco de exposição de dados.",
      solution:
        "Núcleo JavaScript compartilhado entre CLI (Node.js) e Web. O lote CSV roda em duas passadas em Web Worker (sem travar a tela), marcando duplicatas, mascarando dados sensíveis e exportando em CSV/JSON.",
      metrics: [
        "5 tipos de chaves Pix",
        "Lote CSV 2 passadas + duplicatas",
        "Core Web Worker + CLI",
      ],
      stack: [
        "JavaScript",
        "Node.js",
        "Web Workers",
        "CSV/JSON",
        "Testes Automatizados",
      ],
      architecture: [
        "Entrada Avulsa ou CSV (Web / CLI)",
        "Web Worker (sem travar UI)",
        "Núcleo de Validação (src/core/)",
        "2 Passadas: Duplicatas & Resumo",
        "Mascaramento & Export CSV/JSON",
      ],
      imageUrl:
        "https://raw.githubusercontent.com/jessisaway/classificador-chaves-pix/main/docs/img/interface-web.png",
      fallbackSrc: "./assets/collage/notebook-coffee.jpg",
      caption: "Spec-Driven Dev · Web Worker + CLI",
    },
  ],

  experienceHighlight: {
    id: "lighthouse-nautical",
    index: "CASE",
    categoryLabel: "Lakehouse & IA · Programa",
    tag: "Case Real · Programa Lighthouse",
    title: "Lakehouse Náutico - Databricks, dbt, Forecast & RAG",
    description:
      "Projeto ponta a ponta na Indicium AI: ingestão incremental idempotente por watermark, arquitetura Medallion (24 tabelas) com dbt no Databricks, CI/CD em Bitbucket Pipelines (SQLFluff & Ruff) + Asset Bundles, relatório executivo em Power BI (112 medidas DAX), forecast de demanda com Databricks ML e assistente RAG ('Marina') com guardrails citando diretamente tabelas da camada Gold.",
    problem:
      "Integrar dados transacionais em SQL Server em uma plataforma analítica confiável capaz de abastecer simultaneamente dashboards executivos no Power BI, previsões de demanda/reposição por CD e consultas em linguagem natural com rastreabilidade e segurança.",
    solution:
      "Construção de arquitetura Medallion (24 tabelas) no Databricks com dbt e testes de qualidade, ingestão incremental por watermark, CI/CD no Bitbucket (SQLFluff, Ruff e deploy automatizado de DAB), modelo semântico Power BI em esquema estrela com 112 medidas DAX, DAG Serverless de forecast com backtest e assistente RAG ('Marina') com guardrails contra prompt injection e vazamento de dados.",
    metrics: [
      "24 tabelas Medallion",
      "112 medidas DAX (Star Schema)",
      "CI/CD: SQLFluff, Ruff & DAB",
      "RAG + guardrails anti-leak",
    ],
    architecture: [
      "SQL Server → Watermark Incremental",
      "Bronze + dbt (24 tabelas Medallion)",
      "CI/CD Bitbucket (SQLFluff/Ruff) + DAB",
      "Databricks ML Forecast + Gate",
      "Power BI (112 DAX) & RAG Marina",
    ],
    stack: [
      "Databricks",
      "dbt",
      "PySpark",
      "SQL",
      "Asset Bundles",
      "Bitbucket CI/CD",
      "SQLFluff / Ruff",
      "ML Forecast",
      "RAG / Vector Search",
      "Power BI",
    ],
    repoUrl: null,
    gallery: [
      {
        src: "./assets/projects/lighthouse/arquitetura-lakehouse.png",
        label: "Arquitetura Lakehouse",
        caption: "SQL Server -> Bronze -> dbt (Marts) -> BI & ML",
      },
    ],
  },

  stackGroups: [
    {
      index: "01",
      title: "Lakehouse & Dados",
      items: ["Databricks", "dbt", "PySpark", "SQL", "Delta Lake", "DuckDB"],
    },
    {
      index: "02",
      title: "BI & Modelagem",
      items: [
        "Power BI",
        "DAX",
        "Star Schema",
        "Governança & Data Lineage",
        "KPIs & SLAs",
        "Reconciliação SQL × DAX",
      ],
    },
    {
      index: "03",
      title: "Python, ML & IA",
      items: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "NLP (TF-IDF)",
        "LLMs & RAG",
        "Agentes com MCP",
      ],
    },
    {
      index: "04",
      title: "Engenharia & Qualidade",
      items: [
        "PostgreSQL / Supabase",
        "CI/CD (SQLFluff · Ruff)",
        "Asset Bundles (DAB)",
        "Docker & Flask",
        "Streamlit",
        "Git & Testes Automatizados",
      ],
    },
  ],

  timeline: [
    {
      period: "mai - nov/2026",
      tag: "7m · Remoto",
      role: "Analytics Engineer Trainee",
      org: "Indicium AI",
      description:
        "Cliente do setor financeiro: modelos dbt no Databricks, -95% no tempo de ETL/ELT (tuning SQL/Spark), migração de notebooks legados, governança/data lineage, Lakehouse (24 tabelas, DAB, CI/CD SQLFluff/Ruff), Power BI (112 DAX), ML Forecast e RAG com guardrails.",
    },
    {
      period: "ago/2024 - mai/2026",
      tag: "1a 10m · Estágio",
      role: "Dados e Otimização de Processos",
      org: "CBMM",
      description:
        "Dashboards Power BI e fluxos de ETL para KPIs, SLAs e backlog; modelagem dimensional, validações cruzadas entre fontes, análise de ativos de software para redução de custos de TI e SAP.",
    },
    {
      period: "2022 - 2024",
      tag: "Base Analítica",
      role: "Controle de Qualidade & Processos",
      org: "McCain Foods · CCPR · Sackett",
      description:
        "Experiência industrial prévia em análises físico-químicas e auditoria de qualidade que construiu meu rigor em integridade, padronização e validação de dados.",
    },
  ],

  education: [
    {
      period: "2026 · Atual",
      tag: "Formação",
      role: "Formação DiverseDEV",
      org: "Mercado Eletrônico & Ada Tech",
      description:
        "Especialização prática em PostgreSQL/Supabase, LLMs, RAG, Agentes com MCP, Spec-Driven Development e testes automatizados.",
    },
    {
      period: "nov/2026",
      tag: "Formação",
      role: "Analytics Engineer",
      org: "Indicium AI",
      description:
        "Formação prática em dbt, Databricks, Lakehouse & IA.",
    },
    {
      period: "ago/2023 - ago/2027",
      tag: "Graduação",
      role: "Bacharelado em Engenharia de Software",
      org: "UniCesumar",
      description:
        "Formação em arquitetura de software, bancos de dados, qualidade e engenharia de sistemas aplicada a produtos de dados.",
    },
  ],

  certifications: [
    {
      title: "11× Databricks Knowledge Badges",
      issuer: "Databricks",
      date: "ago–out/2026",
      detail:
        "Fundamentals, Performance Optimization, Asset Bundles (DAB), SQL Analytics, Lakeflow Pipelines, DevOps & Data Privacy",
      url: "https://credentials.databricks.com/21cc1b01-ce89-4a00-97db-e31b77dedfb6",
    },
    {
      title: "4× Claude Code & AI Agents",
      issuer: "Anthropic",
      date: "jun–set/2026",
      detail: "Claude Code in Action, Agent Skills & Subagents",
      url: "https://verify.skilljar.com/c/w6mktmd98i2i",
    },
    {
      title: "3× Google Cloud Foundations",
      issuer: "Google Cloud",
      date: "abr–mai/2025",
      detail: "Cloud Fundamentals, Infrastructure & Networking/Security",
      url: "https://www.cloudskillsboost.google/public_profiles/dacef99a-5e2e-404e-bca0-5fb84c508d58",
    },
    {
      title: "Formação Power BI & BI com Excel",
      issuer: "Alura",
      date: "2024 – 2025",
      detail: "Modelagem dimensional, DAX, ETL no Power Query e RLS",
      url: null,
    },
  ],

  studyingNow: [
    {
      status: "done",
      text: "Modelagem dimensional Star Schema & reconciliação SQL × DAX",
      tag: "olist-analytics",
    },
    {
      status: "done",
      text: "Arquitetura Lakehouse (Bronze/Silver/Gold) com dbt & Databricks",
      tag: "programa lighthouse",
    },
    {
      status: "in_progress",
      text: "LLMs, RAG e Agentes com MCP",
      tag: "DiverseDEV · Ada Tech & ME",
    },
    {
      status: "in_progress",
      text: "PostgreSQL avançado e Supabase aplicados a produtos de dados",
      tag: "em andamento",
    },
    {
      status: "planned",
      text: "Orquestração em produção com Airflow & Databricks Asset Bundles",
      tag: "próximo passo",
    },
  ],
};

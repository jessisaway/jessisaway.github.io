window.PORTFOLIO_DATA = {
  projects: [
    {
      id: 1,
      title: "Arquitetura de Dados Moderna",
      category: "pipeline",
      tags: ["Databricks", "Delta Lake", "Spark", "Terraform"],
      color: "yellow",
      description:
        "Estudo aprofundado de arquiteturas de ingestão, transformação e governança em plataformas cloud-native.",
      details: [
        "Arquiteturas relacionais, data warehouse, data lake e lakehouse",
        "Ingestão com Auto Loader, JDBC incremental e idempotência",
        "Processamento distribuído com Apache Spark",
        "Infraestrutura como código com Terraform",
      ],
      links: { github: null, demo: null },
    },
    {
      id: 2,
      title: "Orquestração de Dados",
      category: "pipeline",
      tags: ["Apache Airflow", "Databricks", "Python", "Workflows"],
      color: "blue",
      description:
        "Domínio completo em orquestração com Airflow, Databricks Workflows e Asset Bundles.",
      details: [
        "Fundamentos e operação de Apache Airflow",
        "Integração Airflow + Databricks (jobs, secrets, troubleshooting)",
        "Databricks Asset Bundles (code-first orchestration)",
        "Resolução de problemas comuns em orquestração",
      ],
      links: { github: null, demo: null },
    },
    {
      id: 3,
      title: "Transformação e Modelagem de Dados",
      category: "qualidade",
      tags: ["dbt", "SQL", "Dimensional", "Governança"],
      color: "pink",
      description:
        "Modelagem dimensional, transformações em camadas e governança de dados com dbt.",
      details: [
        "Introdução e camadas de transformação (staging, marts)",
        "Modelagem dimensional para analytics",
        "Macros e operações avançadas em dbt",
        "Governança de dados integrada aos pipelines",
      ],
      links: { github: null, demo: null },
    },
    {
      id: 4,
      title: "Ingestão de Dados em Escala",
      category: "lake",
      tags: ["Auto Loader", "JDBC", "Singer", "Databricks"],
      color: "green",
      description:
        "Estratégias de ingestão nativa e externa para dados em movimento contínuo.",
      details: [
        "Auto Loader para ingestão incremental de arquivos",
        "JDBC incremental com rastreamento de mudanças",
        "Singer (taps e targets) para integração de fontes",
        "Tratamento de schema evolution e idempotência",
      ],
      links: { github: null, demo: null },
    },
    {
      id: 5,
      title: "Infraestrutura de Dados",
      category: "pipeline",
      tags: ["Docker", "Terraform", "Databricks", "Cloud"],
      color: "yellow",
      description:
        "Provisionamento e gerenciamento de ambientes data com infrastructure-as-code.",
      details: [
        "Infraestrutura com Terraform (AWS, GCP, Azure)",
        "Gerenciamento de contêineres com Docker e Docker Compose",
        "Configuração de clusters e policies no Databricks",
        "Redes essenciais e segurança em data platforms",
      ],
      links: { github: null, demo: null },
    },
    {
      id: 6,
      title: "Frameworks e Ferramentas Complementares",
      category: "qualidade",
      tags: ["Claude Code", "Great Expectations", "MLflow", "Observabilidade"],
      color: "blue",
      description:
        "Ferramentas modernas para qualidade, IA integrada e machine learning.",
      details: [
        "Claude Code para automação de ingestão e orquestração",
        "Great Expectations para validação de dados",
        "MLflow para versionamento e rastreamento de experimentos",
        "Observabilidade e monitoramento de pipelines",
      ],
      links: { github: null, demo: null },
    },
  ],

  categories: [
    { id: "all", label: "Todos" },
    { id: "pipeline", label: "Arquitetura & Orquestração" },
    { id: "lake", label: "Ingestão" },
    { id: "qualidade", label: "Transformação & Governança" },
  ],

  stack: [
    { name: "Python", slug: "python" },
    { name: "SQL", slug: "postgresql" },
    { name: "Databricks", icon: "./src/icons/databricks.svg" },
    { name: "Apache Spark", slug: "apachespark" },
    { name: "Delta Lake", icon: "./src/icons/deltalake.svg" },
    { name: "Apache Airflow", slug: "apacheairflow" },
    { name: "dbt", icon: "./src/icons/dbt.svg" },
    { name: "Singer", icon: "./src/icons/singer.svg" },
    { name: "Snowflake", slug: "snowflake" },
    { name: "Docker", slug: "docker" },
    { name: "Terraform", slug: "terraform" },
    { name: "AWS", icon: "./src/icons/aws.svg" },
    { name: "GCP", icon: "./src/icons/gcp.svg" },
    { name: "Azure", icon: "./src/icons/azure.svg" },
  ],

  contact: {
    email: "jessi08cristina@gmail.com",
    github: "https://github.com/jessisaway",
    linkedin: "https://www.linkedin.com/in/jessicacristina08/",
  },
};

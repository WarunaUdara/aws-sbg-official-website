export const projects = [
  {
    title: "Serverless AWS compliance checks",
    author: "Eranga",
    topic: "Security",
    summary:
      "An event-driven Python workflow automates security audits across multiple AWS Regions.",
    stack: ["Python", "Serverless", "Multi-region"],
    url: "https://github.com/erangaKavisanka/serverless-aws-security-compliance-automation",
  },
  {
    title: "Online Boutique on Amazon EKS",
    author: "Vishishta",
    topic: "GitOps",
    summary:
      "A GitOps pipeline deploys the shop’s microservices, routes traffic, and sends Slack alerts alongside centralized logs and metrics.",
    stack: [
      "Terraform",
      "GitHub Actions",
      "Argo CD",
      "Prometheus",
      "Grafana",
      "ELK",
    ],
    url: "https://github.com/VishishtaDilsara/Production-Grade_GitOps-Driven_Microservices-Demo",
  },
  {
    title: "ThunderID on Kubernetes",
    author: "Malin Dhamsara",
    topic: "Applications",
    summary:
      "Malin walks through running ThunderID on six AWS instances, from setting up the cluster and database to configuring self-signed certificates.",
    stack: ["Kubernetes", "Cilium", "Istio", "PostgreSQL"],
    url: "https://malindhamsara.dev/blog/deploying-thunderid-on-kubernetes",
    label: "Read article",
  },
  {
    title: "Cloud observability on AWS",
    author: "Eranga",
    topic: "Observability",
    summary:
      "Centralized dashboards bring metrics and logs together so operators can investigate alerts and query service health.",
    stack: ["Prometheus", "PromQL", "Grafana", "Loki"],
    url: "https://github.com/erangaKavisanka/aws-observability-stack-sre-prometheus-grafana-loki-alloy",
  },
  {
    title: "GitOps CI/CD for vProfile",
    author: "Vishishta",
    topic: "GitOps",
    summary:
      "Terraform provisions Amazon EKS. GitHub Actions builds container images, and Argo CD deploys the application from Helm charts.",
    stack: [
      "Docker",
      "Terraform",
      "GitHub Actions",
      "Helm",
      "Argo CD",
      "SonarQube",
    ],
    url: "https://github.com/VishishtaDilsara/vprofile-gitops-app",
    label: "vProfile source",
  },
  {
    title: "Five-tier Java application",
    author: "Eranga",
    topic: "Applications",
    summary:
      "A self-managed Kubernetes cluster on AWS connects five application tiers using service discovery, ingress and persistent storage.",
    stack: ["Java", "Kubernetes", "MySQL", "Route 53"],
    url: "https://github.com/erangaKavisanka/vprofile-v10-production-kubernetes-deployment",
  },
  {
    title: "GitOps platform on Amazon EKS",
    author: "Eranga",
    topic: "GitOps",
    summary:
      "Infrastructure and deployment workflows automate cluster provisioning and Kubernetes releases with code quality checks.",
    stack: ["Terraform", "GitHub Actions", "Argo CD", "Helm", "SonarQube"],
    url: "https://github.com/erangaKavisanka/aws-eks-gitops-platform",
  },
  {
    title: "Jenkins pipeline for Amazon ECS",
    author: "Eranga",
    topic: "CI/CD",
    summary:
      "Jenkins builds Docker images, pushes them to Amazon ECR and deploys the containers to Amazon ECS.",
    stack: ["Jenkins", "Docker", "Amazon ECR", "Amazon ECS"],
    url: "https://github.com/erangaKavisanka/vprofile-v5-ci-cd-pipeline-jenkins",
  },
  {
    title: "Aegis · Shipment tracking on Amazon EKS",
    author: "Waruna Udara",
    topic: "Applications",
    summary:
      "A Rust API forwards shipment updates over gRPC. PostgreSQL saves each change with its event, and a relay publishes it to NATS JetStream for safe retries.",
    stack: ["Rust", "PostgreSQL", "NATS", "OpenTofu", "Argo CD"],
    url: "https://github.com/zenops-labs/aegis-gitops",
  },
];

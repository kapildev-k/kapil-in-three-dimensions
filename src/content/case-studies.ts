/** Project case studies supplied in the owner's previous portfolio. */
export interface CaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  period: string;
  status: "Completed" | "In Progress" | "POC / Ongoing";
  domain: string;
  technologies: string[];
  contributions: string[];
  individualContributions?: string[];
  technicalImplementation: string[];
  verifiedOutcomes: string[];
  isFlagship?: boolean;
  problemStatement: string;
  solutionOverview: string;
  challenges: string[];
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  type: "source" | "process" | "storage" | "output" | "security" | "external";
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "cape",
    title: "Graph-Based Cloud Security and Attack Path Analysis",
    shortTitle: "CAPE",
    description:
      "A cloud security analysis engine that models AWS infrastructure relationships, validates effective network and identity access, and identifies potential multi-stage attack paths.",
    period: "March 2026 – Present",
    status: "In Progress",
    domain: "Cloud Security",
    isFlagship: true,
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Apache AGE",
      "Graph Modeling",
      "BFS Traversal",
      "AWS SDK",
      "IAM Policy Analysis",
      "VPC Networking",
      "React",
    ],
    contributions: [
      "Automated AWS resource metadata collection across multiple connected accounts",
      "Designed infrastructure property graph in PostgreSQL utilizing Apache AGE",
      "Implemented Security Group ingress/egress and Network ACL multi-tier validation",
      "Constructed VPC subnet reachability, ENI attachments, and peering route traversal",
      "Evaluated Internet-to-EC2 exposure correlated with IAM instance profiles",
      "Implemented IAM role trust chain analysis and cross-account privilege expansion",
      "Modeled S3 bucket policies, KMS encryption keys, RDS, and EKS identity boundaries",
      "Engineered BFS-based graph traversal utilizing an AttackerState privilege model",
      "Correlated multi-hop paths into actionable attack stories with blast radius assessment",
      "Developed security investigation workspace interface with choke-point identification",
    ],
    individualContributions: [
      "Independently designed the core graph schema in PostgreSQL with Apache AGE to model AWS infrastructure nodes and directional access permissions.",
      "Developed the BFS-based graph traversal algorithm with the AttackerState privilege model to track privilege escalation across network and identity hops.",
      "Authored the effective access evaluation logic computing Security Group, Network ACL, and route table reachability to instance ENIs.",
      "Implemented IAM trust chain and cross-account role assumption evaluation to discover lateral movement vectors.",
      "Engineered the attack story correlation algorithm that aggregates individual paths and identifies remediation choke-points.",
      "Built the interactive React graph visualization interface allowing security analysts to inspect resources and trace attack paths.",
    ],
    technicalImplementation: [
      "Data Collection Engine: Asynchronous Python workers querying AWS APIs with STS AssumeRole for cross-account discovery.",
      "Graph Storage: PostgreSQL database extended with Apache AGE graph extension, storing resources as labeled vertices and relationships as directional edges.",
      "Access Evaluation Logic: Algorithmic cross-referencing of CIDR blocks, port ranges, routing tables, and IAM permission statements (Allow/Deny precedence).",
      "AttackerState Graph Expansion: BFS traversal exploring attainable state changes (e.g., Network Reachable -> Credential Harvesting -> Privilege Escalation -> Exfiltration).",
      "Visualization Interface: Interactive canvas rendering topological nodes, edge boundaries, and real-time path highlighting.",
    ],
    verifiedOutcomes: [
      "Identified complex lateral movement risks spanning across network and identity layers that isolated vulnerability scanners miss.",
      "Pinpointed critical choke-points allowing security engineers to remediate multi-hop risks with targeted policy adjustments.",
      "Demonstrated agentless security analysis across AWS cloud services and Kubernetes cluster namespaces.",
    ],
    problemStatement:
      "Cloud environments contain complex, interconnected infrastructure where security risks emerge from the combination of network reachability, identity permissions, and resource configurations. Traditional tools evaluate these dimensions in isolation, missing multi-stage attack paths that span across accounts and services.",
    solutionOverview:
      "CAPE models the entire AWS infrastructure as a property graph, then validates effective access by evaluating Security Groups, Network ACLs, IAM policies, and resource configurations together. It uses BFS-based graph traversal with an AttackerState model to discover realistic multi-stage attack paths, correlate attack stories, and identify choke-points for remediation.",
    challenges: [
      "Accurately modeling the interaction between network reachability and identity permissions",
      "Scaling graph traversal across large multi-account AWS environments without exponential path explosion",
      "Validating effective access without producing false positive alert fatigue",
      "Representing complex IAM trust chains and policy evaluation order in a queryable graph structure",
      "Correlating individual access paths into coherent attack stories with clear remediation steps",
    ],
    architectureNodes: [
      { id: "aws", label: "AWS Accounts", type: "source", x: 50, y: 50 },
      { id: "collector", label: "Resource Collection", type: "process", x: 250, y: 50 },
      { id: "graph", label: "Infrastructure Graph", type: "storage", x: 450, y: 50 },
      { id: "network", label: "Network Validation", type: "security", x: 250, y: 180 },
      { id: "identity", label: "Identity Analysis", type: "security", x: 450, y: 180 },
      { id: "attack", label: "Attack Path Discovery", type: "process", x: 350, y: 310 },
      { id: "stories", label: "Story Correlation", type: "process", x: 550, y: 310 },
      { id: "workspace", label: "Investigation Workspace", type: "output", x: 450, y: 440 },
    ],
    architectureEdges: [
      { from: "aws", to: "collector", label: "SDK" },
      { from: "collector", to: "graph", label: "Build" },
      { from: "graph", to: "network" },
      { from: "graph", to: "identity" },
      { from: "network", to: "attack" },
      { from: "identity", to: "attack" },
      { from: "attack", to: "stories", label: "BFS" },
      { from: "stories", to: "workspace" },
    ],
  },
  {
    slug: "nethra-endpoint",
    title: "Cross-Platform Endpoint Compliance Platform",
    shortTitle: "Nethra Endpoint",
    description:
      "A centralized endpoint compliance platform for monitoring device security posture across Windows, Linux, and macOS, with secure enrollment, policy evaluation, and compliance reporting.",
    period: "2026 – Present",
    status: "In Progress",
    domain: "Endpoint Security",
    isFlagship: true,
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Device Fingerprinting",
      "GPG Verification",
      "RBAC",
      "Microsoft Teams API",
    ],
    contributions: [
      "Engineered cross-platform agent-to-server communication workflows",
      "Designed secure device enrollment utilizing cryptographically signed tokens",
      "Implemented hardware fingerprint-based device identity and tamper detection",
      "Developed posture checks for firewall enforcement, disk encryption, and antivirus definitions",
      "Integrated OS patch level verification, Secure Boot, and TPM hardware checks",
      "Implemented USB removable storage control and policy enforcement checks",
      "Constructed centralized compliance policy evaluation engine with exception handling",
      "Built device grouping, tag management, and fleet-wide posture dashboards",
      "Developed agent update and automated rollback verification workflows with GPG signatures",
      "Implemented role-based access control, audit logging, and automated Microsoft Teams alerts",
    ],
    individualContributions: [
      "Designed the cross-platform agent-to-server HTTPS communication protocols and JSON telemetry payload schemas for multi-OS support.",
      "Engineered the server-side enrollment token verification pipeline and hardware fingerprint hash calculation for tamper detection.",
      "Implemented the central compliance policy evaluation engine parsing BitLocker, FileVault, and LUKS encryption states.",
      "Built the compliance exception management workflow allowing time-bound, audited policy overrides for specialized endpoints.",
      "Developed the signed agent release distribution workflow with GPG verification and failsafe automatic rollback upon health check failure.",
      "Integrated Microsoft Teams webhook dispatching and designed the centralized fleet reporting dashboards in React.",
      "Clarification: Contributed to the endpoint platform, server evaluation engine, and agent-server workflows; did not independently author the entire native Go endpoint agent.",
    ],
    technicalImplementation: [
      "Enrollment Pipeline: Hardware-anchored tokens validated by the server before granting an authenticated device certificate.",
      "Compliance Telemetry Engine: Periodic collection of OS security settings (BitLocker on Windows, FileVault on macOS, LUKS on Linux).",
      "Server Policy Evaluator: Evaluates telemetry payloads against centralized rules with support for temporary approved exceptions.",
      "Release Verification: Signed agent binaries verified with GPG keys; failsafe watchdog restores prior known good binary upon health check failure.",
      "Notification Dispatch: Webhook integration routing non-compliance alerts to security teams via Teams and email.",
    ],
    verifiedOutcomes: [
      "Standardized security posture auditing across heterogeneous fleets (Windows, Linux, macOS).",
      "Detected device tampering and configuration drift within minutes of policy violation.",
      "Ensured zero-interruption agent updates through validated rollback and canary deployments.",
    ],
    problemStatement:
      "Organizations with diverse operating systems lack unified visibility into device compliance, leaving endpoints vulnerable to disabled firewalls, unencrypted drives, missing patches, or unauthorized peripheral access.",
    solutionOverview:
      "The platform provides a centralized server coordinating cross-platform endpoint agents. Devices securely enroll, periodically report compliance telemetry, and are evaluated against configurable security policies. Real-time dashboards and webhook notifications surface non-compliant endpoints.",
    challenges: [
      "Abstracting OS-specific compliance checks (e.g., BitLocker vs FileVault vs LUKS) into a unified schema",
      "Preventing enrollment spoofing through hardware-anchored fingerprinting",
      "Guaranteeing safe automatic agent updates with robust fallback and signature validation",
      "Managing policy exceptions without compromising audit trail integrity",
    ],
    architectureNodes: [
      { id: "windows", label: "Windows Devices", type: "source", x: 50, y: 50 },
      { id: "linux", label: "Linux Devices", type: "source", x: 50, y: 180 },
      { id: "macos", label: "macOS Devices", type: "source", x: 50, y: 310 },
      { id: "enroll", label: "Secure Enrollment", type: "security", x: 250, y: 50 },
      { id: "collect", label: "Compliance Collection", type: "process", x: 250, y: 180 },
      { id: "policy", label: "Policy Evaluation", type: "security", x: 450, y: 120 },
      { id: "db", label: "PostgreSQL", type: "storage", x: 450, y: 280 },
      { id: "dashboard", label: "Compliance Dashboard", type: "output", x: 650, y: 180 },
    ],
    architectureEdges: [
      { from: "windows", to: "enroll" },
      { from: "linux", to: "collect" },
      { from: "macos", to: "collect" },
      { from: "enroll", to: "collect" },
      { from: "collect", to: "policy" },
      { from: "policy", to: "db" },
      { from: "db", to: "dashboard" },
    ],
  },
  {
    slug: "private-rag",
    title: "Private Enterprise Knowledge Retrieval System",
    shortTitle: "Private RAG",
    description:
      "A private AI-powered document retrieval platform with category-based access control, enabling employees to retrieve information only from authorized departmental documents.",
    period: "February 2025 – December 2025",
    status: "Completed",
    domain: "AI & RAG Applications",
    technologies: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "BM25",
      "Ollama",
      "Docling",
      "Embeddings",
      "React",
      "PostgreSQL",
    ],
    contributions: [
      "Architected separate User and Administrative application portals",
      "Implemented department-level category creation and granular user assignment",
      "Built multi-format document ingestion pipeline handling PDF and Markdown",
      "Integrated Docling for structured Markdown extraction with header hierarchy preservation",
      "Extracted document titles, subtitles, and section summaries for contextual metadata",
      "Implemented embedding generation and ChromaDB persistent vector storage",
      "Constructed BM25 inverted index for exact keyword and identifier retrieval",
      "Engineered hybrid retrieval combining dense vector similarity with sparse BM25 scores",
      "Integrated local Ollama LLM inference ensuring zero data exfiltration to external clouds",
      "Enforced backend document filtering preventing cross-department information leakage",
    ],
    technicalImplementation: [
      "Docling Parsing Pipeline: Converts raw PDFs into semantic Markdown while extracting section hierarchy and metadata.",
      "Hybrid Indexing: Documents stored simultaneously in ChromaDB (dense semantic vectors) and BM25 (sparse keyword index).",
      "Reciprocal Rank Fusion (RRF): Blends semantic and exact keyword search results with balanced weighting.",
      "Local Inference Engine: Ollama host running quantized models (e.g., Llama 3 / Mistral) entirely on-premise.",
      "Category RBAC Filter: Query filters injected directly into the retrieval stage ensuring unauthorized docs are never fed into LLM context.",
    ],
    verifiedOutcomes: [
      "Delivered sub-second document question-answering across internal knowledge repositories exceeding 200 pages.",
      "Maintained 100% data privacy by keeping all embeddings and LLM inference strictly within local network boundaries.",
      "Zero cross-department knowledge leakage verified across HR, Finance, and Engineering document collections.",
    ],
    problemStatement:
      "Enterprises require fast information retrieval from internal policies and documentation, but sensitive departmental records must remain isolated without sending intellectual property to external cloud AI APIs.",
    solutionOverview:
      "The system parses documents with Docling, indexes chunks in ChromaDB and BM25, and evaluates queries with hybrid search. Category access filtering guarantees users only retrieve authorized content, with all generation executed locally via Ollama.",
    challenges: [
      "Preserving tables, headers, and document structure during chunking",
      "Balancing semantic vector search with keyword exact-match for technical acronyms",
      "Enforcing strict access control within the retrieval pipeline before context hits the LLM",
      "Achieving responsive local inference without specialized GPU cloud infrastructure",
    ],
    architectureNodes: [
      { id: "docs", label: "Documents", type: "source", x: 50, y: 120 },
      { id: "docling", label: "Docling Processing", type: "process", x: 200, y: 50 },
      { id: "chunks", label: "Chunking & Extraction", type: "process", x: 350, y: 50 },
      { id: "embed", label: "Embedding Generation", type: "process", x: 500, y: 50 },
      { id: "chroma", label: "ChromaDB", type: "storage", x: 650, y: 50 },
      { id: "bm25", label: "BM25 Index", type: "storage", x: 650, y: 180 },
      { id: "hybrid", label: "Hybrid Retrieval", type: "process", x: 500, y: 180 },
      { id: "ollama", label: "Ollama LLM", type: "process", x: 350, y: 180 },
      { id: "answer", label: "Answer", type: "output", x: 200, y: 180 },
    ],
    architectureEdges: [
      { from: "docs", to: "docling" },
      { from: "docling", to: "chunks" },
      { from: "chunks", to: "embed" },
      { from: "embed", to: "chroma" },
      { from: "chunks", to: "bm25" },
      { from: "chroma", to: "hybrid" },
      { from: "bm25", to: "hybrid" },
      { from: "hybrid", to: "ollama" },
      { from: "ollama", to: "answer" },
    ],
  },
  {
    slug: "supermarket-tally",
    title: "Supermarket Cash Monitoring and Reconciliation",
    shortTitle: "Supermarket Tally",
    description:
      "A mobile-first supermarket application to monitor daily counter cash, expenses, and end-of-day reconciliation with role-based access for Staff, Supervisors, and Owners.",
    period: "January 2026 – February 2026",
    status: "Completed",
    domain: "Backend Engineering",
    technologies: [
      "Python",
      "React",
      "Capacitor",
      "PostgreSQL",
      "REST APIs",
      "Mobile Development",
    ],
    contributions: [
      "Engineered three-tier role-based access control for Staff, Supervisors, and Owners",
      "Developed denomination-wise cash counting and entry interface",
      "Implemented opening balance, closing cash, and intra-day cash tracking",
      "Built offline purchase and expense logging with automatic synchronization",
      "Designed end-of-day cash reconciliation and discrepancy identification algorithms",
      "Constructed automated historical discrepancy analytics and shift reporting",
      "Developed responsive React user interface optimized for touch counter screens",
      "Implemented secure Python FastAPI backend with PostgreSQL transaction locks",
      "Packaged and deployed cross-platform mobile application using Capacitor",
    ],
    technicalImplementation: [
      "Denomination Engine: Structured calculation of currency bills and coins with automated total validation.",
      "Role-Based Authorization: JWT-based claims isolating staff cash registers from owner revenue dashboards.",
      "Reconciliation Logic: Calculates expected cash = (opening + cash sales - approved expenses) against physical count.",
      "Capacitor Integration: Native mobile shell bridging web APIs with device camera and local storage.",
      "Reporting Pipeline: Aggregated daily, weekly, and monthly summaries stored with audit timestamps.",
    ],
    verifiedOutcomes: [
      "Eliminated manual paper-based end-of-day tally errors across multiple checkout counters.",
      "Provided store owners with real-time visibility into shift cash flow, expenses, and discrepancies.",
      "Successfully delivered unified mobile and tablet experience using a single shared codebase.",
    ],
    problemStatement:
      "High-volume retail stores face significant revenue leakage and operational delays due to manual denomination counting, unvalidated counter expenses, and cumbersome shift-handover reconciliations.",
    solutionOverview:
      "A mobile-first management system where staff log physical denominations, supervisors validate petty cash receipts, and store owners access real-time reconciliation dashboards. The app operates reliably on counter mobile devices via Capacitor.",
    challenges: [
      "Preventing concurrency conflicts during simultaneous register shift closes",
      "Ensuring accurate mathematical reconciliation across multiple currency denominations",
      "Delivering an intuitive touch experience suitable for rapid retail counter operations",
    ],
    architectureNodes: [
      { id: "staff", label: "Staff", type: "source", x: 50, y: 50 },
      { id: "cash", label: "Cash Entry", type: "process", x: 200, y: 50 },
      { id: "supervisor", label: "Supervisor Validation", type: "security", x: 350, y: 50 },
      { id: "reconcile", label: "EOD Reconciliation", type: "process", x: 500, y: 50 },
      { id: "db", label: "PostgreSQL", type: "storage", x: 350, y: 180 },
      { id: "dashboard", label: "Owner Dashboard", type: "output", x: 650, y: 50 },
    ],
    architectureEdges: [
      { from: "staff", to: "cash" },
      { from: "cash", to: "supervisor" },
      { from: "supervisor", to: "reconcile" },
      { from: "reconcile", to: "db" },
      { from: "db", to: "dashboard" },
    ],
  },
  {
    slug: "aws-monitoring",
    title: "Centralized AWS Security Monitoring Platform",
    shortTitle: "AWS Monitoring",
    description:
      "Centralized AWS monitoring pipelines for collecting CloudTrail events, VPC Flow Logs, and resource inventory across multiple AWS accounts with Grafana-based dashboards.",
    period: "February 2026 – March 2026",
    status: "Completed",
    domain: "Monitoring & Observability",
    technologies: [
      "Python",
      "AWS SDK",
      "CloudTrail",
      "VPC Flow Logs",
      "GeoIP",
      "PostgreSQL",
      "Grafana",
      "Docker",
      "IAM",
    ],
    contributions: [
      "Configured multi-account IAM trust relationships and role assumption workflows",
      "Built asynchronous Python collectors for CloudTrail event ingestion and normalization",
      "Integrated MaxMind GeoIP enrichment for threat intelligence and geographic mapping",
      "Normalized region codes, service identifiers, and event schemas across 7 AWS accounts",
      "Engineered VPC Flow Log ingestion pipeline analyzing rejected and accepted traffic",
      "Designed PostgreSQL time-series storage schema with optimized composite indexes",
      "Developed centralized Grafana monitoring dashboards with drill-down security filters",
      "Implemented dead-letter queues (DLQ) and retry mechanisms for ingestion resilience",
    ],
    technicalImplementation: [
      "STS Role Assumption: Central monitoring account assumes least-privilege read-only roles in member accounts.",
      "Event Parsing & GeoIP Enrichment: Normalizes JSON CloudTrail events, resolves source IPs to geographical coordinates.",
      "VPC Flow Analysis: Filters flow logs to detect anomalous port scanning and recurring network rejection spikes.",
      "Database Schema: PostgreSQL partitioned tables with indexes on timestamp, account_id, and event_name.",
      "Grafana Dashboards: Visualizations for IAM modifications, anomalous logins, security group alterations, and egress spikes.",
    ],
    verifiedOutcomes: [
      "Consolidated security audit visibility across 7 multi-region AWS member accounts into a single pane of glass.",
      "Reduced manual security review and compliance verification overhead by approximately 60%.",
      "Maintained fault-tolerant log ingestion with zero event loss using DLQ backoff handling.",
    ],
    problemStatement:
      "Managing security events, access logs, and network traffic independently across multiple AWS member accounts leads to fragmented visibility, slow incident detection, and significant manual audit overhead.",
    solutionOverview:
      "Python collection pipelines leverage cross-account IAM roles to ingest CloudTrail events, VPC Flow Logs, and inventory metadata into a centralized PostgreSQL datastore. Enriched with GeoIP intelligence, telemetry is visualized through real-time Grafana dashboards.",
    challenges: [
      "Managing cross-account IAM credentials securely with automated role rotation",
      "Processing high-throughput VPC Flow Logs without database ingestion bottlenecks",
      "Standardizing disparate event schemas across 8+ AWS services",
      "Handling regional service outages gracefully without losing telemetry batches",
    ],
    architectureNodes: [
      { id: "accounts", label: "7 AWS Accounts", type: "source", x: 50, y: 120 },
      { id: "collectors", label: "Python Collectors", type: "process", x: 220, y: 50 },
      { id: "cloudtrail", label: "CloudTrail Processing", type: "process", x: 400, y: 50 },
      { id: "flowlogs", label: "VPC Flow Log Processing", type: "process", x: 400, y: 180 },
      { id: "geoip", label: "GeoIP Enrichment", type: "process", x: 560, y: 50 },
      { id: "db", label: "PostgreSQL", type: "storage", x: 560, y: 180 },
      { id: "grafana", label: "Grafana Dashboards", type: "output", x: 700, y: 120 },
    ],
    architectureEdges: [
      { from: "accounts", to: "collectors", label: "IAM Roles" },
      { from: "collectors", to: "cloudtrail" },
      { from: "collectors", to: "flowlogs" },
      { from: "cloudtrail", to: "geoip" },
      { from: "geoip", to: "db" },
      { from: "flowlogs", to: "db" },
      { from: "db", to: "grafana" },
    ],
  },
  {
    slug: "nethra-rbac",
    title: "Centralized Identity and Application Access Management",
    shortTitle: "Nethra RBAC",
    description:
      "Centralized authentication and application-level authorization across the Nethra ecosystem, integrating Microsoft Entra ID with team-based access control for nine applications.",
    period: "2026 – Present",
    status: "In Progress",
    domain: "Identity & Access Management",
    technologies: [
      "Python",
      "FastAPI",
      "Nginx",
      "Microsoft Entra ID",
      "OAuth 2.0",
      "RBAC",
      "PostgreSQL",
      "React",
    ],
    contributions: [
      "Architected reverse proxy authentication gateway utilizing Nginx and OAuth 2.0",
      "Integrated Microsoft Entra ID (Azure AD) for enterprise single sign-on (SSO)",
      "Implemented automatic user identity and security group synchronization",
      "Engineered team-based access boundaries and application-specific roles",
      "Constructed granular permission definitions (Admin, Viewer, Enrollment Technician)",
      "Developed delegated administration enabling team leads to assign specific sub-roles",
      "Implemented application visibility restrictions hiding unauthorized apps from portal",
      "Built tamper-evident access audit trails recording all login and permission modifications",
      "Centralized identity lifecycle management across nine distinct internal applications",
    ],
    technicalImplementation: [
      "Reverse Proxy Gateway: Nginx intercepts inbound requests, verifying session tokens before forwarding upstream.",
      "OAuth 2.0 / OIDC Flow: Seamless redirection to Microsoft Entra ID for multi-factor authentication.",
      "Claims Transformation: Decodes Entra ID security group tokens and maps them to application-specific roles.",
      "Central Admin Portal: React-based management interface for role assignments and audit inspection.",
      "Audit Engine: Stores immutable log of administrative access grants, revocations, and authentication events.",
    ],
    verifiedOutcomes: [
      "Consolidated access management across nine standalone applications under a single identity provider.",
      "Eliminated redundant credentials and simplified user onboarding and offboarding workflows.",
      "Provided compliance-ready audit trails documenting every user login and permission change.",
    ],
    problemStatement:
      "Operating nine separate applications with fragmented authentication resulted in duplicate user databases, inconsistent access policies, administrative overhead, and security blind spots during employee offboarding.",
    solutionOverview:
      "A centralized identity and gateway layer integrating Microsoft Entra ID. An Nginx reverse proxy routes traffic through the RBAC policy engine, which evaluates team memberships and grants application-level permissions across all nine applications.",
    challenges: [
      "Supporting diverse authorization requirements across nine distinct micro-applications",
      "Synchronizing group membership changes from Entra ID with low latency",
      "Maintaining high availability at the reverse proxy gateway to prevent access bottlenecks",
    ],
    architectureNodes: [
      { id: "entra", label: "Microsoft Entra ID", type: "external", x: 50, y: 120 },
      { id: "nginx", label: "Nginx Gateway", type: "security", x: 230, y: 120 },
      { id: "rbac", label: "Nethra RBAC", type: "security", x: 410, y: 120 },
      { id: "apps", label: "9 Applications", type: "output", x: 600, y: 50 },
      { id: "audit", label: "Audit Logs", type: "storage", x: 600, y: 200 },
    ],
    architectureEdges: [
      { from: "entra", to: "nginx", label: "OAuth" },
      { from: "nginx", to: "rbac" },
      { from: "rbac", to: "apps", label: "Authorized" },
      { from: "rbac", to: "audit" },
    ],
  },
  {
    slug: "jedai-monitoring",
    title: "JEDAI Application Observability Integration",
    shortTitle: "JEDAI Monitoring",
    description:
      "A monitoring integration between JEDAI and Nethra to collect application logs and metrics from Docker containers, providing centralized operational visibility.",
    period: "November 2026 – Present",
    status: "POC / Ongoing",
    domain: "Monitoring & Observability",
    technologies: [
      "Python",
      "Docker",
      "Grafana Alloy",
      "PostgreSQL",
      "HTTPS Ingestion",
      "Microsoft Teams API",
    ],
    contributions: [
      "Conducted JEDAI application architecture discovery and log output mapping",
      "Designed non-intrusive Docker container log extraction architecture",
      "Developed lightweight custom monitoring agent for read-only container log scraping",
      "Implemented regex-based log severity parsing and sensitive-data redaction logic",
      "Constructed periodic batching and gzip compression for efficient network transmission",
      "Implemented secure HTTPS ingestion endpoint in Nethra platform",
      "Designed PostgreSQL time-partitioned log schema with structured JSON payload support",
      "Evaluated trade-offs between custom agent and Grafana Alloy telemetry collector",
      "Implemented alert dispatch routing critical log events to Microsoft Teams channels",
      "Added client-side rate limiting and dead-letter queue (DLQ) error recovery",
    ],
    technicalImplementation: [
      "Container Log Reader: Scrapes Docker daemon JSON log files directly without modifying running container processes.",
      "Redaction Filter: Strips API keys, passwords, and sensitive tokens using regex rules prior to network transit.",
      "Batching & Ingestion: Groups log records into compressed HTTPS POST payloads sent to the Nethra receiver.",
      "Grafana Alloy Benchmark: Parallel evaluation comparing resource footprint of custom Python scraper vs Alloy.",
      "Alert Rule Engine: Triggers Microsoft Teams webhooks when error severity thresholds exceed defined limits.",
    ],
    verifiedOutcomes: [
      "Prototyped end-to-end container log extraction with zero code changes required in the monitored JEDAI applications.",
      "Demonstrated reliable sensitive-data redaction prior to log transmission.",
      "Provided actionable operational observability and alerting as a verified proof-of-concept.",
    ],
    problemStatement:
      "JEDAI microservices running inside Docker containers lacked centralized observability, creating blind spots during service failures and requiring manual container access for incident triage.",
    solutionOverview:
      "Evaluated two collection approaches: a custom Python monitoring agent and a Grafana Alloy collector. Both extract container logs with zero application modification, filter by severity, redact sensitive data, and stream to Nethra for storage, dashboarding, and alerting.",
    challenges: [
      "Streaming container logs without impacting performance of the primary JEDAI service",
      "Reliably stripping secrets and sensitive parameters before logs leave the container boundary",
      "Objectively benchmarking custom agent overhead against enterprise collectors like Grafana Alloy",
    ],
    architectureNodes: [
      { id: "jedai", label: "JEDAI Containers", type: "source", x: 50, y: 120 },
      { id: "agent", label: "Custom Agent", type: "process", x: 230, y: 50 },
      { id: "alloy", label: "Grafana Alloy", type: "process", x: 230, y: 200 },
      { id: "ingest", label: "Nethra Ingestion", type: "process", x: 430, y: 120 },
      { id: "db", label: "PostgreSQL", type: "storage", x: 600, y: 50 },
      { id: "dash", label: "Dashboard & Alerts", type: "output", x: 600, y: 200 },
    ],
    architectureEdges: [
      { from: "jedai", to: "agent" },
      { from: "jedai", to: "alloy" },
      { from: "agent", to: "ingest", label: "HTTPS" },
      { from: "alloy", to: "ingest", label: "HTTPS" },
      { from: "ingest", to: "db" },
      { from: "db", to: "dash" },
    ],
  },
];


<div align="center">
<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="assets/hero-mobile.png">
  <source media="(max-width: 600px)" srcset="assets/hero-mobile.gif">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/hero.png">
  <img src="assets/hero.gif" width="100%" alt="Santhosh R, Software Engineer: Backend Systems, Full-Stack Engineering and Applied AI. Building reliable software systems, AI applications and full-stack products. A night-time Earth with orbits for AI engineering, software development, backend systems, and building and deployment.">
</picture>

<p>
<a href="#projects"><img src="assets/btn-projects.svg" height="40" alt="Projects"></a>
<a href="https://github.com/santhoshraghuraman?tab=repositories"><img src="assets/btn-repos.svg" height="40" alt="Repositories"></a>
<a href="https://santhosh-portfolio-gamma.vercel.app/"><img src="assets/btn-portfolio.svg" height="40" alt="Portfolio"></a>
<a href="https://www.linkedin.com/in/santhosh-0407rv/"><img src="assets/btn-linkedin.svg" height="40" alt="LinkedIn"></a>
<a href="mailto:santhosh.rv.work@gmail.com"><img src="assets/btn-email.svg" height="40" alt="Email"></a>
<a href="./CONFIGURATION.md"><img src="assets/btn-docs.svg" height="40" alt="Project documentation"></a>
</p>
</div>

<a name="focus"></a>
<h2><img src="assets/h-focus.svg" width="420" alt="Engineering focus"></h2>
<picture><source media="(max-width: 600px)" srcset="assets/focus-mobile.svg"><img src="assets/focus.svg" width="100%" alt="AI product development, full-stack engineering, backend systems, machine learning applications, applied AI and RAG, software architecture, research and innovation"></picture>

<a name="stack"></a>
<h2><img src="assets/h-stack.svg" width="420" alt="Technology stack"></h2>

<picture><source media="(max-width: 600px)" srcset="assets/stack-languages-mobile.svg"><img src="assets/stack-languages.svg" width="100%" alt="Python, TypeScript, JavaScript, SQL"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-backend-mobile.svg"><img src="assets/stack-backend.svg" width="100%" alt="FastAPI, Pydantic, SQLAlchemy, REST APIs"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-frontend-mobile.svg"><img src="assets/stack-frontend.svg" width="100%" alt="React, Next.js, Vite, Tailwind CSS, Three.js"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-ai-mobile.svg"><img src="assets/stack-ai.svg" width="100%" alt="scikit-learn, FAISS, RAG, Agentic AI, Streamlit"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-data-mobile.svg"><img src="assets/stack-data.svg" width="100%" alt="PostgreSQL, SQLite, Supabase"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-testing-mobile.svg"><img src="assets/stack-testing.svg" width="100%" alt="pytest, Vitest, Playwright"></picture>
<picture><source media="(max-width: 600px)" srcset="assets/stack-tools-mobile.svg"><img src="assets/stack-tools.svg" width="100%" alt="Git, GitHub, Vercel, Cloudinary"></picture>

<a name="projects"></a>
<h2><img src="assets/h-projects.svg" width="420" alt="Flagship projects"></h2>

<table><tr><td>
<a href="https://github.com/santhoshraghuraman/AgentSentinel"><img src="assets/agentsentinel-thumbnail.png" width="100%" alt="AgentSentinel: AI agent tool call governance"></a>
<h3>AgentSentinel</h3>
<p><b>AI agent tool call governance</b></p>
<p>A reference monitor that intercepts an agent’s tool call before it runs, checks task authorisation and policy, scores behavioural risk with a Random Forest, then returns ALLOW (run), ALERT (run and flag for audit) or BLOCK (do not run). Blocked calls are never executed, and internal faults fail closed.</p>
<p>Internal evaluation on 250 held-out samples: 72.40% accuracy, 0.7782 ROC-AUC. The repository documents 523 pytest tests.</p>
<p><img height="28" src="assets/tag-python.svg" alt="Python"> <img height="28" src="assets/tag-fastapi.svg" alt="FastAPI"> <img height="28" src="assets/tag-scikitlearn.svg" alt="scikit-learn"> <img height="28" src="assets/tag-react.svg" alt="React"> <img height="28" src="assets/tag-sqlite.svg" alt="SQLite"></p>
<p><a href="https://github.com/santhoshraghuraman/AgentSentinel"><img src="assets/btn-source.svg" height="36" alt="AgentSentinel source code"></a></p>
</td></tr></table>

<table><tr><td>
<a href="https://github.com/santhoshraghuraman/SciPilot"><img src="assets/scipilot-thumbnail.png" width="100%" alt="SciPilot: AI research assistant"></a>
<h3>SciPilot</h3>
<p><b>AI research assistant</b></p>
<p>A seven-stage retrieval pipeline for scientific PDFs: PyMuPDF extraction, FAISS search with MMR re-ranking, answers with source citations, grounding checks, confidence scores, and Markdown or PDF export. The repository documents 378 pytest tests.</p>
<p>Runs in a local demo mode (hashing vectors, extractive answers). An IBM watsonx.ai path for Granite 13B and Slate embeddings is implemented but not live-validated.</p>
<p><img height="28" src="assets/tag-python.svg" alt="Python"> <img height="28" src="assets/tag-streamlit.svg" alt="Streamlit"> <img height="28" src="assets/tag-faiss.svg" alt="FAISS"></p>
<p><a href="https://github.com/santhoshraghuraman/SciPilot"><img src="assets/btn-source.svg" height="36" alt="SciPilot source code"></a></p>
</td></tr></table>

<table><tr><td>
<a href="https://github.com/santhoshraghuraman/flamai-adaptive-layout-engine"><img src="assets/adaptive-layout-thumbnail.png" width="100%" alt="Adaptive Layout Engine: Framework-agnostic TypeScript layout engine"></a>
<p><sub><i>Thumbnail is illustrative. The API call and formats it shows are not the implemented API or preset dimensions.</i></sub></p>
<h3>Adaptive Layout Engine</h3>
<p><b>Framework-agnostic TypeScript layout engine</b></p>
<p>Deterministically lays out one ad creative across six display surfaces, using constraint validation, weighted candidate ranking and binary-search text fitting. The core has no React or DOM dependency.</p>
<p>61 Vitest tests. Repository benchmark over 900 runs: 0.110 ms mean, 0.065 ms median on local hardware.</p>
<p><img height="28" src="assets/tag-typescript.svg" alt="TypeScript"> <img height="28" src="assets/tag-react.svg" alt="React"> <img height="28" src="assets/tag-vite.svg" alt="Vite"> <img height="28" src="assets/tag-vitest.svg" alt="Vitest"></p>
<p><a href="https://github.com/santhoshraghuraman/flamai-adaptive-layout-engine"><img src="assets/btn-source.svg" height="36" alt="Adaptive Layout Engine source code"></a> <a href="https://flamai-adaptive-layout-engine.vercel.app/"><img src="assets/btn-demo.svg" height="36" alt="Adaptive Layout Engine live demo"></a></p>
</td></tr></table>

<a name="other-projects"></a>
<h2><img src="assets/h-other.svg" width="420" alt="Other engineering projects"></h2>

**[Reliable Vision](https://github.com/santhoshraghuraman/reliable-vision-automation)** · lead management platform, client project (Milestone 1)<br>
Excel and CSV upload with preview and row validation, duplicate phone detection, Supabase lead storage, searchable records and dashboard statistics. Built with Next.js, TypeScript and Supabase.

**[Nearva](https://github.com/santhoshraghuraman/nearva)** · local service discovery, primary developer ([product website](https://www.nearva.in/))<br>
Worker registration, admin approval and map-based service discovery, built with FastAPI, Supabase, Leaflet and OpenStreetMap.

<a name="experience"></a>
<h2><img src="assets/h-experience.svg" width="420" alt="Professional experience"></h2>

**Artificial Intelligence Intern** · Edunet Foundation, AICTE–IBM SkillsBuild Programme (remote)<br>
*June 2026 to July 2026*

- Developed SciPilot, a seven-stage RAG research assistant for scientific PDFs with source-based citations.

**Freelance Software Developer** · Local Rise Web Studio, independent<br>
*December 2024 to present*

- Delivered 5+ web projects across e-commerce, business and portfolio domains.
- Built a document submission and administration platform for Al Madina Consultants with FastAPI, Supabase and Cloudinary.

<a name="education"></a>
<h2><img src="assets/h-education.svg" width="420" alt="Education"></h2>

**Integrated M.Tech in Software Engineering**<br>
Vellore Institute of Technology (VIT), Vellore · 2022 to July 2027 (expected)

<a name="certifications"></a>
<h2><img src="assets/h-certifications.svg" width="420" alt="Certifications"></h2>

- Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate, Oracle
- Supervised Machine Learning: Regression and Classification, DeepLearning.AI and Stanford Online
- Introduction to Model Context Protocol, Anthropic Claude Academy
- Python for Data Science, IBM

<a name="research"></a>
<h2><img src="assets/h-research.svg" width="420" alt="Research and recognition"></h2>

**Indian patent application IN202641067193 A1** (2026), fourth-listed co-inventor<br>
*System and Method for Victim-Side Detection and Attribution of SMS and Call Bombing Attacks*<br>
Status: application published; patent not granted.

<a name="activity"></a>
<h2><img src="assets/h-activity.svg" width="420" alt="GitHub and LeetCode activity"></h2>

<p align="center"><img src="profile-3d-contrib/profile-night-view.svg" width="100%" alt="3D view of GitHub contributions"></p>
<p align="center"><img src="assets/leetcode.svg" alt="100 LeetCode problems solved in Python: 41 easy, 55 medium, 4 hard" width="400"></p>
<p align="center"><a href="https://leetcode.com/u/Santhosh191204/"><img src="assets/btn-leetcode.svg" height="40" alt="LeetCode profile"></a> <a href="https://github.com/santhoshraghuraman/leetcode-dsa-journey"><img src="assets/btn-dsa.svg" height="40" alt="DSA repository"></a></p>

<a name="contact"></a>
<h2><img src="assets/h-contact.svg" width="420" alt="Contact"></h2>

<p><a href="mailto:santhosh.rv.work@gmail.com"><img src="assets/btn-email.svg" height="40" alt="Email"></a> <a href="https://www.linkedin.com/in/santhosh-0407rv/"><img src="assets/btn-linkedin.svg" height="40" alt="LinkedIn"></a> <a href="https://github.com/santhoshraghuraman"><img src="assets/btn-repos.svg" height="40" alt="GitHub"></a> <a href="https://santhosh-portfolio-gamma.vercel.app/"><img src="assets/btn-portfolio.svg" height="40" alt="Portfolio"></a></p>
</div>

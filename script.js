const CREDENTIALS = [
  {
    id: `aws-ai-practitioner`,
    category: `cloud-ai`,
    categoryLabel: `Cloud & AI`,
    issuer: `AWS Training & Certification`,
    title: `AWS Artificial Intelligence Practitioner Learning Plan`,
    date: `July 2026`,
    credentialId: `Completion Certificate · AWS AI Practitioner Plan`,
    signatories: `Michelle Vaz — Director, AWS Training & Certification`,
    notes: `Verified completion of the AWS AI Practitioner Learning Plan covering foundation models, Amazon Bedrock workflows, responsible AI governance, and cloud AI architecture.`,
    pdfPath: `certificates/aws-ai-learning-plan.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `AWS Training & Certification · Completion Certificate`,
    sheetBody: `Has successfully completed the AWS Artificial Intelligence Practitioner Learning Plan, demonstrating foundational proficiency in cloud AI architectures, generative AI tooling, and AWS machine learning services.`,
    sheetFooter: [`Awarded: July 19, 2026`, `Michelle Vaz · Director, AWS Training & Certification`]
  },
  {
    id: `calpoly-dxhub`,
    category: `cloud-ai`,
    categoryLabel: `Cloud & AI`,
    issuer: `Cal Poly SLO, CCC Digital Center & AWS`,
    title: `Cal Poly SLO DxHub AI Summer Camp Champion`,
    date: `July 2026`,
    credentialId: `AI Champion · XP 999,999 · 3rd Place Team`,
    signatories: `Cal Poly Digital Transformation Hub (DxHub), CCC Digital Center & AWS`,
    notes: `Awarded for completing the intensive DX Hub AI Summer Camp 2026 (LLMs, Vector Databases, Prompt Engineering, Agentic AI, AI Ethics) and placing 3rd overall for building the GWC Transcript Assistant.`,
    pdfPath: `certificates/cal-poly-ai-camp-2026.pdf`,
    type: `pdf`,
    theme: `dark-camp`,
    sheetKicker: `Achievement Unlocked · DX Hub AI Summer Camp 2026`,
    sheetBody: `AI CHAMPION — Completed Full Stack AI, LLMs, Vector Databases, Prompt Engineering, Agentic AI, and AI Ethics. Skills: AI Development · Presentations: Aced · Teamwork: Mastered · Status: Mission Accomplished.`,
    sheetFooter: [`XP: 999,999`, `Cal Poly SLO · CCC Digital Center · AWS`]
  },
  {
    id: `momntum-human-builder`,
    category: `cloud-ai`,
    categoryLabel: `Cloud & AI`,
    issuer: `MomntumAI (SpartHills Hacks 2026 Sponsor Track)`,
    title: `MomntumAI Human Builder Badge`,
    date: `October 2026`,
    credentialId: `Credential ID: R46J87JZVN`,
    signatories: `Joel Girones (Founder & CEO) · Rishav Kumar (Co-founder & CTO)`,
    notes: `Earned during SpartHills Hacks 2026 for designing and shipping SpartanFix, a real-time computer vision and campus facility reporting system under the MomntumAI Sponsor Track.`,
    pdfPath: `certificates/momntum-ai-human-builder-badge.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `MomntumAI · SpartHills Hacks 2026 Verification`,
    sheetBody: `Awarded the MomntumAI Human Builder Badge for engineering SpartanFix (SJSU Enhanced Dormitory Report System), applying AI-assisted triage and real-time reporting workflows.`,
    sheetFooter: [`Credential ID: R46J87JZVN`, `SpartHills Hacks · October 2026`]
  },
  {
    id: `braven-accelerator`,
    category: `leadership`,
    categoryLabel: `Leadership & Honors`,
    issuer: `Braven / San José State University`,
    title: `Braven Leadership & Career Accelerator`,
    date: `Summer 2026`,
    credentialId: `Certificate of Completion · Braven AI Studio Fellow`,
    signatories: `Diana Phuong (Exec. Director) · Nancy Park (Lecturer) · Shannon A. Spafford (Chief of Staff)`,
    notes: `Completed the 8-week Braven Leadership and Career Accelerator at SJSU and continued into Braven AI Studio, contributing to the California Career Passport project.`,
    pdfPath: `certificates/braven-leadership-accelerator-2026.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `Certificate of Completion · Braven Leadership & Career Accelerator`,
    sheetBody: `This certificate is awarded for the completion of the Braven Leadership and Career Accelerator (Summer 2026), demonstrating leadership execution, career design, and collaborative product delivery.`,
    sheetFooter: [`Diana Phuong · Exec. Director`, `Nancy Park · Lecturer`, `Shannon A. Spafford · Chief of Staff`]
  },
  {
    id: `dasg-scholarship`,
    category: `leadership`,
    categoryLabel: `Leadership & Honors`,
    issuer: `De Anza Student Government (DASG)`,
    title: `DASG General Scholarship Award`,
    date: `June 2026`,
    credentialId: `Top 10 Honor Scholar · De Anza Student Government`,
    signatories: `De Anza Student Government Scholarship Committee`,
    notes: `Recognized among the Top 10 Honor Scholars at De Anza College based on academic excellence (3.94 GPA in Mathematics for Transfer), campus leadership, and peer STEM mentorship.`,
    pdfPath: `certificates/dasg-general-scholarship-2026.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `De Anza Student Government · Academic Honor Award`,
    sheetBody: `Awarded the DASG General Scholarship in recognition of Top 10 Honor Scholar standing, academic distinction in Mathematics, and measurable service to the De Anza College student community.`,
    sheetFooter: [`June 2026 · Top 10 Honor Scholar`, `De Anza Student Government`]
  },
  {
    id: `deanza-icc-leadership`,
    category: `leadership`,
    categoryLabel: `Leadership & Honors`,
    issuer: `De Anza College ICC`,
    title: `De Anza College ICC Leadership Award / Certificate of Contribution`,
    date: `2025–2026`,
    credentialId: `Certificate of Contribution · Math Club Co-President`,
    signatories: `De Anza College Office of Student Life & Inter Club Council`,
    notes: `Honored for serving as Co-President of the ~600-member De Anza Math Club, directing annual competitions, Transfer Panels, Career Talks with Professors, and the 3-week "Calculus BOOM" lecture series.`,
    pdfPath: `certificates/de-anza-leadership-contribution.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `De Anza College · Certificate of Leadership Contribution`,
    sheetBody: `In recognition of outstanding student leadership and organizational service as Co-President of the De Anza Math Club (~600 members), expanding mathematical literacy and academic transfer readiness.`,
    sheetFooter: [`2025–2026 Academic Term`, `De Anza College Student Leadership`]
  },
  {
    id: `mesa-math-tutor`,
    category: `teaching`,
    categoryLabel: `Teaching & STEM`,
    issuer: `De Anza College MESA / MPS & Veteran Resources`,
    title: `MESA Mathematics Tutor Certificate of Recognition`,
    date: `2025–2026`,
    credentialId: `MESA / Student Success Center Recognition`,
    signatories: `Dr. Yvette Campbell · De Anza College MESA & Math Performance Success`,
    notes: `Recognized for tutoring low-income, first-generation, and veteran STEM students (75%+ grade improvement rate), supporting 200+ STEM conference attendees, and leading 2 data science workshops.`,
    pdfPath: `certificates/de-anza-mesa-math-tutor.pdf`,
    type: `pdf`,
    theme: `paper`,
    sheetKicker: `De Anza College MESA & Student Success Center · Recognition`,
    sheetBody: `Awarded in recognition of dedicated mathematics tutoring and STEM mentorship across MESA, MPS, and Veteran Resources programs, driving 75%+ student grade improvements and data science outreach.`,
    sheetFooter: [`Sept 2025 – June 2026`, `MESA / Student Success Center`]
  }
];
    const REPOS = {
      gwc: {
        kicker: `Cloud & AI Engineering · 3rd Place DxHub`,
        title: `GWC Transcript Assistant`,
        repoPath: `github.com/KhoaChristian/gwc-transcript-assistant`,
        cloneCmd: `git clone https://github.com/KhoaChristian/gwc-transcript-assistant.git`,
        summary: `Serverless AWS articulation pipeline built with AWS Step Functions, Lambda, Bedrock Data Automation, Aurora PostgreSQL, DynamoDB, and AI Agent Kiro.`,
        modules: [
          `ingest-lambda/ — S3 multipart transcript upload & 10+ page parser`,
          `bedrock-extract/ — Bedrock Data Automation & Aurora PostgreSQL schema mapping`,
          `catalog-matcher/ — Step Functions orchestrator querying 100+ page DynamoDB catalog`,
          `review-ui/ — Human-in-the-loop articulation verification interface (<1 min/record)`
        ]
      },
      spartanfix: {
        kicker: `Computer Vision & Full-Stack · SpartHill Hacks 2026`,
        title: `SpartanFix: AI Campus Infrastructure`,
        repoPath: `github.com/KhoaChristian/spartanfix`,
        cloneCmd: `git clone https://github.com/KhoaChristian/spartanfix.git`,
        summary: `Real-time dormitory and facility issue reporting platform utilizing YOLO object detection, Next.js, and Supabase to compress intake time from 10 minutes to 1 minute.`,
        modules: [
          `vision-detector/ — YOLO object detection service for appliance & facility faults`,
          `web-app/ — Next.js resident intake and dynamic maintenance tracking dashboard`,
          `db-schema/ — Supabase & SQLite persistence for ticket dispatch and SLA monitoring`
        ]
      },
      carpricing: {
        kicker: `Quantitative Data Analysis · SQL & Python`,
        title: `Car Pricing & Macroeconomic Trend Analysis`,
        repoPath: `github.com/KhoaChristian/car-pricing-macro-analysis`,
        cloneCmd: `git clone https://github.com/KhoaChristian/car-pricing-macro-analysis.git`,
        summary: `Quantitative evaluation of 10 major automotive brands and 50+ models benchmarked against inflation and macroeconomic depreciation indicators.`,
        modules: [
          `sql-cleaning/ — SQL normalization queries transforming raw Excel pricing tables`,
          `macro-analysis.ipynb — Pandas, NumPy & Matplotlib depreciation and value scoring`,
          `charts/ — Consumer value vs. macroeconomic inflation sensitivity outputs`
        ]
      }
    };

    const CONTACTS = {
      github: {
        kicker: `Source Code & Repositories`,
        title: `GitHub · KhoaChristian`,
        handle: `github.com/KhoaChristian`,
        detail: `Explore serverless AWS pipelines, Next.js & YOLO computer vision builds, and SQL/Python quantitative notebooks.`,
        copyLabel: `Copy GitHub URL`
      },
      linkedin: {
        kicker: `Professional Network`,
        title: `LinkedIn · Minh Khoa Pham`,
        handle: `linkedin.com/in/PMKhoa05`,
        detail: `Connect for 2027 Data Science, Data Analytics, AI Development, and Software Engineering internships.`,
        copyLabel: `Copy LinkedIn URL`
      },
      email: {
        kicker: `Direct Contact · San Jose, CA`,
        title: `Email & Phone`,
        handle: `minhkhoa3103@gmail.com`,
        secondary: `(408) 360-7158`,
        detail: `Available for Summer 2027 internships and research collaborations in Data Science, AI, and Software Engineering.`,
        copyLabel: `Copy Email Address`
      }
    };

    let activeCredFilter = `all`;
    let activeCredSearch = ``;
    let activeDocPath = ``;
    let isDocExpanded = false;
    let impactChartInstance = null;

    function showToast(message) {
      const toast = document.getElementById(`toast`);
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add(`is-visible`);
      window.clearTimeout(showToast._timer);
      showToast._timer = window.setTimeout(function () {
        toast.classList.remove(`is-visible`);
      }, 2400);
    }

    function copyTextValue(value, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          showToast((label || `Copied`) + `: ` + value);
        }).catch(function () {
          showToast(value + ` (ready to copy)`);
        });
      } else {
        showToast(value);
      }
    }

    function filterProjects(category, btnEl) {
      const cards = document.querySelectorAll(`.project-card`);
      cards.forEach(function (card) {
        const cat = card.getAttribute(`data-project-cat`);
        if (category === `all` || cat === category) {
          card.classList.remove(`is-hidden`);
        } else {
          card.classList.add(`is-hidden`);
        }
      });
      if (btnEl && btnEl.parentElement) {
        const siblings = btnEl.parentElement.querySelectorAll(`.filter-btn`);
        siblings.forEach(function (b) { b.classList.remove(`is-active`); });
        btnEl.classList.add(`is-active`);
      }
    }

    function renderCredentials() {
      const grid = document.getElementById(`credentials-grid`);
      const emptyEl = document.getElementById(`cred-empty`);
      if (!grid || !emptyEl) return;

      const existingCards = grid.querySelectorAll(`.cred-card`);
      existingCards.forEach(function (el) { el.remove(); });

      const query = activeCredSearch.trim().toLowerCase();
      let visibleCount = 0;

      CREDENTIALS.forEach(function (cred) {
        const matchesCategory = activeCredFilter === `all` || cred.category === activeCredFilter;
        const haystack = (cred.issuer + ` ` + cred.title + ` ` + cred.credentialId + ` ` + cred.notes).toLowerCase();
        const matchesQuery = !query || haystack.indexOf(query) !== -1;

        if (!matchesCategory || !matchesQuery) return;
        visibleCount++;

        const card = document.createElement(`button`);
        card.type = `button`;
        card.className = `panel cred-card`;
        card.setAttribute(`onclick`, `openCertModal('` + cred.id + `')`);

        const topDiv = document.createElement(`div`);
        const issuerP = document.createElement(`p`);
        issuerP.className = `cred-issuer`;
        issuerP.textContent = cred.issuer;

        const titleH = document.createElement(`h3`);
        titleH.className = `cred-title`;
        titleH.textContent = cred.title;

        const metaP = document.createElement(`p`);
        metaP.className = `cred-meta`;
        metaP.textContent = cred.date + ` · ` + cred.credentialId;

        topDiv.appendChild(issuerP);
        topDiv.appendChild(titleH);
        topDiv.appendChild(metaP);

        const footerDiv = document.createElement(`div`);
        footerDiv.className = `cred-footer`;

        const badge = document.createElement(`span`);
        badge.className = `status-chip` + (cred.category === `cloud-ai` ? ` is-cyan` : cred.category === `leadership` ? ` is-amber` : ``);
        badge.textContent = cred.categoryLabel;

        const actionSpan = document.createElement(`span`);
        actionSpan.style.fontFamily = `var(--font-label)`;
        actionSpan.style.fontSize = `var(--label-size)`;
        actionSpan.style.color = `var(--primary)`;
        actionSpan.textContent = `View To Certificates →`;

        footerDiv.appendChild(badge);
        footerDiv.appendChild(actionSpan);

        card.appendChild(topDiv);
        card.appendChild(footerDiv);
        grid.insertBefore(card, emptyEl);
      });

      if (visibleCount === 0) {
        emptyEl.classList.add(`is-visible`);
      } else {
        emptyEl.classList.remove(`is-visible`);
      }
    }

    function filterCredentials(category, btnEl) {
      activeCredFilter = category;
      if (btnEl && btnEl.parentElement) {
        const siblings = btnEl.parentElement.querySelectorAll(`.filter-btn`);
        siblings.forEach(function (b) { b.classList.remove(`is-active`); });
        btnEl.classList.add(`is-active`);
      }
      renderCredentials();
    }

    function searchCredentials(val) {
      activeCredSearch = val || ``;
      renderCredentials();
    }

    function resetCredentialFilters() {
      activeCredFilter = `all`;
      activeCredSearch = ``;
      const input = document.getElementById(`cred-search`);
      if (input) input.value = ``;
      const section = document.getElementById(`credentials`);
      if (section) {
        const btns = section.querySelectorAll(`.filter-btn`);
        btns.forEach(function (b, i) {
          if (i === 0) b.classList.add(`is-active`);
          else b.classList.remove(`is-active`);
        });
      }
      renderCredentials();
    }

    function openCertModal(credId) {
      const cred = CREDENTIALS.find(function (c) { return c.id === credId; });
      if (!cred) return;

      isDocExpanded = false;
      activeDocPath = cred.pdfPath;

      const split = document.getElementById(`cert-modal-split`);
      if (split) split.classList.remove(`is-expanded`);

      const toggleBtn = document.getElementById(`toggle-doc-btn`);
      if (toggleBtn) toggleBtn.querySelector(`span`).textContent = `View / Open Original Document`;

      const issuerEl = document.getElementById(`cert-modal-issuer`);
      const titleEl = document.getElementById(`cert-modal-title`);
      const dateEl = document.getElementById(`cert-meta-date`);
      const idEl = document.getElementById(`cert-meta-id`);
      const notesEl = document.getElementById(`cert-meta-notes`);
      const sigEl = document.getElementById(`cert-meta-signatories`);
      const fileEl = document.getElementById(`cert-doc-filename`);
      const slotEl = document.getElementById(`cert-embed-slot`);
      const sheetEl = document.getElementById(`cert-doc-sheet`);

      if (issuerEl) issuerEl.textContent = cred.issuer;
      if (titleEl) titleEl.textContent = cred.title;
      if (dateEl) dateEl.textContent = cred.date;
      if (idEl) idEl.textContent = cred.credentialId;
      if (notesEl) notesEl.textContent = cred.notes;
      if (sigEl) sigEl.textContent = cred.signatories;
      if (fileEl) fileEl.textContent = `Document Preview · ` + cred.pdfPath.split(`/`).pop();
      if (slotEl) slotEl.textContent = `Deployment Embed Slot: ` + cred.pdfPath;

      // Inside openCertModal(credId):
      if (sheetEl) {
        sheetEl.innerHTML = `
          <embed 
            src="${cred.pdfPath}" 
            type="application/pdf" 
            width="100%" 
            height="520px" 
            style="border-radius: var(--radius-md); border: 1px solid var(--outline-variant); background: #ffffff;"
          />
        `;
      }

      const modal = document.getElementById(`cert-modal`);
      if (modal) modal.classList.add(`is-open`);
    }

    function toggleExpandedDocView() {
      const split = document.getElementById(`cert-modal-split`);
      const toggleBtn = document.getElementById(`toggle-doc-btn`);
      if (!split || !toggleBtn) return;

      isDocExpanded = !isDocExpanded;
      if (isDocExpanded) {
        split.classList.add(`is-expanded`);
        toggleBtn.querySelector(`span`).textContent = `Show Metadata Split View`;
        showToast(`Opened full document sheet view (` + activeDocPath + `)`);
      } else {
        split.classList.remove(`is-expanded`);
        toggleBtn.querySelector(`span`).textContent = `View / Open Original Document`;
      }
    }

    function copyCurrentDocPath() {
      if (activeDocPath) {
        copyTextValue(activeDocPath, `Copied document path`);
      }
    }

    function openContactModal(key) {
      const info = CONTACTS[key];
      if (!info) return;

      const kickerEl = document.getElementById(`action-modal-kicker`);
      const titleEl = document.getElementById(`action-modal-title`);
      const bodyEl = document.getElementById(`action-modal-body`);
      if (!kickerEl || !titleEl || !bodyEl) return;

      kickerEl.textContent = info.kicker;
      titleEl.textContent = info.title;
      bodyEl.innerHTML = ``;

      const desc = document.createElement(`p`);
      desc.style.margin = `0`;
      desc.style.color = `var(--on-surface-variant)`;
      desc.textContent = info.detail;

      const well = document.createElement(`div`);
      well.className = `meta-row`;
      well.style.display = `grid`;
      well.style.gap = `var(--space-xs)`;

      const lbl = document.createElement(`p`);
      lbl.className = `data-label`;
      lbl.textContent = key === `email` ? `Primary Email & Phone` : `Profile Destination`;

      const val = document.createElement(`code`);
      val.style.fontFamily = `var(--font-label)`;
      val.style.color = `var(--primary)`;
      val.style.fontSize = `1rem`;
      val.textContent = info.handle;

      well.appendChild(lbl);
      well.appendChild(val);

      if (info.secondary) {
        const sec = document.createElement(`code`);
        sec.style.fontFamily = `var(--font-label)`;
        sec.style.color = `var(--on-surface)`;
        sec.textContent = info.secondary;
        well.appendChild(sec);
      }

      const actions = document.createElement(`div`);
      actions.style.display = `flex`;
      actions.style.flexWrap = `wrap`;
      actions.style.gap = `var(--space-sm)`;

      const copyBtn = document.createElement(`button`);
      copyBtn.type = `button`;
      copyBtn.className = `btn btn-primary`;
      copyBtn.textContent = info.copyLabel;
      copyBtn.onclick = function () {
        copyTextValue(info.handle, `Copied`);
      };
      actions.appendChild(copyBtn);

      if (info.secondary) {
        const copyPhoneBtn = document.createElement(`button`);
        copyPhoneBtn.type = `button`;
        copyPhoneBtn.className = `btn`;
        copyPhoneBtn.textContent = `Copy Phone`;
        copyPhoneBtn.onclick = function () {
          copyTextValue(info.secondary, `Copied phone`);
        };
        actions.appendChild(copyPhoneBtn);
      }

      bodyEl.appendChild(desc);
      bodyEl.appendChild(well);
      bodyEl.appendChild(actions);

      const modal = document.getElementById(`action-modal`);
      if (modal) modal.classList.add(`is-open`);
    }

    function openRepoModal(repoKey) {
      const repo = REPOS[repoKey];
      if (!repo) return;

      const kickerEl = document.getElementById(`action-modal-kicker`);
      const titleEl = document.getElementById(`action-modal-title`);
      const bodyEl = document.getElementById(`action-modal-body`);
      if (!kickerEl || !titleEl || !bodyEl) return;

      kickerEl.textContent = repo.kicker;
      titleEl.textContent = repo.title;
      bodyEl.innerHTML = ``;

      const desc = document.createElement(`p`);
      desc.style.margin = `0`;
      desc.style.color = `var(--on-surface-variant)`;
      desc.textContent = repo.summary;

      const well = document.createElement(`div`);
      well.className = `meta-row`;
      well.innerHTML = `<p class="data-label">Repository Address</p>`;
      const pathCode = document.createElement(`code`);
      pathCode.style.fontFamily = `var(--font-label)`;
      pathCode.style.color = `var(--primary)`;
      pathCode.textContent = repo.repoPath;
      well.appendChild(pathCode);

      const modBox = document.createElement(`div`);
      modBox.className = `meta-row`;
      modBox.innerHTML = `<p class="data-label" style="margin-bottom: var(--space-xs);">Architecture &amp; Modules</p>`;
      const ul = document.createElement(`ul`);
      ul.className = `project-bullets`;
      repo.modules.forEach(function (m) {
        const li = document.createElement(`li`);
        li.style.fontFamily = `var(--font-label)`;
        li.style.fontSize = `0.8125rem`;
        li.textContent = m;
        ul.appendChild(li);
      });
      modBox.appendChild(ul);

      const actions = document.createElement(`div`);
      actions.style.display = `flex`;
      actions.style.flexWrap = `wrap`;
      actions.style.gap = `var(--space-sm)`;

      const copyPathBtn = document.createElement(`button`);
      copyPathBtn.type = `button`;
      copyPathBtn.className = `btn btn-primary`;
      copyPathBtn.textContent = `Copy Repo Path`;
      copyPathBtn.onclick = function () {
        copyTextValue(repo.repoPath, `Copied repo`);
      };

      const copyCloneBtn = document.createElement(`button`);
      copyCloneBtn.type = `button`;
      copyCloneBtn.className = `btn`;
      copyCloneBtn.textContent = `Copy Git Clone`;
      copyCloneBtn.onclick = function () {
        copyTextValue(repo.cloneCmd, `Copied git clone`);
      };

      actions.appendChild(copyPathBtn);
      actions.appendChild(copyCloneBtn);

      bodyEl.appendChild(desc);
      bodyEl.appendChild(well);
      bodyEl.appendChild(modBox);
      bodyEl.appendChild(actions);

      const modal = document.getElementById(`action-modal`);
      if (modal) modal.classList.add(`is-open`);
    }

    function openPipelineDemoModal() {
      const kickerEl = document.getElementById(`action-modal-kicker`);
      const titleEl = document.getElementById(`action-modal-title`);
      const bodyEl = document.getElementById(`action-modal-body`);
      if (!kickerEl || !titleEl || !bodyEl) return;

      kickerEl.textContent = `Interactive Architecture Simulation · GWC Transcript Assistant`;
      titleEl.textContent = `Serverless AWS Articulation Pipeline`;
      bodyEl.innerHTML = `
        <p style="margin: 0; color: var(--on-surface-variant);">
          Step through the automated workflow built with AI Agent Kiro that compressed manual articulation from ~2 weeks across 200 applications to under 1 minute per record ($12,833–$13,000 savings).
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm);" role="group" aria-label="Pipeline stages">
          <button type="button" class="filter-btn is-active" onclick="selectDemoStage(0, this)">1. Ingest</button>
          <button type="button" class="filter-btn" onclick="selectDemoStage(1, this)">2. Extract</button>
          <button type="button" class="filter-btn" onclick="selectDemoStage(2, this)">3. Match</button>
          <button type="button" class="filter-btn" onclick="selectDemoStage(3, this)">4. HITL Review</button>
        </div>
        <div id="demo-stage-output" class="meta-row"></div>
      `;
      selectDemoStage(0, null);
      const modal = document.getElementById(`action-modal`);
      if (modal) modal.classList.add(`is-open`);
    }

    const DEMO_STAGES = [
      {
        title: `Stage 1 · AWS Lambda & Amazon S3 Ingestion`,
        detail: `Accepts 10+ page multi-transcript PDFs, normalizes document streams, and stages encrypted payloads in Amazon S3 buckets to trigger asynchronous processing.`
      },
      {
        title: `Stage 2 · Bedrock Data Automation & Aurora PostgreSQL`,
        detail: `Extracts course codes, credit hours, and grades from unstructured transcripts into normalized relational tables inside Amazon Aurora PostgreSQL.`
      },
      {
        title: `Stage 3 · AWS Step Functions & Amazon DynamoDB`,
        detail: `Orchestrates parallel matching workflows against 100+ page institution course catalogs indexed in Amazon DynamoDB for sub-minute equivalency lookup.`
      },
      {
        title: `Stage 4 · Human-in-the-Loop Verification UI`,
        detail: `Presents AI-articulated course equivalencies with confidence flags to academic evaluators within 1 minute, delivering 12x faster throughput across 200 applications.`
      }
    ];

    function selectDemoStage(idx, btnEl) {
      const out = document.getElementById(`demo-stage-output`);
      const stage = DEMO_STAGES[idx];
      if (out && stage) {
        out.innerHTML = ``;
        const lbl = document.createElement(`p`);
        lbl.className = `data-label`;
        lbl.textContent = stage.title;
        const p = document.createElement(`p`);
        p.style.margin = `var(--space-xs) 0 0 0`;
        p.style.color = `var(--on-surface)`;
        p.textContent = stage.detail;
        out.appendChild(lbl);
        out.appendChild(p);
      }
      if (btnEl && btnEl.parentElement) {
        btnEl.parentElement.querySelectorAll(`.filter-btn`).forEach(function (b) {
          b.classList.remove(`is-active`);
        });
        btnEl.classList.add(`is-active`);
      }
    }

    function closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.remove(`is-open`);
    }

    function handleBackdropClick(event, modalId) {
      if (event && event.target && event.target.id === modalId) {
        closeModal(modalId);
      }
    }

    function renderImpactChart(mode) {
      const canvas = document.getElementById(`impactChart`);
      if (!canvas || typeof Chart === `undefined`) return;

      if (impactChartInstance) {
        impactChartInstance.destroy();
        impactChartInstance = null;
      }

      const styles = getComputedStyle(document.documentElement);
      const cyan = styles.getPropertyValue(`--data-1`).trim() || `#63c7d6`;
      const sage = styles.getPropertyValue(`--data-2`).trim() || `#87d69b`;
      const context = styles.getPropertyValue(`--data-context`).trim() || `#415861`;
      const textMuted = styles.getPropertyValue(`--on-surface-variant`).trim() || `#9ab0ba`;
      const gridColor = styles.getPropertyValue(`--outline-variant`).trim() || `#1f3038`;

      const config = mode === `speedup`
        ? {
            type: `bar`,
            data: {
              labels: [`GWC Transcript Audit (min/record)`, `SpartanFix Dorm Report (min/ticket)`],
              datasets: [
                {
                  label: `Manual Baseline (min)`,
                  data: [12, 10],
                  backgroundColor: context,
                  borderRadius: 4
                },
                {
                  label: `AI Automated Pipeline (min)`,
                  data: [1, 1],
                  backgroundColor: cyan,
                  borderRadius: 4
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { labels: { color: textMuted } }
              },
              scales: {
                x: { ticks: { color: textMuted }, grid: { color: gridColor } },
                y: {
                  beginAtZero: true,
                  title: { display: true, text: `Minutes per Record`, color: textMuted },
                  ticks: { color: textMuted },
                  grid: { color: gridColor }
                }
              }
            }
          }
        : {
            type: `bar`,
            data: {
              labels: [
                `Math Club Community`,
                `STEM Conference Reach`,
                `Transcript Apps Benchmarked`,
                `Car Models Evaluated`
              ],
              datasets: [
                {
                  label: `Verified Cohort / Dataset Count`,
                  data: [600, 200, 200, 50],
                  backgroundColor: [cyan, sage, cyan, sage],
                  borderRadius: 4
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { labels: { color: textMuted } }
              },
              scales: {
                x: { ticks: { color: textMuted }, grid: { color: gridColor } },
                y: {
                  beginAtZero: true,
                  title: { display: true, text: `Count (Members / Records / Models)`, color: textMuted },
                  ticks: { color: textMuted },
                  grid: { color: gridColor }
                }
              }
            }
          };

      impactChartInstance = new Chart(canvas, config);
    }

    function switchImpactChart(mode, btnEl) {
      if (btnEl && btnEl.parentElement) {
        btnEl.parentElement.querySelectorAll(`.filter-btn`).forEach(function (b) {
          b.classList.remove(`is-active`);
        });
        btnEl.classList.add(`is-active`);
      }
      renderImpactChart(mode);
    }

    document.addEventListener(`keydown`, function (e) {
      if (e.key === `Escape`) {
        closeModal(`cert-modal`);
        closeModal(`action-modal`);
      }
    });

    document.addEventListener(`DOMContentLoaded`, function () {
      renderCredentials();
      renderImpactChart(`speedup`);
      if (window.lucide && typeof window.lucide.createIcons === `function`) {
        window.lucide.createIcons();
      }
    });

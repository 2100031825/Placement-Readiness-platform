const SKILL_CATEGORIES = {
  "Core CS": ["DSA", "OOP", "DBMS", "OS", "Networks"],
  Languages: [
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "C",
    "C++",
    "C#",
    "Go"
  ],
  Web: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
  Data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
  "Cloud / DevOps": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
  Testing: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"]
};

function buildSkillRegex(skill) {
  if (skill === "C") {
    return /\bC\b/i;
  }
  if (skill === "C++") {
    return /\bC\+\+\b/i;
  }
  if (skill === "C#") {
    return /\bC#\b/i;
  }
  if (skill === "Next.js") {
    return /next\.js/i;
  }
  if (skill === "CI/CD") {
    return /ci[\/ ]?cd/i;
  }
  return new RegExp(`\\b${skill.replace(".", "\\.")}\\b`, "i");
}

export function extractSkills(jdText) {
  const text = jdText || "";
  const categories = {};
  let any = false;

  Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
    const found = [];
    skills.forEach((skill) => {
      const regex = buildSkillRegex(skill);
      if (regex.test(text)) {
        found.push(skill);
      }
    });
    if (found.length > 0) {
      categories[category] = found;
      any = true;
    }
  });

  if (!any) {
    categories.General = ["General fresher stack"];
  }

  return categories;
}

export function computeReadinessScore({
  categories,
  company,
  role,
  jdText
}) {
  let score = 35;

  const detectedCategoryCount = Object.keys(categories).filter(
    (key) => key !== "General"
  ).length;
  score += Math.min(detectedCategoryCount, 6) * 5;

  if (company && company.trim().length > 0) {
    score += 10;
  }
  if (role && role.trim().length > 0) {
    score += 10;
  }
  if (jdText && jdText.length > 800) {
    score += 10;
  }

  return Math.min(score, 100);
}

export function buildChecklist(categories) {
  const hasCore = !!categories["Core CS"];
  const hasDSA = categories["Core CS"]?.includes("DSA");
  const hasWeb = !!categories.Web;
  const hasData = !!categories.Data;
  const hasCloud = !!categories["Cloud / DevOps"];
  const hasTesting = !!categories.Testing;

  return {
    round1: [
      "Revisit quantitative aptitude and logical reasoning basics.",
      "Review core CS fundamentals at a high level.",
      "Prepare a concise self-introduction.",
      "Ensure resume is up to date and consistent.",
      "Set up a quiet, reliable interview environment."
    ],
    round2: [
      hasDSA ? "Practice arrays, strings, and hashing problems." : "Review time and space complexity basics.",
      hasDSA ? "Solve 2–3 DP problems focused on patterns." : "Review common DSA patterns (two pointers, sliding window).",
      hasCore ? "Revise OOP principles with examples from your projects." : "Revise one core CS subject you are comfortable with.",
      hasCore && categories["Core CS"]?.includes("DBMS")
        ? "Review SQL joins, normalization, and transactions."
        : "Prepare to explain how you design and use data.",
      hasCore && categories["Core CS"]?.includes("OS")
        ? "Brush up on OS concepts: processes, threads, scheduling."
        : "Prepare 2–3 examples of how you debug issues in code."
    ],
    round3: [
      "Prepare a 2–3 minute walkthrough for each major project.",
      hasWeb ? "Be ready to explain your frontend stack and state management choices." : "Be ready to explain your main technology stack choices.",
      hasData ? "Prepare examples of how you model data and write queries." : "Prepare examples of how you handle data flow in your projects.",
      hasCloud ? "Review how you deploy and monitor applications in the cloud." : "Be ready to explain how you deploy and run your projects.",
      hasTesting
        ? "Prepare to describe your testing strategy and tools you have used."
        : "Prepare to explain how you verify your code works correctly.",
      "List 3–4 failures or bugs you fixed and what you learned."
    ],
    round4: [
      "Reflect on why you want this role and this company.",
      "Prepare 3–4 examples using the STAR method (Situation, Task, Action, Result).",
      "Be ready to discuss strengths, weaknesses, and recent learnings.",
      "Prepare thoughtful questions about the team, work, and expectations.",
      "Review your online presence (LinkedIn, GitHub) for consistency.",
      "Plan how you will talk about handling feedback and conflict."
    ]
  };
}

export function buildPlan(categories) {
  const hasWeb = !!categories.Web;
  const hasData = !!categories.Data;
  const hasDSA = categories["Core CS"]?.includes("DSA");

  return [
    {
      day: "Day 1",
      focus: "Basics + Core CS",
      items: [
        "Review basic programming concepts and syntax in your primary language.",
        "Revisit core CS topics: OOP, DBMS, OS, and Networks at a high level.",
        ...(hasData ? ["Skim SQL basics: SELECT, JOIN, GROUP BY."] : [])
      ]
    },
    {
      day: "Day 2",
      focus: "Core CS deepening",
      items: [
        "Pick 2 core CS subjects from the JD and revise them more deeply.",
        "Write short notes or flashcards for key definitions and trade-offs.",
        ...(hasData ? ["Practice writing 5–10 SQL queries from sample schemas."] : [])
      ]
    },
    {
      day: "Day 3",
      focus: "DSA + coding practice",
      items: [
        hasDSA
          ? "Solve 4–6 DSA problems (arrays, strings, hashing)."
          : "Solve 3–4 implementation problems on your preferred platform.",
        "Time-box problems and reflect on patterns rather than just answers."
      ]
    },
    {
      day: "Day 4",
      focus: "Patterns and stack",
      items: [
        hasDSA
          ? "Practice 2–3 problems on advanced patterns (DP / graphs) if they appear in the JD."
          : "Review common problem-solving patterns you find challenging.",
        hasWeb
          ? "Revise React/Frontend concepts used in the JD (state, props, hooks, routing)."
          : "Revise the primary framework or runtime used in your projects."
      ]
    },
    {
      day: "Day 5",
      focus: "Projects + resume alignment",
      items: [
        "Align each JD requirement with one example from your projects.",
        "Update your resume bullets to highlight measurable impact where possible.",
        hasWeb
          ? "Ensure your frontend projects are deployed and easy to demo."
          : "Ensure at least one key project is ready to demo end-to-end."
      ]
    },
    {
      day: "Day 6",
      focus: "Mock interview questions",
      items: [
        "Practice answering 8–10 likely technical questions out loud.",
        "Record or time-box at least one mock interview session.",
        "Prepare 3–4 thoughtful questions to ask the interviewer."
      ]
    },
    {
      day: "Day 7",
      focus: "Revision + weak areas",
      items: [
        "Review mistakes from the week and note recurring patterns.",
        "Light revision of formulas, definitions, and key APIs.",
        "Sleep well and avoid last-minute heavy preparation."
      ]
    }
  ];
}

export function generateQuestions(categories) {
  const questions = [];

  const push = (q) => {
    if (questions.length < 10) {
      questions.push(q);
    }
  };

  const has = (cat, skill) => categories[cat]?.includes(skill);

  if (categories.Data?.includes("SQL")) {
    push("Explain indexing in SQL and when it helps. Give an example query.");
    push("What is the difference between INNER JOIN and LEFT JOIN?");
  }

  if (categories.Web?.includes("React")) {
    push("How do you manage state in React across a medium-sized app?");
    push("Explain the difference between controlled and uncontrolled components.");
  }

  if (categories.Web?.includes("Next.js")) {
    push("Compare server-side rendering and static site generation in Next.js.");
  }

  if (categories.Web?.includes("Node.js") || categories.Web?.includes("Express")) {
    push("How would you design a simple REST API for a todo list?");
  }

  if (categories["Core CS"]?.includes("DSA")) {
    push("How would you optimize search in sorted data beyond linear scan?");
    push("Explain the trade-offs between arrays, linked lists, and hash maps.");
  }

  if (categories["Core CS"]?.includes("OOP")) {
    push("Explain inheritance vs composition with examples from your projects.");
  }

  if (categories["Core CS"]?.includes("DBMS")) {
    push("What is normalization, and why is it important in database design?");
  }

  if (categories["Cloud / DevOps"]) {
    push("Describe how you would deploy a simple web service using cloud resources.");
  }

  if (categories.Testing) {
    push("How do you design test cases for a new feature before implementation?");
  }

  if (questions.length < 10) {
    push("Walk me through one of your projects end-to-end, focusing on design choices.");
    push("Describe a time you debugged a difficult issue. How did you approach it?");
    push("If you had one extra week before joining, what would you prepare and why?");
  }

  return questions.slice(0, 10);
}

const STORAGE_KEY = "placement-readiness-history-v1";

function inferIndustry(company, jdText) {
  const name = (company || "").toLowerCase();
  const text = (jdText || "").toLowerCase();

  if (name.includes("bank") || text.includes("banking") || text.includes("fintech")) {
    return "Financial Services / FinTech";
  }
  if (text.includes("e-commerce") || text.includes("retail")) {
    return "E-commerce / Retail";
  }
  if (text.includes("edtech") || text.includes("education")) {
    return "Education / EdTech";
  }
  if (text.includes("health") || text.includes("medic")) {
    return "Healthcare / HealthTech";
  }
  return "Technology Services";
}

function inferSizeCategory(company) {
  if (!company) return "Startup (<200)";
  const knownEnterprise = [
    "amazon",
    "google",
    "microsoft",
    "meta",
    "facebook",
    "infosys",
    "tcs",
    "tata consultancy services",
    "accenture",
    "wipro",
    "capgemini",
    "ibm",
    "oracle"
  ];
  const name = company.toLowerCase();
  if (knownEnterprise.some((c) => name.includes(c))) {
    return "Enterprise (2000+)";
  }
  return "Startup (<200)";
}

export function buildCompanyIntel({ company, jdText, categories }) {
  if (!company || !company.trim()) return null;

  const industry = inferIndustry(company, jdText);
  const sizeCategory = inferSizeCategory(company);
  const isEnterprise = sizeCategory.startsWith("Enterprise");
  const typicalHiringFocus = isEnterprise
    ? "Structured assessments focused on DSA, core CS fundamentals, and consistency across multiple rounds."
    : "Practical problem solving, ability to work with the stack in production, and clear communication around trade-offs.";

  const hasDSA = categories["Core CS"]?.includes("DSA");
  const hasWeb = !!categories.Web;
  const hasReactOrNode =
    categories.Web?.includes("React") || categories.Web?.includes("Node.js");

  const rounds = [];

  if (isEnterprise && hasDSA) {
    rounds.push({
      title: "Round 1: Online Test (DSA + Aptitude)",
      why: "Screens for fundamentals and problem-solving speed at scale."
    });
    rounds.push({
      title: "Round 2: Technical (DSA + Core CS)",
      why: "Validates depth in data structures, algorithms, and core subjects."
    });
    rounds.push({
      title: "Round 3: Tech + Projects",
      why: "Connects your project experience to real systems and constraints."
    });
    rounds.push({
      title: "Round 4: HR / Behavioral",
      why: "Assesses long-term fit, communication, and alignment with company values."
    });
  } else if (!isEnterprise && hasReactOrNode) {
    rounds.push({
      title: "Round 1: Practical Coding",
      why: "Checks how you translate requirements into working code with the stack."
    });
    rounds.push({
      title: "Round 2: System / Architecture Discussion",
      why: "Explores how you structure features, data flow, and trade-offs."
    });
    rounds.push({
      title: "Round 3: Culture & Collaboration",
      why: "Ensures you can work well with a small, fast-moving team."
    });
  } else if (isEnterprise) {
    rounds.push({
      title: "Round 1: Online Assessment",
      why: "Filters candidates using objective questions on CS and aptitude."
    });
    rounds.push({
      title: "Round 2: Technical Deep Dive",
      why: "Validates your understanding of core topics and problem solving."
    });
    rounds.push({
      title: "Round 3: Projects & Design",
      why: "Looks at how you apply concepts in real or academic projects."
    });
    rounds.push({
      title: "Round 4: HR",
      why: "Checks communication, motivation, and relocation/compensation fit."
    });
  } else {
    rounds.push({
      title: "Round 1: Hands-on Coding",
      why: "Quickly checks if you can build and debug in their stack."
    });
    rounds.push({
      title: "Round 2: Technical Conversation",
      why: "Examines design decisions, ownership, and technical judgment."
    });
    rounds.push({
      title: "Round 3: Founder / Culture Fit",
      why: "Aligns expectations around pace, ownership, and growth."
    });
  }

  return {
    company: company.trim(),
    industry,
    sizeCategory,
    typicalHiringFocus,
    rounds
  };
}

export function loadHistory() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // ignore
  }
}

export function addHistoryEntry(entry) {
  const current = loadHistory();
  const next = [entry, ...current];
  saveHistory(next);
  return next;
}

export function updateHistoryEntry(updated) {
  const current = loadHistory();
  const next = current.map((item) => (item.id === updated.id ? updated : item));
  saveHistory(next);
  return next;
}


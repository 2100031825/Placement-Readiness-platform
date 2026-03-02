import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  extractSkills,
  computeReadinessScore,
  buildChecklist,
  buildPlan,
  generateQuestions,
  loadHistory,
  addHistoryEntry,
  updateHistoryEntry,
  buildCompanyIntel
} from "../lib/jdAnalysis";

function Assessments() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jdText, setJdText] = useState("");
  const [history, setHistory] = useState([]);
  const [current, setCurrent] = useState(null);
  const [computedScore, setComputedScore] = useState(null);

  useEffect(() => {
    const h = loadHistory();
    setHistory(h);
    if (h.length > 0 && !current) {
      const entry = h[0];
      const base =
        typeof entry.baseReadinessScore === "number"
          ? entry.baseReadinessScore
          : entry.readinessScore;
      const skillConfidenceMap =
        entry.skillConfidenceMap ||
        Object.values(entry.extractedSkills || {}).flat().reduce((acc, skill) => {
          acc[skill] = "practice";
          return acc;
        }, {});

      const adjusted = computeAdjustedScore(base, skillConfidenceMap);
      const merged = {
        ...entry,
        baseReadinessScore: base,
        readinessScore: adjusted,
        skillConfidenceMap
      };

      setCurrent(merged);
      setComputedScore(adjusted);
      setCompany(merged.company || "");
      setRole(merged.role || "");
      setJdText(merged.jdText || "");
    }
  }, []);

  const computeAdjustedScore = (base, skillConfidenceMap) => {
    if (!skillConfidenceMap) return base;
    let delta = 0;
    Object.values(skillConfidenceMap).forEach((val) => {
      if (val === "know") delta += 2;
      if (val === "practice") delta -= 2;
    });
    const score = base + delta;
    return Math.max(0, Math.min(100, score));
  };

  const handleAnalyze = () => {
    const categories = extractSkills(jdText);
    const checklist = buildChecklist(categories);
    const plan = buildPlan(categories);
    const questions = generateQuestions(categories);
    const companyIntel = buildCompanyIntel({ company, jdText, categories });
    const baseReadinessScore = computeReadinessScore({
      categories,
      company,
      role,
      jdText
    });

    const skillConfidenceMap = Object.values(categories)
      .flat()
      .reduce((acc, skill) => {
        acc[skill] = "practice";
        return acc;
      }, {});

    const readinessScore = computeAdjustedScore(
      baseReadinessScore,
      skillConfidenceMap
    );

    const entry = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      createdAt: new Date().toISOString(),
      company: company.trim(),
      role: role.trim(),
      jdText,
      extractedSkills: categories,
      plan,
      checklist,
      questions,
      companyIntel,
      baseReadinessScore,
      readinessScore,
      skillConfidenceMap
    };

    const updatedHistory = addHistoryEntry(entry);
    setHistory(updatedHistory);
    setCurrent(entry);
    setComputedScore(readinessScore);
  };

  const groupedSkills = useMemo(() => {
    if (!current) return [];
    return Object.entries(current.extractedSkills || {});
  }, [current]);

  const companyIntel = useMemo(() => {
    if (!current?.company) return null;
    if (current.companyIntel) return current.companyIntel;
    const intel = buildCompanyIntel({
      company: current.company,
      jdText: current.jdText,
      categories: current.extractedSkills || {}
    });
    if (!intel) return null;
    const updatedEntry = { ...current, companyIntel: intel };
    const updatedHistory = updateHistoryEntry(updatedEntry);
    setHistory(updatedHistory);
    setCurrent(updatedEntry);
    return intel;
  }, [current]);

  const handleToggleSkill = (skill) => {
    if (!current) return;
    const currentMap = current.skillConfidenceMap || {};
    const nextStatus = currentMap[skill] === "know" ? "practice" : "know";

    const updatedMap = {
      ...currentMap,
      [skill]: nextStatus
    };

    const base =
      typeof current.baseReadinessScore === "number"
        ? current.baseReadinessScore
        : current.readinessScore;

    const newScore = computeAdjustedScore(base, updatedMap);

    const updatedEntry = {
      ...current,
      baseReadinessScore: base,
      readinessScore: newScore,
      skillConfidenceMap: updatedMap
    };

    const updatedHistory = updateHistoryEntry(updatedEntry);
    setHistory(updatedHistory);
    setCurrent(updatedEntry);
    setComputedScore(newScore);
  };

  const effectiveScore =
    typeof computedScore === "number"
      ? computedScore
      : current?.readinessScore ?? null;

  const getWeakSkills = () => {
    if (!current?.skillConfidenceMap) return [];
    return Object.entries(current.skillConfidenceMap)
      .filter(([_, status]) => status === "practice")
      .map(([skill]) => skill)
      .slice(0, 3);
  };

  const buildPlanText = () => {
    if (!current) return "";
    const lines = [];
    lines.push("7-Day Plan");
    lines.push("==========");
    current.plan.forEach((day) => {
      lines.push(`${day.day}: ${day.focus}`);
      day.items.forEach((item) => {
        lines.push(`- ${item}`);
      });
      lines.push("");
    });
    return lines.join("\n");
  };

  const buildChecklistText = () => {
    if (!current) return "";
    const { round1, round2, round3, round4 } = current.checklist;
    const lines = [];
    lines.push("Round-wise Checklist");
    lines.push("====================");
    lines.push("Round 1: Aptitude / Basics");
    round1.forEach((item) => lines.push(`- ${item}`));
    lines.push("");
    lines.push("Round 2: DSA + Core CS");
    round2.forEach((item) => lines.push(`- ${item}`));
    lines.push("");
    lines.push("Round 3: Tech interview (projects + stack)");
    round3.forEach((item) => lines.push(`- ${item}`));
    lines.push("");
    lines.push("Round 4: Managerial / HR");
    round4.forEach((item) => lines.push(`- ${item}`));
    lines.push("");
    return lines.join("\n");
  };

  const buildQuestionsText = () => {
    if (!current) return "";
    const lines = [];
    lines.push("Likely Interview Questions");
    lines.push("==========================");
    current.questions.forEach((q, index) => {
      lines.push(`${index + 1}. ${q}`);
    });
    lines.push("");
    return lines.join("\n");
  };

  const buildFullExportText = () => {
    if (!current) return "";
    const lines = [];
    lines.push("Placement Readiness Analysis");
    lines.push("============================");
    lines.push(
      `Company: ${current.company || "Unknown company"} | Role: ${
        current.role || "Role not specified"
      }`
    );
    lines.push(
      `Readiness Score: ${effectiveScore ?? current.readinessScore}/100`
    );
    lines.push("");
    lines.push("Key Skills Extracted");
    lines.push("--------------------");
    groupedSkills.forEach(([category, skills]) => {
      lines.push(`${category}: ${skills.join(", ")}`);
    });
    lines.push("");
    lines.push(buildChecklistText());
    lines.push(buildPlanText());
    lines.push(buildQuestionsText());
    return lines.join("\n");
  };

  const handleCopy = async (textBuilder) => {
    if (!navigator.clipboard) return;
    const text = textBuilder();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore for now
    }
  };

  const handleDownloadTxt = () => {
    const text = buildFullExportText();
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "placement-readiness-analysis.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          JD-based Readiness Analysis
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">
          Paste a job description and we&apos;ll extract key skills, generate a structured
          prep plan, and estimate a readiness score. Everything runs locally and persists on
          this browser.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Input column */}
        <div className="space-y-4 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Company</label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="e.g., KodNest"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Role</label>
                  <input
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="e.g., SDE Intern"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Job Description
                  </label>
                  <textarea
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    rows={10}
                    className="w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    placeholder="Paste the JD here..."
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-slate-700"
                  disabled={!jdText.trim()}
                >
                  Analyze
                </button>
                <p className="text-[11px] text-slate-500">
                  We don&apos;t send this anywhere. Analysis runs in your browser and history
                  is stored in localStorage.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>History</CardTitle>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No analyses yet. Run your first JD to start building history.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {history.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`w-full text-left rounded-md border px-3 py-2 transition-colors ${
                          current?.id === item.id
                            ? "border-primary/60 bg-primary/10"
                            : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                        }`}
                        onClick={() => setCurrent(item)}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-medium text-slate-50 text-xs">
                              {item.company || "Unknown company"}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {item.role || "Role not specified"}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[11px] text-slate-400">
                              {new Date(item.createdAt).toLocaleDateString()}
                            </div>
                            <div className="text-[11px] text-primary font-semibold">
                              {item.readinessScore}/100
                            </div>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Results column */}
        <div className="space-y-4 lg:col-span-2">
          {!current ? (
            <Card>
              <CardHeader>
                <CardTitle>Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400">
                  Run an analysis to see extracted skills, a tailored plan, and likely
                  questions. Results will appear here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              {companyIntel && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle>Company Intel & Round Mapping</CardTitle>
                      <span className="text-[10px] text-slate-500">
                        Demo Mode: Company intel generated heuristically.
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 text-xs">
                      <div className="space-y-2">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-1">
                            Company
                          </div>
                          <div className="text-sm font-medium text-slate-50">
                            {companyIntel.company}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-1">
                            Industry
                          </div>
                          <div className="text-slate-200">{companyIntel.industry}</div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-1">
                            Estimated Size
                          </div>
                          <div className="text-slate-200">
                            {companyIntel.sizeCategory}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-1">
                            Typical Hiring Focus
                          </div>
                          <p className="text-slate-300">
                            {companyIntel.typicalHiringFocus}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-1">
                          Round Mapping (Heuristic)
                        </div>
                        <ol className="relative border-l border-slate-800 pl-4 space-y-3">
                          {companyIntel.rounds.map((round) => (
                            <li key={round.title} className="relative pl-2">
                              <span className="absolute -left-2 top-1 h-2 w-2 rounded-full bg-primary" />
                              <div className="text-xs font-semibold text-slate-50">
                                {round.title}
                              </div>
                              <p className="text-[11px] text-slate-400 mt-1">
                                Why this round matters: {round.why}
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Company / Role</div>
                      <div className="font-medium">
                        {current.company || "Unknown company"} —{" "}
                        {current.role || "Role not specified"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400 mb-1">Readiness Score</div>
                      <div className="text-2xl font-semibold text-primary">
                        {effectiveScore ?? current.readinessScore}/100
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle>Key Skills Extracted</CardTitle>
                    <span className="text-[10px] text-slate-400">
                      Toggle each skill: I know / Need practice
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  {groupedSkills.length === 0 ? (
                    <p className="text-xs text-slate-400">
                      No specific skills detected. Treat this as a general fresher profile.
                    </p>
                  ) : (
                    <div className="space-y-3 text-xs">
                      {groupedSkills.map(([category, skills]) => (
                        <div key={category}>
                          <div className="mb-1 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            {category}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {skills.map((skill) => (
                              <button
                                key={skill}
                                type="button"
                                onClick={() => handleToggleSkill(skill)}
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] transition-colors ${
                                  current.skillConfidenceMap?.[skill] === "know"
                                    ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-200"
                                    : "border-slate-700 bg-slate-900 text-slate-100"
                                }`}
                              >
                                <span>{skill}</span>
                                <span className="text-[9px] uppercase tracking-[0.16em] text-slate-400">
                                  {current.skillConfidenceMap?.[skill] === "know"
                                    ? "I know this"
                                    : "Need practice"}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Round-wise Checklist</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-xs">
                      <div>
                        <div className="font-semibold mb-1">Round 1: Aptitude / Basics</div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {current.checklist.round1.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-semibold mb-1">
                          Round 2: DSA + Core CS
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {current.checklist.round2.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Round-wise Checklist (cont.)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-xs">
                      <div>
                        <div className="font-semibold mb-1">
                          Round 3: Tech interview (projects + stack)
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {current.checklist.round3.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-semibold mb-1">
                          Round 4: Managerial / HR
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {current.checklist.round4.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle>7-Day Plan</CardTitle>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(buildPlanText)}
                        className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-200 hover:border-slate-500"
                      >
                        Copy 7-day plan
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(buildChecklistText)}
                        className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-200 hover:border-slate-500"
                      >
                        Copy round checklist
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(buildQuestionsText)}
                        className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-200 hover:border-slate-500"
                      >
                        Copy 10 questions
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadTxt}
                        className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-200 hover:border-slate-500"
                      >
                        Download as TXT
                      </button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-xs">
                    {current.plan.map((day) => (
                      <li key={day.day}>
                        <div className="font-semibold mb-1">
                          {day.day}: {day.focus}
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {day.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>10 Likely Interview Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-300">
                    {current.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Action Next</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs">
                    <p className="text-slate-300">
                      Focus on the skills you marked as needing practice first.
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-1">
                      {getWeakSkills().length === 0 ? (
                        <span className="text-slate-400">
                          No weak skills marked yet. Use the toggles above to refine your
                          view.
                        </span>
                      ) : (
                        getWeakSkills().map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-100"
                          >
                            {skill}
                          </span>
                        ))
                      )}
                    </div>
                    <p className="text-slate-400">
                      Suggested next step:{" "}
                      <span className="font-medium text-slate-100">
                        Start Day 1 plan now.
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Assessments;


import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";

const radarData = [
  { skill: "DSA", score: 75 },
  { skill: "System Design", score: 60 },
  { skill: "Communication", score: 80 },
  { skill: "Resume", score: 85 },
  { skill: "Aptitude", score: 70 }
];

const weeklyDays = [
  { label: "Mon", active: true },
  { label: "Tue", active: true },
  { label: "Wed", active: false },
  { label: "Thu", active: true },
  { label: "Fri", active: false },
  { label: "Sat", active: true },
  { label: "Sun", active: false }
];

function DashboardHome() {
  const readinessScore = 72;
  const circumference = 301.6;
  const offset = circumference * (1 - readinessScore / 100);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Welcome to your dashboard
        </h2>
        <p className="text-sm text-slate-400 max-w-xl">
          This is your central view for placement readiness. As you practice and take
          assessments, you&apos;ll see structured summaries here.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-6">
          {/* Overall Readiness */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Readiness</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <svg
                  width="140"
                  height="140"
                  viewBox="0 0 120 120"
                  className="circular-progress"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    stroke="rgba(148, 163, 184, 0.4)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    stroke="hsl(245, 58%, 51%)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeLinecap="round"
                    className="circular-progress__value"
                    style={{ "--progress-offset": offset }}
                  />
                </svg>
                <div>
                  <div className="text-4xl font-semibold leading-none mb-2">
                    {readinessScore}/100
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-2">
                    Readiness Score
                  </p>
                  <p className="text-xs text-slate-400 max-w-xs">
                    This score combines your practice, assessments, and profile signals
                    into a single, calm readiness indicator.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Continue Practice */}
          <Card>
            <CardHeader>
              <CardTitle>Continue Practice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-400 mb-3">
                Last topic: <span className="text-slate-100">Dynamic Programming</span>
              </p>
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>3 / 10 problems completed</span>
                  <span>30%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: "30%" }}
                  />
                </div>
              </div>
              <button className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary/90">
                Continue
              </button>
            </CardContent>
          </Card>

          {/* Weekly Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>Problems Solved</span>
                    <span>12 / 20</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: "60%" }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mt-4">
                  <span>This week</span>
                  <span>Activity by day</span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  {weeklyDays.map((day) => (
                    <div key={day.label} className="flex flex-col items-center gap-1">
                      <div
                        className={`h-7 w-7 rounded-full border text-[10px] flex items-center justify-center ${
                          day.active
                            ? "border-primary/60 bg-primary/15 text-primary"
                            : "border-slate-700 bg-slate-900 text-slate-400"
                        }`}
                      >
                        {day.label[0]}
                      </div>
                      <span className="text-[10px] text-slate-500">{day.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Skill Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Skill Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(148, 163, 184, 0.4)" />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      tick={{ fill: "#64748b", fontSize: 10 }}
                      stroke="rgba(148, 163, 184, 0.4)"
                    />
                    <Radar
                      dataKey="score"
                      stroke="hsl(245, 58%, 51%)"
                      fill="hsl(245, 58%, 51%)"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Each axis reflects your current mock score or practice depth in that area.
              </p>
            </CardContent>
          </Card>

          {/* Upcoming Assessments */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Assessments</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-baseline justify-between">
                  <div>
                    <div className="font-medium text-slate-50">DSA Mock Test</div>
                    <div className="text-xs text-slate-400">Tomorrow, 10:00 AM</div>
                  </div>
                </li>
                <li className="flex items-baseline justify-between">
                  <div>
                    <div className="font-medium text-slate-50">
                      System Design Review
                    </div>
                    <div className="text-xs text-slate-400">Wed, 2:00 PM</div>
                  </div>
                </li>
                <li className="flex items-baseline justify-between">
                  <div>
                    <div className="font-medium text-slate-50">HR Interview Prep</div>
                    <div className="text-xs text-slate-400">Friday, 11:00 AM</div>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;


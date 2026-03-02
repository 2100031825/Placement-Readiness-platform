import { useNavigate } from "react-router-dom";
import { Code2, MonitorPlay, LineChart } from "lucide-react";

const features = [
  {
    title: "Practice Problems",
    description: "Sharpen DSA, core CS, and company-style questions.",
    icon: Code2
  },
  {
    title: "Mock Interviews",
    description: "Simulate real interviews with structured sessions.",
    icon: MonitorPlay
  },
  {
    title: "Track Progress",
    description: "See your readiness evolve across skills and time.",
    icon: LineChart
  }
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="w-full border-b border-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold">
              PR
            </div>
            <span className="text-sm font-semibold tracking-wide">
              Placement Readiness Platform
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-12 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-primary mb-4">
              Focused placement prep
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
              Ace Your Placement
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-xl mb-8 leading-relaxed">
              Practice, assess, and prepare for your dream job with a calm, structured
              workspace designed for serious placement readiness.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary/90"
              >
                Get Started
              </button>
              <span className="text-xs text-slate-400">
                No noise, just focused preparation.
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-[0.16em]">
                Snapshot
              </span>
              <span className="text-xs text-slate-500">Your readiness, at a glance</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="text-xs text-slate-400 mb-1">Practice sets</div>
                <div className="text-lg font-semibold text-slate-50">—</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="text-xs text-slate-400 mb-1">Mock sessions</div>
                <div className="text-lg font-semibold text-slate-50">—</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="text-xs text-slate-400 mb-1">Readiness</div>
                <div className="text-lg font-semibold text-slate-50">—%</div>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Once you start using the platform, this panel will reflect your actual practice
              and assessment data.
            </p>
          </div>
        </section>

        <section className="bg-slate-950 border-t border-slate-900/60">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <h2 className="text-lg font-semibold mb-6">Everything for focused prep</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {features.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col gap-3"
                >
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold mb-1">{title}</h3>
                    <p className="text-xs text-slate-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-4 text-xs text-slate-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} Placement Readiness Platform.</span>
          <span>Built for calm, intentional preparation.</span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;


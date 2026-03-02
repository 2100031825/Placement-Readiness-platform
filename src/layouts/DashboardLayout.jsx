import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  ClipboardList,
  BookOpen,
  UserCircle2
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/practice", label: "Practice", icon: Code2 },
  { to: "/dashboard/assessments", label: "Assessments", icon: ClipboardList },
  { to: "/dashboard/resources", label: "Resources", icon: BookOpen },
  { to: "/dashboard/profile", label: "Profile", icon: UserCircle2 }
];

function DashboardLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      <aside className="w-64 border-r border-slate-800 bg-slate-950/80 backdrop-blur-sm flex flex-col">
        <div className="px-6 py-5 border-b border-slate-800">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-left"
          >
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold">
              PR
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide">
                Placement Readiness
              </div>
              <div className="text-xs text-slate-400">
                Focused prep workspace
              </div>
            </div>
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate-300 hover:bg-slate-800 hover:text-slate-50"
                ].join(" ")
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-slate-800 text-xs text-slate-500">
          Built for calm, consistent placement prep.
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-800 px-8 flex items-center justify-between bg-slate-950/80 backdrop-blur-sm">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Placement Prep
            </h1>
            <p className="text-xs text-slate-400">
              Practice, assess, and track your readiness.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium">You</div>
              <div className="text-xs text-slate-400">Aiming for your next role</div>
            </div>
            <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-300 border border-slate-700">
              U
            </div>
          </div>
        </header>

        <main className="flex-1 px-8 py-6 bg-slate-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;


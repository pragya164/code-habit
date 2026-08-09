import { Link, useRouterState } from "@tanstack/react-router";
import { Home, LayoutDashboard, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { student } from "@/lib/data";

const items = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/day/$dayId", label: "Today", icon: Zap, exact: false, day: student.today },
] as const;

/** Native-app style bottom navigation for mobile, floating pill on desktop. */
export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="glass-strong flex items-center justify-around rounded-2xl px-2 py-2 card-shadow">
        {items.map((item) => {
          const active = item.exact ? pathname === item.to : pathname.startsWith("/day/");
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              params={"day" in item ? { dayId: String(item.day) } : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 min-w-16 flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium transition-all active:scale-95",
                active
                  ? "bg-gradient-to-b from-primary to-primary-glow text-white btn-glow"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
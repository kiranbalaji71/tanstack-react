import { Link } from "@tanstack/react-router";
import { Home, LayoutDashboardIcon } from "lucide-react";

const NAV_LINKS = [
  {
    to: "/",
    label: "Home",
    icon: Home,
  },
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboardIcon,
  },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-gray-900 text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          Sample
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-800"
              activeProps={{
                className:
                  "flex items-center gap-2 rounded-md bg-cyan-600 px-4 py-2 text-sm font-medium hover:bg-cyan-700",
              }}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

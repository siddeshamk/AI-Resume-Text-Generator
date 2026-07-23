import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  History,
  Settings
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Resume Analyzer",
    path: "/resume",
    icon: FileText,
  },
  {
    name: "Text Generator",
    path: "/generator",
    icon: PenSquare,
  },
  {
    name: "History",
    path: "/history",
    icon: History,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white shadow-xl flex flex-col">

      <div className="p-8">

        <h1 className="text-3xl font-bold text-blue-700">
          AI Resume Pro
        </h1>

      </div>

      <nav className="flex-1">

        {links.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-8 py-4 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-700 font-bold"
                    : "hover:bg-blue-50"
                }`
              }
            >
              <Icon size={22} />
              {item.name}
            </NavLink>
          );
        })}

      </nav>

    </aside>
  );
}
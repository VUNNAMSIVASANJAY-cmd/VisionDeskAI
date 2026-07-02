import {
  LayoutDashboard,
  Upload,
  Bot,
  BarChart3,
  FileText,
  Settings
} from "lucide-react";

const menu = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Upload, label: "Upload" },
  { icon: Bot, label: "AI Assistant" },
  { icon: BarChart3, label: "Analytics" },
  { icon: FileText, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 min-h-screen p-6">

      <h1 className="text-3xl font-bold text-blue-500 mb-12">
        VisionDesk AI
      </h1>

      <div className="space-y-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-4 rounded-xl px-4 py-3 hover:bg-slate-800"
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}

      </div>
    </aside>
  );
}
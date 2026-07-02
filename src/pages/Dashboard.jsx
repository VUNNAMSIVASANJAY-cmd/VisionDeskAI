import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

export default function Dashboard() {
  return (
    <div className="flex bg-slate-950 text-white">

      <Sidebar />

      <main className="flex-1">

        <Topbar />

        <div className="p-8">

          <DashboardGrid />

        </div>

      </main>

    </div>
  );
}
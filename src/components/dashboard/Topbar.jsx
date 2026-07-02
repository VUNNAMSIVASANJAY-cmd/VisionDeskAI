import { Bell, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex justify-between items-center border-b border-slate-800 p-6">

      <h2 className="text-3xl font-bold">
        Dashboard
      </h2>

      <div className="flex gap-6 items-center">

        <Bell />

        <UserCircle size={34} />

      </div>

    </header>
  );
}
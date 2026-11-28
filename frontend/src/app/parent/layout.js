"use client";

import { useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import LogoutModal from "@/components/LogoutModal";
import { useLogout } from "@/hooks/useLogout";
import Icon from "@/components/Icon";
import { icons } from "../student/icons";
import { usePermissions } from "@/contexts/PermissionContext";

const navigation = [
  { label: "Overview", href: "#overview", icon: icons.home },
  { label: "Student profile", href: "#student-profile", icon: icons.user },
  { label: "Attendance", href: "#attendance", icon: icons.clipboardCheck },
  { label: "Academic progress", href: "#academics", icon: icons.chart },
  { label: "Schedule & updates", href: "#schedule", icon: icons.calendar },
];

export default function ParentLayout({ children }) {
  return (
    <ProtectedRoute allowedRoles={["parent"]} requiredPermission="parent.dashboard">
      <ParentLayoutContent>{children}</ParentLayoutContent>
    </ProtectedRoute>
  );
}

function ParentLayoutContent({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = usePermissions();
  const { loggingOut, handleLogout } = useLogout();
  const username = user?.username || "Parent";
  const initial = username.charAt(0).toUpperCase();

  return (
    <>
      <div className="min-h-screen bg-[#f7f8fc] lg:flex">
        {sidebarOpen && (
          <button
            type="button"
            className="fixed inset-0 z-20 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-[#1a1a2e] transition-transform duration-300 lg:static lg:min-h-screen lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8102E] text-white">
              <Icon d={icons.user} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Lakshya</p>
              <p className="text-xs text-gray-400">Parent Portal</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Parent dashboard">
            {navigation.map(({ label, href, icon }, index) => (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  index === 0
                    ? "bg-[#C8102E] text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon d={icon} className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <Icon d={icons.logout} className="h-5 w-5" />
              <span>Log out</span>
            </button>
          </div>
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                aria-label="Open navigation"
              >
                <Icon d={icons.menu} />
              </button>
              <p className="text-sm font-bold text-gray-700">Parent Dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-medium text-gray-600 sm:inline">{username}</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1a2e] text-sm font-bold text-white">
                {initial}
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
      <LogoutModal isOpen={loggingOut} />
    </>
  );
}

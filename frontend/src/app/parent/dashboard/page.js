"use client";

import { useEffect, useState } from "react";
import { usePermissions } from "@/contexts/PermissionContext";
import { parentPortalAPI } from "@/services/api";
import Icon from "@/components/Icon";
import { icons } from "../../student/icons";

const sections = [
  {
    id: "attendance",
    title: "Attendance",
    description: "Attendance records will appear here when student data is connected.",
    icon: icons.clipboardCheck,
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "academics",
    title: "Academic progress",
    description: "Published results and progress updates will appear here.",
    icon: icons.chart,
    tone: "bg-violet-50 text-violet-700",
  },
  {
    id: "schedule",
    title: "Schedule & updates",
    description: "Upcoming classes and school announcements will appear here.",
    icon: icons.calendar,
    tone: "bg-amber-50 text-amber-700",
  },
];

export default function ParentDashboard() {
  const { user } = usePermissions();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    let active = true;
    parentPortalAPI.getChildren()
      .then((response) => {
        if (!response.success || !Array.isArray(response.data?.children)) {
          throw new Error(response.message || "Could not load student profiles.");
        }
        if (active) setChildren(response.data.children);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Could not load student profiles.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div id="overview" className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8102E]">{today}</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a1a2e]">
            Welcome, {user?.username || "Parent"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">A clear view of your child&apos;s school journey.</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          Parent account
        </span>
      </div>

      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a2e] via-[#172b4d] to-[#0f3460] p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Family overview</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Stay connected to every step.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
              Keep track of attendance, learning progress, schedules, and important school updates in one place.
            </p>
          </div>
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#F5C518]">
            <Icon d={icons.user} className="h-10 w-10" />
          </div>
        </div>
      </section>

      <section id="student-profile" className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#C8102E]">
            <Icon d={icons.cap} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#1a1a2e]">Student profile</h2>
            <p className="text-xs text-gray-500">Your linked student information</p>
          </div>
        </div>
        {error ? (
          <p role="alert" className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : loading ? (
          <div className="mt-5 h-24 animate-pulse rounded-xl bg-gray-100" />
        ) : children.length ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {children.map((child) => (
              <article key={child.id} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">{[child.first_name, child.last_name].filter(Boolean).join(" ")}</h3>
                    <p className="mt-1 text-xs text-gray-500">Admission no. {child.admission_number}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${child.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
                    {child.status}
                  </span>
                </div>
                <p className="mt-3 text-xs text-gray-500">Relationship: {child.relationship || "Parent"}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center">
            <p className="text-sm font-semibold text-gray-700">No student profiles are linked yet</p>
            <p className="mx-auto mt-1 max-w-lg text-xs leading-5 text-gray-500">
              Contact the school office to connect a student profile to this parent account.
            </p>
          </div>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {sections.map(({ id, title, description, icon, tone }) => (
          <section key={id} id={id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
                <Icon d={icon} />
              </div>
              <h2 className="text-sm font-extrabold text-[#1a1a2e]">{title}</h2>
            </div>
            <div className="mt-5 rounded-xl bg-gray-50 px-4 py-5">
              <p className="text-xs leading-5 text-gray-500">{description}</p>
            </div>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <Icon d={icons.support} />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#1a1a2e]">Need help?</h2>
            <p className="mt-1 text-xs text-gray-500">
              Contact the school office to connect a student profile or get support with your account.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

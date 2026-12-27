"use client";

import { useAnalytics } from "@/hooks/useAnalytics";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Briefcase, GraduationCap, MapPin, Sparkles, Award } from "lucide-react";
import portfolioData from "@/data/data.json";

export default function AboutPage() {
  useAnalytics();

  const [aboutData, setAboutData] = useState<any>(portfolioData.about);
  const [dateStats, setDateStats] = useState<{
    age: number | null;
    yearLabel: string;
    semester: number;
  }>({ age: null, yearLabel: "2nd", semester: 4 });

  useEffect(() => {
    const birthDate = new Date("2004-09-07");
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    const startYear = 2024;
    let semester = (today.getFullYear() - startYear) * 2;
    if (today.getMonth() >= 6) {
      semester += 1;
    }
    const yearOfStudy = Math.ceil(semester / 2);
    const yearLabel =
      yearOfStudy === 1
        ? "1st"
        : yearOfStudy === 2
        ? "2nd"
        : yearOfStudy === 3
        ? "3rd"
        : `${yearOfStudy}th`;

    setDateStats({ age, yearLabel, semester });

    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.about) setAboutData(data.about);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs"
      >
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Photo + Quick Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90 shadow-xs">
              <img
                src={aboutData?.photoUrl || "/profile.jpeg"}
                alt="Priyanshu Raj"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white border border-slate-200 text-[#1a73e8]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {aboutData?.location || "Faridabad, India"}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 mb-1.5">
                  <GraduationCap className="w-4 h-4 text-[#1a73e8]" />
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    B.Tech CSE
                  </p>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  Maharshi Dayanand University
                </p>
                <p className="text-xs font-medium text-[#1a73e8] mt-1">
                  {dateStats.yearLabel} Year, {dateStats.semester}th Semester
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Award className="w-3.5 h-3.5 text-[#0f9d58]" />
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Diploma
                    </p>
                  </div>
                  <p className="text-lg font-extrabold text-[#137333] tabular-nums">
                    8.9
                  </p>
                  <p className="text-[11px] text-slate-500">CGPA (2025)</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Age
                  </p>
                  <p className="text-lg font-extrabold text-slate-900 tabular-nums">
                    {dateStats.age ?? "22"}
                  </p>
                  <p className="text-[11px] text-slate-500">Years old</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Experience */}
          <div className="md:col-span-8 space-y-8">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f0fe] text-[#174ea6] border border-blue-200/80 text-xs font-mono font-medium">
                About Me
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {aboutData?.name || "Priyanshu Raj"}
              </h1>
              <p className="text-lg font-medium text-slate-500">
                {aboutData?.role || "Full Stack Software Engineer"}
              </p>
            </div>

            <div className="space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
              {aboutData?.bioParagraphs?.map((p: string, idx: number) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {aboutData?.currentWorking && (
              <div className="p-5 rounded-2xl bg-[#e8f0fe]/60 border border-blue-200/80 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#174ea6]">
                  <Sparkles className="w-3.5 h-3.5" /> Current Focus
                </div>
                <p className="text-slate-800 text-sm leading-relaxed">
                  {aboutData.currentWorking}
                </p>
              </div>
            )}

            {/* Experience Timeline */}
            <div className="border-t border-slate-200/80 pt-8 space-y-6">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-700">
                  <Briefcase className="w-4 h-4" />
                </div>
                Experience
              </h2>

              <div className="space-y-6">
                {aboutData?.experience?.map((exp: any, idx: number) => (
                  <div
                    key={exp.id || idx}
                    className="relative pl-6 border-l-2 border-slate-200 pb-1"
                  >
                    <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#1a73e8] ring-4 ring-blue-50" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {exp.title}
                      </h3>
                      {exp.period && (
                        <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {exp.period}
                        </span>
                      )}
                    </div>
                    {exp.company && (
                      <p className="text-sm font-medium text-[#1a73e8] mt-0.5 mb-2">
                        {exp.company}
                      </p>
                    )}
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

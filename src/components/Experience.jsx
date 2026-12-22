import React from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  Building2,
  Award,
  ArrowUpRight,
} from "lucide-react";

const Experience = () => {
  const details = [
    {
      type: "Professional Experience",
      title: "Technology Analyst",
      organization: "Infosys Limited",
      duration: "June 2021 – June 2025",
      description:
        "Worked on application development, including frontend development and software development activities across different projects.",
      icon: BriefcaseBusiness,
      organizationIcon: Building2,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
      hoverBg: "group-hover:bg-blue-600",
      accent: "from-blue-500 to-cyan-400",
      hoverBorder: "hover:border-blue-300",
      hoverText: "group-hover:text-blue-700",
      hoverCardBg: "hover:bg-blue-50",
    },
    {
      type: "Education",
      title: "B.E. Computer Science",
      organization: "RTMNU University",
      duration: "2015 – 2019",
      description:
        "Completed Bachelor of Engineering in Computer Science with a strong foundation in programming and software development.",
      icon: GraduationCap,
      organizationIcon: Award,
      iconColor: "text-purple-600",
      iconBg: "bg-purple-50",
      hoverBg: "group-hover:bg-purple-600",
      accent: "from-purple-500 to-pink-400",
      hoverBorder: "hover:border-purple-300",
      hoverText: "group-hover:text-purple-700",
      hoverCardBg: "hover:bg-purple-50",
      score: "CGPA: 7.88",
    },
  ];

  return (
    <section
      id="experience"
      className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Experience & Education
          </h2>

          <div className="mx-auto mt-3 h-1 w-70 rounded-full bg-blue-600" />

          <p className="mt-3 text-sm text-gray-500">
            My professional journey and academic background
          </p>
        </div>

        {/* Responsive Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {details.map((item, index) => {
            const MainIcon = item.icon;
            const OrganizationIcon = item.organizationIcon;

            return (
              <div
                key={index}
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-lg ${item.hoverBorder} ${item.hoverCardBg} motion-reduce:transition-none sm:p-5`}
              >
                {/* Gradient Top Border */}
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.accent} transition-all duration-500 group-hover:h-1.5`}
                />

                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-blue-100/60 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                {/* Icon and Type */}
                <div className="relative mb-3 flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.iconBg} transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${item.hoverBg}`}
                  >
                    <MainIcon
                      size={22}
                      strokeWidth={1.8}
                      className={`${item.iconColor} transition-colors duration-300 group-hover:text-white`}
                    />
                  </div>

                  <span className="rounded-full border border-gray-100 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-gray-600 transition-all duration-300 group-hover:border-blue-100 group-hover:bg-white group-hover:text-blue-700">
                    {item.type}
                  </span>
                </div>

                {/* Title */}
                <div className="relative flex items-center justify-between gap-2">
                  <h3
                    className={`text-lg font-bold text-gray-900 transition-colors duration-300 ${item.hoverText}`}
                  >
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-blue-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                </div>

                {/* Organization */}
                <div className="relative mt-2 flex items-center gap-2 text-blue-600">
                  <OrganizationIcon size={15} />
                  <p className="text-sm font-semibold">{item.organization}</p>
                </div>

                {/* Duration */}
                <div className="relative mt-1.5 flex items-center gap-2 text-gray-500">
                  <CalendarDays size={14} />
                  <p className="text-xs">{item.duration}</p>
                </div>

                {/* Divider */}
                <div className="my-2.5 h-px w-full bg-gray-100 transition-colors duration-300 group-hover:bg-gray-300" />

                {/* Description */}
                <p className="relative flex-grow text-sm leading-5 text-gray-600">
                  {item.description}
                </p>

                {/* CGPA */}
                {item.score && (
                  <div className="relative mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-purple-50 px-2.5 py-1.5 text-xs font-bold text-purple-700 transition-all duration-300 group-hover:bg-white group-hover:shadow-sm">
                    <Award size={15} />
                    {item.score}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;

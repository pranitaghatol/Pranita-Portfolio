// import React from "react";
// import {
//   Code,
//   Palette,
//   Braces,
//   Layers,
//   Wind,
//   Layout,
//   Database,
//   GitBranch,
//   Smartphone,
//   Zap,
//   Globe,
//   Settings,
// } from "lucide-react";

// const Skills = () => {
//   const skills = [
//     {
//       name: "HTML5",
//       icon: <Code size={23} />,
//       color: "text-orange-500",
//       bg: "bg-orange-50",
//       border: "hover:border-orange-300",
//     },
//     {
//       name: "CSS3",
//       icon: <Palette size={23} />,
//       color: "text-blue-500",
//       bg: "bg-blue-50",
//       border: "hover:border-blue-300",
//     },
//     {
//       name: "JavaScript ES6+",
//       icon: <Braces size={23} />,
//       color: "text-yellow-600",
//       bg: "bg-yellow-50",
//       border: "hover:border-yellow-300",
//     },
//     {
//       name: "React.js",
//       icon: <Layers size={23} />,
//       color: "text-cyan-500",
//       bg: "bg-cyan-50",
//       border: "hover:border-cyan-300",
//     },
//     {
//       name: "Tailwind CSS",
//       icon: <Wind size={23} />,
//       color: "text-teal-500",
//       bg: "bg-teal-50",
//       border: "hover:border-teal-300",
//     },
//     {
//       name: "Material UI",
//       icon: <Layout size={23} />,
//       color: "text-indigo-500",
//       bg: "bg-indigo-50",
//       border: "hover:border-indigo-300",
//     },
//     {
//       name: "Bootstrap",
//       icon: <Settings size={23} />,
//       color: "text-purple-500",
//       bg: "bg-purple-50",
//       border: "hover:border-purple-300",
//     },
//     {
//       name: "REST APIs",
//       icon: <Database size={23} />,
//       color: "text-green-500",
//       bg: "bg-green-50",
//       border: "hover:border-green-300",
//     },
//     {
//       name: "Git & GitHub",
//       icon: <GitBranch size={23} />,
//       color: "text-gray-700",
//       bg: "bg-gray-100",
//       border: "hover:border-gray-400",
//     },
//     {
//       name: "Responsive Design",
//       icon: <Smartphone size={23} />,
//       color: "text-pink-500",
//       bg: "bg-pink-50",
//       border: "hover:border-pink-300",
//     },
//     {
//       name: "React Hooks",
//       icon: <Zap size={23} />,
//       color: "text-amber-500",
//       bg: "bg-amber-50",
//       border: "hover:border-amber-300",
//     },
//     {
//       name: "Axios",
//       icon: <Globe size={23} />,
//       color: "text-red-500",
//       bg: "bg-red-50",
//       border: "hover:border-red-300",
//     },
//   ];

//   return (
//     <section
//       id="skills"
//       className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-slate-50"
//     >
//       <div className="max-w-6xl mx-auto">
//         {/* SECTION HEADING */}
//         <div className="text-center mb-8 sm:mb-10">
//           <p className="text-blue-600 font-semibold tracking-widest text-xs sm:text-sm mb-2">
//             WHAT I WORK WITH
//           </p>

//           <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
//             My Technical <span className="text-blue-600">Skills</span>
//           </h2>

//           <div className="w-60 max-w-[60%] h-1 bg-blue-600 rounded-full mx-auto mt-3" />

//           <p className="text-gray-600 text-xs sm:text-sm mt-3 max-w-xl mx-auto leading-6">
//             Technologies and tools I use to build modern, responsive and
//             user-friendly web applications.
//           </p>
//         </div>

//         {/* SKILLS GRID */}

//         {/* SKILLS GRID */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
//           {skills.map((skill) => (
//             <div
//               key={skill.name}
//               className={`bg-white rounded-xl px-3 py-3 sm:px-4 sm:py-4 min-h-[90px] border border-gray-100 ${skill.border} shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-blue-50/30 transition-all duration-300 flex flex-row items-center justify-center gap-3 group cursor-pointer`}
//             >
//               {/* SKILL ICON */}
//               <div
//                 className={`${skill.bg} ${skill.color} p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 shrink-0`}
//               >
//                 {skill.icon}
//               </div>

//               {/* SKILL NAME */}
//               <h3 className="text-gray-800 font-semibold text-xs sm:text-sm text-center">
//                 {skill.name}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

import React, { useEffect, useRef, useState } from "react";
import {
  Code,
  Palette,
  Braces,
  Layers,
  Wind,
  Layout,
  Database,
  GitBranch,
  Smartphone,
  Zap,
  Globe,
  Settings,
} from "lucide-react";

const Skills = () => {
  const skills = [
    {
      name: "HTML5",
      icon: <Code size={23} />,
      color: "text-orange-500",
      bg: "bg-orange-50",
      border: "hover:border-orange-300",
    },
    {
      name: "CSS3",
      icon: <Palette size={23} />,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "hover:border-blue-300",
    },
    {
      name: "JavaScript ES6+",
      icon: <Braces size={23} />,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      border: "hover:border-yellow-300",
    },
    {
      name: "React.js",
      icon: <Layers size={23} />,
      color: "text-cyan-500",
      bg: "bg-cyan-50",
      border: "hover:border-cyan-300",
    },
    {
      name: "Tailwind CSS",
      icon: <Wind size={23} />,
      color: "text-teal-500",
      bg: "bg-teal-50",
      border: "hover:border-teal-300",
    },
    {
      name: "Material UI",
      icon: <Layout size={23} />,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
      border: "hover:border-indigo-300",
    },
    {
      name: "Bootstrap",
      icon: <Settings size={23} />,
      color: "text-purple-500",
      bg: "bg-purple-50",
      border: "hover:border-purple-300",
    },
    {
      name: "REST APIs",
      icon: <Database size={23} />,
      color: "text-green-500",
      bg: "bg-green-50",
      border: "hover:border-green-300",
    },
    {
      name: "Git & GitHub",
      icon: <GitBranch size={23} />,
      color: "text-gray-700",
      bg: "bg-gray-100",
      border: "hover:border-gray-400",
    },
    {
      name: "Responsive Design",
      icon: <Smartphone size={23} />,
      color: "text-pink-500",
      bg: "bg-pink-50",
      border: "hover:border-pink-300",
    },
    {
      name: "React Hooks",
      icon: <Zap size={23} />,
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "hover:border-amber-300",
    },
    {
      name: "Axios",
      icon: <Globe size={23} />,
      color: "text-red-500",
      bg: "bg-red-50",
      border: "hover:border-red-300",
    },
  ];

  // SCROLL ANIMATION: show cards when the grid enters the screen
  const gridRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-slate-50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* SECTION HEADING */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-blue-600 font-semibold tracking-widest text-xs sm:text-sm mb-2">
            WHAT I WORK WITH
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            My Technical <span className="text-blue-600">Skills</span>
          </h2>

          <div className="w-60 max-w-[60%] h-1 bg-blue-600 rounded-full mx-auto mt-3" />

          <p className="text-gray-600 text-xs sm:text-sm mt-3 max-w-xl mx-auto leading-6">
            Technologies and tools I use to build modern, responsive and
            user-friendly web applications.
          </p>
        </div>

        {/* SKILLS GRID */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto"
        >
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              style={{ transitionDelay: `${(index % 4) * 100}ms` }}
              className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
                visible
                  ? "opacity-100 translate-x-0"
                  : index % 2 === 0
                    ? "opacity-0 -translate-x-24"
                    : "opacity-0 translate-x-24"
              }`}
            >
              <div
                className={`bg-white rounded-xl px-3 py-3 sm:px-4 sm:py-4 min-h-[90px] border border-gray-100 ${skill.border} shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-blue-50/30 transition-all duration-300 flex flex-row items-center justify-center gap-3 group cursor-pointer`}
              >
                {/* SKILL ICON */}
                <div
                  className={`${skill.bg} ${skill.color} p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 shrink-0`}
                >
                  {skill.icon}
                </div>

                {/* SKILL NAME */}
                <h3 className="text-gray-800 font-semibold text-xs sm:text-sm text-center">
                  {skill.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

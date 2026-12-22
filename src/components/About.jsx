import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-emerald-50/40 py-10 sm:py-10 lg:py-18 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl  sm:text-4xl font-bold text-center text-gray-900">
          About Me
        </h2>

        {/* Underline */}
        <div className="w-25 h-1 bg-blue-600 mx-auto mt-3 mb-8 rounded-full" />

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 lg:leading-9 text-justify">
          I am a passionate ReactJS Frontend Developer with 4+ years of
          professional experience in designing, developing, and maintaining
          responsive, scalable, and user-friendly web applications. Strong
          proficiency in React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS,
          and Bootstrap. Hands-on experience in developing reusable UI
          components, implementing React Hooks, integrating RESTful APIs using
          Axios and Fetch API, and building dynamic, cross-browser-compatible
          interfaces. Skilled in frontend development, component-based
          architecture, state management, performance optimization, debugging,
          and Agile/Scrum methodologies. Quick learner with strong
          problem-solving skills and a focus on delivering efficient,
          maintainable, and high-quality web applications.
        </p>
      </div>
    </section>
  );
};

export default About;

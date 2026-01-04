import React from "react";

const MySkills = () => {
  const skills = [
    "ReactJS",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind",
    "Node.js",
    "Git",
    "REST API",
    "GraphQL",
    "Redux",
    "Figma",
    "Vite",
    "Zustand",
  ];
  return (
    <div className="p-4 pt-20 bg-gray-300">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-[16px] border border-gray-400 rounded-3xl p-2 px-4">
          My Skills
        </h2>
        <div className="tracking-widest text-2xl text-gray-400">---------</div>
      </div>
      <h2 className="text-xl font-bold mb-6  text-center">
        HERE IS A LIST OF SOME OF MY SKILLS
      </h2>
      <div className="grid grid-cols-3 md:grid-cols-5 gap-3 p-10">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="border cursor-pointer border-gray-300 p-3 rounded-3xl text-center hover:scale-110 transition-all bg-white shadow-sm hover:bg-gray-50"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MySkills;

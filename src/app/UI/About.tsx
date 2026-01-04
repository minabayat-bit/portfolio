import React from "react";

const About = () => {
  return (
    <div className="flex flex-col justify-center items-center pt-20 bg-gray-200">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-[16px] border border-gray-400 rounded-3xl p-2 px-4">
          About Me
        </h2>
        <div className="tracking-widest text-2xl text-gray-400">---------</div>
      </div>
      <div className="flex flex-row space-x-8 justify-around  items-center  ">
        <img className="w-100  rounded-full " src={"/me2.jfif"} alt="me" />
        <h2 className="w-150 text-2xl font-medium text-gray-800">
          Hi! I’m a Front-End Developer who enjoys crafting modern, fast, and
          user-friendly websites. I love turning complex problems into simple,
          elegant solutions through clean code and thoughtful design.
        </h2>
      </div>
    </div>
  );
};

export default About;

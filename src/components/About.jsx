import React from "react";
import profilePic from "../../src/utils/image/dheeraj.jpeg";

const About = () => {
  return (
    <div id="about" className="hero bg-base-200 min-h-[80vh]">
      <div className="hero-content flex-col lg:flex-row-reverse">
        {/* Profile Image */}
        <img
          src={profilePic}
          className="max-w-sm rounded-full shadow-2xl border-4 border-primary"
          alt="Dheeraj Mishra"
        />

        {/* Intro Text */}
        <div className="lg:mr-10">
          <h1 className="text-4xl font-bold">
            Hi, I'm <span className="text-primary">Dheeraj Mishra</span> 🚀
          </h1>
          <p className="py-6 text-gray-600 leading-relaxed">
            MERN Stack Developer passionate about crafting efficient and
            scalable web solutions. Experienced in building full-stack
            applications with modern technologies. Creator of{" "}
            <span className="font-semibold">BudgetWise</span>, a personal
            finance management app, and currently working on{" "}
            <span className="font-semibold">DevTracker</span>.
          </p>

          {/* Skills Section */}
          <div className="flex flex-wrap gap-2 my-4">
            {[
              "JavaScript",
              "React",
              "Node.js",
              "Express",
              "MongoDB",
              "Tailwind CSS",
              "System Design",
              "DSA",
            ].map((skill, idx) => (
              <span key={idx} className="badge badge-info badge-outline">
                {skill}
              </span>
            ))}
          </div>

          {/* Social Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() =>
                window.open("https://github.com/dheeraj08mishra", "_blank")
              }
              className="btn rounded-4xl btn-outline btn-sm"
            >
              GitHub
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://linkedin.com/in/dheerajmishra462",
                  "_blank"
                )
              }
              className="btn rounded-4xl btn-outline btn-primary btn-sm"
            >
              LinkedIn
            </button>
            <button
              onClick={() =>
                window.open("https://leetcode.com/dheeraj08mishra", "_blank")
              }
              className="btn rounded-4xl btn-outline btn-secondary btn-sm"
            >
              LeetCode
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

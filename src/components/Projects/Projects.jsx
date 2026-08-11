import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import careerMateImg from "../../assets/projects/careermate.png";
import yojanaSetuImg from "../../assets/projects/yojanasetu.png";

function Projects() {
  const projects = [
    {
      title: "CareerMate AI",
      image: careerMateImg,
      description:
        "An AI-powered career assistant that analyzes resumes, provides ATS scores, generates interview questions, and offers personalized career guidance using Gemini AI.",

      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Gemini AI",
      ],

      github: "https://github.com/nancyrathi074/CareerMate-AI",
      live: "https://career-mate-ai-silk.vercel.app",
    },

    {
      title: "YojanaSetu",
      image: yojanaSetuImg,
      description:
        "A Smart Government Welfare Recommendation Platform that helps users discover eligible government schemes through profile-based eligibility matching and an interactive dashboard.",

      tech: [
        "React",
        "Express",
        "MongoDB",
        "Bootstrap",
      ],

      github: "https://github.com/nancyrathi074/YojanaSetu",
      live: "https://yojana-setu-opal.vercel.app",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-950 text-white pt-36 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 font-semibold tracking-widest uppercase">
            My Projects
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            These projects showcase my ability to build scalable,
            responsive and AI-powered full-stack web applications
            using modern technologies.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500 hover:-translate-y-3 transition-all duration-500 shadow-xl"
            >

              {/* Screenshot */}

              <div className="bg-white">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-contain transition duration-500 group-hover:scale-105"
                />

              </div>

              {/* Content */}

              <div className="p-8">

                <span className="inline-block px-4 py-1 rounded-full bg-green-600 text-sm font-medium">
                  Live Project
                </span>

                <h3 className="text-3xl font-bold mt-5">
                  {project.title}
                </h3>

                <p className="text-slate-400 mt-5 leading-8">
                  {project.description}
                </p>

                {/* Tech Stack */}

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-10">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold"
                  >
                    <FaGithub />
                    View Source
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl font-semibold"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
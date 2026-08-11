import { motion } from "framer-motion";

import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiPostman,
  SiVercel,
  SiRender,
  SiGooglegemini,
} from "react-icons/si";

function Skills() {
  const skills = [
    {
      name: "Java",
      icon: <FaJava />,
      color: "text-orange-500",
    },
    {
      name: "Spring Boot",
      icon: <SiSpringboot />,
      color: "text-green-500",
    },
    {
      name: "React",
      icon: <FaReact />,
      color: "text-cyan-400",
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare />,
      color: "text-yellow-400",
    },
    {
      name: "Node.js",
      icon: <FaNodeJs />,
      color: "text-green-400",
    },
    {
      name: "Express.js",
      icon: <SiExpress />,
      color: "text-gray-300",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
      color: "text-green-500",
    },
    {
      name: "MySQL",
      icon: <SiMysql />,
      color: "text-blue-500",
    },
    {
      name: "HTML5",
      icon: <FaHtml5 />,
      color: "text-orange-600",
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt />,
      color: "text-blue-500",
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
      color: "text-cyan-300",
    },
    {
      name: "Bootstrap",
      icon: <FaBootstrap />,
      color: "text-purple-500",
    },
    {
      name: "Git",
      icon: <FaGitAlt />,
      color: "text-orange-500",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      color: "text-white",
    },
    {
      name: "Postman",
      icon: <SiPostman />,
      color: "text-orange-400",
    },
    {
      name: "Vercel",
      icon: <SiVercel />,
      color: "text-white",
    },
    {
      name: "Render",
      icon: <SiRender />,
      color: "text-indigo-400",
    },
    {
      name: "Gemini AI",
      icon: <SiGooglegemini />,
      color: "text-blue-400",
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            Technical Skills
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Technologies I Work With
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            I enjoy building full-stack applications using Java,
            Spring Boot, React, Node.js, MongoDB and modern AI tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: .8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * .05 }}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              className="bg-slate-900 rounded-3xl border border-slate-800 hover:border-blue-500 p-8 flex flex-col items-center justify-center transition-all duration-300 shadow-lg"
            >

              <div className={`text-6xl ${skill.color}`}>
                {skill.icon}
              </div>

              <h3 className="mt-6 text-center font-semibold text-lg">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
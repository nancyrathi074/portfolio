import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCode,
  FaCertificate,
  FaRocket,
} from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaGraduationCap />,
      title: "B.Tech in Computer Science Engineering",
      description:
        "Completed B.Tech in Computer Science Engineering from Jagannath University, Delhi NCR, with 80.86% and First Division.",
    },
    {
      icon: <FaCertificate />,
      title: "NPTEL Java Certification",
      description:
        "Earned an Elite certificate in Programming in Java through NPTEL in 2025 with a score of 68%.",
    },
    {
      icon: <FaCode />,
      title: "Full-Stack Project Development",
      description:
        "Built full-stack applications including CareerMate AI and YojanaSetu using modern frontend, backend, database and AI technologies.",
    },
    {
      icon: <FaRocket />,
      title: "Live Project Deployment",
      description:
        "Successfully deployed full-stack projects and made them accessible through live web applications.",
    },
  ];

  return (
    <section
      id="achievements"
      className="bg-slate-950 text-white py-24"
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
          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            Achievements
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Highlights
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            A few highlights from my academic journey, certifications
            and software development experience.
          </p>
        </motion.div>

        {/* Achievement Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {achievements.map((achievement, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {achievement.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {achievement.title}
              </h3>

              <p className="text-slate-400 mt-4 leading-8">
                {achievement.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;
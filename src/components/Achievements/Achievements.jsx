import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaJava,
  FaBriefcase,
  FaLaptopCode,
} from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      year: "2026",
      icon: <FaGraduationCap />,
      title: "B.Tech in Computer Science & Engineering",
      organization: "Jagannath University",
      description:
        "Completed B.Tech (CSE) with 80.86%, achieving First Division.",
    },
    {
      year: "2025",
      icon: <FaJava />,
      title: "NPTEL Programming in Java",
      organization: "IIT Kharagpur • NPTEL",
      description:
        "Successfully completed the 12-week Programming in Java course and earned an Elite certificate with a score of 68%.",
    },
    {
      year: "2025",
      icon: <FaBriefcase />,
      title: "Software Engineering Job Simulation",
      organization: "JPMorgan Chase & Co. • Forage",
      description:
        "Completed a practical software engineering job simulation involving real-world development tasks and engineering workflows.",
    },
    {
      year: "2026",
      icon: <FaLaptopCode />,
      title: "Full-Stack & AI Projects",
      organization: "CareerMate AI • YojanaSetu",
      description:
        "Built and deployed full-stack applications using React, Node.js, Express, MongoDB and AI technologies to solve real-world problems.",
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
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-blue-400 font-semibold tracking-wider">
            ACHIEVEMENTS
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Milestones & Achievements
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto leading-8">
            A collection of academic milestones, professional experiences,
            certifications and projects that represent my growth as a
            software developer.
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="group bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-start gap-6">

                {/* Icon */}
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-2xl group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                  {achievement.icon}
                </div>

                <div className="flex-1">

                  {/* Year */}
                  <span className="inline-block text-blue-400 font-semibold text-sm mb-3">
                    {achievement.year}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white leading-tight">
                    {achievement.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-blue-300 mt-3 font-medium">
                    {achievement.organization}
                  </p>

                  {/* Description */}
                  <p className="text-slate-400 mt-4 leading-7">
                    {achievement.description}
                  </p>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Achievements;
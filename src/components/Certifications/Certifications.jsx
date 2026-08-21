import { motion } from "framer-motion";
import {
  FaAward,
  FaLaptopCode,
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

function Certifications() {
  const certifications = [
    {
      title: "Programming in Java",
      organization: "NPTEL • IIT Kharagpur",
      year: "2025",
      description:
        "Completed the 12-week Programming in Java course offered through NPTEL. Earned an Elite certificate with a score of 68%.",
     icon: <FaLaptopCode />,
      link: "#",
    },
    {
      title: "Introduction to Operating Systems",
      organization: "NPTEL • IIT Madras",
      year: "2024",
      description:
        "Completed the 8-week Introduction to Operating Systems course offered through NPTEL.",
      icon: <FaLaptopCode />,
      link: "#",
    },
    {
      title: "Software Engineering Job Simulation",
      organization: "JPMorgan Chase & Co. • Forage",
      year: "2025",
      description:
        "Completed a practical software engineering job simulation focused on real-world development tasks and engineering workflows.",
      icon: <FaCertificate />,
      link: "#",
    },
    {
      title: "Professional Skills",
      organization: "IBM SkillsBuild",
      year: "2025",
      description:
        "Completed professional skills training through IBM SkillsBuild, developing workplace and career-ready capabilities.",
      icon: <FaAward />,
      link: "#",
    },
    {
      title: "Project-Based Learning & Design Thinking",
      organization: "IBM SkillsBuild",
      year: "2025",
      description:
        "Completed training focused on project-based learning and design thinking approaches for solving problems effectively.",
      icon: <FaAward />,
      link: "#",
    },
    {
      title: "Information Technology Fundamentals",
      organization: "IBM SkillsBuild",
      year: "2025",
      description:
        "Completed foundational training covering important information technology concepts and skills.",
      icon: <FaLaptopCode />,
      link: "#",
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-24"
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
            Certifications
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Certifications & Training
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            Professional certifications and training that complement my
            software development and engineering skills.
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((certificate, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-800 border border-slate-700 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-3xl text-blue-400 group-hover:text-blue-300 transition">
                {certificate.icon}
              </div>

              {/* Year */}
              <p className="text-blue-400 text-sm font-semibold mt-6">
                {certificate.year}
              </p>

              {/* Title */}
              <h3 className="text-2xl font-bold mt-2">
                {certificate.title}
              </h3>

              {/* Organization */}
              <p className="text-slate-300 mt-3 font-medium">
                {certificate.organization}
              </p>

              {/* Description */}
              <p className="text-slate-400 mt-5 leading-7">
                {certificate.description}
              </p>

              {/* Button */}
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-7 text-blue-400 hover:text-blue-300 font-semibold transition"
              >
                View Certificate
                <FaExternalLinkAlt className="text-sm" />
              </a>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Certifications;
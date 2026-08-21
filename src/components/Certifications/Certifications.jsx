import { motion } from "framer-motion";
import {
  FaAward,
  FaLaptopCode,
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

import nptelJava from "../../assets/certificates/nptel-java.pdf";
import nptelOS from "../../assets/certificates/nptel-os.pdf";
import jpmorgan from "../../assets/certificates/jp-morgan.png";
import ibmProfessional from "../../assets/certificates/ibm-professional.jpg";
import ibmProject from "../../assets/certificates/ibm-project.jpg";
import ibmIT from "../../assets/certificates/ibm-it.jpg";

function Certifications() {
  const certifications = [
    {
      title: "Programming in Java",
      organization: "NPTEL • IIT Kharagpur",
      year: "2025",
      description:
        "Completed the 12-week Programming in Java course offered through NPTEL and earned an Elite certificate with a score of 68%.",
      icon: <FaLaptopCode />,
      file: nptelJava,
      type: "pdf",
    },

    {
      title: "Introduction to Operating Systems",
      organization: "NPTEL • IIT Madras",
      year: "2024",
      description:
        "Completed the Introduction to Operating Systems course offered through NPTEL.",
      icon: <FaLaptopCode />,
      file: nptelOS,
      type: "pdf",
    },

    {
      title: "Software Engineering Job Simulation",
      organization: "JPMorgan Chase & Co. • Forage",
      year: "2025",
      description:
        "Completed a practical software engineering job simulation focused on real-world software development tasks and engineering workflows.",
      icon: <FaCertificate />,
      file: jpmorgan,
      type: "image",
    },

    {
      title: "Professional Skills",
      organization: "IBM SkillsBuild",
      year: "2024",
      description:
        "Completed professional skills training through IBM SkillsBuild, developing workplace and career-ready capabilities.",
      icon: <FaAward />,
      file: ibmProfessional,
      type: "image",
    },

    {
      title: "Project-Based Learning & Design Thinking",
      organization: "IBM SkillsBuild",
      year: "2024",
      description:
        "Completed training focused on project-based learning and design thinking approaches for solving problems effectively.",
      icon: <FaAward />,
      file: ibmProject,
      type: "image",
    },

    {
      title: "Information Technology Fundamentals",
      organization: "IBM SkillsBuild",
      year: "2024",
      description:
        "Completed foundational training covering important information technology concepts and skills.",
      icon: <FaLaptopCode />,
      file: ibmIT,
      type: "image",
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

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
              key={certificate.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group bg-slate-800 border border-slate-700 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >

              {/* Icon */}

              <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-3xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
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

              {/* View Certificate */}

              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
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
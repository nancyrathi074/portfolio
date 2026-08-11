import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaBrain,
  FaRocket,
  FaDatabase,
} from "react-icons/fa";

function About() {
  const skills = [
    {
      icon: <FaLaptopCode />,
      title: "Java Full Stack",
      desc:
        "Building enterprise-grade applications using Java, Spring Boot, REST APIs, React.js and modern software architecture.",
    },
    {
      icon: <FaDatabase />,
      title: "Backend Development",
      desc:
        "Developing scalable backend systems using Spring Boot, Node.js, Express.js, MongoDB and SQL databases.",
    },
    {
      icon: <FaBrain />,
      title: "AI Integration",
      desc:
        "Building intelligent applications by integrating Gemini AI, Groq AI and modern Large Language Models.",
    },
    {
      icon: <FaRocket />,
      title: "Problem Solving",
      desc:
        "Passionate about solving real-world problems through clean, optimized and scalable software solutions.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            About Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-4xl font-bold leading-tight">
              Java Full Stack Developer
            </h3>

            <p className="text-slate-400 mt-8 leading-9 text-lg">
              I am a Computer Science graduate with a strong passion for
              Software Engineering and Full Stack Development. My primary
              expertise is in Java, and I enjoy building scalable,
              secure and high-performance applications that solve
              real-world problems.
            </p>

            <p className="text-slate-400 mt-8 leading-9 text-lg">
              My technical expertise includes Java, Spring Boot,
              React.js, JavaScript, Node.js, Express.js and MongoDB.
              I have experience developing responsive user interfaces,
              RESTful APIs and database-driven applications using
              modern software development practices.
            </p>

            <p className="text-slate-400 mt-8 leading-9 text-lg">
              I also enjoy integrating Artificial Intelligence into web
              applications using technologies such as Gemini AI and
              Groq AI. Through projects like CareerMate AI, I have
              explored how AI can improve resume analysis, interview
              preparation and personalized career guidance.
            </p>

            <p className="text-slate-400 mt-8 leading-9 text-lg">
              I believe in writing clean, maintainable and efficient
              code while continuously improving my skills through
              hands-on projects, problem solving and learning modern
              technologies.
            </p>

            <p className="text-slate-400 mt-8 leading-9 text-lg">
              I am currently looking for opportunities as a Java Full
              Stack Developer or Software Engineer where I can
              contribute to impactful projects, collaborate with
              experienced teams and continue growing as a developer.
            </p>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid gap-6">

              {skills.map((item, index) => (

                <div
                  key={index}
                  className="bg-slate-800 rounded-2xl border border-slate-700 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300 p-8"
                >
                  <div className="text-4xl text-blue-400 mb-5">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-semibold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 leading-8">
                    {item.desc}
                  </p>

                </div>

              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
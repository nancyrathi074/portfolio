import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import profile from "../../assets/images/nancy.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 text-white flex items-center pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <p className="text-blue-400 text-xl font-medium mb-4">
              Hello, I'm 👋
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Nancy Rathee
            </h1>

            <div className="mt-6 min-h-[60px]">
              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  2000,
                  "Full Stack Developer",
                  2000,
                  "React Developer",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-3xl md:text-4xl font-semibold text-blue-400"
              />
            </div>

            <p className="text-slate-400 mt-3 text-lg">
              Computer Science Engineer • React Developer • AI Enthusiast
            </p>

            <p className="mt-8 text-lg leading-8 text-slate-300 max-w-xl mx-auto lg:mx-0">
              I build responsive, scalable and user-friendly web applications
              using React, Node.js, Express, MongoDB and Artificial Intelligence.
              Passionate about solving real-world problems through clean,
              efficient code and modern UI design.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-5 mt-10">

              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
              >
                View My Work →
              </a>

              <a
                href="/resume.pdf"
                className="border border-blue-500 hover:bg-blue-600 px-8 py-3 rounded-xl font-semibold transition duration-300"
              >
                Download CV
              </a>

            </div>

            <div className="flex justify-center lg:justify-start gap-6 mt-10">

              <a
                href="https://github.com/YOUR_GITHUB_USERNAME"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub
                  className="text-4xl hover:text-blue-500 hover:scale-110 transition duration-300"
                />
              </a>

              <a
                href="https://linkedin.com/in/nancyrathee"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin
                  className="text-4xl hover:text-blue-500 hover:scale-110 transition duration-300"
                />
              </a>

            </div>

          </motion.div>

          {/* RIGHT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-1 lg:order-2"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-blue-600 blur-[110px] opacity-30"></div>

              <img
                src={profile}
                alt="Nancy Rathee"
                className="
                  relative
                  w-72
                  sm:w-80
                  md:w-96
                  lg:w-[430px]
                  rounded-[35px]
                  border-4
                  border-slate-700
                  shadow-[0_0_60px_rgba(59,130,246,.25)]
                  object-cover
                  transition-all
                  duration-500
                  hover:scale-105
                  hover:shadow-[0_0_90px_rgba(59,130,246,.45)]
                "
              />

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
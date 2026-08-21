import { motion } from "framer-motion";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
      className="bg-slate-900 text-white py-24"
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
            Education
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Academic Journey
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            My academic background has provided a strong foundation in
            Computer Science, software engineering, programming, databases,
            algorithms and modern web technologies.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-slate-800 rounded-3xl border border-slate-700 p-10 hover:border-blue-500 transition-all duration-300"
        >

          <div className="flex flex-col md:flex-row items-start gap-8">

            <div className="text-6xl text-blue-400">
              <FaGraduationCap />
            </div>

            <div className="flex-1">

              <h3 className="text-3xl font-bold">
                Bachelor of Engineering
              </h3>

              <h4 className="text-xl text-blue-400 mt-2">
                Computer Science Engineering
              </h4>

              <div className="mt-8 grid md:grid-cols-2 gap-6">

                <div className="bg-slate-900 rounded-2xl p-6">
                  <FaUniversity className="text-3xl text-blue-400 mb-3" />

                  <h4 className="font-semibold">
                  University
                  </h4>

                  <p className="text-slate-400 mt-2">
                    Jagannath University 
                    <p>Delhi</p>
                  </p>
                </div>

                <div className="bg-slate-900 rounded-2xl p-6">

                  <h4 className="font-semibold">
                    Duration
                  </h4>

                  <p className="text-slate-400 mt-2">
                    2022 – 2026
                  </p>

                </div>

                <div className="bg-slate-900 rounded-2xl p-6">

                  <h4 className="font-semibold">
                    CGPA
                  </h4>

                  <p className="text-slate-400 mt-2">
                    8.09/10
                  </p>

                </div>

                <div className="bg-slate-900 rounded-2xl p-6">

                  <h4 className="font-semibold">
                    Relevant Coursework
                  </h4>

                  <p className="text-slate-400 mt-2">
                    Data Structures, Algorithms,
                    DBMS, Operating Systems,
                    Computer Networks,
                    Software Engineering
                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Education;
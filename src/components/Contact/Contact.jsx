import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-blue-400 font-semibold">
            CONTACT
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Let's Connect
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            I'm currently looking for Software Engineer opportunities.
            Feel free to reach out for collaborations or job opportunities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          <div className="space-y-6">

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-5 border border-slate-700 hover:border-blue-500 transition">
              <FaEnvelope className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-slate-400">
                  nancyrathi074@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-5 border border-slate-700 hover:border-blue-500 transition">
              <FaLinkedin className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-semibold">LinkedIn</h3>
                <a
                  href="https://linkedin.com/in/nancyrathee"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-blue-400"
                >
                  linkedin.com/in/nancyrathee
                </a>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-5 border border-slate-700 hover:border-blue-500 transition">
              <FaGithub className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-semibold">GitHub</h3>
                <a
                  href="https://github.com/YOUR_GITHUB_USERNAME"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-blue-400"
                >
                  github.com/YOUR_GITHUB_USERNAME
                </a>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-5 border border-slate-700 hover:border-blue-500 transition">
              <FaPhoneAlt className="text-3xl text-blue-500" />
              <div>
                <h3 className="font-semibold">Availability</h3>
                <p className="text-slate-400">
                  Open to Full-Time Opportunities
                </p>
              </div>
            </div>

          </div>

          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">

            <h3 className="text-2xl font-bold mb-6">
              Send a Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 rounded-xl p-4 outline-none border border-slate-700 focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 rounded-xl p-4 outline-none border border-slate-700 focus:border-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-slate-900 rounded-xl p-4 outline-none border border-slate-700 focus:border-blue-500 resize-none"
              ></textarea>

              <button
                className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-xl font-semibold"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
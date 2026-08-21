import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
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
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Let's Connect
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-8">
            I'm open to Java Developer, Full Stack Developer and
            Software Engineer opportunities. Feel free to reach out
            if you'd like to discuss an opportunity or collaboration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-5">

              {/* Email */}

              <a
                href="mailto:nancyrathi074@gmail.com"
                className="flex items-center gap-5 bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center">
                  <FaEnvelope className="text-2xl text-blue-400" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    Email
                  </p>

                  <p className="font-semibold mt-1">
                    nancyrathi074@gmail.com
                  </p>
                </div>
              </a>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/nancyrathee"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center">
                  <FaLinkedin className="text-2xl text-blue-400" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    LinkedIn
                  </p>

                  <p className="font-semibold mt-1">
                    linkedin.com/in/nancyrathee
                  </p>
                </div>
              </a>

              {/* GitHub */}

              <a
                href="https://github.com/nancyrathi074"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center">
                  <FaGithub className="text-2xl text-blue-400" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    GitHub
                  </p>

                  <p className="font-semibold mt-1">
                    github.com/nancyrathi074
                  </p>
                </div>
              </a>

              {/* Location */}

              <div className="flex items-center gap-5 bg-slate-800 border border-slate-700 rounded-2xl p-6">
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-2xl text-blue-400" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    Location
                  </p>

                  <p className="font-semibold mt-1">
                    Delhi NCR, India
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-800 border border-slate-700 rounded-3xl p-8 md:p-10"
          >
            <h3 className="text-3xl font-bold">
              Send Me a Message
            </h3>

            <p className="text-slate-400 mt-3">
              Have an opportunity or question? I'd love to hear from you.
            </p>

            <form
              action="mailto:nancyrathi074@gmail.com"
              method="POST"
              encType="text/plain"
              className="mt-8 space-y-5"
            >
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="Name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="Email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Message
                </label>

                <textarea
                  name="Message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-xl font-semibold transition"
              >
                <FaPaperPlane />
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
import { motion } from "framer-motion"
import { useState } from "react"

import Particles from "react-tsparticles"
import { loadFull } from "tsparticles"
import { TypeAnimation } from "react-type-animation"

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,
  },
}

const particlesInit = async (main) => {
  await loadFull(main)
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main className="min-h-screen bg-[#020617] text-white overflow-hidden scroll-smooth">

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: {
          enable: false,
        },

        background: {
          color: "transparent",
        },

        fpsLimit: 60,

        particles: {
          color: {
            value: "#3b82f6",
          },

          links: {
            color: "#3b82f6",
            distance: 150,
            enable: true,
            opacity: 0.15,
            width: 1,
          },

          move: {
            enable: true,
            speed: 1,
          },

          number: {
            value: 50,
          },

          opacity: {
            value: 0.2,
          },

          size: {
            value: {
              min: 1,
              max: 3,
            },
          },
        },
      }}

      className="absolute inset-0 -z-10"
    />

      {/* BACKGROUND EFFECT */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#020617]/70 border-b border-slate-800">

        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <h1 className="text-2xl font-black tracking-wide">
            <span className="text-white">Leandro</span>
            <span className="text-blue-500">.</span>
          </h1>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 text-slate-300">

            <a
              href="#skills"
              className="hover:text-blue-400 transition duration-300"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="hover:text-blue-400 transition duration-300"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="hover:text-blue-400 transition duration-300"
            >
              Contact
            </a>

          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-3xl"
          >
            ☰
          </button>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden px-6 pb-6 flex flex-col gap-4 text-slate-300 bg-[#020617]/95 backdrop-blur-xl"
          >

            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition"
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition"
            >
              Contact
            </a>

          </motion.div>

        )}

      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6">

        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-20 items-center relative z-10">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="text-blue-400 font-semibold tracking-[4px] mb-5 uppercase">
              Technical Support Analyst
            </p>

            <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8">
              Leandro
              <span className="block text-blue-500">
                Barbosa
              </span>
            </h1>

            <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-xl">
              Focused on automation, Linux environments,
              internal systems, Node.js, troubleshooting,
              process optimization and operational efficiency.
            </p>

            <div className="flex gap-5 flex-wrap">

              <a
                href="https://github.com/leandroli09"
                target="_blank"
                className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-blue-500/20"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                className="border border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold"
              >
                LinkedIn
              </a>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center">

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative animate-[float_6s_ease-in-out_infinite]"
            >

              <div className="absolute inset-0 bg-blue-500 blur-[120px] opacity-30 rounded-full"></div>

              <div className="relative overflow-hidden rounded-[40px] border border-slate-700 bg-slate-900/40 backdrop-blur-sm p-2 hover:scale-[1.02] transition duration-500">

                <img
                  src="/profile.jpg"
                  alt="Leandro Barbosa"
                  className="w-[350px] h-[450px] object-cover rounded-[30px]"
                />

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* TERMINAL SECTION */}

      <section className="py-32 px-6">

        <div className="max-w-5xl mx-auto">

          <div className="bg-[#0b1220] border border-slate-800 rounded-[30px] overflow-hidden shadow-2xl shadow-blue-500/10">

            {/* TOP BAR */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-800 bg-slate-900">

              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>

              <p className="ml-4 text-slate-400 text-sm">
                leandro@linux:~$
              </p>

            </div>

            {/* TERMINAL BODY */}
            <div className="p-8 font-mono text-sm md:text-base leading-8">

              <p className="text-green-400">
                $ whoami
              </p>

              <p className="text-slate-300 mb-6">
                Technical Support Analyst
              </p>

              <p className="text-green-400">
                $ skills --list
              </p>

              <p className="text-slate-300 mb-6">
                Linux, Node.js, Automation, SQLite,
                Troubleshooting, Networking, Internal Systems
              </p>

              <p className="text-green-400">
                $ current_focus
              </p>

              <p className="text-slate-300 mb-6">
                Automation systems, operational optimization
                and infrastructure solutions.
              </p>

              <p className="text-green-400">
                $ status
              </p>

              <TypeAnimation
                sequence={[
                  "Available for opportunities_",
                  2000,
                  "Building automation systems_",
                  2000,
                  "Optimizing infrastructure_",
                  2000,
                  "Developing internal solutions_",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-blue-400"
              />

            </div>

          </div>

        </div>

      </section>

      {/* GITHUB STATS */}

      <section className="py-32 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="mb-16">

            <p className="text-blue-400 uppercase tracking-[4px] mb-4">
              GitHub
            </p>

            <h2 className="text-5xl font-bold">
              Activity & Statistics
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* STATS */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-[30px] p-6 hover:border-blue-500 transition duration-500">

              <img
                src="https://github-readme-stats.vercel.app/api?username=leandroli09&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0B1220"
                alt="GitHub Stats"
                className="w-full"
              />

            </div>

            {/* LANGUAGES */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-[30px] p-6 hover:border-blue-500 transition duration-500">

              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=leandroli09&layout=compact&theme=tokyonight&hide_border=true&bg_color=0B1220"
                alt="Top Languages"
                className="w-full"
              />

            </div>

          </div>

        </div>

      </section>

      {/* EXPERIENCE SECTION */}

      <section className="py-32 px-6">

        <div className="max-w-5xl mx-auto">

          <div className="mb-20">

            <p className="text-blue-400 uppercase tracking-[4px] mb-4">
              Experience
            </p>

            <h2 className="text-5xl font-bold">
              Professional Journey
            </h2>

          </div>

          <div className="relative border-l border-slate-800 ml-4 space-y-16">

            {/* ITEM */}
            <div className="relative pl-12">

              <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div>

              <p className="text-blue-400 mb-2">
                Current
              </p>

              <h3 className="text-3xl font-bold mb-4">
                Technical Support Analyst
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Working with operational support, internal systems,
                automation, Linux environments, troubleshooting,
                infrastructure and process optimization.
              </p>

            </div>

            {/* ITEM */}
            <div className="relative pl-12">

              <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50"></div>

              <p className="text-cyan-400 mb-2">
                Automation
              </p>

              <h3 className="text-3xl font-bold mb-4">
                Systems & Automation
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Development of automation systems, operational reports,
                internal dashboards, workflow optimization and monitoring
                solutions using Node.js and SQLite.
              </p>

            </div>

            {/* ITEM */}
            <div className="relative pl-12">

              <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50"></div>

              <p className="text-purple-400 mb-2">
                Infrastructure
              </p>

              <h3 className="text-3xl font-bold mb-4">
                Linux & Networking
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Experience with Linux systems, SSH access,
                monitoring, technical troubleshooting and
                infrastructure support.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="py-32 px-6"
      >

        <div className="max-w-6xl mx-auto">

          <div className="mb-16">

            <p className="text-blue-400 uppercase tracking-[4px] mb-4">
              Skills
            </p>

            <h2 className="text-5xl font-bold">
              Technologies & Expertise
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {/* BACKEND */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >

              <h3 className="text-2xl font-bold mb-6 text-blue-400">
                Backend
              </h3>

              <div className="flex flex-wrap gap-3">

                {["Node.js", "JavaScript", "SQLite", "APIs"].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 hover:bg-blue-500 transition px-4 py-2 rounded-xl"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

            {/* INFRASTRUCTURE */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >

              <h3 className="text-2xl font-bold mb-6 text-blue-400">
                Infrastructure
              </h3>

              <div className="flex flex-wrap gap-3">

                {["Linux", "SSH", "Monitoring", "Networking"].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 hover:bg-blue-500 transition px-4 py-2 rounded-xl"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

            {/* OPERATIONS */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >

              <h3 className="text-2xl font-bold mb-6 text-blue-400">
                Operations
              </h3>

              <div className="flex flex-wrap gap-3">

                {[
                  "Automation",
                  "Troubleshooting",
                  "Internal Systems",
                  "Technical Support",
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 hover:bg-blue-500 transition px-4 py-2 rounded-xl"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="py-32 px-6"
      >

        <div className="max-w-6xl mx-auto">

          <div className="mb-16">

            <p className="text-blue-400 uppercase tracking-[4px] mb-4">
              Projects
            </p>

            <h2 className="text-5xl font-bold">
              Featured Projects
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* PROJECT 1 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >

              <div className="flex items-center justify-between mb-6">

                <h3 className="text-2xl font-bold">
                  Internal System
                </h3>

                <span className="text-blue-400">
                  Node.js
                </span>

              </div>

              <p className="text-slate-400 leading-relaxed mb-8">
                Internal management and operational support system
                developed with Node.js, SQLite and automation
                resources focused on operational efficiency.
              </p>

              <div className="flex gap-3 flex-wrap">

                {["Node.js", "SQLite", "Automation"].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 px-4 py-2 rounded-xl"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

            {/* PROJECT 2 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >

              <div className="flex items-center justify-between mb-6">

                <h3 className="text-2xl font-bold">
                  Automation Reports
                </h3>

                <span className="text-blue-400">
                  Linux
                </span>

              </div>

              <p className="text-slate-400 leading-relaxed mb-8">
                Automation platform for operational reports,
                monitoring, technician management and workflow
                optimization.
              </p>

              <div className="flex gap-3 flex-wrap">

                {["Linux", "JavaScript", "Reports"].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 px-4 py-2 rounded-xl"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-32 px-6"
      >

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-blue-400 uppercase tracking-[4px] mb-4">
            Contact
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Let's Work Together
          </h2>

          <p className="text-slate-400 text-xl leading-relaxed mb-10">
            Available for opportunities involving automation,
            infrastructure, technical support and internal systems.
          </p>

          <div className="flex justify-center gap-5 flex-wrap">

            <a
              href="mailto:leandrobarol2009@gmail.com"
              className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-blue-500/20"
            >
              Send Email
            </a>

            <a
              href="https://github.com/leandroli09"
              target="_blank"
              className="border border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold"
            >
              GitHub
            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">

        <p>
          © 2026 Leandro Barbosa — Portfolio
        </p>

      </footer>

    </main>
    
  )
}

export default App
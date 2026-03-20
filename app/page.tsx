"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
export default function Home() {

  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden px-8">

      <Navbar />

{/* ================= HERO ================= */}
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  className="min-h-screen flex items-center max-w-6xl mx-auto gap-16"
>

  <motion.div
    className="flex-1"
    initial="hidden"
    animate="show"
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.15
        }
      }
    }}
  >

    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
      }}
      className="flex items-center gap-4 mb-6"
    >
      <img src="/images/msu.png" className="w-10 h-10" />
      <div>
        <p className="text-sm opacity-70">
          Bachelor of Science in Computer Science (SWE Focused)
        </p>
        <p className="text-xs opacity-50">
          Dean’s List • Presidential Scholarship (Top 1% at MSU)
        </p>
      </div>
    </motion.div>

    <motion.h1
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
      }}
      className="text-6xl font-bold mb-4"
    >
      Pranav Talwar
    </motion.h1>

    <motion.h2
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
      }}
      className="text-xl opacity-70 mb-6"
    >
      Software Engineer with Enterprise Systems Experience
    </motion.h2>

    <motion.p
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
      }}
      className="max-w-2xl opacity-70 leading-relaxed"
    >
      I am a Computer Science student with hands-on experience working across enterprise IT systems and full stack software development.
      My work focuses on understanding how real systems behave at scale, identifying root causes of issues, and building solutions that make systems more reliable and efficient over time.
      I have worked extensively with APIs, databases, identity systems, and deployment pipelines, and I bring a mindset of making solutions repeatable, testable, and maintainable.
    </motion.p>
<motion.div
  className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xl opacity-60"
  animate={{ y: [0, 10, 0] }}
  transition={{ duration: 1.2, repeat: Infinity }}
>
  ↓
</motion.div>
  </motion.div>

  <motion.div
    className="flex-1 flex justify-center"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
  >
    <img
      src="/images/profile.jpg"
      className="w-72 h-72 rounded-full object-contain border border-white/20 bg-black shadow-lg"
      alt="Pranav Talwar"
    />
  </motion.div>

</motion.section>

{/* ================= SKILLS ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 border-t border-white/10 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-6"
  >
    Technical Skills
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    viewport={{ once: true }}
    className="opacity-70 mb-8"
  >
    My experience spans software engineering, enterprise IT systems, cloud infrastructure, and data-driven applications.
  </motion.p>

  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.08
        }
      }
    }}
    className="space-y-4 text-sm opacity-80"
  >

    {[
      "Languages: Python, JavaScript, TypeScript, SQL, C++, Swift, HTML, CSS",
      "Frontend: React, React Native, Next.js, Tailwind CSS",
      "Backend / APIs: Flask, PHP, WebSockets, REST APIs, CSV import & export",
      "Mobile Development: Android Studio, Android SDK, Firebase, Google Maps SDK",
      "Cloud / DevOps: Docker, Google Cloud, AWS, Azure DevOps (CI/CD), Git",
      "Data / ML: MongoDB, Firebase, TensorFlow, PyTorch",
      "IT / Enterprise (Platforms): Azure AD (IAM), MECM/SCCM, MDT Imaging, OSD, BitLocker, Jira, Kayako",
      "IT / Enterprise (Operations): ITSM workflows, endpoint provisioning, MFA/VPN support, runbooks, KB documentation"
    ].map((text, i) => (
      <motion.p
        key={i}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0 }
        }}
        whileHover={{ x: 6 }}
        className="cursor-default"
      >
        <span className="font-semibold text-white">
          {text.split(":")[0]}:
        </span>{" "}
        {text.split(":")[1]}
      </motion.p>
    ))}

  </motion.div>

</motion.section>

{/* ================= COURSEWORK ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-6"
  >
    Relevant Coursework
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    viewport={{ once: true }}
    className="opacity-70 mb-10 max-w-3xl"
  >
    My coursework has built a strong foundation across programming, systems, cloud computing, and mathematical reasoning.
  </motion.p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm opacity-80">

    {/* LEFT COLUMN */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-4"
    >

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Programming & Software Development</p>
        <p>Introduction to Programming I, Introduction to Programming II, Object Oriented Software Development</p>
      </motion.div>

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Systems & Architecture</p>
        <p>Computer Organization and Architecture, Computer Graphics</p>
      </motion.div>

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Web & Mobile Development</p>
        <p>Web Application Development, Mobile Application Development</p>
      </motion.div>

    </motion.div>

    {/* RIGHT COLUMN */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-4"
    >

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Algorithms & Theory</p>
        <p>Algorithms and Data Structures, Discrete Mathematics for Computer Science</p>
      </motion.div>

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Cloud & Data Systems</p>
        <p>Information Management and the Cloud</p>
      </motion.div>

      <motion.div whileHover={{ x: 5 }}>
        <p className="font-semibold text-white mb-1">Mathematics & Statistics</p>
        <p>Linear Algebra, Statistics for Engineering</p>
      </motion.div>

    </motion.div>

  </div>

</motion.section>

{/* ================= EXPERIENCE ================= */}
{/* ================= EXPERIENCE ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 border-t border-white/10 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-10"
  >
    Experience
  </motion.h2>

  {/* ================= MIHIN ================= */}
  <motion.div
    whileHover={{ scale: 1.01 }}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="mb-16"
  >

    {/* HEADER WITH LOGO */}
    <div className="flex items-start gap-4">
      <img
        src="/images/mihin.png"
        className="w-10 h-10 object-contain mt-1 opacity-90"
      />

      <div>
        <h3 className="text-2xl font-semibold">
          IT Software Engineering Intern – Michigan Health Information Network (MiHIN)
        </h3>
        <p className="opacity-60 mb-4">Aug 2025 – Dec 2025</p>
      </div>
    </div>

    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.05
          }
        }
      }}
      className="list-disc ml-14 space-y-3 opacity-80 leading-relaxed"
    >

      {[
        "Debugged and resolved 80+ production issues weekly across frontend interfaces, backend APIs, SQL databases, and Azure AD systems by systematically isolating failure points and validating fixes across multiple layers of the application stack.",
        "Performed structured root cause analysis on complex system failures involving authentication, API responses, and data inconsistencies, ensuring issues were resolved at the source rather than applying temporary fixes.",
        "Designed and implemented reusable SQL validation queries and data checks to improve data integrity, accelerate debugging workflows, and reduce repeated investigation effort across similar incidents.",
        "Worked extensively with REST APIs and backend services to trace request flows, identify breakdowns in data pipelines, and verify correct system behavior under real-world usage conditions.",
        "Collaborated with software engineers, QA teams, and system stakeholders to validate fixes, reproduce issues reliably, and ensure consistent behavior across environments.",
        "Created detailed runbooks, debugging guides, and knowledge base documentation that improved team efficiency and enabled faster onboarding for new team members.",
        "Investigated identity and access issues including MFA, VPN access, and role-based permissions within Azure AD, ensuring secure and reliable authentication flows.",
        "Captured logs, telemetry, and reproducible debugging steps for each issue, enabling more efficient cross-team collaboration and long-term issue tracking.",
        "Improved system reliability by identifying recurring failure patterns and implementing structured workflows and validation steps to prevent repeated incidents.",
        "Strengthened overall system stability by combining software-level debugging with enterprise IT awareness, bridging the gap between development and operational environments."
      ].map((item, i) => (
        <motion.li
          key={i}
          variants={{
            hidden: { opacity: 0, y: 15 },
            show: { opacity: 1, y: 0 }
          }}
          whileHover={{ x: 5 }}
        >
          {item}
        </motion.li>
      ))}

    </motion.ul>
  </motion.div>


  {/* ================= FRIB ================= */}
  <motion.div
    whileHover={{ scale: 1.01 }}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    viewport={{ once: true }}
  >

    {/* HEADER WITH LOGO */}
    <div className="flex items-start gap-4">
      <img
        src="/images/frib.png"
        className="w-10 h-10 object-contain mt-1 opacity-90"
      />

      <div>
        <h3 className="text-2xl font-semibold">
          IT Software Engineering Intern – U.S. Department of Energy (FRIB)
        </h3>
        <p className="opacity-60 mb-4">Apr 2025 – Sept 2025</p>
      </div>
    </div>

    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.05
          }
        }
      }}
      className="list-disc ml-14 space-y-3 opacity-80 leading-relaxed"
    >

      {[
        "Managed large-scale deployment of 140+ enterprise Windows devices using MDT and MECM while improving deployment workflows through scripting, validation checks, and standardized configuration processes.",
        "Enhanced deployment pipelines by introducing automated validation steps that reduced configuration errors and ensured consistency across all deployed systems.",
        "Troubleshot complex imaging and configuration failures by analyzing system logs, identifying root causes, and implementing fixes that improved deployment success rates.",
        "Applied software engineering thinking to infrastructure processes by optimizing workflows, reducing redundancy, and improving reliability of deployment systems.",
        "Worked with staged rollout strategies and device collections to ensure controlled, reliable, and scalable software and system deployments.",
        "Supported endpoint lifecycle management including provisioning, updates, and system validation to maintain operational consistency across devices.",
        "Assisted with BitLocker encryption validation and security compliance checks to ensure systems met enterprise security standards.",
        "Documented deployment processes, troubleshooting steps, and system improvements to enhance team efficiency and knowledge sharing.",
        "Reduced manual configuration effort by identifying opportunities for automation and streamlining repetitive system setup tasks.",
        "Contributed to building scalable and reliable infrastructure systems by combining hands-on IT operations with structured, engineering-driven problem solving."
      ].map((item, i) => (
        <motion.li
          key={i}
          variants={{
            hidden: { opacity: 0, y: 15 },
            show: { opacity: 1, y: 0 }
          }}
          whileHover={{ x: 5 }}
        >
          {item}
        </motion.li>
      ))}

    </motion.ul>
  </motion.div>

</motion.section>

{/* ================= WHY ME ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 border-t border-white/10 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-6"
  >
    Why I’m a Strong Fit
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.01 }}
    className="opacity-70 leading-relaxed max-w-4xl"
  >
    When I approach a problem, I naturally break it down into the situation, what needs to be done, how I’m going to solve it, and what the result should look like. That mindset has helped me work effectively in real environments where systems are complex and interconnected. At MiHIN, handling around 80 issues per week taught me how to stay calm under pressure, prioritize effectively, and deliver solutions that are both accurate and reliable. I’m someone who can work independently and take full ownership of problems, but I also work extremely well in teams by communicating clearly, documenting thoroughly, and ensuring alignment across everyone involved. I don’t just focus on one part of a system, I try to understand how everything connects, from frontend behavior to APIs, databases, and identity systems, which makes my problem solving much more effective. I also don’t like temporary fixes. If something is repetitive or inefficient, I look for ways to improve it through automation, better workflows, or cleaner system design. Over time, this mindset has helped me contribute to systems that are more stable and easier to maintain. I take feedback seriously, continuously look for ways to improve, and focus on being someone that teams can rely on both technically and professionally. Overall, I bring a combination of strong technical understanding, real-world experience, and a mindset focused on long-term impact rather than short-term fixes.
  </motion.p>

</motion.section>
  {/* ================= CONTACT ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 border-t border-white/10 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-6"
  >
    Contact Me
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    viewport={{ once: true }}
    className="opacity-70 mb-6"
  >
    Feel free to reach out for opportunities, collaborations, or conversations.
  </motion.p>

  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.1
        }
      }
    }}
    className="space-y-3 opacity-80"
  >

    <motion.p
      variants={{
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
      }}
      whileHover={{ x: 5 }}
    >
      Email: talwarpr@msu.edu
    </motion.p>

    <motion.p
      variants={{
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
      }}
      whileHover={{ x: 5 }}
    >
      Phone: (517) 303-2169
    </motion.p>

    <motion.p
      variants={{
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
      }}
      whileHover={{ x: 5 }}
    >
      LinkedIn:{" "}
      <a
        href="https://www.linkedin.com/in/talwarpr"
        target="_blank"
        className="underline hover:text-white transition"
      >
        linkedin.com/in/talwarpr
      </a>
    </motion.p>

  </motion.div>

</motion.section>

{/* ================= FEEDBACK ================= */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="py-24 border-t border-white/10 max-w-6xl mx-auto"
>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-4xl font-bold mb-6"
  >
    Always Improving
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    viewport={{ once: true }}
    className="opacity-70 mb-6"
  >
    I am always looking to improve and grow. Any feedback is genuinely appreciated.
  </motion.p>

  <motion.button
    onClick={() => {
  setSubmitted(false);
  setOpen(true);
}}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-white text-black px-6 py-3 rounded-lg"
  >
    Share Feedback
  </motion.button>

</motion.section>

{/* FEEDBACK MODAL */}
<AnimatePresence>
  {open && (
    <motion.div
      className="fixed inset-0 bg-black/80 flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white text-black w-full max-w-md p-6 rounded-t-xl"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
      >

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-xl font-semibold mb-4">Feedback</h3>

              <input placeholder="Name" className="w-full mb-3 p-2 border"/>
              <input placeholder="Email" className="w-full mb-3 p-2 border"/>
              <textarea placeholder="Message" className="w-full mb-3 p-2 border"/>

              <button
                onClick={() => setSubmitted(true)}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Submit
              </button>

              <button
                onClick={() => setOpen(false)}
                className="ml-4 text-sm"
              >
                Close
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <h3 className="text-xl font-semibold mb-4">
                Thanks for your feedback!
              </h3>

              <p className="opacity-70 mb-6">
                I really appreciate you taking the time.
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setOpen(false);
                }}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </main>
  );
}



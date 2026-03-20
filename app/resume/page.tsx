"use client";

import Navbar from "@/components/Navbar";

export default function Resume() {
  return (
    <main className="min-h-screen bg-black text-white pt-24 px-6">

      <Navbar />

      <div className="max-w-5xl mx-auto flex flex-col gap-12">

        {/* HEADER */}
        <div className="flex justify-between items-start flex-wrap gap-4">

          <div>
            <h1 className="text-4xl font-bold">Pranav Talwar</h1>
            <p className="opacity-60 mt-2 text-sm">
              Novi, MI • (517) 303-2169 • talwarpr@msu.edu
            </p>
            <p className="opacity-60 text-sm">
              LinkedIn • github.com/9r4n4v • F1 STEM CPT & OPT Eligible
            </p>
          </div>

          <a
            href="/resume.pdf"
            download
            className="bg-white text-black px-4 py-2 rounded-lg hover:opacity-80"
          >
            Download PDF
          </a>

        </div>

        {/* SUMMARY */}
        <section>
          <h2 className="text-xl font-semibold mb-3 border-b border-white/10 pb-2">
            Summary
          </h2>

          <p className="opacity-80 leading-relaxed">
            Software Engineering and CS senior with hands on IT and full stack experience building internal tools and user facing systems.
            Delivered React features, Flask APIs, and WebSocket based real time systems backed by SQL and Firebase, deployed using Docker on Google Cloud.
            Experienced in enterprise identity systems including Azure AD, MFA, VPN, and access troubleshooting.
            Strong in ticket driven root cause analysis, log validation, staged rollouts, and runbook documentation.
          </p>
        </section>

        {/* PROJECTS */}
        <section>
          <h2 className="text-xl font-semibold mb-4 border-b border-white/10 pb-2">
            Projects
          </h2>

          {/* ANDROID APP */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg">
              Android STEM Club Finder
            </h3>
            <p className="text-sm opacity-50 mb-2">
              Android • Java • Kotlin • Firebase • SQL • Google Maps • Sensors • REST APIs
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Built end to end Android features connecting UI, backend, and database systems</li>
              <li>Implemented location based nearest club detection using accelerometer gesture input</li>
              <li>Integrated Firebase and SQL based backend for structured event data</li>
              <li>Collaborated via Git workflows and QA style validation for production quality fixes</li>
            </ul>
          </div>

          {/* AR */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg">
              AR Whiteboard World Anchored Gesture Drawing
            </h3>
            <p className="text-sm opacity-50 mb-2">
              Python • OpenCV • MediaPipe • Computer Vision • Homography • Real Time Systems
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Built real time AR drawing system anchored using homography transforms</li>
              <li>Implemented gesture controls with debounce logic and state management</li>
              <li>Designed dynamic drawing tools with brush, eraser, and pinch scaling</li>
              <li>Engineered low latency RGBA overlay pipeline for stable rendering</li>
            </ul>
          </div>

          {/* PORTFOLIO */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg">
              Full Stack Portfolio Platform
            </h3>
            <p className="text-sm opacity-50 mb-2">
              Next.js • React • Flask • WebSockets • SQL • Docker • Google Cloud
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Built real time full stack system with WebSocket based messaging</li>
              <li>Developed REST APIs for auth, messaging, feedback, and data management</li>
              <li>Implemented SQL persistence and CSV pipelines for structured data handling</li>
              <li>Containerized and deployed on Google Cloud with production workflows</li>
            </ul>
          </div>

          {/* C++ */}
          <div>
            <h3 className="font-semibold text-lg">
              C++ Game Systems Project
            </h3>
            <p className="text-sm opacity-50 mb-2">
              C++ • OOP • AI • Physics • XML Persistence
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Developed multi level game engine with modular architecture</li>
              <li>Built reusable gameplay systems and scalable level design</li>
              <li>Implemented XML save load for deterministic state recovery</li>
              <li>Applied real software engineering practices across large codebase</li>
            </ul>
          </div>

        </section>

        {/* EXPERIENCE */}
        <section>
          <h2 className="text-xl font-semibold mb-4 border-b border-white/10 pb-2">
            Experience
          </h2>

          {/* MIHIN */}
          <div className="mb-6">
            <h3 className="font-semibold">
              IT Software Engineering Intern — MiHIN
            </h3>
            <p className="text-sm opacity-50 mb-2">
              Aug 2025 – Dec 2025
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Resolved 80 plus issues weekly across frontend, APIs, SQL, and Azure AD</li>
              <li>Performed root cause analysis across UI, backend, and identity systems</li>
              <li>Built runbooks and SQL validation tools to improve support workflows</li>
              <li>Validated fixes using logs, telemetry, and reproducible test cases</li>
            </ul>
          </div>

          {/* FRIB */}
          <div>
            <h3 className="font-semibold">
              IT Software Engineering Intern — U.S. Department of Energy (FRIB)
            </h3>
            <p className="text-sm opacity-50 mb-2">
              Apr 2025 – Sept 2025
            </p>

            <ul className="list-disc ml-5 opacity-80 space-y-1">
              <li>Improved deployment pipelines using MDT and MECM across 140 devices</li>
              <li>Troubleshot imaging, deployment, and configuration failures</li>
              <li>Documented fixes and optimized device management workflows</li>
              <li>Supported BitLocker and endpoint security validation processes</li>
            </ul>
          </div>

        </section>

        {/* SKILLS */}
        <section>
          <h2 className="text-xl font-semibold mb-4 border-b border-white/10 pb-2">
            Technical Skills
          </h2>

          <p className="opacity-80 leading-relaxed">
            Python • JavaScript • TypeScript • SQL • C++ • Swift • React • Next.js • Flask • Docker • Firebase • OpenCV • WebSockets • Azure AD • MECM • Git • TensorFlow • PyTorch • MongoDB
          </p>
        </section>

      </div>

    </main>
  );
}
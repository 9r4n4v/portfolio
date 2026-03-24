"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import VoiceGuide from "@/components/VoiceGuide";
import { Github, ExternalLink } from "lucide-react";

function TypeText({ text }: { text: string }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 12);
    return () => clearInterval(interval);
  }, [text]);

  return <p className="opacity-80 leading-relaxed text-lg">{display}</p>;
}

export default function Projects() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white pt-24 px-6">
      <Navbar />

      <div className="scale-[0.9] origin-top">
        <div className="max-w-5xl mx-auto flex flex-col gap-28">

          {/* ================= AR WHITEBOARD ================= */}
          <div className={`flex flex-col gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div>
              <h1 className="text-5xl font-bold mb-3">AR Whiteboard</h1>

              <p className="opacity-70 text-lg">
                World anchored real time gesture based drawing system
              </p>

              <p className="text-base opacity-50 mt-2">
                Python • OpenCV • MediaPipe • Homography • Real Time Systems
              </p>
            </div>

            {/* HOVER VIDEO */}
            <div className="relative group rounded-xl overflow-hidden border border-white/10">
              <img
                src="/images/ar.png"
                className="w-full transition duration-300 group-hover:opacity-0"
              />

              <video
                src="/videos/ar.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full opacity-0 transition duration-300"
              />

              <div
                className="absolute inset-0"
                onMouseEnter={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement;
                  if (video) {
                    video.play();
                    video.classList.add("opacity-100");
                  }
                }}
                onMouseLeave={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement;
                  if (video) {
                    video.pause();
                    video.currentTime = 0;
                    video.classList.remove("opacity-100");
                  }
                }}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="flex flex-col gap-4">
              <TypeText text="Built a real time AR whiteboard that anchors a drawing canvas to a user defined plane using homography, keeping strokes fixed in world space as the camera moves." />

              <TypeText text="Implemented one hand gesture controls with MediaPipe including index draw and multi finger commands with debounce logic and state management." />

              <TypeText text="Developed dynamic stroke rendering with multiple tools including brush, eraser, color cycling, and pinch based sizing with live HUD feedback." />

              <TypeText text="Engineered a low latency RGBA overlay pipeline compositing drawings onto live video frames for smooth real time interaction." />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <a
                href="https://github.com/9r4n4v"
                target="_blank"
                className="border px-5 py-3 rounded-lg hover:bg-white hover:text-black transition flex items-center gap-2 text-lg"
              >
                <Github size={18} /> GitHub
              </a>

              <a
                href="/videos/ar.mp4"
                target="_blank"
                className="bg-white text-black px-5 py-3 rounded-lg flex items-center gap-2 text-lg"
              >
                <ExternalLink size={18} /> Demo
              </a>
            </div>
          </div>

          {/* ================= PORTFOLIO WEBSITE ================= */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div>
              <h1 className="text-5xl font-bold mb-3">
                Full Stack Portfolio Platform
              </h1>

              <p className="opacity-70 text-lg">
                Real time distributed portfolio system with interactive UI and backend infrastructure
              </p>

              <p className="text-base opacity-50 mt-2">
                Next.js • React • Tailwind • Flask • WebSockets • SQL • Docker • Google Cloud • REST APIs
              </p>
            </div>

            {/* IMAGE */}
            <div className="relative rounded-xl overflow-hidden border border-white/10">
              <img src="/images/portfolio.png" className="w-full" />
            </div>

            {/* DESCRIPTION */}
            <div className="flex flex-col gap-4">
              <TypeText text="Architected a full stack portfolio platform as a distributed system, separating frontend and backend layers with clearly defined API boundaries and real time communication channels." />

              <TypeText text="Engineered a real time messaging and feedback pipeline using WebSockets, enabling persistent bi directional communication and live UI updates without page refresh." />

              <TypeText text="Developed backend services in Flask with RESTful endpoints for structured data operations, integrated with SQL for normalized storage and efficient querying of project and user data." />

              <TypeText text="Implemented containerized deployment using Docker and deployed to Google Cloud, ensuring environment consistency, scalability, and production grade reliability." />

              <TypeText text="Designed a dynamic frontend using Next.js and React with optimized rendering, component level state management, and responsive UI patterns for high performance user interaction." />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <a
                href="https://github.com/9r4n4v"
                target="_blank"
                className="border px-5 py-3 rounded-lg hover:bg-white hover:text-black transition flex items-center gap-2 text-lg"
              >
                <Github size={18} /> GitHub
              </a>

              <span className="bg-white text-black px-5 py-3 rounded-lg text-lg font-medium">
                You’re on it!
              </span>
            </div>
          </div>

          {/* ================= STEM CLUB FINDER ================= */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div>
              <h1 className="text-5xl font-bold mb-3">
                Android STEM Club Finder
              </h1>

              <p className="opacity-70 text-lg">
                Mobile app for club discovery with location awareness and event integration
              </p>

              <p className="text-base opacity-50 mt-2">
                Java • Kotlin • Firebase • SQL • Google Maps • Calendar Provider • Sensors • REST APIs
              </p>
            </div>

            {/* HOVER VIDEO */}
            <div className="relative group rounded-xl overflow-hidden border border-white/10 bg-black aspect-[16/9]">
              <img
                src="/images/stemclub.png"
                className="block h-full w-full object-cover transition duration-300 group-hover:opacity-0"
              />

              <video
                src="/videos/stemclub.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 z-10 h-full w-full object-contain opacity-0 transition duration-300 group-hover:opacity-100"
              />

              <div
                className="absolute inset-0 z-20"
                onMouseEnter={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement | null;
                  if (video) {
                    video.currentTime = 0;
                    video.play().catch(() => {});
                  }
                }}
                onMouseLeave={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement | null;
                  if (video) {
                    video.pause();
                    video.currentTime = 0;
                  }
                }}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="flex flex-col gap-4">
              <TypeText text="Built Android app features in Java and Kotlin, implementing end to end flows across UI, backend logic, and database interactions with a focus on stable mobile experience." />

              <TypeText text="Implemented location and proximity logic to identify the nearest STEM club and reveal it through a shake based interaction using the phone accelerometer." />

              <TypeText text="Integrated Firebase services and worked with SQL backed club and event data hosted on MSU systems for structured information retrieval and app functionality." />

              <TypeText text="Collaborated in a team environment using Git, documented repro steps for edge cases, and validated fixes across permissions, location accuracy, calendar writes, and offline behavior." />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <a
                href="https://github.com/9r4n4v"
                target="_blank"
                className="border px-5 py-3 rounded-lg hover:bg-white hover:text-black transition flex items-center gap-2 text-lg"
              >
                <Github size={18} /> GitHub
              </a>

              <a
                href="/videos/stemclub.mp4"
                target="_blank"
                className="bg-white text-black px-5 py-3 rounded-lg flex items-center gap-2 text-lg"
              >
                <ExternalLink size={18} /> Demo
              </a>
            </div>
          </div>

          {/* ================= C++ GAME ================= */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div>
              <h1 className="text-5xl font-bold mb-3">
                C++ Game Systems Project
              </h1>

              <p className="opacity-70 text-lg">
                Modular multi level game engine with AI and physics systems
              </p>

              <p className="text-base opacity-50 mt-2">
                Controls: ← → move | Space jump
              </p>

              <p className="text-base opacity-50 mt-2">
                C++ • OOP • AI • Physics • XML Persistence
              </p>
            </div>

            {/* HOVER VIDEO */}
            <div className="relative group rounded-xl overflow-hidden border border-white/10">
              <img
                src="/images/game.png"
                className="w-full transition duration-300 group-hover:opacity-0"
              />

              <video
                src="/videos/game.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full opacity-0 transition duration-300"
              />

              <div
                className="absolute inset-0"
                onMouseEnter={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement;
                  if (video) {
                    video.play();
                    video.classList.add("opacity-100");
                  }
                }}
                onMouseLeave={(e) => {
                  const video = e.currentTarget.parentElement?.querySelector("video") as HTMLVideoElement;
                  if (video) {
                    video.pause();
                    video.currentTime = 0;
                    video.classList.remove("opacity-100");
                  }
                }}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="flex flex-col gap-4">
              <TypeText text="Developed a full C++ game engine through multi step milestones, scaling the codebase while maintaining clean architecture using encapsulation, composition, and polymorphism." />

              <TypeText text="Built 3 complete levels using reusable level abstractions and shared gameplay systems, avoiding duplication while enabling custom mechanics." />

              <TypeText text="Implemented XML based save and load systems to serialize game state and restore sessions deterministically." />

              <TypeText text="Applied real software engineering practices including modular system design, debugging workflows, and iterative feature delivery, resulting in a best level design award." />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <a
                href="https://github.com/9r4n4v"
                target="_blank"
                className="border px-5 py-3 rounded-lg hover:bg-white hover:text-black transition flex items-center gap-2 text-lg"
              >
                <Github size={18} /> GitHub
              </a>

              <a
                href="/downloads/cpp-game.zip"
                className="border px-5 py-3 rounded-lg hover:bg-white hover:text-black transition text-lg"
              >
                Download
              </a>

              <a
                href="/videos/game.mp4"
                target="_blank"
                className="bg-white text-black px-5 py-3 rounded-lg text-lg"
              >
                Demo
              </a>
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}
import React, { useState } from "react";

/* ============================================================
   ⭐ SOLUTION TABS COMPONENTS
============================================================ */

// TAB: Fall Detection
function FallDetection() {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-md flex flex-col md:flex-row justify-between items-center">
      <div className="max-w-lg">
        <div className="text-blue-500 text-4xl mb-4">🧍‍♂️</div>
        <h3 className="text-2xl font-bold mb-3">Instant Fall Detection</h3>

        <p className="text-gray-600 mb-4">
          Using pose estimation and motion analysis, our system detects falls
          within milliseconds and alerts medical staff immediately.
        </p>

        <ul className="text-gray-700 space-y-2">
          <li>✔ Pose skeleton tracking</li>
          <li>✔ Velocity & acceleration analysis</li>
          <li>✔ Ground impact detection</li>
          <li>✔ Instant alert dispatch</li>
        </ul>
      </div>

      <div className="bg-blue-50 rounded-2xl p-10 mt-10 md:mt-0 text-center">
        <div className="text-blue-400 text-6xl mb-4">⚡</div>
        <p className="text-4xl font-bold text-blue-500">{"<500ms"}</p>
        <p className="text-gray-500 text-sm">Detection Time</p>
      </div>
    </div>
  );
}

// TAB: Risky Behaviors
function RiskyBehavior() {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-md flex flex-col md:flex-row justify-between items-center">
      <div className="max-w-lg">
        <div className="text-yellow-500 text-4xl mb-4">⚠️</div>
        <h3 className="text-2xl font-bold mb-3">Risky Behavior Monitoring</h3>

        <p className="text-gray-600 mb-4">
          Continuously monitors patient movements to identify dangerous activities before accidents occur.
        </p>

        <ul className="text-gray-700 space-y-2">
          <li>✔ Getting up suddenly from bed</li>
          <li>✔ Walking without support</li>
          <li>✔ Aggressive or unstable movement</li>
          <li>✔ Sudden jerks or spasms</li>
        </ul>
      </div>

      <div className="bg-yellow-50 rounded-2xl p-10 mt-10 md:mt-0 text-center">
        <div className="text-yellow-400 text-6xl mb-4">⏱️</div>
        <p className="text-4xl font-bold text-yellow-500">24/7</p>
        <p className="text-gray-500 text-sm">Continuous Monitoring</p>
      </div>
    </div>
  );
}

// TAB: Emotional Distress Monitoring
function EmotionalDistress() {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-md flex flex-col md:flex-row justify-between items-center">
      <div className="max-w-lg">
        <div className="text-pink-500 text-4xl mb-4">💗</div>
        <h3 className="text-2xl font-bold mb-3">Emotional Distress Detection</h3>

        <p className="text-gray-600 mb-4">
          Detects sadness, fear, anxiety, confusion, and pain through advanced emotion recognition models.
        </p>

        <ul className="text-gray-700 space-y-2">
          <li>✔ Facial emotion recognition</li>
          <li>✔ Pain-level estimation</li>
          <li>✔ Continuous psychological monitoring</li>
          <li>✔ Alerts staff for immediate care</li>
        </ul>
      </div>

      <div className="bg-pink-50 rounded-2xl p-10 mt-10 md:mt-0 text-center">
        <div className="text-pink-400 text-6xl mb-4">💬</div>
        <p className="text-4xl font-bold text-pink-500">90%+</p>
        <p className="text-gray-500 text-sm">Recognition Accuracy</p>
      </div>
    </div>
  );
}

// ⭐ MAIN TABS CONTROLLER
function SolutionTabs() {
  const [active, setActive] = useState("fall");

  return (
    <div className="max-w-5xl mx-auto">
      {/* TAB BUTTONS */}
      <div className="flex bg-[#eef7ff] shadow-inner rounded-full p-2 mb-10">
        <button
          onClick={() => setActive("fall")}
          className={`flex-1 py-3 rounded-full text-sm font-medium transition ${
            active === "fall"
              ? "bg-white shadow text-[#0080c7]"
              : "text-gray-500 hover:text-[#0080c7]"
          }`}
        >
          ✦ Fall Detection
        </button>

        <button
          onClick={() => setActive("risky")}
          className={`flex-1 py-3 rounded-full text-sm font-medium transition ${
            active === "risky"
              ? "bg-white shadow text-[#0080c7]"
              : "text-gray-500 hover:text-[#0080c7]"
          }`}
        >
          ⓘ Risky Behaviors
        </button>

        <button
          onClick={() => setActive("emotion")}
          className={`flex-1 py-3 rounded-full text-sm font-medium transition ${
            active === "emotion"
              ? "bg-white shadow text-[#0080c7]"
              : "text-gray-500 hover:text-[#0080c7]"
          }`}
        >
          ♡ Emotional Distress
        </button>
      </div>

      {/* TAB CONTENT */}
      {active === "fall" && <FallDetection />}
      {active === "risky" && <RiskyBehavior />}
      {active === "emotion" && <EmotionalDistress />}
    </div>
  );
}

/* ============================================================
   ⭐ MAIN HOMEPAGE UI
============================================================ */

export default function HomePage() {
  return (
    <div className="bg-[#f4faff] min-h-screen text-gray-800">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-[#0080c7]">MediWatch AI</h1>

        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <a href="#problem" className="hover:text-[#0080c7]">Problem</a>
          <a href="#solution" className="hover:text-[#0080c7]">Solution</a>
          <a href="#technology" className="hover:text-[#0080c7]">Technology</a>
          <a href="/demo" className="hover:text-[#0080c7]">Live Demo</a>
          <a href="#contact" className="hover:text-[#0080c7]">Contact</a>
        </div>

        <a href="/demo" className="px-5 py-2 bg-[#00c1b6] text-white rounded-lg">Get Started</a>
      </nav>

      {/* HERO SECTION */}
      <section className="text-center py-20 px-6">
        <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm mb-4">
          <span className="text-green-500 text-sm font-semibold">● AI-Powered Healthcare Monitoring</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Intelligent Patient <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
            Safety Monitoring
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Real-time AI detection for falls, risky behaviors, and emotional distress.
          Ensuring patient safety 24/7 with advanced computer vision.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <a href="/demo" className="px-6 py-3 bg-[#0077ff] text-white rounded-lg">
            View Live Demo →
          </a>

          <a
            href="#solution"
            className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 py-16">
        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
          <div className="text-blue-500 text-4xl mb-4">🛡️</div>
          <h3 className="text-xl font-bold mb-2">Fall Detection</h3>
          <p className="text-gray-600">Instant alerts when falls are detected.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
          <div className="text-green-500 text-4xl mb-4">👣</div>
          <h3 className="text-xl font-bold mb-2">Behavior Analysis</h3>
          <p className="text-gray-600">Monitor risky patient movements.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
          <div className="text-yellow-500 text-4xl mb-4">🧠</div>
          <h3 className="text-xl font-bold mb-2">Emotion Detection</h3>
          <p className="text-gray-600">Recognize signs of distress instantly.</p>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section id="problem" className="py-20 px-6 bg-[#f4faff]">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full bg-red-100 text-red-500 font-semibold">
            The Challenge
          </span>

          <h2 className="text-4xl font-extrabold mt-4">
            Why Patient Safety Needs{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
              AI Intervention
            </span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Traditional monitoring methods leave dangerous gaps in patient care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-20">
          <div className="bg-white p-8 rounded-2xl shadow">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold">Unnoticed Falls</h3>
            <p className="text-gray-600 mt-2">
              Over 1 million hospital falls occur annually, many going undetected.
            </p>
            <p className="mt-3 text-2xl font-bold text-red-500">1M+ <span className="text-sm text-gray-500">Annual Falls</span></p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <div className="text-yellow-500 text-4xl mb-4">⏳</div>
            <h3 className="text-xl font-semibold">Delayed Response</h3>
            <p className="text-gray-600 mt-2">
              Response times can exceed 15 minutes without proper monitoring.
            </p>
            <p className="mt-3 text-2xl font-bold text-yellow-500">15min <span className="text-sm text-gray-500">Avg Response</span></p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <div className="text-blue-500 text-4xl mb-4">👨‍⚕️</div>
            <h3 className="text-xl font-semibold">Staff Limitations</h3>
            <p className="text-gray-600 mt-2">
              Nurse-to-patient ratios make continuous monitoring difficult.
            </p>
            <p className="mt-3 text-2xl font-bold text-blue-500">1:6 <span className="text-sm text-gray-500">Nurse Ratio</span></p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <div className="text-green-500 text-4xl mb-4">📉</div>
            <h3 className="text-xl font-semibold">Emotional Distress</h3>
            <p className="text-gray-600 mt-2">
              Anxiety and pain often go unnoticed until symptoms escalate.
            </p>
            <p className="mt-3 text-2xl font-bold text-green-500">40% <span className="text-sm text-gray-500">Undetected</span></p>
          </div>
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section id="solution" className="py-20 px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full bg-green-100 text-green-600 font-semibold">
            Our Solution
          </span>

          <h2 className="text-4xl font-extrabold mt-4">
            AI-Powered{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
              Detection System
            </span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Our system uses advanced computer vision and AI to detect risks before emergencies occur.
          </p>
        </div>

        <SolutionTabs />
      </section>

      {/* TECHNOLOGY SECTION */}
      <section id="technology" className="py-20 px-6 bg-[#f4faff]">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 font-semibold">
            Tech Stack
          </span>

          <h2 className="text-4xl font-extrabold mt-4">
            Powered by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
              Cutting-Edge AI
            </span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Our system uses the latest technologies for accurate real-time patient monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4 md:px-20">
          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-blue-500 text-5xl mb-4">👁️</div>
            <h3 className="text-xl font-bold">OpenCV</h3>
            <p className="text-gray-600 mt-2">Real-time computer vision</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-green-500 text-5xl mb-4">📷</div>
            <h3 className="text-xl font-bold">MediaPipe</h3>
            <p className="text-gray-600 mt-2">Pose estimation & tracking</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-purple-500 text-5xl mb-4">🧠</div>
            <h3 className="text-xl font-bold">YOLO / SSD</h3>
            <p className="text-gray-600 mt-2">Object detection models</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-orange-500 text-5xl mb-4">🔥</div>
            <h3 className="text-xl font-bold">TensorFlow</h3>
            <p className="text-gray-600 mt-2">Deep learning</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-purple-600 text-5xl mb-4">😊</div>
            <h3 className="text-xl font-bold">DeepFace</h3>
            <p className="text-gray-600 mt-2">Emotion recognition</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <div className="text-teal-500 text-5xl mb-4">🖥️</div>
            <h3 className="text-xl font-bold">FastAPI</h3>
            <p className="text-gray-600 mt-2">Backend framework</p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 bg-[#f4faff]">
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow text-center">
          <div className="text-teal-500 text-6xl mb-4">👥</div>

          <h2 className="text-4xl font-extrabold mb-4">Get in Touch</h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Whether you're a healthcare provider or a developer interested in collaboration, we’d love to hear from you.
          </p>

          {/* WhatsApp Button */}
          <div className="flex justify-center mb-10">
            <a
              href="https://wa.me/7995644883"
              target="_blank"
              className="px-6 py-3 bg-[#00c1b6] text-white rounded-lg shadow font-semibold hover:bg-[#009e94] transition"
            >
              📩 Contact Us
            </a>
          </div>

          <div className="flex justify-center gap-8 text-4xl text-gray-600">
            {/* GitHub */}
            <a href="https://github.com/poojithakaranam" target="_blank" className="hover:text-black transition">🐙</a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/poojitha-karanam-2bb169300/" target="_blank" className="hover:text-[#0077b5] transition">🔗</a>

            {/* Email */}
            <a href="mailto:poojithakaranam123@gmail.com" className="hover:text-red-500 transition">✉️</a>
          </div>
        </div>
      </section>

    </div>
  );
}

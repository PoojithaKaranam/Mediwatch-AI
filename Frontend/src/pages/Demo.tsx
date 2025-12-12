import React, { useState, useEffect, useRef } from "react";
import CameraFeed from "../components/CameraFeed";
import alertSound from "../assets/alert.mp3";

export default function Demo() {
  const [falls, setFalls] = useState(0);
  const [risk, setRisk] = useState("Low");
  const [status, setStatus] = useState("Stable");
  const [emotion, setEmotion] = useState("Calm");

  // 🔔 Create audio only once
  const alertAudio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    alertAudio.current = new Audio(alertSound);
    alertAudio.current.volume = 1.0;
  }, []);

  useEffect(() => {
    if (falls === 1 && alertAudio.current) {
      alertAudio.current.currentTime = 0; 
      alertAudio.current.play();
    }
  }, [falls]);

  return (
    <div className="bg-[#f4faff] min-h-screen p-10">

      {/* HEADER */}
      <div className="text-center mb-10">
        <span className="inline-block px-4 py-1 rounded-full bg-green-100 text-green-600 text-sm font-semibold mb-4">
          Interactive Demo
        </span>

        <h1 className="text-5xl font-extrabold">
          Experience{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
            Live Monitoring
          </span>
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4">
          Try our live camera feed connected to the AI backend for real-time
          fall, risk, and emotion detection.
        </p>
      </div>

      {/* LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* CAMERA FEED */}
        <div className="col-span-2 bg-white rounded-3xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
            Live Camera Feed
          </h2>

          <CameraFeed
            onResults={(data: any) => {
              console.log("Frontend received:", data);

              const fallDetected = data.fall === "FALL DETECTED";

              setEmotion(data.emotion || "Neutral");
              setFalls(fallDetected ? 1 : 0);
              setRisk(fallDetected ? "High" : "Low");
              setStatus(fallDetected ? "Critical" : "Stable");
            }}
          />
        </div>

        {/* STATUS SIDEBAR */}
        <div className="bg-white rounded-3xl shadow p-6 flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="text-blue-500 text-2xl">📡</span>
            AI Status Panel
          </h2>

          <div className="space-y-4">

            {/* Falls */}
            <div className="flex justify-between items-center bg-blue-50 p-4 rounded-xl">
              <div className="flex items-center gap-3">🛡️ Falls Detected</div>
              <span className="text-blue-600 font-bold text-xl">{falls}</span>
            </div>

            {/* Risk */}
            <div className="flex justify-between items-center bg-yellow-50 p-4 rounded-xl">
              <div className="flex items-center gap-3">⚠️ Risk Level</div>
              <span className="bg-green-100 px-4 py-1 rounded-full text-green-600">
                {risk}
              </span>
            </div>

            {/* Status */}
            <div className="flex justify-between items-center bg-green-50 p-4 rounded-xl">
              <div className="flex items-center gap-3">✔️ Patient Status</div>
              <span className="bg-green-100 px-4 py-1 rounded-full text-green-600">
                {status}
              </span>
            </div>

            {/* Emotion */}
            <div className="flex justify-between items-center bg-pink-50 p-4 rounded-xl">
              <div className="flex items-center gap-3">💗 Emotional State</div>
              <span className="bg-pink-100 px-4 py-1 rounded-full text-pink-600">
                {emotion}
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

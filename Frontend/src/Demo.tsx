import React, { useRef, useState } from "react";

export default function Demo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraOn, setCameraOn] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraOn(true);
    } catch (err) {
      alert("Camera access denied or unavailable.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setCameraOn(false);
  };

  return (
    <div className="bg-[#f4faff] min-h-screen p-10">

      {/* HEADER */}
      <div className="text-center mb-10">
        <span className="px-4 py-1 rounded-full bg-teal-100 text-teal-600 font-semibold">
          Interactive Demo
        </span>

        <h1 className="text-5xl font-extrabold mt-4">
          Experience{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c1b6] to-[#0077ff]">
            Live Monitoring
          </span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Try our real-time camera feed integration. In production, this would
          connect to our AI backend for instant analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* CAMERA PANEL */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow">

          <div className="flex justify-between text-gray-600 mb-3">
            <span>● Live Camera Feed</span>
            <span>{cameraOn ? "Online" : "Offline"}</span>
          </div>

          <div className="bg-[#0f2b45] h-[380px] rounded-xl flex items-center justify-center text-gray-300">
            <video ref={videoRef} className="w-full h-full object-cover rounded-xl" />
            {!cameraOn && (
              <p className="absolute opacity-60">
                Click "Start Camera" to begin
              </p>
            )}
          </div>

          {/* CAMERA BUTTONS */}
          <div className="mt-6 flex gap-4">
            <button
              onClick={startCamera}
              className="px-6 py-3 bg-[#00c1b6] text-white rounded-lg shadow hover:bg-[#009e94] transition"
            >
              ▶ Start Camera
            </button>

            <button
              onClick={stopCamera}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition"
            >
              ⏹ Stop Camera
            </button>
          </div>

        </div>

        {/* STATUS PANEL */}
        <div className="bg-white p-6 rounded-2xl shadow space-y-6">

          <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            <span className="text-blue-500 text-xl">🩺</span> AI Status Panel
          </h3>

          <div className="flex justify-between p-4 bg-[#f4faff] rounded-xl">
            <span>🛡️ Falls Detected</span>
            <span className="font-bold">0</span>
          </div>

          <div className="flex justify-between p-4 bg-[#f4faff] rounded-xl">
            <span>⚠️ Risk Level</span>
            <span className="text-green-600 font-semibold">Low</span>
          </div>

          <div className="flex justify-between p-4 bg-[#f4faff] rounded-xl">
            <span>✔️ Patient Status</span>
            <span className="text-green-600 font-semibold">Stable</span>
          </div>

          <div className="flex justify-between p-4 bg-[#f4faff] rounded-xl">
            <span>💚 Emotional State</span>
            <span className="text-green-600 font-semibold">Calm</span>
          </div>

          <div>
            <h4 className="text-gray-600 mb-2 font-medium">Recent Alerts</h4>
            <p className="text-green-600 flex items-center gap-2">
              ● System initialized
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

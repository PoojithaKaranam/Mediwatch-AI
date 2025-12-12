import React, { useEffect, useRef, useState } from "react";

export default function CameraFeed({ onResults }: any) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<any>(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) videoRef.current.srcObject = stream;

    intervalRef.current = setInterval(() => {
      sendFrameToBackend();
    }, 1200); // send every 1.2 sec
  };

  const stopCamera = () => {
    clearInterval(intervalRef.current);
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
    }
  };

  // ---------- SEND FRAME TO BACKEND ----------
  const sendFrameToBackend = async () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg")
    );

    if (!blob) return;

    const formData = new FormData();
    formData.append("file", blob, "frame.jpg");

    try {
      const res = await fetch("http://127.0.0.1:8000/process-frame", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Backend →", data);

      onResults(data); // send to Demo.tsx

    } catch (err) {
      console.error("Backend error:", err);
    }
  };

  return (
    <div>
      <video ref={videoRef} autoPlay className="rounded-xl shadow-md w-full" />

      <div className="mt-4 flex gap-4">
        <button
          onClick={startCamera}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Start
        </button>

        <button
          onClick={stopCamera}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Stop
        </button>
      </div>
    </div>
  );
}

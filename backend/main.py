from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
from emotion import detect_emotion
from fall_detection import detect_fall

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/process-frame")
async def process_frame(file: UploadFile = File(...)):
    image_bytes = await file.read()

    np_img = np.frombuffer(image_bytes, np.uint8)
    frame = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

    # Detect emotion
    emotion = detect_emotion(frame)

    # Detect fall
    fall_status = detect_fall(frame)
    fall_detected = fall_status == "FALL DETECTED"

    response = {
        "emotion": emotion,
        "fall": fall_status,
        "status": "Critical" if fall_detected else "Stable",
        "risk": "High" if fall_detected else "Low"
    }

    print(">>> Backend response:", response)

    return response

import cv2
import numpy as np

def detect_fall(frame):
    # brightness-based simple fall detection
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    avg = np.mean(gray)

    # if frame suddenly becomes very dark -> assume fall
    if avg < 50:
        return "FALL DETECTED"
    return "NO FALL"

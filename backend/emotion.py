from deepface import DeepFace
import cv2

def detect_emotion(frame):
    try:
        # Improve detection quality
        resized = cv2.resize(frame, (640, 480))

        result = DeepFace.analyze(
            resized, 
            actions=['emotion'], 
            enforce_detection=False
        )

        dominant = result[0].get("dominant_emotion", "").lower()

        emotion_map = {
            "happy": "Happy",
            "sad": "Sad",
            "angry": "Angry",
            "fear": "Fear",
            "disgust": "Disgust",
            "surprise": "Surprised",
            "neutral": "Neutral"
        }

        detected = emotion_map.get(dominant, "Neutral")

        print(">>> Emotion detected:", detected)

        return detected

    except Exception as e:
        print("Emotion error:", e)
        return "Neutral"

from fastapi import FastAPI
import random
import time

app = FastAPI(title="TheraPet Emotional Support API")

RESPONSES = {
    "anxious": ["Take a deep breath with me.", "You're safe here.", "Let's focus on your breathing for a moment."],
    "lonely": ["I'm here for you.", "You're not alone, I'm right by your side.", "Tell me about your day."],
    "happy": ["I'm so glad to see you smiling!", "That's wonderful news!", "Let's celebrate this moment together."]
}

@app.get("/interact")
async def interact(mood: str = "neutral"):
    response = random.choice(RESPONSES.get(mood, ["I'm listening. Tell me more."]))
    return {
        "companion_response": response,
        "mood_detected": mood,
        "heart_rate_sim": f"{random.randint(65, 85)} BPM",
        "timestamp": time.time()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8017)

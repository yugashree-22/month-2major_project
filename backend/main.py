from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import pandas as pd
import os

app = FastAPI(title="Sleep Quality Predictor API")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
model_path = os.path.join(os.path.dirname(__file__), 'sleep_model.pkl')
try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
except FileNotFoundError:
    model = None
    print("Warning: sleep_model.pkl not found. Please run train_model.py first.")

class SleepData(BaseModel):
    age: float
    sleep_duration: float
    physical_activity: float
    stress_level: float
    bmi_category: int # 0: Normal, 1: Overweight, 2: Obese
    heart_rate: float
    daily_steps: float
    caffeine_intake: int # 0: None, 1: Low, 2: Moderate, 3: High
    screen_time: float

@app.post("/predict")
def predict_sleep_quality(data: SleepData):
    if not model:
        return {"error": "Model not loaded on server."}
        
    # The expected feature order from training:
    # ['Age', 'Sleep Duration', 'Physical Activity Level', 'Stress Level', 'BMI Category', 'Heart Rate', 'Daily Steps', 'Caffeine Intake', 'Screen Time']
    features = pd.DataFrame([{
        'Age': data.age,
        'Sleep Duration': data.sleep_duration,
        'Physical Activity Level': data.physical_activity,
        'Stress Level': data.stress_level,
        'BMI Category': data.bmi_category,
        'Heart Rate': data.heart_rate,
        'Daily Steps': data.daily_steps,
        'Caffeine Intake': data.caffeine_intake,
        'Screen Time': data.screen_time
    }])
    
    prediction = model.predict(features)[0]
    
    # Generate detailed advanced suggestions based on data features
    suggestions = []
    factors = []
    
    if data.sleep_duration < 6:
        suggestions.append("You are sleep deprived. Try going to bed 1-2 hours earlier.")
        factors.append("Low Sleep Duration")
    elif data.sleep_duration > 9:
        suggestions.append("Oversleeping can cause sleep inertia (grogginess). Aim for 7-9 hours.")
        factors.append("Oversleeping")
        
    if data.screen_time > 60:
        suggestions.append("Reduce screen time by at least 30-60 minutes before bed.")
        factors.append("High Screen Time")
        
    if data.caffeine_intake > 1:
        suggestions.append("Cut back on caffeine after 2 PM to preserve deep sleep.")
        factors.append("High Caffeine Intake")
        
    if data.physical_activity < 30:
        suggestions.append("Increase your daily physical activity to at least 30 minutes.")
        factors.append("Lack of Exercise")
        
    if data.stress_level > 5:
        suggestions.append("High stress is keeping your cortisol elevated. Practice meditation.")
        factors.append("High Stress")

    if data.bmi_category > 0:
        suggestions.append("Maintaining a healthy weight can reduce sleep apnea risk.")
        factors.append("High BMI")

    if data.heart_rate > 80:
        suggestions.append("An elevated resting heart rate can impact sleep quality. Try relaxation exercises.")
        factors.append("Elevated Heart Rate")

    if data.daily_steps < 5000:
        suggestions.append("Try to be more active during the day to help you feel tired at night.")
        factors.append("Low Daily Steps")

    # Generate Detailed Feedback payload
    why_text = f"Your sleep is rated as {prediction} primarily because of your " + (", ".join(factors) if factors else "overall balanced habits.")
    
    long_term = "Consistently poor sleep increases the risk of cardiovascular disease, cognitive decline, and metabolic syndrome." if prediction in ['Poor', 'Average'] else "Maintaining this routine will significantly boost your immune system, memory retention, and emotional stability."
    
    # Dynamic personalized plan generation
    daily_plan = ["Morning: Drink 500ml water immediately"]
    weekly_goals = ["Maintain a consistent wake-up time 7 days a week"]
    
    if "High Screen Time" in factors:
        daily_plan.append("Evening: Stop all screens 1 hour before bed")
    else:
        daily_plan.append("Evening: Read a book or listen to a podcast")
        
    if "Lack of Exercise" in factors or "Low Daily Steps" in factors:
        daily_plan.append("Day: Take a 15-minute brisk walk")
        weekly_goals.append("Achieve 150 minutes of moderate exercise this week")
    else:
        weekly_goals.append("Maintain your current exercise routine")
        
    if "High Caffeine Intake" in factors:
        daily_plan.append("Afternoon: Switch to decaf or herbal tea after 2 PM")
    
    if "High Stress" in factors or "Elevated Heart Rate" in factors:
        daily_plan.append("Night: Practice 10 minutes of deep breathing or meditation")
        weekly_goals.append("Try 3 guided meditation sessions this week")
        
    if not factors:
        daily_plan.append("Keep up your excellent daily routine!")

    detailed_feedback = {
        "why": why_text,
        "factors": factors if factors else ["Healthy habits across the board"],
        "long_term_impacts": long_term,
        "daily_plan": daily_plan,
        "weekly_goals": weekly_goals,
        "lifestyle": "Adopt a digital sunset: dim your lights and turn off screens 1 hour before bed." if "High Screen Time" in factors else "Maintain your current healthy lifestyle habits.",
        "exercise": "Cardio in the morning sets your circadian rhythm. Avoid heavy lifting 2 hours before sleep." if "Lack of Exercise" in factors else "Your exercise routine is supporting good sleep.",
        "stress_management": "Use the 4-7-8 breathing technique (inhale 4s, hold 7s, exhale 8s) to lower heart rate in bed." if "High Stress" in factors else "Keep managing your stress well.",
        "hydration": "Drink 2 liters of water daily, but stop drinking large amounts 2 hours before bed to prevent waking up.",
        "nutrition": "Eat foods rich in Magnesium (spinach, almonds) and Melatonin (tart cherries, walnuts).",
        "bedtime_routine": "Take a warm shower, stretch lightly, and read a non-fiction book.",
        "science_tips": "Deep sleep (N3) repairs muscles, while REM sleep processes emotions. Both are disrupted by blue light and alcohol."
    }
        
    return {
        "prediction": prediction,
        "suggestions": suggestions,
        "detailed_feedback": detailed_feedback
    }

@app.get("/")
def read_root():
    return {"message": "Welcome to Sleep Quality Predictor API"}

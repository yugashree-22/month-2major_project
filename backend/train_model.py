import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pickle
import os

print("Generating comprehensive 24-feature synthetic dataset...")
np.random.seed(42)
n_samples = 2000

# Generate 24 features
age = np.random.randint(18, 70, n_samples)
gender = np.random.randint(0, 3, n_samples) # 0: M, 1: F, 2: Other
occupation = np.random.randint(0, 5, n_samples) 
height = np.random.randint(150, 200, n_samples)
weight = np.random.randint(50, 120, n_samples)
bmi = weight / ((height / 100) ** 2)

sleep_duration = np.random.uniform(4, 10, n_samples)
bedtime = np.random.uniform(20, 28, n_samples) # 20 (8PM) to 28 (4AM)
wake_up_time = bedtime + sleep_duration
wake_up_time = np.where(wake_up_time >= 24, wake_up_time - 24, wake_up_time)
bedtime = np.where(bedtime >= 24, bedtime - 24, bedtime)

screen_time = np.random.uniform(30, 300, n_samples)
work_hours = np.random.uniform(0, 14, n_samples)
stress_level = np.random.randint(0, 11, n_samples)
exercise_duration = np.random.uniform(0, 120, n_samples)
walking_distance = np.random.uniform(0, 15, n_samples)
heart_rate = np.random.randint(50, 100, n_samples)
water_intake = np.random.uniform(0.5, 4, n_samples)
caffeine_intake = np.random.randint(0, 4, n_samples) # 0: None, 3: High
smoking_status = np.random.randint(0, 2, n_samples)
alcohol_consumption = np.random.randint(0, 4, n_samples)
diet_type = np.random.randint(0, 3, n_samples) # 0: Healthy, 1: Balanced, 2: Fast Food
medical_conditions = np.random.randint(0, 2, n_samples)
medications = np.random.randint(0, 2, n_samples)
mood = np.random.randint(0, 4, n_samples) # 0: Happy, 1: Neutral, 2: Sad, 3: Anxious
sleep_environment = np.random.randint(0, 3, n_samples) # 0: Quiet/Dark, 1: Normal, 2: Bad

df = pd.DataFrame({
    'age': age, 'gender': gender, 'occupation': occupation, 'height': height, 
    'weight': weight, 'bmi': bmi, 'sleep_duration': sleep_duration, 'bedtime': bedtime, 
    'wake_up_time': wake_up_time, 'screen_time': screen_time, 'work_hours': work_hours, 
    'stress_level': stress_level, 'exercise_duration': exercise_duration, 
    'walking_distance': walking_distance, 'heart_rate': heart_rate, 'water_intake': water_intake, 
    'caffeine_intake': caffeine_intake, 'smoking_status': smoking_status, 
    'alcohol_consumption': alcohol_consumption, 'diet_type': diet_type, 
    'medical_conditions': medical_conditions, 'medications': medications, 
    'mood': mood, 'sleep_environment': sleep_environment
})

# Create heuristic sleep score (lower is better, meaning less disruptions/bad habits)
penalty = (
    (df['stress_level'] * 0.5) +
    (np.where(df['sleep_duration'] < 6, 3, 0)) +
    (np.where(df['sleep_duration'] > 9, 1, 0)) +
    (df['caffeine_intake'] * 0.8) +
    (df['alcohol_consumption'] * 1.2) +
    (df['screen_time'] / 60 * 0.5) +
    (df['diet_type'] * 1.0) +
    (df['sleep_environment'] * 1.5) +
    (df['smoking_status'] * 1.0) +
    (np.where(df['exercise_duration'] < 20, 1.5, 0))
)

def map_score_to_category(p):
    if p > 10: return 'Poor'
    elif p > 6: return 'Average'
    else: return 'Good'

df['sleep_quality'] = penalty.apply(map_score_to_category)

X = df.drop('sleep_quality', axis=1)
y = df['sleep_quality']

expected_columns = list(X.columns)
print(f"Training features ({len(expected_columns)}): {expected_columns}")

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print(f"Model Accuracy: {accuracy_score(y_test, y_pred):.2f}")

model_path = os.path.join(os.path.dirname(__file__), 'sleep_model.pkl')
with open(model_path, 'wb') as f:
    pickle.dump(model, f)
print(f"Model saved to {model_path}")

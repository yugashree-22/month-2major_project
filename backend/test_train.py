import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pickle

url = "https://raw.githubusercontent.com/Ann805/Sleep/main/Sleep_health_and_lifestyle_dataset.csv"
try:
    data = pd.read_csv(url)
    print("Dataset loaded successfully.")
except Exception as e:
    print(f"Error loading dataset: {e}")
    exit(1)

# Drop unused columns
cols_to_drop = ['Person ID', 'Gender', 'Occupation', 'Blood Pressure', 'Sleep Disorder']
data = data.drop(columns=[col for col in cols_to_drop if col in data.columns])

# Synthesize Caffeine Intake (0-3) and Screen Time (0-360)
np.random.seed(42)
data['Caffeine Intake'] = (data['Stress Level'] / 10 * 3 + np.random.normal(0, 0.5, len(data))).clip(0, 3).astype(int)
data['Screen Time'] = (data['Stress Level'] * 15 + np.random.normal(60, 30, len(data))).clip(0, 360).astype(int)

def map_quality(q):
    if q < 6: return 'Poor'
    elif q <= 7: return 'Average'
    else: return 'Good'

data['sleep_quality'] = data['Quality of Sleep'].apply(map_quality)
data = data.drop(columns=['Quality of Sleep'])

def map_bmi(bmi):
    b = bmi.lower()
    if 'obese' in b: return 2
    elif 'overweight' in b: return 1
    else: return 0

data['BMI Category'] = data['BMI Category'].apply(map_bmi)

X = data.drop('sleep_quality', axis=1)
y = data['sleep_quality']

print(X.head())

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print(f"Model Accuracy: {accuracy_score(y_test, y_pred):.2f}")

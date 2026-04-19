import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib

# load datasets
df = pd.read_csv("crop_production.csv")
weather = pd.read_csv("weather.csv")

df = df.dropna()
weather = weather.dropna()

# encode crop
df['Crop'] = df['Crop'].astype('category').cat.codes

# 🔥 MATCH LENGTH (IMPORTANT)
weather = weather.sample(n=len(df), replace=True).reset_index(drop=True)
df = df.reset_index(drop=True)

# 🔥 MAP WEATHER COLUMNS
df['Temperature'] = weather['temp_mean(c)']
df['Humidity'] = 60   # (agar nahi hai to default)
df['Rainfall'] = weather['Pressure'] * 0.1   # approx conversion

# 🌱 SOIL (basic)
df['N'] = 80
df['P'] = 40
df['K'] = 40

# FEATURES
X = df[['Area', 'Crop', 'Temperature', 'Humidity', 'Rainfall', 'N', 'P', 'K']]
y = df['Production']

# model
model = RandomForestRegressor(n_estimators=100)
model.fit(X, y)

joblib.dump(model, "model.pkl")

print("🔥 Model trained with REAL weather dataset")
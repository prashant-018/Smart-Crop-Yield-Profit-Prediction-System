import joblib

# model load
model = joblib.load("model.pkl")

# test input (example)
area = 2   # hectare

# prediction
prediction = model.predict([[area]])

print("Predicted Production:", prediction[0])
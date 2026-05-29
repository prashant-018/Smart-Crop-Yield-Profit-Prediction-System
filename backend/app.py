from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import requests

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

model = joblib.load("model.pkl")

# 🌦️ WEATHER + RAINFALL
def get_weather(city):
    api_key = "3312ee3cc42bf322f25b159356991442"

    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}&units=metric"
        res = requests.get(url).json()

        temp = res["main"]["temp"]
        humidity = res["main"]["humidity"]
        rainfall = res.get("rain", {}).get("1h", 0)

        return temp, humidity, rainfall

    except:
        return 30, 60, 100


# 🌱 FERTILIZER LOGIC
def get_fertilizer(N, P, K):
    suggestions = []

    if N < 50:
        suggestions.append("Use Urea (Nitrogen low)")
    if P < 40:
        suggestions.append("Use DAP (Phosphorus low)")
    if K < 40:
        suggestions.append("Use Potash (Potassium low)")

    if not suggestions:
        suggestions.append("Soil is healthy ✅")

    return suggestions


@app.route("/")
def home():
    return "Server chal raha hai 🚀"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    area = data.get("area", 0)
    crop = data.get("crop", 0)
    price = data.get("price", 0)
    cost = data.get("cost", 0)
    city = data.get("city", "Bhopal")

    N = data.get("N", 50)
    P = data.get("P", 40)
    K = data.get("K", 40)

    temp, humidity, rainfall = get_weather(city)

    yield_pred = model.predict([[area, crop, temp, humidity, rainfall, N, P, K]])[0]
    profit = (yield_pred * price) - cost

    fertilizer = get_fertilizer(N, P, K)

    return jsonify({
        "yield": round(yield_pred, 2),
        "profit": round(profit, 2),
        "temperature": temp,
        "humidity": humidity,
        "rainfall": rainfall,
        "fertilizer": fertilizer
    })


@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json

    area = data.get("area", 0)
    price = data.get("price", 0)
    cost = data.get("cost", 0)
    city = data.get("city", "Bhopal")

    N = data.get("N", 50)
    P = data.get("P", 40)
    K = data.get("K", 40)

    temp, humidity, rainfall = get_weather(city)

    crops = {
        0: "Wheat",
        1: "Rice",
        2: "Soybean"
    }

    profits = []
    yields = []
    crop_names = []

    best_crop = None
    max_profit = -999999

    for code, name in crops.items():
        y_pred = model.predict([[area, code, temp, humidity, rainfall, N, P, K]])[0]
        p = (y_pred * price) - cost

        profits.append(round(p, 2))
        yields.append(round(y_pred, 2))
        crop_names.append(name)

        if p > max_profit:
            max_profit = p
            best_crop = name

    fertilizer = get_fertilizer(N, P, K)

    explanation = f"{best_crop} best hai kyunki rainfall {rainfall}mm aur soil conditions suitable hai."

    return jsonify({
        "best_crop": best_crop,
        "profit": round(max_profit, 2),
        "temperature": temp,
        "humidity": humidity,
        "rainfall": rainfall,
        "profits": profits,
        "yields": yields,
        "crops": crop_names,
        "fertilizer": fertilizer,
        "explanation": explanation
    })


if __name__ == "__main__":
    app.run(debug=True)
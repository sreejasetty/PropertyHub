import sys
import pickle
import numpy as np
from pathlib import Path

def main():
    try:
        args = sys.argv[1:]

        # ✅ Expected: bedrooms, bathrooms, area, location
        if len(args) < 4:
            print("0")
            return

        bedrooms = float(args[0])
        bathrooms = float(args[1])
        area = float(args[2])
        location = args[3]

        # 📁 Get current folder
        script_dir = Path(__file__).resolve().parent

        # ✅ Load model
        model_path = script_dir / "house_price_model.pkl"
        columns_path = script_dir / "columns.pkl"

        model = pickle.load(open(model_path, "rb"))
        columns = pickle.load(open(columns_path, "rb"))

        # ✅ Create empty input
        x = np.zeros(len(columns))

        # ✅ Set base features
        try:
            x[columns.index("Area")] = area
            x[columns.index("Bedrooms")] = bedrooms
            x[columns.index("Bathrooms")] = bathrooms
        except Exception as e:
            print("ERROR:", str(e))

        # ✅ Feature engineering (must match training)
        if "area_per_room" in columns:
            x[columns.index("area_per_room")] = area / bedrooms if bedrooms != 0 else 0

        # ✅ Location one-hot encoding
        loc_col = "location_" + location.strip()

        if loc_col in columns:
            x[columns.index(loc_col)] = 1

        # ✅ Predict
        prediction = model.predict([x])[0]
        prediction = int(prediction)

        # ✅ Print only number
        print(prediction)

    except Exception as e:
        print("0")
        sys.exit(1)

if __name__ == "__main__":
    main()
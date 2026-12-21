# HoneyChain — Backend

Node.js + Express API for the SIH26021 "Honey Chain" prototype. Stores data in a simple JSON
file (`data/db.json`) — no database installation needed, perfect for a hackathon.

## How to run (in VS Code)

1. Make sure Node.js is installed (`node -v` should work in your terminal).
2. Open this folder (`honeychain-backend`) in VS Code, or open it alongside the frontend.
3. Open a terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. You should see: `HoneyChain backend running at http://localhost:5000`

Leave this terminal running, and start the frontend (`honeychain-frontend`) in a **second**
terminal at the same time — both need to run together.

Then in the frontend's `src/api.js`, set:
```js
export const USE_REAL_BACKEND = true
```
Now the app will use this real backend instead of mock data.

## API Endpoints

### Batches (blockchain-style traceability)
- `GET /api/batches` — list all batches
- `GET /api/batches/:batchId` — get one batch (used by the customer scan page)
- `POST /api/batches` — log a new batch
  ```json
  { "hiveId": "HIVE-A1", "beekeeper": "Ramesh Kumar", "location": "Nashik", "harvestDate": "2026-09-01", "quantityKg": 20 }
  ```
- `PATCH /api/batches/:batchId/verify` — mark a batch as lab-verified
- `GET /api/batches/chain/verify` — checks the whole hash chain hasn't been tampered with
  (this is the "blockchain" part — each batch's hash includes the previous batch's hash,
  so editing any past record breaks the chain and this endpoint returns `valid: false`)

### Hive sensors (ESP32 + DHT22 + HX711)
- `POST /api/hive/:hiveId/reading` — **this is what your ESP32 should POST to**
  ```json
  { "temp": 34.5, "humidity": 52, "weight": 21.3 }
  ```
- `GET /api/hive/:hiveId/env` — temp/humidity history (feeds the frontend chart)
- `GET /api/hive/:hiveId/weight` — weight history (feeds the frontend chart)
- `GET /api/hive/:hiveId/latest` — most recent single reading

### AI predictions
- `GET /api/predict/yield/:hiveId` — estimates yield trend from recent weight readings
- `POST /api/predict/disease` — upload an image (`multipart/form-data`, field name `image`),
  returns a risk estimate. **Currently a placeholder that returns a random result** — swap the
  logic inside `routes/predict.js` for a real image classifier when you're ready (see note below).

## Connecting your ESP32

In your Arduino code, after reading sensor values, POST them like this:

```cpp
#include <WiFi.h>
#include <HTTPClient.h>

void sendReading(float temp, float humidity, float weight) {
  HTTPClient http;
  // Replace with your computer's local IP address (not localhost) so the ESP32 can reach it,
  // e.g. http://192.168.1.5:5000/api/hive/HIVE-A1/reading
  http.begin("http://<YOUR_COMPUTER_IP>:5000/api/hive/HIVE-A1/reading");
  http.addHeader("Content-Type", "application/json");

  String payload = "{\"temp\":" + String(temp) +
                    ",\"humidity\":" + String(humidity) +
                    ",\"weight\":" + String(weight) + "}";
  int httpCode = http.POST(payload);
  http.end();
}
```

**Finding your computer's IP:** run `ipconfig` (Windows) or `ifconfig`/`ip addr` (Mac/Linux) and
look for something like `192.168.x.x`. Your ESP32 and computer must be on the **same WiFi network**.

## Swapping in a real AI disease-detection model later

`routes/predict.js` currently returns a random Low/Moderate/High risk as a placeholder. When
you have a real model:
- **Easiest:** train a small image classifier in Python (e.g. TensorFlow/Keras on a bee-disease
  dataset from Kaggle), save it, and call it from Node via a lightweight Python subprocess or a
  small Flask microservice that this route forwards the image to.
- The API contract (`POST /api/predict/disease` with an `image` file → `{ risk, note }`) won't
  need to change on the frontend side either way.

## Data storage

Everything lives in `data/db.json`, created automatically on first run with two seed batches.
Delete this file any time to reset to the default demo data.

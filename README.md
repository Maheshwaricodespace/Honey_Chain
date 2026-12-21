<!--
BEFORE YOU PUSH: replace every [bracket] with your real detail, and delete any
line you cannot back up. Remove this comment when done.
-->

# Honey Chain: Blockchain and IoT Honey Traceability System

Honey Chain lets a consumer scan a QR code on a honey jar and verify where the
honey came from and how it was stored. ESP32 sensors record temperature,
humidity and weight, the readings are written to a tamper-evident blockchain,
and an AI model watches the data for problems.

![Honey Chain demo](docs/demo.gif)
<!-- Add a screenshot or a short GIF of the QR scan and verification page. -->

## The Problem

Honey is one of the most commonly adulterated foods, and buyers have no easy
way to check where a jar came from or whether it was stored properly. Paper
records can be edited after the fact. Honey Chain stores each batch's history
on a blockchain so that it cannot be changed quietly.

## Features

- **Batch traceability:** every honey batch gets a record covering its journey
  from [hive / collection] to [processing / packaging / sale].
- **QR verification:** each jar carries a QR code that opens the batch history
  and checks it against the blockchain.
- **IoT monitoring:** ESP32 sensors measure temperature, humidity and weight,
  sending a reading every 5 seconds.
- **Tamper-evident ledger:** each record is hashed and linked to the previous
  one, so editing old data breaks the chain and is detected.
- **AI monitoring and prediction:** a model flags abnormal sensor patterns
  and predicts [quality risk / spoilage / moisture issues], reaching
  [80]% accuracy on [__] test samples.
- **Scale:** about [5000] data points recorded per batch.

## System Architecture

```mermaid
flowchart LR
    A[ESP32 sensors<br/>temperature, humidity, weight] -->|every 5 s| B[Backend API<br/>Python]
    B --> C[(Blockchain ledger)]
    B --> D[AI model<br/>monitoring and prediction]
    C --> E[QR code per batch]
    E --> F[Consumer verification page]
    D --> F
```

1. The ESP32 reads its sensors and sends the data to the backend over [Wi-Fi / HTTP / MQTT].
2. The backend validates each reading, groups readings by batch, and adds a
   block to the blockchain containing the data and the hash of the previous block.
3. The AI model checks the readings for anomalies and predicts [__].
4. A QR code encodes the batch ID. Scanning it shows the batch history and
   whether the chain is still valid.

## Tech Stack

| Layer | Technology |
|---|---|
| Hardware | ESP32, [temperature and humidity sensor, e.g. DHT22], [load cell with HX711] |
| Backend | Python, [Flask / FastAPI] |
| Blockchain | [custom Python blockchain with SHA-256 / Ethereum with Solidity] |
| AI / ML | Python, [scikit-learn / TensorFlow], [model name] |
| Frontend | [HTML, CSS, JavaScript / React] |
| QR codes | [qrcode / python-qrcode] |
| Storage | [SQLite / MongoDB / none] |

## How the Blockchain Works

Each block stores:

| Field | Description |
|---|---|
| `index` | Position in the chain |
| `timestamp` | Time the block was created |
| `batch_id` | The honey batch the data belongs to |
| `data` | Sensor readings (temperature, humidity, weight) |
| `previous_hash` | Hash of the block before it |
| `hash` | SHA-256 hash of this block's contents |

If any earlier block is changed, its hash changes, which breaks the link to the
next block. Validation then fails, so tampering is detected.

## Getting Started

### Prerequisites

- Python [3.x]
- ESP32 board with the sensors wired as in the diagram below
- [Arduino IDE / PlatformIO] for flashing the ESP32

### 1. Clone and install

```bash
git clone https://github.com/Maheshwaricodespace/[repo-name].git
cd [repo-name]
pip install -r requirements.txt
```

### 2. Run the backend

```bash
python [app.py]
```

The server starts at `http://localhost:[port]`.

### 3. Flash the ESP32

1. Open `firmware/[file].ino` in the Arduino IDE.
2. Set your Wi-Fi name, password and the backend address at the top of the file.
3. Upload it to the ESP32.

### 4. Generate and scan a QR code

```bash
python [generate_qr.py] --batch [BATCH_ID]
```

Scan the QR code with your phone to open the verification page.

## Hardware Wiring

| Sensor | ESP32 pin |
|---|---|
| [DHT22 data] | [GPIO __] |
| [HX711 DT / SCK] | [GPIO __ / GPIO __] |

![Wiring diagram](docs/wiring.png)

## Results

| Metric | Value |
|---|---|
| Sensor reading interval | 5 seconds |
| Data points per batch | [5000] |
| AI model accuracy | [80]% on [__] test samples |
| Chain validation time for a batch | [__] ms |

## Project Structure

```
[repo-name]/
├── firmware/       # ESP32 code
├── backend/        # API, blockchain, AI model
├── frontend/       # Verification page
├── docs/           # Screenshots and diagrams
└── README.md
```
<!-- Adjust this to match your real folders. -->

## Limitations

- [A blockchain proves the data was not changed after it was recorded, but it
  cannot prove the sensor reading was correct to begin with.]
- [Add your own honest limits, e.g. runs on a single node, tested on a small
  number of batches.]

## Future Improvements

- [Deploy the chain on a public test network]
- [Mobile app for scanning]
- [More sensors, such as a moisture or pH sensor]

## Author

**Maheshwari S**
[GitHub](https://github.com/Maheshwaricodespace) | [LinkedIn](https://www.linkedin.com/in/maheshwari-s-083551322/)

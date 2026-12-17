# 🖥️ Linux Server Monitoring Dashboard

A lightweight, self-hosted Linux server monitoring dashboard built with **Python, FastAPI, and Chart.js**. Monitor your server's performance and system resources in real time through a clean web interface.

## ✨ Features

- **CPU Monitoring** – Track CPU usage in real time.
- **RAM Monitoring** – Monitor memory consumption and availability.
- **Disk Monitoring** – View disk usage and storage capacity.
- **Network Monitoring** – Track network traffic and throughput.
- **Uptime Monitoring** – Keep track of server uptime.
- **Process Monitoring** – View currently running processes.
- **Live Charts** – Visualize system metrics using Chart.js.
- **Configurable Refresh Rate** – Choose between 1, 2, 30, or 60-second intervals.
- **Self-Hosted** – Run the dashboard directly on your own Linux server.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend logic |
| FastAPI | REST API |
| Uvicorn | ASGI server |
| psutil | System metrics collection |
| HTML / CSS / JavaScript | Frontend |
| Chart.js | Live data visualization |

## 🏗️ Architecture

```text
Project/
│
├── api/
│   └── main.py          # FastAPI endpoints
│
├── Server/
│   ├── cpu.py           # CPU metrics
│   ├── ram.py           # RAM metrics
│   ├── disk.py          # Disk metrics
│   ├── network.py       # Network metrics
│   └── processes.py     # Process information
│
├── frontend/
│   ├── index.html       # Dashboard interface
│   ├── style.css        # Styling
│   └── script.js        # Frontend logic
│
├── main.py              # Application entry point
└── README.md
```

*Note: The directory structure above illustrates the intended architecture. Adjust file names and paths to match your actual repository.*

## 🚀 Getting Started

### Requirements

- Linux server
- Python 3.9+
- pip

### 1. Clone the repository

```bash
git clone https://github.com/MONYtry/Server-Monitor.git
cd Server-Monitor
```

### 2. Install dependencies

```bash
pip install fastapi uvicorn psutil requests
```

### 3. Start the dashboard

```bash
python main.py
```

### 4. Open the dashboard

Open your browser and navigate to:

```text
http://YOUR_SERVER_IP:8000
```

The application runs on `0.0.0.0:8000` by default.

## 🔌 API Endpoints

The FastAPI backend provides the following endpoints:

| Endpoint | Description |
|---|---|
| `/monitor` | General system monitoring |
| `/cpu` | CPU information and usage |
| `/ram` | RAM usage and statistics |
| `/disk` | Disk usage and storage information |
| `/network` | Network traffic statistics |
| `/processes` | Running process information |

## 📊 Monitoring Dashboard

The frontend uses Chart.js to display live system metrics.

Available refresh intervals:

- `1 second`
- `2 seconds`
- `30 seconds`
- `60 seconds`

## ⚙️ How It Works

1. The backend collects system information using `psutil`.
2. Network statistics are retrieved through `psutil.net_io_counters()`.
3. FastAPI exposes the collected metrics through REST endpoints.
4. The frontend periodically requests updated data.
5. Chart.js visualizes the incoming metrics in real time.

Public IP information is retrieved using the external service [api.ipify.org](https://api.ipify.org).

## ⚠️ Current Limitations

This project is currently an active prototype.

- The frontend uses a hard-coded private IP address for backend communication.
- The process termination button is currently a placeholder.
- No dependency manifest (`requirements.txt`) is included yet.
- No authentication or authorization layer is currently documented.
- Public IP detection requires an internet connection.

## 🔒 Security Notice

This dashboard is designed for self-hosted environments.

**Do not expose the dashboard directly to the public internet without implementing appropriate security measures.**

Consider adding authentication, HTTPS, firewall rules, and restricted network access before deploying it in production.

## 🗺️ Roadmap

- [ ] Add configurable backend URL
- [ ] Add `requirements.txt`
- [ ] Implement process termination
- [ ] Add authentication
- [ ] Improve error handling
- [ ] Add historical metric storage
- [ ] Add systemd service configuration

---

**Built with Python 🐍 and a passion for Linux 🐧.**

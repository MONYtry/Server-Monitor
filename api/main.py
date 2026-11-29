from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from requests import get
from config import Small_RAM_Usage,Medium_RAM_Usage,High_RAM_Usage,Critical_RAM_Usage
from Server.overview import getDisk, getNetwork,getRAM,getUptime,getCPU
import socket
import psutil
import asyncio
import time
from contextlib import asynccontextmanager

load_dotenv()
BACKEND_URL = os.getenv("BACKEND_URL")
FRONTEND_URL = os.getenv("FRONTEND_URL")

# Erstellung der API

# Einstellung der API

def getPrivateIP():
    hostname = socket.gethostname()
    IPAddr = socket.gethostbyname(hostname)
    return IPAddr

def getPublicIP():
    target_ip = get('https://api.ipify.org').text
    return target_ip
@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(collect_cpu()) 
    yield 
    task.cancel()
app = FastAPI(lifespan=lifespan)



app.add_middleware(CORSMiddleware,
                   allow_origins=["http://127.0.0.1:5500"],
                   allow_methods=["*"],
                   allow_headers=["*"],
                   allow_credentials=True)


@app.get("/")
def home():
    return {"message": "API läuft. Made by MONY (https://github.com/monytry)"}

@app.get("/home")
def home():
    return {"message": "Home sweet home"}

old_net = psutil.net_io_counters()

@app.get("/config")
def getConfig():
    return {
        "small_ram_usage": f"{Small_RAM_Usage:.2f}",
        "medium_ram_usage": f"{Medium_RAM_Usage:.2f}",
        "high_ram_usage": f"{High_RAM_Usage:.2f}",
        "critical_ram_usage": f"{Critical_RAM_Usage:.2f}"
    }

@app.get("/monitor")
def monitor():
    global old_net
    RAM_FREE, RAM_TOTAL, RAM_USED = getRAM()
    DISK_FREE, DISK_PERCENT, DISK_TOTAL, DISK_USAGE = getDisk()
    SECONDS, MINUTES, HOURS = getUptime()
    NET, UPLOAD_SPEED, DOWNLOAD_SPEED = getNetwork(old_net,5)
    old_net = NET

    return {
        "ram_free": f"{RAM_FREE:.2f}",
        "ram_total": f"{RAM_TOTAL:.2f}",
        "ram_used": f"{RAM_USED:.2f}",
        "disk_free": f"{DISK_FREE:.2f}",
        "disk_percent": f"{DISK_PERCENT:.2f}",
        "disk_total": f"{DISK_TOTAL:.2f}",
        "disk_usage": f"{DISK_USAGE:.2f}",
        "uptime": f"{HOURS}h {MINUTES}min {SECONDS}s",
        "upload_speed": f"{UPLOAD_SPEED:.2f}",
        "download_speed": f"{DOWNLOAD_SPEED:.2f}",
        "private_ip": f"{getPrivateIP()}",
        "public_ip": f"{getPublicIP()}",
        "cpu_usage": f"{getCPU()}"
    }

@app.get("/cpu")
async def CPU():
    return cpu_history


cpu_history = []
waitTimeInSeconds = 1
timeToSpectate = 1
maxHistoryLength = 14

async def collect_cpu():
    while True:
        # Beobachtet für 1 Sekunden
        cpu = psutil.cpu_percent(interval=None)

        cpu_history.append({
            "cpu": cpu, 
            "timestamp": time.time()
        })

        # Letzen x punkte delete
        if (len(cpu_history) > maxHistoryLength):
            cpu_history.pop(0)
            
        await asyncio.sleep(waitTimeInSeconds)

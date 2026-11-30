from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from requests import get
from config import Small_RAM_Usage,Medium_RAM_Usage,High_RAM_Usage,Critical_RAM_Usage
from Server.network import getPrivateIP
from Server.overview import getDisk, getNetwork,getRAM,getUptime,getCPU
from Server.processTable import Report,process_cpu
import psutil
import asyncio
import time
from contextlib import asynccontextmanager
from Server.processTable import collect_process_cpu

load_dotenv()
BACKEND_URL = os.getenv("BACKEND_URL")
FRONTEND_URL = os.getenv("FRONTEND_URL")



def getPublicIP():
    target_ip = get('https://api.ipify.org').text
    return target_ip

@asynccontextmanager
async def lifespan(app: FastAPI):
    task_cpu = asyncio.create_task(collect_thing(cpu_history,"cpu")) 
    task_ram = asyncio.create_task(collect_thing(ram_history,"ram"))
    task_disk = asyncio.create_task(collect_thing(disk_history,"disk"))
    task_network = asyncio.create_task(collect_network())
    task_process = asyncio.create_task(collect_process_cpu())

    yield
    
    task_ram.cancel()
    task_cpu.cancel()
    task_disk.cancel()
    task_network.cancel()
    task_process.cancel()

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

@app.get("/processes")
def showProcesses():
    return {
        "list": Report()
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

@app.get("/ram")
async def RAM():
    return ram_history

@app.get("/disk")
async def DISK():
    return disk_history

@app.get("/network")
async def NETWORK():
    return network_history


cpu_history = []
waitTimeInSeconds = 1
timeToSpectate = 1
maxHistoryLength = 5


async def collect_thing(array,stringData):
    while True:
        data = None
        if (stringData == "cpu"):
            data = psutil.cpu_percent(interval=None)
        elif (stringData == "ram"):
            data = psutil.virtual_memory().percent
        elif (stringData == "disk"):
            data = psutil.disk_usage("/").percent
        
        array.append({
            str(stringData): data, 
            "timestamp": time.time()
        })

        # Letzen x punkte delete
        if (len(array) > maxHistoryLength):
            array.pop(0)
            
        await asyncio.sleep(waitTimeInSeconds)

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


ram_history = []
async def collect_RAM():
    while True:
        # Beobachtet für 1 Sekunden
        ram = psutil.virtual_memory().percent

        ram_history.append({
            "ram": ram, 
            "timestamp": time.time()
        })

        # Letzen x punkte delete
        if (len(ram_history) > maxHistoryLength):
            ram_history.pop(0)
            
        await asyncio.sleep(waitTimeInSeconds)

disk_history = []
async def collect_disk():
    while True:
        disk = psutil.disk_usage("/").percent

        disk_history.append({
            "disk": disk, 
            "timestamp": time.time()
        })

        # Letzen x punkte delete
        if (len(disk_history) > maxHistoryLength):
            disk_history.pop(0)
            
        await asyncio.sleep(waitTimeInSeconds)

network_history = []
async def collect_network():
    while True: 
        NET, UPLOAD_SPEED, DOWNLOAD_SPEED = NET, UPLOAD_SPEED, DOWNLOAD_SPEED = getNetwork(old_net,5)
        
        network_history.append({
            "upload": UPLOAD_SPEED,
            "download": DOWNLOAD_SPEED,
            "timestamp": time.time()
        })

         # Letzen x punkte delete
        if (len(network_history) > maxHistoryLength):
            network_history.pop(0)
                    
        await asyncio.sleep(waitTimeInSeconds)
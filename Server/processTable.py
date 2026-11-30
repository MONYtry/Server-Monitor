import psutil
import time
import asyncio

def getMemory(p):
    try:
        return p.memory_info().rss
    except (psutil.NoSuchProcess, psutil.AccessDenied):
        return 0
    
def Report():
    # Erstellt leere Dictanary
    processes = []
    
    # Geht durch alle Prozesse
    for p in psutil.process_iter(["pid", "name"]):
        # Fügt den Prozess in die Liste
        processes.append(p)

    # Sortiert nach höchstem Memory
    processes.sort(key=getMemory, reverse=True)

    # Erstellung einer Liste
    list = []
    
    # Geht durch alle bisher gesammelten Prozesse
    for p in processes:
        try:
            # Holt sich die CPU Usage anhand der Prozess-Id
            cpu = process_cpu.get(p.pid, 0)
            # Holt sich Uptime anhand des Prozesses selbst
            uptime, uptime_unit = getUptime(p)
            # Holt sich GPU-Usage und einheit
            ram, ram_unit = getRamUsage(p)
            # Fügt der Liste Infomationen hinzu
            list.append({
                "pid": p.info["pid"],
                "name": p.info.get("name") or "unknown",
                "ram": round(ram, 2),
                "ram_unit": ram_unit,
                "cpu": float(cpu),
                "uptime": round(uptime, 2),
                "uptime_unit": uptime_unit
            })

        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    # Gibt die Liste zurück
    return list

process_cpu = {}
process_objects = {}

async def collect_process_cpu():
    while True:
        # Neue Prozesse erkennen und einmal initialisieren
        for p in psutil.process_iter(["pid"]):
            try:
                pid = p.info["pid"]

                if pid not in process_objects:
                    p.cpu_percent(interval=None)
                    process_objects[pid] = p

            except (psutil.NoSuchProcess, psutil.AccessDenied):
                continue

        await asyncio.sleep(1)

        # CPU-Werte aktualisieren
        for pid, p in list(process_objects.items()):
            try:
                process_cpu[pid] = p.cpu_percent(interval=None)

            except (psutil.NoSuchProcess, psutil.AccessDenied):
                process_objects.pop(pid, None)
                process_cpu.pop(pid, None)














def getRamUsage(p):
    einheit = "MB"

    RAM_USAGE = p.memory_info().rss / (1024**2)
    RAM_USAGE_IN_GB = RAM_USAGE / 1000
    
    VALUE_TO_RETURN = RAM_USAGE

    if RAM_USAGE >= 1000:
        einheit = "GB"
        VALUE_TO_RETURN = RAM_USAGE_IN_GB
    
    return VALUE_TO_RETURN, einheit



def getUptime(p):
    RUNNING_SECONDS = time.time() - p.create_time() 
    RUNNING_MINUTES = RUNNING_SECONDS / 60
    RUNNING_HOURS = RUNNING_MINUTES / 60
    RUNNING_UNIT = "sec"

    if RUNNING_SECONDS < 60:
        RUNNING_TIME = RUNNING_SECONDS
        RUNNING_UNIT = "sec"
    
    elif RUNNING_MINUTES < 60:
        RUNNING_TIME = RUNNING_MINUTES
        RUNNING_UNIT = "min"
    
    else:
        RUNNING_TIME = RUNNING_HOURS
        RUNNING_UNIT = "hrs"
    return RUNNING_TIME, RUNNING_UNIT
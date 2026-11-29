import psutil
import time

def getUptime():
    UPTIME = time.time() - psutil.boot_time()

    HOURS = int(UPTIME // 3600)
    MINUTES = int((UPTIME % 3600) // 60)
    SECONDS = int(UPTIME % 60)

    return SECONDS, MINUTES, HOURS
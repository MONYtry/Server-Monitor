
import psutil

def getDisk():
    DISK = psutil.disk_usage("/")

    DISK_USAGE = DISK.used / (1024**3)
    DISK_FREE = DISK.free / (1024**3)
    DISK_TOTAL = DISK.total / (1024**3)
    DISK_PERCENT = DISK.percent
    return DISK_FREE, DISK_PERCENT, DISK_TOTAL, DISK_USAGE
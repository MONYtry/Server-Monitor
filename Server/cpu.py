import psutil

def getCPU():
    CPU_USAGE = psutil.cpu_percent()
    return CPU_USAGE
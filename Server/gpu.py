import psutil

def getRAM():
    RAM = psutil.virtual_memory()

    RAM_TOTAL = RAM.total / (1024**3)
    RAM_USED = RAM.used / (1024**3)
    RAM_FREE = RAM.available / (1024**3)
    
    return RAM_FREE, RAM_TOTAL, RAM_USED

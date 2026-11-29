from requests import get
import psutil
import socket

def getPublicIP():
    target_ip = get('https://api.ipify.org').text
    return target_ip

def getPrivateIP():
    hostname = socket.gethostname()
    IPAddr = socket.gethostbyname(hostname)
    return IPAddr

def getNetwork(old_net, refresh_time):
    NET = psutil.net_io_counters()
    UPLOAD = (NET.bytes_sent - old_net.bytes_sent) / 1024**2
    DOWNLOAD = (NET.bytes_recv - old_net.bytes_recv) / 1024**2
    
    UPLOAD_SPEED = UPLOAD / refresh_time
    DOWNLOAD_SPEED = DOWNLOAD / refresh_time
    
    return NET, UPLOAD_SPEED, DOWNLOAD_SPEED
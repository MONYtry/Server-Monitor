async function getCPU() {
    try {
        const response = await fetch(apiBase + "/cpu");
        if (!response.ok)
            throw new Error("HTTP: " + response.status);

        result = await response.json();
        
        let time = []
        let cpuData = []

        // Geht durch alle Einträge der erhaltenen CPU-Liste
        for (let i = 0; i < result.length; i++)
        {
            // Erstellung eines neuem Datums-Objekt
            // Es wird mit Long-Werten gearbeitet
            let date = new Date(result[i].timestamp * 1000);

            // Fügt in das Zeit-Array die erstellte Zeit 
            time.push(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds())
            
            // Packt in das CPU-Array die CPU Werte
            cpuData.push(result[i].cpu);
        }
        // Setzt es final in den Chart
        cpuChart.data.labels = time;
        cpuChart.data.datasets[0].data = cpuData;
        
        // Updated den Chart
        cpuChart.update();
    } catch (error) {
        console.error("Fetch-Fehler:", error);
    }
}

async function getRamUsage() 
{
    try {
        const response = await fetch(apiBase + "/ram");
        if (!response.ok)
            throw new Error("HTTP: " + response.status);

        result = await response.json();

        let time = []
        let ramData = []

        // Geht durch alle Einträge der erhaltenen CPU-Liste
        for (let i = 0; i < result.length; i++) {
            // Erstellung eines neuem Datums-Objekt
            // Es wird mit Long-Werten gearbeitet
            let date = new Date(result[i].timestamp * 1000);

            // Fügt in das Zeit-Array die erstellte Zeit 
            time.push(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds())

            // Packt in das CPU-Array die CPU Werte
            ramData.push(result[i].ram);
        }
        // Setzt es final in den Chart
        ramChart.data.labels = time;
        ramChart.data.datasets[0].data = ramData;

        // Updated den Chart
        ramChart.update();
    } catch (error) {
        console.error("Fetch-Fehler:", error);
    }
    
}


async function getDiskUsage() {
    try {
        const response = await fetch(apiBase + "/disk");
        if (!response.ok)
            throw new Error("HTTP: " + response.status);

        result = await response.json();

        let time = []
        let diskData = []

        // Geht durch alle Einträge der erhaltenen CPU-Liste
        for (let i = 0; i < result.length; i++) {
            // Erstellung eines neuem Datums-Objekt
            // Es wird mit Long-Werten gearbeitet
            let date = new Date(result[i].timestamp * 1000);

            // Fügt in das Zeit-Array die erstellte Zeit 
            time.push(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds())

            // Packt in das CPU-Array die CPU Werte
            diskData.push(result[i].disk);
        }
        // Setzt es final in den Chart
        diskChart.data.labels = time;
        diskChart.data.datasets[0].data = diskData;

        // Updated den Chart
        diskChart.update();
    } catch (error) {
        console.error("Fetch-Fehler:", error);
    }
}


async function getNetworkUsage() {
    try {
        const response = await fetch(apiBase + "/network");
        if (!response.ok)
            throw new Error("HTTP: " + response.status);

        result = await response.json();

        let time = []
        let networkUploadData = []
        let networkDownloadData = []


        // Geht durch alle Einträge der erhaltenen CPU-Liste
        for (let i = 0; i < result.length; i++) {
            // Erstellung eines neuem Datums-Objekt
            // Es wird mit Long-Werten gearbeitet
            let date = new Date(result[i].timestamp * 1000);

            // Fügt in das Zeit-Array die erstellte Zeit 
            time.push(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds())

            // Packt in das CPU-Array die CPU Werte
            networkUploadData.push(result[i].upload);
            networkDownloadData.push(result[i].download);
        }
        // Setzt es final in den Chart
        networkChart.data.labels = time;
        networkChart.data.datasets[0].data = networkUploadData;
        networkChart.data.datasets[1].data = networkDownloadData;


        // Updated den Chart
        networkChart.update();
    } catch (error) {
        console.error("Fetch-Fehler:", error);
    }
}

const ctx = document.getElementById('myChart');
const ramCtx = document.getElementById('ramChart');
const diskCtx = document.getElementById('diskChart');
const networkCtx = document.getElementById('networkChart');



const diskChart = new Chart(diskCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "DISK Usage (%)",
            data: [],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.15)",
            fill: true,
            tension: 0.3,
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,

        animations: {
            y: {
                easing: "easeInOutElastic",
                from: (ctx) => {
                    if (ctx.type === "data") {
                        if (ctx.mode === "default" && !ctx.dropped) {
                            ctx.dropped = true;
                            return 0;
                        }
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});


const networkChart = new Chart(networkCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Network Upload Usage (MiB/s)",
            data: [],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.15)",
            fill: true,
            tension: 0.3,
            borderWidth: 2
        },
        {
            label: "Network Download Usage (MiB/s)",
            data: [],
            borderColor: "#f63b3b",
            backgroundColor: "rgba(59,130,246,0.15)",
            fill: true,
            tension: 0.3,
            borderWidth: 2
            }]
    },
    options: {
        responsive: true,

        animations: {
            y: {
                easing: "easeInOutElastic",
                from: (ctx) => {
                    if (ctx.type === "data") {
                        if (ctx.mode === "default" && !ctx.dropped) {
                            ctx.dropped = true;
                            return 0;
                        }
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

const ramChart = new Chart(ramCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Ram Usage (%)",
            data: [],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.15)",
            fill: true,
            tension: 0.3,
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,

        animations: {
            y: {
                easing: "easeInOutElastic",
                from: (ctx) => {
                    if (ctx.type === "data") {
                        if (ctx.mode === "default" && !ctx.dropped) {
                            ctx.dropped = true;
                            return 0;
                        }
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

const cpuChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "CPU Usage (%)",
            data: [],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.15)",
            fill: true,
            tension: 0.3,
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,

        animations: {
            y: {
                easing: "easeInOutElastic",
                from: (ctx) => {
                    if (ctx.type === "data") {
                        if (ctx.mode === "default" && !ctx.dropped) {
                            ctx.dropped = true;
                            return 0;
                        }
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

getCPU();
setInterval(getCPU, 1000);
setInterval(getRamUsage, 1000);
setInterval(getDiskUsage, 1000);
setInterval(getNetworkUsage, 1000);
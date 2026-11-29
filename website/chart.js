async function getData(path,chart, values)
{
    try {
        const response = await fetch(apiBase + path);
        if (!response.ok)
            throw new Error("HTTP: " + response.status);

        const result = await response.json();

        let time = [];
        let data = [];

        for (let j = 0; j < values.length; j++)
            data.push([]);
        
        
        // Geht durch alle Einträge der erhaltenen CPU-Liste
        for (let i = 0; i < result.length; i++) {
            // Erstellung eines neuem Datums-Objekt
            // Es wird mit Long-Werten gearbeitet
            let date = new Date(result[i].timestamp * 1000);

            // Fügt in das Zeit-Array die erstellte Zeit 
            time.push(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds())
            
            for (let x = 0; x < values.length; x++)
                data[x].push(result[i][values[x]])
         
        }
        // Setzt es final in den Chart
        chart.data.labels = time;

        for (let z = 0; z < values.length; z++) 
        {
            // Verhindert Null-Referencen
            if (!chart.data.datasets[z]) {
                console.error("Dataset fehlt:", z);
                continue;
            }

            chart.data.datasets[z].data = data[z];
        }

        // Updated den Chart
        chart.update();
    } 
    catch (error) 
    {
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

function startSystem()
{
    getData("/cpu", cpuChart, ["cpu"])
    setInterval(() => getData("/cpu", cpuChart, ["cpu"]), 1000 * 30);

    getData("/ram", ramChart, ["ram"])
    setInterval(() => getData("/ram", ramChart, ["ram"]), 1000 * 30);


    getData("/disk", diskChart, ["disk"])
    setInterval(() => getData("/disk", diskChart, ["disk"]), 1000 * 30);

    getData("/network", networkChart, ["upload", "download"])
    setInterval(() => getData("/network", networkChart, ["upload", "download"]), 1000 * 30);
}

startSystem();
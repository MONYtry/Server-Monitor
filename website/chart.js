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

const ctx = document.getElementById('myChart');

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

        interaction: {
            mode: "nearest",
            intersect: false
        },

        plugins: {
            tooltip: {
                enabled: false,
                position: "nearest"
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
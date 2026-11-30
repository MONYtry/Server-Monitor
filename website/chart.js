// Importierung der apiBase-Variable von index.js
import { apiBase } from "./index.js";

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

const cpuCtx = document.getElementById("cpuChart");
const ramCtx = document.getElementById('ramChart');
const diskCtx = document.getElementById('diskChart');
const networkCtx = document.getElementById('networkChart');

var AllCtx = [cpuCtx, ramCtx, diskCtx, networkCtx]
for (let i = 0; i < AllCtx.length; i++)
{
    if (AllCtx[i] == null)
    {
        console.error("Es wurde bei [#" + i +"] kein CTX gefunden!");
        continue;
    }
}


const cpuChart = createChart(cpuCtx, ["CPU Usage (%)"]);
const ramChart = createChart(ramCtx, ["RAM Usage (%)"]);
const diskChart = createChart(diskCtx, ["DISK Usage (%)"]);
const networkChart = createChart(networkCtx, ["Network-Upload (MiB/s)", "Network-Download (MiB/s)"],null);


function createChart(canvas, labels, max = 100) {
    return new Chart(canvas, {
        type: "line",
        data: {
            labels: [],
            // Damit Pro Eintrag des Arrays ein eigener Data-Set erstellt wird
            datasets: labels.map((label,index) => ({
                label: label,
                data: [],
                borderColor: index == 0 ? "#3b82f6" : "#f63b3b",
                backgroundColor: index == 0 ? "rgba(59,130,246,0.15)" : "rgba(246,59,59,0.15)",
                fill: true,
                tension: 0.3,
                borderWidth: 2
            }))
        },
        options: {
            responsive: true,
            animations: {
                y: {
                    easing: "easeInOutElastic",
                    from: (ctx) => {
                        if (ctx.type === "data" && ctx.mode === "default" && !ctx.dropped) {
                            ctx.dropped = true;
                            return 0;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ...(max !== null && { max })
                }
            }
        }
    });
}



import { refreshTime } from "./timeSwitch.js";

let interval;
let interval2;
let interval3;
let interval4;

export function startSystem()
{
    clearInterval(interval);
    clearInterval(interval2);
    clearInterval(interval3);
    clearInterval(interval4);

    getData("/cpu", cpuChart, ["cpu"])
    interval = setInterval(() => getData("/cpu", cpuChart, ["cpu"]), 1000 * refreshTime);

    getData("/ram", ramChart, ["ram"])
    interval2 = setInterval(() => getData("/ram", ramChart, ["ram"]), 1000 * refreshTime);

    getData("/disk", diskChart, ["disk"])
    interval3 = setInterval(() => getData("/disk", diskChart, ["disk"]), 1000 * refreshTime);

    getData("/network", networkChart, ["upload", "download"])
    interval4 = setInterval(() => getData("/network", networkChart, ["upload", "download"]), 1000 * refreshTime);
}

startSystem();
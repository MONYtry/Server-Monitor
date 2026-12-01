const processesAPI = "/processes";
import {apiBase} from "./index.js";
async function getData() {
    try 
    {
        const response = await fetch(apiBase + processesAPI);

        const result = await response.json();
        
        console.log("EEEEEEEE");
        console.log(result);
        console.log("EEEEEEEE");
        
        const list = document.getElementById("process-list");
        if (!list)
            return;

        list.replaceChildren();

        for (var i = 0; i < result.list.length; i++)
        {
            var div = document.createElement("div");
            div.style.background = "blue";

            var title = document.createElement("p");
            title.textContent = "Name: " + result.list[i].name;

            var usage = document.createElement("p");
            usage.textContent = "RAM: " + result.list[i].ram + result.list[i].ram_unit + "  | CPU: " + result.list[i].cpu + "%";
            
            var button = document.createElement("button");
            button.onclick = closeProcess;
            button.textContent = "Close Process!";

            div.appendChild(title);
            div.appendChild(usage);
            div.appendChild(button);
            list.appendChild(div);
        }

    }
    catch (error) 
    {
        console.error("Fetch-Fehler:", error);
    }
}

function closeProcess()
{
    console.log("---- ReadMe ----");
    console.log("Closing process!");
    console.log("Hey keep in mind that this feature isn't implemented yet!");
    console.log("For more infomation check https://github.com/MONYtry");
    console.log("---- ReadMe ----");
}

setInterval(getData, 1000);

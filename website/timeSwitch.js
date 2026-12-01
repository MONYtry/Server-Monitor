import { startSystem } from "./chart.js";
import { startDataDisplay } from "./index.js";


const allRefreshTime = ["1","2","30","60"];
export var refreshTime = "2";
var currentIndex = 0;

window.toggleTimeSwitch = function()
{
    
    const button = document.getElementById("timeSwitch");
    if (button == null)
    {
        console.error("Button wurde nicht gefunden!");
        return;
    }

    currentIndex++;
    // Falls über das Limit geht, reset
    if (currentIndex >= allRefreshTime.length)
        currentIndex = 0;

    refreshTime = allRefreshTime[currentIndex];
    if (refreshTime == null)
        return;

    button.textContent = "Refresh Time: " + refreshTime + "second(s)";
    startSystem();
    startDataDisplay();

};
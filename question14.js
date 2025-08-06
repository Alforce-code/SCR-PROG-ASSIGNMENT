
function changeBackgroundColor() {
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#F033FF", "#FF33F0"];
    let index = 0;
    
    setInterval(() => {
        document.body.style.backgroundColor = colors[index];
        index = (index + 1) % colors.length;
    }, 10000);
}


window.onload = changeBackgroundColor;



function displayClock() {
    const clockElement = document.createElement("div");
    document.body.appendChild(clockElement);
    
    function updateClock() {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString();
    }
    
    setInterval(updateClock, 1000);
    updateClock();
}

window.onload = displayClock;

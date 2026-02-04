// Grabs the DOM elements 
const clock = document.getElementById("clock");
const dateElement = document.getElementById("date");

function updateClock() {
    const now = new Date(); //Get the current real-world time

    // time parts 
    let hours = now.getHours(); //Extract hours, minutes, seconds
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // AM / PM conversion 
    hours = hours < 10 ? "0" + hours : hours; //Add zero in front if number is less than 10
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Pad single digits with a leading zero 
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
     
    // Set time text 
    clock.textContent = `${hours}:${minutes}:${seconds} ${ampm}`; //Display the time on the page

    // Date parts 
    const  days = ["Sunday", "Monday", "Tuesday", "wednesday", "Thursday", "Friday", "Saturday"];

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const today = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const dayNumber = now.getDate();
    const year = now.getFullYear();

    dateElement.textContent = `${today}, ${monthName} ${dayNumber}, ${year}`;
}

// Run immediately 
updateClock();

// Update every second 
setInterval(updateClock, 1000);
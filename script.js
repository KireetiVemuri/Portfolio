
// Welcome message
window.onload = function() {
    console.log("Welcome to my portfolio!");
};

// Show current year in footer
document.querySelector("footer p").innerHTML =
    "© " + new Date().getFullYear() +
    " Your Name | All Rights Reserved";

document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("announcementPopup");
    const closeBtn = document.getElementById("closeBtn");

    // show popup after 2 seconds
    setTimeout(() => {
        popup.classList.remove("hidden");
    }, 2000);

    // close popup
    closeBtn.addEventListener("click", function () {
        popup.classList.add("hidden");
    });
});
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}


function searchAnnouncements() {
    const input = document.getElementById("searchBox");

    if (!input) return;

    let filter = input.value.toLowerCase();
    let items = document.querySelectorAll(".container4");

    items.forEach(item => {
        let text = item.innerText.toLowerCase();

        if (text.includes(filter)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}


function getLocation() {

    const locationText = document.getElementById("locationText");

    if (!navigator.geolocation) {
        if (locationText) {
            locationText.innerHTML = "Geolocation is not supported.";
        }
        return;
    }

    navigator.geolocation.getCurrentPosition(showPosition);
}

function showPosition(position) {

    const userLat = position.coords.latitude;
    const userLng = position.coords.longitude;

    const uogLat = 32.6389;
    const uogLng = 74.1641;

    const distance =
        Math.sqrt(
            Math.pow(userLat - uogLat, 2) +
            Math.pow(userLng - uogLng, 2)
        ) * 111;

    const locationText = document.getElementById("locationText");

    if (locationText) {
        locationText.innerHTML =
            "📍 You are approximately " +
            distance.toFixed(2) +
            " km away from University of Gujrat.";
    }
}
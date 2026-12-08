const API_URL = "/api/v1/bus-bookings";
const FARE_PER_KM = 2;

let selectedSeat = null;
let selectedSource = null;
let selectedDestination = null;
let currentDistance = null;
let editingBookingId = null;

document.addEventListener("DOMContentLoaded", function () {
    const bind = (id, eventName, handler) => {
        const element = document.getElementById(id);
        if (element) element.addEventListener(eventName, handler);
        else console.warn(`Element #${id} was not found in index.html`);
    };

    document.querySelectorAll("[data-screen]").forEach(button => {
        button.addEventListener("click", function () {
            navigateTo(this.dataset.screen);
        });
    });

    bind("bookingForm", "submit", saveBooking);

    bind("busNumber", "change", function () {
        selectedSeat = null;
        loadAvailableSeats();
    });

    bind("travelDate", "change", function () {
        selectedSeat = null;
        loadAvailableSeats();
    });

    bind("source", "change", function () {
        selectedSource = travelPlaces.find(
            place => place.name === this.value
        ) || null;

        currentDistance = null;
        updateFareDisplay();
        calculateFare();
    });

    bind("destination", "change", function () {
        selectedDestination = travelPlaces.find(
            place => place.name === this.value
        ) || null;

        currentDistance = null;
        updateFareDisplay();
        calculateFare();
    });

    bind("routeReportForm", "submit", searchRouteReport);
    bind("dateReportForm", "submit", searchDateReport);
    bind("passengerReportForm", "submit", searchPassengerReport);
    bind("clearReportBtn", "click", clearReport);

    const reportResults = document.getElementById("reportResults");
    if (reportResults) reportResults.hidden = true;

    setMinimumTravelDate();

    loadTravelCatalogs()
        .then(() => {
            if (typeof resetBookingForm === "function") {
                resetBookingForm();
            }
        })
        .catch(error => {
            console.error("Catalog initialization failed:", error);
        });

    loadBookings();
});


/* ---------------- NAVIGATION ---------------- */

function navigateTo(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active-screen");
    });

    const selectedScreen = document.getElementById(screenId);

    if (!selectedScreen) {
        return;
    }

    selectedScreen.classList.add("active-screen");

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.screen === screenId
        );
    });

    const titles = {
        dashboardScreen: [
            "Dashboard",
            "Welcome to your travel management dashboard."
        ],
        newBookingScreen: [
            "New Booking",
            "Create a passenger reservation."
        ],
        bookingsScreen: [
            "All Bookings",
            "View all recorded passenger reservations."
        ],
        manageScreen: [
            "Manage Bookings",
            "Edit or cancel passenger reservations."
        ],
        reportsScreen: [
            "Reports",
            "Search bookings using different criteria."
        ]
    };

    const pageTitle = document.getElementById("pageTitle");
    const pageSubtitle = document.getElementById("pageSubtitle");

    if (titles[screenId]) {
        if (pageTitle) pageTitle.textContent = titles[screenId][0];
        if (pageSubtitle) pageSubtitle.textContent = titles[screenId][1];
    }

    if (
        screenId === "dashboardScreen" ||
        screenId === "bookingsScreen" ||
        screenId === "manageScreen"
    ) {
        loadBookings();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ---------------- DATE ---------------- */

function setMinimumTravelDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const date = `${year}-${month}-${day}`;

    const travelDate = document.getElementById("travelDate");
    const reportDate = document.getElementById("reportDate");

    if (travelDate) travelDate.min = date;
    if (reportDate) reportDate.min = date;
}


/* ---------------- RESPONSE HANDLING ---------------- */

async function readResponse(response) {
    const text = await response.text();

    let data = null;

    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        let message = "Something went wrong.";

        if (data && typeof data === "object") {
            message = data.message || data.error || message;
        } else if (typeof data === "string" && data.trim()) {
            message = data;
        }

        throw new Error(message);
    }

    return data;
}


/* ---------------- TOAST MESSAGE ---------------- */

function showToast(message) {
    const container = document.getElementById("toastContainer");

    if (!container) {
        console.warn("Toast container was not found:", message);
        return;
    }

    const toast = document.createElement("div");

    toast.className = "app-toast";
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}


/* ---------------- TRAVEL CATALOGS ---------------- */

let travelPlaces = [];
let travelBuses = [];

async function loadTravelCatalogs() {
    const busSelect = document.getElementById("busNumber");
    const sourceSelect = document.getElementById("source");
    const destinationSelect = document.getElementById("destination");

    if (!busSelect || !sourceSelect || !destinationSelect) {
        throw new Error("Bus or city dropdowns are missing from index.html.");
    }

    busSelect.innerHTML =
        '<option value="">Loading available buses...</option>';

    sourceSelect.innerHTML =
        '<option value="">Loading places...</option>';

    destinationSelect.innerHTML =
        '<option value="">Loading places...</option>';

    try {
        const [busResponse, placeResponse] = await Promise.all([
            fetch("/api/v1/catalog/buses", { cache: "no-store" }),
            fetch("/api/v1/catalog/places", { cache: "no-store" })
        ]);

        const busesData = await readResponse(busResponse);
        const placesData = await readResponse(placeResponse);

        travelBuses = Array.isArray(busesData)
            ? busesData
            : (busesData.buses || []);

        travelPlaces = Array.isArray(placesData)
            ? placesData
            : (placesData.places || []);

        if (!travelBuses.length || !travelPlaces.length) {
            throw new Error(
                "The travel catalog is empty. Please check the catalog API."
            );
        }

        busSelect.innerHTML =
            '<option value="">Select bus number</option>';

        travelBuses.forEach(bus => {
            const busNumber = typeof bus === "string"
                ? bus
                : (bus.busNumber || bus.number || bus.name);

            if (!busNumber) return;

            const option = document.createElement("option");
            option.value = busNumber;
            option.textContent = busNumber;

            busSelect.appendChild(option);
        });

        sourceSelect.innerHTML =
            '<option value="">Select departure place</option>';

        destinationSelect.innerHTML =
            '<option value="">Select destination place</option>';

        travelPlaces.forEach(place => {
            const name = typeof place === "string"
                ? place
                : place.name;

            if (!name) return;

            const sourceOption = document.createElement("option");
            sourceOption.value = name;
            sourceOption.textContent = name;
            sourceSelect.appendChild(sourceOption);

            const destinationOption = document.createElement("option");
            destinationOption.value = name;
            destinationOption.textContent = name;
            destinationSelect.appendChild(destinationOption);
        });

        console.log("Buses loaded:", travelBuses.length);
        console.log("Places loaded:", travelPlaces.length);

    } catch (error) {
        busSelect.innerHTML =
            '<option value="">Unable to load buses</option>';

        sourceSelect.innerHTML =
            '<option value="">Unable to load places</option>';

        destinationSelect.innerHTML =
            '<option value="">Unable to load places</option>';

        showToast("Unable to load travel lists: " + error.message);

        console.error("Travel catalog loading failed:", error);
        throw error;
    }
}


/* ---------------- DISTANCE AND FARE ---------------- */

async function calculateFare() {
    const info = document.getElementById("distanceInfo");
    const fareInput = document.getElementById("ticketFare");

    if (!selectedSource || !selectedDestination) {
        updateFareDisplay();
        return;
    }

    if (
        selectedSource.lat === selectedDestination.lat &&
        selectedSource.lon === selectedDestination.lon
    ) {
        currentDistance = null;
        updateFareDisplay();

        if (info) {
            info.className = "distance-info error mt-3";
            info.textContent =
                "Source and destination must be different.";
        }

        return;
    }

    if (info) {
        info.className = "distance-info mt-3";
        info.textContent =
            "Calculating road distance and ticket fare...";
    }

    try {
        const url =
            `https://router.project-osrm.org/route/v1/driving/` +
            `${selectedSource.lon},${selectedSource.lat};` +
            `${selectedDestination.lon},${selectedDestination.lat}` +
            `?overview=false`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to calculate route distance.");
        }

        const result = await response.json();

        if (
            result.code !== "Ok" ||
            !result.routes ||
            result.routes.length === 0
        ) {
            throw new Error("No road route found for these cities.");
        }

        const distanceKm = result.routes[0].distance / 1000;

        currentDistance = distanceKm;

        const fare =
            Math.round(distanceKm * FARE_PER_KM * 100) / 100;

        if (fareInput) {
            fareInput.value = fare.toFixed(2);
        }

        if (info) {
            info.className = "distance-info success mt-3";
            info.textContent =
                `Road Distance: ${distanceKm.toFixed(2)} km | ` +
                `Fare: ₹${fare.toFixed(2)} | ` +
                `Rate: ₹${FARE_PER_KM} per km`;
        }

    } catch (error) {
        currentDistance = null;

        if (fareInput) fareInput.value = "";

        if (info) {
            info.className = "distance-info error mt-3";
            info.textContent = error.message;
        }
    }
}


function updateFareDisplay() {
    const fareInput = document.getElementById("ticketFare");
    const info = document.getElementById("distanceInfo");

    if (fareInput) fareInput.value = "";

    if (info) {
        info.className = "distance-info mt-3";
        info.textContent =
            "Select your departure and destination cities to calculate the fare.";
    }
}
/* ---------------- SEAT AVAILABILITY ---------------- */

let seatRequestNumber = 0;

async function loadAvailableSeats(excludeBookingId = null) {
    const busNumber = document.getElementById("busNumber").value.trim();
    const travelDate = document.getElementById("travelDate").value;

    const grid = document.getElementById("seatGrid");
    const message = document.getElementById("seatAvailabilityMessage");

    const requestNumber = ++seatRequestNumber;

    selectedSeat = null;

    document.getElementById("seatNumber").value = "";
    document.getElementById("selectedSeatText").textContent =
        "No seat selected";

    if (!busNumber || !travelDate) {
        grid.innerHTML = "";
        message.className = "distance-info";
        message.textContent =
            "Enter the bus number and travel date to view available seats.";
        return;
    }

    grid.innerHTML = "";
    message.className = "distance-info";
    message.textContent = "Checking seat availability...";

    try {
        const params = new URLSearchParams({
            busNumber: busNumber,
            travelDate: travelDate
        });

        if (excludeBookingId !== null) {
            params.append("excludeBookingId", excludeBookingId);
        }

        const response = await fetch(
            `${API_URL}/available-seats?${params.toString()}`
        );

        const availableSeats = await readResponse(response);

        if (requestNumber !== seatRequestNumber) {
            return;
        }

        if (!Array.isArray(availableSeats)) {
            throw new Error("Invalid seat availability response.");
        }

        renderSeatGrid(availableSeats);

        message.className = "distance-info success";
        message.textContent =
            `${availableSeats.length} of 50 seats are available for this bus and date.`;

    } catch (error) {
        if (requestNumber !== seatRequestNumber) {
            return;
        }

        grid.innerHTML = "";
        message.className = "distance-info error";
        message.textContent = error.message;
        showToast(error.message);
    }
}


function renderSeatGrid(availableSeats) {
    const grid = document.getElementById("seatGrid");

    grid.innerHTML = "";

    const availableSet = new Set(availableSeats.map(Number));

    for (let seat = 1; seat <= 50; seat++) {
        const isAvailable = availableSet.has(seat);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "seat-button";
        button.textContent = seat;

        button.setAttribute(
            "aria-label",
            `Seat ${seat} ${isAvailable ? "available" : "booked"}`
        );

        if (!isAvailable) {
            button.classList.add("booked");
            button.disabled = true;
            button.title = "Already booked";
        } else {
            button.title = "Select this seat";

            button.addEventListener("click", function () {
                selectSeat(seat);
            });
        }

        grid.appendChild(button);
    }
}


function selectSeat(seatNumber) {
    const buttons = document.querySelectorAll(".seat-button");

    const chosenButton = Array.from(buttons).find(
        button => Number(button.textContent) === seatNumber
    );

    if (!chosenButton || chosenButton.disabled) {
        showToast("This seat is not available.");
        return;
    }

    selectedSeat = seatNumber;

    document.getElementById("seatNumber").value = seatNumber;

    document.getElementById("selectedSeatText").textContent =
        `Selected Seat: ${seatNumber}`;

    buttons.forEach(button => {
        button.classList.toggle(
            "selected",
            Number(button.textContent) === seatNumber
        );
    });
}


/* ---------------- RESET FORM ---------------- */

function resetBookingForm() {
    document.getElementById("bookingForm").reset();

    document.getElementById("bookingId").value = "";

    document.getElementById("bookingScreenTitle").textContent =
        "Create New Booking";

    document.getElementById("saveBookingBtn").innerHTML =
        '<i class="bi bi-check-circle"></i> Confirm Booking';

    document.getElementById("ticketFare").value = "";
    document.getElementById("seatNumber").value = "";
    document.getElementById("seatGrid").innerHTML = "";

    document.getElementById("selectedSeatText").textContent =
        "No seat selected";

    document.getElementById("seatAvailabilityMessage").textContent =
        "Enter the bus number and travel date to view available seats.";

    document.getElementById("distanceInfo").textContent =
        "Select your departure and destination cities to calculate the fare.";

    selectedSeat = null;
    selectedSource = null;
    selectedDestination = null;
    currentDistance = null;
    editingBookingId = null;

    document.getElementById("travelDate").min =
        new Date().toLocaleDateString("en-CA");
}


/* ---------------- SAVE BOOKING ---------------- */

async function saveBooking(event) {
    event.preventDefault();

    const id = document.getElementById("bookingId").value;

    const passengerName =
        document.getElementById("passengerName").value.trim();

    const busNumber =
        document.getElementById("busNumber").value.trim();

    const source =
        document.getElementById("source").value.trim();

    const destination =
        document.getElementById("destination").value.trim();

    const travelDate =
        document.getElementById("travelDate").value;

    const seatNumber = Number(
        document.getElementById("seatNumber").value
    );

    const ticketFare = Number(
        document.getElementById("ticketFare").value
    );

    if (!passengerName || !busNumber || !source ||
        !destination || !travelDate) {
        showToast("Please complete all booking details.");
        return;
    }

    if (source.toLowerCase() === destination.toLowerCase()) {
        showToast("Source and destination must be different.");
        return;
    }

    if (
        !selectedSeat ||
        !Number.isInteger(seatNumber) ||
        seatNumber < 1 ||
        seatNumber > 50
    ) {
        showToast("Please select an available seat.");
        return;
    }

    if (!Number.isFinite(ticketFare) || ticketFare <= 0) {
        showToast("Please select both cities to calculate the fare.");
        return;
    }

    if (!selectedSource || !selectedDestination ||
        currentDistance === null) {
        showToast("Please select both cities from the dropdown lists.");
        return;
    }

    const expectedFare =
        Math.round(currentDistance * FARE_PER_KM * 100) / 100;

    if (Math.abs(ticketFare - expectedFare) > 0.01) {
        showToast(
            "Fare calculation is incomplete. Please select your cities again."
        );
        return;
    }

    const bookingData = {
        passengerName,
        busNumber,
        source,
        destination,
        travelDate,
        seatNumber,
        ticketFare
    };

    const saveButton = document.getElementById("saveBookingBtn");

    saveButton.disabled = true;
    saveButton.textContent = "Please wait...";

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            }
        );

        await readResponse(response);

        showToast(
            id
                ? "Booking updated successfully!"
                : "Booking created successfully!"
        );

        resetBookingForm();

        await loadBookings();

        navigateTo("dashboardScreen");

    } catch (error) {
        showToast(error.message);
        await loadAvailableSeats(id ? Number(id) : null);

    } finally {
        saveButton.disabled = false;

        saveButton.innerHTML =
            '<i class="bi bi-check-circle"></i> Confirm Booking';
    }
}


/* ---------------- LOAD BOOKINGS ---------------- */

async function loadBookings() {
    try {
        const response = await fetch(API_URL);
        const bookings = await readResponse(response);

        renderDashboard(bookings);
        renderAllBookings(bookings);
        renderManageBookings(bookings);

    } catch (error) {
        showToast(error.message);

        document.getElementById("recentBookingsBody").innerHTML =
            '<tr><td colspan="6" class="text-center">Unable to load bookings.</td></tr>';

        document.getElementById("allBookingsBody").innerHTML =
            '<tr><td colspan="8" class="text-center">Unable to load bookings.</td></tr>';

        document.getElementById("manageBookingsBody").innerHTML =
            '<tr><td colspan="8" class="text-center">Unable to load bookings.</td></tr>';
    }
}
/* ---------------- DASHBOARD ---------------- */

function renderDashboard(bookings) {
    const totalBookings = bookings.length;

    const totalBuses = new Set(
        bookings.map(booking => booking.busNumber)
    ).size;

    const totalFare = bookings.reduce(
        (sum, booking) => sum + Number(booking.ticketFare || 0),
        0
    );

    document.getElementById("totalBookings").textContent =
        totalBookings;

    document.getElementById("totalBuses").textContent =
        totalBuses;

    document.getElementById("totalFare").textContent =
        `₹${totalFare.toFixed(2)}`;

    const recentBody =
        document.getElementById("recentBookingsBody");

    recentBody.innerHTML = "";

    const recentBookings = [...bookings]
        .sort((a, b) => b.bookingId - a.bookingId)
        .slice(0, 5);

    if (recentBookings.length === 0) {
        recentBody.innerHTML =
            '<tr><td colspan="6" class="text-center">No bookings found.</td></tr>';
        return;
    }

    recentBookings.forEach(booking => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${booking.bookingId}</td>
            <td>${escapeHTML(booking.passengerName)}</td>
            <td>${escapeHTML(booking.busNumber)}</td>
            <td>${escapeHTML(booking.source)} → ${escapeHTML(booking.destination)}</td>
            <td>${formatDate(booking.travelDate)}</td>
            <td>${booking.seatNumber}</td>
        `;

        recentBody.appendChild(row);
    });
}


/* ---------------- ALL BOOKINGS ---------------- */

function renderAllBookings(bookings) {
    const body = document.getElementById("allBookingsBody");

    body.innerHTML = "";

    if (bookings.length === 0) {
        body.innerHTML =
            '<tr><td colspan="8" class="text-center">No bookings found.</td></tr>';
        return;
    }

    bookings.forEach(booking => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${booking.bookingId}</td>
            <td>${escapeHTML(booking.passengerName)}</td>
            <td>${escapeHTML(booking.busNumber)}</td>
            <td>${escapeHTML(booking.source)}</td>
            <td>${escapeHTML(booking.destination)}</td>
            <td>${formatDate(booking.travelDate)}</td>
            <td>${booking.seatNumber}</td>
            <td>₹${Number(booking.ticketFare).toFixed(2)}</td>
        `;

        body.appendChild(row);
    });
}


/* ---------------- MANAGE BOOKINGS ---------------- */

function renderManageBookings(bookings) {
    const body = document.getElementById("manageBookingsBody");

    body.innerHTML = "";

    if (bookings.length === 0) {
        body.innerHTML =
            '<tr><td colspan="8" class="text-center">No bookings found.</td></tr>';
        return;
    }

    bookings.forEach(booking => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${booking.bookingId}</td>
            <td>${escapeHTML(booking.passengerName)}</td>
            <td>${escapeHTML(booking.busNumber)}</td>
            <td>${escapeHTML(booking.source)} → ${escapeHTML(booking.destination)}</td>
            <td>${formatDate(booking.travelDate)}</td>
            <td>${booking.seatNumber}</td>
            <td>₹${Number(booking.ticketFare).toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary"
                    onclick="editBooking(${booking.bookingId})">
                    <i class="bi bi-pencil"></i>
                </button>

                <button class="btn btn-sm btn-outline-danger"
                    onclick="cancelBooking(${booking.bookingId})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;

        body.appendChild(row);
    });
}


/* ---------------- EDIT BOOKING ---------------- */

async function editBooking(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        const booking = await readResponse(response);

        resetBookingForm();

        editingBookingId = id;

        document.getElementById("bookingId").value =
            booking.bookingId;

        document.getElementById("passengerName").value =
            booking.passengerName;

        document.getElementById("busNumber").value =
            booking.busNumber;

        document.getElementById("source").value =
            booking.source;

        document.getElementById("destination").value =
            booking.destination;

        document.getElementById("travelDate").value =
            booking.travelDate;

        document.getElementById("ticketFare").value =
            Number(booking.ticketFare).toFixed(2);

        document.getElementById("bookingScreenTitle").textContent =
            "Update Booking";

        document.getElementById("saveBookingBtn").innerHTML =
            '<i class="bi bi-save"></i> Update Booking';

        selectedSeat = booking.seatNumber;

        selectedSource = null;
        selectedDestination = null;
        currentDistance = null;

        document.getElementById("distanceInfo").className =
            "distance-info error mt-3";

        document.getElementById("distanceInfo").textContent =
            "Choose the source and destination again to recalculate the fare before updating.";

        navigateTo("newBookingScreen");

        await loadAvailableSeats(id);

        selectSeat(booking.seatNumber);

    } catch (error) {
        showToast(error.message);
    }
}


/* ---------------- CANCEL BOOKING ---------------- */

async function cancelBooking(id) {
    const confirmed = confirm(
        `Are you sure you want to cancel booking #${id}?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            await readResponse(response);
        }

        showToast("Booking cancelled successfully!");

        await loadBookings();

    } catch (error) {
        showToast(error.message);
    }
}
/* ---------------- REPORTS ---------------- */

async function searchRouteReport(event) {
    event.preventDefault();

    const source =
        document.getElementById("reportSource").value.trim();

    const destination =
        document.getElementById("reportDest").value.trim();

    const params = new URLSearchParams({
        source: source,
        dest: destination
    });

    await runReport(`/reports/route?${params.toString()}`);
}


async function searchDateReport(event) {
    event.preventDefault();

    const travelDate =
        document.getElementById("reportDate").value;

    const params = new URLSearchParams({
        travelDate: travelDate
    });

    await runReport(`/reports/date?${params.toString()}`);
}


async function searchPassengerReport(event) {
    event.preventDefault();

    const passengerName =
        document.getElementById("reportPassenger").value.trim();

    const params = new URLSearchParams({
        passengerName: passengerName
    });

    await runReport(`/reports/passenger?${params.toString()}`);
}


async function runReport(endpoint) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`);

        const bookings = await readResponse(response);

        renderReportResults(bookings);

    } catch (error) {
        showToast(error.message);
    }
}


function renderReportResults(bookings) {
    const results = document.getElementById("reportResults");
    const body = document.getElementById("reportTableBody");

    results.hidden = false;
    body.innerHTML = "";

    document.getElementById("reportResultCount").textContent =
        `${bookings.length} booking(s) found`;

    if (bookings.length === 0) {
        body.innerHTML =
            '<tr><td colspan="8" class="text-center">No matching bookings found.</td></tr>';
        return;
    }

    bookings.forEach(booking => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${booking.bookingId}</td>
            <td>${escapeHTML(booking.passengerName)}</td>
            <td>${escapeHTML(booking.busNumber)}</td>
            <td>${escapeHTML(booking.source)}</td>
            <td>${escapeHTML(booking.destination)}</td>
            <td>${formatDate(booking.travelDate)}</td>
            <td>${booking.seatNumber}</td>
            <td>₹${Number(booking.ticketFare).toFixed(2)}</td>
        `;

        body.appendChild(row);
    });
}


function clearReport() {
    document.getElementById("reportResults").hidden = true;
    document.getElementById("reportTableBody").innerHTML = "";

    document.getElementById("routeReportForm").reset();
    document.getElementById("dateReportForm").reset();
    document.getElementById("passengerReportForm").reset();
}


/* ---------------- UTILITIES ---------------- */

function formatDate(dateValue) {
    if (!dateValue) {
        return "-";
    }

    const parts = dateValue.split("-");

    if (parts.length !== 3) {
        return dateValue;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

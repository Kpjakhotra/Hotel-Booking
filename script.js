// ============ Room Booking Form ============

var roomBookings = JSON.parse(localStorage.getItem("roomBookings")) || [];
var tableBookings = JSON.parse(localStorage.getItem("tableBookings")) || [];

// Set min date to today for date inputs
var today = new Date().toISOString().split("T")[0];
document.getElementById("checkin").setAttribute("min", today);
document.getElementById("checkout").setAttribute("min", today);
document.getElementById("table-date").setAttribute("min", today);

// when checkin changes, update checkout min
document.getElementById("checkin").addEventListener("change", function() {
    document.getElementById("checkout").setAttribute("min", this.value);
    // if checkout is before checkin, clear it
    if (document.getElementById("checkout").value < this.value) {
        document.getElementById("checkout").value = "";
    }
});

// Room booking form submit
document.getElementById("roomBookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("room-name").value;
    var email = document.getElementById("room-email").value;
    var phone = document.getElementById("room-phone").value;
    var roomType = document.getElementById("room-type").value;
    var checkin = document.getElementById("checkin").value;
    var checkout = document.getElementById("checkout").value;
    var guests = document.getElementById("room-guests").value;
    var requests = document.getElementById("room-requests").value;

    // simple validation
    if (!name || !email || !phone || !roomType || !checkin || !checkout) {
        alert("Please fill all required fields!");
        return;
    }

    if (checkout <= checkin) {
        alert("Check-out date must be after check-in date!");
        return;
    }

    // calculate nights and total
    var date1 = new Date(checkin);
    var date2 = new Date(checkout);
    var nights = Math.ceil((date2 - date1) / (1000 * 60 * 60 * 24));

    var prices = {
        "standard": 1500,
        "deluxe": 2500,
        "suite": 4500
    };

    var total = nights * prices[roomType];

    var booking = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        roomType: roomType,
        checkin: checkin,
        checkout: checkout,
        nights: nights,
        guests: guests,
        requests: requests,
        total: total,
        status: "Confirmed"
    };

    roomBookings.push(booking);
    localStorage.setItem("roomBookings", JSON.stringify(roomBookings));

    // show confirmation
    var roomNames = {
        "standard": "Standard Room",
        "deluxe": "Deluxe Room",
        "suite": "Suite"
    };

    var confirmDiv = document.getElementById("room-confirmation");
    confirmDiv.style.display = "block";
    confirmDiv.innerHTML = "<strong>✅ Booking Confirmed!</strong><br>" +
        "Name: " + name + "<br>" +
        "Room: " + roomNames[roomType] + "<br>" +
        "Check-in: " + checkin + " | Check-out: " + checkout + "<br>" +
        "Nights: " + nights + " | Total: ₹" + total.toLocaleString() + "<br>" +
        "Booking ID: " + booking.id;

    // reset form
    this.reset();

    // refresh bookings table
    renderRoomBookings();
});


// ============ Table Booking Form ============

document.getElementById("tableBookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("table-name").value;
    var phone = document.getElementById("table-phone").value;
    var date = document.getElementById("table-date").value;
    var time = document.getElementById("table-time").value;
    var guests = document.getElementById("table-guests").value;
    var requests = document.getElementById("table-requests").value;

    if (!name || !phone || !date || !time) {
        alert("Please fill all required fields!");
        return;
    }

    var booking = {
        id: Date.now(),
        name: name,
        phone: phone,
        date: date,
        time: time,
        guests: guests,
        requests: requests,
        status: "Confirmed"
    };

    tableBookings.push(booking);
    localStorage.setItem("tableBookings", JSON.stringify(tableBookings));

    var confirmDiv = document.getElementById("table-confirmation");
    confirmDiv.style.display = "block";
    confirmDiv.innerHTML = "<strong>✅ Table Reserved!</strong><br>" +
        "Name: " + name + "<br>" +
        "Date: " + date + " | Time: " + time + "<br>" +
        "Guests: " + guests + "<br>" +
        "Reservation ID: " + booking.id;

    this.reset();

    renderTableBookings();
});


// ============ Render Bookings Tables ============

function renderRoomBookings() {
    var tbody = document.querySelector("#room-bookings-table tbody");
    var noMsg = document.getElementById("no-room-bookings");

    tbody.innerHTML = "";

    if (roomBookings.length === 0) {
        noMsg.style.display = "block";
        return;
    }

    noMsg.style.display = "none";

    var roomNames = {
        "standard": "Standard",
        "deluxe": "Deluxe",
        "suite": "Suite"
    };

    for (var i = 0; i < roomBookings.length; i++) {
        var b = roomBookings[i];
        var tr = document.createElement("tr");
        tr.innerHTML = "<td>" + (i + 1) + "</td>" +
            "<td>" + b.name + "</td>" +
            "<td>" + roomNames[b.roomType] + "</td>" +
            "<td>" + b.checkin + "</td>" +
            "<td>" + b.checkout + "</td>" +
            "<td>" + b.guests + "</td>" +
            '<td class="status-confirmed">' + b.status + "</td>";
        tbody.appendChild(tr);
    }
}

function renderTableBookings() {
    var tbody = document.querySelector("#table-bookings-table tbody");
    var noMsg = document.getElementById("no-table-bookings");

    tbody.innerHTML = "";

    if (tableBookings.length === 0) {
        noMsg.style.display = "block";
        return;
    }

    noMsg.style.display = "none";

    for (var i = 0; i < tableBookings.length; i++) {
        var b = tableBookings[i];
        var tr = document.createElement("tr");
        tr.innerHTML = "<td>" + (i + 1) + "</td>" +
            "<td>" + b.name + "</td>" +
            "<td>" + b.date + "</td>" +
            "<td>" + b.time + "</td>" +
            "<td>" + b.guests + "</td>" +
            '<td class="status-confirmed">' + b.status + "</td>";
        tbody.appendChild(tr);
    }
}


// ============ Tabs ============

function showTab(tabId) {
    // hide all tabs
    var contents = document.querySelectorAll(".tab-content");
    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    // remove active from all buttons
    var buttons = document.querySelectorAll(".tab-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    // show selected tab
    document.getElementById(tabId).classList.add("active");

    // find the button that was clicked and make it active
    // simple way: check button text
    for (var i = 0; i < buttons.length; i++) {
        if (tabId === "room-bookings" && buttons[i].textContent === "Room Bookings") {
            buttons[i].classList.add("active");
        }
        if (tabId === "table-bookings" && buttons[i].textContent === "Table Reservations") {
            buttons[i].classList.add("active");
        }
    }
}


// ============ Smooth scroll for nav links ============

document.querySelectorAll('nav a, .hero-buttons a, .btn.small').forEach(function(link) {
    link.addEventListener("click", function(e) {
        var href = this.getAttribute("href");
        if (href && href.startsWith("#")) {
            e.preventDefault();
            var target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});


// ============ Init ============
renderRoomBookings();
renderTableBookings();


const API_URL = "http://localhost:3333/api/events";

const eventForm = document.getElementById("eventForm");
const eventTable = document.getElementById("eventTable");

// READ - Get all events
function getEvents() {

    fetch(API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch events");
        }
        return response.json();
    })
    .then(events => {

        eventTable.innerHTML = "";

        if (events.length === 0) {
            eventTable.innerHTML =
                "<tr><td colspan='8'>No events found</td></tr>";
            return;
        }

        events.forEach(event => {

            let row = `
                <tr>
                    <td>${event.eventId}</td>
                    <td>${escapeHTML(event.eventName)}</td>
                    <td>${escapeHTML(event.eventType)}</td>
                    <td>${escapeHTML(event.venue)}</td>
                    <td>${escapeHTML(event.organizerName)}</td>
                    <td>${event.eventDate}</td>
                    <td>${event.registrationFee}</td>

                    <td>
                        <button class="edit-btn"
                            onclick="editEvent(${event.eventId})">
                            Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteEvent(${event.eventId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;

            eventTable.innerHTML += row;

        });

    })
    .catch(error => {
        alert("Error loading events: " + error.message);
        eventTable.innerHTML =
            "<tr><td colspan='8'>Unable to load events</td></tr>";
    });
}

// Escape text before displaying it in the table
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// CREATE AND UPDATE
eventForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("eventId").value;

    const eventData = {

        eventName: document.getElementById("eventName").value,
        eventType: document.getElementById("eventType").value,
        venue: document.getElementById("venue").value,
        organizerName: document.getElementById("organizerName").value,
        eventDate: document.getElementById("eventDate").value,
        registrationFee: parseFloat(
            document.getElementById("registrationFee").value
        )

    };

    let url = API_URL;
    let method = "POST";

    // UPDATE
    if (id !== "") {
        url = API_URL + "/" + id;
        method = "PUT";
    }

    fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(eventData)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        return response.json();

    })

    .then(data => {

        if (id === "") {
            alert("Event added successfully!");
        } else {
            alert("Event updated successfully!");
        }

        resetForm();
        getEvents();

    })

    .catch(error => {
        alert("Error: " + error.message);
    });

});

// EDIT - Get event by ID and fill form
function editEvent(id) {

    fetch(API_URL + "/" + id)

    .then(response => {
        if (!response.ok) {
            throw new Error("Event not found");
        }
        return response.json();
    })

    .then(event => {

        document.getElementById("eventId").value = event.eventId;
        document.getElementById("eventName").value = event.eventName;
        document.getElementById("eventType").value = event.eventType;
        document.getElementById("venue").value = event.venue;
        document.getElementById("organizerName").value = event.organizerName;
        document.getElementById("eventDate").value = event.eventDate;
        document.getElementById("registrationFee").value = event.registrationFee;

        document.getElementById("formTitle").innerText = "Update Event";
        document.getElementById("submitBtn").innerText = "Update Event";
        document.getElementById("cancelBtn").style.display = "block";

        window.scrollTo(0, 0);

    })

    .catch(error => {
        alert("Error: " + error.message);
    });

}

// DELETE
function deleteEvent(id) {

    if (confirm("Are you sure you want to delete this event?")) {

        fetch(API_URL + "/" + id, {
            method: "DELETE"
        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to delete event");
            }

            alert("Event deleted successfully!");

            getEvents();

        })

        .catch(error => {
            alert("Error: " + error.message);
        });

    }

}

// RESET FORM
function resetForm() {

    eventForm.reset();

    document.getElementById("eventId").value = "";

    document.getElementById("formTitle").innerText = "Add New Event";

    document.getElementById("submitBtn").innerText = "Add Event";

    document.getElementById("cancelBtn").style.display = "none";

}

// Load events when page opens
getEvents();

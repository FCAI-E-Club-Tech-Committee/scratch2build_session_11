const stateBanner = document.getElementById("state-banner");
const eventsList = document.getElementById("events-list");

// Helper enforcing the 4 explicit UI States: LOADING, EMPTY, SUCCESS, ERROR
function setUIState(state, message = "") {
    stateBanner.textContent = message ? `${state}: ${message}` : state;
}

// DEMO 2A: GET Request + 4 UI States
async function fetchEvents(endpoint) {
    setUIState("LOADING", "Requesting JSON payload from server...");
    eventsList.innerHTML = "";

    try {
        const response = await fetch(endpoint, {
            method: "GET",
            headers: { Accept: "application/json" },
        });

        // CRITICAL GUARD: fetch() does NOT reject on HTTP 404 or 500!
        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status} (${response.statusText || "Not Found"})`,
            );
        }

        const posts = await response.json();
        const slice = posts.slice(0, 4);

        if (slice.length === 0) {
            setUIState("EMPTY", "No upcoming events returned by API.");
            return;
        }

        setUIState(
            "SUCCESS",
            `Loaded ${slice.length} items (HTTP ${response.status})`,
        );
        eventsList.innerHTML = slice
            .map((item) => `<li>#${item.id}: ${item.title}</li>`)
            .join("");
    } catch (err) {
        setUIState("ERROR", err.message);
    }
}

// DEMO 2B: POST Request with JSON Body & Content-Type Header
async function createRegistration() {
    setUIState("LOADING", "Sending POST payload...");

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    studentName: "Mariam Tarek",
                    track: "Full-Stack Web",
                    week: 6,
                }),
            },
        );

        if (!response.ok) {
            throw new Error(
                `Failed to create resource: HTTP ${response.status}`,
            );
        }

        const created = await response.json();
        setUIState(
            "SUCCESS",
            `Created record ID #${created.id} (HTTP ${response.status})`,
        );
        eventsList.innerHTML = `<li>#${created.id}: ${created.studentName} — ${created.track} (Week ${created.week})</li>`;
    } catch (err) {
        setUIState("ERROR", err.message);
    }
}

// Wire Demo Buttons
document.getElementById("btn-get").addEventListener("click", () => {
    fetchEvents("https://jsonplaceholder.typicode.com/posts");
});

document.getElementById("btn-post").addEventListener("click", () => {
    createRegistration();
});

document.getElementById("btn-404").addEventListener("click", () => {
    fetchEvents("https://jsonplaceholder.typicode.com/invalid-route-404");
});

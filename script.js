
// KathArtsis Results Portal

const API_URL = "https://script.google.com/macros/s/AKfycbzTrQVtE5LzMq0NmGBm_vAgIkuPIsBLQ5JywmTPM50GDffbLhasu8gUS13L8VxH6rrisA/exec";

const teamNames = [
    "ECCLESIA",
    "PARRHESIA",
    "ISONOMIA"
];

let publishedResults = [];

// Safely display text from the database
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display team scores
function displayTeams(scores) {
    const cards = document.querySelectorAll(".team-card");

    teamNames.forEach((name, index) => {
        const card = cards[index];

        if (!card) return;

        const points = card.querySelector(".points");

        if (points) {
            points.textContent = scores[name] ?? 0;
        }
    });
}

// Show initial message
function showInitialMessage() {
    const area = document.querySelector(".empty-state");

    if (area) {
        area.innerHTML = `
            <h3>Results Coming Soon</h3>
            <p>Official competition results will appear here once published.</p>
        `;
    }
}

// Display matching results
function showResults(results) {
    const area = document.querySelector(".empty-state");

    if (!area) return;

    if (results.length === 0) {
        area.innerHTML = `
            <h3>No Results Available</h3>
            <p>No published results match your search.</p>
        `;
        return;
    }

    area.innerHTML = results.map(result => {
        const students = (result.students || [])
            .map(student => escapeHTML(student.name))
            .filter(Boolean)
            .join(", ");

        const positionNames = {
            1: "1st Place",
            2: "2nd Place",
            3: "3rd Place"
        };

        const position =
            positionNames[result.position] ||
            result.position + "th Place";

        return `
            <div class="result-item">
                <h3>${escapeHTML(result.programme)}</h3>
                <p>Category: ${escapeHTML(result.category)}</p>
                <p>Team: ${escapeHTML(result.team)}</p>
                <p>Position: ${escapeHTML(position)}</p>
                <p>Points: ${escapeHTML(result.points)}</p>
                <p>Students: ${students || "—"}</p>
            </div>
        `;
    }).join("");
}

// Search published results
function searchResults() {
    const searchInput = document.querySelector(".search-box");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase().trim();

        if (!query) {
            showInitialMessage();
            return;
        }

        const filtered = publishedResults.filter(result => {
            const studentNames = (result.students || [])
                .map(student => student.name)
                .join(" ");

            const searchableText = [
                result.programme,
                result.category,
                result.team,
                result.position,
                studentNames
            ].join(" ").toLowerCase();

            return searchableText.includes(query);
        });

        showResults(filtered);
    });
}

// Receive data from Google Sheets
window.handleKathArtsisData = function (data) {
    if (!data || !data.success) {
        showInitialMessage();
        console.error("Results API error:", data?.error);
        return;
    }

    publishedResults = data.results || [];

    displayTeams(data.teams || {});
    showInitialMessage();
};

// Connect to Google Sheets API using JSONP
function loadResults() {
    const script = document.createElement("script");

    script.src = API_URL + "?callback=handleKathArtsisData";
    script.async = true;

    script.onerror = function () {
        console.error("Could not connect to the results database.");
    };

    document.body.appendChild(script);
}

// Start website
displayTeams({});
showInitialMessage();
searchResults();
loadResults();

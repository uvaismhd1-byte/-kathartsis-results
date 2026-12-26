
// KathArtsis Results Portal

const teams = [
    {
        name: "ECCLESIA",
        points: 0
    },
    {
        name: "PARRHESIA",
        points: 0
    },
    {
        name: "ISONOMIA",
        points: 0
    }
];

// Display team scores
function displayTeams() {
    const cards = document.querySelectorAll(".team-card");

    teams.forEach((team, index) => {
        cards[index].querySelector(".points").textContent =
            team.points;
    });
}

// Search functionality
function searchResults() {
    const searchInput = document.querySelector(".search-box");
    const emptyState = document.querySelector(".empty-state");

    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase().trim();

        if (query.length > 0) {
            emptyState.innerHTML = `
                <h3>No Results Available</h3>
                <p>Results for "${query}" have not been published yet.</p>
            `;
        } else {
            emptyState.innerHTML = `
                <h3>Results Coming Soon</h3>
                <p>Official competition results will be published here.</p>
            `;
        }
    });
}

// Start website functions
displayTeams();
searchResults();

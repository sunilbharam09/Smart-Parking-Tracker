const rows = ["A", "B", "C", "D"];
const cols = 6;
const spots = [];

rows.forEach(r => {
    for (let i = 1; i <= cols; i++) {
        spots.push({ id: r + i, status: "free" });
    }
});

const grid = document.getElementById("grid");

function render() {
    grid.innerHTML = "";

    const filter = document.getElementById("filterSelect").value;
    const search = document.getElementById("searchInput").value.toLowerCase();

    const visible = spots.filter(s => {
        if (filter !== "all" && s.status !== filter) return false;
        if (search && !s.id.toLowerCase().includes(search)) return false;
        return true;
    });

    updateStats();

    visible.forEach((spot) => {
        const div = document.createElement("div");
        div.className = `spot ${spot.status}`;
        div.innerHTML = `
            <div>${spot.id}</div>
            <div>${spot.status.toUpperCase()}</div>
            <button onclick="toggleStatus('${spot.id}')">Toggle</button>
        `;
        grid.appendChild(div);
    });
}

function updateStats() {
    document.getElementById("totalSpots").textContent = spots.length;
    document.getElementById("freeSpots").textContent = spots.filter(s => s.status === "free").length;
    document.getElementById("takenSpots").textContent = spots.filter(s => s.status === "taken").length;
}

function toggleStatus(id) {
    const spot = spots.find(s => s.id === id);
    spot.status = spot.status === "free" ? "taken" : "free";
    render();
}

document.getElementById("submitVehicle").addEventListener("click", () => {
    const owner = document.getElementById("ownerName").value;
    const vehicle = document.getElementById("vehicleNumber").value;

    if (owner === "" || vehicle === "") {
        alert("Fill all details");
        return;
    }

    const freeSpot = spots.find(s => s.status === "free");

    if (!freeSpot) {
        alert("No free spots");
        return;
    }

    freeSpot.status = "taken";

    document.getElementById("receiptOwner").textContent = "Owner: " + owner;
    document.getElementById("receiptVehicle").textContent = "Vehicle: " + vehicle;
    document.getElementById("receiptSpot").textContent = "Spot: " + freeSpot.id;

    document.getElementById("receipt").style.display = "block";

    render();
});

render();

// Load saved activities from localStorage right away, or default to an empty array
let activities = JSON.parse(localStorage.getItem("xc_activities")) || [];

// Run when the page loads to render existing saved items
document.addEventListener("DOMContentLoaded", () => {
    renderAllActivities();
});

function submitActivity() {
    const name = document.getElementById("activity-name").value;
    const description = document.getElementById("activity-description").value;
    const tags = document.getElementById("activity-tags").value;
    // Fallback to 0 if inputs are empty strings to prevent calculation issues
    const duration = parseFloat(document.getElementById("activity-duration").value) || 0;
    const distance = parseFloat(document.getElementById("activity-distance").value) || 0;
    const elevation = parseFloat(document.getElementById("activity-elevation").value) || 0;
    const date = document.getElementById("activity-date").value || new Date().toISOString().split('T')[0];

    // Unique ID to easily target for deletion
    const id = Date.now();

    const activityLog = { id, name, description, tags, duration, distance, elevation, date };
    
    // Add to our main data array
    activities.push(activityLog);
    
    // Save updated array to localStorage
    localStorage.setItem("xc_activities", JSON.stringify(activities));

    // Refresh UI list and clear form
    renderAllActivities();
    clearForm();
}

function renderAllActivities() {
    const logContainer = document.getElementById("activity-log");
    logContainer.innerHTML = ""; // Clear existing UI list

    activities.forEach(activity => {
        const card = document.createElement("div");
        card.className = "activity-card";

        const fields = [
            ["Name", activity.name],
            ["Description", activity.description],
            ["Tags", activity.tags],
            ["Duration (mins)", activity.duration],
            ["Distance (mi)", activity.distance],
            ["Elevation (ft)", activity.elevation],
            ["Date", activity.date]
        ];

        fields.forEach(([label, value]) => {
            const row = document.createElement("p");
            row.className = "activity-card-row";

            const labelElement = document.createElement("span");
            labelElement.className = "activity-card-label";
            labelElement.textContent = label + ":";

            row.appendChild(labelElement);
            row.appendChild(document.createTextNode(" " + value));
            card.appendChild(row);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-activity-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function() {
            deleteActivity(activity.id);
        };

        card.appendChild(deleteBtn);
        logContainer.appendChild(card);
    });
}

function deleteActivity(id) {
    // Filter out the deleted activity item
    activities = activities.filter(act => act.id !== id);
    localStorage.setItem("xc_activities", JSON.stringify(activities));
    renderAllActivities();
}

function clearForm() {
    document.getElementById("activity-name").value = "";
    document.getElementById("activity-description").value = "";
    document.getElementById("activity-duration").value = "";
    document.getElementById("activity-distance").value = "";
    document.getElementById("activity-elevation").value = "";
    document.getElementById("activity-date").value = "";
}
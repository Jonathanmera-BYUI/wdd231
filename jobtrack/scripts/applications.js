
const applicationModal = document.querySelector("#applicationModal");
const applicationForm = document.querySelector("#applicationForm");
const addApplicationButton = document.querySelector("#addApplicationButton");
const closeApplicationModal = document.querySelector("#closeApplicationModal");

const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
let applications = JSON.parse(localStorage.getItem("applications")) || [];

const statusColumns = {
    saved: "savedColumn",
    applied: "appliedColumn",
    interview: "interviewColumn",
    offer: "offerColumn",
    rejected: "rejectedColumn"
};

function getColumnContainer(columnId) {
    const column = document.querySelector(`#${columnId}`);

    return column.querySelector(".kanban-cards") || column;
}

function renderApplications() {
    Object.values(statusColumns).forEach(columnId => {
        getColumnContainer(columnId).innerHTML = "";
    });

    savedJobs.forEach(job => {
        const card = document.createElement("article");
        card.className = "application-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p>${job.company}</p>
            <p>${job.location}</p>
            <a href="${job.url}" target="_blank" rel="noopener noreferrer">
                View Job
            </a>
        `;

        getColumnContainer("savedColumn").appendChild(card);
    });

    applications.forEach(application => {
        const columnId = statusColumns[application.status];

        if (!columnId) return;

        const card = document.createElement("article");
        card.className = "application-card";

        card.innerHTML = `
            <h3>${application.position}</h3>
            <p>${application.company}</p>
            <p>${application.location}</p>
            <p>Applied: ${application.date || "Not specified"}</p>

            <label>
                Status:
                <select class="status-select" data-id="${application.id}">
                    <option value="saved">Saved</option>
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                </select>
            </label>

            <button class="delete-application" data-id="${application.id}">
                Delete
            </button>
        `;

        card.querySelector(".status-select").value = application.status;

        getColumnContainer(columnId).appendChild(card);
    });

    updateCounts();
}

function updateCounts() {
    const counts = {
        saved: savedJobs.length + applications.filter(app => app.status === "saved").length,
        applied: applications.filter(app => app.status === "applied").length,
        interview: applications.filter(app => app.status === "interview").length,
        offer: applications.filter(app => app.status === "offer").length,
        rejected: applications.filter(app => app.status === "rejected").length
    };

    Object.entries(counts).forEach(([status, count]) => {
        const countElement = document.querySelector(`#${status}ColumnCount`);

        if (countElement) {
            countElement.textContent = count;
        }
    });

    ["applied", "interview", "offer", "rejected"].forEach(status => {
        const summaryElement = document.querySelector(`#kanban${status.charAt(0).toUpperCase() + status.slice(1)}Count`);

        if (summaryElement) {
            summaryElement.textContent = counts[status];
        }
    });
}

addApplicationButton.addEventListener("click", () => {
    applicationForm.reset();
    applicationModal.showModal();
});

closeApplicationModal.addEventListener("click", () => {
    applicationModal.close();
});

applicationForm.addEventListener("submit", event => {
    event.preventDefault();

    const newApplication = {
        id: Date.now(),
        company: document.querySelector("#applicationCompany").value,
        position: document.querySelector("#applicationPosition").value,
        location: document.querySelector("#applicationLocation").value,
        status: document.querySelector("#applicationStatus").value.toLowerCase(),
        date: document.querySelector("#applicationDate").value
    };

    applications.push(newApplication);

    localStorage.setItem("applications", JSON.stringify(applications));

    renderApplications();
    applicationModal.close();
    applicationForm.reset();
});

document.querySelector("#kanbanBoard").addEventListener("change", event => {
    if (!event.target.matches(".status-select")) return;

    const applicationId = Number(event.target.dataset.id);
    const newStatus = event.target.value;

    applications = applications.map(application =>
        application.id === applicationId
            ? { ...application, status: newStatus }
            : application
    );

    localStorage.setItem("applications", JSON.stringify(applications));
    renderApplications();
});

document.querySelector("#kanbanBoard").addEventListener("click", event => {
    const deleteButton = event.target.closest(".delete-application");

    if (!deleteButton) return;

    const applicationId = Number(deleteButton.dataset.id);

    applications = applications.filter(application =>
        application.id !== applicationId
    );

    localStorage.setItem("applications", JSON.stringify(applications));
    renderApplications();
});

renderApplications();

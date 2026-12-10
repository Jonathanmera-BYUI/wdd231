
const jobsContainer = document.querySelector("#jobsContainer");

const jobModal = document.querySelector("#jobModal");
const closeModalButton = document.querySelector("#closeModal");
const applyJobButton = document.querySelector("#applyJobButton");
const saveJobButton = document.querySelector("#saveJobButton");
const viewLinkedInButton = document.querySelector("#viewLinkedInButton");

const jobSearch = document.querySelector("#jobSearch");
const locationFilter = document.querySelector("#locationFilter");
const typeFilter = document.querySelector("#typeFilter");
const sortJobs = document.querySelector("#sortJobs");
const jobResultsCount = document.querySelector("#jobResultsCount");
const searchForm = document.querySelector("#searchForm");
const noJobsMessage = document.querySelector("#noJobsMessage");

let allJobs = [];
let currentJob = null;

// Load jobs from JSON
async function loadJobs() {
    try {
        const response = await fetch("data/jobs.json");

        if (!response.ok) {
            throw new Error("Failed to load jobs.");
        }

        allJobs = await response.json();

        filterJobs();

    } catch (error) {
        console.error("Error loading jobs:", error);

        jobsContainer.innerHTML =
            "<p>Unable to load job opportunities.</p>";
    }
}

// Create job cards
function renderJobs(jobs) {
    if (jobs.length === 0) {
        jobsContainer.innerHTML = "";
        noJobsMessage.classList.remove("hidden");
        return;
    }

    noJobsMessage.classList.add("hidden");

    jobsContainer.innerHTML = jobs.map(job => `
        <article class="job-card">

            <div class="job-card-header">

                <div class="company-logo">
                    ${job.company.charAt(0).toUpperCase()}
                </div>

                <div>
                    <h3>${job.title}</h3>
                    <p>${job.company}</p>
                </div>

            </div>

            <div class="job-meta">
                <span class="job-tag">${job.location}</span>
                <span class="job-tag">${job.type}</span>
            </div>

            <p class="job-card-description">
                ${job.description}
            </p>

            <div class="job-card-footer">

                <button
                    type="button"
                    class="button button-primary view-job-btn"
                    data-job-id="${job.id}">
                    View Details
                </button>

                <a
                    class="button button-secondary"
                    href="${job.url}"
                    target="_blank"
                    rel="noopener noreferrer">
                    LinkedIn
                </a>

            </div>

        </article>
    `).join("");
}

// Filter and sort jobs
function filterJobs() {
    const searchText = jobSearch.value.trim().toLowerCase();
    const locationText = locationFilter.value.trim().toLowerCase();
    const selectedType = typeFilter.value.trim().toLowerCase();

    let filteredJobs = allJobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.description.toLowerCase().includes(searchText);

        const matchesLocation =
            job.location.toLowerCase().includes(locationText);

        const matchesType =
            selectedType === "" ||
            job.type.toLowerCase().includes(selectedType);

        return matchesSearch && matchesLocation && matchesType;
    });

    if (sortJobs.value === "title") {
        filteredJobs.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else if (sortJobs.value === "company") {
        filteredJobs.sort((a, b) =>
            a.company.localeCompare(b.company)
        );
    }

    renderJobs(filteredJobs);
    updateResultsCount(filteredJobs.length);
}

// Update results counter
function updateResultsCount(count) {
    jobResultsCount.textContent = count;
}

// Open job details modal
jobsContainer.addEventListener("click", event => {
    const button = event.target.closest(".view-job-btn");

    if (!button) return;

    const jobId = Number(button.dataset.jobId);

    currentJob = allJobs.find(job => job.id === jobId);

    if (!currentJob) return;

    document.querySelector("#modalJobTitle").textContent =
        currentJob.title;

    document.querySelector("#modalCompanyName").textContent =
        currentJob.company;

    document.querySelector("#modalJobLocation").textContent =
        currentJob.location;

    document.querySelector("#modalJobType").textContent =
        currentJob.type;

    document.querySelector("#modalJobDescription").textContent =
        currentJob.description;

    viewLinkedInButton.href = currentJob.url;

    const savedJobs =
        JSON.parse(localStorage.getItem("savedJobs")) || [];

    const alreadySaved = savedJobs.some(
        job => job.id === currentJob.id
    );

    saveJobButton.textContent = alreadySaved
        ? "Remove Saved Job"
        : "Save Job";

    jobModal.showModal();
});

// Close modal
closeModalButton.addEventListener("click", () => {
    jobModal.close();
});

// Apply for a job
applyJobButton.addEventListener("click", () => {
    if (!currentJob) return;

    const params = new URLSearchParams({
        company: currentJob.company,
        position: currentJob.title,
        location: currentJob.location
    });

    window.location.href =
        `form-action.html?${params.toString()}`;
});

// Save or remove saved job
saveJobButton.addEventListener("click", () => {
    if (!currentJob) return;

    let savedJobs =
        JSON.parse(localStorage.getItem("savedJobs")) || [];

    const alreadySaved = savedJobs.some(
        job => job.id === currentJob.id
    );

    if (alreadySaved) {
        savedJobs = savedJobs.filter(
            job => job.id !== currentJob.id
        );

        saveJobButton.textContent = "Save Job";

    } else {
        savedJobs.push(currentJob);

        saveJobButton.textContent = "Remove Saved Job";
    }

    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );
});

// Search and filter events
jobSearch.addEventListener("input", filterJobs);

locationFilter.addEventListener("input", filterJobs);

typeFilter.addEventListener("change", filterJobs);

sortJobs.addEventListener("change", filterJobs);

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    filterJobs();
});

// Load jobs when page starts
loadJobs();
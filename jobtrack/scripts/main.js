
/* ===== Current year ===== */

const yearElement = document.querySelector("#currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ===== Mobile navigation ===== */

const menuButton = document.querySelector("#menuButton");
const sidebar = document.querySelector("#sidebar");

if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
    });
}


/* ===== Dashboard ===== */

function getStoredData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        console.error(`Error reading ${key} from localStorage:`, error);
        return [];
    }
}


function updateDashboard() {
    const savedJobs = getStoredData("savedJobs");
    const applications = getStoredData("applications");

    const savedJobsCount = document.querySelector("#savedJobsCount");
    const applicationsCount = document.querySelector("#applicationsCount");
    const interviewsCount = document.querySelector("#interviewsCount");
    const offersCount = document.querySelector("#offersCount");

    const appliedCount = document.querySelector("#appliedCount");
    const interviewProgressCount = document.querySelector("#interviewProgressCount");
    const offerProgressCount = document.querySelector("#offerProgressCount");

    const recentApplications = document.querySelector("#recentApplications");

    // Only run dashboard code on the Dashboard page
    if (!savedJobsCount || !applicationsCount || !recentApplications) {
        return;
    }

    const appliedApplications = applications.filter(
        application => application.status?.toLowerCase() === "applied"
    );

    const interviewApplications = applications.filter(
        application => application.status?.toLowerCase() === "interview"
    );

    const offerApplications = applications.filter(
        application => application.status?.toLowerCase() === "offer"
    );

    // Update statistics
    savedJobsCount.textContent = savedJobs.length;
    applicationsCount.textContent = applications.length;
    interviewsCount.textContent = interviewApplications.length;
    offersCount.textContent = offerApplications.length;

    // Update progress numbers
    appliedCount.textContent = appliedApplications.length;
    interviewProgressCount.textContent = interviewApplications.length;
    offerProgressCount.textContent = offerApplications.length;

    // Calculate progress bar percentages
    const totalApplications = applications.length;

    const appliedPercentage = totalApplications > 0
        ? (appliedApplications.length / totalApplications) * 100
        : 0;

    const interviewPercentage = totalApplications > 0
        ? (interviewApplications.length / totalApplications) * 100
        : 0;

    const offerPercentage = totalApplications > 0
        ? (offerApplications.length / totalApplications) * 100
        : 0;

    const appliedBar = document.querySelector(".applied-bar");
    const interviewBar = document.querySelector(".interview-bar");
    const offerBar = document.querySelector(".offer-bar");

    if (appliedBar) {
        appliedBar.style.width = `${appliedPercentage}%`;
    }

    if (interviewBar) {
        interviewBar.style.width = `${interviewPercentage}%`;
    }

    if (offerBar) {
        offerBar.style.width = `${offerPercentage}%`;
    }

    // Update recent applications table
    recentApplications.innerHTML = "";

    if (applications.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.className = "empty-state";
        cell.textContent =
            "No applications yet. Start exploring opportunities to build your job search.";

        row.appendChild(cell);
        recentApplications.appendChild(row);

        return;
    }

    const recentItems = [...applications]
        .sort((a, b) => {
            const dateA = new Date(a.date || 0);
            const dateB = new Date(b.date || 0);

            return dateB - dateA;
        })
        .slice(0, 5);

    recentItems.forEach(application => {
        const row = document.createElement("tr");

        const companyCell = document.createElement("td");
        companyCell.textContent = application.company || "Not specified";

        const positionCell = document.createElement("td");
        positionCell.textContent = application.position || "Not specified";

        const dateCell = document.createElement("td");

        if (application.date) {
            const date = new Date(`${application.date}T00:00:00`);

            dateCell.textContent = Number.isNaN(date.getTime())
                ? application.date
                : date.toLocaleDateString("en-US");
        } else {
            dateCell.textContent = "Not specified";
        }

        const statusCell = document.createElement("td");
        const status = application.status || "applied";

        statusCell.textContent =
            status.charAt(0).toUpperCase() + status.slice(1);

        row.append(
            companyCell,
            positionCell,
            dateCell,
            statusCell
        );

        recentApplications.appendChild(row);
    });
}


// Update dashboard when page loads
updateDashboard();

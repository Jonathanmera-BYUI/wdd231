
const submissionDetails = document.querySelector("#submissionDetails");
const currentYear = document.querySelector("#currentYear");

currentYear.textContent = new Date().getFullYear();

const params = new URLSearchParams(window.location.search);

const company = params.get("company");
const position = params.get("position");
const location = params.get("location");

if (company && position) {
    submissionDetails.innerHTML = `
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Position:</strong> ${position}</p>
        <p><strong>Location:</strong> ${location || "Not specified"}</p>
        <p><strong>Status:</strong> Applied</p>
    `;

    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    const alreadyExists = applications.some(application =>
        application.company === company &&
        application.position === position
    );

    if (!alreadyExists) {
        const newApplication = {
            id: Date.now(),
            company: company,
            position: position,
            location: location || "Not specified",
            status: "applied",
            date: new Date().toISOString().split("T")[0]
        };

        applications.push(newApplication);

        localStorage.setItem("applications", JSON.stringify(applications));
    }

} else {
    submissionDetails.innerHTML = `
        <p class="empty-state">
            No submission information was found.
            Please return and select a job opportunity.
        </p>
    `;
}

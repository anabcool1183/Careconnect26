function generateSummary() {

    let issue = document.getElementById("issue").value;

    let summary = "Health Concern Received.\n";

    if (issue.toLowerCase().includes("fever")) {
        summary += "• Fever detected\n";
    }

    if (issue.toLowerCase().includes("headache")) {
        summary += "• Headache detected\n";
    }

    if (issue.toLowerCase().includes("cough")) {
        summary += "• Cough detected\n";
    }

    summary += "\nPriority: Medium";
    summary += "\nRecommended: Contact a healthcare volunteer.";

    document.getElementById("result").innerText = summary;
}
// CareConnect front-end behavior: patient summary, validation, volunteer registration (localStorage), UX helpers

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast' + (isError ? ' error' : '');
    toast.hidden = false;

    setTimeout(() => {
        toast.hidden = true;
    }, 3500);
}

function validateEmail(email) {
    // simple email regex
    return /\S+@\S+\.\S+/.test(email);
}

function saveVolunteer(vol) {
    const key = 'careconnect_volunteers';
    let list = [];
    try {
        list = JSON.parse(localStorage.getItem(key) || '[]');
    } catch (e) {
        list = [];
    }
    list.push(vol);
    localStorage.setItem(key, JSON.stringify(list));
}

function generateSummary(event) {
    event && event.preventDefault();

    const nameEl = document.getElementById('name');
    const ageEl = document.getElementById('age');
    const issueEl = document.getElementById('issue');
    const resultEl = document.getElementById('result');

    const name = (nameEl.value || '').trim();
    const age = (ageEl.value || '').trim();
    const issue = (issueEl.value || '').trim();

    // basic validation
    const errors = [];
    if (!name) errors.push('Name is required.');
    if (!age) errors.push('Age is required.');
    if (!issue) errors.push('Please describe the health concern.');

    if (errors.length) {
        resultEl.innerHTML = '<div class="error">' + errors.join('<br>') + '</div>';
        showToast('Please fix the errors in the form.', true);
        return;
    }

    let summaryHTML = '';
    summaryHTML += '<strong>Patient:</strong> ' + escapeHtml(name) + '<br>';
    summaryHTML += '<strong>Age:</strong> ' + escapeHtml(age) + '<br><br>';

    summaryHTML += '<strong>Health Concern Summary</strong><br>';
    summaryHTML += '&middot; Health Concern Received.<br>';

    const lower = issue.toLowerCase();
    if (lower.includes('fever')) {
        summaryHTML += '&middot; Fever detected<br>';
    }
    if (lower.includes('headache')) {
        summaryHTML += '&middot; Headache detected<br>';
    }
    if (lower.includes('cough')) {
        summaryHTML += '&middot; Cough detected<br>';
    }

    summaryHTML += '<br><strong>Priority:</strong> Medium<br>';
    summaryHTML += '<strong>Recommended:</strong> Contact a healthcare volunteer.';

    resultEl.innerHTML = summaryHTML;

    // clear form after short delay to give user time to see result
    setTimeout(() => {
        nameEl.value = '';
        ageEl.value = '';
        issueEl.value = '';
    }, 800);

    showToast('Support request submitted — volunteers will follow up.');
}

function registerVolunteer(event) {
    event && event.preventDefault();

    const vNameEl = document.getElementById('volunteer-name');
    const vEmailEl = document.getElementById('volunteer-email');
    const vRoleEl = document.getElementById('volunteer-role');
    const vResultEl = document.getElementById('volunteer-result');

    const name = (vNameEl.value || '').trim();
    const email = (vEmailEl.value || '').trim();
    const role = (vRoleEl.value || '').trim();

    const errors = [];
    if (!name) errors.push('Name is required.');
    if (!email) errors.push('Email is required.');
    else if (!validateEmail(email)) errors.push('Email is not valid.');

    if (errors.length) {
        vResultEl.innerHTML = '<div class="error">' + errors.join('<br>') + '</div>';
        showToast('Please fix the volunteer form errors.', true);
        return;
    }

    const volunteer = { name, email, role, registeredAt: new Date().toISOString() };
    saveVolunteer(volunteer);

    vResultEl.innerHTML = '<div class="success">Thank you, ' + escapeHtml(name) + '. You are registered as <strong>' + escapeHtml(role) + '</strong>.</div>';

    // clear volunteer form
    vNameEl.value = '';
    vEmailEl.value = '';
    vRoleEl.value = 'First Aid';

    showToast('Volunteer registered — thank you!');
}

function escapeHtml(str) {
    return str.replace(/[&<>"'`=\/]/g, function (s) {
        return ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
            '/': '&#x2F;',
            '`': '&#x60;',
            '=': '&#x3D;'
        })[s];
    });
}

// Attach form handlers on DOM ready
document.addEventListener('DOMContentLoaded', function () {
    const pForm = document.getElementById('patient-form');
    pForm.addEventListener('submit', generateSummary);

    const vForm = document.getElementById('volunteer-form');
    vForm.addEventListener('submit', registerVolunteer);
});

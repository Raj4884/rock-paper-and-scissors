// Navigation Logic
function navigateTo(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
        view.classList.add('hidden');
        if (view.id === viewId + '-view') {
            view.classList.remove('hidden');
            view.classList.add('active');
        }
    });

    if (viewId === 'home') {
        document.getElementById('home-view').classList.add('active');
        document.getElementById('home-view').classList.remove('hidden');
    }
}

// Random Updates Logic
const updates = [
    "Hearing for Smith vs. City Council scheduled for tomorrow at 10 AM.",
    "New environmental amendment applied to 15 pending cases.",
    "Traffic violation processing time reduced by 20% this week.",
    "Judge Roberts has cleared 5 prioritized family law cases today.",
    "System maintenance scheduled for Saturday night."
];

function startUpdatesTicker() {
    const ticker = document.getElementById('updates-ticker');
    let index = 0;

    // Initial update
    ticker.textContent = updates[index];

    setInterval(() => {
        index = (index + 1) % updates.length;
        ticker.style.opacity = 0;
        setTimeout(() => {
            ticker.textContent = updates[index];
            ticker.style.opacity = 1;
        }, 500);
    }, 4000);
}

// Case Prioritization Logic
const casesData = {
    "CASE-101": {
        title: "Estate Dispute: Johnson Family",
        explanation: "This case is prioritized because it involves elderly parties (over 80 years old) and has been pending for over 3 years. The system flags this as 'High Urgency' to ensure timely justice for vulnerable seniors.",
        factors: [
            "Party Age > 80 (Critical Priority)",
            "Pending Duration > 3 Years",
            "Asset Frozen Status causing financial hardship"
        ],
        chartData: [85, 40, 90, 60] // Urgency, Complexity, Impact, Readiness
    },
    "CASE-202": {
        title: "Small Business Contract Breach",
        explanation: "Prioritized due to the potential economic impact on local employment. The plaintiff is at risk of bankruptcy if the dispute is not resolved within the quarter.",
        factors: [
            "Economic Impact: High",
            "Imminent Bankruptcy Risk",
            "Documentation Complete"
        ],
        chartData: [70, 30, 80, 95]
    }
};

let priorityChart = null;

function searchCase() {
    const searchInput = document.getElementById('case-search').value.trim().toUpperCase();
    const resultContainer = document.getElementById('case-results');
    const titleEl = document.getElementById('case-title');
    const explanationEl = document.getElementById('case-explanation');
    const factorsEl = document.getElementById('case-factors');

    // Simple mock search, default to CASE-101 if not found for demo purposes
    let caseData = casesData[searchInput];

    if (!caseData && searchInput !== "") {
        // Fallback for demo if user types something random
        alert("Case not found. Try 'CASE-101' or 'CASE-202'.");
        return;
    } else if (!caseData) {
        alert("Please enter a case number.");
        return;
    }

    // Populate Data
    titleEl.textContent = caseData.title;
    explanationEl.textContent = caseData.explanation;

    factorsEl.innerHTML = '';
    caseData.factors.forEach(factor => {
        const li = document.createElement('li');
        li.textContent = factor;
        factorsEl.appendChild(li);
    });

    resultContainer.classList.remove('hidden');

    // Render Chart
    renderPriorityChart(caseData.chartData);
}

function renderPriorityChart(data) {
    const ctx = document.getElementById('priorityChart').getContext('2d');

    if (priorityChart) {
        priorityChart.destroy();
    }

    priorityChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Urgency', 'Legal Complexity', 'Social Impact', 'Readiness'],
            datasets: [{
                label: 'Priority Score Metrics',
                data: data,
                backgroundColor: 'rgba(0, 86, 179, 0.2)',
                borderColor: 'rgba(0, 86, 179, 1)',
                pointBackgroundColor: 'rgba(0, 168, 204, 1)',
                borderWidth: 2
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: {
                        display: false
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Law Impact Logic
const lawsData = {
    "env_prot_2024": {
        title: "Environmental Protection Act 2024",
        explanation: "This new act introduces stricter penalties for industrial waste. It significantly affects ongoing manufacturing dispute cases by retroactively applying certain liability standards.",
        impacts: [
            "Clause 4a: Retroactive liability for chemical runoff.",
            "Clause 12: Mandatory mediation for environmental damages.",
            "Impacts 15% of current Civil Docket."
        ],
        chartType: 'bar',
        chartLabels: ['Manufacturing', 'Real Estate', 'Transport', 'Retail'],
        chartValues: [85, 45, 60, 10]
    },
    "digital_privacy_amd": {
        title: "Digital Privacy Amendment",
        explanation: "Expands consumer rights regarding data deletion. This will trigger a review of all pending data breach class actions to ensure compliance with new 'Right to be Forgotten' standards.",
        impacts: [
            "Clause 3: 'Right to be Forgotten' enforceability.",
            "Clause 7: Increased statutory damages for non-compliance.",
            "Delays expected in 20+ active class action suits."
        ],
        chartType: 'pie',
        chartLabels: ['Class Action', 'IP Disputes', 'Consumer Fraud', 'Other'],
        chartValues: [60, 20, 15, 5]
    },
    "rent_control_act": {
        title: "Rent Control & Tenant Safety Act",
        explanation: "Limits annual rent increases and enforces stricter safety inspections. Landlord-tenant disputes involving eviction will now require proof of safety compliance before proceeding.",
        impacts: [
            "Clause 1: Rent cap linked to CPI.",
            "Clause 5: Safety compliance prerequisite for eviction.",
            "Expected 30% increase in tenant-filed injunctions."
        ],
        chartType: 'line',
        chartLabels: ['Q1', 'Q2', 'Q3', 'Q4 (Projected)'],
        chartValues: [120, 135, 140, 180] // Cases affected trend
    }
};

let impactChart = null;

function analyzeLaw() {
    const select = document.getElementById('law-select');
    const key = select.value;
    const resultContainer = document.getElementById('law-results');

    if (!key) {
        resultContainer.classList.add('hidden');
        return;
    }

    const lawData = lawsData[key];

    document.getElementById('law-title').textContent = lawData.title;
    document.getElementById('law-explanation').textContent = lawData.explanation;

    const impactsEl = document.getElementById('law-impacts');
    impactsEl.innerHTML = '';
    lawData.impacts.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        impactsEl.appendChild(li);
    });

    resultContainer.classList.remove('hidden');
    renderImpactChart(lawData);
}

function renderImpactChart(data) {
    const ctx = document.getElementById('impactChart').getContext('2d');

    if (impactChart) {
        impactChart.destroy();
    }

    // Different chart config based on type for variety/realism
    let config = {
        type: data.chartType,
        data: {
            labels: data.chartLabels,
            datasets: [{
                label: 'Affected Cases / Impact Score',
                data: data.chartValues,
                backgroundColor: [
                    'rgba(0, 86, 179, 0.7)',
                    'rgba(0, 168, 204, 0.7)',
                    'rgba(100, 200, 150, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Impact Visualization'
                }
            }
        }
    };

    if (data.chartType === 'line') {
        config.data.datasets[0].borderColor = 'rgba(0, 86, 179, 1)';
        config.data.datasets[0].fill = false;
        config.data.datasets[0].tension = 0.4;
    }

    impactChart = new Chart(ctx, config);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    startUpdatesTicker();
});

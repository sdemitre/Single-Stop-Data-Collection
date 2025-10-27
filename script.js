// Global variables
let clientData = [];
let filteredClientData = [];

// Navigator license mapping
const navigatorLicenses = {
    'sarah-johnson': 'NYS-NAV-2024-001234',
    'michael-davis': 'NYS-NAV-2024-005678',
    'maria-rodriguez': 'NYS-NAV-2024-009012',
    'james-wilson': 'NYS-NAV-2024-003456'
};

// Mock client data - 20 entries
const mockClientData = [
    {
        id: 1,
        name: "Jennifer Martinez",
        address: "123 Main St, Albany, NY 12208",
        ssnLast4: "4567",
        gender: "female",
        maritalStatus: "married",
        insurance: ["medicaid"],
        annualIncome: 45000,
        numDependents: 2,
        federalPrograms: "SNAP, WIC, TANF",
        navigator: "sarah-johnson",
        navigatorName: "Sarah Johnson",
        navigatorLicense: "NYS-NAV-2024-001234",
        dateCreated: "2025-10-15",
        followupNeeded: true,
        followupReason: "Incomplete Medicaid application documents",
        followupDate: "2025-10-30",
        followupStatus: "needed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 2,
        name: "Robert Thompson",
        address: "456 Oak Ave, Buffalo, NY 14201",
        ssnLast4: "8901",
        gender: "male",
        maritalStatus: "single",
        insurance: ["employer"],
        annualIncome: 52000,
        numDependents: 0,
        federalPrograms: "None currently eligible",
        navigator: "michael-davis",
        navigatorName: "Michael Davis",
        navigatorLicense: "NYS-NAV-2024-005678",
        dateCreated: "2025-10-20",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "none",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 3,
        name: "Maria Rodriguez",
        address: "789 Pine St, Rochester, NY 14604",
        ssnLast4: "2345",
        gender: "female",
        maritalStatus: "divorced",
        insurance: ["medicaid", "medicare"],
        annualIncome: 28000,
        numDependents: 3,
        federalPrograms: "SNAP, Medicaid, LIHEAP",
        navigator: "maria-rodriguez",
        navigatorName: "Maria Rodriguez",
        navigatorLicense: "NYS-NAV-2024-009012",
        dateCreated: "2025-10-18",
        followupNeeded: true,
        followupReason: "Need to verify Medicare Part B enrollment",
        followupDate: "2025-11-01",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Medicare Benefits Department",
        referralReason: "Complex dual eligibility case requiring specialized assistance"
    },
    {
        id: 4,
        name: "James Wilson",
        address: "321 Elm St, Syracuse, NY 13201",
        ssnLast4: "6789",
        gender: "male",
        maritalStatus: "married",
        insurance: ["private"],
        annualIncome: 75000,
        numDependents: 1,
        federalPrograms: "None",
        navigator: "james-wilson",
        navigatorName: "James Wilson",
        navigatorLicense: "NYS-NAV-2024-003456",
        dateCreated: "2025-10-25",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "none",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 5,
        name: "Lisa Chen",
        address: "654 Broadway, New York, NY 10012",
        ssnLast4: "1122",
        gender: "female",
        maritalStatus: "single",
        insurance: ["medicaid"],
        annualIncome: 32000,
        numDependents: 1,
        federalPrograms: "SNAP, WIC, Childcare assistance",
        navigator: "sarah-johnson",
        navigatorName: "Sarah Johnson",
        navigatorLicense: "NYS-NAV-2024-001234",
        dateCreated: "2025-10-22",
        followupNeeded: true,
        followupReason: "Pending income verification documents",
        followupDate: "2025-10-28",
        followupStatus: "needed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 6,
        name: "Michael Brown",
        address: "987 Center St, Utica, NY 13501",
        ssnLast4: "3344",
        gender: "male",
        maritalStatus: "widowed",
        insurance: ["medicare"],
        annualIncome: 24000,
        numDependents: 0,
        federalPrograms: "Medicare, SNAP, LIHEAP",
        navigator: "michael-davis",
        navigatorName: "Michael Davis",
        navigatorLicense: "NYS-NAV-2024-005678",
        dateCreated: "2025-10-19",
        followupNeeded: true,
        followupReason: "Medicare supplement plan selection needed",
        followupDate: "2025-11-05",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Senior Benefits Counselor",
        referralReason: "Client needs specialized Medicare counseling for supplement plans"
    },
    {
        id: 7,
        name: "Amanda Davis",
        address: "147 River Rd, Poughkeepsie, NY 12601",
        ssnLast4: "5566",
        gender: "female",
        maritalStatus: "married",
        insurance: ["employer", "medicaid"],
        annualIncome: 48000,
        numDependents: 4,
        federalPrograms: "Medicaid for children, SNAP",
        navigator: "maria-rodriguez",
        navigatorName: "Maria Rodriguez",
        navigatorLicense: "NYS-NAV-2024-009012",
        dateCreated: "2025-10-16",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "completed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 8,
        name: "Carlos Gonzalez",
        address: "258 Hill St, Yonkers, NY 10701",
        ssnLast4: "7788",
        gender: "male",
        maritalStatus: "single",
        insurance: ["medicaid"],
        annualIncome: 19000,
        numDependents: 0,
        federalPrograms: "Medicaid, SNAP, LIHEAP, SSI",
        navigator: "james-wilson",
        navigatorName: "James Wilson",
        navigatorLicense: "NYS-NAV-2024-003456",
        dateCreated: "2025-10-21",
        followupNeeded: true,
        followupReason: "SSI disability determination pending, may affect Medicaid eligibility",
        followupDate: "2025-11-10",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Disability Advocacy Services",
        referralReason: "Client needs assistance with SSI disability application process"
    },
    {
        id: 9,
        name: "Susan Miller",
        address: "369 Park Ave, Schenectady, NY 12305",
        ssnLast4: "9900",
        gender: "female",
        maritalStatus: "divorced",
        insurance: ["private"],
        annualIncome: 38000,
        numDependents: 2,
        federalPrograms: "None currently",
        navigator: "sarah-johnson",
        navigatorName: "Sarah Johnson",
        navigatorLicense: "NYS-NAV-2024-001234",
        dateCreated: "2025-10-23",
        followupNeeded: true,
        followupReason: "Exploring premium tax credits for private insurance",
        followupDate: "2025-11-02",
        followupStatus: "needed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 10,
        name: "David Johnson",
        address: "741 Maple St, Troy, NY 12180",
        ssnLast4: "1357",
        gender: "male",
        maritalStatus: "married",
        insurance: ["employer"],
        annualIncome: 68000,
        numDependents: 3,
        federalPrograms: "None",
        navigator: "michael-davis",
        navigatorName: "Michael Davis",
        navigatorLicense: "NYS-NAV-2024-005678",
        dateCreated: "2025-10-17",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "none",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 11,
        name: "Patricia Williams",
        address: "852 Washington St, Watertown, NY 13601",
        ssnLast4: "2468",
        gender: "female",
        maritalStatus: "single",
        insurance: ["medicare", "medicaid"],
        annualIncome: 16000,
        numDependents: 0,
        federalPrograms: "Medicare, Medicaid, SNAP, LIHEAP, SSI",
        navigator: "maria-rodriguez",
        navigatorName: "Maria Rodriguez",
        navigatorLicense: "NYS-NAV-2024-009012",
        dateCreated: "2025-10-14",
        followupNeeded: true,
        followupReason: "Annual Medicaid renewal due next month",
        followupDate: "2025-11-15",
        followupStatus: "needed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 12,
        name: "Thomas Anderson",
        address: "963 Lake St, Plattsburgh, NY 12901",
        ssnLast4: "3691",
        gender: "male",
        maritalStatus: "married",
        insurance: ["private", "medicaid"],
        annualIncome: 41000,
        numDependents: 2,
        federalPrograms: "Medicaid for spouse and children",
        navigator: "james-wilson",
        navigatorName: "James Wilson",
        navigatorLicense: "NYS-NAV-2024-003456",
        dateCreated: "2025-10-26",
        followupNeeded: true,
        followupReason: "Spouse's pregnancy requires Medicaid pregnancy coverage review",
        followupDate: "2025-11-08",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Maternal Health Navigator",
        referralReason: "Specialized prenatal care coordination needed"
    },
    {
        id: 13,
        name: "Nancy Garcia",
        address: "159 Court St, Binghamton, NY 13901",
        ssnLast4: "4815",
        gender: "female",
        maritalStatus: "separated",
        insurance: ["medicaid"],
        annualIncome: 22000,
        numDependents: 3,
        federalPrograms: "Medicaid, SNAP, WIC, TANF, Childcare assistance",
        navigator: "sarah-johnson",
        navigatorName: "Sarah Johnson",
        navigatorLicense: "NYS-NAV-2024-001234",
        dateCreated: "2025-10-13",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "completed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 14,
        name: "Christopher Lee",
        address: "357 First Ave, Jamestown, NY 14701",
        ssnLast4: "1623",
        gender: "male",
        maritalStatus: "single",
        insurance: ["employer"],
        annualIncome: 44000,
        numDependents: 0,
        federalPrograms: "None",
        navigator: "michael-davis",
        navigatorName: "Michael Davis",
        navigatorLicense: "NYS-NAV-2024-005678",
        dateCreated: "2025-10-24",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "none",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 15,
        name: "Barbara Taylor",
        address: "486 Stone St, Oneonta, NY 13820",
        ssnLast4: "5937",
        gender: "female",
        maritalStatus: "widowed",
        insurance: ["medicare"],
        annualIncome: 26000,
        numDependents: 1,
        federalPrograms: "Medicare, SNAP, grandchild on Medicaid",
        navigator: "maria-rodriguez",
        navigatorName: "Maria Rodriguez",
        navigatorLicense: "NYS-NAV-2024-009012",
        dateCreated: "2025-10-12",
        followupNeeded: true,
        followupReason: "Grandchild's Medicaid case needs review for continued eligibility",
        followupDate: "2025-11-20",
        followupStatus: "needed",
        hasReferral: false,
        ridReason: ""
    },
    {
        id: 16,
        name: "Kevin White",
        address: "678 Valley Rd, Elmira, NY 14901",
        ssnLast4: "7419",
        gender: "male",
        maritalStatus: "married",
        insurance: ["medicaid", "employer"],
        annualIncome: 51000,
        numDependents: 1,
        federalPrograms: "Medicaid for child with special needs",
        navigator: "james-wilson",
        navigatorName: "James Wilson",
        navigatorLicense: "NYS-NAV-2024-003456",
        dateCreated: "2025-10-11",
        followupNeeded: true,
        followupReason: "Child's special needs services authorization renewal",
        followupDate: "2025-11-12",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Special Needs Coordinator",
        referralReason: "Complex special needs case requiring specialized care coordination"
    },
    {
        id: 17,
        name: "Dorothy Moore",
        address: "234 Green St, Cortland, NY 13045",
        ssnLast4: "8520",
        gender: "female",
        maritalStatus: "single",
        insurance: ["private"],
        annualIncome: 35000,
        numDependents: 0,
        federalPrograms: "Premium tax credits",
        navigator: "sarah-johnson",
        navigatorName: "Sarah Johnson",
        navigatorLicense: "NYS-NAV-2024-001234",
        dateCreated: "2025-10-27",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "none",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 18,
        name: "Steven Clark",
        address: "567 High St, Oswego, NY 13126",
        ssnLast4: "9641",
        gender: "male",
        maritalStatus: "divorced",
        insurance: ["medicaid"],
        annualIncome: 29000,
        numDependents: 2,
        federalPrograms: "Medicaid, SNAP, child support enforcement",
        navigator: "michael-davis",
        navigatorName: "Michael Davis",
        navigatorLicense: "NYS-NAV-2024-005678",
        dateCreated: "2025-10-09",
        followupNeeded: true,
        followupReason: "Child support payments may affect Medicaid eligibility calculations",
        followupDate: "2025-11-03",
        followupStatus: "needed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 19,
        name: "Michelle Harris",
        address: "890 Bridge St, Ogdensburg, NY 13669",
        ssnLast4: "7530",
        gender: "female",
        maritalStatus: "married",
        insurance: ["employer", "medicare"],
        annualIncome: 58000,
        numDependents: 0,
        federalPrograms: "Medicare (disability), employer insurance coordination",
        navigator: "maria-rodriguez",
        navigatorName: "Maria Rodriguez",
        navigatorLicense: "NYS-NAV-2024-009012",
        dateCreated: "2025-10-08",
        followupNeeded: false,
        followupReason: "",
        followupDate: "",
        followupStatus: "completed",
        hasReferral: false,
        referredTo: "",
        referralReason: ""
    },
    {
        id: 20,
        name: "Anthony Martin",
        address: "123 Liberty St, Massena, NY 13662",
        ssnLast4: "8642",
        gender: "male",
        maritalStatus: "single",
        insurance: ["medicaid"],
        annualIncome: 18000,
        numDependents: 0,
        federalPrograms: "Medicaid, SNAP, LIHEAP, unemployment benefits",
        navigator: "james-wilson",
        navigatorName: "James Wilson",
        navigatorLicense: "NYS-NAV-2024-003456",
        dateCreated: "2025-10-07",
        followupNeeded: true,
        followupReason: "Employment search assistance and job training program enrollment",
        followupDate: "2025-11-01",
        followupStatus: "needed",
        hasReferral: true,
        referredTo: "Workforce Development Services",
        referralReason: "Client needs job training and employment assistance to improve income stability"
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    initializeNavigation();
    initializeFilters();
    initializeForm();
    initializeDashboard();
    populateClientTable();
    populateFollowupTable();
    populateReferralTable();
    updateDashboardStats();
});

// Initialize data
function initializeData() {
    clientData = [...mockClientData];
    filteredClientData = [...clientData];
}

// Navigation functionality
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.getAttribute('data-section');
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetSection).classList.add('active');
        });
    });
}

// Initialize filters
function initializeFilters() {
    document.getElementById('insurance-filter').addEventListener('change', applyFilters);
    document.getElementById('followup-filter').addEventListener('change', applyFilters);
    document.getElementById('navigator-filter').addEventListener('change', applyFilters);
    document.getElementById('search-input').addEventListener('input', applyFilters);
}

// Apply filters to client data
function applyFilters() {
    const insuranceFilter = document.getElementById('insurance-filter').value;
    const followupFilter = document.getElementById('followup-filter').value;
    const navigatorFilter = document.getElementById('navigator-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    filteredClientData = clientData.filter(client => {
        let matches = true;
        
        // Insurance filter
        if (insuranceFilter !== 'all') {
            if (insuranceFilter === 'none') {
                matches = matches && client.insurance.length === 0;
            } else {
                matches = matches && client.insurance.includes(insuranceFilter);
            }
        }
        
        // Follow-up filter
        if (followupFilter !== 'all') {
            if (followupFilter === 'needed') {
                matches = matches && client.followupStatus === 'needed';
            } else if (followupFilter === 'completed') {
                matches = matches && client.followupStatus === 'completed';
            } else if (followupFilter === 'none') {
                matches = matches && client.followupStatus === 'none';
            }
        }
        
        // Navigator filter
        if (navigatorFilter !== 'all') {
            matches = matches && client.navigator === navigatorFilter;
        }
        
        // Search filter
        if (searchTerm) {
            matches = matches && (
                client.name.toLowerCase().includes(searchTerm) ||
                client.ssnLast4.includes(searchTerm) ||
                client.address.toLowerCase().includes(searchTerm)
            );
        }
        
        return matches;
    });
    
    populateClientTable();
}

// Initialize form functionality
function initializeForm() {
    const form = document.getElementById('client-form');
    const navigatorSelect = document.getElementById('navigator-name');
    const navigatorLicense = document.getElementById('navigator-license');
    const followupCheckbox = document.getElementById('needs-followup');
    const followupDetails = document.getElementById('followup-details');
    const referralCheckbox = document.getElementById('has-referral');
    const referralDetails = document.getElementById('referral-details');
    
    // Update license when navigator changes
    navigatorSelect.addEventListener('change', function() {
        const selectedNavigator = this.value;
        navigatorLicense.value = navigatorLicenses[selectedNavigator] || '';
    });
    
    // Show/hide follow-up details
    followupCheckbox.addEventListener('change', function() {
        followupDetails.style.display = this.checked ? 'block' : 'none';
        const followupReason = document.getElementById('followup-reason');
        const followupDate = document.getElementById('followup-date');
        if (this.checked) {
            followupReason.required = true;
            followupDate.required = true;
        } else {
            followupReason.required = false;
            followupDate.required = false;
        }
    });
    
    // Show/hide referral details
    referralCheckbox.addEventListener('change', function() {
        referralDetails.style.display = this.checked ? 'block' : 'none';
        const referralTo = document.getElementById('referral-to');
        const referralReason = document.getElementById('referral-reason');
        if (this.checked) {
            referralTo.required = true;
            referralReason.required = true;
        } else {
            referralTo.required = false;
            referralReason.required = false;
        }
    });
    
    // Form submission
    form.addEventListener('submit', handleFormSubmission);
    form.addEventListener('reset', handleFormReset);
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Collect insurance types
    const insuranceTypes = [];
    document.querySelectorAll('input[name="insurance"]:checked').forEach(checkbox => {
        insuranceTypes.push(checkbox.value);
    });
    
    // Create new client object
    const newClient = {
        id: clientData.length + 1,
        name: document.getElementById('client-name').value,
        address: document.getElementById('client-address').value,
        ssnLast4: document.getElementById('client-ssn').value,
        gender: document.getElementById('client-gender').value,
        maritalStatus: document.getElementById('marital-status').value,
        insurance: insuranceTypes,
        annualIncome: parseInt(document.getElementById('annual-income').value),
        numDependents: parseInt(document.getElementById('num-dependents').value),
        federalPrograms: document.getElementById('federal-programs').value,
        navigator: document.getElementById('navigator-name').value,
        navigatorName: document.getElementById('navigator-name').options[document.getElementById('navigator-name').selectedIndex].text,
        navigatorLicense: document.getElementById('navigator-license').value,
        dateCreated: new Date().toISOString().split('T')[0],
        followupNeeded: document.getElementById('needs-followup').checked,
        followupReason: document.getElementById('followup-reason').value,
        followupDate: document.getElementById('followup-date').value,
        followupStatus: document.getElementById('needs-followup').checked ? 'needed' : 'none',
        hasReferral: document.getElementById('has-referral').checked,
        referredTo: document.getElementById('referral-to').value,
        referralReason: document.getElementById('referral-reason').value
    };
    
    // Add to client data
    clientData.push(newClient);
    
    // Show success message
    showFormStatus('Client information saved successfully!', 'success');
    
    // Reset form
    e.target.reset();
    document.getElementById('followup-details').style.display = 'none';
    document.getElementById('referral-details').style.display = 'none';
    
    // Update displays
    updateDashboardStats();
    applyFilters();
    populateFollowupTable();
    populateReferralTable();
}

// Handle form reset
function handleFormReset() {
    document.getElementById('followup-details').style.display = 'none';
    document.getElementById('referral-details').style.display = 'none';
    document.getElementById('navigator-license').value = '';
    showFormStatus('Form has been reset.', 'info');
}

// Show form status message
function showFormStatus(message, type) {
    // Remove existing status messages
    const existingStatus = document.querySelector('.form-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    // Create new status message
    const statusDiv = document.createElement('div');
    statusDiv.className = `form-status ${type}`;
    statusDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    // Style the status message
    statusDiv.style.cssText = `
        padding: 15px 20px;
        border-radius: 8px;
        margin: 20px 0;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        ${type === 'success' ? 'background: #c6f6d5; color: #22543d; border: 1px solid #9ae6b4;' : 
          'background: #bee3f8; color: #2c5282; border: 1px solid #90cdf4;'}
    `;
    
    // Insert before form actions
    const formActions = document.querySelector('.form-actions');
    formActions.parentNode.insertBefore(statusDiv, formActions);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (statusDiv.parentNode) {
            statusDiv.remove();
        }
    }, 5000);
}

// Populate client table
function populateClientTable() {
    const tableBody = document.getElementById('client-table-body');
    
    tableBody.innerHTML = filteredClientData.map(client => `
        <tr>
            <td><strong>${client.name}</strong></td>
            <td>${client.address}</td>
            <td>****${client.ssnLast4}</td>
            <td>
                <div><strong>Gender:</strong> ${client.gender}</div>
                <div><strong>Marital:</strong> ${client.maritalStatus}</div>
            </td>
            <td>
                ${client.insurance.map(ins => `<span class="status-badge status-active">${ins}</span>`).join(' ')}
            </td>
            <td>
                <div><strong>Income:</strong> $${client.annualIncome.toLocaleString()}</div>
                <div><strong>Dependents:</strong> ${client.numDependents}</div>
            </td>
            <td>
                <div><strong>${client.navigatorName}</strong></div>
                <div><small>${client.navigatorLicense}</small></div>
            </td>
            <td>
                <span class="status-badge status-${client.followupStatus}">${client.followupStatus}</span>
                ${client.followupNeeded ? `<div><small>Due: ${formatDate(client.followupDate)}</small></div>` : ''}
            </td>
            <td>
                ${client.hasReferral ? `<span class="status-badge status-pending">Referred</span><br><small>To: ${client.referredTo}</small>` : '<span class="status-badge status-completed">None</span>'}
            </td>
            <td>
                <button class="action-btn" onclick="viewClient(${client.id})">View</button>
                <button class="action-btn edit" onclick="editClient(${client.id})">Edit</button>
            </td>
        </tr>
    `).join('');
}

// Populate follow-up table
function populateFollowupTable() {
    const followupClients = clientData.filter(client => client.followupNeeded && client.followupStatus === 'needed');
    const tableBody = document.getElementById('followup-table-body');
    
    tableBody.innerHTML = followupClients.map(client => `
        <tr>
            <td><strong>${client.name}</strong></td>
            <td>${client.followupReason}</td>
            <td>${formatDate(client.followupDate)}</td>
            <td>${client.navigatorName}</td>
            <td><span class="status-badge status-${client.followupStatus}">${client.followupStatus}</span></td>
            <td>
                <button class="action-btn" onclick="completeFollowup(${client.id})">Complete</button>
                <button class="action-btn edit" onclick="rescheduleFollowup(${client.id})">Reschedule</button>
            </td>
        </tr>
    `).join('');
}

// Populate referral table
function populateReferralTable() {
    const referralClients = clientData.filter(client => client.hasReferral);
    const tableBody = document.getElementById('referral-table-body');
    
    tableBody.innerHTML = referralClients.map(client => `
        <tr>
            <td><strong>${client.name}</strong></td>
            <td>${client.referredTo}</td>
            <td>${client.referralReason}</td>
            <td>${client.navigatorName}</td>
            <td>${formatDate(client.dateCreated)}</td>
            <td><span class="status-badge status-pending">Active</span></td>
        </tr>
    `).join('');
}

// Initialize dashboard
function initializeDashboard() {
    createInsuranceChart();
    createEnrollmentChart();
    populateRecentActivity();
}

// Update dashboard statistics
function updateDashboardStats() {
    const totalClients = clientData.length;
    const pendingFollowups = clientData.filter(c => c.followupStatus === 'needed').length;
    const activeReferrals = clientData.filter(c => c.hasReferral).length;
    const enrolledToday = clientData.filter(c => c.dateCreated === new Date().toISOString().split('T')[0]).length;
    
    document.getElementById('total-clients').textContent = totalClients;
    document.getElementById('pending-followups').textContent = pendingFollowups;
    document.getElementById('active-referrals').textContent = activeReferrals;
    document.getElementById('enrolled-today').textContent = enrolledToday;
}

// Create insurance distribution chart
function createInsuranceChart() {
    const ctx = document.getElementById('insurance-chart').getContext('2d');
    
    const insuranceCounts = {
        'medicaid': 0,
        'medicare': 0,
        'private': 0,
        'employer': 0,
        'none': 0
    };
    
    clientData.forEach(client => {
        if (client.insurance.length === 0) {
            insuranceCounts.none++;
        } else {
            client.insurance.forEach(ins => {
                if (insuranceCounts[ins] !== undefined) {
                    insuranceCounts[ins]++;
                }
            });
        }
    });
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Medicaid', 'Medicare', 'Private', 'Employer', 'No Insurance'],
            datasets: [{
                data: [insuranceCounts.medicaid, insuranceCounts.medicare, insuranceCounts.private, insuranceCounts.employer, insuranceCounts.none],
                backgroundColor: ['#3182ce', '#38a169', '#ed8936', '#9f7aea', '#e53e3e'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Create enrollment trends chart
function createEnrollmentChart() {
    const ctx = document.getElementById('enrollment-chart').getContext('2d');
    
    // Generate mock trend data for the last 6 months
    const months = [];
    const enrollments = [];
    
    for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        months.push(date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }));
        enrollments.push(Math.floor(Math.random() * 15) + 10); // Random values between 10-25
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Monthly Enrollments',
                data: enrollments,
                borderColor: '#3182ce',
                backgroundColor: 'rgba(49, 130, 206, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#3182ce',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#e2e8f0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Populate recent activity
function populateRecentActivity() {
    const recentClients = clientData
        .sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated))
        .slice(0, 5);
    
    const activityContainer = document.getElementById('recent-activity-list');
    
    activityContainer.innerHTML = recentClients.map(client => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-user-plus"></i>
            </div>
            <div class="activity-details">
                <h4>New Client Enrolled: ${client.name}</h4>
                <p>Navigator: ${client.navigatorName} | Date: ${formatDate(client.dateCreated)}</p>
            </div>
        </div>
    `).join('');
}

// Utility functions
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Action functions
function viewClient(clientId) {
    const client = clientData.find(c => c.id === clientId);
    if (client) {
        alert(`Client Details:\n\nName: ${client.name}\nAddress: ${client.address}\nSSN: ****${client.ssnLast4}\nInsurance: ${client.insurance.join(', ')}\nIncome: $${client.annualIncome.toLocaleString()}\nDependents: ${client.numDependents}\nNavigator: ${client.navigatorName}\nCreated: ${formatDate(client.dateCreated)}\n\nThis would typically open a detailed client view.`);
    }
}

function editClient(clientId) {
    alert(`Edit client functionality would open a form to modify client ${clientId} information.`);
}

function completeFollowup(clientId) {
    const client = clientData.find(c => c.id === clientId);
    if (client) {
        client.followupStatus = 'completed';
        populateFollowupTable();
        updateDashboardStats();
        alert(`Follow-up completed for ${client.name}.`);
    }
}

function rescheduleFollowup(clientId) {
    const client = clientData.find(c => c.id === clientId);
    if (client) {
        const newDate = prompt(`Enter new follow-up date for ${client.name} (YYYY-MM-DD):`, client.followupDate);
        if (newDate) {
            client.followupDate = newDate;
            populateFollowupTable();
            alert(`Follow-up rescheduled for ${client.name} to ${formatDate(newDate)}.`);
        }
    }
}

// Export functions for global access
window.viewClient = viewClient;
window.editClient = editClient;
window.completeFollowup = completeFollowup;
window.rescheduleFollowup = rescheduleFollowup;
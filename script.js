// Configuration and Data
const CONFIG = {
    subcategories: {
        housing: ['Illegal Eviction', 'Unsafe Living Conditions', 'Rent Dispute', 'Property Damage', 'Housing Discrimination'],
        safety: ['Construction Hazard', 'Public Disorder', 'Traffic Danger', 'Fire Hazard', 'Police Conduct'],
        environment: ['Air Pollution', 'Water Contamination', 'Noise Pollution', 'Illegal Dumping', 'Green Space Destruction'],
        digital: ['Data Privacy Violation', 'Unauthorized Surveillance', 'Cybersecurity Breach', 'Digital Discrimination'],
        infrastructure: ['Road Damage', 'Power Outage', 'Water Supply Issue', 'Public Transport Problem'],
        other: ['General Complaint', 'Corruption Report', 'Other Issue']
    },
    
    sampleCases: {
        'CJ-2025-EMERGENCY': {
            number: 'CJ-2025-EMERGENCY',
            status: 'emergency',
            submitted: '2025-01-20 14:30',
            category: 'Public Safety',
            urgency: 'Emergency',
            description: 'Construction site collapse with potential casualties. Immediate evacuation and emergency response required.',
            location: 'District 5, Central Construction Zone',
            timeline: [
                { date: '2025-01-20 14:30', event: 'Emergency complaint submitted via mobile app', status: 'completed' },
                { date: '2025-01-20 14:31', event: 'AI triage: PRIORITY 1 - EMERGENCY', status: 'completed' },
                { date: '2025-01-20 14:32', event: 'Automated alert sent to Emergency Services', status: 'completed' },
                { date: '2025-01-20 14:35', event: 'Assigned to Senior Legal Officer Maria Rodriguez', status: 'completed' },
                { date: '2025-01-20 14:45', event: 'On-site investigation team dispatched', status: 'in-progress' },
                { date: '2025-01-20 15:00', event: 'Emergency powers activated for District 5', status: 'pending' }
            ]
        },
        'CJ-2025-HOUSING': {
            number: 'CJ-2025-HOUSING',
            status: 'in-progress',
            submitted: '2025-01-18 09:15',
            category: 'Housing & Property',
            urgency: 'High',
            description: 'Illegal eviction notice served without proper 30-day notice. Tenant rights violation with vulnerable elderly resident.',
            location: 'District 3, Affordable Housing Complex B',
            timeline: [
                { date: '2025-01-18 09:15', event: 'Complaint submitted via web portal', status: 'completed' },
                { date: '2025-01-18 09:20', event: 'AI triage: PRIORITY 2 - HIGH URGENCY', status: 'completed' },
                { date: '2025-01-18 11:30', event: 'Assigned to Housing Specialist David Chen', status: 'completed' },
                { date: '2025-01-18 14:00', event: 'Preliminary review completed - Valid complaint', status: 'completed' },
                { date: '2025-01-19 10:00', event: 'Cease and desist order issued to landlord', status: 'completed' },
                { date: '2025-01-22 09:00', event: 'Scheduled: Mediation session with both parties', status: 'pending' }
            ]
        },
        'CJ-2025-ENVIRON': {
            number: 'CJ-2025-ENVIRON',
            status: 'resolved',
            submitted: '2025-01-10 16:45',
            category: 'Environment',
            urgency: 'Medium',
            description: 'Industrial waste dumping in protected green space near residential area. Potential water contamination risk.',
            location: 'District 8, Riverside Green Zone',
            timeline: [
                { date: '2025-01-10 16:45', event: 'Complaint submitted with photo evidence', status: 'completed' },
                { date: '2025-01-10 17:00', event: 'AI triage: PRIORITY 3 - MEDIUM URGENCY', status: 'completed' },
                { date: '2025-01-11 10:15', event: 'Assigned to Environmental Officer Sarah Johnson', status: 'completed' },
                { date: '2025-01-11 14:30', event: 'Site inspection conducted - violation confirmed', status: 'completed' },
                { date: '2025-01-12 11:00', event: 'Fine issued to manufacturing company', status: 'completed' },
                { date: '2025-01-15 09:00', event: 'Cleanup completed and verified', status: 'completed' },
                { date: '2025-01-16 14:00', event: 'Case resolved successfully', status: 'completed' }
            ]
        }
    }
};

// Form Navigation
function showStep(stepNumber) {
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(`step${stepNumber}`).classList.add('active');
    
    // Update progress steps
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        step.classList.toggle('active', (index + 1) === stepNumber);
    });
}

function nextStep(next) {
    if (validateStep(next - 1)) {
        showStep(next);
        if (next === 3) {
            updateReviewSummary();
        }
    }
}

function prevStep(prev) {
    showStep(prev);
}

function validateStep(step) {
    if (step === 1) {
        const category = document.getElementById('category')?.value || localStorage.getItem('selectedCategory');
        if (!category) {
            alert('Please select a category for your complaint');
            return false;
        }
    }
    return true;
}

// Category Selection
document.addEventListener('DOMContentLoaded', function() {
    // Initialize category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            categoryCards.forEach(c => c.classList.remove('selected'));
            
            // Add selected class to clicked card
            this.classList.add('selected');
            
            const category = this.dataset.category;
            localStorage.setItem('selectedCategory', category);
            
            // Show urgency selection
            const urgencyGroup = document.getElementById('urgencyGroup');
            if (urgencyGroup) {
                urgencyGroup.style.display = 'block';
            }
            
            // Enable next button
            const nextButton = document.getElementById('nextStep1');
            if (nextButton) {
                nextButton.disabled = false;
            }
        });
    });

    // AI Description Analysis
    const descriptionInput = document.getElementById('description');
    if (descriptionInput) {
        descriptionInput.addEventListener('input', function() {
            analyzeDescription(this.value);
        });
    }

    // File upload handling
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('evidence');
    if (uploadArea && fileInput) {
        uploadArea.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', handleFileSelect);
    }

    // Form submission
    const complaintForm = document.getElementById('complaintForm');
    if (complaintForm) {
        complaintForm.addEventListener('submit', handleFormSubmit);
    }

    // Enter key for case search
    const caseSearch = document.getElementById('caseSearch');
    if (caseSearch) {
        caseSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchCase();
            }
        });
    }

    showStep(1);
});

// AI Description Analysis
function analyzeDescription(text) {
    const aiMessage = document.getElementById('aiMessage');
    if (!aiMessage) return;

    const wordCount = text.trim().split(/\s+/).length;
    
    if (text.length === 0) {
        aiMessage.textContent = 'Start typing for real-time assistance...';
        aiMessage.style.color = '#666';
    } else if (wordCount < 10) {
        aiMessage.textContent = 'Please provide more details about what happened';
        aiMessage.style.color = '#e74c3c';
    } else if (wordCount < 30) {
        aiMessage.textContent = 'Good start! Include specific dates, times, and locations for better handling.';
        aiMessage.style.color = '#f39c12';
    } else if (wordCount < 60) {
        aiMessage.textContent = 'Well described! Adding witness information or document references would help.';
        aiMessage.style.color = '#3498db';
    } else {
        aiMessage.textContent = 'Excellent detail! This comprehensive description will ensure quick processing.';
        aiMessage.style.color = '#27ae60';
    }

    // Detect emergency keywords
    const emergencyKeywords = ['emergency', 'urgent', 'danger', 'hazard', 'collapse', 'fire', 'accident', 'injured'];
    const hasEmergency = emergencyKeywords.some(keyword => 
        text.toLowerCase().includes(keyword)
    );

    if (hasEmergency && wordCount > 5) {
        aiMessage.innerHTML = '🚨 <strong>EMERGENCY DETECTED:</strong> This case will be prioritized immediately!';
        aiMessage.style.color = '#e74c3c';
    }
}

// Location Services
function getLocation() {
    if (navigator.geolocation) {
        const locationInput = document.getElementById('location');
        locationInput.placeholder = 'Getting your location...';
        
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude.toFixed(6);
                const lng = position.coords.longitude.toFixed(6);
                locationInput.value = `GPS: ${lat}, ${lng}`;
                locationInput.placeholder = 'Address or location';
            },
            error => {
                locationInput.placeholder = 'Unable to get location. Please enter manually.';
                console.error('Geolocation error:', error);
            },
            { timeout: 10000 }
        );
    } else {
        alert('Geolocation is not supported by your browser. Please enter your location manually.');
    }
}

// File Upload Handling
function handleFileSelect(event) {
    const files = event.target.files;
    const fileList = document.getElementById('fileList');
    const uploadArea = document.getElementById('uploadArea');
    
    if (!fileList || !uploadArea) return;

    if (files.length > 0) {
        uploadArea.innerHTML = `📎 ${files.length} file(s) selected`;
        uploadArea.style.background = '#e8f5e8';
        uploadArea.style.borderColor = '#27ae60';
        
        fileList.innerHTML = '';
        Array.from(files).forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span>${file.name}</span>
                <small>(${(file.size / 1024).toFixed(1)} KB)</small>
            `;
            fileList.appendChild(fileItem);
        });
    }
}

// Review Summary
function updateReviewSummary() {
    const category = localStorage.getItem('selectedCategory');
    const urgency = document.getElementById('urgency')?.value;
    const description = document.getElementById('description')?.value;
    const location = document.getElementById('location')?.value;

    document.getElementById('reviewCategory').textContent = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Not selected';
    document.getElementById('reviewUrgency').textContent = urgency ? urgency.charAt(0).toUpperCase() + urgency.slice(1) : 'Not specified';
    document.getElementById('reviewLocation').textContent = location || 'Not specified';
    
    const descriptionPreview = document.getElementById('reviewDescription');
    if (descriptionPreview) {
        descriptionPreview.textContent = description || 'No description provided';
        if (description && description.length > 150) {
            descriptionPreview.textContent = description.substring(0, 150) + '...';
        }
    }
}

// Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Generate realistic case number
    const prefix = 'CJ-2025-';
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ123456789';
    let caseSuffix = '';
    for (let i = 0; i < 6; i++) {
        caseSuffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const caseNumber = prefix + caseSuffix;

    // Store case data (in real app, this would go to backend)
    const caseData = {
        number: caseNumber,
        category: localStorage.getItem('selectedCategory'),
        urgency: document.getElementById('urgency')?.value,
        description: document.getElementById('description')?.value,
        location: document.getElementById('location')?.value,
        contact: document.getElementById('contact')?.value,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem(caseNumber, JSON.stringify(caseData));
    localStorage.setItem('lastCaseNumber', caseNumber);

    // Show success message
    document.getElementById('complaintForm').style.display = 'none';
    document.getElementById('caseNumber').textContent = caseNumber;
    document.getElementById('submissionResult').style.display = 'block';

    // Scroll to top of results
    document.getElementById('submissionResult').scrollIntoView({ behavior: 'smooth' });

    console.log('Complaint submitted:', caseData);
}

// Case Status Search
function searchCase() {
    const caseNumber = document.getElementById('caseSearch')?.value.trim().toUpperCase();
    if (!caseNumber) {
        alert('Please enter a case number');
        return;
    }

    let caseData;

    // Check demo cases first
    if (CONFIG.sampleCases[caseNumber]) {
        caseData = CONFIG.sampleCases[caseNumber];
    } else {
        // Check localStorage for user's cases
        const storedData = localStorage.getItem(caseNumber);
        if (storedData) {
            caseData = JSON.parse(storedData);
            // Add basic timeline for user-submitted cases
            caseData.timeline = [
                { date: new Date().toISOString(), event: 'Case submitted and received', status: 'completed' },
                { date: 'Pending', event: 'AI triage and analysis', status: 'pending' },
                { date: 'Pending', event: 'Assignment to Legal Officer', status: 'pending' }
            ];
            caseData.status = 'pending';
        }
    }

    if (caseData) {
        displayCaseStatus(caseData);
    } else {
        alert('Case number not found. Please check the number and try again.');
    }
}

function displayCaseStatus(caseData) {
    const resultsContainer = document.getElementById('caseResults');
    if (!resultsContainer) return;

    const statusClass = `status-${caseData.status}`;
    const statusText = caseData.status.replace('-', ' ').toUpperCase();

    let timelineHTML = '';
    caseData.timeline.forEach((event, index) => {
        const statusClass = `status-${event.status}`;
        timelineHTML += `
            <div class="timeline-event">
                <div class="event-date">${event.date}</div>
                <div class="event-content">
                    <span class="case-status ${statusClass}">${event.status.toUpperCase()}</span>
                    <p>${event.event}</p>
                </div>
            </div>
        `;
    });

    resultsContainer.innerHTML = `
        <div class="case-header">
            <h2>Case: ${caseData.number}</h2>
            <div class="case-status ${statusClass}">${statusText}</div>
        </div>
        
        <div class="case-details">
            <p><strong>Category:</strong> ${caseData.category}</p>
            <p><strong>Submitted:</strong> ${caseData.submitted || 'Recently'}</p>
            <p><strong>Urgency:</strong> ${caseData.urgency || 'To be determined'}</p>
            <p><strong>Location:</strong> ${caseData.location || 'Not specified'}</p>
            <p><strong>Description:</strong> ${caseData.description}</p>
        </div>

        <h3>Case Timeline & Progress</h3>
        <div class="case-timeline">
            ${timelineHTML}
        </div>

        <div class="next-steps">
            <h4>Expected Next Steps</h4>
            <p>Based on similar cases, expected resolution time: <strong>7-14 business days</strong></p>
            <p>You will receive notifications at each major milestone.</p>
        </div>
    `;

    resultsContainer.style.display = 'block';
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Utility function to get readable date
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Initialize any page-specific functionality
function initializePage() {
    // Check if we're on the status page and there's a recent case
    if (window.location.pathname.includes('status.html')) {
        const lastCase = localStorage.getItem('lastCaseNumber');
        if (lastCase) {
            document.getElementById('caseSearch').placeholder = `e.g., ${lastCase}`;
        }
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializePage);
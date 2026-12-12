const COUNTRIES_STATES = {
    'India': ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'],
    'United States': ['California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'],
    'United Kingdom': ['England', 'Scotland', 'Wales', 'Northern Ireland'],
    'Canada': ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba', 'Saskatchewan'],
    'Australia': ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia'],
    'Germany': ['Bavaria', 'Berlin', 'Hamburg', 'Hesse', 'North Rhine-Westphalia'],
    'France': ['Île-de-France', 'Provence-Alpes-Côte d\'Azur', 'Auvergne-Rhône-Alpes', 'Nouvelle-Aquitaine'],
    'Japan': ['Tokyo', 'Osaka', 'Kanagawa', 'Aichi', 'Saitama'],
    'Brazil': ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Bahia', 'Paraná'],
    'China': ['Beijing', 'Shanghai', 'Guangdong', 'Zhejiang', 'Jiangsu']
  };

  const CITIES = {
    'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal'],
    'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
    'Karnataka': ['Bangalore', 'Mysore', 'Mangalore'],
    'California': ['Los Angeles', 'San Francisco', 'San Diego'],
    'Texas': ['Houston', 'Dallas', 'Austin'],
    'England': ['London', 'Manchester', 'Birmingham'],
    'Ontario': ['Toronto', 'Ottawa', 'Mississauga']
  };

  const ADMIN_CREDS = {
    email: 'admin@cyberguard.com',
    password: 'admin123'
  };

  let authModal, evidenceModal;
  let allData = {};
  let currentPage = 'home';

  function initApp() {
    seedInitialData();
    authModal = new bootstrap.Modal(document.getElementById('authModal'));
    evidenceModal = new bootstrap.Modal(document.getElementById('evidenceModal'));
    
    const user = getCurrentUser();
    if (user) {
      showDashboardNav();
      navigateTo('dashboard');
    } else {
      showPublicNav();
      navigateTo('home');
    }
  }

  function seedInitialData() {
    const complaints = getComplaints();
    if (complaints.length === 0) {
      const samples = [
        { id: '1', userId: 'sample1', username: 'Rajesh Kumar', crimeType: 'Online Fraud', description: 'Received fake UPI payment link claiming to be from bank', country: 'India', state: 'Haryana', city: 'Gurugram', severity: 'High', status: 'Pending', evidence: null, createdAt: new Date('2026-01-01').toISOString() },
        { id: '2', userId: 'sample2', username: 'John Smith', crimeType: 'Phishing', description: 'Fake email from bank asking for credentials', country: 'United States', state: 'California', city: 'Los Angeles', severity: 'Medium', status: 'Under Investigation', evidence: null, createdAt: new Date('2026-01-02').toISOString() },
        { id: '3', userId: 'sample3', username: 'Emily Brown', crimeType: 'Identity Theft', description: 'Social security number stolen', country: 'United Kingdom', state: 'England', city: 'London', severity: 'Critical', status: 'Pending', evidence: null, createdAt: new Date('2025-12-30').toISOString() },
        { id: '4', userId: 'sample4', username: 'Yuki Tanaka', crimeType: 'Cyberbullying', description: 'Social media harassment', country: 'Japan', state: 'Tokyo', city: 'Tokyo', severity: 'Medium', status: 'Resolved', evidence: null, createdAt: new Date('2025-12-28').toISOString() },
        { id: '5', userId: 'sample5', username: 'Sophie Martin', crimeType: 'Ransomware', description: 'Computer files encrypted', country: 'France', state: 'Île-de-France', city: 'Paris', severity: 'Critical', status: 'Under Investigation', evidence: null, createdAt: new Date('2026-01-03').toISOString() },
        { id: '6', userId: 'sample6', username: 'Lucas Silva', crimeType: 'Online Fraud', description: 'Fake shopping website scam', country: 'Brazil', state: 'São Paulo', city: 'São Paulo', severity: 'High', status: 'Pending', evidence: null, createdAt: new Date('2025-12-29').toISOString() },
        { id: '7', userId: 'sample7', username: 'Michael Chen', crimeType: 'Cryptocurrency Scam', description: 'Fake investment platform', country: 'Canada', state: 'Ontario', city: 'Toronto', severity: 'Critical', status: 'Pending', evidence: null, createdAt: new Date('2026-01-02').toISOString() },
        { id: '8', userId: 'sample8', username: 'Emma Wilson', crimeType: 'Data Breach', description: 'Personal data leaked', country: 'Australia', state: 'New South Wales', city: 'Sydney', severity: 'High', status: 'Resolved', evidence: null, createdAt: new Date('2025-12-27').toISOString() },
        { id: '9', userId: 'sample9', username: 'Hans Mueller', crimeType: 'Phishing', description: 'Fake job offer', country: 'Germany', state: 'Bavaria', city: 'Munich', severity: 'Medium', status: 'Under Investigation', evidence: null, createdAt: new Date('2025-12-26').toISOString() },
        { id: '10', userId: 'sample10', username: 'Priya Sharma', crimeType: 'Social Media Crime', description: 'Impersonation account', country: 'India', state: 'Delhi', city: 'New Delhi', severity: 'Medium', status: 'Pending', evidence: null, createdAt: new Date('2026-01-01').toISOString() }
      ];
      localStorage.setItem('complaints', JSON.stringify(samples));
    }
  }

  function getUsers() { return JSON.parse(localStorage.getItem('users') || '[]'); }
  function getComplaints() { return JSON.parse(localStorage.getItem('complaints') || '[]'); }
  function getCurrentUser() { return JSON.parse(localStorage.getItem('currentUser')); }

  function showPublicNav() {
    document.getElementById('publicNav').classList.remove('hidden');
    document.getElementById('dashboardNav').classList.add('hidden');
  }

  function showDashboardNav() {
    document.getElementById('publicNav').classList.add('hidden');
    const dashboardNav = document.getElementById('dashboardNav');
    dashboardNav.classList.remove('hidden');
    const user = getCurrentUser();
    
    const navLinks = dashboardNav.querySelectorAll('.nav-link');

    // Check if admin to show special badge
    if (user.role === 'admin') {
      document.getElementById('userInfo').innerHTML = '👑 Admin Panel';
      
      // Hide specific tabs for admin
      navLinks.forEach(link => {
        const action = link.getAttribute('onclick');
        if (action && (
          action.includes("'fileComplaint'") || 
          action.includes("'myComplaints'") || 
          action.includes("'about'") || 
          action.includes("'contact'")
        )) {
          link.parentElement.classList.add('hidden');
        }
      });
    } else {
      document.getElementById('userInfo').textContent = user.username;
      
      // Show all tabs for normal users
      navLinks.forEach(link => {
        link.parentElement.classList.remove('hidden');
      });
    }
  }

  function navigateTo(page) {
    const pages = ['homePage', 'aboutPage', 'helpPage', 'contactPage', 'dashboardPage', 'fileComplaintPage', 'analyticsPage', 'myComplaintsPage'];
    pages.forEach(p => document.getElementById(p).classList.add('hidden'));
    
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    event?.target?.classList?.add('active');
    
    currentPage = page;
    const user = getCurrentUser();

    switch(page) {
      case 'home':
        document.getElementById('homePage').classList.remove('hidden');
        break;
      case 'about':
        document.getElementById('aboutPage').classList.remove('hidden');
        break;
      case 'help':
        document.getElementById('helpPage').classList.remove('hidden');
        break;
      case 'contact':
        document.getElementById('contactPage').classList.remove('hidden');
        break;
      case 'dashboard':
        document.getElementById('dashboardPage').classList.remove('hidden');
        loadDashboard();
        break;
      case 'fileComplaint':
        document.getElementById('fileComplaintPage').classList.remove('hidden');
        loadCountries();
        break;
      case 'analytics':
        document.getElementById('analyticsPage').classList.remove('hidden');
        // Admin Logic for Export Button
        const exportBtn = document.getElementById('exportBtn');
        if (user && user.role === 'admin') {
          exportBtn.classList.remove('hidden');
        } else {
          exportBtn.classList.add('hidden');
        }
        renderCharts();
        break;
      case 'myComplaints':
        document.getElementById('myComplaintsPage').classList.remove('hidden');
        loadMyComplaints();
        break;
    }
    
    window.scrollTo(0, 0);
  }

  function showAuthModal(type) {
    document.getElementById('authMessage').innerHTML = '';
    if (type === 'login') {
      document.getElementById('authModalTitle').textContent = 'Login';
      document.getElementById('loginForm').classList.remove('hidden');
      document.getElementById('signupForm').classList.add('hidden');
    } else {
      document.getElementById('authModalTitle').textContent = 'Sign Up';
      document.getElementById('loginForm').classList.add('hidden');
      document.getElementById('signupForm').classList.remove('hidden');
    }
    authModal.show();
  }

  function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Check for Admin Login
    if (email === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
      const adminUser = {
        id: 'admin_001',
        username: 'Admin',
        email: email,
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      authModal.hide();
      showDashboardNav();
      navigateTo('dashboard');
      return;
    }

    // Normal User Login
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      authModal.hide();
      showDashboardNav();
      navigateTo('dashboard');
    } else {
      document.getElementById('authMessage').innerHTML = '<div class="alert alert-danger mt-3">Invalid credentials</div>';
    }
  }

  function handleSignup(e) {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      document.getElementById('authMessage').innerHTML = '<div class="alert alert-danger mt-3">User already exists</div>';
      return;
    }
    
    const newUser = { id: 'user_' + Date.now(), username, email, phone, password, createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('authMessage').innerHTML = '<div class="alert alert-success mt-3">Account created! Please login.</div>';
    setTimeout(() => showAuthModal('login'), 1500);
  }

  function logout() {
    localStorage.removeItem('currentUser');
    showPublicNav();
    navigateTo('home');
  }

  function loadDashboard() {
    const complaints = getComplaints();
    allData = analyzeComplaints(complaints);
    
    document.getElementById('totalComplaints').textContent = complaints.length;
    document.getElementById('pendingCount').textContent = complaints.filter(c => c.status === 'Pending').length;
    document.getElementById('resolvedCount').textContent = complaints.filter(c => c.status === 'Resolved').length;
    document.getElementById('investigationCount').textContent = complaints.filter(c => c.status === 'Under Investigation').length;

    const sorted = Object.entries(allData.byType).sort((a, b) => b[1] - a[1]).slice(0, 3);
    document.getElementById('topCrimes').innerHTML = sorted.map(([type, count]) => `
      <div class="col-md-4">
        <div class="card p-4 text-center">
          <h2 style="color: #ffffff;">${count}</h2>
          <p class="mb-0 fw-500">${type}</p>
        </div>
      </div>
    `).join('');

    const recent = complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    document.getElementById('recentComplaints').innerHTML = recent.map(c => `
      <div class="complaint-card card severity-${c.severity.toLowerCase()}">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <h5>${c.crimeType}</h5>
              <p class="text-muted mb-2">${c.description.substring(0, 100)}...</p>
              <small class="text-muted">📍 ${c.city}, ${c.state}, ${c.country} | ${c.severity}</small>
            </div>
            <span class="badge bg-${c.status === 'Resolved' ? 'success' : c.status === 'Pending' ? 'warning' : 'info'}">${c.status}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function analyzeComplaints(complaints) {
    return {
      total: complaints.length,
      byType: complaints.reduce((acc, c) => { acc[c.crimeType] = (acc[c.crimeType] || 0) + 1; return acc; }, {}),
      byState: complaints.reduce((acc, c) => { acc[c.state] = (acc[c.state] || 0) + 1; return acc; }, {}),
      byCountry: complaints.reduce((acc, c) => { acc[c.country] = (acc[c.country] || 0) + 1; return acc; }, {}),
      byCity: complaints.reduce((acc, c) => { acc[c.city] = (acc[c.city] || 0) + 1; return acc; }, {}),
      complaints: complaints
    };
  }

  function loadCountries() {
    const countrySelect = document.getElementById('country');
    countrySelect.innerHTML = '<option value="">Select Country</option>' + 
      Object.keys(COUNTRIES_STATES).map(c => `<option value="${c}">${c}</option>`).join('');
  }

  function loadStates() {
    const country = document.getElementById('country').value;
    const stateSelect = document.getElementById('state');
    const citySelect = document.getElementById('city');
    
    if (country && COUNTRIES_STATES[country]) {
      stateSelect.innerHTML = '<option value="">Select State</option>' + 
        COUNTRIES_STATES[country].map(s => `<option value="${s}">${s}</option>`).join('');
      stateSelect.disabled = false;
      citySelect.innerHTML = '<option value="">Select City</option>';
      citySelect.disabled = true;
    }
  }

  function loadCities() {
    const state = document.getElementById('state').value;
    const citySelect = document.getElementById('city');
    
    if (CITIES[state]) {
      citySelect.innerHTML = '<option value="">Select City</option>' + 
        CITIES[state].map(c => `<option value="${c}">${c}</option>`).join('');
    } else {
      citySelect.innerHTML = '<option value="">Select City</option><option value="Other">Other</option>';
    }
    citySelect.disabled = false;
  }

  function handleComplaintSubmit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    const fileInput = document.getElementById('evidence');
    
    if (fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function(e) {
        saveComplaintData(user, e.target.result);
      };
      reader.readAsDataURL(fileInput.files[0]);
    } else {
      saveComplaintData(user, null);
    }
  }

  function saveComplaintData(user, evidenceData) {
    const complaint = {
      id: 'complaint_' + Date.now(),
      userId: user.id,
      username: user.username,
      crimeType: document.getElementById('crimeType').value,
      description: document.getElementById('description').value,
      country: document.getElementById('country').value,
      state: document.getElementById('state').value,
      city: document.getElementById('city').value,
      severity: document.getElementById('severity').value,
      evidence: evidenceData,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    const complaints = getComplaints();
    complaints.push(complaint);
    localStorage.setItem('complaints', JSON.stringify(complaints));
    
    document.getElementById('complaintMessage').innerHTML = '<div class="alert alert-success">✅ Complaint filed! ID: ' + complaint.id + '</div>';
    document.getElementById('complaintForm').reset();
    document.getElementById('state').disabled = true;
    document.getElementById('city').disabled = true;
    
    setTimeout(() => {
      navigateTo('myComplaints');
    }, 2000);
  }

  function loadMyComplaints() {
    const user = getCurrentUser();
    
    // If admin, show ALL complaints. If user, show only theirs.
    let complaints = getComplaints();
    if (user.role !== 'admin') {
      complaints = complaints.filter(c => c.userId === user.id);
    }
    
    if (complaints.length === 0) {
      document.getElementById('userComplaintsList').innerHTML = `
        <div class="card p-5 text-center">
          <h4 class="text-muted">No complaints found</h4>
          ${user.role !== 'admin' ? '<p class="text-muted">Click "File Complaint" to report a cyber crime</p><button class="btn btn-primary mt-3" onclick="navigateTo(\'fileComplaint\')">File Complaint</button>' : ''}
        </div>
      `;
      return;
    }
    
    document.getElementById('userComplaintsList').innerHTML = complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(c => `
      <div class="complaint-card card severity-${c.severity.toLowerCase()}">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
               <h5>${c.crimeType}</h5>
               ${user.role === 'admin' ? `<small class="text-info">Reported by: ${c.username}</small>` : ''}
            </div>
            <span class="badge bg-${c.status === 'Resolved' ? 'success' : c.status === 'Pending' ? 'warning' : 'info'}">${c.status}</span>
          </div>
          <p class="text-muted mb-3">${c.description}</p>
          <div class="row">
            <div class="col-md-6">
              <small class="text-muted">
                📍 ${c.city}, ${c.state}, ${c.country}<br>
                ⚠️ Severity: ${c.severity}
              </small>
            </div>
            <div class="col-md-6 text-end">
              <small class="text-muted">
                🆔 ${c.id}<br>
                📅 ${new Date(c.createdAt).toLocaleString()}
              </small>
            </div>
          </div>
          ${c.evidence ? `<button class="btn btn-sm btn-primary mt-3" onclick="viewEvidence('${c.id}')">View Evidence</button>` : ''}
        </div>
      </div>
    `).join('');
  }

  function populateFilters() {
    if (!allData.byState) return;
    
    const states = Object.keys(allData.byState).sort();
    const countries = Object.keys(allData.byCountry).sort();
    const types = Object.keys(allData.byType).sort();
    const cities = Object.keys(allData.byCity).sort();
    
    document.getElementById('filterState').innerHTML = '<option value="">All States</option>' + states.map(s => `<option value="${s}">${s}</option>`).join('');
    document.getElementById('filterCountry').innerHTML = '<option value="">All Countries</option>' + countries.map(c => `<option value="${c}">${c}</option>`).join('');
    document.getElementById('filterType').innerHTML = '<option value="">All Crime Types</option>' + types.map(t => `<option value="${t}">${t}</option>`).join('');
    document.getElementById('filterCity').innerHTML = '<option value="">All Cities</option>' + cities.map(c => `<option value="${c}">${c}</option>`).join('');
  }

  function applyFilters() {
    let complaints = getComplaints();
    const stateFilter = document.getElementById('filterState').value;
    const countryFilter = document.getElementById('filterCountry').value;
    const typeFilter = document.getElementById('filterType').value;
    const cityFilter = document.getElementById('filterCity').value;
    
    if (stateFilter) complaints = complaints.filter(c => c.state === stateFilter);
    if (countryFilter) complaints = complaints.filter(c => c.country === countryFilter);
    if (typeFilter) complaints = complaints.filter(c => c.crimeType === typeFilter);
    if (cityFilter) complaints = complaints.filter(c => c.city === cityFilter);
    
    allData = analyzeComplaints(complaints);
    renderCharts();
  }

  function renderCharts() {
    const complaints = getComplaints();
    allData = analyzeComplaints(complaints);
    populateFilters();
    
    const crimeTypeData = Object.entries(allData.byType).sort((a, b) => b[1] - a[1]);
    document.getElementById('crimeTypeChart').innerHTML = crimeTypeData.map(([type, count]) => `
      <div class="mb-3">
        <div class="d-flex justify-content-between mb-2">
          <span class="fw-500">${type}</span>
          <span class="badge" style="background: var(--crimson);">${count} reports</span>
        </div>
        <div class="progress">
          <div class="progress-bar" style="width: ${(count/allData.total)*100}%; background: linear-gradient(90deg, var(--crimson) 0%, #ef4444 100%);">
            ${Math.round((count/allData.total)*100)}%
          </div>
        </div>
      </div>
    `).join('');

    const stateData = Object.entries(allData.byState).sort((a, b) => b[1] - a[1]).slice(0, 8);
    document.getElementById('stateChart').innerHTML = stateData.map(([state, count]) => `
      <div class="mb-2">
        <div class="d-flex justify-content-between mb-1">
          <span>${state}</span>
          <span class="badge" style="background: var(--indigo);">${count}</span>
        </div>
        <div class="progress">
          <div class="progress-bar" style="width: ${(count/allData.total)*100}%; background: var(--indigo);"></div>
        </div>
      </div>
    `).join('');

    const cityData = Object.entries(allData.byCity).sort((a, b) => b[1] - a[1]).slice(0, 8);
    document.getElementById('cityChart').innerHTML = cityData.map(([city, count]) => `
      <div class="mb-2">
          <div class="d-flex justify-content-between mb-1">
          <span>${city}</span>
          <span class="badge" style="background: var(--amber); color: #ffffff;">${count}</span>
        </div>
        <div class="progress">
          <div class="progress-bar" style="width: ${(count/allData.total)*100}%; background: var(--amber);"></div>
        </div>
      </div>
    `).join('');

    const countryData = Object.entries(allData.byCountry).sort((a, b) => b[1] - a[1]);
    document.getElementById('countryChart').innerHTML = countryData.map(([country, count]) => `
      <div class="mb-3">
        <div class="d-flex justify-content-between mb-2">
          <span class="fw-500">${country}</span>
          <span class="badge" style="background: var(--indigo-light);">${count}</span>
        </div>
        <div class="progress">
          <div class="progress-bar" style="width: ${(count/allData.total)*100}%; background: var(--indigo-light);">
            ${Math.round((count/allData.total)*100)}%
          </div>
        </div>
      </div>
    `).join('');

    document.getElementById('riskZones').innerHTML = stateData.slice(0, 5).map(([zone, count]) => `
      <div class="alert alert-danger">
        <strong>⚠️ High Risk:</strong> ${zone} - <strong>${count}</strong> incidents 
        <span class="badge" style="background: #000; margin-left: 10px;">${Math.round((count/allData.total)*100)}%</span>
      </div>
    `).join('');

    renderComplaintsList();
  }

  function renderComplaintsList() {
    const complaints = allData.complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    document.getElementById('complaintsList').innerHTML = complaints.map(c => `
      <div class="complaint-card card severity-${c.severity.toLowerCase()}">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h5>${c.crimeType}</h5>
            <span class="badge bg-${c.status === 'Resolved' ? 'success' : c.status === 'Pending' ? 'warning' : 'info'}">${c.status}</span>
          </div>
          <p class="text-muted mb-2">${c.description}</p>
          <div class="row">
            <div class="col-md-6">
              <small class="text-muted">📍 ${c.city}, ${c.state}, ${c.country} | ⚠️ ${c.severity} | 👤 ${c.username}</small>
            </div>
            <div class="col-md-6 text-end">
              <small class="text-muted">🆔 ${c.id} | 📅 ${new Date(c.createdAt).toLocaleString()}</small>
            </div>
          </div>
          ${c.evidence ? `<button class="btn btn-sm btn-outline-primary mt-2" onclick="viewEvidence('${c.id}')">View Evidence</button>` : ''}
        </div>
      </div>
    `).join('');
  }

  function viewEvidence(complaintId) {
    const complaints = getComplaints();
    const complaint = complaints.find(c => c.id === complaintId);
    
    if (complaint && complaint.evidence) {
      document.getElementById('evidenceTitle').textContent = 'Evidence - ' + complaint.crimeType;
      document.getElementById('evidenceImage').src = complaint.evidence;
      evidenceModal.show();
    }
  }

  function exportData() {
    const data = { 
      complaints: getComplaints(), 
      users: getUsers(), 
      analytics: allData,
      exportDate: new Date().toISOString() 
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybercrime_data_${Date.now()}.json`;
    a.click();
  }

  function toggleFaq(element) {
    const answer = element.querySelector('p');
    answer.classList.toggle('hidden');
  }

  function handleContactForm(e) {
    e.preventDefault();
    document.getElementById('contactMessage').innerHTML = '<div class="alert alert-success">Message sent successfully! We\'ll get back to you soon.</div>';
    document.getElementById('contactForm').reset();
    setTimeout(() => {
      document.getElementById('contactMessage').innerHTML = '';
    }, 3000);
  }

  document.addEventListener('DOMContentLoaded', initApp);
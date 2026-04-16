
const WASTE_CATEGORIES = [
  { id: 'plastic', label: 'Plastic', impact: 10, keywords: ['plastic', 'bottle', 'poly', 'pet'] },
  { id: 'paper', label: 'Paper', impact: 6, keywords: ['paper', 'cardboard', 'newspaper'] },
  { id: 'glass', label: 'Glass', impact: 8, keywords: ['glass', 'jar', 'bottle'] },
  { id: 'metal', label: 'Metal', impact: 12, keywords: ['metal', 'can', 'aluminium', 'steel'] },
  { id: 'organic', label: 'Organic', impact: 4, keywords: ['organic', 'food', 'compost', 'peel'] },
  { id: 'textile', label: 'Textile', impact: 9, keywords: ['cloth', 'textile', 'fabric', 'garment'] },
  { id: 'ewaste', label: 'E-Waste', impact: 16, keywords: ['ewaste', 'electronic', 'phone', 'circuit', 'battery'] },
  { id: 'biomedical', label: 'Biomedical', impact: 14, keywords: ['medical', 'biomedical', 'mask', 'syringe'] },
  { id: 'hazardous', label: 'Hazardous', impact: 18, keywords: ['hazardous', 'chemical', 'paint', 'solvent'] },
  { id: 'construction', label: 'Construction', impact: 11, keywords: ['brick', 'cement', 'construction', 'debris'] },
  { id: 'rubber', label: 'Rubber', impact: 7, keywords: ['rubber', 'tyre', 'tire'] }
];

const INITIAL_INDUSTRIES = [
  {
    id: 'ind-1',
    role: 'industry',
    name: 'GreenCycle Plastics',
    email: 'plastics@ecoconnect.com',
    password: 'industry123',
    phone: '+919810001111',
    lat: 28.6139,
    lng: 77.209,
    city: 'Delhi',
    eta: '35 min',
    categories: ['plastic', 'rubber', 'metal'],
    description: 'Specialized in PET, polymer blends, and secondary material recovery.'
  },
  {
    id: 'ind-2',
    role: 'industry',
    name: 'Metro Organics Hub',
    email: 'organics@ecoconnect.com',
    password: 'industry123',
    phone: '+919820002222',
    lat: 19.076,
    lng: 72.8777,
    city: 'Mumbai',
    eta: '28 min',
    categories: ['organic', 'paper', 'textile'],
    description: 'Composting, pulp recovery, and textile upcycling for city pickup clusters.'
  },
  {
    id: 'ind-3',
    role: 'industry',
    name: 'ReNova Materials',
    email: 'renova@ecoconnect.com',
    password: 'industry123',
    phone: '+918830003333',
    lat: 12.9716,
    lng: 77.5946,
    city: 'Bengaluru',
    eta: '22 min',
    categories: ['ewaste', 'metal', 'glass'],
    description: 'Electronics disassembly, rare metal recovery, and industrial glass reuse.'
  },
  {
    id: 'ind-4',
    role: 'industry',
    name: 'Circular Care Bio',
    email: 'bio@ecoconnect.com',
    password: 'industry123',
    phone: '+917770004444',
    lat: 17.385,
    lng: 78.4867,
    city: 'Hyderabad',
    eta: '40 min',
    categories: ['biomedical', 'hazardous'],
    description: 'Certified handlers for biomedical and controlled hazardous pickup streams.'
  },
  {
    id: 'ind-5',
    role: 'industry',
    name: 'BuildBack Aggregates',
    email: 'buildback@ecoconnect.com',
    password: 'industry123',
    phone: '+914440005555',
    lat: 13.0827,
    lng: 80.2707,
    city: 'Chennai',
    eta: '31 min',
    categories: ['construction', 'glass', 'metal'],
    description: 'Construction debris sorting, aggregate conversion, and glass batching.'
  },
  {
    id: 'ind-6',
    role: 'industry',
    name: 'PaperLoop Recovery',
    email: 'paperloop@ecoconnect.com',
    password: 'industry123',
    phone: '+917300006666',
    lat: 22.5726,
    lng: 88.3639,
    city: 'Kolkata',
    eta: '26 min',
    categories: ['paper', 'textile', 'organic'],
    description: 'High-volume paper baling, carton recovery, and fiber reuse for urban routes.'
  },
  {
    id: 'ind-7',
    role: 'industry',
    name: 'WestCoast Polymer Works',
    email: 'polymer@ecoconnect.com',
    password: 'industry123',
    phone: '+918660007777',
    lat: 18.5204,
    lng: 73.8567,
    city: 'Pune',
    eta: '24 min',
    categories: ['plastic', 'rubber', 'ewaste'],
    description: 'Plastic granulation and rubber recovery with electronics pre-sorting support.'
  },
  {
    id: 'ind-8',
    role: 'industry',
    name: 'GlassGrid Reclaim',
    email: 'glassgrid@ecoconnect.com',
    password: 'industry123',
    phone: '+917450008888',
    lat: 26.9124,
    lng: 75.7873,
    city: 'Jaipur',
    eta: '33 min',
    categories: ['glass', 'construction', 'metal'],
    description: 'Bottle, pane, and mixed material reclamation for hospitality and building waste.'
  },
  {
    id: 'ind-9',
    role: 'industry',
    name: 'SafeCycle Hazard Systems',
    email: 'safecycle@ecoconnect.com',
    password: 'industry123',
    phone: '+919150009999',
    lat: 23.0225,
    lng: 72.5714,
    city: 'Ahmedabad',
    eta: '29 min',
    categories: ['hazardous', 'biomedical', 'ewaste'],
    description: 'Traceable pickup for hazardous and regulated waste streams with secure handling.'
  },
  {
    id: 'ind-10',
    role: 'industry',
    name: 'EcoForge Metals',
    email: 'ecoforge@ecoconnect.com',
    password: 'industry123',
    phone: '+916440001010',
    lat: 17.6868,
    lng: 83.2185,
    city: 'Visakhapatnam',
    eta: '37 min',
    categories: ['metal', 'construction', 'glass'],
    description: 'Smelter-aligned metal collection with bulk scrap and demolition routing.'
  },
  {
    id: 'ind-11',
    role: 'industry',
    name: 'FreshEarth Compost Network',
    email: 'freshearth@ecoconnect.com',
    password: 'industry123',
    phone: '+917120001111',
    lat: 30.7333,
    lng: 76.7794,
    city: 'Chandigarh',
    eta: '21 min',
    categories: ['organic', 'paper', 'textile'],
    description: 'Neighborhood organics pickups feeding composting, mulch, and bio-input programs.'
  },
  {
    id: 'ind-12',
    role: 'industry',
    name: 'CircuitBack E-Waste',
    email: 'circuitback@ecoconnect.com',
    password: 'industry123',
    phone: '+918940001212',
    lat: 28.4595,
    lng: 77.0266,
    city: 'Gurugram',
    eta: '19 min',
    categories: ['ewaste', 'metal', 'plastic'],
    description: 'Refurbishment triage, dismantling, and precious material recovery for devices.'
  }
];

const SAMPLE_USER = {
  id: 'user-demo',
  role: 'user',
  name: 'Demo User',
  email: 'user@ecoconnect.com',
  password: 'demo123'
};

const STORAGE_KEY = 'ecoconnect-state-v2';
const appRoot = document.getElementById('app');
const logoutButton = document.getElementById('logout-button');
const globalImpactEl = document.getElementById('global-impact');

const session = {
  authMode: 'login',
  userSection: 'flow',
  userStep: 'segregate',
  selectedCategory: null,
  selectedMatchId: null,
  location: null,
  aiResult: null,
  lastRequestId: null
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      currentUserId: null,
      users: [SAMPLE_USER],
      industries: INITIAL_INDUSTRIES,
      requests: []
    };
  }

  const parsed = JSON.parse(raw);
  return {
    currentUserId: parsed.currentUserId || null,
    users: parsed.users?.length ? parsed.users : [SAMPLE_USER],
    industries: parsed.industries?.length ? parsed.industries : INITIAL_INDUSTRIES,
    requests: parsed.requests || []
  };
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getWasteById(id) {
  return WASTE_CATEGORIES.find((item) => item.id === id);
}

function getCurrentUser() {
  if (!state.currentUserId) return null;
  return [...state.users, ...state.industries].find((entity) => entity.id === state.currentUserId) || null;
}

function formatImpact(total) {
  return `${total.toFixed(1)} kg CO2e`;
}

function totalImpact() {
  return state.requests
    .filter((request) => request.status === 'completed')
    .reduce((sum, request) => sum + (getWasteById(request.category)?.impact || 0), 0);
}

function setGlobalImpact() {
  globalImpactEl.textContent = formatImpact(totalImpact());
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (value) => (value * Math.PI) / 180;
  const earth = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * earth * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function render() {
  setGlobalImpact();
  const currentUser = getCurrentUser();
  logoutButton.classList.toggle('hidden', !currentUser);

  if (!currentUser) {
    renderAuth();
    return;
  }

  if (currentUser.role === 'industry') {
    renderIndustryDashboard(currentUser);
    return;
  }

  renderUserDashboard(currentUser);
}

function resetUserFlow() {
  session.userSection = 'flow';
  session.userStep = 'segregate';
  session.selectedCategory = null;
  session.selectedMatchId = null;
  session.location = null;
  session.aiResult = null;
  session.lastRequestId = null;
}
function renderAuth() {
  appRoot.innerHTML = document.getElementById('auth-template').innerHTML;
  const authForm = document.getElementById('auth-form');
  const nameInput = document.getElementById('auth-name');
  const nameWrapper = nameInput.closest('label');
  const tabs = [...document.querySelectorAll('[data-auth-mode]')];
  const roleSelect = document.getElementById('auth-role');
  const industryWrapper = document.getElementById('industry-select-wrapper');
  const industrySelect = document.getElementById('industry-select');

  industrySelect.innerHTML = state.industries
    .map((industry) => `<option value="${industry.id}">${industry.name} - ${industry.city}</option>`)
    .join('');

  const syncAuthUI = () => {
    tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.authMode === session.authMode));
    nameWrapper.classList.toggle('hidden-input', session.authMode !== 'signup');
    industryWrapper.classList.toggle('hidden', roleSelect.value !== 'industry');
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      session.authMode = tab.dataset.authMode;
      syncAuthUI();
    });
  });

  roleSelect.addEventListener('change', syncAuthUI);
  syncAuthUI();

  document.querySelectorAll('[data-demo]').forEach((button) => {
    button.addEventListener('click', () => {
      state.currentUserId = button.dataset.demo === 'user' ? SAMPLE_USER.id : state.industries[0].id;
      resetUserFlow();
      saveState();
      render();
    });
  });

  authForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const password = document.getElementById('auth-password').value;
    const role = roleSelect.value;
    const name = nameInput.value.trim();

    if (session.authMode === 'signup') {
      if (role === 'industry') {
        const industry = state.industries.find((item) => item.id === industrySelect.value);
        if (!industry) return;
        industry.email = email;
        industry.password = password;
        state.currentUserId = industry.id;
      } else {
        const user = {
          id: `user-${Date.now()}`,
          role: 'user',
          name: name || 'EcoConnect User',
          email,
          password
        };
        state.users.push(user);
        state.currentUserId = user.id;
      }
    } else {
      const collection = role === 'industry' ? state.industries : state.users;
      const entity = collection.find((item) => item.email === email && item.password === password);
      if (!entity) {
        window.alert('We could not match those credentials. Try a demo account or sign up.');
        return;
      }
      state.currentUserId = entity.id;
    }

    resetUserFlow();
    saveState();
    render();
  });
}

function renderUserDashboard(user) {
  appRoot.innerHTML = document.getElementById('user-template').innerHTML;
  const userRequests = state.requests.filter((request) => request.userId === user.id);
  const completed = userRequests.filter((request) => request.status === 'completed');
  const accepted = userRequests.filter((request) => request.status === 'accepted');

  document.getElementById('user-greeting').textContent = `Hello, ${user.name}`;
  document.getElementById('user-mini-stats').innerHTML = `
    <div class="stat-card"><span>Total requests</span><strong>${userRequests.length}</strong></div>
    <div class="stat-card"><span>Accepted pickups</span><strong>${accepted.length}</strong></div>
    <div class="stat-card"><span>Your impact</span><strong>${formatImpact(completed.reduce((sum, item) => sum + (getWasteById(item.category)?.impact || 0), 0))}</strong></div>
  `;

  const flowRoot = document.getElementById('user-flow');
  flowRoot.innerHTML = `
    <div class="flow-stack">
      <section class="summary-strip">
        <div class="section-header">
          <div>
            <p class="eyebrow">EcoConnect user space</p>
            
          </div>
          <div class="inline-actions">
            <button class="${session.userSection === 'flow' ? 'primary-button' : 'secondary-button'}" id="nav-flow">Pickup flow</button>
            <button class="${session.userSection === 'profile' ? 'primary-button' : 'secondary-button'}" id="nav-profile">Profile</button>
          </div>
        </div>
      </section>
      <section class="panel">${session.userSection === 'flow' ? renderFlowPages() : renderProfilePage(userRequests, completed)}</section>
    </div>
  `;

  document.getElementById('nav-flow').addEventListener('click', () => {
    session.userSection = 'flow';
    render();
  });

  document.getElementById('nav-profile').addEventListener('click', () => {
    session.userSection = 'profile';
    render();
  });

  document.getElementById('start-new-request')?.addEventListener('click', () => {
    resetUserFlow();
    render();
  });

  bindUserEvents(user.id);
}

function renderFlowPages() {
  const steps = [
    { id: 'segregate', label: '1. Segregate' },
    { id: 'location', label: '2. Location' },
    { id: 'match', label: '3. Match' },
    { id: 'sent', label: '4. Request sent' }
  ];

  return `
    <div class="stepper-row">
      ${steps
        .map(
          (step) => `<div class="step-pill ${session.userStep === step.id ? 'active' : ''} ${isStepDone(step.id) ? 'done' : ''}">${step.label}</div>`
        )
        .join('')}
    </div>
    <div class="step-page">${renderCurrentStep()}</div>
  `;
}

function isStepDone(stepId) {
  const order = ['segregate', 'location', 'match', 'sent'];
  return order.indexOf(stepId) < order.indexOf(session.userStep);
}

function renderCurrentStep() {
  if (session.userStep === 'segregate') return renderSegregatePage();
  if (session.userStep === 'location') return renderLocationPage();
  if (session.userStep === 'match') return renderMatchPage();
  return renderSentPage();
}

function renderSegregatePage() {
  return `
    <div class="page-stack">
      <div>
        <p class="eyebrow">Step 1</p>
        <h3>Segregate waste</h3>
        <p class="muted">Start with AI segregation inspired by EcoSavvy, or skip directly to manual category selection.</p>
      </div>
      <div class="upload-box">
        <p><strong>AI segregation</strong></p>
        <p class="helper">Upload an image and EcoConnect shows the category directly instead of a meter.</p>
        <div class="inline-actions" style="margin-top: 12px;">
          <input id="waste-file" type="file" accept="image/*" />
          <button id="analyze-button" class="primary-button">Analyze with AI</button>
          <button id="skip-ai-button" class="ghost-button">Skip AI</button>
        </div>
      </div>
      ${session.aiResult ? renderAiResultCard() : ''}
      <div class="manual-card">
        <p class="eyebrow">Manual selection</p>
        <h3>Choose one of 11 waste categories</h3>
        <div class="categories-grid" style="margin-top: 14px;">
          ${WASTE_CATEGORIES.map(
            (category) => `
              <button class="category-card ${session.selectedCategory === category.id ? 'active' : ''}" data-category-id="${category.id}">
                <strong>${category.label}</strong>
                <p class="helper">Impact ${category.impact} kg CO2e</p>
              </button>`
          ).join('')}
        </div>
      </div>
      <div class="inline-actions">
        <button id="to-location" class="primary-button" ${session.selectedCategory ? '' : 'disabled'}>Continue to location</button>
      </div>
    </div>
  `;
}

function renderAiResultCard() {
  return `
    <div class="manual-card">
      <p class="eyebrow">AI result</p>
      <h3>${session.aiResult.label}</h3>
      <p>${session.aiResult.message}</p>
      <div class="badge-row">
        <span class="badge">Confidence ${session.aiResult.confidence}%</span>
        <span class="badge">Direct output enabled</span>
      </div>
      <div class="inline-actions" style="margin-top: 12px;">
        <button class="primary-button" id="use-ai-result">Use this category</button>
        <button class="ghost-button" id="manual-after-ai">Choose manually</button>
      </div>
    </div>
  `;
}
function renderLocationPage() {
  const waste = getWasteById(session.selectedCategory);
  return `
    <div class="page-stack">
      <div>
        <p class="eyebrow">Step 2</p>
        <h3>Share location</h3>
        <p class="muted">EcoConnect uses your current location to find the closest industries for ${waste ? waste.label : 'your selected waste'}.</p>
      </div>
      <div class="manual-card">
        <div class="badge-row">
          <span class="badge">Waste: ${waste ? waste.label : 'Not selected'}</span>
          <span class="badge">Industries unlock after location</span>
        </div>
        <div class="inline-actions" style="margin-top: 16px;">
          <button id="location-button" class="primary-button">Use my location</button>
          <button id="mock-location-button" class="secondary-button">Use demo location</button>
          <button id="back-to-segregate" class="ghost-button">Back</button>
        </div>
        <p class="helper" style="margin-top: 12px;">${session.location ? `Current location: ${session.location.lat.toFixed(3)}, ${session.location.lng.toFixed(3)}` : 'Location not captured yet.'}</p>
      </div>
      <div class="inline-actions">
        <button id="to-match" class="primary-button" ${session.location ? '' : 'disabled'}>Continue to matches</button>
      </div>
    </div>
  `;
}

function getNearbyMatches() {
  if (!session.location || !session.selectedCategory) return [];

  return state.industries
    .filter((industry) => industry.categories.includes(session.selectedCategory))
    .map((industry) => ({
      ...industry,
      distance: haversineKm(session.location.lat, session.location.lng, industry.lat, industry.lng)
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 8);
}

function renderMatchPage() {
  const matches = getNearbyMatches();
  const waste = getWasteById(session.selectedCategory);
  const selected = matches.find((item) => item.id === session.selectedMatchId);

  return `
    <div class="page-stack">
      <div>
        <p class="eyebrow">Step 3</p>
        <h3>Choose an industry match</h3>
        <p class="muted">Based on your waste type and location, here are nearby industries willing to collect it.</p>
      </div>
      <div class="badge-row">
        <span class="badge">Waste: ${waste ? waste.label : 'None'}</span>
        ${session.location ? `<span class="badge">Location: ${session.location.lat.toFixed(3)}, ${session.location.lng.toFixed(3)}</span>` : ''}
        <span class="badge">${matches.length} industries available</span>
      </div>
      ${matches.length ? `<div class="matches-grid">${matches.map(renderMatchCard).join('')}</div>` : '<p class="helper">No industries match this waste type near the current location in the demo data.</p>'}
      <div class="inline-actions">
        <button id="back-to-location" class="ghost-button">Back</button>
        <button id="send-request-button" class="primary-button" ${selected ? '' : 'disabled'}>Send request for pickup</button>
      </div>
    </div>
  `;
}

function renderMatchCard(match) {
  return `
    <article class="match-card ${session.selectedMatchId === match.id ? 'selected' : ''}">
      <header>
        <div>
          <strong>${match.name}</strong>
          <p>${match.city} • ${match.distance.toFixed(1)} km away</p>
        </div>
        <button class="action-button" data-match-id="${match.id}">${session.selectedMatchId === match.id ? 'Selected' : 'Choose'}</button>
      </header>
      <p style="margin-top: 10px;">${match.description}</p>
      <div class="badge-row">
        <span class="badge">ETA ${match.eta}</span>
        <span class="badge">WhatsApp ${match.phone}</span>
      </div>
    </article>
  `;
}

function renderSentPage() {
  const request = state.requests.find((item) => item.id === session.lastRequestId);
  const industry = request ? state.industries.find((item) => item.id === request.industryId) : null;
  const waste = request ? getWasteById(request.category) : null;

  return `
    <div class="page-stack">
      <div>
        <p class="eyebrow">Step 4</p>
        <h3>Request sent</h3>
        <p class="muted">Your pickup request has been created and prepared for WhatsApp delivery to the chosen industry.</p>
      </div>
      <div class="manual-card success-card">
        <strong>Request sent successfully</strong>
        <p>${industry ? `Your ${waste?.label || 'waste'} pickup request was sent to ${industry.name}.` : 'Your request has been queued.'}</p>
        ${request ? `<div class="badge-row"><span class="badge">Request ID ${request.id}</span><span class="badge">Status ${request.status}</span><span class="badge">WhatsApp ${industry.phone}</span></div>` : ''}
      </div>
      <div class="inline-actions">
        <button id="new-request-button" class="primary-button">Start another request</button>
        <button id="go-profile-button" class="secondary-button">Open profile dashboard</button>
      </div>
    </div>
  `;
}

function renderProfilePage(userRequests, completed) {
  const impact = completed.reduce((sum, item) => sum + (getWasteById(item.category)?.impact || 0), 0);
  return `
    <div class="page-stack">
      <div>
        <p class="eyebrow">Profile</p>
        <h3>Your dashboard</h3>
        <p class="muted">This is where the request history and pollution-controlled metrics live.</p>
      </div>
      <div class="metrics-grid profile-metrics">
        <div class="stat-card"><span>Completed pickups</span><strong>${completed.length}</strong></div>
        <div class="stat-card"><span>Requests in progress</span><strong>${userRequests.filter((item) => ['pending', 'accepted'].includes(item.status)).length}</strong></div>
        <div class="stat-card"><span>Pollution controlled</span><strong>${formatImpact(impact)}</strong></div>
      </div>
      <div class="panel">
        <div class="section-header">
          <div>
            <p class="eyebrow">History</p>
            <h3>Recent requests</h3>
          </div>
          <button id="profile-new-request" class="primary-button">Create pickup request</button>
        </div>
        ${renderUserTimeline(userRequests)}
      </div>
    </div>
  `;
}

function renderUserTimeline(requests) {
  if (!requests.length) {
    return '<p class="helper">No requests yet. Once you send a pickup request, status updates will appear here.</p>';
  }

  return `
    <div class="timeline-grid">
      ${requests
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .map((request) => {
          const industry = state.industries.find((item) => item.id === request.industryId);
          const waste = getWasteById(request.category);
          return `
            <article class="timeline-card">
              <header>
                <div>
                  <strong>${waste.label}</strong>
                  <p>${industry?.name || 'Unknown industry'}</p>
                </div>
                <span class="status-pill status-${request.status}">${request.status}</span>
              </header>
              <p style="margin-top: 10px;">${request.statusNote}</p>
              <div class="badge-row">
                <span class="badge">${request.locationLabel}</span>
                <span class="badge">Updated ${new Date(request.updatedAt).toLocaleString()}</span>
                <span class="badge">Impact ${waste.impact} kg CO2e</span>
              </div>
            </article>`;
        })
        .join('')}
    </div>
  `;
}
function bindUserEvents(userId) {
  if (session.userSection === 'profile') {
    document.getElementById('profile-new-request')?.addEventListener('click', () => {
      resetUserFlow();
      render();
    });
    return;
  }

  if (session.userStep === 'segregate') {
    document.getElementById('analyze-button')?.addEventListener('click', analyzeWaste);
    document.getElementById('skip-ai-button')?.addEventListener('click', () => {
      session.aiResult = null;
      render();
    });
    document.getElementById('use-ai-result')?.addEventListener('click', () => {
      session.selectedCategory = session.aiResult?.id || null;
      render();
    });
    document.getElementById('manual-after-ai')?.addEventListener('click', () => {
      session.aiResult = null;
      render();
    });
    document.querySelectorAll('[data-category-id]').forEach((button) => {
      button.addEventListener('click', () => {
        session.selectedCategory = button.dataset.categoryId;
        render();
      });
    });
    document.getElementById('to-location')?.addEventListener('click', () => {
      session.userStep = 'location';
      render();
    });
    return;
  }

  if (session.userStep === 'location') {
    document.getElementById('location-button')?.addEventListener('click', requestLocation);
    document.getElementById('mock-location-button')?.addEventListener('click', () => {
      session.location = { lat: 19.076, lng: 72.8777 };
      render();
    });
    document.getElementById('back-to-segregate')?.addEventListener('click', () => {
      session.userStep = 'segregate';
      render();
    });
    document.getElementById('to-match')?.addEventListener('click', () => {
      session.userStep = 'match';
      render();
    });
    return;
  }

  if (session.userStep === 'match') {
    document.querySelectorAll('[data-match-id]').forEach((button) => {
      button.addEventListener('click', () => {
        session.selectedMatchId = button.dataset.matchId;
        render();
      });
    });
    document.getElementById('back-to-location')?.addEventListener('click', () => {
      session.userStep = 'location';
      render();
    });
    document.getElementById('send-request-button')?.addEventListener('click', () => createPickupRequest(userId));
    return;
  }

  document.getElementById('new-request-button')?.addEventListener('click', () => {
    resetUserFlow();
    render();
  });
  document.getElementById('go-profile-button')?.addEventListener('click', () => {
    session.userSection = 'profile';
    render();
  });
}

function analyzeWaste() {
  const input = document.getElementById('waste-file');
  const file = input.files?.[0];
  if (!file) {
    window.alert('Choose an image first so the AI segregation step has something to analyze.');
    return;
  }

  const lowerName = file.name.toLowerCase();
  const match =
    WASTE_CATEGORIES.find((category) => category.keywords.some((keyword) => lowerName.includes(keyword))) ||
    WASTE_CATEGORIES[Math.floor(Math.random() * WASTE_CATEGORIES.length)];

  session.aiResult = {
    ...match,
    confidence: 82 + Math.floor(Math.random() * 14),
    message: `Detected as ${match.label}. The result is shown directly so the user can continue immediately.`
  };
  render();
}

function requestLocation() {
  if (!navigator.geolocation) {
    window.alert('Geolocation is not available in this browser, so a demo location will be used instead.');
    session.location = { lat: 19.076, lng: 72.8777 };
    render();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      session.location = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      render();
    },
    () => {
      window.alert('Location permission was denied, so EcoConnect switched to a demo location.');
      session.location = { lat: 19.076, lng: 72.8777 };
      render();
    }
  );
}

async function createPickupRequest(userId) {
  const match = state.industries.find((industry) => industry.id === session.selectedMatchId);
  const waste = getWasteById(session.selectedCategory);
  if (!match || !waste || !session.location) {
    window.alert('Please complete waste selection, location, and industry choice first.');
    return;
  }

  const request = {
    id: `req-${Date.now()}`,
    userId,
    industryId: match.id,
    category: waste.id,
    status: 'pending',
    statusNote: `Pickup request prepared for WhatsApp delivery to ${match.name}.`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    location: session.location,
    locationLabel: `${session.location.lat.toFixed(3)}, ${session.location.lng.toFixed(3)}`
  };

  const message = buildPickupMessage(request, match, waste);
  const consent = window.confirm(
    `Do you want to send this pickup request from your WhatsApp to ${match.name} at ${match.phone}?`
  );

  if (!consent) {
    window.alert('Pickup request was not sent. You can review the industry and try again whenever you are ready.');
    return;
  }

  const whatsappUrl = buildWhatsAppLink(match.phone, message);
  request.delivery = {
    mode: 'user_whatsapp',
    consented: true,
    whatsappUrl
  };
  request.statusNote = `Consent received. Opened WhatsApp so the user can send the request to ${match.name}.`;

  state.requests.unshift(request);
  session.lastRequestId = request.id;
  session.userStep = 'sent';
  saveState();
  openWhatsAppPreview(request, match, waste);
  window.open(whatsappUrl, '_blank', 'noopener');
  render();
}

function normalizePhoneForWhatsApp(phone) {
  return String(phone).replace(/\D/g, '');
}

function buildPickupMessage(request, industry, waste) {
  return `Hello ${industry.name},
A new EcoConnect pickup request is waiting.
Waste category: ${waste.label}
Pickup location: ${request.locationLabel}
Request ID: ${request.id}
Please accept or reject in the industry dashboard.`;
}

function buildWhatsAppLink(phone, message) {
  const normalizedPhone = normalizePhoneForWhatsApp(phone);
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

function openWhatsAppPreview(request, industry, waste) {
  const modal = document.getElementById('whatsapp-template').content.cloneNode(true);
  const backdrop = modal.querySelector('.modal-backdrop');
  const messageEl = modal.querySelector('#whatsapp-message');
  const sendLink = modal.querySelector('#whatsapp-send-link');
  const message = buildPickupMessage(request, industry, waste);
  const whatsappUrl = buildWhatsAppLink(industry.phone, message);
  const deliveryLine = "Consent confirmed. This request is being sent from the user's WhatsApp account.";
  messageEl.textContent = `To: ${industry.phone}\n${deliveryLine}\n${message}`;
  sendLink.href = whatsappUrl;
  document.body.appendChild(backdrop);
  backdrop.querySelector('#close-modal').addEventListener('click', () => backdrop.remove());
}

function renderIndustryDashboard(industry) {
  appRoot.innerHTML = document.getElementById('industry-template').innerHTML;
  document.getElementById('industry-name').textContent = industry.name;
  document.getElementById('industry-meta').textContent = `${industry.city} • WhatsApp ${industry.phone}`;
  document.getElementById('industry-settings').innerHTML = `
    <div class="manual-card">
      <form id="industry-phone-form" class="stack-form">
        <label>
          WhatsApp number
          <input id="industry-phone-input" type="tel" value="${industry.phone}" placeholder="+911234567890" required />
        </label>
        <p class="helper">This number is used when a user sends a pickup request to your industry.</p>
        <div class="inline-actions">
          <button type="submit" class="primary-button">Save number</button>
        </div>
      </form>
    </div>
  `;

  const industryRequests = state.requests
    .filter((request) => request.industryId === industry.id)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  const pending = industryRequests.filter((request) => request.status === 'pending').length;
  const completed = industryRequests.filter((request) => request.status === 'completed');

  document.getElementById('industry-mini-stats').innerHTML = `
    <div class="stat-card"><span>Pending approvals</span><strong>${pending}</strong></div>
    <div class="stat-card"><span>Completed collections</span><strong>${completed.length}</strong></div>
    <div class="stat-card"><span>Impact handled</span><strong>${formatImpact(completed.reduce((sum, request) => sum + (getWasteById(request.category)?.impact || 0), 0))}</strong></div>
  `;

  document.getElementById('industry-phone-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    updateIndustryPhone(industry.id);
  });

  const list = document.getElementById('industry-requests');
  if (!industryRequests.length) {
    list.innerHTML = '<p class="helper">No pickup requests yet. User requests matched to this industry will appear here.</p>';
    return;
  }

  list.innerHTML = industryRequests
    .map((request) => {
      const waste = getWasteById(request.category);
      const user = state.users.find((item) => item.id === request.userId);
      return `
        <article class="request-card">
          <header>
            <div>
              <strong>${waste.label}</strong>
              <p>${user?.name || 'User'} • ${request.locationLabel}</p>
            </div>
            <span class="status-pill status-${request.status}">${request.status}</span>
          </header>
          <p style="margin-top: 10px;">${request.statusNote}</p>
          <div class="badge-row">
            <span class="badge">Requested ${new Date(request.createdAt).toLocaleString()}</span>
            <span class="badge">User ${user?.email || 'unknown'}</span>
          </div>
          <div class="card-actions" style="margin-top: 14px;">
            ${request.status === 'pending' ? `<button class="primary-button" data-request-action="accept" data-request-id="${request.id}">Accept</button><button class="ghost-button" data-request-action="reject" data-request-id="${request.id}">Reject</button>` : ''}
            ${request.status === 'accepted' ? `<button class="primary-button" data-request-action="complete" data-request-id="${request.id}">Finished collecting</button>` : ''}
          </div>
        </article>`;
    })
    .join('');

  document.querySelectorAll('[data-request-action]').forEach((button) => {
    button.addEventListener('click', () => updateRequestStatus(button.dataset.requestId, button.dataset.requestAction));
  });
}

function updateIndustryPhone(industryId) {
  const input = document.getElementById('industry-phone-input');
  const nextPhone = input?.value.trim();
  if (!nextPhone) {
    window.alert('Enter a WhatsApp number before saving.');
    return;
  }

  const industry = state.industries.find((item) => item.id === industryId);
  if (!industry) return;

  industry.phone = nextPhone;
  saveState();
  render();
  window.alert(`WhatsApp number updated to ${nextPhone}.`);
}

function updateRequestStatus(requestId, action) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;

  if (action === 'accept') {
    request.status = 'accepted';
    request.statusNote = 'Industry accepted the request. Pickup is scheduled and visible to the user now.';
  }

  if (action === 'reject') {
    request.status = 'rejected';
    request.statusNote = 'Industry rejected the request. The user can choose another nearby collector.';
  }

  if (action === 'complete') {
    request.status = 'completed';
    request.statusNote = 'Collection finished. The impact dashboard has been updated for both sides.';
  }

  request.updatedAt = new Date().toISOString();
  saveState();
  render();
}

logoutButton.addEventListener('click', () => {
  state.currentUserId = null;
  resetUserFlow();
  saveState();
  render();
});

render();

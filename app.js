// ==========================================
// CAMPUS NAVIGATION CHATBOT - CORE ENGINE
// ==========================================

// ===== CAMPUS KNOWLEDGE BASE =====
const campusData = {
  locations: {
    library: {
      id: "library",
      name: "Central Library",
      emoji: "📚",
      category: "academic",
      block: "Block A",
      floor: "Ground to 3rd Floor",
      description: "The Central Library houses over 1,00,000 books, e-journals, digital resources, and a dedicated research wing. It also has silent study zones and group study rooms.",
      hours: "Monday–Saturday: 8:00 AM – 10:00 PM | Sunday: 10:00 AM – 6:00 PM",
      contact: "+91-98765-00001 | library@campus.edu",
      amenities: ["Wi-Fi", "Printing", "Photocopying", "E-Resources", "Group Study Rooms", "Cafeteria (inside)", "Lockers"],
      location: "North-West Wing, opposite Main Entrance",
      directions: [
        "Enter through the Main Gate",
        "Walk straight on the University Avenue",
        "Turn left at the first junction near the Admin Block",
        "Central Library is the large building on your right (look for the 📚 signboard)",
        "Entrance is at the ground floor"
      ],
      nearbyBuildings: ["Admin Block", "CS Department", "Boys' Hostel"],
      distanceFromGate: "5-minute walk",
      mapId: "library"
    },
    cafeteria: {
      id: "cafeteria",
      name: "Main Cafeteria",
      emoji: "🍽️",
      category: "facilities",
      block: "Ground Floor",
      floor: "G+1",
      description: "The Main Cafeteria serves nutritious and affordable meals with multiple food counters including South Indian, North Indian, Chinese, and bakery. There is also a separate coffee shop inside.",
      hours: "Breakfast: 7:00–9:30 AM | Lunch: 12:00–3:00 PM | Snacks: 3:00–5:30 PM | Dinner: 7:00–9:00 PM",
      contact: "+91-98765-00002 | cafeteria@campus.edu",
      amenities: ["Wi-Fi", "Multiple Cuisine Counters", "Coffee Shop", "Outdoor Seating", "Cashless Payment"],
      location: "West Wing, adjacent to Boys' Hostel",
      directions: [
        "Enter through the Main Gate",
        "Take the left road (Campus Drive West)",
        "Walk approximately 200 metres",
        "You'll see the large building with the orange banner – that's the Cafeteria",
        "Seating is on ground floor and first floor both"
      ],
      nearbyBuildings: ["Boys' Hostel", "Library", "ATM"],
      distanceFromGate: "4-minute walk",
      mapId: "cafeteria"
    },
    admin: {
      id: "admin",
      name: "Administration Block",
      emoji: "🏛️",
      category: "academic",
      block: "Main Building",
      floor: "G+4",
      description: "The Admin Block houses the Principal's Office, Registrar, Admission Office, Finance, and Human Resources. All official documentation and student queries are handled here.",
      hours: "Monday–Friday: 9:00 AM – 5:00 PM | Saturday: 9:00 AM – 1:00 PM",
      contact: "+91-98765-00003 | admin@campus.edu",
      amenities: ["Reception Desk", "Help Desk", "Document Room", "Meeting Halls", "Lift"],
      location: "Central Campus, main road intersection",
      directions: [
        "Enter through the Main Gate",
        "Walk straight along University Avenue for about 300 metres",
        "The large white building at the centre of campus is the Admin Block",
        "Look for the tri-colour flag and the university emblem above the entrance",
        "Reception is on the Ground Floor"
      ],
      nearbyBuildings: ["Library", "ATM", "CS Department"],
      distanceFromGate: "5-minute walk",
      mapId: "admin"
    },
    csBlock: {
      id: "csBlock",
      name: "Computer Science Department",
      emoji: "💻",
      category: "academic",
      block: "Block B",
      floor: "G+3",
      description: "The CS Department offers undergraduate and postgraduate programs in Computer Science and IT. It houses modern computer labs, a software development lab, AI/ML research lab, and faculty offices.",
      hours: "Monday–Saturday: 8:30 AM – 6:00 PM (Labs open till 9 PM for students)",
      contact: "+91-98765-00004 | cs@campus.edu",
      amenities: ["Computer Labs (12)", "AI/ML Lab", "Server Room", "Seminar Hall", "Faculty Rooms", "High-Speed Internet"],
      location: "Block B, North Wing",
      directions: [
        "Enter through the Main Gate",
        "Walk along University Avenue",
        "Turn left at the Library junction",
        "Block B (CS Dept) is the second building on your right",
        "Look for the 💻 banner and 'Block B' signboard"
      ],
      nearbyBuildings: ["Library", "Admin Block", "Science Block"],
      distanceFromGate: "7-minute walk",
      mapId: "cs-dept"
    },
    sportsComplex: {
      id: "sportsComplex",
      name: "Sports Complex",
      emoji: "⚽",
      category: "sports",
      block: "South Campus",
      floor: "Ground + Gymnasium",
      description: "The Sports Complex has a full-size football/cricket ground, basketball courts, a multi-purpose indoor hall, gym fitted with modern equipment, and changing rooms.",
      hours: "Daily: 6:00 AM – 10:00 PM",
      contact: "+91-98765-00005 | sports@campus.edu",
      amenities: ["Football Ground", "Cricket Ground", "Basketball Court", "Gymnasium", "Badminton Courts", "Table Tennis", "Changing Rooms", "First Aid"],
      location: "South Campus, past the swimming pool",
      directions: [
        "Enter through the Main Gate",
        "Take the road going South (Campus Drive South)",
        "Pass the Girls' Hostel on your left",
        "Continue for 300 metres",
        "You'll see the green sports ground and the Sports Complex building on your right",
        "Gym is inside the building, first floor"
      ],
      nearbyBuildings: ["Swimming Pool", "Girls' Hostel", "Parking South"],
      distanceFromGate: "10-minute walk",
      mapId: "sports"
    },
    medical: {
      id: "medical",
      name: "Medical Centre",
      emoji: "🏥",
      category: "facilities",
      block: "East Wing",
      floor: "Ground Floor",
      description: "The campus Medical Centre is staffed 24/7 with qualified doctors and nurses. It provides primary healthcare, emergency services, dental care, and mental health counselling.",
      hours: "24 Hours / 7 Days a Week | Emergency: Always Open",
      contact: "Emergency: +91-98765-00911 | medical@campus.edu",
      amenities: ["24/7 Emergency", "OPD", "Pharmacy", "Dental", "Mental Health Counselling", "Ambulance", "Blood Test Lab"],
      location: "East Wing, near the main road gate (East Gate)",
      directions: [
        "Enter through the Main Gate",
        "Take the road to the right (University Avenue East)",
        "Walk for about 400 metres",
        "The Medical Centre has a red cross sign and is on your right",
        "For emergencies, call +91-98765-00911 directly"
      ],
      nearbyBuildings: ["Mech/EE Block", "Parking North", "East Gate"],
      distanceFromGate: "8-minute walk",
      mapId: "medical"
    },
    hostelBoys: {
      id: "hostelBoys",
      name: "Boys' Hostel (H1 & H2)",
      emoji: "🏠",
      category: "housing",
      block: "H1 & H2",
      floor: "G+5",
      description: "Boys' Hostel H1 and H2 provide accommodation for approximately 800 students each with single and shared rooms. H1 is for first-year students, H2 for senior students.",
      hours: "Gate closes at 10:30 PM (curfew) | 24-hour security",
      contact: "+91-98765-00006 | hostel.boys@campus.edu",
      amenities: ["Room Wi-Fi", "Common Room", "TV Room", "Laundry", "Canteen", "ATM Nearby", "24-hr Security", "Indoor Games"],
      location: "West Campus, behind the Cafeteria",
      directions: [
        "Enter through the Main Gate",
        "Take the left road (Campus Drive West)",
        "Pass the Main Cafeteria on your right",
        "Continue for another 100 metres",
        "H1 and H2 blocks are clearly marked – you'll see the block numbers at each entrance"
      ],
      nearbyBuildings: ["Cafeteria", "Library", "Parking West"],
      distanceFromGate: "6-minute walk",
      mapId: "hostel-boys"
    },
    hostelGirls: {
      id: "hostelGirls",
      name: "Girls' Hostel (H3 & H4)",
      emoji: "🏠",
      category: "housing",
      block: "H3 & H4",
      floor: "G+5",
      description: "Girls' Hostel H3 and H4 provide secure accommodation for approximately 700 students. The hostel has dedicated wardens and 24-hour security with CCTV surveillance.",
      hours: "Gate closes at 9:30 PM | 24-hour security",
      contact: "+91-98765-00007 | hostel.girls@campus.edu",
      amenities: ["Room Wi-Fi", "Common Room", "TV Room", "Laundry", "In-house Mess", "24-hr Security", "CCTV", "Indoor Games"],
      location: "South-East Campus, near the Sports Complex",
      directions: [
        "Enter through the Main Gate",
        "Take the road to the right then go South",
        "Pass the Admin Block",
        "Continue for 300 metres past the East Gate road junction",
        "H3 and H4 are the residential blocks on your right with the security cabin"
      ],
      nearbyBuildings: ["Sports Complex", "Medical Centre", "Swimming Pool"],
      distanceFromGate: "9-minute walk",
      mapId: "hostel-girls"
    },
    scienceBlock: {
      id: "scienceBlock",
      name: "Science Block",
      emoji: "🔬",
      category: "academic",
      block: "Block C",
      floor: "G+4",
      description: "Block C houses the Physics, Chemistry, and Biology departments with state-of-the-art research laboratories, a spectroscopy lab, and a rooftop observatory.",
      hours: "Monday–Saturday: 8:30 AM – 6:00 PM",
      contact: "+91-98765-00008 | science@campus.edu",
      amenities: ["Physics Lab", "Chemistry Lab", "Bio Lab", "Research Lab", "Observatory", "Seminar Hall"],
      location: "North-East Wing, Block C",
      directions: [
        "Enter through the Main Gate",
        "Walk straight on University Avenue",
        "Turn right after the Admin Block",
        "Block C (Science) is the building with the dome on top (the Observatory)",
        "Entrance is on the East side of the building"
      ],
      nearbyBuildings: ["Admin Block", "Mech/EE Block", "CS Department"],
      distanceFromGate: "8-minute walk",
      mapId: "science"
    },
    mechBlock: {
      id: "mechBlock",
      name: "Mechanical & Electrical Engineering",
      emoji: "⚙️",
      category: "academic",
      block: "Block D",
      floor: "G+3",
      description: "Block D houses the Mechanical and Electrical Engineering departments with well-equipped workshops, a robotics lab, embedded systems lab, and a innovation hub.",
      hours: "Monday–Saturday: 8:30 AM – 6:00 PM (Workshop by appointment)",
      contact: "+91-98765-00009 | mech@campus.edu",
      amenities: ["Mechanical Workshop", "Electrical Lab", "Robotics Lab", "Embedded Systems Lab", "Innovation Hub", "CAD Lab"],
      location: "East Wing, Block D",
      directions: [
        "Enter through the Main Gate",
        "Turn right at the first junction",
        "Walk along University Avenue East for 400 metres",
        "Block D is before the Medical Centre – it has large workshop doors on the ground floor",
        "Main entrance is on the north side of Block D"
      ],
      nearbyBuildings: ["Science Block", "Medical Centre", "East Gate"],
      distanceFromGate: "9-minute walk",
      mapId: "mech"
    },
    atm: {
      id: "atm",
      name: "ATM / Bank Branch",
      emoji: "🏧",
      category: "facilities",
      block: "Central Campus",
      floor: "Ground Floor",
      description: "The campus ATM is a State Bank of India (SBI) branch with two ATM machines, a cash deposit machine, and a small banking counter for student accounts.",
      hours: "ATM: 24/7 | Bank Counter: Monday–Friday 10 AM – 3 PM",
      contact: "+91-98765-00010",
      amenities: ["SBI ATM (2 machines)", "Cash Deposit", "Banking Counter", "UPI/Online Help Desk"],
      location: "Central Campus, between Admin Block and Science Block",
      directions: [
        "From the Main Gate, walk straight on University Avenue",
        "It is located between the Admin Block and the Science Block",
        "Look for the SBI logo and the blue ATM kiosk",
        "It's accessible from both the north and south side of the central path"
      ],
      nearbyBuildings: ["Admin Block", "Library", "Science Block"],
      distanceFromGate: "5-minute walk",
      mapId: "atm"
    },
    swimmingPool: {
      id: "swimmingPool",
      name: "Swimming Pool",
      emoji: "🏊",
      category: "sports",
      block: "South Campus",
      floor: "Ground Level, Open-Air",
      description: "The Olympic-size swimming pool (50m) is open to all students and staff. Trained coaches are available for beginners and competitive swimmers. Separate timings for boys and girls.",
      hours: "Daily: 6:00 AM – 1:00 PM & 4:00 PM – 8:00 PM",
      contact: "+91-98765-00012 | sports@campus.edu",
      amenities: ["50m Olympic Pool", "Changing Rooms", "Trained Coaches", "Lockers", "First Aid"],
      location: "South Campus, adjacent to Sports Complex",
      directions: [
        "Enter through the Main Gate",
        "Follow Campus Drive South",
        "Pass by the Girls' Hostel",
        "The swimming pool is on your left, just before the Sports Complex",
        "Look for the 🏊 signboard and the aqua-coloured tiled area"
      ],
      nearbyBuildings: ["Sports Complex", "Girls' Hostel", "Parking South"],
      distanceFromGate: "11-minute walk",
      mapId: "swimming"
    },
    parking: {
      id: "parking",
      name: "Parking Areas",
      emoji: "🚗",
      category: "facilities",
      block: "North & South",
      floor: "Open Ground",
      description: "Campus has two main parking areas – Parking North (near Library) and Parking South (near Sports Complex). Both allow two-wheelers and four-wheelers with designated zones.",
      hours: "Open daily 6:00 AM – 11:00 PM",
      contact: "Security Office: +91-98765-00013",
      amenities: ["2-Wheeler Zone", "4-Wheeler Zone", "Security Guard", "Camera Surveillance", "Visitor Passes available"],
      location: "Parking North: beside Library | Parking South: beside Sports Complex",
      directions: [
        "For Parking North: Enter through Main Gate, take the first left turn, and the parking lot is on your left",
        "For Parking South: Enter through Main Gate, take Campus Drive South straight to the end, parking is on the right before the Sports Complex",
        "Visitor passes can be obtained at the Main Gate security cabin"
      ],
      nearbyBuildings: ["Library (North)", "Sports Complex (South)"],
      distanceFromGate: "3-minute walk (North) / 12-minute walk (South)",
      mapId: "parking-n"
    },
    mainGate: {
      id: "mainGate",
      name: "Main Gate",
      emoji: "🚪",
      category: "facilities",
      block: "South End",
      floor: "Ground Level",
      description: "The Main Gate is the primary entry and exit point for all visitors, students, and faculty. The security cabin handles visitor passes, lost & found, and emergency contacts.",
      hours: "Open 24/7 | Security present at all times",
      contact: "Security: +91-98765-00000",
      amenities: ["Security Cabin", "Visitor Passes", "Lost & Found", "Information Board", "First Aid Kit", "CCTV"],
      location: "South Campus Boundary",
      directions: ["The Main Gate is the starting point for all campus navigation."],
      nearbyBuildings: ["Admin Block (straight ahead)", "Cafeteria (left)", "Parking North (right)"],
      distanceFromGate: "0 minutes",
      mapId: "gate"
    }
  }
};

// ===== INTENT PATTERNS =====
const intents = [
  {
    patterns: ["library", "books", "read", "borrow", "study room", "reading room", "digital resources", "e-journal", "reference"],
    location: "library",
    extraMsg: null
  },
  {
    patterns: ["cafeteria", "food", "eat", "lunch", "breakfast", "dinner", "canteen", "mess", "restaurant", "snack", "coffee"],
    location: "cafeteria",
    extraMsg: "The cafeteria serves multiple cuisines. There's also a Nescafé corner on the first floor! ☕"
  },
  {
    patterns: ["admin", "administration", "principal", "office", "registrar", "admission", "document", "finance", "hr"],
    location: "admin",
    extraMsg: "Remember to carry your student ID for quicker service at the Admin Block."
  },
  {
    patterns: ["computer science", "cs", "it department", "coding", "computer lab", "programming", "software", "cs department"],
    location: "csBlock",
    extraMsg: "The AI/ML Lab in the CS Department is open for student projects – check with your faculty advisor!"
  },
  {
    patterns: ["sports", "football", "cricket", "basketball", "badminton", "gym", "gymnasium", "fitness", "workout", "sports complex"],
    location: "sportsComplex",
    extraMsg: "The gym opens at 6 AM – perfect for an early morning workout! 💪"
  },
  {
    patterns: ["medical", "doctor", "nurse", "hospital", "health", "clinic", "ambulance", "sick", "pharmacy", "dental", "medicine"],
    location: "medical",
    extraMsg: "For emergencies, call +91-98765-00911 directly. The Medical Centre is available 24/7!  🚨"
  },
  {
    patterns: ["hostel", "dormitory", "residence", "boys hostel", "boys' hostel", "h1", "h2", "accommodation boys"],
    location: "hostelBoys",
    extraMsg: null
  },
  {
    patterns: ["girls hostel", "girls' hostel", "ladies hostel", "h3", "h4", "women hostel", "girls accommodation"],
    location: "hostelGirls",
    extraMsg: null
  },
  {
    patterns: ["science", "physics", "chemistry", "biology", "lab", "laboratory", "science block", "observatory"],
    location: "scienceBlock",
    extraMsg: "The rooftop observatory in Block C has telescope viewing sessions every Friday evening!"
  },
  {
    patterns: ["mechanical", "mech", "electrical", "ee", "engineering department", "workshop", "robotics"],
    location: "mechBlock",
    extraMsg: "The Robotics Lab in Block D hosts inter-college competitions – check the notice board!"
  },
  {
    patterns: ["atm", "bank", "cash", "money", "sbi", "withdraw"],
    location: "atm",
    extraMsg: "The SBI ATM is available 24/7! The banking counter opens on weekdays."
  },
  {
    patterns: ["swimming", "pool", "swim", "aquatics"],
    location: "swimmingPool",
    extraMsg: "Professional coaching is available for INR 500/month. Enquire at the pool registration desk."
  },
  {
    patterns: ["parking", "park", "car park", "bike park", "two-wheeler", "four-wheeler", "vehicle"],
    location: "parking",
    extraMsg: "Visitor passes for parking can be obtained at the Main Gate security cabin."
  },
  {
    patterns: ["gate", "entrance", "entry", "exit", "main gate", "security"],
    location: "mainGate",
    extraMsg: "All visitors must register at the Main Gate before entering campus."
  }
];

// ===== FALLBACK RESPONSES =====
const fallbackResponses = [
  "I'm sorry, I didn't quite understand that. Could you ask about a specific building, department, or facility? For example: *'Where is the library?'* or *'How do I reach the cafeteria?'*",
  "I can help you navigate the campus! Try asking about buildings like the Library, Admin Block, CS Department, Sports Complex, Cafeteria, Hostel, or Medical Centre.",
  "Hmm, I'm not sure about that. You can ask me things like: *'Where is the ATM?'*, *'How do I reach the swimming pool?'*, or *'What are the library hours?'*",
  "I specialise in campus navigation! Could you rephrase? Try: *'Where is [building/department]?'* or *'How do I get to [place]?'*"
];

// ===== DIRECTORY DATA =====
const directoryItems = Object.values(campusData.locations);

// ===== STATE =====
let recentQueries = [];
let fallbackIndex = 0;
let typingTimer = null;

// ===== DOM ELEMENTS =====
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-chat-btn');
const voiceBtn = document.getElementById('voice-btn');
const recentList = document.getElementById('recent-list');
const infoPanelBody = document.getElementById('info-panel-body');
const toast = document.getElementById('toast');

// ===== VIEW SWITCHING =====
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`view-${view}`).classList.add('active');
  });
});

// ===== WELCOME MESSAGE =====
function showWelcome() {
  const welcomeHtml = `
    <div class="welcome-msg">
      <div class="welcome-icon">🏫</div>
      <div class="welcome-title">Welcome to CampusGuide AI!</div>
      <p class="welcome-sub">
        I'm your smart campus navigation assistant. I can help you find any building, department, or facility on campus – with step-by-step directions, hours, and more.
      </p>
      <div class="welcome-features">
        <span class="feature-tag">📍 Find Locations</span>
        <span class="feature-tag">🗺️ Step-by-Step Directions</span>
        <span class="feature-tag">⏰ Opening Hours</span>
        <span class="feature-tag">📞 Contact Info</span>
        <span class="feature-tag">🏢 15+ Locations</span>
      </div>
    </div>
  `;
  appendBotMessage(welcomeHtml, false);

  setTimeout(() => {
    appendBotMessage("Try asking: <em>\"Where is the library?\"</em> or <em>\"How do I get to the cafeteria?\"</em> 😊", false);
  }, 1000);
}

// ===== CURRENT TIME FOR MESSAGES =====
function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ===== APPEND BOT MESSAGE =====
function appendBotMessage(html, withAvatar = true) {
  const wrap = document.createElement('div');
  wrap.className = 'msg-wrap';

  const avatarHtml = withAvatar ? `<div class="msg-avatar bot-avatar-msg">🤖</div>` : `<div style="width:36px;flex-shrink:0;"></div>`;

  wrap.innerHTML = `
    ${avatarHtml}
    <div class="msg-bubble bot-bubble">
      ${html}
      <span class="msg-time">${getTime()}</span>
    </div>
  `;

  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return wrap;
}

// ===== APPEND USER MESSAGE =====
function appendUserMessage(text) {
  const wrap = document.createElement('div');
  wrap.className = 'msg-wrap user-wrap';
  wrap.innerHTML = `
    <div class="msg-avatar user-avatar-msg">👤</div>
    <div class="msg-bubble user-bubble">
      ${escapeHtml(text)}
      <span class="msg-time">${getTime()}</span>
    </div>
  `;
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ===== SHOW TYPING INDICATOR =====
function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'msg-wrap typing-wrap';
  typing.id = 'typing-indicator';
  typing.innerHTML = `
    <div class="msg-avatar bot-avatar-msg">🤖</div>
    <div class="typing-bubble">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ===== REMOVE TYPING INDICATOR =====
function removeTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

// ===== ESCAPE HTML =====
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// ===== BUILD LOCATION RESPONSE =====
function buildLocationResponse(location, extraMsg) {
  const loc = campusData.locations[location];
  if (!loc) return null;

  const directionsHtml = loc.directions.map((step, i) => `
    <div class="step-item">
      <span class="step-num">${i + 1}</span>
      <span class="step-text">${step}</span>
    </div>
  `).join('');

  const mainMsg = `
    ${extraMsg ? `<p>${extraMsg}</p>` : ''}
    <div class="location-card">
      <div class="location-card-title">${loc.emoji} ${loc.name}</div>
      <div class="location-card-detail"><span class="detail-icon">📍</span><span>${loc.location}</span></div>
      <div class="location-card-detail"><span class="detail-icon">🏢</span><span>${loc.block} | ${loc.floor}</span></div>
      <div class="location-card-detail"><span class="detail-icon">⏰</span><span>${loc.hours}</span></div>
      <div class="location-card-detail"><span class="detail-icon">📞</span><span>${loc.contact}</span></div>
      <div class="location-card-detail"><span class="detail-icon">🚶</span><span>${loc.distanceFromGate} from Main Gate</span></div>
    </div>
    <div class="directions-steps">
      <span class="steps-title">🗺️ Directions from Main Gate:</span>
      ${directionsHtml}
    </div>
  `;

  return { mainMsg, loc };
}

// ===== UPDATE INFO PANEL =====
function updateInfoPanel(loc) {
  const categoryClass = `badge-${loc.category}`;
  const categoryLabel = loc.category.charAt(0).toUpperCase() + loc.category.slice(1);

  const amenitiesHtml = loc.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('');
  const nearbyHtml = loc.nearbyBuildings.map(b => `<span class="amenity-tag">📍 ${b}</span>`).join('');

  infoPanelBody.innerHTML = `
    <div class="info-location-card">
      <span class="info-card-badge ${categoryClass}">${loc.emoji} ${categoryLabel}</span>
      <div class="info-card-name">${loc.name}</div>
      <div class="info-card-desc">${loc.description}</div>

      <div class="info-details-list">
        <div class="info-detail-row">
          <span class="info-detail-icon">📍</span>
          <div>
            <div class="info-detail-label">Location</div>
            <div class="info-detail-val">${loc.location}</div>
          </div>
        </div>
        <div class="info-detail-row">
          <span class="info-detail-icon">⏰</span>
          <div>
            <div class="info-detail-label">Hours</div>
            <div class="info-detail-val">${loc.hours}</div>
          </div>
        </div>
        <div class="info-detail-row">
          <span class="info-detail-icon">📞</span>
          <div>
            <div class="info-detail-label">Contact</div>
            <div class="info-detail-val">${loc.contact}</div>
          </div>
        </div>
        <div class="info-detail-row">
          <span class="info-detail-icon">🚶</span>
          <div>
            <div class="info-detail-label">Distance from Gate</div>
            <div class="info-detail-val">${loc.distanceFromGate}</div>
          </div>
        </div>
      </div>

      <div class="info-detail-label" style="margin-bottom:8px;">✨ Amenities:</div>
      <div class="info-amenities">${amenitiesHtml}</div>

      <div class="info-detail-label" style="margin-top:14px;margin-bottom:8px;">🏘️ Nearby:</div>
      <div class="info-amenities">${nearbyHtml}</div>

      <button class="directions-btn" onclick="askDirections('${loc.id}')">🗺️ Get Directions in Chat</button>
    </div>
  `;
}

function askDirections(id) {
  chatInput.value = `How do I get to the ${campusData.locations[id].name}?`;
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-chat').classList.add('active');
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-chat').classList.add('active');
  handleSend();
}

// ===== ADD TO RECENT QUERIES =====
function addRecentQuery(query) {
  recentQueries = recentQueries.filter(q => q !== query);
  recentQueries.unshift(query);
  if (recentQueries.length > 5) recentQueries.pop();

  recentList.innerHTML = recentQueries.map(q => `
    <div class="recent-item" onclick="submitQuery('${escapeHtml(q)}')" title="${escapeHtml(q)}">
      🔍 ${escapeHtml(q.length > 30 ? q.substring(0, 30) + '…' : q)}
    </div>
  `).join('');
}

// ===== PROCESS USER QUERY =====
function processQuery(query) {
  const lower = query.toLowerCase().trim();

  // Hours specific check
  if (lower.includes('hour') || lower.includes('open') || lower.includes('close') || lower.includes('time')) {
    for (const intent of intents) {
      if (intent.patterns.some(p => lower.includes(p))) {
        const loc = campusData.locations[intent.location];
        return {
          type: 'hours',
          text: `Here are the opening hours for **${loc.emoji} ${loc.name}**:<br><br><div class="location-card"><div class="location-card-title">⏰ Operating Hours</div><div class="location-card-detail"><span class="detail-icon">🕐</span><span>${loc.hours}</span></div><div class="location-card-detail"><span class="detail-icon">📞</span><span>${loc.contact}</span></div></div>`,
          loc
        };
      }
    }
  }

  // Location/direction intent
  for (const intent of intents) {
    if (intent.patterns.some(p => lower.includes(p))) {
      const result = buildLocationResponse(intent.location, intent.extraMsg);
      return { type: 'location', text: result.mainMsg, loc: result.loc };
    }
  }

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|hola|howdy)/i.test(lower)) {
    return { type: 'greeting', text: "Hello! 👋 Welcome to CampusGuide AI! How can I help you navigate the campus today? You can ask me about any building, department, or facility." };
  }

  if (/thank|thanks|thank you|thx/i.test(lower)) {
    return { type: 'thanks', text: "You're welcome! 😊 Happy to help you navigate the campus. Is there anything else you'd like to find?" };
  }

  if (/who are you|what are you|your name|introduce/i.test(lower)) {
    return { type: 'self', text: "I'm **CampusGuide AI** 🤖 – your intelligent campus navigation assistant! I can help you find any building, department, lab, hostel, or facility on campus with accurate directions and details. Just ask me where to go!" };
  }

  if (/help|what can you do|commands|features/i.test(lower)) {
    return {
      type: 'help', text: `I can help you with:<br><br>
      • 📍 <strong>Find locations</strong>: Library, Cafeteria, Admin Block, Hostels, etc.<br>
      • 🗺️ <strong>Step-by-step directions</strong> from the Main Gate<br>
      • ⏰ <strong>Operating hours</strong> for any facility<br>
      • 📞 <strong>Contact information</strong><br>
      • 🏢 <strong>Amenities</strong> available at each location<br>
      • 🏘️ <strong>What's nearby</strong> a location<br><br>
      Try: <em>"Where is the library?"</em> or <em>"How do I get to the sports complex?"</em>`
    };
  }

  if (/all building|list|what building|departments|facilities/i.test(lower)) {
    const list = Object.values(campusData.locations).map(l => `${l.emoji} ${l.name}`).join(' &bull; ');
    return { type: 'list', text: `Here are all the campus locations I know about:<br><br><div class="location-card"><div class="location-card-title">🏫 Campus Locations</div><p style="font-size:0.82rem;color:#8ba0b8;line-height:2">${list}</p></div>You can ask me about any of these!` };
  }

  // Fallback
  const resp = fallbackResponses[fallbackIndex % fallbackResponses.length];
  fallbackIndex++;
  return { type: 'fallback', text: resp };
}

// ===== HANDLE SEND =====
function handleSend() {
  const query = chatInput.value.trim();
  if (!query) return;

  appendUserMessage(query);
  chatInput.value = '';
  addRecentQuery(query);

  // Show typing
  showTyping();

  // Simulate AI processing delay
  const delay = 800 + Math.random() * 800;

  setTimeout(() => {
    removeTyping();
    const result = processQuery(query);

    if (result.type === 'location') {
      appendBotMessage(result.text);
      if (result.loc) updateInfoPanel(result.loc);
    } else {
      appendBotMessage(result.text);
    }
  }, delay);
}

// ===== SUBMIT QUERY PROGRAMMATICALLY =====
function submitQuery(query) {
  chatInput.value = query;
  handleSend();
}

// ===== EVENT LISTENERS =====
sendBtn.addEventListener('click', handleSend);

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

clearBtn.addEventListener('click', () => {
  chatMessages.innerHTML = '';
  recentQueries = [];
  recentList.innerHTML = '<p class="no-recent">No recent searches yet.</p>';
  infoPanelBody.innerHTML = `
    <div class="info-placeholder">
      <div class="info-placeholder-icon">🏫</div>
      <p>Ask the chatbot about any campus location to see detailed information here.</p>
    </div>
  `;
  showWelcome();
  showToast('Chat cleared! 🗑️');
});

// Quick links and suggestions
document.getElementById('quick-links').addEventListener('click', (e) => {
  const btn = e.target.closest('.quick-btn');
  if (btn) submitQuery(btn.dataset.query);
});

document.getElementById('suggestions-row').addEventListener('click', (e) => {
  const chip = e.target.closest('.suggestion-chip');
  if (chip) submitQuery(chip.dataset.query);
});

// ===== VOICE INPUT =====
let recognition = null;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    chatInput.value = transcript;
    voiceBtn.classList.remove('recording');
    showToast('🎙️ Voice captured: "' + transcript + '"');
  };

  recognition.onerror = () => {
    voiceBtn.classList.remove('recording');
    showToast('Voice recognition failed. Please type your query.');
  };

  recognition.onend = () => voiceBtn.classList.remove('recording');
}

voiceBtn.addEventListener('click', () => {
  if (!recognition) {
    showToast('Voice input not supported in this browser.');
    return;
  }
  voiceBtn.classList.add('recording');
  recognition.start();
  showToast('🎙️ Listening… speak now!');
});

// ===== TOAST NOTIFICATION =====
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== INTERACTIVE MAP =====
function initMap() {
  const svg = document.getElementById('campus-map-svg');
  const tooltip = document.getElementById('map-tooltip');
  const buildings = svg.querySelectorAll('.map-building');
  const filters = document.querySelectorAll('.map-filter');
  const mapSearch = document.getElementById('map-search');

  const buildingNames = {
    'library': { name: 'Central Library', category: 'academic', desc: 'Books, study rooms, digital resources' },
    'cs-dept': { name: 'CS Department', category: 'academic', desc: 'Computer labs, AI/ML research' },
    'admin': { name: 'Admin Block', category: 'academic', desc: 'Principal, registrar, admissions' },
    'science': { name: 'Science Block', category: 'academic', desc: 'Physics, Chemistry, Biology labs' },
    'mech': { name: 'Mech/EE Block', category: 'academic', desc: 'Engineering workshops, robotics' },
    'cafeteria': { name: 'Main Cafeteria', category: 'facilities', desc: 'Multi-cuisine food & coffee' },
    'medical': { name: 'Medical Centre', category: 'facilities', desc: '24/7 emergency & OPD' },
    'atm': { name: 'ATM / Bank', category: 'facilities', desc: 'SBI ATM available 24/7' },
    'hostel-boys': { name: "Boys' Hostel", category: 'housing', desc: 'H1 & H2, 800 students' },
    'hostel-girls': { name: "Girls' Hostel", category: 'housing', desc: 'H3 & H4, 700 students' },
    'sports': { name: 'Sports Complex', category: 'sports', desc: 'Football, gym, basketball' },
    'swimming': { name: 'Swimming Pool', category: 'sports', desc: '50m Olympic pool' },
    'parking-n': { name: 'Parking North', category: 'facilities', desc: 'Near Library' },
    'parking-s': { name: 'Parking South', category: 'facilities', desc: 'Near Sports Complex' },
    'gate': { name: 'Main Gate', category: 'facilities', desc: '24/7, visitor passes here' }
  };

  buildings.forEach(building => {
    const id = building.dataset.id;
    const info = buildingNames[id];
    if (!info) return;

    building.addEventListener('mouseenter', (e) => {
      const rect = svg.getBoundingClientRect();
      const bRect = building.getBoundingClientRect();
      const x = bRect.left - rect.left + bRect.width / 2;
      const y = bRect.top - rect.top - 10;

      tooltip.style.display = 'block';
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
      tooltip.style.transform = 'translate(-50%, -100%)';
      tooltip.innerHTML = `<strong>${info.name}</strong><br><span style="color:#8ba0b8;font-size:0.72rem">${info.desc}</span>`;
    });

    building.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });

    building.addEventListener('click', () => {
      // Map building id to location key
      const locationMap = {
        'library': 'library', 'cs-dept': 'csBlock', 'admin': 'admin', 'science': 'scienceBlock',
        'mech': 'mechBlock', 'cafeteria': 'cafeteria', 'medical': 'medical', 'atm': 'atm',
        'hostel-boys': 'hostelBoys', 'hostel-girls': 'hostelGirls', 'sports': 'sportsComplex',
        'swimming': 'swimmingPool', 'parking-n': 'parking', 'parking-s': 'parking', 'gate': 'mainGate'
      };
      const locKey = locationMap[id];
      if (locKey && campusData.locations[locKey]) {
        updateInfoPanel(campusData.locations[locKey]);
        // Switch to chat and ask about location
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('nav-chat').classList.add('active');
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById('view-chat').classList.add('active');
        submitQuery(`Tell me about the ${info.name}`);
      }
    });
  });

  // Filter
  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      const cat = filter.dataset.filter;

      buildings.forEach(b => {
        if (cat === 'all' || b.dataset.category === cat) {
          b.classList.remove('dimmed');
        } else {
          b.classList.add('dimmed');
        }
      });
    });
  });

  // Map search
  mapSearch.addEventListener('input', () => {
    const q = mapSearch.value.toLowerCase();
    buildings.forEach(b => {
      const id = b.dataset.id;
      const info = buildingNames[id];
      if (!q || !info) {
        b.classList.remove('dimmed');
        return;
      }
      const matches = info.name.toLowerCase().includes(q) || info.desc.toLowerCase().includes(q);
      b.classList.toggle('dimmed', !matches);
    });
  });
}

// ===== DIRECTORY =====
function initDirectory() {
  const grid = document.getElementById('directory-grid');
  const search = document.getElementById('dir-search');

  function renderDirectory(filter = '') {
    const items = directoryItems.filter(item =>
      !filter ||
      item.name.toLowerCase().includes(filter) ||
      item.description.toLowerCase().includes(filter) ||
      item.category.toLowerCase().includes(filter) ||
      (item.amenities && item.amenities.some(a => a.toLowerCase().includes(filter)))
    );

    const colorMap = {
      academic: { bg: 'rgba(79,172,254,0.12)', border: 'rgba(79,172,254,0.25)', color: '#4facfe' },
      facilities: { bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)', color: '#f59e0b' },
      housing: { bg: 'rgba(34,211,160,0.12)', border: 'rgba(34,211,160,0.25)', color: '#22d3a0' },
      sports: { bg: 'rgba(128,255,64,0.12)', border: 'rgba(128,255,64,0.25)', color: '#80ff40' }
    };

    grid.innerHTML = items.map(item => {
      const c = colorMap[item.category] || colorMap.academic;
      return `
        <div class="dir-card" onclick="openDirCard('${item.id}')">
          <div class="dir-card-header">
            <div class="dir-card-icon" style="background:${c.bg};border:1px solid ${c.border};color:${c.color}">
              ${item.emoji}
            </div>
            <div>
              <div class="dir-card-name">${item.name}</div>
              <div class="dir-card-block">${item.block} | ${item.category.toUpperCase()}</div>
            </div>
          </div>
          <div class="dir-card-desc">${item.description}</div>
          <div class="dir-card-meta">
            <span class="dir-meta-item">⏰ <span style="margin-left:3px;">${item.hours.split('|')[0].trim().substring(0, 35)}…</span></span>
            <span class="dir-meta-item">🚶 ${item.distanceFromGate}</span>
          </div>
        </div>
      `;
    }).join('');

    if (!items.length) {
      grid.innerHTML = `<div style="color:#8ba0b8;padding:20px;font-size:0.9rem;grid-column:1/-1">No results found for "${filter}"</div>`;
    }
  }

  search.addEventListener('input', () => renderDirectory(search.value.toLowerCase()));
  renderDirectory();
}

function openDirCard(id) {
  const loc = campusData.locations[id];
  if (!loc) return;

  // Switch to chat and query
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-chat').classList.add('active');
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-chat').classList.add('active');
  submitQuery(`Tell me about the ${loc.name}`);
}

// ===== PARTICLE BACKGROUND =====
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  const particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? '#4facfe' : '#a855f7'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    // Draw connections
    ctx.globalAlpha = 0.03;
    ctx.strokeStyle = '#4facfe';
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  draw();
}

// ===== SCROLL HEADER EFFECT =====
window.addEventListener('scroll', () => {
  const header = document.getElementById('main-header');
  if (window.scrollY > 10) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  showWelcome();
  initMap();
  initDirectory();
});

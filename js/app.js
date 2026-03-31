// ==================== IEEE TEMS MAIN APPLICATION ====================
// This version reads ALL data from Firebase Firestore

let eventsData = [];
let branchesData = [];
let resourcesData = [];
let execomData = [];
let pastExecomData = [];
let agmReportsData = [];
let updatesData = [];
let notificationsData = [];

// ==================== LOAD DATA FROM FIREBASE ====================
async function loadDataFromFirebase() {
    try {
        // Load Events
        const eventsSnap = await db.collection('events').get();
        if (!eventsSnap.empty) {
            eventsData = eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            console.log("No events in Firebase, using empty array");
            eventsData = [];
        }

        // Load Student Branches
        const branchesSnap = await db.collection('studentBranches').get();
        if (!branchesSnap.empty) {
            branchesData = branchesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            branchesData = [];
        }

        // Load Resources
        const resourcesSnap = await db.collection('resources').get();
        if (!resourcesSnap.empty) {
            resourcesData = resourcesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            resourcesData = [];
        }

        // Load Execom
        const execomSnap = await db.collection('execom').orderBy('order', 'asc').get();
        if (!execomSnap.empty) {
            execomData = execomSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            execomData = [];
        }

        // Load Past Execom
        const pastExecomSnap = await db.collection('pastExecom').orderBy('year', 'desc').get();
        if (!pastExecomSnap.empty) {
            pastExecomData = pastExecomSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            pastExecomData = [];
        }

        // Load AGM Reports
        const agmSnap = await db.collection('agmReports').orderBy('year', 'desc').get();
        if (!agmSnap.empty) {
            agmReportsData = agmSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            agmReportsData = [];
        }

        // Load Live Updates
        const updatesSnap = await db.collection('liveUpdates').get();
        if (!updatesSnap.empty) {
            updatesData = updatesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            updatesData = [
                { text: "🎉 Welcome to IEEE TEMS Bangalore", icon: "fa-trophy" },
                { text: "📢 Check out our upcoming events", icon: "fa-calendar" }
            ];
        }

        // Load Notifications
        const notificationsSnap = await db.collection('notifications').orderBy('timestamp', 'desc').limit(20).get();
        if (!notificationsSnap.empty) {
            notificationsData = notificationsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            notificationsData = [
                { id: "1", title: "Welcome!", message: "Welcome to IEEE TEMS Bangalore", type: "announcement", timestamp: new Date().toISOString(), read: false, icon: "fa-bell" }
            ];
        }

        console.log("Data loaded from Firebase:", { events: eventsData.length, branches: branchesData.length });

    } catch (error) {
        console.error("Error loading from Firebase:", error);
    }
}

// ==================== PAGE NAVIGATION ====================
function initPageNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const pages = document.querySelectorAll('.page-section');

    function showPage(pageId) {
        pages.forEach(page => page.classList.remove('active-page'));
        const activePage = document.getElementById('page-' + pageId);
        if (activePage) activePage.classList.add('active-page');

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) link.classList.add('active');
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var pageId = this.getAttribute('data-page');
            if (pageId) showPage(pageId);
        });
    });

    document.querySelectorAll('.page-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var pageId = this.getAttribute('data-page');
            if (pageId) showPage(pageId);
        });
    });
}

// ==================== DARK MODE ====================
function initDarkMode() {
    var darkToggle = document.getElementById('darkModeIcon');
    var savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (darkToggle) darkToggle.classList.replace('fa-moon', 'fa-sun');
    }

    if (darkToggle) {
        darkToggle.addEventListener('click', function () {
            var currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                this.classList.replace('fa-sun', 'fa-moon');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                this.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }
}

// ==================== LIVE TICKER ====================
function initTicker() {
    var tickerElement = document.getElementById('liveTicker');
    if (!tickerElement || updatesData.length === 0) return;

    var tickerHTML = '';
    for (var i = 0; i < 2; i++) {
        for (var j = 0; j < updatesData.length; j++) {
            var update = updatesData[j];
            tickerHTML += '<span><i class="fas ' + update.icon + '"></i> ' + update.text + '</span>';
        }
    }
    tickerElement.innerHTML = tickerHTML;
}

// ==================== HERO SLIDER ====================
function initHeroSlider() {
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.getElementById('prevSlide');
    var nextBtn = document.getElementById('nextSlide');
    if (!slides.length) return;

    var currentSlide = 0;

    function showSlide(index) {
        for (var i = 0; i < slides.length; i++) {
            slides[i].classList.toggle('active', i === index);
        }
    }

    function nextSlideFunc() { currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }
    function prevSlideFunc() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; showSlide(currentSlide); }

    if (prevBtn) prevBtn.addEventListener('click', prevSlideFunc);
    if (nextBtn) nextBtn.addEventListener('click', nextSlideFunc);
    setInterval(nextSlideFunc, 5000);
}

// ==================== ANIMATED COUNTER ====================
function initCounter() {
    var counters = document.querySelectorAll('[data-target]');
    var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                var counter = entries[i].target;
                var target = parseInt(counter.getAttribute('data-target'));
                var current = 0;
                var increment = target / 50;
                function updateCounter() {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }
                updateCounter();
                observer.unobserve(counter);
            }
        }
    }, { threshold: 0.5 });
    for (var i = 0; i < counters.length; i++) observer.observe(counters[i]);
}

// ==================== COUNTDOWN TIMER ====================
function updateCountdown(eventId, eventDate) {
    var timerElement = document.getElementById('countdown-' + eventId);
    if (!timerElement) return;
    var targetDate = new Date(eventDate).getTime();

    function updateTimer() {
        var now = new Date().getTime();
        var distance = targetDate - now;
        if (distance < 0) {
            timerElement.innerHTML = "✅ Event Completed";
            timerElement.style.background = "#10B981";
            timerElement.style.color = "white";
            return;
        }
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        timerElement.innerHTML = "⏰ " + days + "d " + hours + "h " + minutes + "m remaining";
    }
    updateTimer();
    setInterval(updateTimer, 60000);
}

// ==================== RENDER PREVIEW EVENTS ====================
function renderPreviewEvents() {
    var container = document.getElementById('previewEvents');
    if (!container) return;

    var upcomingEvents = eventsData.filter(function (e) { return e.status === 'upcoming'; }).slice(0, 3);
    if (upcomingEvents.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No upcoming events at the moment.</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < upcomingEvents.length; i++) {
        var event = upcomingEvents[i];
        var formattedDate = new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        var shortDesc = event.description ? (event.description.substring(0, 100) + (event.description.length > 100 ? '...' : '')) : '';

        html += '<div class="event-card"><div class="event-image" style="background-image: url(\'' + (event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87') + '\')"><span class="event-badge">' + (event.category || 'Event') + '</span></div>';
        html += '<div class="event-content"><h3 class="event-title">' + (event.title || 'Event') + '</h3>';
        html += '<div class="event-date"><i class="fas fa-calendar-alt"></i> ' + formattedDate + '</div>';
        html += '<p class="event-description">' + shortDesc + '</p>';
        html += '<button class="btn-outline view-details-btn" data-id="' + event.id + '" style="padding: 8px 20px;">View Details</button>';
        html += '<div class="countdown-timer" id="countdown-' + event.id + '" data-date="' + event.date + '"></div></div></div>';
    }
    container.innerHTML = html;

    for (var i = 0; i < upcomingEvents.length; i++) updateCountdown(upcomingEvents[i].id, upcomingEvents[i].date);

    document.querySelectorAll('.view-details-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { showEventDetails(this.getAttribute('data-id')); });
    });
}

// ==================== RENDER ALL EVENTS ====================
function renderAllEvents() {
    var container = document.getElementById('allEventsGrid');
    if (!container) return;

    if (eventsData.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No events available.</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < eventsData.length; i++) {
        var event = eventsData[i];
        var formattedDate = new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        var shortDesc = event.description ? (event.description.substring(0, 120) + (event.description.length > 120 ? '...' : '')) : '';

        html += '<div class="event-card"><div class="event-image" style="background-image: url(\'' + (event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87') + '\')"><span class="event-badge">' + (event.category || 'Event') + '</span></div>';
        html += '<div class="event-content"><h3 class="event-title">' + (event.title || 'Event') + '</h3>';
        html += '<div class="event-date"><i class="fas fa-calendar-alt"></i> ' + formattedDate + '</div>';
        html += '<p class="event-description">' + shortDesc + '</p>';
        html += '<button class="btn-outline view-details-btn" data-id="' + event.id + '" style="padding: 8px 20px;">View Details</button>';
        if (event.status === 'upcoming') {
            html += '<div class="countdown-timer" id="countdown-' + event.id + '" data-date="' + event.date + '"></div>';
        } else {
            html += '<div class="countdown-timer" style="background: var(--gray-200);">Event Completed</div>';
        }
        html += '</div></div>';
    }
    container.innerHTML = html;

    for (var i = 0; i < eventsData.length; i++) {
        if (eventsData[i].status === 'upcoming') updateCountdown(eventsData[i].id, eventsData[i].date);
    }

    document.querySelectorAll('.view-details-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { showEventDetails(this.getAttribute('data-id')); });
    });
}

function showEventDetails(eventId) {
    var event = eventsData.find(function (e) { return e.id == eventId; });
    if (!event) return;
    var modal = document.getElementById('eventModal');
    var modalBody = document.getElementById('modalBody');
    if (modal && modalBody) {
        var formattedDate = new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        modalBody.innerHTML = '<h2>' + (event.title || 'Event') + '</h2>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-calendar"></i> Date:</strong> ' + formattedDate + '</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-clock"></i> Time:</strong> ' + (event.time || '10:00 AM - 5:00 PM') + '</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-map-marker-alt"></i> Location:</strong> ' + (event.location || 'IEEE Bangalore Section') + '</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-tag"></i> Category:</strong> ' + (event.category || 'Event') + '</p>';
        modalBody.innerHTML += '<p><strong>Description:</strong></p><p>' + (event.description || 'No description available.') + '</p>';
        modalBody.innerHTML += '<button class="btn-primary" style="margin-top: 20px;" onclick="window.closeModal()">Close</button>';
        modal.style.display = 'flex';
    }
}

// ==================== RENDER FEATURED BRANCHES ====================
function renderFeaturedBranches() {
    var container = document.getElementById('featuredBranches');
    if (!container) return;
    var featured = branchesData.slice(0, 3);
    if (featured.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No student branches available.</p>';
        return;
    }
    var html = '';
    for (var i = 0; i < featured.length; i++) {
        var branch = featured[i];
        html += '<div class="branch-card"><div class="event-image" style="background-image: url(\'' + (branch.image || 'https://images.unsplash.com/photo-1562774053-701939374585') + '\')"></div>';
        html += '<div class="branch-content"><h3 class="branch-title">' + (branch.name || 'Branch') + '</h3>';
        html += '<div class="branch-location"><i class="fas fa-map-marker-alt"></i> ' + (branch.city || 'N/A') + '</div>';
        html += '<div class="branch-stats"><span><i class="fas fa-users"></i> ' + (branch.members || 0) + ' Members</span></div>';
        html += '<button class="btn-outline view-branch-btn" data-id="' + branch.id + '" style="padding: 8px 20px;">View Details</button></div></div>';
    }
    container.innerHTML = html;
    document.querySelectorAll('.view-branch-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { showBranchDetails(this.getAttribute('data-id')); });
    });
}

function showBranchDetails(branchId) {
    var branch = branchesData.find(function (b) { return b.id == branchId; });
    if (!branch) return;
    var modal = document.getElementById('branchModal');
    var modalBody = document.getElementById('branchModalBody');
    if (modal && modalBody) {
        var activitiesHtml = '';
        if (branch.activities) {
            for (var i = 0; i < branch.activities.length; i++) {
                activitiesHtml += '<li><i class="fas fa-check-circle" style="color: var(--ieee-blue);"></i> ' + branch.activities[i] + '</li>';
            }
        }
        modalBody.innerHTML = '<h2>' + (branch.name || 'Branch') + '</h2>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-map-marker-alt"></i> Location:</strong> ' + (branch.city || 'N/A') + '</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-users"></i> Members:</strong> ' + (branch.members || 0) + '+ Active Members</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-user-tie"></i> Faculty Coordinator:</strong> ' + (branch.coordinator || 'N/A') + '</p>';
        modalBody.innerHTML += '<p><strong><i class="fas fa-envelope"></i> Contact:</strong> ' + (branch.contact || 'N/A') + '</p>';
        modalBody.innerHTML += '<h3 style="margin-top: 20px;">Activities</h3><ul>' + activitiesHtml + '</ul>';
        modalBody.innerHTML += '<button class="btn-primary" style="margin-top: 20px;" onclick="window.closeModal()">Close</button>';
        modal.style.display = 'flex';
    }
}

// ==================== RENDER ALL BRANCHES ====================
function renderAllBranches() {
    var container = document.getElementById('allBranchesGrid');
    if (!container) return;

    if (branchesData.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No student branches available.</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < branchesData.length; i++) {
        var branch = branchesData[i];
        html += '<div class="branch-card"><div class="event-image" style="background-image: url(\'' + (branch.image || 'https://images.unsplash.com/photo-1562774053-701939374585') + '\')"></div>';
        html += '<div class="branch-content"><h3 class="branch-title">' + (branch.name || 'Branch') + '</h3>';
        html += '<div class="branch-location"><i class="fas fa-map-marker-alt"></i> ' + (branch.city || 'N/A') + '</div>';
        html += '<div class="branch-stats"><span><i class="fas fa-users"></i> ' + (branch.members || 0) + ' Members</span></div>';
        html += '<button class="btn-outline view-branch-btn" data-id="' + branch.id + '" style="padding: 8px 20px;">View Details</button></div></div>';
    }
    container.innerHTML = html;

    document.querySelectorAll('.view-branch-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { showBranchDetails(this.getAttribute('data-id')); });
    });

    var totalBranches = document.getElementById('totalBranches');
    var totalMembers = document.getElementById('totalStudentMembers');
    if (totalBranches) totalBranches.textContent = branchesData.length;
    if (totalMembers) {
        var sum = 0;
        for (var i = 0; i < branchesData.length; i++) sum += (branchesData[i].members || 0);
        totalMembers.textContent = sum;
    }
}

// ==================== RENDER RESOURCES ====================
function renderAllResources() {
    var container = document.getElementById('allResourcesGrid');
    if (!container) return;

    if (resourcesData.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No resources available.</p>';
        return;
    }

    function getIcon(type) {
        if (type === 'pdf') return 'fa-file-pdf';
        if (type === 'video') return 'fa-video';
        if (type === 'blog') return 'fa-blog';
        return 'fa-file-alt';
    }

    var html = '';
    for (var i = 0; i < resourcesData.length; i++) {
        var resource = resourcesData[i];
        html += '<div class="resource-card"><div class="resource-content" style="padding: 24px;">';
        html += '<div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">';
        html += '<i class="fas ' + getIcon(resource.type) + '" style="font-size: 2rem; color: var(--ieee-blue);"></i>';
        html += '<span style="background: var(--gray-200); padding: 4px 12px; border-radius: 20px; font-size: 0.75rem;">' + (resource.type || 'resource').toUpperCase() + '</span></div>';
        html += '<h3 class="resource-title">' + (resource.title || 'Resource') + '</h3>';
        html += '<p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 12px;">' + (resource.description || '') + '</p>';
        html += '<p style="font-size: 0.75rem; color: var(--gray-600);"><i class="fas fa-user"></i> ' + (resource.author || 'IEEE TEMS') + '</p>';
        html += '<button class="link-btn view-resource-btn" data-id="' + resource.id + '" style="margin-top: 12px;">View Resource <i class="fas fa-arrow-right"></i></button>';
        html += '</div></div>';
    }
    container.innerHTML = html;
}

// ==================== RENDER EXECOM ====================
function renderExecomGrid() {
    var container = document.getElementById('execomGrid');
    if (!container) return;
    if (execomData.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No execom members available.</p>';
        return;
    }
    var html = '';
    for (var i = 0; i < execomData.length; i++) {
        var member = execomData[i];
        html += '<div class="execom-card"><img src="' + (member.image || 'https://randomuser.me/api/portraits/men/32.jpg') + '" alt="' + (member.name || 'Member') + '" class="execom-image">';
        html += '<h3>' + (member.name || 'Member') + '</h3><p>' + (member.role || 'Role') + '</p>';
        if (member.email) html += '<a href="mailto:' + member.email + '" class="execom-link"><i class="fas fa-envelope"></i></a>';
        html += '</div>';
    }
    container.innerHTML = html;
}

// ==================== RENDER PAST EXECOM ====================
function renderPastExecomTable() {
    var container = document.getElementById('pastExecomBody');
    if (!container) return;
    if (pastExecomData.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="text-align: center;">No past execom data available.</td></tr>';
        return;
    }
    var html = '';
    for (var i = 0; i < pastExecomData.length; i++) {
        var item = pastExecomData[i];
        html += '<tr><td>' + (item.year || '') + '</td><td>' + (item.chair || '') + '</td><td>' + (item.viceChair || '') + '</td><td>' + (item.secretary || '') + '</td><td>' + (item.treasurer || '') + '</td></tr>';
    }
    container.innerHTML = html;
}

// ==================== RENDER AGM REPORTS ====================
function renderAgmCards() {
    var container = document.getElementById('agmCards');
    if (!container) return;
    if (agmReportsData.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No AGM reports available.</p>';
        return;
    }
    var html = '';
    for (var i = 0; i < agmReportsData.length; i++) {
        var report = agmReportsData[i];
        html += '<div class="agm-card"><i class="fas fa-file-pdf"></i><h3>' + (report.title || 'Report') + '</h3>';
        html += '<p>' + (report.description || '') + '</p>';
        html += '<div class="agm-meta"><span><i class="fas fa-calendar-alt"></i> ' + (report.year || '') + '</span><span><i class="fas fa-database"></i> ' + (report.fileSize || 'N/A') + '</span></div>';
        html += '<a href="' + (report.fileUrl || '#') + '" class="link-btn">Download PDF <i class="fas fa-download"></i></a></div>';
    }
    container.innerHTML = html;
}

// ==================== NOTIFICATION CENTER ====================
function initNotificationCenter() {
    var bell = document.getElementById('notificationBell');
    var panel = document.getElementById('notificationPanel');
    var closeBtn = document.getElementById('closeNotificationPanel');
    var markAllReadBtn = document.getElementById('markAllRead');
    var badge = document.getElementById('notificationBadge');

    function updateBadge() {
        var unreadCount = 0;
        for (var i = 0; i < notificationsData.length; i++) {
            if (!notificationsData[i].read) unreadCount++;
        }
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    }

    function renderNotifications() {
        var container = document.getElementById('notificationList');
        if (!container) return;
        if (notificationsData.length === 0) {
            container.innerHTML = '<div style="padding: 40px; text-align: center;"><i class="fas fa-bell-slash"></i><p>No notifications</p></div>';
            return;
        }
        var html = '';
        for (var i = 0; i < notificationsData.length; i++) {
            var notif = notificationsData[i];
            var timeStr = new Date(notif.timestamp).toLocaleString();
            html += '<div class="notification-item ' + (!notif.read ? 'unread' : '') + '" data-id="' + notif.id + '">';
            html += '<div class="notification-icon"><i class="fas ' + (notif.icon || 'fa-bell') + '"></i></div>';
            html += '<div class="notification-title">' + (notif.title || 'Notification') + '</div>';
            html += '<div class="notification-message">' + (notif.message || '') + '</div>';
            html += '<div class="notification-time">' + timeStr + '</div></div>';
        }
        container.innerHTML = html;
        document.querySelectorAll('.notification-item').forEach(function (item) {
            item.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                for (var j = 0; j < notificationsData.length; j++) {
                    if (notificationsData[j].id === id && !notificationsData[j].read) {
                        notificationsData[j].read = true;
                        updateBadge();
                        this.classList.remove('unread');
                        break;
                    }
                }
            });
        });
    }

    if (bell) bell.addEventListener('click', function () { panel.classList.toggle('active'); renderNotifications(); });
    if (closeBtn) closeBtn.addEventListener('click', function () { panel.classList.remove('active'); });
    if (markAllReadBtn) markAllReadBtn.addEventListener('click', function () {
        for (var i = 0; i < notificationsData.length; i++) notificationsData[i].read = true;
        updateBadge();
        renderNotifications();
    });
    document.addEventListener('click', function (e) {
        if (panel && panel.classList.contains('active') && !bell.contains(e.target) && !panel.contains(e.target)) {
            panel.classList.remove('active');
        }
    });
    updateBadge();
}

// ==================== INITIALIZE ====================
async function init() {
    await loadDataFromFirebase();
    initPageNavigation();
    initDarkMode();
    initTicker();
    initHeroSlider();
    initCounter();
    initNotificationCenter();
    renderPreviewEvents();
    renderFeaturedBranches();
    renderAllEvents();
    renderAllBranches();
    renderAllResources();
    renderExecomGrid();
    renderPastExecomTable();
    renderAgmCards();
    console.log("Frontend initialized with Firebase data!");
}

window.closeModal = function () {
    document.querySelectorAll('.modal').forEach(function (modal) { modal.style.display = 'none'; });
};

document.addEventListener('DOMContentLoaded', init);
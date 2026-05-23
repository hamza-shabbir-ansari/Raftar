// =========================================================
// RAFTAR ADMIN DASHBOARD CONTROL LOGIC & LOCAL STORAGE DB
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize DB State
    initLocalStorageDatabase();

    // 2. Load Dashboard Components & View Router
    setupSidebarNavigation();
    setupHeaderDate();

    // 3. Render Modules
    renderAllModules();

    // 4. Register Form Handlers
    registerFormHandlers();

    // 5. Inject Authenticated Admin Details to Sidebar Profile
    const adminName = sessionStorage.getItem('raftar_admin_name') || 'Admin Control';
    const nameEl = document.querySelector('.admin-name');
    const avatarEl = document.querySelector('.admin-avatar');
    
    if (nameEl) nameEl.innerText = adminName;
    if (avatarEl) {
        const initials = adminName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        avatarEl.innerText = initials || 'AD';
    }
});

// =========================================================
// MOCK DATA INITIALIZATION & DB SEEDING
// =========================================================
function initLocalStorageDatabase() {
    // A) Base Stations list
    if (!localStorage.getItem('raftar_stations')) {
        const initialStations = [
            { id: 'ST-1', code: 'KHI', name: 'Karachi Cantt', division: 'Karachi Division' },
            { id: 'ST-2', code: 'LHR', name: 'Lahore Junction', division: 'Lahore Division' },
            { id: 'ST-3', code: 'ISB', name: 'Margalla Islamabad', division: 'Rawalpindi Division' },
            { id: 'ST-4', code: 'RWP', name: 'Rawalpindi Station', division: 'Rawalpindi Division' },
            { id: 'ST-5', code: 'MUL', name: 'Multan Cantt', division: 'Multan Division' },
            { id: 'ST-6', code: 'FSD', name: 'Faisalabad Station', division: 'Lahore Division' }
        ];
        localStorage.setItem('raftar_stations', JSON.stringify(initialStations));
    }

    // B) Train list
    if (!localStorage.getItem('raftar_trains')) {
        const initialTrains = [
            { no: '01UP', name: 'Green Line', start: 'Karachi Cantt', end: 'Margalla Islamabad', compartments: 14, classes: ['1AC', '2AC', '3AC', 'Sleeper'], days: ['Monday', 'Wednesday', 'Friday'] },
            { no: '05UP', name: 'Tezgam Express', start: 'Karachi Cantt', end: 'Rawalpindi Station', compartments: 16, classes: ['2AC', '3AC', 'Sleeper', 'General'], days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
            { no: '11UP', name: 'Shalimar Express', start: 'Karachi Cantt', end: 'Lahore Junction', compartments: 12, classes: ['1AC', '2AC', 'Sleeper', 'General'], days: ['Tuesday', 'Thursday', 'Saturday'] },
            { no: '33UP', name: 'Karakoram Express', start: 'Karachi Cantt', end: 'Lahore Junction', compartments: 15, classes: ['3AC', 'Sleeper', 'General'], days: ['Monday', 'Wednesday', 'Friday', 'Saturday'] }
        ];
        localStorage.setItem('raftar_trains', JSON.stringify(initialTrains));
    }

    // C) Timing schedules list
    if (!localStorage.getItem('raftar_schedules')) {
        const initialSchedules = [
            { trainNo: '01UP', startSt: 'Karachi Cantt', endSt: 'Margalla Islamabad', depTime: '22:00', arrTime: '20:15', halts: [{ station: 'Multan Cantt', arr: '06:10', dep: '06:30' }, { station: 'Lahore Junction', arr: '13:00', dep: '13:30' }] },
            { trainNo: '11UP', startSt: 'Karachi Cantt', endSt: 'Lahore Junction', depTime: '06:00', arrTime: '23:30', halts: [{ station: 'Multan Cantt', arr: '14:20', dep: '14:40' }] },
            { trainNo: '33UP', startSt: 'Karachi Cantt', endSt: 'Lahore Junction', depTime: '15:30', arrTime: '09:00', halts: [{ station: 'Multan Cantt', arr: '23:50', dep: '00:10' }] }
        ];
        localStorage.setItem('raftar_schedules', JSON.stringify(initialSchedules));
    }

    // D) Fare structures
    if (!localStorage.getItem('raftar_fare_rules')) {
        const initialFares = {
            baseKM: 1.50,
            mult1AC: 3.5,
            mult2AC: 2.5,
            mult3AC: 1.8,
            multSleeper: 1.2,
            multGeneral: 1.0
        };
        localStorage.setItem('raftar_fare_rules', JSON.stringify(initialFares));
    }

    // E) Cancellation refund settings
    if (!localStorage.getItem('raftar_cancel_rules')) {
        const initialCancellation = {
            flatFee: 500,
            rateHigh: 10, // > 48h
            rateMid: 25,  // 12-48h
            rateLow: 50   // < 12h
        };
        localStorage.setItem('raftar_cancel_rules', JSON.stringify(initialCancellation));
    }

    // F) Extra charges surcharges
    if (!localStorage.getItem('raftar_surcharge_rules')) {
        const initialSurcharges = {
            reservationFee: 50,
            superfastFee: 100,
            cessTax: 2.5
        };
        localStorage.setItem('raftar_surcharge_rules', JSON.stringify(initialSurcharges));
    }

    // G) Manage Users List
    if (!localStorage.getItem('raftar_users')) {
        const initialUsers = [
            { uid: 'USR-701', name: 'Zeeshan Khan', email: 'zeeshan@gmail.com', phone: '0300-1234567', date: '2026-04-12', status: 'Active' },
            { uid: 'USR-702', name: 'Ayesha Ahmed', email: 'ayesha@yahoo.com', phone: '0333-9876543', date: '2026-04-18', status: 'Active' },
            { uid: 'USR-703', name: 'Hamza Shabbir', email: 'hamza.shabbir@gmail.com', phone: '0321-4567890', date: '2026-05-01', status: 'Active' },
            { uid: 'USR-704', name: 'Kamil Shah', email: 'kamil@hotmail.com', phone: '0312-5551234', date: '2026-05-15', status: 'Blocked' }
        ];
        localStorage.setItem('raftar_users', JSON.stringify(initialUsers));
    }

    // H) Bookings & Reservations
    if (!localStorage.getItem('raftar_reservations')) {
        const initialReservations = [
            { pnr: 'PNR-8847392', name: 'Hamza Shabbir', email: 'hamza.shabbir@gmail.com', phone: '0321-4567890', trainNo: '01UP', trainName: 'Green Line', seatClass: '1AC', date: '2026-05-20', fare: 2850, status: 'Confirmed' },
            { pnr: 'PNR-2947103', name: 'Ahmad Ali', email: 'ahmad@outlook.com', phone: '0302-3334445', trainNo: '33UP', trainName: 'Karakoram Express', seatClass: 'Sleeper', date: '2026-05-20', fare: 880, status: 'Confirmed' },
            { pnr: 'PNR-9037482', name: 'Sara Malik', email: 'sara.m@gmail.com', phone: '0345-6677889', trainNo: '11UP', trainName: 'Shalimar Express', seatClass: '2AC', date: '2026-05-19', fare: 1980, status: 'Confirmed' },
            { pnr: 'PNR-4720193', name: 'Zainab Bibi', email: 'zainab@gmail.com', phone: '0334-1237890', trainNo: '05UP', trainName: 'Tezgam Express', seatClass: 'General', date: '2026-05-18', fare: 480, status: 'Cancelled' }
        ];
        localStorage.setItem('raftar_reservations', JSON.stringify(initialReservations));
    }

    // I) Daily Cash transactions ledger
    if (!localStorage.getItem('raftar_transactions')) {
        const initialTransactions = [
            { tid: 'TXN-00109', pnr: 'PNR-8847392', date: '2026-05-20', time: '10:15', type: 'Booking', amount: 2850, status: 'Completed' },
            { tid: 'TXN-00110', pnr: 'PNR-2947103', date: '2026-05-20', time: '11:30', type: 'Booking', amount: 880, status: 'Completed' },
            { tid: 'TXN-00107', pnr: 'PNR-9037482', date: '2026-05-19', time: '09:20', type: 'Booking', amount: 1980, status: 'Completed' },
            { tid: 'TXN-00105', pnr: 'PNR-4720193', date: '2026-05-18', time: '14:40', type: 'Booking', amount: 480, status: 'Completed' },
            { tid: 'TXN-00106', pnr: 'PNR-4720193', date: '2026-05-18', time: '15:10', type: 'Refund', amount: 380, status: 'Completed' } // flat cancellation deducted
        ];
        localStorage.setItem('raftar_transactions', JSON.stringify(initialTransactions));
    }
}

// =========================================================
// ROUTING & MENU COLLAPSIBLE CONTROLLERS
// =========================================================
function setupSidebarNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.dashboard-section');
    const pageTitle = document.getElementById('dashboard-title');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    // Section view switcher router
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            
            // Switch active link design
            menuItems.forEach(m => m.classList.remove('active'));
            item.classList.add('active');
            
            // Switch content sections
            sections.forEach(sec => sec.classList.remove('active-section'));
            const activeSec = document.getElementById(target);
            if (activeSec) {
                activeSec.classList.add('active-section');
                
                // Animate entrance view
                gsap.fromTo(activeSec, 
                    { opacity: 0, y: 12 },
                    { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
                );
            }
            
            // Set Header Page Title text
            const titleLabel = item.querySelector('a').innerText.trim();
            pageTitle.innerText = titleLabel === "Overview" ? "Dashboard Overview" : titleLabel;

            // Close responsive drawer sidebar on mobile views
            sidebar.classList.remove('sidebar-open');
        });
    });

    // Mobile Toggle sidebar drawer
    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('sidebar-open');
        });
    }

    // Close sidebar on document clicks
    document.addEventListener('click', (e) => {
        if (sidebar && !sidebar.contains(e.target) && sidebar.classList.contains('sidebar-open')) {
            sidebar.classList.remove('sidebar-open');
        }
    });
}

function setupHeaderDate() {
    const dateLabel = document.getElementById('current-date');
    if (dateLabel) {
        const today = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateLabel.innerText = today.toLocaleDateString('en-US', options);
    }
}

// =========================================================
// RENDER DATA AND TABLE CONTROLLERS
// =========================================================
function renderAllModules() {
    renderDashboardOverview();
    renderStationsList();
    renderTrainsList();
    renderSchedulesList();
    loadFareRulesConfig();
    loadCancellationFeesConfig();
    loadSurchargesConfig();
    renderUsersList();
    renderReservationsList();
    renderCashReport();
}

// 1. Dashboard Overview Metrics
function renderDashboardOverview() {
    const txns = JSON.parse(localStorage.getItem('raftar_transactions')) || [];
    const trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
    const reservations = JSON.parse(localStorage.getItem('raftar_reservations')) || [];

    let totalBookingCash = 0;
    let totalRefundedCash = 0;
    let activeBookingsQty = 0;

    txns.forEach(t => {
        if (t.type === 'Booking' && t.status === 'Completed') {
            totalBookingCash += t.amount;
        } else if (t.type === 'Refund' && t.status === 'Completed') {
            totalRefundedCash += t.amount;
        }
    });

    reservations.forEach(r => {
        if (r.status === 'Confirmed') {
            activeBookingsQty++;
        }
    });

    // Write metric outputs
    document.getElementById('met-cash').innerText = `Rs ${totalBookingCash.toLocaleString()}`;
    document.getElementById('met-refund').innerText = `Rs ${totalRefundedCash.toLocaleString()}`;
    document.getElementById('met-bookings').innerText = activeBookingsQty;
    document.getElementById('met-trains').innerText = trains.length;

    // Refresh charts if the reports dashboard scripts are active
    if (typeof initAnalyticsCharts === 'function') {
        initAnalyticsCharts();
    }
}

// 2. Station Master CRUD Rendering & Filtering
function renderStationsList(filterText = '') {
    const stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
    const tbody = document.querySelector('#table-stations tbody');
    const emptyState = document.getElementById('empty-stations');
    
    tbody.innerHTML = '';
    
    const filtered = stations.filter(st => 
        st.name.toLowerCase().includes(filterText.toLowerCase()) ||
        st.code.toLowerCase().includes(filterText.toLowerCase()) ||
        st.division.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(st => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${st.id}</td>
            <td><span class="badge badge-info">${st.code}</span></td>
            <td>${st.name}</td>
            <td>${st.division}</td>
            <td>
                <div class="btn-action-group">
                    <button class="btn-action btn-edit" onclick="editStation('${st.id}')" title="Edit Station"><i class="ph ph-pencil-simple"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteStation('${st.id}')" title="Delete Station"><i class="ph ph-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Station search keyup filter
document.getElementById('search-stations').addEventListener('keyup', (e) => {
    renderStationsList(e.target.value);
});

// Station Modal Actions
function openStationModal(stationId = null) {
    const modal = document.getElementById('modal-station');
    const form = document.getElementById('form-station');
    const title = document.getElementById('station-modal-title');
    
    form.reset();
    document.getElementById('station-id-field').value = '';
    
    if (stationId) {
        title.innerText = "Edit Station Settings";
        const stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
        const target = stations.find(s => s.id === stationId);
        if (target) {
            document.getElementById('station-id-field').value = target.id;
            document.getElementById('station-code').value = target.code;
            document.getElementById('station-name').value = target.name;
            document.getElementById('station-division').value = target.division;
        }
    } else {
        title.innerText = "Add New Station Master";
    }
    
    modal.classList.add('modal-active');
}

function closeStationModal() {
    document.getElementById('modal-station').classList.remove('modal-active');
}

function deleteStation(stationId) {
    showCustomConfirm("Delete Station Node", "Are you sure you want to delete this station node from Raftar railway line?", () => {
        let stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
        stations = stations.filter(s => s.id !== stationId);
        localStorage.setItem('raftar_stations', JSON.stringify(stations));
        renderStationsList();
    });
}

// 3. Train Master CRUD Rendering & Filtering
function renderTrainsList(filterText = '') {
    const trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
    const tbody = document.querySelector('#table-trains tbody');
    const emptyState = document.getElementById('empty-trains');
    
    tbody.innerHTML = '';
    
    const filtered = trains.filter(t => 
        t.no.toLowerCase().includes(filterText.toLowerCase()) ||
        t.name.toLowerCase().includes(filterText.toLowerCase()) ||
        t.start.toLowerCase().includes(filterText.toLowerCase()) ||
        t.end.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(t => {
        const classesBadges = t.classes.map(c => `<span class="badge badge-info" style="margin-right: 4px; margin-bottom: 4px;">${c}</span>`).join('');
        const daysLabels = t.days.join(', ');
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${t.no}</strong></td>
            <td>${t.name}</td>
            <td>${t.start} <i class="ph ph-arrow-right" style="vertical-align: middle; color: var(--primary);"></i> ${t.end}</td>
            <td>${t.compartments}</td>
            <td><div style="display: flex; flex-wrap: wrap;">${classesBadges}</div></td>
            <td style="font-size: 0.8rem; color: var(--text-muted); max-width: 180px;">${daysLabels}</td>
            <td>
                <div class="btn-action-group">
                    <button class="btn-action btn-edit" onclick="editTrain('${t.no}')" title="Edit Train"><i class="ph ph-pencil-simple"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteTrain('${t.no}')" title="Delete Train"><i class="ph ph-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('search-trains').addEventListener('keyup', (e) => {
    renderTrainsList(e.target.value);
});

// Train Modal Actions
function openTrainModal(trainNo = null) {
    const modal = document.getElementById('modal-train');
    const form = document.getElementById('form-train');
    const title = document.getElementById('train-modal-title');
    const trainNumInput = document.getElementById('train-number');
    
    // Load dynamic station list select inputs
    populateStationsDropdowns();

    form.reset();
    trainNumInput.disabled = false;
    
    if (trainNo) {
        title.innerText = "Edit Train Configurations";
        const trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
        const target = trains.find(t => t.no === trainNo);
        if (target) {
            trainNumInput.value = target.no;
            trainNumInput.disabled = true; // Train No acts as PK
            document.getElementById('train-name').value = target.name;
            document.getElementById('train-start-st').value = target.start;
            document.getElementById('train-end-st').value = target.end;
            document.getElementById('train-compartments').value = target.compartments;
            
            // Check Class Checkboxes
            const classCheckboxes = document.querySelectorAll('.train-class-checkbox');
            classCheckboxes.forEach(cb => {
                cb.checked = target.classes.includes(cb.value);
            });

            // Check Days Checkboxes
            const dayCheckboxes = document.querySelectorAll('.train-day-checkbox');
            dayCheckboxes.forEach(cb => {
                cb.checked = target.days.includes(cb.value);
            });
        }
    } else {
        title.innerText = "Register New Train Master";
    }
    
    modal.classList.add('modal-active');
}

function closeTrainModal() {
    document.getElementById('modal-train').classList.remove('modal-active');
}

function deleteTrain(trainNo) {
    showCustomConfirm("Retire Train Service", `Do you wish to remove Train ${trainNo} from service schedules?`, () => {
        let trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
        trains = trains.filter(t => t.no !== trainNo);
        localStorage.setItem('raftar_trains', JSON.stringify(trains));
        renderTrainsList();
        renderDashboardOverview();
    });
}

function populateStationsDropdowns() {
    const stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
    const startSelect = document.getElementById('train-start-st');
    const endSelect = document.getElementById('train-end-st');
    
    const options = stations.map(s => `<option value="${s.name}">${s.name} (${s.code})</option>`).join('');
    startSelect.innerHTML = options;
    endSelect.innerHTML = options;
}

// 4. Train Schedule Rendering
let intermediateHaltsTemp = []; // Holds temp intermediate nodes array on configuring schedule

function renderSchedulesList(filterText = '') {
    const schedules = JSON.parse(localStorage.getItem('raftar_schedules')) || [];
    const trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
    const tbody = document.querySelector('#table-schedules tbody');
    const emptyState = document.getElementById('empty-schedules');
    
    tbody.innerHTML = '';
    
    const filtered = schedules.filter(sch => {
        const trainObj = trains.find(t => t.no === sch.trainNo);
        const nameMatch = trainObj ? trainObj.name.toLowerCase().includes(filterText.toLowerCase()) : false;
        return sch.trainNo.toLowerCase().includes(filterText.toLowerCase()) || nameMatch;
    });

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(sch => {
        const trainObj = trains.find(t => t.no === sch.trainNo);
        const trainLabel = trainObj ? `${trainObj.name} (${sch.trainNo})` : sch.trainNo;
        const haltsCount = sch.halts ? sch.halts.length : 0;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${trainLabel}</strong></td>
            <td>${sch.startSt}</td>
            <td>${sch.endSt}</td>
            <td><span class="badge badge-warning">${haltsCount} Halts Scheduled</span></td>
            <td><span class="badge badge-success">${sch.depTime}</span></td>
            <td><span class="badge badge-success">${sch.arrTime}</span></td>
            <td>
                <div class="btn-action-group">
                    <button class="btn-action btn-edit" onclick="editSchedule('${sch.trainNo}')" title="Edit Timing Schedule"><i class="ph ph-pencil-simple"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteSchedule('${sch.trainNo}')" title="Delete Schedule"><i class="ph ph-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('search-schedules').addEventListener('keyup', (e) => {
    renderSchedulesList(e.target.value);
});

// Schedule Modal Configurations
function openScheduleModal(trainNo = null) {
    const modal = document.getElementById('modal-schedule');
    const form = document.getElementById('form-schedule');
    const title = document.getElementById('schedule-modal-title');
    const trainSelect = document.getElementById('schedule-train');
    const startStSelect = document.getElementById('schedule-start');
    const endStSelect = document.getElementById('schedule-end');
    
    // Load active lists
    const trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
    const stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
    
    trainSelect.innerHTML = trains.map(t => `<option value="${t.no}">${t.name} (${t.no})</option>`).join('');
    
    const stOptions = stations.map(s => `<option value="${s.name}">${s.name} (${s.code})</option>`).join('');
    startStSelect.innerHTML = stOptions;
    endStSelect.innerHTML = stOptions;

    form.reset();
    intermediateHaltsTemp = [];
    document.getElementById('schedules-nodes-flow').innerHTML = '';
    trainSelect.disabled = false;

    if (trainNo) {
        title.innerText = "Modify Timing Route Schedule";
        trainSelect.value = trainNo;
        trainSelect.disabled = true; // Key index
        
        const schedules = JSON.parse(localStorage.getItem('raftar_schedules')) || [];
        const target = schedules.find(s => s.trainNo === trainNo);
        if (target) {
            startStSelect.value = target.startSt;
            endStSelect.value = target.endSt;
            document.getElementById('schedule-dep-time').value = target.depTime;
            document.getElementById('schedule-arr-time').value = target.arrTime;
            
            intermediateHaltsTemp = target.halts ? [...target.halts] : [];
            rebuildIntermediateHaltUI();
        }
    } else {
        title.innerText = "Configure Train Timing Route";
    }

    modal.classList.add('modal-active');
}

function closeScheduleModal() {
    document.getElementById('modal-schedule').classList.remove('modal-active');
}

function addIntermediateHaltNode() {
    intermediateHaltsTemp.push({ station: '', arr: '', dep: '' });
    rebuildIntermediateHaltUI();
}

function removeIntermediateHaltNode(index) {
    intermediateHaltsTemp.splice(index, 1);
    rebuildIntermediateHaltUI();
}

function rebuildIntermediateHaltUI() {
    const flowContainer = document.getElementById('schedules-nodes-flow');
    const stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
    
    flowContainer.innerHTML = '';
    
    intermediateHaltsTemp.forEach((halt, idx) => {
        const node = document.createElement('div');
        node.className = 'flow-node';
        
        // Stations Selector
        let selectHtml = `<select class="select-filter node-station-select" style="flex: 1;" onchange="updateHaltValue(${idx}, 'station', this.value)" required>`;
        selectHtml += `<option value="">-- Choose Halt Station --</option>`;
        stations.forEach(s => {
            const selected = halt.station === s.name ? 'selected' : '';
            selectHtml += `<option value="${s.name}" ${selected}>${s.name} (${s.code})</option>`;
        });
        selectHtml += `</select>`;

        node.innerHTML = `
            <div class="flow-node-index">${idx + 1}</div>
            ${selectHtml}
            <div class="form-group" style="margin-bottom: 0;">
                <input type="time" class="form-control" placeholder="Arrival" value="${halt.arr}" onchange="updateHaltValue(${idx}, 'arr', this.value)" required>
            </div>
            <div class="form-group" style="margin-bottom: 0;">
                <input type="time" class="form-control" placeholder="Departure" value="${halt.dep}" onchange="updateHaltValue(${idx}, 'dep', this.value)" required>
            </div>
            <button type="button" class="btn-action btn-delete" onclick="removeIntermediateHaltNode(${idx})"><i class="ph ph-minus"></i></button>
        `;
        flowContainer.appendChild(node);
    });
}

function updateHaltValue(index, field, value) {
    if (intermediateHaltsTemp[index]) {
        intermediateHaltsTemp[index][field] = value;
    }
}

function deleteSchedule(trainNo) {
    showCustomConfirm("Remove Timing Schedule", `Do you wish to remove the schedule configured for train ${trainNo}?`, () => {
        let schedules = JSON.parse(localStorage.getItem('raftar_schedules')) || [];
        schedules = schedules.filter(s => s.trainNo !== trainNo);
        localStorage.setItem('raftar_schedules', JSON.stringify(schedules));
        renderSchedulesList();
    });
}

// 5. Fare Rules Settings Config
function loadFareRulesConfig() {
    const rules = JSON.parse(localStorage.getItem('raftar_fare_rules')) || {};
    if (rules.baseKM) {
        document.getElementById('base-km-rate').value = rules.baseKM;
        document.getElementById('mult-1ac').value = rules.mult1AC;
        document.getElementById('mult-2ac').value = rules.mult2AC;
        document.getElementById('mult-3ac').value = rules.mult3AC;
        document.getElementById('mult-sleeper').value = rules.multSleeper;
        document.getElementById('mult-general').value = rules.multGeneral;
    }
    calculateLiveFareEstimator();
}

function calculateLiveFareEstimator() {
    const dist = parseFloat(document.getElementById('est-distance').value) || 0;
    const sClass = document.getElementById('est-class').value;
    
    const baseKM = parseFloat(document.getElementById('base-km-rate').value) || 0;
    const mult1AC = parseFloat(document.getElementById('mult-1ac').value) || 1;
    const mult2AC = parseFloat(document.getElementById('mult-2ac').value) || 1;
    const mult3AC = parseFloat(document.getElementById('mult-3ac').value) || 1;
    const multSleeper = parseFloat(document.getElementById('mult-sleeper').value) || 1;
    const multGeneral = parseFloat(document.getElementById('mult-general').value) || 1;
    
    let multiplier = 1.0;
    switch(sClass) {
        case '1AC': multiplier = mult1AC; break;
        case '2AC': multiplier = mult2AC; break;
        case '3AC': multiplier = mult3AC; break;
        case 'Sleeper': multiplier = multSleeper; break;
        case 'General': multiplier = multGeneral; break;
    }

    const calculated = dist * baseKM * multiplier;
    document.getElementById('est-calculated-fare').innerText = `Rs ${calculated.toFixed(2)}`;
}

// Trigger estimator calculations on change
document.getElementById('est-distance').addEventListener('input', calculateLiveFareEstimator);
document.getElementById('est-class').addEventListener('change', calculateLiveFareEstimator);

// 6. Cancellation Fees rules settings
function loadCancellationFeesConfig() {
    const rules = JSON.parse(localStorage.getItem('raftar_cancel_rules')) || {};
    if (rules.flatFee) {
        document.getElementById('cancel-flat-fee').value = rules.flatFee;
        document.getElementById('cancel-rate-high').value = rules.rateHigh;
        document.getElementById('cancel-rate-mid').value = rules.rateMid;
        document.getElementById('cancel-rate-low').value = rules.rateLow;
    }
}

// 7. Surcharges Config
function loadSurchargesConfig() {
    const rules = JSON.parse(localStorage.getItem('raftar_surcharge_rules')) || {};
    if (rules.reservationFee) {
        document.getElementById('charge-reservation').value = rules.reservationFee;
        document.getElementById('charge-superfast').value = rules.superfastFee;
        document.getElementById('charge-tax').value = rules.cessTax;
    }
}

// 8. User Management Table List
function renderUsersList(filterText = '') {
    const users = JSON.parse(localStorage.getItem('raftar_users')) || [];
    const tbody = document.querySelector('#table-users tbody');
    const emptyState = document.getElementById('empty-users');
    
    tbody.innerHTML = '';
    
    const filtered = users.filter(u => 
        u.name.toLowerCase().includes(filterText.toLowerCase()) ||
        u.email.toLowerCase().includes(filterText.toLowerCase()) ||
        u.phone.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(u => {
        const isBlocked = u.status === 'Blocked';
        const badgeClass = isBlocked ? 'badge-danger' : 'badge-success';
        const actionLabel = isBlocked ? '<i class="ph ph-lock-key-open"></i> Activate' : '<i class="ph ph-lock"></i> Suspend';
        const actionBtnClass = isBlocked ? 'btn-primary' : 'btn-delete';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${u.uid}</td>
            <td><strong>${u.name}</strong></td>
            <td>${u.email}</td>
            <td>${u.phone}</td>
            <td>${u.date}</td>
            <td><span class="badge ${badgeClass}">${u.status}</span></td>
            <td>
                <button class="btn-action ${actionBtnClass}" style="width: auto; padding: 0 12px;" onclick="toggleUserStatus('${u.uid}')">
                    ${actionLabel}
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('search-users').addEventListener('keyup', (e) => {
    renderUsersList(e.target.value);
});

function toggleUserStatus(uid) {
    const users = JSON.parse(localStorage.getItem('raftar_users')) || [];
    const target = users.find(u => u.uid === uid);
    if (target) {
        target.status = target.status === 'Active' ? 'Blocked' : 'Active';
        localStorage.setItem('raftar_users', JSON.stringify(users));
        renderUsersList();
    }
}

// 9. Reservations & Bookings List
function renderReservationsList(filterText = '') {
    const reservations = JSON.parse(localStorage.getItem('raftar_reservations')) || [];
    const tbody = document.querySelector('#table-reservations tbody');
    const emptyState = document.getElementById('empty-reservations');
    
    tbody.innerHTML = '';
    
    const filtered = reservations.filter(r => 
        r.pnr.toLowerCase().includes(filterText.toLowerCase()) ||
        r.name.toLowerCase().includes(filterText.toLowerCase()) ||
        r.trainName.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(r => {
        const isConfirmed = r.status === 'Confirmed';
        const statusBadge = isConfirmed ? 'badge-success' : 'badge-danger';
        const cancelBtn = isConfirmed ? `<button class="btn-action btn-delete" style="width: auto; padding: 0 10px; height: 30px; font-size: 0.75rem;" onclick="cancelBookingPNR('${r.pnr}')"><i class="ph ph-x-circle"></i> Cancel</button>` : `<span style="font-size: 0.8rem; color: var(--text-muted);">No Action</span>`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong style="color: var(--primary-hover);">${r.pnr}</strong></td>
            <td>
                <div style="font-weight: 700;">${r.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${r.phone}</div>
            </td>
            <td>${r.trainName} (${r.trainNo})</td>
            <td><span class="badge badge-info">${r.seatClass}</span></td>
            <td>${r.date}</td>
            <td>Rs ${r.fare}</td>
            <td><span class="badge ${statusBadge}">${r.status}</span></td>
            <td>${cancelBtn}</td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('search-reservations').addEventListener('keyup', (e) => {
    renderReservationsList(e.target.value);
});

function cancelBookingPNR(pnr) {
    showCustomConfirm("Void Ticket Reservation", `Do you wish to void booking PNR ${pnr} and issue refunds?`, () => {
        const reservations = JSON.parse(localStorage.getItem('raftar_reservations')) || [];
        const txns = JSON.parse(localStorage.getItem('raftar_transactions')) || [];
        const cancelRules = JSON.parse(localStorage.getItem('raftar_cancel_rules')) || { flatFee: 500 };
        
        const rIndex = reservations.findIndex(r => r.pnr === pnr);
        if (rIndex !== -1 && reservations[rIndex].status === 'Confirmed') {
            reservations[rIndex].status = 'Cancelled';
            
            // Calculate refund amount
            const farePaid = reservations[rIndex].fare;
            const refundAmt = Math.max(0, farePaid - cancelRules.flatFee);
            
            // Add Refund transaction log
            const today = new Date();
            const timeStr = `${today.getHours().toString().padStart(2, '0')}:${today.getMinutes().toString().padStart(2, '0')}`;
            const dateStr = today.toISOString().split('T')[0];
            const newTxnId = `TXN-${Math.floor(10000 + Math.random() * 90000)}`;

            txns.push({
                tid: newTxnId,
                pnr: pnr,
                date: dateStr,
                time: timeStr,
                type: 'Refund',
                amount: refundAmt,
                status: 'Completed'
            });

            localStorage.setItem('raftar_reservations', JSON.stringify(reservations));
            localStorage.setItem('raftar_transactions', JSON.stringify(txns));
            
            // Re-render
            renderReservationsList();
            renderDashboardOverview();
            renderCashReport();
            
            showCustomAlert("Refund Issued", `Booking Voided. Refund of Rs ${refundAmt} issued to user card.`, "success");
        }
    });
}

// 10. Daily Cash Transaction Report
function renderCashReport(filterDate = '') {
    const txns = JSON.parse(localStorage.getItem('raftar_transactions')) || [];
    const tbody = document.querySelector('#table-cash-report tbody');
    const emptyState = document.getElementById('empty-cash-report');
    
    // Default filter to current date if blank
    if (!filterDate) {
        const today = new Date();
        filterDate = today.toISOString().split('T')[0];
        document.getElementById('report-date-filter').value = filterDate;
    }

    tbody.innerHTML = '';
    
    const filtered = txns.filter(t => t.date === filterDate);
    
    let bookingSum = 0;
    let refundSum = 0;

    filtered.forEach(t => {
        if (t.type === 'Booking') {
            bookingSum += t.amount;
        } else if (t.type === 'Refund') {
            refundSum += t.amount;
        }
    });

    const netCash = bookingSum - refundSum;
    
    document.getElementById('rep-tot-booking').innerText = `Rs ${bookingSum.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    document.getElementById('rep-tot-refund').innerText = `Rs ${refundSum.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    document.getElementById('rep-net-cash').innerText = `Rs ${netCash.toLocaleString(undefined, {minimumFractionDigits: 2})}`;

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    filtered.forEach(t => {
        const isBooking = t.type === 'Booking';
        const typeBadge = isBooking ? 'badge-success' : 'badge-danger';
        const sign = isBooking ? '+' : '-';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${t.tid}</strong></td>
            <td>${t.pnr}</td>
            <td>${t.date} ${t.time}</td>
            <td><span class="badge ${typeBadge}">${t.type}</span></td>
            <td><strong>${sign} Rs ${t.amount}</strong></td>
            <td><span class="badge badge-success">Success</span></td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('report-date-filter').addEventListener('change', (e) => {
    renderCashReport(e.target.value);
});

// Export to Excel mock (Client CSV Download)
document.getElementById('btn-export-excel').addEventListener('click', () => {
    const filterDate = document.getElementById('report-date-filter').value;
    const txns = JSON.parse(localStorage.getItem('raftar_transactions')) || [];
    
    const filtered = txns.filter(t => t.date === filterDate);
    
    if (filtered.length === 0) {
        showCustomAlert("Export Warning", "No cash ledger entries found for the selected date to export.", "warning");
        return;
    }

    // Build CSV Content
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Transaction ID,PNR Reference,Date,Time,Transaction Type,Amount (PKR),Status\n";

    filtered.forEach(t => {
        csvContent += `${t.tid},${t.pnr},${t.date},${t.time},${t.type},${t.amount},${t.status}\n`;
    });

    // Compute sums
    const bookingSum = filtered.filter(t => t.type === 'Booking').reduce((acc, curr) => acc + curr.amount, 0);
    const refundSum = filtered.filter(t => t.type === 'Refund').reduce((acc, curr) => acc + curr.amount, 0);
    csvContent += `\nTotal Booking Revenue,,,Rs ${bookingSum}\n`;
    csvContent += `Total Refund Sum,,,Rs ${refundSum}\n`;
    csvContent += `Net Cash Ledger Balance,,,Rs ${bookingSum - refundSum}\n`;

    // Download Trigger
    const encodedUri = encodeURI(csvContent);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", encodedUri);
    downloadAnchor.setAttribute("download", `Raftar_CashReport_${filterDate}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
});

// =========================================================
// REGISTER FORM SUBMIT HANDLERS
// =========================================================
function registerFormHandlers() {
    // A) Station Form Submit
    document.getElementById('form-station').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const idField = document.getElementById('station-id-field').value;
        const codeVal = document.getElementById('station-code').value.toUpperCase().trim();
        const nameVal = document.getElementById('station-name').value.trim();
        const divVal = document.getElementById('station-division').value.trim();
        
        let stations = JSON.parse(localStorage.getItem('raftar_stations')) || [];
        
        if (idField) {
            // Edit mode
            const idx = stations.findIndex(s => s.id === idField);
            if (idx !== -1) {
                stations[idx] = { id: idField, code: codeVal, name: nameVal, division: divVal };
            }
        } else {
            // Add mode
            const newId = `ST-${Math.floor(10 + Math.random() * 90)}`;
            stations.push({ id: newId, code: codeVal, name: nameVal, division: divVal });
        }
        
        localStorage.setItem('raftar_stations', JSON.stringify(stations));
        closeStationModal();
        renderStationsList();
    });

    // B) Train Form Submit
    document.getElementById('form-train').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const numVal = document.getElementById('train-number').value.toUpperCase().trim();
        const nameVal = document.getElementById('train-name').value.trim();
        const startVal = document.getElementById('train-start-st').value;
        const endVal = document.getElementById('train-end-st').value;
        const compQty = parseInt(document.getElementById('train-compartments').value) || 12;
        
        // Gather selected classes
        const classes = [];
        document.querySelectorAll('.train-class-checkbox:checked').forEach(cb => {
            classes.push(cb.value);
        });

        // Gather selected days
        const days = [];
        document.querySelectorAll('.train-day-checkbox:checked').forEach(cb => {
            days.push(cb.value);
        });

        if (classes.length === 0) {
            showCustomAlert("Validation Warning", "Please choose at least 1 booking class support for this train.", "warning");
            return;
        }
        if (days.length === 0) {
            showCustomAlert("Validation Warning", "Please choose at least 1 operational day.", "warning");
            return;
        }

        let trains = JSON.parse(localStorage.getItem('raftar_trains')) || [];
        
        // Check if we are in Edit mode (Train Number is disabled)
        const isEdit = document.getElementById('train-number').disabled;
        
        if (isEdit) {
            const idx = trains.findIndex(t => t.no === numVal);
            if (idx !== -1) {
                trains[idx] = { no: numVal, name: nameVal, start: startVal, end: endVal, compartments: compQty, classes, days };
            }
        } else {
            // Check for duplicates
            if (trains.some(t => t.no === numVal)) {
                showCustomAlert("Validation Error", "A train with this exact number is already registered.", "error");
                return;
            }
            trains.push({ no: numVal, name: nameVal, start: startVal, end: endVal, compartments: compQty, classes, days });
        }

        localStorage.setItem('raftar_trains', JSON.stringify(trains));
        closeTrainModal();
        renderTrainsList();
        renderDashboardOverview();
    });

    // C) Timing Route Schedule Form Submit
    document.getElementById('form-schedule').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const tNo = document.getElementById('schedule-train').value;
        const startSt = document.getElementById('schedule-start').value;
        const endSt = document.getElementById('schedule-end').value;
        const dTime = document.getElementById('schedule-dep-time').value;
        const aTime = document.getElementById('schedule-arr-time').value;
        
        // Intermediate node halts verification
        let invalidNode = false;
        intermediateHaltsTemp.forEach(halt => {
            if (!halt.station || !halt.arr || !halt.dep) {
                invalidNode = true;
            }
        });

        if (invalidNode) {
            showCustomAlert("Validation Warning", "Please complete the station choice and timing rules for all intermediate halts.", "warning");
            return;
        }

        let schedules = JSON.parse(localStorage.getItem('raftar_schedules')) || [];
        const idx = schedules.findIndex(s => s.trainNo === tNo);
        
        const schObj = {
            trainNo: tNo,
            startSt,
            endSt,
            depTime: dTime,
            arrTime: aTime,
            halts: intermediateHaltsTemp
        };

        if (idx !== -1) {
            schedules[idx] = schObj;
        } else {
            schedules.push(schObj);
        }

        localStorage.setItem('raftar_schedules', JSON.stringify(schedules));
        closeScheduleModal();
        renderSchedulesList();
    });

    // D) Fare Settings Submit
    document.getElementById('form-fare-rules').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fareObj = {
            baseKM: parseFloat(document.getElementById('base-km-rate').value) || 0,
            mult1AC: parseFloat(document.getElementById('mult-1ac').value) || 1,
            mult2AC: parseFloat(document.getElementById('mult-2ac').value) || 1,
            mult3AC: parseFloat(document.getElementById('mult-3ac').value) || 1,
            multSleeper: parseFloat(document.getElementById('mult-sleeper').value) || 1,
            multGeneral: parseFloat(document.getElementById('mult-general').value) || 1
        };

        localStorage.setItem('raftar_fare_rules', JSON.stringify(fareObj));
        showCustomAlert("System Configuration", "Fare multiplier metrics saved successfully. All automatic ticket fares are updated.", "success");
        calculateLiveFareEstimator();
    });

    // E) Cancellation Settings Submit
    document.getElementById('form-cancel-rules').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const cancelObj = {
            flatFee: parseFloat(document.getElementById('cancel-flat-fee').value) || 500,
            rateHigh: parseFloat(document.getElementById('cancel-rate-high').value) || 0,
            rateMid: parseFloat(document.getElementById('cancel-rate-mid').value) || 0,
            rateLow: parseFloat(document.getElementById('cancel-rate-low').value) || 0
        };

        localStorage.setItem('raftar_cancel_rules', JSON.stringify(cancelObj));
        showCustomAlert("System Configuration", "Cancellation deduction rules saved successfully.", "success");
    });

    // F) Surcharges Settings Submit
    document.getElementById('form-charges-rules').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const chargeObj = {
            reservationFee: parseFloat(document.getElementById('charge-reservation').value) || 0,
            superfastFee: parseFloat(document.getElementById('charge-superfast').value) || 0,
            cessTax: parseFloat(document.getElementById('charge-tax').value) || 0
        };

        localStorage.setItem('raftar_surcharge_rules', JSON.stringify(chargeObj));
        showCustomAlert("System Configuration", "Surcharge fees updated successfully.", "success");
    });
}

// Edit function hooks (exposed globally for HTML onclick attributes)
window.editStation = (id) => openStationModal(id);
window.editTrain = (no) => openTrainModal(no);
window.editSchedule = (no) => openScheduleModal(no);

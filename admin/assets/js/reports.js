// =========================================================
// RAFTAR ANALYTICS CHARTS RENDERING CONTROLLER (CHART.JS)
// =========================================================

let revenueChartInstance = null;
let classShareChartInstance = null;

function initAnalyticsCharts() {
    const transactions = JSON.parse(localStorage.getItem('raftar_transactions')) || [];
    const bookings = JSON.parse(localStorage.getItem('raftar_reservations')) || [];
    
    // =====================================================
    // CHART 1: BOOKINGS REVENUE VS REFUNDS TREND (BAR)
    // =====================================================
    const datesMap = {};
    
    // Group transaction cash logs by date (last 7 days)
    transactions.forEach(t => {
        const d = t.date;
        if (!datesMap[d]) {
            datesMap[d] = { bookings: 0, refunds: 0 };
        }
        if (t.type === 'Booking' && t.status === 'Completed') {
            datesMap[d].bookings += t.amount;
        } else if (t.type === 'Refund' && t.status === 'Completed') {
            datesMap[d].refunds += t.amount;
        }
    });

    // Sort dates chronologically
    const sortedDates = Object.keys(datesMap).sort((a, b) => new Date(a) - new Date(b)).slice(-7);
    
    const bookingsData = [];
    const refundsData = [];
    
    sortedDates.forEach(date => {
        bookingsData.push(datesMap[date].bookings);
        refundsData.push(datesMap[date].refunds);
    });

    // Formatting date labels to readable formats
    const dateLabels = sortedDates.map(dStr => {
        const opt = { month: 'short', day: 'numeric' };
        return new Date(dStr).toLocaleDateString('en-US', opt);
    });

    const ctxRev = document.getElementById('chart-bookings-revenue');
    if (ctxRev) {
        if (revenueChartInstance) {
            revenueChartInstance.destroy();
        }
        
        revenueChartInstance = new Chart(ctxRev, {
            type: 'bar',
            data: {
                labels: dateLabels.length > 0 ? dateLabels : ['No Data'],
                datasets: [
                    {
                        label: 'Cash Bookings (Rs)',
                        data: bookingsData.length > 0 ? bookingsData : [0],
                        backgroundColor: '#0cbab1',
                        borderRadius: 6,
                        borderSkipped: false,
                    },
                    {
                        label: 'Issued Refunds (Rs)',
                        data: refundsData.length > 0 ? refundsData : [0],
                        backgroundColor: '#ef4444',
                        borderRadius: 6,
                        borderSkipped: false,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: { family: 'Outfit', size: 12, weight: '500' },
                            color: '#475569'
                        }
                    },
                    tooltip: {
                        titleFont: { family: 'Outfit', size: 13 },
                        bodyFont: { family: 'Outfit', size: 12 }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            font: { family: 'Outfit', size: 11 },
                            color: '#64748b'
                        }
                    },
                    y: {
                        border: { dash: [4, 4] },
                        grid: { color: 'rgba(12, 186, 177, 0.08)' },
                        ticks: {
                            font: { family: 'Outfit', size: 11 },
                            color: '#64748b',
                            callback: function(value) {
                                return 'Rs ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // =====================================================
    // CHART 2: SHARE BY TRAIN CLASS (DOUGHNUT)
    // =====================================================
    const classCount = { '1AC': 0, '2AC': 0, '3AC': 0, 'Sleeper': 0, 'General': 0 };
    
    bookings.forEach(b => {
        if (b.status === 'Confirmed' && classCount[b.seatClass] !== undefined) {
            classCount[b.seatClass]++;
        }
    });

    const classLabels = Object.keys(classCount);
    const classValues = Object.values(classCount);

    // If total active bookings are 0, add visual placeholders
    const totalBookings = classValues.reduce((a, b) => a + b, 0);
    const chartValues = totalBookings > 0 ? classValues : [1, 1, 1, 1, 1]; // uniform layout
    const chartLabels = totalBookings > 0 ? classLabels : ['1AC (Empty)', '2AC (Empty)', '3AC (Empty)', 'Sleeper (Empty)', 'General (Empty)'];

    const ctxClass = document.getElementById('chart-class-share');
    if (ctxClass) {
        if (classShareChartInstance) {
            classShareChartInstance.destroy();
        }
        
        classShareChartInstance = new Chart(ctxClass, {
            type: 'doughnut',
            data: {
                labels: chartLabels,
                datasets: [{
                    data: chartValues,
                    backgroundColor: [
                        '#0cbab1', // primary teal
                        '#0ea5e9', // light blue
                        '#6366f1', // indigo
                        '#f59e0b', // warning orange
                        '#64748b'  // slate gray
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            boxWidth: 12,
                            padding: 15,
                            font: { family: 'Outfit', size: 12, weight: '500' },
                            color: '#475569'
                        }
                    },
                    tooltip: {
                        titleFont: { family: 'Outfit', size: 13 },
                        bodyFont: { family: 'Outfit', size: 12 }
                    }
                },
                cutout: '70%'
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Current Path Highlighting for Sidebar
    const path = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-item');

    let activeFound = false;
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        // Simple logic for static HTML pages
        if (path.includes(href) && href !== 'index.html') {
            item.classList.add('active');
            activeFound = true;
        } else {
            item.classList.remove('active');
        }
    });

    // Default to Dashboard if no exact match (like root / or index.html)
    if (!activeFound) {
        navItems[0].classList.add('active');
    }

    // Initialize Charts if they exist on the page
    const weeklyChartCtx = document.getElementById('weeklyAttendanceChart');
    if (weeklyChartCtx && typeof Chart !== 'undefined') {
        new Chart(weeklyChartCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [{
                    label: 'Attendance %',
                    data: [92, 88, 95, 85, 90],
                    backgroundColor: '#4f46e5',
                    borderRadius: 4,
                    barThickness: 32
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { borderDash: [4, 4], color: '#e2e8f0' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    const trendChartCtx = document.getElementById('attendanceTrendChart');
    if (trendChartCtx && typeof Chart !== 'undefined') {
        new Chart(trendChartCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Class Avg',
                    data: [89, 91, 87, 92],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80,
                        max: 100,
                        grid: { borderDash: [4, 4], color: '#e2e8f0' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Animated Progress Bars
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });

    // Mark Attendance Action (Simulated)
    const submitBtn = document.getElementById('submitAttendanceBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Submitting...';
            submitBtn.style.opacity = '0.8';
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="bx bx-check-circle"></i> Attendance Submitted';
                submitBtn.classList.remove('btn-primary');
                submitBtn.style.backgroundColor = 'var(--success)';
                submitBtn.style.opacity = '1';

                // Reset after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="bx bx-save"></i> Submit Attendance';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.classList.add('btn-primary');
                    submitBtn.style.pointerEvents = 'auto';
                }, 3000);
            }, 1000);
        });
    }
});

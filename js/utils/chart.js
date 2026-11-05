// =====================================
// Collection Stats Chart (Without Library)
// =====================================

// =====================================
// Render Simple Bar Chart
// =====================================

function renderCollectionChart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Take data
    getCollectionStatistics().then(stats => {
        const data = [
            { label: 'Collected', value: stats.collected, color: '#65f0b2' },
            { label: 'Missing', value: stats.missing, color: '#ff6b81' }
        ];

        const maxValue = stats.totalDatabase || 1;
        const barHeight = 20;
        const gap = 12;
        const totalHeight = data.length * (barHeight + gap) + 20;

        container.innerHTML = `
            <div class="chart-container" style="padding:1rem 0;">
                <div class="chart-title">Collection Overview</div>
                <div class="chart-bars" style="display:flex;flex-direction:column;gap:${gap}px;padding:10px 0;">
                    ${data.map(item => `
                        <div class="chart-row" style="display:flex;align-items:center;gap:0.75rem;">
                            <span class="chart-label" style="font-size:0.8rem;font-weight:600;color:var(--color-text-muted);min-width:80px;">${item.label}</span>
                            <div class="chart-bar-track" style="flex:1;height:${barHeight}px;background:var(--border-color);border-radius:var(--radius-full);overflow:hidden;position:relative;">
                                <div class="chart-bar-fill" style="width:${(item.value / maxValue) * 100}%;height:100%;background:${item.color};border-radius:var(--radius-full);transition:width 1s ease;position:relative;">
                                    <span class="chart-bar-value" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:0.7rem;font-weight:700;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,0.3);">${item.value}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="chart-footer" style="display:flex;justify-content:space-between;font-size:0.7rem;color:var(--color-text-muted);padding-top:0.5rem;border-top:1px solid var(--border-color);">
                    <span>Total: ${stats.totalDatabase}</span>
                    <span>Completion: ${stats.completion}%</span>
                </div>
            </div>
        `;

        // Trigger animation after render
        setTimeout(() => {
            container.querySelectorAll('.chart-bar-fill').forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 50);
            });
        }, 100);
    });
}

// =====================================
// Render Donut Chart (Sederhana)
// =====================================

function renderDonutChart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    getCollectionStatistics().then(stats => {
        const total = stats.totalDatabase || 1;
        const collected = stats.collected;
        const percentage = stats.completion;

        const circumference = 2 * Math.PI * 40; // radius = 40
        const dashArray = (percentage / 100) * circumference;
        const dashGap = circumference - dashArray;

        container.innerHTML = `
            <div class="donut-container" style="display:flex;flex-direction:column;align-items:center;gap:0.5rem;padding:1rem;">
                <div style="position:relative;width:120px;height:120px;">
                    <svg viewBox="0 0 100 100" style="transform:rotate(-90deg);">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border-color)" stroke-width="12"/>
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#6aa8ff" stroke-width="12"
                            stroke-dasharray="${dashArray} ${dashGap}"
                            stroke-linecap="round"
                            style="transition:stroke-dasharray 1.5s ease;"
                        />
                    </svg>
                    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                        <span style="font-size:1.8rem;font-weight:800;font-family:var(--font-display);color:var(--color-text);">${percentage}%</span>
                        <span style="font-size:0.65rem;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.05em;">Collected</span>
                    </div>
                </div>
                <div style="display:flex;gap:1.5rem;font-size:0.75rem;color:var(--color-text-muted);">
                    <span>✅ ${collected} collected</span>
                    <span>❎ ${stats.missing} missing</span>
                </div>
            </div>
        `;
    });
}

// =====================================
// Chart Global
// =====================================

window.renderCollectionChart = renderCollectionChart;
window.renderDonutChart = renderDonutChart;
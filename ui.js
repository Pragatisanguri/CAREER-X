
const UI = {
    // Selectors
    grid: document.getElementById('opportunities-grid'),
    stats: {
        total: document.getElementById('stat-total'),
        eligible: document.getElementById('stat-eligible'),
        applied: document.getElementById('stat-applied'),
        interview: document.getElementById('stat-interview') // Using for 'In Progress' or specifically interview
    },

    // Icons mapping
    statusColors: {
        'To Apply': 'gray',
        'Applied': 'primary',
        'Interview': 'warning',
        'Selected': 'success',
        'Rejected': 'danger'
    },

    renderProfile(profile) {
        document.getElementById('profile-branch').value = profile.branch;
        document.getElementById('profile-cgpa').value = profile.cgpa;
    },

    renderStats(opportunities, profile) {
        // Calculate
        const total = opportunities.length;
        const applied = opportunities.filter(o => o.status === 'Applied').length;
        const interviews = opportunities.filter(o => o.status === 'Interview').length;
        const offers = opportunities.filter(o => o.status === 'Selected').length;

        let eligibleCount = 0;
        opportunities.forEach(opp => {
            const check = Eligibility.check(profile, opp);
            if (check.isEligible) eligibleCount++;
        });

        // Animate Numbers (Simple text update for now)
        this.stats.total.innerText = total;
        this.stats.eligible.innerText = eligibleCount;
        this.stats.applied.innerText = applied;
        this.stats.interview.innerText = interviews + offers; // 'In Progress' + output
    },

    renderOpportunities(opportunities, profile) {
        this.grid.innerHTML = '';

        if (opportunities.length === 0) {
            this.grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--gray);">
                    <ion-icon name="folder-open-outline" style="font-size: 3rem; margin-bottom: 1rem;"></ion-icon>
                    <h3>No opportunities found</h3>
                    <p>Add some companies or adjust your filters.</p>
                </div>
            `;
            return;
        }

        opportunities.forEach(opp => {
            const card = this.createCard(opp, profile);
            this.grid.appendChild(card);
        });
    },

    createCard(opp, profile) {
        const check = Eligibility.check(profile, opp);
        const card = document.createElement('div');
        card.className = 'glass opp-card fade-in';

        const statusOptions = ['To Apply', 'Applied', 'Interview', 'Selected', 'Rejected']
            .map(s => `<option value="${s}" ${opp.status === s ? 'selected' : ''}>${s}</option>`)
            .join('');

        card.innerHTML = `
            <div>
                <div class="opp-header">
                    <div class="company-name">${opp.company}</div>
                    <span class="role-badge">${opp.role}</span>
                </div>
                
                <div class="opp-details">
                    <div class="detail-row">
                        <ion-icon name="school-outline"></ion-icon>
                        <span>Min CGPA: ${opp.minCgpa}</span>
                    </div>
                    <div class="detail-row">
                        <ion-icon name="calendar-outline"></ion-icon>
                        <span>Deadline: ${opp.deadline || 'N/A'}</span>
                    </div>
                    <div class="detail-row">
                        <ion-icon name="git-branch-outline"></ion-icon>
                        <span style="font-size:0.8rem">${opp.eligibleBranches}</span>
                    </div>
                    
                    <div class="eligibility-tag ${check.isEligible ? 'eligible' : 'not-eligible'}">
                        <ion-icon name="${check.isEligible ? 'checkmark-circle' : 'alert-circle'}"></ion-icon>
                        ${check.isEligible ? 'Eligible' : 'Not Eligible'}
                    </div>
                     ${!check.isEligible ? `<div style="font-size:0.7rem; color:var(--danger); margin-top:2px;">${check.reason}</div>` : ''}
                </div>
            </div>

            <div class="status-select-wrapper">
                <label style="font-size:0.8rem; color:var(--gray);">Application Status</label>
                <select class="form-select status-change" data-id="${opp.id}" 
                    style="margin-top:0.2rem; border-left: 4px solid var(--${this.statusColors[opp.status] || 'gray'});">
                    ${statusOptions}
                </select>
                
                <div class="opp-actions">
                    <button class="btn-icon btn-delete" data-id="${opp.id}" title="Delete">
                        <ion-icon name="trash-outline"></ion-icon>
                    </button>
                </div>
            </div>
        `;

        // Attach events directly to elements to avoid event bubbling mess
        const select = card.querySelector('.status-change');
        select.addEventListener('change', (e) => {
            window.App.handleStatusChange(opp.id, e.target.value);
        });

        const delBtn = card.querySelector('.btn-delete');
        delBtn.addEventListener('click', () => {
            if (confirm(`Delete ${opp.company}?`)) {
                window.App.handleDelete(opp.id);
            }
        });

        return card;
    },

    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('careerx_theme', isDark ? 'dark' : 'light');
        const icon = document.querySelector('#theme-toggle ion-icon');
        icon.setAttribute('name', isDark ? 'sunny-outline' : 'moon-outline');
    },

    initTheme() {
        const savedTheme = localStorage.getItem('careerx_theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            document.querySelector('#theme-toggle ion-icon').setAttribute('name', 'sunny-outline');
        }
    }
};

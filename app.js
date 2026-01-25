
// Main Application Controller

const App = {
    init() {
        // Load Data
        this.profile = Storage.getProfile();
        this.opportunities = Storage.getOpportunities();

        // Initial Render
        UI.initTheme();
        UI.renderProfile(this.profile);
        this.renderAll();

        // Event Listeners
        this.setupEventListeners();

        // Expose for UI calls from innerHTML elements if needed (though we used direct binding in UI.js)
        window.App = this;
    },

    renderAll() {
        // Get current filter states
        const searchQuery = document.getElementById('search-input').value.toLowerCase();
        const statusFilter = document.getElementById('filter-status').value;
        const eligibilityFilter = document.getElementById('filter-eligibility').value;

        // Filter Logic
        let filtered = this.opportunities.filter(opp => {
            // 1. Search
            const matchesSearch = opp.company.toLowerCase().includes(searchQuery);

            // 2. Status
            const matchesStatus = statusFilter === 'All' || opp.status === statusFilter;

            // 3. Eligibility
            let matchesEligibility = true;
            if (eligibilityFilter !== 'All') {
                const check = Eligibility.check(this.profile, opp);
                if (eligibilityFilter === 'Eligible' && !check.isEligible) matchesEligibility = false;
                if (eligibilityFilter === 'Not Eligible' && check.isEligible) matchesEligibility = false;
            }

            return matchesSearch && matchesStatus && matchesEligibility;
        });

        UI.renderOpportunities(filtered, this.profile);
        UI.renderStats(this.opportunities, this.profile); // Stats always show total based on DB, or should they obey filters? Usually Dashboard stats are global.
    },

    setupEventListeners() {
        // 1. Profile Update
        document.getElementById('profile-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newProfile = {
                branch: document.getElementById('profile-branch').value.toUpperCase(),
                cgpa: parseFloat(document.getElementById('profile-cgpa').value)
            };
            this.profile = { ...this.profile, ...newProfile };
            Storage.saveProfile(this.profile);
            this.renderAll(); // Re-render to update eligibility tags
            alert('Profile updated! Eligibility recalculating...');
        });

        // 2. Add Opportunity
        document.getElementById('add-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newOpp = {
                company: document.getElementById('opp-company').value,
                role: document.getElementById('opp-role').value,
                minCgpa: parseFloat(document.getElementById('opp-cgpa').value),
                eligibleBranches: document.getElementById('opp-branches').value,
                deadline: document.getElementById('opp-deadline').value,
                status: 'To Apply' // Default
            };
            Storage.saveOpportunity(newOpp);
            this.opportunities = Storage.getOpportunities(); // Reload
            this.renderAll();
            e.target.reset();
        });

        // 3. Search & Filters
        ['search-input', 'filter-status', 'filter-eligibility'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => this.renderAll());
        });

        // 4. Dark Mode
        document.getElementById('theme-toggle').addEventListener('click', () => {
            UI.toggleTheme();
        });
    },

    // Actions called from UI
    handleStatusChange(id, newStatus) {
        Storage.updateStatus(id, newStatus);
        this.opportunities = Storage.getOpportunities(); // Reload local state
        this.renderAll();
    },

    handleDelete(id) {
        Storage.deleteOpportunity(id);
        this.opportunities = Storage.getOpportunities();
        this.renderAll();
    }
};

// Start App when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

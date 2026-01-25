
const Storage = {
    // Keys
    KEYS: {
        PROFILE: 'careerx_profile',
        OPPORTUNITIES: 'careerx_opportunities'
    },

    // Save Generic
    save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Get Generic
    get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    // Profile Methods
    getProfile() {
        return this.get(this.KEYS.PROFILE) || {
            name: 'Student',
            branch: 'CSE',
            cgpa: 0.0,
            goal: 'Placement'
        };
    },

    saveProfile(profile) {
        this.save(this.KEYS.PROFILE, profile);
    },

    // Opportunities Methods
    getOpportunities() {
        return this.get(this.KEYS.OPPORTUNITIES) || [];
    },

    saveOpportunity(opportunity) {
        const opportunities = this.getOpportunities();
        // Add ID if new
        if (!opportunity.id) {
            opportunity.id = Date.now().toString();
            opportunity.createdAt = new Date().toISOString();
        }
        opportunities.unshift(opportunity); // Add to top
        this.save(this.KEYS.OPPORTUNITIES, opportunities);
        return opportunity;
    },

    updateStatus(id, newStatus) {
        const opportunities = this.getOpportunities();
        const index = opportunities.findIndex(o => o.id === id);
        if (index !== -1) {
            opportunities[index].status = newStatus;
            this.save(this.KEYS.OPPORTUNITIES, opportunities);
            return true;
        }
        return false;
    },

    deleteOpportunity(id) {
        const opportunities = this.getOpportunities();
        const filtered = opportunities.filter(o => o.id !== id);
        this.save(this.KEYS.OPPORTUNITIES, filtered);
    },

    // Init with dummy data if empty (Optional, strictly for first run experience)
    init() {
        if (!localStorage.getItem(this.KEYS.OPPORTUNITIES)) {
            // Optional: Seed data or just leave empty
        }
    }
};

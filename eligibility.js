
const Eligibility = {
    /**
     * Checks if a student is eligible for a company
     * @param {Object} student - { branch: string, cgpa: number }
     * @param {Object} company - { eligibleBranches: string, minCgpa: number }
     * @returns {Object} - { isEligible: boolean, reason: string }
     */
    check(student, company) {
        const studentCGPA = parseFloat(student.cgpa);
        const companyCGPA = parseFloat(company.minCgpa);

        // 1. Check CGPA
        if (studentCGPA < companyCGPA) {
            return {
                isEligible: false,
                reason: `Min CGPA required: ${companyCGPA}`
            };
        }

        // 2. Check Branch
        // company.eligibleBranches could be "CSE, ECE, IT" or "All"
        const allowedBranches = company.eligibleBranches.toLowerCase();
        const studentBranch = student.branch.toLowerCase();

        if (allowedBranches.includes('all') || allowedBranches.includes(studentBranch)) {
            return {
                isEligible: true,
                reason: 'You meet all requirements'
            };
        } else {
            return {
                isEligible: false,
                reason: `Branch mismatch (Req: ${company.eligibleBranches})`
            };
        }
    }
};

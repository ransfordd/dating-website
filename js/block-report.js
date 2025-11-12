// Block and Report User Functionality

const BlockReport = {
    showOptions: function(userId, userName) {
        const modal = Components.Modal.create(
            `Options for ${userName}`,
            `
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <button class="btn btn-secondary" onclick="BlockReport.handleBlock(${userId}, '${userName}')" style="width: 100%; text-align: left; padding: 1rem;">
                        🚫 Block User
                    </button>
                    <button class="btn btn-secondary" onclick="BlockReport.handleReport(${userId}, '${userName}')" style="width: 100%; text-align: left; padding: 1rem;">
                        ⚠️ Report User
                    </button>
                </div>
            `
        );
    },

    handleBlock: async function(userId, userName) {
        const confirmed = confirm(`Are you sure you want to block ${userName}? You won't see their profile or receive messages from them.`);
        if (!confirmed) return;

        try {
            const result = await API.users.block(userId);
            if (result.success) {
                Toast.success(`${userName} has been blocked`);
                // Remove user from view
                const profileCard = document.querySelector(`[data-profile-id="${userId}"]`);
                if (profileCard) {
                    profileCard.remove();
                }
            } else {
                Toast.error(result.error || 'Failed to block user');
            }
        } catch (error) {
            Toast.error('An error occurred');
        }
    },

    handleReport: async function(userId, userName) {
        const reasons = [
            'Inappropriate content',
            'Harassment',
            'Spam or scam',
            'Fake profile',
            'Underage',
            'Other'
        ];

        const reasonOptions = reasons.map(reason => 
            `<option value="${reason}">${reason}</option>`
        ).join('');

        const modal = Components.Modal.create(
            `Report ${userName}`,
            `
                <form id="reportForm">
                    <div class="form-group">
                        <label for="reportReason">Reason for reporting</label>
                        <select id="reportReason" name="reason" required class="filter-select" style="width: 100%;">
                            <option value="">Select a reason</option>
                            ${reasonOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="reportDetails">Additional details (optional)</label>
                        <textarea id="reportDetails" name="details" rows="4" class="filter-select" style="width: 100%;" placeholder="Please provide any additional information..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="document.querySelector('.modal-overlay.show')?.querySelector('.modal-close')?.click()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit Report</button>
                    </div>
                </form>
            `
        );

        document.getElementById('reportForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const reason = document.getElementById('reportReason').value;
            const details = document.getElementById('reportDetails').value;

            try {
                const result = await API.users.report(userId, reason + (details ? ': ' + details : ''));
                if (result.success) {
                    Toast.success('Report submitted. Thank you for helping keep Ocean Love safe.');
                    modal.close();
                } else {
                    Toast.error(result.error || 'Failed to submit report');
                }
            } catch (error) {
                Toast.error('An error occurred');
            }
        });
    }
};


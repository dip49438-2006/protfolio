// Retrieve user data from localStorage
        const userDetails = JSON.parse(localStorage.getItem('formData'));

        if (userDetails) {
            const detailsContainer = document.getElementById('user-details');

            let detailsHTML = '';

            // Name
            if (userDetails.name) {
                detailsHTML += `
                    <div class="detail-item">
                        <div class="detail-icon"><i class="fas fa-user"></i></div>
                        <div>
                            <div class="detail-label">Name</div>
                            <div class="detail-value">${escapeHtml(userDetails.name)}</div>
                        </div>
                    </div>
                `;
            }

            // Email
            if (userDetails.email) {
                detailsHTML += `
                    <div class="detail-item">
                        <div class="detail-icon"><i class="fas fa-envelope"></i></div>
                        <div>
                            <div class="detail-label">Email</div>
                            <div class="detail-value"><a href="mailto:${escapeHtml(userDetails.email)}" style="color: inherit; text-decoration: none;">${escapeHtml(userDetails.email)}</a></div>
                        </div>
                    </div>
                `;
            }

            // Phone
            if (userDetails.phone) {
                detailsHTML += `
                    <div class="detail-item">
                        <div class="detail-icon"><i class="fas fa-phone"></i></div>
                        <div>
                            <div class="detail-label">Phone</div>
                            <div class="detail-value"><a href="tel:${escapeHtml(userDetails.phone)}" style="color: inherit; text-decoration: none;">${escapeHtml(userDetails.phone)}</a></div>
                        </div>
                    </div>
                `;
            }

            // Message
            if (userDetails.message) {
                detailsHTML += `
                    <div class="detail-item">
                        <div class="detail-icon"><i class="fas fa-comment"></i></div>
                        <div>
                            <div class="detail-label">Message</div>
                            <div class="detail-value">${escapeHtml(userDetails.message)}</div>
                        </div>
                    </div>
                `;
            }

            detailsContainer.innerHTML = detailsHTML;

            // Clear localStorage after display
            localStorage.removeItem('formData');
        } else {
            // If no data found, show a message
            document.getElementById('user-details').innerHTML = `
                <div class="detail-item">
                    <div class="detail-label" style="margin-bottom: 10px;">No form data found. Please submit the contact form first.</div>
                </div>
            `;
        }

        // Helper function to prevent XSS
        function escapeHtml(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, m => map[m]);
        }

        // Apply saved theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        if (savedTheme === 'light') {
            document.body.classList.add('light');
        }

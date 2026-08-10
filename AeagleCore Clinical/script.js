 /**
         * Simulates authentication mechanism and changes interface contexts smoothly.
         */
        function handleLogin(event) {
            event.preventDefault(); // Stop page reload

            const emailInput = document.getElementById('username').value;
            
            // Extract a clean display name from email input for personalized greeting
            let displayName = "Practitioner";
            let initials = "PR";
            
            if (emailInput.includes('@')) {
                const namePart = emailInput.split('@')[0];
                displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
                initials = namePart.substring(0, 2).toUpperCase();
            } else if (emailInput.length > 0) {
                displayName = emailInput;
                initials = emailInput.substring(0, 2).toUpperCase();
            }

            // Populate workspace text with user details
            document.getElementById('welcomeName').textContent = displayName;
            document.getElementById('userDisplayEmail').textContent = displayName;
            document.getElementById('avatarInitials').textContent = initials;

            // Simple interface state swap
            document.getElementById('loginView').classList.add('hidden');
            document.getElementById('dashboardView').classList.remove('hidden');
            
            // Adjust body alignment for the larger dashboard view
            document.body.style.alignItems = 'center';
        }

        /**
         * Reverts interface back to the authentication screen clearing data.
         */
        function handleLogout() {
            document.getElementById('loginForm').reset();
            document.getElementById('dashboardView').classList.add('hidden');
            document.getElementById('loginView').classList.remove('hidden');
        }
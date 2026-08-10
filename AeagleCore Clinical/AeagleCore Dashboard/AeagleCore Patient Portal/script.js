document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".content-section");
    const pageTitle = document.getElementById("page-title");
    
    // 1. Sidebar Tab Switching Engine
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Remove active classes from navigation items
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
            
            // Target elements switching
            const targetId = item.getAttribute("data-target");
            
            sections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.add("active");
                } else {
                    section.classList.remove("active");
                }
            });
            
            // Seamlessly sync the main Title header with the target navigation label
            pageTitle.textContent = item.innerText.replace(/\d+$/, '').trim(); 
        });
    });

    // 2. Clear Notifications logic
    const clearNotiBtn = document.getElementById("clear-noti-btn");
    const notiBadge = document.getElementById("noti-badge");
    const notifications = document.querySelectorAll(".notification-item");

    if (clearNotiBtn) {
        clearNotiBtn.addEventListener("click", () => {
            notifications.forEach(item => item.classList.remove("unread"));
            if (notiBadge) {
                notiBadge.style.display = "none";
            }
        });
    }

    // 3. Prescription Refill simulation click event
    const refillBtn = document.getElementById("request-refill-btn");
    if (refillBtn) {
        refillBtn.addEventListener("click", () => {
            alert("Your refill request has been sent to your primary care physician successfully.");
        });
    }
});

// 4. Global Action Simulations
function payBill() {
    alert("Redirecting securely to stripe payment interface to pay outstanding $120.00 balance.");
}
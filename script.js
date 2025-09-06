document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const loginForm = document.querySelector('.login-form');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update form labels based on selected tab
            const selectedTab = this.getAttribute('data-tab');
            updateFormLabels(selectedTab);
        });
    });
    
    function updateFormLabels(userType) {
        const usernameLabel = document.querySelector('label[for="username"]');
        const usernameInput = document.getElementById('username');
        
        // Check if elements exist before trying to modify them
        if (!usernameLabel || !usernameInput) {
            return;
        }
        
        switch(userType) {
            case 'student':
                usernameLabel.textContent = 'الرقم الجامعي';
                usernameInput.placeholder = 'أدخل الرقم الجامعي';
                break;
            case 'faculty':
                usernameLabel.textContent = 'رقم الهوية / الإقامة';
                usernameInput.placeholder = 'أدخل رقم الهوية أو الإقامة';
                break;
            case 'employee':
                usernameLabel.textContent = 'الرقم الوظيفي';
                usernameInput.placeholder = 'أدخل الرقم الوظيفي';
                break;
        }
    }
    
    // Form submission handler
    const newLoginForm = document.getElementById('loginForm');
    if (newLoginForm) {
        newLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('error-message');
            
            // Check if credentials match
            if (username === '2543932' && password === '12345678') {
                // Successful login - redirect to student profile page
                window.location.href = 'student-profile.html';
            } else {
                // Show error message
                errorMessage.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
                errorMessage.style.display = 'block';
                
                // Hide error message after 3 seconds
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                }, 3000);
            }
        });
    }
    
    function getArabicUserType(type) {
        switch(type) {
            case 'student': return 'طالب';
            case 'faculty': return 'عضو هيئة تدريس';
            case 'employee': return 'موظف';
            default: return 'مستخدم';
        }
    }
    
    // Add smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading animation for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 100);
    });
    
    // Quick links hover effect
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-5px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Initialize form with default student labels only if elements exist
    if (document.querySelector('label[for="username"]') && document.getElementById('username')) {
        updateFormLabels('student');
    }
});
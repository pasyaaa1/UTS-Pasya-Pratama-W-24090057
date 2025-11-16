document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email && password) {
                window.location.href = 'dashboard.html';
            }
        });
    }

    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            window.location.href = 'https://accounts.google.com/v3/signin/identifier?authuser=0&continue=https%3A%2F%2Fmyaccount.google.com%2F&ec=GAlAwAE&hl=id&service=accountsettings&flowName=GlifWebSignIn&flowEntry=AddSession&dsh=S-601258896%3A1763086152729386';
        });
    }

    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            window.location.href = 'https://www.facebook.com/login/?locale=id_ID';
        });
    }
});


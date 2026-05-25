// Popup
function openPopup() {
    document.getElementById('popupOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    document.getElementById('popupOverlay').classList.remove('active');
    document.body.style.overflow = '';
    // Reset form on close
    setTimeout(function() {
        document.getElementById('formContent').style.display = '';
        document.getElementById('formSuccess').style.display = 'none';
        document.getElementById('requestForm').reset();
        document.querySelectorAll('.error').forEach(function(el) { el.style.display = 'none'; });
    }, 300);
}

document.getElementById('popupOverlay').addEventListener('click', function(e) {
    if (e.target === this) closePopup();
});

// Mobile menu
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('active');
    document.body.style.overflow = document.getElementById('mobileMenu').classList.contains('active') ? 'hidden' : '';
}

// Phone mask
var phoneInput = document.getElementById('formPhone');
phoneInput.addEventListener('input', function(e) {
    var value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value[0] === '7' || value[0] === '8') {
            value = value.substring(1);
        }
        var formatted = '+7';
        if (value.length > 0) formatted += ' (' + value.substring(0, 3);
        if (value.length > 3) formatted += ') ' + value.substring(3, 6);
        if (value.length > 6) formatted += '-' + value.substring(6, 8);
        if (value.length > 8) formatted += '-' + value.substring(8, 10);
        e.target.value = formatted;
    }
});

// Form submission
function submitForm(e) {
    e.preventDefault();
    var valid = true;

    var name = document.getElementById('formName');
    var email = document.getElementById('formEmail');
    var phone = document.getElementById('formPhone');

    document.querySelectorAll('.error').forEach(function(el) { el.style.display = 'none'; });

    if (name.value.trim().length < 2) {
        document.getElementById('nameError').style.display = 'block';
        valid = false;
    }

    if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        document.getElementById('emailError').style.display = 'block';
        valid = false;
    }

    var phoneDigits = phone.value.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
        document.getElementById('phoneError').style.display = 'block';
        valid = false;
    }

    if (valid) {
        document.getElementById('formContent').style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
    }
}

// Close popup on Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePopup();
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
        var item = this.parentElement;
        var isActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(function(el) {
            el.classList.remove('active');
        });

        // Open clicked if was closed
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Teacher tabs
document.querySelectorAll('.teacher-tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.teacher-tab').forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');

        var subject = this.getAttribute('data-subject');
        document.querySelectorAll('.teacher-card').forEach(function(card) {
            if (subject === 'all' || card.getAttribute('data-subject') === subject) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Subject tags
document.querySelectorAll('.subject-tag').forEach(function(tag) {
    tag.addEventListener('click', function() {
        document.querySelectorAll('.subject-tag').forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
    });
});
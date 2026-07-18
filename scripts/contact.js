document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
        name: document.getElementById('fullName'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        message: document.getElementById('message')
    };

    const errors = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        phone: document.getElementById('phoneError'),
        message: document.getElementById('messageError')
    };

    function validateField(key, condition) {
        const input = fields[key];
        const error = errors[key];
        if (!input) return false;

        if (condition) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            if (error) error.style.display = 'none';
            return true;
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
            if (error) error.style.display = 'block';
            return false;
        }
    }

    if (fields.name) {
        fields.name.addEventListener('input', () => {
            validateField('name', fields.name.value.trim().length >= 3);
        });
    }

    if (fields.email) {
        fields.email.addEventListener('input', () => {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateField('email', regex.test(fields.email.value.trim()));
        });
    }

    if (fields.phone) {
        fields.phone.addEventListener('input', () => {
            const regex = /^\d+$/;
            const val = fields.phone.value.trim();
            validateField('phone', regex.test(val) && val.length >= 10);
        });
    }

    if (fields.message) {
        fields.message.addEventListener('input', () => {
            validateField('message', fields.message.value.trim().length > 0);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameOk = validateField('name', fields.name.value.trim().length >= 3);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailOk = validateField('email', emailRegex.test(fields.email.value.trim()));
        const phoneRegex = /^\d+$/;
        const phoneVal = fields.phone.value.trim();
        const isPhoneOk = validateField('phone', phoneRegex.test(phoneVal) && phoneVal.length >= 10);
        const isMsgOk = validateField('message', fields.message.value.trim().length > 0);

        const banner = document.getElementById('formMessage');
        if (isNameOk && isEmailOk && isPhoneOk && isMsgOk) {
            if (banner) {
                banner.className = "form-message-banner success";
                banner.innerText = "Transmission verified. Structured data sent successfully.";
                banner.style.display = 'block';
            }
            form.reset();
            Object.values(fields).forEach(f => {
                if(f) f.classList.remove('valid', 'invalid');
            });
            setTimeout(() => {
                if (banner) banner.style.display = 'none';
            }, 5000);
        } else {
            if (banner) {
                banner.className = "form-message-banner";
                banner.style.backgroundColor = "rgba(204, 78, 78, 0.15)";
                banner.style.color = "#CC4E4E";
                banner.innerText = "Verification failure. Review invalid parameters and re-submit.";
                banner.style.display = 'block';
            }
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const errorMsg = document.getElementById('errorMsg');

    form.addEventListener('submit', function(e) {
        let errors = [];
        errorMsg.style.display = 'none';
        errorMsg.innerHTML = '';

        // Full Name
        const fullname = form.fullname.value.trim();
        if (fullname.length < 3) {
            errors.push('Full Name must be at least 3 characters.');
        }

        // Email
        const email = form.email.value.trim();
        const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (!emailPattern.test(email)) {
            errors.push('Please enter a valid email address.');
        }

        // Password
        const password = form.password.value;
        if (password.length < 6) {
            errors.push('Password must be at least 6 characters.');
        }

        // Date of Birth
        const dob = form.dob.value;
        if (!dob) {
            errors.push('Date of Birth is required.');
        }

        // Gender
        if (!form.gender.value) {
            errors.push('Please select your gender.');
        }

        // Phone
        const phone = form.phone.value.trim();
        if (!/^\d{10}$/.test(phone)) {
            errors.push('Phone number must be 10 digits.');
        }

        // Address
        const address = form.address.value.trim();
        if (address.length < 5) {
            errors.push('Address must be at least 5 characters.');
        }

        // Course
        if (!form.course.value) {
            errors.push('Please select a course.');
        }

        // Agree to terms
        if (!form.agree.checked) {
            errors.push('You must agree to the terms and conditions.');
        }

        if (errors.length > 0) {
            e.preventDefault();
            errorMsg.innerHTML = errors.join('<br>');
            errorMsg.style.display = 'block';
        }
    });
});

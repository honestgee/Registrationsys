const studentDatabase = [];

$(document).ready(function() {
    $('#registrationForm').on('submit', function(event) {
        event.preventDefault();

        const $msgBox = $('#messageBox');
        $msgBox.addClass('hidden').removeClass('success-msg error-msg').html('');

        const fullName = $('#fullName').val().trim();
        const email = $('#email').val().trim();
        const password = $('#password').val();
        const confirmPassword = $('#confirmPassword').val();
        const gender = $('input[name="gender"]:checked').val();
        const course = $('#course').val();

        if (password !== confirmPassword) {
            $msgBox.addClass('error-msg').removeClass('hidden').html('Validation Failed: Passwords do not match.');
            return;
        }

        const studentData = {
            name: fullName,
            email: email,
            password: password,
            gender: gender,
            course: course,
            registrationDate: new Date().toISOString()
        };

        studentDatabase.push(studentData);

        $msgBox.addClass('success-msg').removeClass('hidden').html(
            `<strong>Registration Successful!</strong><br>` +
            `Welcome, ${studentData.name}. Stored inside database array.`
        );

        $('#registrationForm')[0].reset();
    });
});

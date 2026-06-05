// Form select
const form = document.querySelector("form");

// Submit event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get values
    const firstName = document.querySelector("input[name='first_name']").value.trim();
    const lastName = document.querySelector("input[name='last_name']").value.trim();
    const email = document.querySelector("input[name='email']").value.trim();
    const jobRole = document.querySelector("select[name='job_role']").value;
    const address = document.querySelector("textarea[name='address']").value.trim();
    const city = document.querySelector("input[name='city']").value.trim();
    const pincode = document.querySelector("input[name='pincode']").value.trim();
    const date = document.querySelector("input[name='date']").value;
    const cv = document.querySelector("input[name='cv']").files[0];

    // Validation
    if (!firstName || !lastName || !email || !jobRole || !address || !city || !pincode || !date || !cv) {
        alert("Please fill all fields!");
        return;
    }

    // Email check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter a valid email!");
        return;
    }

    // Pincode length check
    if (pincode.length < 4) {
        alert("Enter a valid pincode!");
        return;
    }

    // File type check
    const allowedTypes = ["application/pdf"];
    if (!allowedTypes.includes(cv.type)) {
        alert("Only PDF file allowed for CV!");
        return;
    }

    // Success
    alert("Application Submitted Successfully ✅");

    // Show data in console (for assignment)
    console.log({
        firstName,
        lastName,
        email,
        jobRole,
        address,
        city,
        pincode,
        date,
        cvName: cv.name
    });

    // Reset form
    form.reset();
});
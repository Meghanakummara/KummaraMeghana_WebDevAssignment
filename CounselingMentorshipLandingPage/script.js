
function scrollToForm() {
    document.querySelector('.booking').scrollIntoView({ behavior: 'smooth' });
}

function submitForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const grade = document.getElementById('grade').value;
    if (!name || !email || grade === 'Select Grade') {
        alert("Please fill all fields!");
    } else {
        alert("Thank you! We'll contact you shortly.");
    }
}

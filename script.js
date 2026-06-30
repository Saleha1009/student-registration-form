// 1. Array to store multiple student objects [cite: 31]
const students = [];

const form = document.getElementById('registrationForm');
const studentsList = document.getElementById('studentsList');

// 2. Event Listener for Form Submission [cite: 29]
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Collect Values [cite: 26]
    const name = document.getElementById('name').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const email = document.getElementById('email').value.trim();
    const genderElement = document.querySelector('input[name="gender"]:checked');
    const courseElements = document.querySelectorAll('input[name="course"]:checked');

    // 3. Validation Logic [cite: 16, 30]
    if (name === "") {
        alert("Name cannot be empty"); [cite: 17]
        return;
    }
    if (isNaN(age) || age < 18 || age > 60) {
        alert("Age must be between 18 and 60"); [cite: 18]
        return;
    }
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email"); [cite: 19]
        return;
    }
    if (!genderElement) {
        alert("Please select a gender"); [cite: 20]
        return;
    }
    if (courseElements.length === 0) {
        alert("At least one course must be selected"); [cite: 21]
        return;
    }

    // Process courses into an array
    const selectedCourses = [];
    courseElements.forEach(cb => selectedCourses.push(cb.value));

    // Create student object and add to array [cite: 31]
    const studentData = {
        name,
        age,
        email,
        gender: genderElement.value,
        courses: selectedCourses.join(", ")
    };

    students.push(studentData);
    
    // Clear form and update display [cite: 27]
    form.reset();
    displayStudents();
});

// 4. Function to display info using DOM methods and Loops [cite: 27, 28, 32, 33]
function displayStudents() {
    // Clear current display to avoid duplicates while re-rendering from array
    studentsList.innerHTML = "";

    // Use forEach loop to iterate through all students [cite: 32]
    students.forEach((student) => {
        // Create new dynamic block [cite: 28, 33]
        const card = document.createElement('div');
        card.className = 'student-card';

        card.innerHTML = `
            <strong>Name:</strong> ${student.name} <br>
            <strong>Age:</strong> ${student.age} <br>
            <strong>Email:</strong> ${student.email} <br>
            <strong>Gender:</strong> ${student.gender} <br>
            <strong>Courses:</strong> ${student.courses}
        `;

        // Append to the list [cite: 28]
        studentsList.appendChild(card);
    });
}
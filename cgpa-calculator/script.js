//SELECTING HTML ELEMENTS
const addCourseBtn = document.querySelector('.add-course-btn');
const calcBtn = document.querySelector('.calc-btn');
const courseContainer = document.querySelector('#course-container');

//MAPPING GRADE BOUNDARIES
const NSU_grades = {
    'A': 4.0, 'A-': 3.7, 
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7, 
    'D+': 1.3, 'D': 1.0, 'F': 0.0
};

const IUB_grades = {
    'A': 4.0, 'A-': 3.7, 
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7, 
    'D+': 1.3, 'D': 1.0, 'F': 0.0
};

const AIUB_grades = {
    'A': 4.0, 'A-': 3.75, 
    'B+': 3.50, 'B': 3.25,
    'C+': 3.0, 'C': 2.75, 
    'D+': 2.50, 'D': 2.25, 'F': 0.0
};

const BRAC_grades = {
    'A': 4.0, 'A-': 3.7, 
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7, 
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
};

//ADDING A NEW COURSE ROW
addCourseBtn.addEventListener('click', function () {
    const newRow = document.createElement('tr');
    newRow.className = 'curr-container';
    
    newRow.innerHTML = `
        <td>
            <input type="text" class="form-control mx-auto" placeholder="example: MAT350">
        </td>
        <td>
            <input type="number" class="form-control course-credits mx-auto" placeholder="example: 3">
        </td>
        <td>
            <input type="text" class="form-control course-grade mx-auto" placeholder="example: A">
        </td>
        <td>
            <button type="button" class="btn btn-danger remove-btn">X</button>
        </td>
    `;

    const inputBoxes = newRow.querySelectorAll('input');
    inputBoxes.forEach(function (input) {
        input.value = '';
    });

    courseContainer.appendChild(newRow);
});

//REMOVING A COURSE ROW
courseContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('remove-btn')) {
        const allRows = document.querySelectorAll('.curr-container');

        if (allRows.length > 1) {
            const rowToRemove = event.target.closest('.curr-container');
            rowToRemove.remove();
        } else {
            alert('You must keep at least one course row.');
        }
    }
});

//DOING THE CALCULATIONS
if (calcBtn) {
    calcBtn.addEventListener('click', function () {
        
        const universitySelect = document.getElementById('university');
        const selectedUni = universitySelect.value;
        
        //If "please fill up the necessary fields" if university is skipped then given an alert
        if (!selectedUni) {
            alert("please fill up the necessary fields");
            return; 
        }

        let activeGradeScale;
        if (selectedUni === 'NSU') {
            activeGradeScale = NSU_grades;
        } else if (selectedUni === 'IUB') {
            activeGradeScale = IUB_grades;
        } else if (selectedUni === 'AIUB') {
            activeGradeScale = AIUB_grades;
        } else if (selectedUni === 'BRAC') {
            activeGradeScale = BRAC_grades;
        }

        // Previous Semester values are optional, if left blank then it is considered as 0
        const prevCredits = parseFloat(document.getElementById('prev-credits').value) || 0;
        const prevCgpa = parseFloat(document.getElementById('prev-cgpa').value) || 0;
        
        let totalPoints = prevCredits * prevCgpa;
        let totalCredits = prevCredits;

        const rows = document.querySelectorAll('.curr-container');
        let dynamicRowValidationError = false;

        //If any course row is missing its specific credit or grade input values then gives an alert
        rows.forEach(function (row) {
            const creditInput = row.querySelector('.course-credits');
            const gradeInput = row.querySelector('.course-grade');

            if (!creditInput.value.trim() || !gradeInput.value.trim()) {
                dynamicRowValidationError = true;
            }
        });

        if (dynamicRowValidationError) {
            alert("please fill all credits and grades");
            return; 
        }

        //PERFORMING CALCULATIONS
        rows.forEach(function (row) {
            const creditInput = row.querySelector('.course-credits');
            const gradeInput = row.querySelector('.course-grade');

            const credits = parseFloat(creditInput.value);
            const grade = gradeInput.value.toUpperCase().trim();
            
            const points = activeGradeScale[grade];

            if (points !== undefined) {
                totalPoints = totalPoints + (points * credits);
                totalCredits = totalCredits + credits;
            } else {
                alert(`The grade "${grade}" is not recognized in this university scale.`);
                dynamicRowValidationError = true;
            }
        });

        if (dynamicRowValidationError) return;

        //UPDATING SCREEN VALUES
        document.getElementById('total-credits').innerText = totalCredits;
        document.getElementById('calculated-cgpa').innerText = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    });
}

// Automatically closes the university dropdown when the cursor is moved away
const uniSelect = document.getElementById('university');
uniSelect.addEventListener('mouseleave', () => {
    uniSelect.blur(); 
});
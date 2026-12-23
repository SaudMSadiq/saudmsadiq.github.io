// ======== Global State ========

// This array will hold all the course data exactly as loaded from the file
let allCourses = [];

// This array holds only the courses we want to show right now (after filtering)
let currentCourses = [];

// This variable remembers which course the user clicked on (by its ID)
let selectedCourseId = null;


// =================================
// Task 3: Course Class Definition
// =================================

// This class acts as a blueprint for every single course
class Course {
    // The constructor runs when we do: new Course (data)
    constructor(data) {
        this.id = data.id; // Save the course code
        this.title = data.title // Save the course name 
        this.department = data.department; // Save the epartment name
        this.level = data.level; // Save the course level
        this.credits = data.credits; // Save the credits
        this.instructor = data.instructor; // Save the instructor name
        this.description = data.description; // Save the course summary
        this.semester = data.semester; // Save the semester
  }

  // A helper to format the main text for the list item
  getListLabel() {
    return `${this.id} — ${this.title}`;
  }

  // A heloer to format the smaller text below the title
  getListSubLabel() {
    // We use ?? "?" to show a question mark if the level is missing
    return `${this.department} | Level ${this.level ?? "?"} | ${this.semester}`;
  }
}

// ==================================
// DOM ELEMENTS (Connecting to HTML)
// ==================================

const fileInput = document.getElementById("file-input"); // The input button where user uploads the file
const errorDiv = document.getElementById("error-msg"); // For showing error message

// The drop down menus for filtering
const filterDepartment = document.getElementById("filter-department");
const filterLevel = document.getElementById("filter-level");
const filterCredits = document.getElementById("filter-credits");
const filterInstructor = document.getElementById("filter-instructor");
const filterSemester = document.getElementById("filter-semester");

const sortSelect = document.getElementById("sort-select"); // Dropdown menu for sorting

const courseListUL = document.getElementById("course-list"); // Th area where the list of courses will appear
const courseDetailsDiv = document.getElementById("course-details-content"); // The area where the details of the selected course appears

// ========================
// HELPER: ERROR HANDLING
// ========================

// Shows an error box with a message
function showError(message) {
  errorDiv.textContent = message; // Set the text inside
  errorDiv.classList.remove("hidden"); // Remove the class that hides it
}

// Hides the error box
function clearError() {
  errorDiv.textContent = ""; //Clear the text
  errorDiv.classList.add("hidden"); // Add the class to hide it
}


// ==============================
//     File Loading (Task 2)
// ==============================

fileInput.addEventListener("change", handleFileSelect); //Run when user selects a file

function handleFileSelect(event) { // Listen for when user selects a file
    const file = event.target.files[0]; // Get the file selected by the user

    // If no file was selected, stop here
    if (!file) {
        showError("No file selected. Please choose a JSON file.");
        return;
    }

    clearError(); // Clear any old errors

    const reader = new FileReader(); // Used to read the files
  
    // Runs when file is read successfully
    reader.onload = function (e) {
        try {
            const textFromFile = e.target.result; // Get the text content of the file
            const rawData = JSON.parse(textFromFile); // Convert text into a JS Array
            
            // Makes sure the data is actually a list
            if (!Array.isArray(rawData)) {
                throw new Error("File is not a list of courses.");
            }

            // Create Course objects
            allCourses = rawData.map((obj) => new Course(obj));

            // Build filter dropdown options from the data (using Set)
            buildFilterOptions(allCourses);

            // Show the data on screen
            applyFiltersAndSort();

            // Instructions on details panel
            courseDetailsDiv.innerHTML = "<p>Select a course from the list to see details.</p>";
        } catch (err) {
            // If anyhting goes wrong, show an error
            console.error(err);
            showError("Invalid file format.");
            allCourses = [];
            currentCourses = [];
            renderCourseList(); // Update empty list
        }
    };

    // If file reading fails to load
    reader.onerror = function () {
        showError("Error reading file. Please try again.");
    };

    // Actually starts reading the file as text
    reader.readAsText(file);
}

// ======================================
// TASK 4 (Part 1): DROPDOWN GENERATION
// ======================================

// This function looks at all loaded courses and finds the unique categories
function buildFilterOptions(courses) {
    // We use a 'Set' because Sets only allow unique values (no duplicates)
    const deptSet = new Set();
    const levelSet = new Set();
    const creditSet = new Set();
    const instructorSet = new Set();
    const semesterSet = new Set();

    // Loops through every course and add its data to the Sets
    courses.forEach((c) => {
        if (c.department) deptSet.add(c.department);
        if (c.level) levelSet.add(c.level);
        if (c.credits) creditSet.add(c.credits);
        if (c.instructor) instructorSet.add(c.instructor);
        if (c.semester) semesterSet.add(c.semester);
    });

    // Helper to fill a select element
    function fillSelect(selectEl, values) {
        // Keep "All" option, remove others
        selectEl.options.length = 1; // Reset the menu to only have the first option ("All")

        // Convert Set to Array, Sort it A-Z and loop through
        Array.from(values).sort().forEach((val) => {
        const opt = document.createElement("option"); // Create <option>
        opt.value = val; // Set the valuse computer sees
        opt.textContent = val; // Set the text user sees
        selectEl.appendChild(opt); // Add to the dropdown
        });
    }

    // Run the helper for all 5 dropdowns
    fillSelect(filterDepartment, deptSet);
    fillSelect(filterLevel, levelSet);
    fillSelect(filterCredits, creditSet);
    fillSelect(filterInstructor, instructorSet);
    fillSelect(filterSemester, semesterSet);
}

// =================================
// TASK 4 (Part 2): FILTERING LOGIC
// =================================

// This function runs whenever a dropdown changes
function applyFiltersAndSort() {
    // If we have no data, just clear the list and stop
    if (allCourses.length === 0) {
        currentCourses = [];
        renderCourseList();
        return;
    }

    // Get the current value of all 5 dropdowns
    const selectedDept = filterDepartment.value;
    const selectedLevel = filterLevel.value;
    const selectedCredits = filterCredits.value;
    const selectedInstructor = filterInstructor.value;
    const selectedSemester = filterSemester.value;

    // Filter the main array to keep only courses that match all selected filters
    currentCourses = allCourses.filter((course) => {
        if (selectedDept !== "all" && course.department !== selectedDept)
            return false;
        // We use String() to ensure we are comparing text to text
        if (selectedLevel !== "all" && String(course.level) !== selectedLevel)
            return false;
        if (selectedCredits !== "all" && String(course.credits) !== selectedCredits)
            return false;
        if (selectedInstructor !== "all" && course.instructor !== selectedInstructor)
            return false;
        if (selectedSemester !== "all" && course.semester !== selectedSemester)
            return false;
        
        // If we passed all checks, keep this course
        return true;
    });

    // Sort according to the selected option
    applySort();

    // Show the list on the screen
    renderCourseList();
}

// ======================
// TASK 5: SORTING LOGIC
// ======================

function applySort() {
    const value = sortSelect.value; // Get the selected sort method
    
    // If list is empty, we can't sort
    if (currentCourses.length === 0) return;

    // The .sort() method tales a comparison function (a, b)
    currentCourses.sort((a, b) => {
        switch (value) {
            case "title-asc":
                return a.title.localeCompare(b.title); // Sort A-Z
            case "title-desc":
                return b.title.localeCompare(a.title); // Sort Z-A
            case "id-asc":
                return a.id.localeCompare(b.id); // Sort IDs Low-High
            case "id-desc":
                return b.id.localeCompare(a.id); //Sort IDs High-Low
            case "semester-asc":
                return compareSemesters(a.semester, b.semester); 
            case "semester-desc":
                return compareSemesters(b.semester, a.semester);
            default:
                return 0; // Do not change order
        }
    });
}

// Helper to compare eg "Fall 2025" vs "Winter 2026"
function compareSemesters(semA, semB) {
    // Map semester names to numbers so we can compare mathematically
    const order = {Winter: 1, Spring: 2, Summer: 3, Fall: 4};

    function parseSemester(str) {
        const parts = str.split(" ");
        return {
            term: order[parts[0]] || 0,
            year: Number (parts[1]) || 0
        };
    }

    const a = parseSemester(semA);
    const b = parseSemester(semB);

    // First compare years
    if (a.year !== b.year) {
        return a.year - b.year;
    }
    // If year are equal, compare the term
    return a.term - b.term;
}

// ===================
// RENDERING THE LIST
// ===================

function renderCourseList() {
    courseListUL.innerHTML = ""; // Wipe the HTML list clean

    if (currentCourses.length === 0) {
        courseListUL.innerHTML = "<li>No courses to display. Try changing the filters.</li>"
        return;
    }

    // Loop through filtered courses and create HTML for each 
    currentCourses.forEach((course) => {
        const li = document.createElement("li"); // Create list item
        li.classList.add("course-item"); // Add CSS class

        // Highlight if this is the currently selected course
        if (course.id === selectedCourseId) {
            li.classList.add("selected");
        }

        /**
        * Create the inner HTML for the list item
        * We use the methods from the course class
        */
        li.innerHTML = `
            <div class = "course-iteem-title"> ${course.getListLabel()}</div>
            <div class = "course-item-sub"> ${course.getListSubLabel()}</div>
        `;

        // Clicking a course shows details on the right
        li.addEventListener("click", () => {
            selectedCourseId = course.id;
            showCourseDetails(course); // Show details
            renderCourseList(); // Re-render list to update highlight color
        });

        courseListUL.appendChild(li); // Add to webpage
    });
}

// ============================
// TASK 7: INTERACTIVE DETAILS
// ============================

function showCourseDetails(course) {
  courseDetailsDiv.innerHTML = `
    <p><strong>ID:</strong> ${course.id}</p>
    <p><strong>Title:</strong> ${course.title}</p>
    <p><strong>Department:</strong> ${course.department}</p>
    <p><strong>Level:</strong> ${course.level}</p>
    <p><strong>Credits:</strong> ${course.credits}</p>
    <p><strong>Instructor:</strong> ${course.instructor}</p>
    <p><strong>Semester:</strong> ${course.semester}</p>

    <p><strong>Description:</strong></p>
    <p>${course.description}</p>
  `;
}

// =====================================
// EVENT LISTENERS FOR FILTERS AND SORT
// =====================================

// Attach the "change" event to all dropdowns so they trigger filtering
[filterDepartment, filterLevel, filterCredits, filterInstructor, filterSemester].forEach((el) => {
    el.addEventListener("change", applyFiltersAndSort);
});

allCourses=[
  {
    "id": "CS101",
    "title": "Introduction to Computer Science",
    "department": "Computer Science",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Alice Kim",
    "description": "An introduction to computational thinking, algorithms, and problem-solving.",
    "semester": "Fall 2025"
  },
  {
    "id": "CS205",
    "title": "Data Structures",
    "department": "Computer Science",
    "level": 200,
    "credits": 4,
    "instructor": "Prof. David Lee",
    "description": "Covers lists, trees, graphs, and hash tables with analysis of algorithms.",
    "semester": "Winter 2026"
  },
  {
    "id": "CS220",
    "title": "Computer Architecture",
    "department": "Computer Science",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Helen Brooks",
    "description": "Introduction to digital logic, processors, memory hierarchies, and assembly programming.",
    "semester": "Spring 2026"
  },
  {
    "id": "CS310",
    "title": "Operating Systems",
    "department": "Computer Science",
    "level": 300,
    "credits": 4,
    "instructor": "Dr. Omar Singh",
    "description": "Covers processes, memory management, concurrency, and file systems.",
    "semester": "Fall 2026"
  },
  {
    "id": "CS330",
    "title": "Algorithms",
    "department": "Computer Science",
    "level": 300,
    "credits": 3,
    "instructor": "Prof. Linda Park",
    "description": "Algorithm design, complexity analysis, sorting, searching, and graph algorithms.",
    "semester": "Winter 2026"
  },
  {
    "id": "CS340",
    "title": "Database Systems",
    "department": "Computer Science",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Kevin Wu",
    "description": "Relational databases, SQL, transactions, and data modeling.",
    "semester": "Spring 2026"
  },
  {
    "id": "CS360",
    "title": "Web Development",
    "department": "Computer Science",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Maria Lopez",
    "description": "Frontend and backend development using modern web technologies.",
    "semester": "Fall 2025"
  },
  {
    "id": "CS410",
    "title": "Machine Learning",
    "department": "Computer Science",
    "level": 400,
    "credits": 4,
    "instructor": "Prof. Isaac Turner",
    "description": "Supervised and unsupervised learning, neural networks, and evaluation methods.",
    "semester": "Fall 2026"
  },
  {
    "id": "CS420",
    "title": "Software Engineering",
    "department": "Computer Science",
    "level": 400,
    "credits": 3,
    "instructor": "Dr. Amanda Scott",
    "description": "Software lifecycle, design patterns, testing, and project management.",
    "semester": "Winter 2026"
  },
  {
    "id": "CS450",
    "title": "Artificial Intelligence",
    "department": "Computer Science",
    "level": 400,
    "credits": 3,
    "instructor": "Dr. Noah Clarke",
    "description": "Search algorithms, reasoning, planning, and intelligent agents.",
    "semester": "Spring 2026"
  },
  {
    "id": "MATH120",
    "title": "Calculus I",
    "department": "Mathematics",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Sarah Patel",
    "description": "Differentiation and integration of functions of one variable.",
    "semester": "Fall 2025"
  },
  {
    "id": "MATH130",
    "title": "Calculus II",
    "department": "Mathematics",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Daniel Cho",
    "description": "Techniques of integration, series, and parametric equations.",
    "semester": "Winter 2026"
  },
  {
    "id": "MATH140",
    "title": "Discrete Mathematics",
    "department": "Mathematics",
    "level": 100,
    "credits": 3,
    "instructor": "Prof. Rachel Li",
    "description": "Logic, sets, combinatorics, and graph theory.",
    "semester": "Spring 2026"
  },
  {
    "id": "MATH240",
    "title": "Probability",
    "department": "Mathematics",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Kevin Douglas",
    "description": "Probability spaces, distributions, expectations, and applications.",
    "semester": "Fall 2026"
  },
  {
    "id": "MATH250",
    "title": "Linear Algebra",
    "department": "Mathematics",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Thomas Nguyen",
    "description": "Matrix theory, vector spaces, eigenvalues, and linear transformations.",
    "semester": "Fall 2025"
  },
  {
    "id": "MATH310",
    "title": "Real Analysis",
    "department": "Mathematics",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Hannah Foster",
    "description": "Sequences, limits, continuity, differentiation, and integration theory.",
    "semester": "Winter 2026"
  },
  {
    "id": "MATH330",
    "title": "Numerical Methods",
    "department": "Mathematics",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Oliver Bennett",
    "description": "Approximation, numerical differentiation, integration, and linear systems.",
    "semester": "Spring 2026"
  },
  {
    "id": "MATH410",
    "title": "Abstract Algebra",
    "department": "Mathematics",
    "level": 400,
    "credits": 3,
    "instructor": "Prof. Priya Menon",
    "description": "Groups, rings, fields, and algebraic structures.",
    "semester": "Fall 2026"
  },
  {
    "id": "ENG110",
    "title": "Academic Writing",
    "department": "English",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Rebecca Moore",
    "description": "Develops academic reading, writing, argumentation, and critical thinking.",
    "semester": "Winter 2026"
  },
  {
    "id": "ENG150",
    "title": "Introduction to Literature",
    "department": "English",
    "level": 100,
    "credits": 3,
    "instructor": "Prof. Samuel Wright",
    "description": "Study of poetry, drama, and fiction across historical periods.",
    "semester": "Fall 2025"
  },
  {
    "id": "ENG220",
    "title": "Creative Writing",
    "department": "English",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Nina Hart",
    "description": "Writing short fiction, poetry, and creative nonfiction.",
    "semester": "Spring 2026"
  },
  {
    "id": "HIST210",
    "title": "World History Since 1500",
    "department": "History",
    "level": 200,
    "credits": 3,
    "instructor": "Prof. Michael Thompson",
    "description": "A global survey of major events from 1500 to the modern era.",
    "semester": "Fall 2025"
  },
  {
    "id": "HIST240",
    "title": "History of Science",
    "department": "History",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Joanna Reed",
    "description": "History of scientific ideas from antiquity to modern times.",
    "semester": "Winter 2026"
  },
  {
    "id": "HIST320",
    "title": "Modern European History",
    "department": "History",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Henry Wallace",
    "description": "Political, cultural, and social developments in Europe since 1800.",
    "semester": "Spring 2026"
  },
  {
    "id": "PSY101",
    "title": "Introduction to Psychology",
    "department": "Psychology",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Jason Rivera",
    "description": "Overview of human behavior, cognition, and emotion.",
    "semester": "Fall 2025"
  },
  {
    "id": "PSY150",
    "title": "Developmental Psychology",
    "department": "Psychology",
    "level": 100,
    "credits": 3,
    "instructor": "Dr. Megan Collins",
    "description": "Human development from infancy through adulthood.",
    "semester": "Winter 2026"
  },
  {
    "id": "PSY230",
    "title": "Cognitive Psychology",
    "department": "Psychology",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Lucas Patel",
    "description": "Perception, memory, language, and problem-solving.",
    "semester": "Spring 2026"
  },
  {
    "id": "PSY340",
    "title": "Abnormal Psychology",
    "department": "Psychology",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Vivian Zhang",
    "description": "Psychological disorders, diagnosis, and treatment.",
    "semester": "Fall 2026"
  },
  {
    "id": "BIO130",
    "title": "Introduction to Biology",
    "department": "Biology",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Emily Chen",
    "description": "Cell structure, genetics, evolution, and ecology.",
    "semester": "Winter 2026"
  },
  {
    "id": "BIO140",
    "title": "Human Anatomy",
    "department": "Biology",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Patrick Evans",
    "description": "Structure and function of major human body systems.",
    "semester": "Fall 2025"
  },
  {
    "id": "BIO210",
    "title": "Microbiology",
    "department": "Biology",
    "level": 200,
    "credits": 4,
    "instructor": "Dr. Angela Brooks",
    "description": "Study of microorganisms and their impacts.",
    "semester": "Spring 2026"
  },
  {
    "id": "BIO320",
    "title": "Genetics",
    "department": "Biology",
    "level": 300,
    "credits": 4,
    "instructor": "Dr. Wesley Grant",
    "description": "Mendelian genetics, molecular genetics, and genomics.",
    "semester": "Fall 2026"
  },
  {
    "id": "CHEM100",
    "title": "General Chemistry I",
    "department": "Chemistry",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Olivia Pearson",
    "description": "Atomic structure, bonding, reactions, and stoichiometry.",
    "semester": "Fall 2025"
  },
  {
    "id": "CHEM110",
    "title": "General Chemistry II",
    "department": "Chemistry",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Mark Reynolds",
    "description": "Thermodynamics, kinetics, equilibrium, and electrochemistry.",
    "semester": "Winter 2026"
  },
  {
    "id": "CHEM220",
    "title": "Organic Chemistry I",
    "department": "Chemistry",
    "level": 200,
    "credits": 4,
    "instructor": "Dr. Fiona Harper",
    "description": "Structure, properties, and reactions of organic molecules.",
    "semester": "Spring 2026"
  },
  {
    "id": "CHEM310",
    "title": "Biochemistry",
    "department": "Chemistry",
    "level": 300,
    "credits": 4,
    "instructor": "Dr. Daniel Ruiz",
    "description": "Proteins, enzymes, metabolism, and molecular biology.",
    "semester": "Fall 2026"
  },
  {
    "id": "PHYS100",
    "title": "Physics I",
    "department": "Physics",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Julia Adams",
    "description": "Mechanics, motion, forces, and energy.",
    "semester": "Fall 2025"
  },
  {
    "id": "PHYS110",
    "title": "Physics II",
    "department": "Physics",
    "level": 100,
    "credits": 4,
    "instructor": "Dr. Michael Ortiz",
    "description": "Electricity, magnetism, and waves.",
    "semester": "Winter 2026"
  },
  {
    "id": "PHYS220",
    "title": "Modern Physics",
    "department": "Physics",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Catherine Wood",
    "description": "Relativity, quantum mechanics, and atomic theory.",
    "semester": "Spring 2026"
  },
  {
    "id": "PHYS330",
    "title": "Astrophysics",
    "department": "Physics",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Benjamin Hall",
    "description": "Stellar evolution, galaxies, and cosmology.",
    "semester": "Fall 2026"
  },
  {
    "id": "ECON101",
    "title": "Introduction to Economics",
    "department": "Economics",
    "level": 100,
    "credits": 3,
    "instructor": "Prof. Lisa Monroe",
    "description": "Basic concepts of macroeconomics and microeconomics.",
    "semester": "Fall 2025"
  },
  {
    "id": "ECON201",
    "title": "Microeconomics",
    "department": "Economics",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Angela Morris",
    "description": "Consumer behavior, markets, and price theory.",
    "semester": "Winter 2026"
  },
  {
    "id": "ECON220",
    "title": "Macroeconomics",
    "department": "Economics",
    "level": 200,
    "credits": 3,
    "instructor": "Dr. Brian Carter",
    "description": "National income, inflation, unemployment, and economic growth.",
    "semester": "Spring 2026"
  },
  {
    "id": "ECON320",
    "title": "Econometrics",
    "department": "Economics",
    "level": 300,
    "credits": 3,
    "instructor": "Dr. Sylvia Ramos",
    "description": "Statistical modeling, regression, and economic data analysis.",
    "semester": "Fall 2026"
  },
  {
    "id": "ART150",
    "title": "Introduction to Digital Media",
    "department": "Art",
    "level": 100,
    "credits": 3,
    "instructor": "Prof. Liam Carter",
    "description": "Explores digital art tools, design principles, and creative workflows.",
    "semester": "Fall 2025"
  },
  {
    "id": "ART210",
    "title": "Drawing I",
    "department": "Art",
    "level": 200,
    "credits": 3,
    "instructor": "Prof. Hannah Wood",
    "description": "Fundamental drawing techniques with charcoal and ink.",
    "semester": "Winter 2026"
  },
  {
    "id": "ART260",
    "title": "Photography",
    "department": "Art",
    "level": 200,
    "credits": 3,
    "instructor": null,
    "description": "Digital and film photography principles and creative composition.",
    "semester": "Spring 2026"
  },
  {
    "id": "ART310",
    "title": "Graphic Design",
    "department": "Art",
    "level": 300,
    "credits": 3,
    "instructor": null,
    "description": "Design theory, typography, branding, and visual communication.",
    "semester": "Fall 2026"
  }
]
.map(x=>new Course(x));buildFilterOptions(allCourses);applyFiltersAndSort();

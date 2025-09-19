const center = document.getElementById("center-area");
const btnStud = document.getElementById("studId");
const btnProg = document.getElementById("progId");
const btnSub = document.getElementById("subId");
const btnYearsSem = document.getElementById("ysId");
const btnadd = document.getElementById('btn-add');
const form = document.querySelector("#dynamicForm");

async function getStudentsData() {   
    try {
        const response = await fetch("../api/Students/getStudents.php");
        if (!response.ok) throw new Error(`Network error: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('student data: ' , data);          
        return data;
    } catch (error) {
        console.error("Error fetching students:", error);
    }
}

async function getProgramsData() {
    try {
        const response = await fetch("../api/Programs/getPrograms.php");
        if (!response.ok) throw new Error(`Network error: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('program data: ' , data);        
        return data;
    } catch (error) {
        console.error("Error fetching program:", error);
    }
}

async function getSubjectsData() {
    try {
        const response = await fetch("../api/Subjects/getSubjects.php");
        if (!response.ok) throw new Error(`Network error: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('subjects data: ' , data);        
        return data;
    } catch (error) {
        console.error("Error fetching subjects:", error);
    }
}

async function getYearsData() {
    try {
        const response = await fetch("../api/Year&Semester/getYears.php");
        if (!response.ok) throw new Error(`Network error: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('years data: ' , data);        
        return data;
    } catch (error) {
        console.error("Error fetching years:", error);
    }
}

async function getSemestersData() {
    try {
        const response = await fetch("../api/Year&Semester/getSemesters.php");
        if (!response.ok) throw new Error(`Network error: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('Semesters data: ' , data);        
        return data;
    } catch (error) {
        console.error("Error fetching semesters:", error);
    }
}

async function addingData(data, formAction, mode = "") {
    const form = document.querySelector("#dynamicForm");
    const addSubmit = document.getElementById("input-table");
    addSubmit.innerHTML = "";

    // store the action in data-action
    form.setAttribute("data-action", formAction);

    const institutes = [
        { ins_id: 1, ins_name: "College of Engineering" },
        { ins_id: 2, ins_name: "College of Information Technology" },
        { ins_id: 3, ins_name: "College of Business" },
        { ins_id: 4, ins_name: "College of Education" },
        { ins_id: 5, ins_name: "College of Arts and Sciences" }
    ];

    let programList = [];
    if (mode === "student") programList = await getProgramsData();

    let semestersList = [];
    if (mode === "subject") semestersList = await getSemestersData();

    for (const keyValue of Object.keys(data[0])) {
        const row = document.createElement("tr");
        const tdKey = document.createElement("td");
        tdKey.textContent = keyValue;
        tdKey.style.fontWeight = "bold";

        const tdInput = document.createElement("td");

        if (keyValue === "program_name") {
            if (mode === "program") {                
                const input = document.createElement("input");
                input.type = "text";
                input.name = keyValue;
                input.required = true;
                input.placeholder = "Enter Program Name";
                tdInput.appendChild(input);
            } else if (mode === "student") {            
                const select = document.createElement("select");
                select.name = "program_id"; 
                select.required = true;
                programList.forEach(prog => {
                    const opt = document.createElement("option");
                    opt.value = prog.program_id;
                    opt.textContent = prog.program_name;
                    select.appendChild(opt);
                });
                tdInput.appendChild(select);
            }
        } else if (keyValue === "ins_name" && mode === "program") {           
            const select = document.createElement("select");
            select.name = "ins_id"; 
            select.required = true;
            institutes.forEach(ins => {
                const opt = document.createElement("option");
                opt.value = ins.ins_id;
                opt.textContent = ins.ins_name;
                select.appendChild(opt);
            });
            tdInput.appendChild(select);
        } else if (keyValue === "sem_name" && mode === "subject") {
            const select = document.createElement("select");
            select.name = "sem_id"; 
            select.required = true;           
            const groups = {};
            semestersList.forEach(sem => {
                if (!groups[sem.sem_name]) groups[sem.sem_name] = document.createElement("optgroup");
                groups[sem.sem_name].label = sem.sem_name;
                const opt = document.createElement("option");
                opt.value = sem.sem_id;
                opt.textContent = sem.sem_name;
                groups[sem.sem_name].appendChild(opt);
            });
            Object.values(groups).forEach(group => select.appendChild(group));
            tdInput.appendChild(select);
        } else {   
            const input = document.createElement("input");
            input.type = "text";
            input.name = keyValue;
            input.required = true;
            tdInput.appendChild(input);
        }

        row.appendChild(tdKey);
        row.appendChild(tdInput);
        addSubmit.appendChild(row);
    }

    // Submit button
    const rowBtn = document.createElement("tr");
    const tdBtn = document.createElement("td");
    tdBtn.colSpan = 2;
    tdBtn.style.textAlign = "center";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Save";

    submitBtn.addEventListener("click", () => {
        form.action = form.getAttribute("data-action");
    });

    tdBtn.appendChild(submitBtn);
    rowBtn.appendChild(tdBtn);
    addSubmit.appendChild(rowBtn);
}

async function addingYearandSemesters() {
    const form = document.querySelector("#dynamicForm");
    const addSubmit = document.getElementById("input-table");
    addSubmit.innerHTML = "";

    // Dropdown to choose table
    const row = document.createElement("tr");
    const tdKey = document.createElement("td");
    tdKey.textContent = "Choose Table";
    tdKey.style.fontWeight = "bold";

    const tdInput = document.createElement("td");
    const select = document.createElement("select");
    select.id = "yearSemesterSelect";
    select.required = true;

    ["", "year", "semester"].forEach(val => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val === "" ? "-- Select --" : val.charAt(0).toUpperCase() + val.slice(1);
        select.appendChild(opt);
    });

    tdInput.appendChild(select);
    row.appendChild(tdKey);
    row.appendChild(tdInput);
    addSubmit.appendChild(row);

    const dynamicRow = document.createElement("tr");
    const dynamicTd = document.createElement("td");
    dynamicTd.colSpan = 2;
    dynamicTd.id = "dynamicField";
    dynamicRow.appendChild(dynamicTd);
    addSubmit.appendChild(dynamicRow);

    select.addEventListener("change", async () => {
        const choice = select.value;
        const dynamicField = document.getElementById("dynamicField");
        dynamicField.innerHTML = "";
        if (choice === "year") {
            const yearsData = await getYearsData();
            if (!yearsData || yearsData.length === 0) return;
            form.setAttribute("data-action", "../api/Year&Semester/addYears.php");
            Object.keys(yearsData[0]).forEach(col => {
                const row = document.createElement("tr");
                const tdKey = document.createElement("td");
                tdKey.textContent = col;
                tdKey.style.fontWeight = "bold";
                const tdInput = document.createElement("td");
                const input = document.createElement("input");
                input.type = "text";
                input.name = col;
                input.required = true;
                tdInput.appendChild(input);
                row.appendChild(tdKey);
                row.appendChild(tdInput);
                dynamicField.appendChild(row);
            });
        } else if (choice === "semester") {
            const semestersData = await getSemestersData();
            if (!semestersData || semestersData.length === 0) return;
            form.setAttribute("data-action", "../api/Year&Semester/addSemesters.php");
            Object.keys(semestersData[0]).forEach(col => {
                const row = document.createElement("tr");
                const tdKey = document.createElement("td");
                tdKey.textContent = col;
                tdKey.style.fontWeight = "bold";
                const tdInput = document.createElement("td");
                const input = document.createElement("input");
                input.type = "text";
                input.name = col;
                input.required = true;
                tdInput.appendChild(input);
                row.appendChild(tdKey);
                row.appendChild(tdInput);
                dynamicField.appendChild(row);
            });
        }
    });

    // Save button
    const rowBtn = document.createElement("tr");
    const tdBtn = document.createElement("td");
    tdBtn.colSpan = 2;
    tdBtn.style.textAlign = "center";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Save";
    submitBtn.addEventListener("click", () => {
        const choice = select.value;
        if(choice === "year") form.action = "../api/Year&Semester/addYears.php";
        else if(choice === "semester") form.action = "../api/Year&Semester/addSemesters.php";
    });

    tdBtn.appendChild(submitBtn);
    rowBtn.appendChild(tdBtn);
    addSubmit.appendChild(rowBtn);
}

// Students button
btnStud.addEventListener("click", async () => {
    const data = await getStudentsData();
    document.querySelector("#Table thead").innerHTML = "";
    document.querySelector("#Table tbody").innerHTML = "";
    await addingData(data, "../api/Students/addStudents.php", "student");
    recordTable(data, "Students Records", "student"); // ✅ pass mode
});

// Programs button
btnProg.addEventListener("click", async () => {
    const data = await getProgramsData();
    document.querySelector("#Table thead").innerHTML = "";
    document.querySelector("#Table tbody").innerHTML = "";
    await addingData(data, "../api/Programs/addPrograms.php", "program");
    recordTable(data, "Programs Records", "program"); // ✅ pass mode
});

// Subjects button
btnSub.addEventListener("click", async () => {
    const data = await getSubjectsData();
    document.querySelector("#Table thead").innerHTML = "";
    document.querySelector("#Table tbody").innerHTML = "";
    await addingData(data, "../api/Subjects/addSubjects.php", "subject");
    recordTable(data, "Subjects Records", "subject"); // ✅ pass mode
});

// Years & Semesters button
btnYearsSem.addEventListener("click", async () => {
    try {
        const yearsData = await getYearsData();
        const semestersData = await getSemestersData();
        document.querySelector("#Table thead").innerHTML = "";
        document.querySelector("#Table tbody").innerHTML = "";
        recordTable(yearsData, "Years", "year"); // ✅ pass mode
        recordTable(semestersData, "Semesters", "semester"); // ✅ pass mode
        addingYearandSemesters();
    } catch (error) {
        console.error("Error loading Years and Semesters:", error);
    }
});

function recordTable(records, sectionLabel = null, mode = "") {
    const table = document.querySelector("#Table");
    const tableHead = table.querySelector("thead") || table.createTHead();
    const tableBody = table.querySelector("#Table tbody");

    if (!sectionLabel) {
        tableHead.innerHTML = "";
        tableBody.innerHTML = "";
    }

    if (sectionLabel) {
        const trSection = document.createElement("tr");
        const tdSection = document.createElement("td");
        tdSection.colSpan = Object.keys(records[0]).length + 1;
        tdSection.textContent = sectionLabel.toUpperCase();
        tdSection.style.fontWeight = "bold";
        tdSection.style.background = "white";
        tdSection.style.textAlign = "center";       
        trSection.appendChild(tdSection);
        tableBody.appendChild(trSection);

        const trHead = document.createElement("tr");
        Object.keys(records[0]).forEach(key => {
            const th = document.createElement("th");
            th.textContent = key;
            trHead.appendChild(th);           
        });
        const thAction = document.createElement("th");
        thAction.textContent = "Actions";
        trHead.appendChild(thAction);
        tableBody.appendChild(trHead);
    }

    records.forEach(record => {
        const tr = document.createElement("tr");
        Object.values(record).forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);       
        });

        const tdAction = document.createElement("td");

      // EDIT BUTTON
        const btnUpdate = document.createElement("button");
        btnUpdate.textContent = "Edit";
        btnUpdate.style.background = "blue";
        btnUpdate.style.color = "white";
        btnUpdate.style.marginRight = "5px";

        btnUpdate.addEventListener("click", async () => {
            const form = document.querySelector("#dynamicForm");
            const addSubmit = document.getElementById("input-table");
            addSubmit.innerHTML = ""; // Clear previous inputs

            // 1. Populate modal form with current record values
            Object.keys(record).forEach(key => {
                const row = document.createElement("tr");

                const tdLabel = document.createElement("td");
                tdLabel.textContent = key;
                tdLabel.style.fontWeight = "bold";

                const tdInput = document.createElement("td");
                const input = document.createElement("input");
                input.type = "text";
                input.name = key;
                input.value = record[key]; // pre-fill
                input.required = true;
                tdInput.appendChild(input);

                row.appendChild(tdLabel);
                row.appendChild(tdInput);
                addSubmit.appendChild(row);
            });

            // 2. Set form action based on mode
            const urlMap = {
                student: "../api/Students/updateStudent.php",
                program: "../api/Programs/updateProgram.php",
                subject: "../api/Subjects/updateSubject.php",
                year: "../api/Year&Semester/updateYear.php",
                semester: "../api/Year&Semester/updateSemester.php"
            };
            form.setAttribute("data-action", urlMap[mode]);

            // Store the current row to update after submit
            form.dataset.currentRowId = record[Object.keys(record)[0]]; // assuming first key is ID
            form.dataset.mode = mode;

            // 3. Show the modal
            document.getElementById("modal").style.display = "block";
        });

        // FORM SUBMISSION FOR EDIT
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const action = form.getAttribute("data-action");
            const mode = form.dataset.mode;
            const currentRowId = form.dataset.currentRowId;

            try {
                const response = await fetch(action, { method: "POST", body: formData });
                const result = await response.json();
                alert(result.message);

                if (result.status === "success") {
                    // 1. Update the row in the table without reloading
                    const tableRows = document.querySelectorAll("#Table tbody tr");
                    tableRows.forEach(tr => {
                        if (tr.firstChild.textContent == currentRowId) {
                            Object.keys(record).forEach((key, index) => {
                                const inputVal = formData.get(key);
                                tr.children[index].textContent = inputVal;
                            });
                        }
                    });

                    // 2. Close the modal
                    document.getElementById("modal").style.display = "none";
                }
            } catch (err) {
                console.error("Error updating record:", err);
                alert("Error updating record. Check console for details.");
            }
        });

    // DELETE BUTTON (unchanged)
    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Delete";
    btnDelete.style.background = "red";
    btnDelete.style.color = "white";

    btnDelete.addEventListener("click", async () => {
        if(!confirm("Are you sure you want to delete this record?")) return;

        let url = "";
        let idKey = "";
        if(mode === "student") { url="../api/Students/deleteStudent.php"; idKey="stud_id"; }
        else if(mode === "program") { url="../api/Programs/deleteProgram.php"; idKey="program_id"; }
        else if(mode === "subject") { url="../api/Subjects/deleteSubject.php"; idKey="sub_id"; }
        else if(mode === "year") { url="../api/Year&Semester/deleteYear.php"; idKey="year_id"; }
        else if(mode === "semester") { url="../api/Year&Semester/deleteSemester.php"; idKey="sem_id"; }

        try {
            const formData = new FormData();
            formData.append(idKey, record[idKey]);

            const response = await fetch(url, { method: "POST", body: formData });
            const result = await response.json();
            alert(result.message);

            if(result.status === "success") tr.remove();
        } catch(err) {
            console.error("Error deleting:", err);
            alert("Error deleting record. Check console for details.");
        }
    });


        tdAction.appendChild(btnUpdate);
        tdAction.appendChild(btnDelete);
        tr.appendChild(tdAction);
        tableBody.appendChild(tr);
    });
}


// Page load
window.onload = async () => {
    try {
        const students = await getStudentsData();
        recordTable(students, "Students Records", "student");
        await addingData(students, "../api/Students/addStudents.php", "student");
    } catch (error) {
        console.error("Error loading students on page load:", error);
    }
};

form.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent default full page submit

    const formData = new FormData(form);
    const action = form.getAttribute("data-action"); // get dynamic action

    try {
        const response = await fetch(action, {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error(`Error: ${response.status}`);

        const result = await response.json(); // expect JSON from PHP
        console.log("Form submitted successfully:", result);

        // Determine current mode (student, program, subject, etc.)
        let mode;
        if (action.includes("Students")) mode = "student";
        else if (action.includes("Programs")) mode = "program";
        else if (action.includes("Subjects")) mode = "subject";
        else if (action.includes("Years")) mode = "year";
        else if (action.includes("Semesters")) mode = "semester";

        // Refresh the table with latest data
        let data;
        if (mode === "student") data = await getStudentsData();
        else if (mode === "program") data = await getProgramsData();
        else if (mode === "subject") data = await getSubjectsData();
        else if (mode === "year") data = await getYearsData();
        else if (mode === "semester") data = await getSemestersData();

        recordTable(data, `${mode.charAt(0).toUpperCase() + mode.slice(1)} Records`, mode);

        // Clear the form inputs
        const addSubmit = document.getElementById("input-table");
        addSubmit.innerHTML = "";
        await addingData(data, action, mode);

    } catch (error) {
        console.error("Error submitting form:", error);
        alert("Error submitting form. Check console for details.");
    }
});


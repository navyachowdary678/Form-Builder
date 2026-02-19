let formElements = [];

// Load from storage
window.onload = function () {
    let stored = localStorage.getItem("formData");
    if (stored) {
        formElements = JSON.parse(stored);
        renderForm();
    }
};

function save() {
    localStorage.setItem("formData", JSON.stringify(formElements));
}

function addElement(type) {
    let obj = {
        id: Date.now(),
        type,
        label: type[0].toUpperCase() + type.slice(1),
        placeholder: "Enter " + type,
        options: type === "select" || type === "radio" || type === "checkbox" ? ["Option 1"] : []
    };

    formElements.push(obj);
    save();
    renderForm();
}

function removeElement(id) {
    formElements = formElements.filter(el => el.id !== id);
    save();
    renderForm();
}

function updateLabel(id, value) {
    formElements.find(el => el.id === id).label = value;
    save();
}

function updatePlaceholder(id, value) {
    formElements.find(el => el.id === id).placeholder = value;
    save();
}

function addOption(id) {
    formElements.find(el => el.id === id).options.push("New Option");
    save();
    renderForm();
}

function renderForm() {
    const container = document.getElementById("formArea");
    container.innerHTML = "";

    formElements.forEach(el => {
        let div = document.createElement("div");
        div.className = "form-element";

        div.innerHTML = `
            <label>Label:</label>
            <input value="${el.label}" onchange="updateLabel(${el.id}, this.value)">
            
            ${el.type !== "submit" ? `
            <label>Placeholder:</label>
            <input value="${el.placeholder}" onchange="updatePlaceholder(${el.id}, this.value)">
            ` : ""}

            <br><br>

            ${el.type === "select" || el.type === "radio" || el.type === "checkbox" ? `
                <label>Options:</label>
                <div>
                    ${el.options.map((op, idx) => `
                        <input value="${op}" onchange="updateOption(${el.id}, ${idx}, this.value)">
                    `).join("")}
                </div>
                <button onclick="addOption(${el.id})">Add Option</button>
            ` : ""}

            <button class="remove-btn" onclick="removeElement(${el.id})">Remove</button>
        `;

        container.appendChild(div);
    });
}

function updateOption(id, index, value) {
    formElements.find(el => el.id === id).options[index] = value;
    save();
}

// Preview
function previewForm() {
    let html = createHTML();
    document.getElementById("previewArea").innerHTML = html;
    document.getElementById("previewModal").style.display = "block";
}

function closePreview() {
    document.getElementById("previewModal").style.display = "none";
}

function createHTML() {
    let html = `<form>`;
    formElements.forEach(el => {
        if (el.type === "text" || el.type === "email" || el.type === "number" || el.type === "password" || el.type === "date" || el.type === "file") {
            html += `<label>${el.label}</label><input type="${el.type}" placeholder="${el.placeholder}">`;
        }
        if (el.type === "textarea") {
            html += `<label>${el.label}</label><textarea placeholder="${el.placeholder}"></textarea>`;
        }
        if (el.type === "select") {
            html += `<label>${el.label}</label><select>${el.options.map(o => `<option>${o}</option>`).join("")}</select>`;
        }
        if (el.type === "radio" || el.type === "checkbox") {
            html += `<label>${el.label}</label>`;
            el.options.forEach(o => {
                html += `<label><input type="${el.type}">${o}</label>`;
            });
        }
        if (el.type === "submit") {
            html += `<button>${el.label}</button>`;
        }
    });
    html += `</form>`;
    return html;
}

// Export
function exportHTML() {
    alert(createHTML());
}

function exportJSON() {
    alert(JSON.stringify(formElements, null, 2));
}

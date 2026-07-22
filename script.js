let leads = JSON.parse(localStorage.getItem("leads")) || [];
let editIndex = -1;

displayLeads();

function addLead() {

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const company = document.getElementById("clientCompany").value.trim();

    if (name === "" || email === "" || phone === "" || company === "") {
        alert("Please fill all fields!");
        return;
    }

    const lead = { name, email, phone, company };

    if (editIndex === -1) {
        leads.push(lead);
    } else {
        leads[editIndex] = lead;
        editIndex = -1;
    }

    localStorage.setItem("leads", JSON.stringify(leads));

    clearForm();
    displayLeads();
}

function displayLeads() {

    const table = document.getElementById("leadTable");
    table.innerHTML = "";

    leads.forEach((lead, index) => {

        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.phone}</td>
            <td>${lead.company}</td>
            <td>
                <button class="action-btn edit" onclick="editLead(${index})">Edit</button>
                <button class="action-btn delete" onclick="deleteLead(${index})">Delete</button>
            </td>
        </tr>
        `;

    });

}

function deleteLead(index) {

    if (confirm("Delete this lead?")) {
        leads.splice(index, 1);
        localStorage.setItem("leads", JSON.stringify(leads));
        displayLeads();
    }

}

function editLead(index) {

    document.getElementById("clientName").value = leads[index].name;
    document.getElementById("clientEmail").value = leads[index].email;
    document.getElementById("clientPhone").value = leads[index].phone;
    document.getElementById("clientCompany").value = leads[index].company;

    editIndex = index;

}

function searchLead() {

    const value = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#leadTable tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(value) ? "" : "none";

    });

}

function clearForm() {

    document.getElementById("clientName").value = "";
    document.getElementById("clientEmail").value = "";
    document.getElementById("clientPhone").value = "";
    document.getElementById("clientCompany").value = "";

}
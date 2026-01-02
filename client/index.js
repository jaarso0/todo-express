document.addEventListener('DOMContentLoaded', () => {
    fetch('http://localhost:5000/getAll')
    .then(response => response.json()) //converts raw https response to json
    .then(data => loadHTMLTable(data['data'])); //data is an object with key 'data' which has array of db rows
    loadHTMLTable([]);
});

const addBtn = document.querySelector('#add-name-button');
addBtn.onclick = () => {
    const nameInput = document.querySelector('#name-input');

    const name = nameInput.value;
    nameInput.value = "";
    fetch('http://localhost:5000/insert', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({name : name})
    })
    .then(response => response.json())
    .then(data => insertRowIntoTable(data['data']));
}

function insertRowIntoTable(data){

}


function loadHTMLTable(data){
    const table = document.querySelector('table tbody');

    

    if(data.length === 0){
        table.innerHTML = "<tr><td colspan='5' class='no-data'>No data found</td></tr>";
    }

    let tableHTML = "";

    data.forEach(function({id, name, date_added}){
        tableHTML += "<tr>";
        tableHTML += `<td>${id}</td>`;
        tableHTML += `<td>${name}</td>`;
        tableHTML += `<td>${new Date(date_added).toLocaleDateString()}</td>`;
        tableHTML += `<td><button class="delete-btn" data-id="${id}">Delete</button></td>`;
        tableHTML += `<td><button class="edit-btn" data-id="${id}">Edit</button></td>`;
        tableHTML += "</tr>";
    });

    table.innerHTML = tableHTML;
}
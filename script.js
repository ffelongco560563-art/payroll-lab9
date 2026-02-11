const payrollForm = document.getElementById('payrollForm');
const payrollTbody = document.getElementById('payrollTbody');
const msg = document.getElementById('msg');

const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumDed = document.getElementById('sumDed');
const sumNet = document.getElementById('sumNet');


const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const clearAllBtn = document.getElementById('clearAllBtn');


let payrollData = [];
let editIndex = -1; 

payrollForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit();
});

resetBtn.addEventListener('click', resetForm);

clearAllBtn.addEventListener('click', () => {
    if (confirm("Clear all records?")) {
        payrollData = [];
        updateUI();
    }
});


function handleFormSubmit() {

    const name = document.getElementById('empName').value;
    const hours = parseFloat(document.getElementById('hours').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const taxPercent = parseFloat(document.getElementById('tax').value);
    const otherDeductions = parseFloat(document.getElementById('otherDed').value);

    const gross = hours * rate;
    const taxAmount = gross * (taxPercent / 100);
    const netPay = gross - taxAmount - otherDeductions;

    const entry = { name, hours, rate, taxAmount, otherDeductions, gross, netPay };

    if (editIndex === -1) {
        payrollData.push(entry);
        showMessage("Employee added successfully!");
    } else {

        payrollData[editIndex] = entry;
        editIndex = -1;
        submitBtn.textContent = "Add Payroll";
        showMessage("Employee updated successfully!");
    }

    resetForm();
    updateUI();
}

function updateUI() {
    
    payrollTbody.innerHTML = "";

    let totalGross = 0, totalDed = 0, totalNet = 0;

    payrollData.forEach((item, index) => {
       
        totalGross += item.gross;
        totalDed += (item.taxAmount + item.otherDeductions);
        totalNet += item.netPay;

       
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${item.name}</strong></td>
            <td>${item.hours.toFixed(2)}</td>
            <td>₱${item.rate.toFixed(2)}</td>
            <td>₱${item.gross.toFixed(2)}</td>
            <td>₱${item.taxAmount.toFixed(2)}</td>
            <td>₱${item.otherDeductions.toFixed(2)}</td>
            <td><strong>₱${item.netPay.toFixed(2)}</strong></td>
            <td>
                <button onclick="editRow(${index})">Edit</button>
                <button class="secondary" onclick="deleteRow(${index})">Delete</button>
            </td>
        `;
        payrollTbody.appendChild(row);
    });

 
    sumEmployees.textContent = payrollData.length;
    sumGross.textContent = `₱${totalGross.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumDed.textContent = `₱${totalDed.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumNet.textContent = `₱${totalNet.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
}

function deleteRow(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        payrollData.splice(index, 1);
        updateUI();
    }
}

function editRow(index) {
    const item = payrollData[index];
    
 
    document.getElementById('empName').value = item.name;
    document.getElementById('hours').value = item.hours;
    document.getElementById('rate').value = item.rate;
  
    document.getElementById('otherDed').value = item.otherDeductions;

   
    editIndex = index;
    submitBtn.textContent = "Update Employee";
    document.getElementById('empName').focus();
}

function resetForm() {
    payrollForm.reset();
    editIndex = -1;
    submitBtn.textContent = "Add Payroll";
}

function showMessage(text) {
    msg.textContent = text;
    setTimeout(() => msg.textContent = "", 3000);
}
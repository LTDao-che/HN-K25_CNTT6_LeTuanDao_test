
let employees = JSON.parse(localStorage.getItem("employees")) || [];

let editIndex = -1;

let employeesForm = document.getElementById("form-body");
let employeesName = document.getElementById("inputName");
let employeesDate = document.getElementById("inputDob");
let employeesEmail = document.getElementById("inputEmail");
let employeesAddress = document.getElementById("inputAddress");
let employeesTable = document.getElementById("tableBody");
let employeesCount = document.getElementById("totalBadge");

function checkError(element, message) {
  let formField = element.parentElement;
  let errorDisplay = formField.querySelector('.error');

  errorDisplay.innerText = message;
  formField.classList.add('error');
  formField.classList.remove('success');
}

function validate(name, date, email, address) {
  if (name === "") {
    checkError(employeesName, "Không được để trống!");
    return false;
  }

  let isDuplicate = employees.some(function (employee) {
    return employee.id === id;
  });
  if (isDuplicate) {
    checkError(productCode, "Mã nhân viên đã tồn tại!");
    return false;
  }

  let emailDuplicate = employees.some(function (employee) {
    return employee.email === email;
  });
  if (emailDuplicate) {
    checkError(productCode, "email nhân viên đã tồn tại!");
    return false;
  }

  if (date === "") {
    checkError(employeesDate, 'Không được để trống');
    return false;
  }

  if (email === "") {
    checkError(employeesEmail, "Không được để trống");
    return false;
  }
  if (address === "") {
    checkError(employeesAddress, "Không được để trống");
    return false;
  }
  return true;
}
function renderEmployees() {
    let empty = document.getElementById("emptyState");
    employeesTable.innerHTML = "";

    for (let i = 0; i < employees.length; i++) {
        document.getElementById("totalBadge").innerText = `${i + 1} nhân viên`;
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${i + 1}</td>
                <td class="td-name">${employees[i].name}</td>
                <td>${employees[i].date}</td>
                <td class="td-email">${employees[i].email}</td>
                <td>${employees[i].address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onClick="editEmployees(${i})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onClick="deleteEmployees(${i})">✕ Xóa</button>
                  </div>
                </td>
        `;
        employeesTable.appendChild(tr);
        empty.classList.add('.empty-state');
        empty.classList.remove('.not-empty-state');

        if (employeesCount == 0) {


            empty.classList.add('.not-empty-state');
            empty.classList.remove('.empty-state');
        }
    }
}
function addEmployees() {

    let trId = Date.now();
    let STT = employees.length + 1;
    let name = employeesName.value.trim();
    let date = employeesDate.value.trim();
    let email = employeesEmail.value.trim();
    let address = employeesAddress.value.trim();
    if (!validate(name, date, email, address)) {
      return;
    }else{
    if (editIndex === -1) {
        let newEmployees = { id: trId, name: name, date: date, email: email, address: address };
        employees.push(newEmployees);
        alert("Thêm nhân viên thành công!");
    } else {

        employees[editIndex].name = name;
        employees[editIndex].date = date;
        employees[editIndex].email = email;
        employees[editIndex].address = address;

        editIndex = -1;
        alert("Cập nhật nhân viên thành công!");
        document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
        document.getElementById("formTitle").innerText = "Thêm nhân viên mới";
    }


    employeesName.value = "";
    employeesDate.value = "";
    employeesEmail.value = "";
    employeesAddress.value = "";
    localStorage.setItem("employees", JSON.stringify(employees));

    renderEmployees();
    }
}
function editEmployees(index) {
    employeesName.value = employees[index].name;
    employeesDate.value = employees[index].date;
    employeesEmail.value = employees[index].email;
    employeesAddress.value = employees[index].address;

    editIndex = index;

    document.getElementById("btnSubmit").innerText = "Lưu thay đổi";
    document.getElementById("formTitle").innerText = "Cập nhật nhân viên";
}

function deleteEmployees(index) {
    let confirmDeleted = confirm(`Bạn muốn xóa ${employees[index].name} chắc không?`);
    if (confirmDeleted) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        renderEmployees();
        alert("Xóa nhân viên thành công!");
    } else {
        return;
    }
}
function findEmployees() {
    const findInput = document.getElementById("searchInput");
    const employeesName = findInput.value.toLowerCase();
    let findEmployee = employees.filter(employees => employees.includes(employeesName));
    renderEmployees(findEmployee);
}
function sortEmployees() {
    const sort = document.getElementById("sortSelect");
    const status = sort.value;
    
    let sortedEmployees = employees.filter(employee => employee.status === status);
    renderEmployees(sortedEmployees);
};

renderEmployees();

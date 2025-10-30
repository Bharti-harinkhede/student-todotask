const cl = console.log;

const studentForm = document.getElementById("studentForm");
const fnameControl = document.getElementById("fname");
const lnameControl = document.getElementById("lname");
const emailControl = document.getElementById("email");
const contactControl = document.getElementById("contact");
const studentContainer = document.getElementById("studentContainer");
const addSubmitBtn = document.getElementById("addSubmitBtn");
const updateBtn = document.getElementById("updateBtn");

const uuid = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
    const random = (Math.random() * 16) | 0;
    const value = character === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
};

let stdArr = [
    {
        fname : "bharti",
        lname : "harinkhede",
        email : "bharti@gmail.com",
        contact : 7693659075,
        stdId : uuid()
    }
];

const createStdArr = (arr) => {
  let res = "";
  arr.forEach((std, i) => {
    res += `
      <tr id="${std.stdId}">
        <td>${i + 1}</td>
        <td>${std.fname}</td>
        <td>${std.lname}</td>
        <td>${std.email}</td>
        <td>${std.contact}</td>
        <td><i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i></td>
        <td><i class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i></td>
      </tr>`;
  });
  studentContainer.innerHTML = res;
};
createStdArr(stdArr);

let EDIT_ID;

const onEdit = (ele) => {
  EDIT_ID = ele.closest("tr").id;
  let EDIT_OBJ = stdArr.find((std) => std.stdId === EDIT_ID);

  fnameControl.value = EDIT_OBJ.fname;
  lnameControl.value = EDIT_OBJ.lname;
  emailControl.value = EDIT_OBJ.email;
  contactControl.value = EDIT_OBJ.contact;

  updateBtn.classList.remove("d-none");
  addSubmitBtn.classList.add("d-none");
};

const onRemove = (ele) => {
  if (confirm("ARE YOU SURE TO DELETE ?")) {
    let REMOVE_ID = ele.closest("tr").id;
    let getIndex = stdArr.findIndex((std) => std.stdId === REMOVE_ID);
    stdArr.splice(getIndex, 1);
    createStdArr(stdArr);
  }
};

const onSubmit = (eve) => {
  eve.preventDefault();

  let stdObj = {
    fname: fnameControl.value,
    lname: lnameControl.value,
    email: emailControl.value,
    contact: contactControl.value,
    stdId: uuid(),
  };

  stdArr.push(stdObj);
  createStdArr(stdArr);
  studentForm.reset();
};

const onUpdate = () => {
  let UPDATE_ID = EDIT_ID;

  let UPDATE_OBJ = {
    fname: fnameControl.value,
    lname: lnameControl.value,
    email: emailControl.value,
    contact: contactControl.value,
    stdId: UPDATE_ID,
  };

  let getIndex = stdArr.findIndex((std) => std.stdId === UPDATE_ID);
  stdArr[getIndex] = UPDATE_OBJ;

  createStdArr(stdArr);
  studentForm.reset();

  updateBtn.classList.add("d-none");
  addSubmitBtn.classList.remove("d-none");
};

studentForm.addEventListener("submit", onSubmit);
updateBtn.addEventListener("click", onUpdate);
let form = document.querySelector(".container");
let username = document.querySelector(".itemone");
let userlastname = document.querySelector(".itemtwe");
let userfathername = document.querySelector(".itemtree");
let userage = document.querySelector(".itemfour");
let phonenumber = document.querySelector(".itemfive");
let arraye = [];
form.addEventListener("submit", (e) => {
  let mohtava = {
    name: e.target.name.value,
    lastname: e.target.lastname.value,
    fathername: e.target.fathername.value,
    age: e.target.age.value,
  };
  arraye.push(mohtava);
  console.log(arraye);

  e.preventDefault();

  user.forEach((item) => {
    const box = document.createElement("div");
    box.innerHTML = `<div> ${item.name} </div><div> ${item.lastname} </div><div> ${item.fathername} </div><div> ${item.age} </div><div> ${item.phone} </div>`;
    document.body.appendChild(box);
  });
});

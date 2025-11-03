let form = document.querySelector(".container");
let username = document.querySelector(".itemone");
let userlastname = document.querySelector(".itemtwe");
let userfathername = document.querySelector(".itemtree");
let userage = document.querySelector(".itemfour");
let phonenumber = document.querySelector(".itemfive");
let arraye = ["your Data: "];
form.addEventListener("submit", (e) => {
  let mohtava = {
    name: e.target.name.value,
    lastname: e.target.lastname.value,
    fathername: e.target.fathername.value,
    age: e.target.age.value,
    phone: e.target.phonenumber.value,
  };
  arraye.push(mohtava);
  console.log(arraye);
  e.preventDefault();
});

// let API_URL = "https://jsonplaceholder.typicode.com/posts";
// const headers = {
//   Headers: {
//     "content-type": "application/json",
//   },
// };

// async function getData() {
//   const response = await fetch(API_URL);
//   const data = await response.json();
//   console.log(data);
// }

// getData();

// async function getDataWithAxios() {
//   try {
//     const response = await axios.get(API_URL);
//     console.log(response.data);
//   } catch (err) {
//     console.error(err);
//   }
// }

// getDataWithAxios();

// async function addData() {
//   let object = {
//     userId: 12345,
//     title: "test test",
//     body: "test body test body",
//   };
//   const response = await axios.post(API_URL, object, {
//     headers,
//   });

//   console.log(response.data);
// }
// // addData();

// async function deleteData() {
//   let response = await axios.delete(`${API_URL}/1`);
//   console.log(response.data);
// }
// deleteData();

// async function updateData() {
//   let object = {
//     title: "updated",
//     body: "updated body",
//   };
//   let response = await axios.put(`${API_URL}/2`, object);
//   console.log(response.data);
// }

// updateData();

async function createUser(name, email, password) {
  let object = {
    name: name,
    email: email,
    password: password,
  };

  let response = await axios.post("http://localhost:3000/users", object);
  console.log(response.data);
}

let alreadyExists = false;

async function CheckEmail(email) {
  alreadyExists = false;
  let response = await axios.get("http://localhost:3000/users");

  response.data.forEach((element) => {
    if (element.email === email) {
      alreadyExists = true;
    }
  });

  return alreadyExists;
}

document.querySelector("form").addEventListener("submit", async (form) => {
  form.preventDefault();

  let userName = document.querySelector("#name").value;
  let userEmail = document.querySelector("#email").value;
  let userPassword = document.querySelector("#password").value;
  let confirmPass = document.querySelector("#confirmPass").value;

  if (userName.length <= 1) {
    document.querySelector("#name").style.border = "1px solid red";
    document.querySelector(".nameError").classList.remove("hidden");
  } else {
    document.querySelector("#name").style.border = "1px solid black";
    document.querySelector(".nameError").classList.add("hidden");
  }

  if (
    !userEmail.includes("@") ||
    !userEmail.includes(".") ||
    (await CheckEmail(userEmail))
  ) {
    document.querySelector("#email").style.border = "1px solid red";
    document.querySelector(".emailError").classList.remove("hidden");
  } else {
    document.querySelector("#email").style.border = "1px solid black";
    document.querySelector(".emailError").classList.add("hidden");
  }

  if (userPassword.length < 6) {
    document.querySelector("#password").style.border = "1px solid red";
    document.querySelector(".passwordError").classList.remove("hidden");
  } else {
    document.querySelector("#password").style.border = "1px solid black";
    document.querySelector(".passwordError").classList.add("hidden");
  }

  if (userPassword !== confirmPass || confirmPass.length < 6) {
    document.querySelector("#confirmPass").style.border = "1px solid red";
    document.querySelector(".confirmError").classList.remove("hidden");
  } else {
    document.querySelector("#confirmPass").style.border = "1px solid black";
    document.querySelector(".confirmError").classList.add("hidden");
  }

  if (
    userName.length > 1 &&
    userPassword.length > 5 &&
    userPassword === confirmPass &&
    userEmail.includes("@itvet.ge") &&
    (await CheckEmail(userEmail)) === false
  ) {
    await createUser(userName, userEmail, userPassword);
  }

  console.log(await CheckEmail(userEmail));
});

document.querySelector("button").addEventListener("click", () => {
  window.location.href = "./index.html";
});

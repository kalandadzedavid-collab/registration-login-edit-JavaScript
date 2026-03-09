document.querySelector("button").addEventListener("click", () => {
  window.location.href = "./register.html";
});

let userId = null;

async function checkAccount(email, password) {
  let check = false;
  userId = null;
  let response = await axios.get("http://localhost:3000/users");

  response.data.forEach((element) => {
    check = false;
    if (element.email === email && element.password === password) {
      check = true;
      userId = element.id;
    }
  });
  return check;
}

async function getId() {}

document.querySelector("form").addEventListener("submit", async (form) => {
  form.preventDefault();

  let userEmail = document.querySelector("#email").value;
  let userPassword = document.querySelector("#password").value;

  console.log(await checkAccount(userEmail, userPassword));

  if (await checkAccount(userEmail, userPassword)) {
    await checkAccount(userEmail, userPassword);
    localStorage.setItem("id", `${userId}`);
    window.location.href = "./account.html";
  } else {
    document.querySelectorAll("input").forEach((i) => {
      i.style.border = "1px solid red";
    });
  }
});

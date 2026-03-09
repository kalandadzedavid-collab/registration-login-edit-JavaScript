let userId = localStorage.getItem("id");
console.log(userId);

async function getProfile(id) {
  let response = await axios.get(`http://localhost:3000/users/${userId}`);
  return response.data;
}

async function updateProfileName(name) {
  let data = await axios.get(`http://localhost:3000/users/${userId}`);

  let object = {
    name: name,
    email: data.data.email,
    password: data.data.password,
  };

  let response = await axios.put(
    `http://localhost:3000/users/${userId}`,
    object
  );
}

async function updateProfileEmail(email) {
  let data = await axios.get(`http://localhost:3000/users/${userId}`);

  let object = {
    name: data.data.name,
    email: email,
    password: data.data.password,
  };

  let response = await axios.put(
    `http://localhost:3000/users/${userId}`,
    object
  );
}

getProfile(userId);

async function displayProfile() {
  let data = await getProfile(userId);
  console.log(data);

  document.querySelector("h1").textContent = data.name;
  document.querySelector("h2").textContent = data.email;
  displayEdit();

  document.querySelector("form").addEventListener("submit", async (form) => {
    form.preventDefault();

    let newName = document.querySelector("#name").value;
    let newEmail = document.querySelector("#email").value;

    if (newName.length > 1) {
      await updateProfileName(newName);
    }


    if (newEmail.includes("@itvet.ge")) {
      await updateProfileEmail(newEmail);
    }
  });
}

document.querySelector(".logout").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "index.html";
});

function displayEdit() {
  document.querySelector(".Edit").addEventListener("click", () => {
    document.querySelectorAll(".hidden").forEach((item) => {
      item.classList.remove("hidden");
    });
  });
}

displayProfile();

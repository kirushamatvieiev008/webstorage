const form = document.querySelector("form");
const listContacts = document.querySelector(".listContacts");

const renderContact = (array) => {
  const item = array
    .map(({ name, phone, email }, index) => {
      return `<li id="${index}">
        <p class="name">${name}</p>
        <p class="phone">${phone}</p>
        <p class="email">${email}</p>
        <button class="change" type="button">change</button>
        <button class="delete" type="button">delete</button>
      </li>`;
    })
    .join("");
  listContacts.innerHTML = item;
};

const contacts = JSON.parse(localStorage.getItem("contact")) || [];
renderContact(contacts);

const addContact = (name, phone, email) => {
  contacts.push({ name, phone, email });
  saveAtStorage();
};

const saveAtStorage = () => {
  localStorage.setItem("contact", JSON.stringify(contacts));
  renderContact(contacts);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = event.currentTarget.elements.name.value;
  const phone = event.currentTarget.elements.phone.value;
  const email = event.currentTarget.elements.email.value;
  addContact(name, phone, email);
  console.log(contacts);
  event.currentTarget.reset();
});

listContacts.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete")) {
    const li = Number(event.target.parentNode.id);
    contacts.splice(li, 1);
    saveAtStorage()
    console.log(li);
  }
});

const saveBtn = document.querySelector("#saveBtn");
saveBtn.addEventListener("click", () => {
  const name = document.querySelector("#name").value;
  localStorage.setItem("userName", name);
  location.href = "index.html";
});

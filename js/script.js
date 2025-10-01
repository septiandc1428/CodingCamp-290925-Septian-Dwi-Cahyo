function addShoe() {
  const input = document.getElementById("shoeInput");
  const shoeName = input.value.trim();
  if (shoeName === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${shoeName}</span>
    <div class="btns">
      <button class="check-btn" onclick="toggleCheck(this)">Ceklis</button>
      <button class="delete-btn" onclick="this.parentElement.parentElement.remove()">Hapus</button>
    </div>
  `;
  document.getElementById("shoeList").appendChild(li);
  input.value = "";
}

function toggleCheck(btn) {
  const span = btn.parentElement.parentElement.querySelector("span");
  span.classList.toggle("checked");
}

function searchShoe() {
  const filter = document.getElementById("searchInput").value.toLowerCase();
  const listItems = document.querySelectorAll("#shoeList li");

  listItems.forEach(item => {
    const text = item.querySelector("span").textContent.toLowerCase();
    item.style.display = text.includes(filter) ? "" : "none";
  });
}
const addButton = document.querySelector("#add-button");
const dialog = document.querySelector("#add-dialog");
const form = document.querySelector("#item-form");
const itemName = document.querySelector("#item-name");

addButton.addEventListener("click", () => {
  dialog.showModal();
  itemName.focus();
});

function closeDialog() {
  dialog.close();
  form.reset();
}

document.querySelector("#dialog-close").addEventListener("click", closeDialog);
document.querySelector("#cancel-button").addEventListener("click", closeDialog);

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const name = itemName.value.trim();
  if (!name) return;

  const card = document.querySelector(".premium-card");
  card.innerHTML = `
    <div class="created-icon"><i class="fa-solid fa-check"></i></div>
    <h3>Item Added!</h3>
    <p><strong>${escapeHtml(name)}</strong><br>Your first item has been created successfully.</p>
    <button class="add-button" id="add-another" type="button"><i class="fa-solid fa-plus"></i> Add Another Item</button>
  `;
  closeDialog();
  card.querySelector("#add-another").addEventListener("click", () => location.reload());
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

dialog.addEventListener("click", event => {
  if (event.target === dialog) closeDialog();
});

const addImageBtn = document.getElementById("addImageBtn");
const imageUrlInput = document.getElementById("imageUrl");
const gallery = document.getElementById("gallery");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.getElementById("closeBtn");

function updateMessage() {
    emptyMessage.style.display = gallery.children.length === 0 ? "block" : "none";
}

addImageBtn.addEventListener("click", () => {
    const url = imageUrlInput.value.trim();

    if (url === "") {
        alert("Please enter image URL");
        return;
    }

    const card = document.createElement("div");
    card.className = "image-card";

    const img = document.createElement("img");
    img.src = url;

    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImage.src = url;
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
        card.remove();
        updateMessage();
    });

    card.appendChild(img);
    card.appendChild(deleteBtn);
    gallery.appendChild(card);

    imageUrlInput.value = "";
    updateMessage();
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

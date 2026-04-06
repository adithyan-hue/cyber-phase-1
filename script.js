const toggleBtn = document.getElementById("toggleBtn");
const targetImage = document.getElementById("targetImage");

toggleBtn.addEventListener("click", function() {
    if (targetImage.style.display === "none") {
        targetImage.style.display = "block";
    } else {
        targetImage.style.display = "none";
    }
});

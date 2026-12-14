// 1. show a welcome message when the page opens
var welcome = document.getElementById("welcome");
welcome.textContent = "Welcome to LDS. Wear confidence, express yourselves.";

// 2. the shop button responds when it is clicked
var shopButton = document.getElementById("shop-button");

function showSarees() {
  welcome.textContent = "Scroll down to see our sarees.";
  document.getElementById("sarees").scrollIntoView();
}

shopButton.addEventListener("click", showSarees);

// 3. change the paragraph when the craft button is clicked
var craftButton = document.getElementById("craft-button");
var craftText = document.getElementById("craft-text");
var oldText = craftText.textContent;
var newText = "Every LDS saree goes directly from the craftsman who made it to you. If you want something of your own, like your colours, border or pallu, you can ask the weaver to customise it.";
var showingNew = false;

craftButton.addEventListener("click", function () {
  if (showingNew == false) {
    craftText.textContent = newText;
    craftButton.textContent = "Show less";
    showingNew = true;
  } else {
    craftText.textContent = oldText;
    craftButton.textContent = "Read more about the craft";
    showingNew = false;
  }
});

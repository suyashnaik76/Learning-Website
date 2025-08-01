// Add simple contact alert on Contact Us button
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    if (button.innerText.toLowerCase().includes("contact")) {
      alert("Thanks for contacting us ❤️");
    }
  });
});

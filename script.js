// Dark Mode Toggle
const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");

```
// Change button icon
if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "☀️";
} else {
    toggleButton.textContent = "🌙";
}
```

});

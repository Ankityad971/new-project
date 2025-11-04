// Example: small animation or greeting message
document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome to Ankit Yadav's Portfolio!");
  
  // Optional interaction example
  const cta = document.querySelector(".cta");
  if (cta) {
    cta.addEventListener("click", () => {
      alert("Opening email — Let's connect!");
    });
  }
});

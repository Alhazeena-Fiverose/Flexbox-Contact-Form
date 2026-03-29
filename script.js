const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const website = document.getElementById("website").value.trim();
  const message = document.getElementById("message").value.trim();

  const formData = {
    name: name,
    email: email,
    website: website,
    message: message
  };

  console.log("Form Submitted Data:");
  console.log(formData);

  alert("Form submitted successfully! ");

  contactForm.reset();
});
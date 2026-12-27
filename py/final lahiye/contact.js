let contactForm = document.getElementById("contactForm");
let contactStatus = document.getElementById("contactStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let messageData = {
      id: Date.now(),
      name: document.getElementById("cName").value.trim(),
      email: document.getElementById("cEmail").value.trim(),
      phone: document.getElementById("cPhone").value.trim(),
      message: document.getElementById("cMessage").value.trim(),
      createdAt: new Date().toISOString()
    };

    let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    messages.push(messageData);
    localStorage.setItem("contactMessages", JSON.stringify(messages));

    contactForm.reset();
    if (contactStatus) {
      contactStatus.textContent = "Message sent!";
      setTimeout(() => {
        contactStatus.textContent = "";
      }, 3000);
    }
  });
}
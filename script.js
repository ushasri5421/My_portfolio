// EmailJS configuration
  // Replace these values ONLY
  const PUBLIC_KEY = "jD1L0kxLMwVHC4sws";
  const SERVICE_ID = "service_ra5ujf9";
  const TEMPLATE_ID = "template_kme2r7v";

  // Initialize EmailJS with your Public Key
  (function() {
    emailjs.init(PUBLIC_KEY);
  })();

  // Form submission
  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    //  Create the email parameters
    const emailParams = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };

    //Send email
    emailjs.send(SERVICE_ID, TEMPLATE_ID, emailParams)
    .then(() => {
      document.getElementById("statusMessage").innerText = "Message sent successfully!";
      document.getElementById("contact-form").reset();
    })
    .catch((error) => {
      document.getElementById("statusMessage").innerText = "Failed to send message. Try again.";
      console.error("EmailJS Error:", error);
    });
  });

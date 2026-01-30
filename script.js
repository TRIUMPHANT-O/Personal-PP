
document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    document.querySelectorAll(".nav-link") 

    // Check if the elements exist before adding listeners (good practice)
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // This selector will only work if your links have the class "nav-link"
        document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }));
    }

    // The closing brace and parenthesis for the DOMContentLoaded listener
});
    

        const photo = document.querySelector(".interactive");

photo.addEventListener("mousemove", (e) => {
  const rect = photo.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 10;
  const rotateY = ((x - centerX) / centerX) * 10;

  photo.style.setProperty("--x", `${x}px`);
  photo.style.setProperty("--y", `${y}px`);

  photo.querySelector("img").style.transform =
    `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
});

photo.addEventListener("mouseleave", () => {
  photo.style.setProperty("--x", "50%");
  photo.style.setProperty("--y", "50%");

  photo.querySelector("img").style.transform =
    "rotateX(0deg) rotateY(0deg) scale(1)";
});


     const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "a6a2b4e9-ee5b-4d36-8a71-a4df5c4838da");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});




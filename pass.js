document.addEventListener("DOMContentLoaded", () => {
    const adminLinks = document.querySelectorAll('a[href="admin.html"]');
  
    adminLinks.forEach(link => {
      link.addEventListener("click", function(event) {
        event.preventDefault(); 
        const password = prompt("Enter admin password:");
        if (password === "admin123") {
          window.location.href = "admin.html"; 
        } else {
          alert("Incorrect password! Access denied.");
        }
      });
    });
  });
// Smooth Scrolling Navigation

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
    e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Project Image Lightbox

const projectImages = document.querySelectorAll('#projects img');

projectImages.forEach(image => {
    image.addEventListener('click', function () {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-container">
                <img src="${this.src}" alt="Project Image">
            </div>
        `;

        document.body.appendChild(lightbox);

        lightbox.addEventListener('click', () => {
            lightbox.remove();
        });
    });
});

// Contact Form Validation

const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
        e.preventDefault();
        alert('Please fill in all fields.');
        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        e.preventDefault();
        alert('Please enter a valid email address.');
        return;
    }

    alert('Message submitted successfully!');

});

// Console Debug Message

console.log("Portfolio website loaded successfully!");

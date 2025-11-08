// Video Player
const videoPlayer = document.querySelector('.video-player');
const videoPlaceholder = videoPlayer.querySelector('.video-placeholder');
const playButton = videoPlayer.querySelector('.play-button');
let isPlaying = false;

videoPlayer.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        playButton.style.display = 'none';
    } else {
        playButton.style.display = 'flex';
    }
});

// Testimonials Slider
const testimonials = [
    {
        quote: "Most calendars are designed for teams. Slate is designed for freelancers who want a simple way to plan their schedule.",
        client: "John Doe",
        title: "UI/UX Designer",
        avatar: "assets/client-avatar.png",
        logo: "assets/ibm-logo.png"
    },
    {
        quote: "Slate helps you see how many more days you need to work to reach your financial goal.",
        client: "Jane Smith",
        title: "Product Manager",
        avatar: "assets/client-avatar.png",
        logo: "assets/google-logo.png"
    },
    {
        quote: "I found Slate to be an intuitive and powerful tool for managing my freelance projects.",
        client: "Peter Jones",
        title: "Freelance Developer",
        avatar: "assets/client-avatar.png",
        logo: "assets/microsoft-logo.png"
    }
];

const testimonialContainer = document.querySelector('.testimonial');
const dots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialContainer.innerHTML = `
        <img src="${testimonials[index].logo}" alt="Client Logo">
        <p>${testimonials[index].quote}</p>
        <div class="client">
            <img src="${testimonials[index].avatar}" alt="Client Avatar">
            <div class="client-info">
                <p>${testimonials[index].client}</p>
                <p>${testimonials[index].title}</p>
            </div>
        </div>
    `;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        currentTestimonial = i;
        showTestimonial(currentTestimonial);
    });
});

setInterval(nextTestimonial, 5000);

// Contact Form Modal
const contactForm = document.querySelector('.contact-form form');
const modal = document.getElementById('contact-modal');
const closeButton = document.querySelector('.close-button');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    modal.style.display = 'block';
    document.body.classList.add('modal-open');
});

closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.classList.remove('modal-open');
});

window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }
});
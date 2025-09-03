
// Get the button
let myButton = document.getElementById("back-to-top");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        myButton.style.display = "block";
    } else {
        myButton.style.display = "none";
    }
};

// When the user clicks on the button, scroll to the top of the document smoothly
function topFunction() {
    // Scroll to the top with smooth transition
    document.documentElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

const countdownDate = new Date("Jan 1, 2025 00:00:00").getTime();

        // Function to update the countdown
        function updateCountdown() {
            let now = new Date().getTime(); // Current time
            let timeRemaining = countdownDate - now; // Time difference in milliseconds

            // Calculate days, hours, minutes, and seconds
            let days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            let hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            let seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            // Display the result in the format: "DAYS HH:MM:SS"
            let formattedTime = `${days}:${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;

            // Update the countdown display
            document.getElementById("countdown").textContent = formattedTime;

            // If the countdown is finished, display a message
            if (timeRemaining < 0) {
                clearInterval(interval); // Stop the countdown
                document.getElementById("countdown").textContent = "EXPIRED";
            }
        }

        // Helper function to add leading zeroes
        function padZero(num) {
            return num < 10 ? '0' + num : num;
        }
        const countdown1Date = new Date("Jan 1, 2025 00:00:00").getTime();

        // Function to update the countdown
        function updateCountdown() {
            let now = new Date().getTime(); // Current time
            let timeRemaining = countdown1Date - now; // Time difference in milliseconds

            // Calculate days, hours, minutes, and seconds
            let days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            let hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            let seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            // Display the result in the format: "DAYS HH:MM:SS"
            let formattedTime = `${days}:${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;

            // Update the countdown display
            document.getElementById("countdown1").textContent = formattedTime;

            // If the countdown is finished, display a message
            if (timeRemaining < 0) {
                clearInterval(interval); // Stop the countdown
                document.getElementById("countdown1").textContent = "EXPIRED";
            }
        }

        // Helper function to add leading zeroes
        function padZero(num) {
            return num < 10 ? '0' + num : num;
        }
        const countdown2Date = new Date("Jan 1, 2025 00:00:00").getTime();

        // Function to update the countdown
        function updateCountdown() {
            let now = new Date().getTime(); // Current time
            let timeRemaining = countdownDate - now; // Time difference in milliseconds

            // Calculate days, hours, minutes, and seconds
            let days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            let hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            let seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            // Display the result in the format: "DAYS HH:MM:SS"
            let formattedTime = `${days}:${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;

            // Update the countdown display
            document.getElementById("countdown").textContent = formattedTime;

            // If the countdown is finished, display a message
            if (timeRemaining < 0) {
                clearInterval(interval); // Stop the countdown
                document.getElementById("countdown").textContent = "EXPIRED";
            }
        }

        // Helper function to add leading zeroes
        function padZero(num) {
            return num < 10 ? '0' + num : num;
        }

        // Update the countdown every second
        const interval = setInterval(updateCountdown, 1000);

            document.addEventListener('DOMContentLoaded', function() {
                const testimonials = document.querySelectorAll('.testimonial-card');
                const indicators = document.querySelectorAll('.carousel-indicators button');
                let currentSlide = 0;
    
                function showSlide(index) {
                    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                    indicators.forEach(indicator => indicator.classList.remove('active'));
                    
                    testimonials[index].classList.add('active');
                    indicators[index].classList.add('active');
                    currentSlide = index;
                }
    
                // Add click events to indicators
                indicators.forEach((indicator, index) => {
                    indicator.addEventListener('click', () => showSlide(index));
                });
    
                // Auto-play functionality
                function nextSlide() {
                    let next = currentSlide + 1;
                    if (next >= testimonials.length) next = 0;
                    showSlide(next);
                }
    
                // Change slide every 5 seconds
                setInterval(nextSlide, 5000);
            });
                   // Counter Animation
                   function animateCounter(element) {
                const target = parseInt(element.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
    
                const counter = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        element.textContent = target + (target >= 1000 ? '+' : '');
                        clearInterval(counter);
                    } else {
                        element.textContent = Math.floor(current);
                    }
                }, 16);
            }
    
            // Start counter animation when element is in view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            });
    
            document.querySelectorAll('.stat-number').forEach(counter => {
                observer.observe(counter);
            });
    
            // Logo Carousel
            const track = document.querySelector('.logo-track');
            const slides = document.querySelectorAll('.logo-slide');
            const slideWidth = slides[0].offsetWidth;
            let position = 0;
    
            // Clone first few slides and append to end for infinite scroll
            const clonedSlides = Array.from(slides).slice(0, 3).map(slide => {
                const clone = slide.cloneNode(true);
                track.appendChild(clone);
                return clone;
            });
    
            function updateCarousel() {
                track.style.transform = `translateX(${-position * slideWidth}px)`;
            }
    
            document.querySelector('.carousel-control.next').addEventListener('click', () => {
                position++;
                if (position >= slides.length) {
                    setTimeout(() => {
                        track.style.transition = 'none';
                        position = 0;
                        updateCarousel();
                        setTimeout(() => {
                            track.style.transition = 'transform 0.5s ease';
                        }, 50);
                    }, 500);
                }
                updateCarousel();
            });
    
            document.querySelector('.carousel-control.prev').addEventListener('click', () => {
                position--;
                if (position < 0) {
                    position = slides.length - 1;
                }
                updateCarousel();
            });
    
            // Auto-scroll
            setInterval(() => {
                document.querySelector('.carousel-control.next').click();
            }, 3000);
                

            $('#recipeCarousel').carousel({
  interval: 10000
})

$('.carousel .carousel-item').each(function(){
    var minPerSlide = 3;
    var next = $(this).next();
    if (!next.length) {
    next = $(this).siblings(':first');
    }
    next.children(':first-child').clone().appendTo($(this));
    
    for (var i=0;i<minPerSlide;i++) {
        next=next.next();
        if (!next.length) {
        	next = $(this).siblings(':first');
      	}
        
        next.children(':first-child').clone().appendTo($(this));
      }
});


let currentIndex = 0;

function moveSlide(step) {
    const items = document.querySelectorAll('.carousel-item');
    const totalItems = items.length;

    currentIndex += step;

    if (currentIndex < 0) {
        currentIndex = totalItems - 1;
    } else if (currentIndex >= totalItems) {
        currentIndex = 0;
    }

    updateCarousel();
}

function updateCarousel() {
    const carousel = document.querySelector('.carousel');
    const width = document.querySelector('.carousel-item').clientWidth;

    carousel.style.transform = `translateX(-${currentIndex * width}px)`;
}
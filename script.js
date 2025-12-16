// 1. SLIDESHOW FUNCTIONALITY
let currentSlide = 0;
const slides = document.querySelectorAll('.parent .child');
const leftBtn = document.getElementById('left');
const rightBtn = document.getElementById('right');

// Show only one slide at a time initially
slides.forEach((slide, index) => {
    if (index !== 0) {
        slide.style.display = 'none';
    }
});

// Function to show slide
function showSlide(index) {
    slides.forEach(slide => {
        slide.style.display = 'none';
    });
    
    slides[index].style.display = 'flex';
    currentSlide = index;
}

// Event listeners for arrows
leftBtn.addEventListener('click', () => {
    let newIndex = currentSlide - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    showSlide(newIndex);
});

rightBtn.addEventListener('click', () => {
    let newIndex = currentSlide + 1;
    if (newIndex >= slides.length) newIndex = 0;
    showSlide(newIndex);
});

// Auto slide every 5 seconds
setInterval(() => {
    let newIndex = currentSlide + 1;
    if (newIndex >= slides.length) newIndex = 0;
    showSlide(newIndex);
}, 5000);

// 2. FORM VALIDATION
function valid(event) {
    event.preventDefault();
    
    let name = document.getElementById("namee").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let text = document.getElementById("text").value.trim();
    
    // Clear previous error messages
    document.getElementById("alert").innerText = "";
    document.getElementById("namealert").innerText = "";
    document.getElementById("eealert").innerText = "";
    
    let isValid = true;
    
    // Check if all fields are filled
    if (name === "" || email === "" || subject === "" || text === "") {
        document.getElementById("alert").innerText = "Please fill in all fields!";
        isValid = false;
    }
    
    // Validate name length
    if (name.length < 3 || name.length > 15) {
        document.getElementById("namealert").innerText = "Name must be 3-15 characters!";
        isValid = false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
        document.getElementById("eealert").innerText = "Please enter a valid email address!";
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        alert("Form submitted successfully!");
        document.querySelector('form').reset();
        return true;
    }
    
    return false;
}

// 3. DYNAMIC MENU GENERATION
const menuItems = [
    {
        name: "LASAL CHEESE",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food1.png"
    },
    {
        name: "JUMBO CRAB SHRIMP",
        price: "$24.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food2.png"
    },
    {
        name: "KOKTAIL JUICE",
        price: "$12.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food3.png"
    },
    {
        name: "CAPO STEAK",
        price: "$60.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food4.png"
    },
    {
        name: "DONUTS",
        price: "$8.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food5.png"
    },
    {
        name: "CHEESE PIZZA",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, quis?",
        img: "images/food6.png"
    },
    {
        name: "KOFTA MEAT",
        price: "$40.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food7.jpeg"
    },
    {
        name: "SPANISH PIES",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food8.jpeg"
    },
    {
        name: "CHEESE TOAST",
        price: "$6.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food9.jpeg"
    },
    {
        name: "FRUIT SALAD",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food10.jpeg"
    },
    {
        name: "CHICKEN SHAWARMA",
        price: "$20.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food11.jpeg"
    },
    {
        name: "MEGA CHEESE PIZZA",
        price: "$30.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, incidunt.",
        img: "images/food12.jpeg"
    }
];

// Function to generate menu items
function generateMenu() {
    const dishsone = document.querySelector('.dishsone');
    const dishstwo = document.querySelector('.dishstwo');
    
    // Clear existing content
    dishsone.innerHTML = '';
    dishstwo.innerHTML = '';
    
    // Split items into two columns
    const firstHalf = menuItems.slice(0, 6);
    const secondHalf = menuItems.slice(6, 12);
    
    // Generate first column
    firstHalf.forEach(item => {
        const foodItem = document.createElement('div');
        foodItem.className = `food${menuItems.indexOf(item) + 1}`;
        foodItem.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="tex">
                <h3>${item.name} <span>${item.price}</span></h3>
                <p>${item.description}</p>
            </div>
        `;
        dishsone.appendChild(foodItem);
    });
    
    // Generate second column
    secondHalf.forEach(item => {
        const foodItem = document.createElement('div');
        foodItem.className = `food${menuItems.indexOf(item) + 1}`;
        foodItem.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="tex">
                <h3>${item.name} <span>${item.price}</span></h3>
                <p>${item.description}</p>
            </div>
        `;
        dishstwo.appendChild(foodItem);
    });
}

// Call the function to generate menu
generateMenu();

// 4. GALLERY LIGHTBOX FUNCTIONALITY
let currentImageIndex = 0;
const galleryImages = document.querySelectorAll('.gallery img');
const galleryContainer = document.querySelector('.gallery');

// Create lightbox elements
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.style.cssText = `
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.9);
    z-index: 1000;
    justify-content: center;
    align-items: center;
`;

const lightboxImg = document.createElement('img');
lightboxImg.style.cssText = `
    max-width: 90%;
    max-height: 90%;
    object-fit: contain;
`;

const closeBtn = document.createElement('span');
closeBtn.innerHTML = '&times;';
closeBtn.style.cssText = `
    position: absolute;
    top: 20px;
    right: 40px;
    color: white;
    font-size: 40px;
    cursor: pointer;
    z-index: 1001;
`;

const prevBtn = document.createElement('span');
prevBtn.innerHTML = '&#10094;';
prevBtn.style.cssText = `
    position: absolute;
    top: 50%;
    left: 40px;
    color: white;
    font-size: 60px;
    cursor: pointer;
    transform: translateY(-50%);
    z-index: 1001;
    user-select: none;
`;

const nextBtn = document.createElement('span');
nextBtn.innerHTML = '&#10095;';
nextBtn.style.cssText = `
    position: absolute;
    top: 50%;
    right: 40px;
    color: white;
    font-size: 60px;
    cursor: pointer;
    transform: translateY(-50%);
    z-index: 1001;
    user-select: none;
`;

lightbox.appendChild(closeBtn);
lightbox.appendChild(prevBtn);
lightbox.appendChild(lightboxImg);
lightbox.appendChild(nextBtn);
document.body.appendChild(lightbox);

// Add click event to gallery images
galleryImages.forEach((img, index) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
        currentImageIndex = index;
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
});

// Lightbox controls
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
});

prevBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
});

nextBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    }
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Initialize form submission event
document.querySelector('form').addEventListener('submit', valid);
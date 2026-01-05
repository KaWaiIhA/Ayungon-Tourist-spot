// Complete list of Ayungon, Negros Oriental Tourist Spots
const touristSpots = [
    {
        id: 1,
        name: "Mabato River",
        category: "natural",
        description: "A pristine river perfect for swimming and kayaking. Crystal clear waters flow through scenic landscapes.",
        history: "Local communities have preserved this river for generations as a source of livelihood and recreation.",
        location: "Barangay Mabato, Ayungon",
        image: "images/mabato.jpg"
    },
    {
        id: 2,
        name: "Banban Eco Park",
        category: "natural",
        description: "A lush virgin forest ecosystem home to diverse flora and fauna. Perfect for eco-tourism and nature trails.",
        history: "Protected and maintained by local communities, this forest remains one of the few untouched wilderness areas in the region.",
        location: "Barangay Banban, Ayungon",
        image: "images/eco-p.png"
    },
    {
        id: 3,
        name: "Ayungon Church (San Roque Parish)",
        category: "historical",
        description: "Historic Spanish-era Catholic church featuring classic colonial architecture and religious artifacts.",
        history: "Built during the Spanish colonial period, this church has been a spiritual center for the community for centuries.",
        location: "Town Proper, Ayungon",
        image: "images/church.png   "
    },
    {
        id: 4,
        name: "Pagsalsalan falls/Maaslum twin falls",
        category: "natural",
        description: "A stunning multi-tiered waterfall cascading down moss-covered rocks surrounded by lush vegetation.",
        history: "A hidden gem discovered by locals, now becoming popular among adventure seekers and nature lovers.",
        location: "Barangay Tampocon, Ayungon",
        image: "images/twin-falls.webp"
    },
    {
        id: 5,
        name: "Mabato Caves",
        category: "historical",
        description: "Limestone cave system with historical significance. Used as shelter during World War II.",
        history: "These caves served as hiding places for locals during the Japanese occupation in WWII. Contains historical markings and artifacts.",
        location: "Barangay Mabato, Ayungon",
        image: "images/mabato-cave.jpg"
    },

    {
        id: 7,
        name: "Mount Talinis Foothills",
        category: "natural",
        description: "Scenic foothills of Mount Talinis (Cuernos de Negros) offering hiking trails and panoramic mountain views.",
        history: "Part of the larger Mount Talinis mountain range, these foothills provide access to one of Negros Oriental's iconic peaks.",
        location: "Various Barangays, Ayungon",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
    },
    {
        id: 8,
        name: "Ayungon Mangrove Forest",
        category: "natural",
        description: "Coastal mangrove ecosystem important for marine biodiversity and coastal protection.",
        history: "Community-managed mangrove reforestation project that has revitalized the coastal ecosystem.",
        location: "Coastal Barangays, Ayungon",
        image: "images/magrove.webp"
    },
    {
        id: 9,
        name: "Dunggoanan Beach Resort",
        category: "natural",
        description: "Peaceful coastal area with dark sand beaches and calm waters. Perfect for relaxation and sunset viewing.",
        history: "Traditional fishing community beach that has maintained its rustic charm and natural beauty.",
        location: "Iniban, Ayungon, Negros Oriental.",
        image: "images/beach_resort.jpg"
    },
    {
        id: 10,
        name: "Talalak Rice Terraces",
        category: "natural",
        description: "Picturesque rice terraces showcasing traditional farming methods and stunning agricultural landscapes.",
        history: "Generations-old farming terraces that demonstrate sustainable agricultural practices of local communities.",
        location: "Barangay Talalak, Ayungon",
        image: "images/talakak.png"
    },
    {
        id: 11,
        name: "Ayungon Forest Reserve",
        category: "wildlife",
        description: "Protected forest area rich in biodiversity. Home to various endemic species and wildlife.",
        history: "Designated as a forest reserve to protect the remaining virgin forest and wildlife habitat in the municipality.",
        location: "Barangay Ban-ban, Ayungon",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800"
    },
    {
        id: 12,
        name: "Mt.Cuisaw",
        category: "natural",
        description: " a popular hiking destination known for its accessible trails, twin peaks (Gamay & Dako), cool air, and stunning sunrise/sunset views over rolling hills, offering a refreshing escape with basic campsite facilities (water, comfort rooms, small shops) for adventurers, requiring proper permits and local guides, and serving as a gateway to wider mountain exploration. ",
        history: "A frequented spot for local hikers and nature lovers seeking fresh air and adventure.",
        location: "Ayungon, Negros Oriental, Philippines.",
        image: "images/cuisaw.jpg"
    }
];

// DOM Elements
const grid = document.getElementById("spotsGrid");
const modal = document.getElementById("spotModal");
const modalBody = document.getElementById("modalBody");
const modalImage = document.getElementById("modalImage");

// Render tourist spots based on category
function renderSpots(category) {
    grid.innerHTML = "";
    const filtered = category === "all" ? touristSpots : touristSpots.filter(s => s.category === category);

    filtered.forEach((spot, index) => {
        const card = document.createElement("div");
        card.className = "spot-card";
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="spot-image">
                <img src="${spot.image}" alt="${spot.name}">
            </div>
            <div class="spot-info">
                <span class="spot-category">${spot.category}</span>
                <h3>${spot.name}</h3>
                <p>${spot.description}</p>
                <a href="#" data-id="${spot.id}" class="read-more">Learn more →</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Event delegation for read more links
document.addEventListener("click", e => {
    if (e.target.classList.contains("read-more")) {
        e.preventDefault();
        const id = Number(e.target.dataset.id);
        const spot = touristSpots.find(s => s.id === id);
        
        modalImage.src = spot.image;
        modalImage.alt = spot.name;
        modalBody.innerHTML = `
            <span class="spot-category">${spot.category}</span>
            <h2>${spot.name}</h2>
            <p><strong>Location:</strong> ${spot.location}</p>
            <p>${spot.description}</p>
            <h3>History & Background</h3>
            <p>${spot.history}</p>
        `;
        modal.classList.add("active");
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    if (e.target.id === "closeModal" || e.target.id === "spotModal") {
        modal.classList.remove("active");
        document.body.style.overflow = 'auto';
    }
});

// Filter buttons functionality
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderSpots(btn.dataset.category);
    });
});

// Mobile menu toggle
document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('navLinks').classList.remove('active');
        
        // Update active nav link
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    });
});

// Scroll animations for fade sections
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-section').forEach(el => observer.observe(el));

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Initialize - render all spots on page load
renderSpots("all");

// Add CSS for read-more link if not already in styles
const style = document.createElement('style');
style.textContent = `
    .read-more {
        display: inline-block;
        margin-top: 0.5rem;
        color: var(--primary);
        text-decoration: none;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .read-more:hover {
        color: var(--secondary);
        transform: translateX(5px);
    }
`;
document.head.appendChild(style);
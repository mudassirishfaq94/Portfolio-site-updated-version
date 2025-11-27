// Projects data
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A modern e-commerce solution built with React and MongoDB, featuring real-time inventory management.",
        category: ["frontend", "react", "fullstack"],
        tech: ["React", "MongoDB", "Tailwind"],
        icon: "🌐"
    },
    {
        id: 2,
        title: "WordPress Custom Theme",
        description: "A fully responsive WordPress theme with custom post types and advanced admin panel.",
        category: ["wordpress"],
        tech: ["WordPress", "PHP", "CSS"],
        icon: "📱"
    },
    {
        id: 3,
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates using Supabase.",
        category: ["frontend", "react", "fullstack"],
        tech: ["React", "Supabase", "JavaScript"],
        icon: "⚡"
    },
    {
        id: 4,
        title: "Portfolio Website",
        description: "A beautiful portfolio website with smooth animations and modern design principles.",
        category: ["frontend"],
        tech: ["HTML", "CSS", "JavaScript"],
        icon: "🎨"
    },
    {
        id: 5,
        title: "Shopping Cart App",
        description: "A feature-rich shopping cart with payment integration and inventory management.",
        category: ["react", "fullstack"],
        tech: ["React", "MongoDB", "Node.js"],
        icon: "🛒"
    },
    {
        id: 6,
        title: "Analytics Dashboard",
        description: "A comprehensive analytics dashboard with real-time data visualization and reporting.",
        category: ["frontend", "react", "fullstack"],
        tech: ["React", "Supabase", "Charts.js"],
        icon: "📊"
    },
    {
        id: 7,
        title: "Blog Platform",
        description: "A modern blog platform with user authentication and content management.",
        category: ["wordpress"],
        tech: ["WordPress", "PHP", "MySQL"],
        icon: "📝"
    },
    {
        id: 8,
        title: "Weather App",
        description: "A responsive weather application with location-based forecasts and beautiful UI.",
        category: ["frontend", "react"],
        tech: ["React", "API", "Tailwind"],
        icon: "🌤️"
    },
    {
        id: 9,
        title: "Social Media Dashboard",
        description: "A dashboard for managing multiple social media accounts with analytics.",
        category: ["react", "fullstack"],
        tech: ["React", "MongoDB", "Node.js"],
        icon: "📱"
    },
    {
        id: 10,
        title: "Restaurant Website",
        description: "A beautiful restaurant website with menu, reservations, and online ordering.",
        category: ["wordpress"],
        tech: ["WordPress", "PHP", "WooCommerce"],
        icon: "🍽️"
    },
    {
        id: 11,
        title: "Chat Application",
        description: "Real-time chat application with multiple rooms and user authentication.",
        category: ["react", "fullstack"],
        tech: ["React", "Supabase", "WebSocket"],
        icon: "💬"
    },
    {
        id: 12,
        title: "Landing Page Template",
        description: "A conversion-optimized landing page template with A/B testing capabilities.",
        category: ["frontend"],
        tech: ["HTML", "CSS", "JavaScript"],
        icon: "🚀"
    }
];

// Initialize projects
function initProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';
    
    projects.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        grid.appendChild(projectCard);
    });
    
    // Add fade-in animation
    setTimeout(() => {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}

// Create project card element
function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = `project-card glassmorphism rounded-lg overflow-hidden glow-effect-hover fade-in`;
    card.setAttribute('data-category', project.category.join(' '));
    
    const gradientColors = [
        'from-primary-light to-accent',
        'from-accent to-primary-light',
        'from-primary-DEFAULT to-accent',
        'from-accent to-primary-DEFAULT',
        'from-primary-light to-primary-DEFAULT',
        'from-primary-DEFAULT to-accent'
    ];
    const gradientIndex = index % gradientColors.length;
    
    card.innerHTML = `
        <div class="h-48 bg-gradient-to-br ${gradientColors[gradientIndex]} flex items-center justify-center">
            <span class="text-6xl">${project.icon}</span>
        </div>
        <div class="p-6">
            <h3 class="text-2xl font-semibold mb-3 text-accent">${project.title}</h3>
            <p class="text-gray-300 mb-4">
                ${project.description}
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
                ${project.tech.map(tech => `<span class="px-3 py-1 bg-primary-light/20 rounded-full text-xs">${tech}</span>`).join('')}
            </div>
            <div class="flex gap-3">
                <a href="#" class="px-4 py-2 bg-primary-light hover:bg-primary-DEFAULT rounded text-sm transition-colors">
                    Live Demo
                </a>
                <a href="#" class="px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-black rounded text-sm transition-colors">
                    GitHub
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Filter projects
function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter cards
    cards.forEach(card => {
        const cardCategories = card.getAttribute('data-category').split(' ');
        
        if (category === 'all' || cardCategories.includes(category)) {
            card.style.display = 'block';
            card.classList.add('fade-in');
            setTimeout(() => {
                card.classList.add('visible');
            }, 50);
        } else {
            card.style.display = 'none';
            card.classList.remove('visible');
        }
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    initProjects();
    
    // Filter button clicks
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');
            filterProjects(category);
        });
    });
});


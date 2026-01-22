// WhatsApp Configuration
// WhatsApp number format: countrycode + number without + sign
// Ghana number format: 0501950980 -> 233501950980 (233 country code + number without leading 0)
const WHATSAPP_NUMBER = '233501950980'; // 0501950980 converted to international format

// WhatsApp Group Link
const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/BlVShZgfm2pBbHq5PgshKE';

// Product Database with Detailed Descriptions
const products = {
    'gaming-laptop': {
        name: 'HP Folio 1020 G1',
        price: '₵3,050',
        shortDescription: 'Ultra slim laptop with Core m 5th generation processor',
        fullDescription: 'The HP Folio 1020 G1 is the perfect blend of portability and performance. This ultra-slim laptop features a powerful Core m 5th generation processor, making it ideal for professionals, students, and anyone who values both style and functionality. With its compact 12.5-inch display and premium build quality, it\'s designed for those on the go.',
        icon: 'fas fa-laptop',
        image: 'images/corem.jpg',
        type: 'in-stock',
        features: [
            'Intel Core m 5th Generation Processor for efficient performance',
            '8GB RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and ample storage',
            '12.5" FHD 1080p Display for crisp, clear visuals',
            'Backlit Keyboard for comfortable typing in any lighting',
            'Fingerprint Scanner for secure and quick login',
            'Ultra-slim design for maximum portability',
            'Lightweight construction perfect for travel',
            'Premium build quality with durable materials'
        ],
        deliveryInfo: 'Available for immediate pickup at our store. Same-day delivery available for orders placed before 2 PM.'
    },
    'business-ultrabook': {
        name: 'HP ProBook x360 11 G3',
        price: '₵2,750',
        shortDescription: 'Convertible touchscreen laptop with Intel Quadcore Silver 7th generation',
        fullDescription: 'The HP ProBook x360 11 G3 is a versatile convertible laptop that adapts to your workflow. With its 360-degree hinge, you can use it as a laptop, tablet, tent, or stand mode. The touchscreen display and powerful Intel Quadcore Silver 7th generation processor make it perfect for students, professionals, and creative work.',
        icon: 'fas fa-laptop',
        image: 'images/probook.jpg',
        type: 'in-stock',
        features: [
            'Intel Quadcore Silver 7th Generation Processor for reliable performance',
            '8GB DDR4 RAM for smooth multitasking',
            '128GB SSD for fast boot times and responsive storage',
            '12" FHD 1080p Touchscreen Display for intuitive interaction',
            '360-degree Convertible Design - use as laptop, tablet, tent, or stand',
            'Intel UHD Graphics for smooth visuals and multimedia',
            'Comprehensive connectivity: Type-C, HDMI, 2x USB ports',
            'Built-in Bluetooth for wireless accessories',
            'Versatile 2-in-1 design for maximum flexibility',
            'Perfect for presentations, note-taking, and creative work'
        ],
        deliveryInfo: 'In-stock and ready for pickup. Express delivery available within 24 hours.'
    },
    'flagship-smartphone': {
        name: 'HP EliteBook 745 G6',
        price: '₵4,550',
        shortDescription: 'Professional laptop with Ryzen 5 Pro 8th generation and AMD Radeon Vega graphics',
        fullDescription: 'The HP EliteBook 745 G6 is a powerful professional laptop designed for demanding business users. With its Ryzen 5 Pro 8th generation processor and dedicated AMD Radeon Vega graphics with 2GB DDR5 memory, this laptop delivers exceptional performance for productivity, creativity, and multimedia tasks. The strong battery ensures all-day productivity.',
        icon: 'fas fa-laptop',
        image: 'images/5pro.jpg',
        type: 'in-stock',
        features: [
            'AMD Ryzen 5 Pro 8th Generation Processor for powerful performance',
            '8GB DDR4 RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and responsive storage',
            '14" Full HD 1080p Display for crisp, clear visuals',
            'AMD Radeon Vega Graphics with 2GB dedicated DDR5 memory',
            'Fingerprint Scanner for secure and convenient login',
            'Backlit Keyboard for comfortable typing in any lighting',
            'Strong battery life for extended productivity',
            'Professional build quality with durable design',
            'Perfect for business professionals and power users'
        ],
        deliveryInfo: 'Available now! Pick up today or get same-day delivery in select areas.'
    },
    'budget-smartphone': {
        name: 'HP EliteBook 840 G6',
        price: '₵4,250',
        shortDescription: 'High-performance laptop with Intel Core i7 8th generation and turbo boost technology',
        fullDescription: 'The HP EliteBook 840 G6 is a premium business laptop that delivers exceptional performance. Powered by Intel Core i7 8th generation processor with base speed of 2.1GHz and turbo boost up to 4.6GHz, this laptop handles demanding tasks with ease. Perfect for professionals who need power, reliability, and portability.',
        icon: 'fas fa-laptop',
        image: 'images/g6.jpg',
        type: 'in-stock',
        features: [
            'Intel Core i7 8th Generation Processor for exceptional performance',
            '2.1GHz base speed with Turbo Boost up to 4.6GHz for power when needed',
            '8GB DDR4 RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and responsive storage',
            '14" Full HD 1080p Display for crisp, clear visuals',
            'Type-C Port for modern connectivity and fast data transfer',
            'Built-in Webcam for video calls and conferences',
            'Professional build quality with durable design',
            'Perfect for business professionals and power users',
            'EliteBook reliability and enterprise-grade features'
        ],
        deliveryInfo: 'In-stock and ready to ship. Free shipping on all orders!'
    },
   
};

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
});

// Join WhatsApp Group
function joinWhatsAppGroup() {
    // If you have a WhatsApp group link, use it
    if (WHATSAPP_GROUP_LINK && WHATSAPP_GROUP_LINK !== 'https://chat.whatsapp.com/YOUR_GROUP_LINK') {
        window.open(WHATSAPP_GROUP_LINK, '_blank');
    } else {
        // Otherwise, open a direct chat with your WhatsApp number
        const message = encodeURIComponent('Hi! I want to join the VIP Tech Community and get daily deals!');
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        window.open(whatsappURL, '_blank');
    }
}

// Inquire about a Product
function inquireProduct(productName) {
    const message = encodeURIComponent(`Hi! I'm interested in the ${productName}. Is it still available?`);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation to product cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all product cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.product-card, .pre-order-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add hover effect enhancement
document.querySelectorAll('.product-card, .pre-order-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Product Detail Modal Functions
function showProductDetails(productId) {
    const product = products[productId];
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    const modal = document.getElementById('productModal');
    const modalContent = {
        image: document.getElementById('modalProductImg'),
        badge: document.getElementById('modalBadge'),
        countdown: document.getElementById('modalCountdown'),
        name: document.getElementById('modalProductName'),
        price: document.getElementById('modalPrice'),
        description: document.getElementById('modalDescription'),
        features: document.getElementById('modalFeatures'),
        deliveryInfo: document.getElementById('modalDeliveryInfo'),
        chatBtn: document.getElementById('modalChatBtn'),
        buttonText: document.getElementById('modalButtonText')
    };

    // Set product image
    if (product.image) {
        modalContent.image.src = product.image;
        modalContent.image.alt = product.name;
        modalContent.image.style.display = 'block';
    } else {
        // Fallback to icon if no image
        modalContent.image.style.display = 'none';
    }

    // Set badge
    modalContent.badge.textContent = product.type === 'in-stock' 
        ? 'In-Shop / Ready for Pickup' 
        : 'Pre-order: 5-Day Delivery';
    modalContent.badge.className = 'modal-badge ' + product.type;

    // Set countdown (only for pre-orders)
    if (product.type === 'pre-order') {
        modalContent.countdown.style.display = 'flex';
        modalContent.countdown.innerHTML = '<i class="fas fa-clock"></i><span>5 Days</span>';
    } else {
        modalContent.countdown.style.display = 'none';
    }

    // Set product name
    modalContent.name.textContent = product.name;

    // Set price
    modalContent.price.textContent = product.price;

    // Set description
    modalContent.description.textContent = product.fullDescription;

    // Set features
    modalContent.features.innerHTML = '<h3>Key Features</h3><ul>' + 
        product.features.map(feature => `<li>${feature}</li>`).join('') + 
        '</ul>';

    // Set delivery info
    const deliveryIcon = product.type === 'in-stock' ? 'fas fa-store' : 'fas fa-truck';
    const deliveryClass = product.type === 'in-stock' ? 'in-stock' : 'pre-order';
    modalContent.deliveryInfo.className = 'modal-delivery-info ' + deliveryClass;
    modalContent.deliveryInfo.innerHTML = `<i class="${deliveryIcon}"></i><span>${product.deliveryInfo}</span>`;

    // Set button text and action
    if (product.type === 'pre-order') {
        modalContent.buttonText.textContent = 'Claim This Item';
        modalContent.chatBtn.className = 'modal-chat-btn pre-order';
    } else {
        modalContent.buttonText.textContent = 'Chat to Buy';
        modalContent.chatBtn.className = 'modal-chat-btn';
    }

    // Set button click handler
    modalContent.chatBtn.onclick = function() {
        inquireProduct(product.name);
    };

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Close modal handlers
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Close button
    document.querySelector('.modal-close').onclick = closeModal;

    // Close on background click
    modal.onclick = function(e) {
        if (e.target === modal) {
            closeModal();
        }
    };

    // Close on ESC key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

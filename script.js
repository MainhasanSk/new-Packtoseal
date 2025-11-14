// ========================================
// PACKTOSEAL™ - Main JavaScript File
// Updated: November 12, 2025
// Optimized & Cleaned Version
// ========================================

// ==========================================
// 1. MOBILE NAVIGATION TOGGLE
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
});

// ==========================================
// 2. IMAGE GALLERY FUNCTION
// ==========================================
function showImage(dot, index) {
    const gallery = dot.closest('.product-images').querySelector('.image-gallery');
    const images = gallery.querySelectorAll('.product-img');
    const dots = dot.closest('.product-images').querySelectorAll('.dot');

    // Remove active class from all images and dots
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    // Add active class to selected image and dot
    images[index].classList.add('active');
    dot.classList.add('active');
}

// ==========================================
// 3. AUTO-ADVANCE IMAGE GALLERIES
// ==========================================
function autoAdvanceGalleries() {
    const galleries = document.querySelectorAll('.image-gallery');

    galleries.forEach(gallery => {
        const images = gallery.querySelectorAll('.product-img');
        const dots = gallery.closest('.product-images')?.querySelectorAll('.dot');

        if (images.length > 1 && dots) {
            let currentIndex = 0;

            setInterval(() => {
                // Remove active class from current image and dot
                images[currentIndex].classList.remove('active');
                dots[currentIndex].classList.remove('active');

                // Move to next image
                currentIndex = (currentIndex + 1) % images.length;

                // Add active class to new image and dot
                images[currentIndex].classList.add('active');
                dots[currentIndex].classList.add('active');
            }, 4000); // Change image every 4 seconds
        }
    });
}

// Initialize auto-advance when page loads
document.addEventListener('DOMContentLoaded', autoAdvanceGalleries);

// ==========================================
// 4. PRODUCT FILTER FUNCTIONALITY
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-detail-card');

    if (filterButtons.length > 0 && productCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                const filter = this.getAttribute('data-filter');

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Filter products
                productCards.forEach(card => {
                    const category = card.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeInUp 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Optional: Scroll to products section on mobile after filtering
                if (window.innerWidth <= 768) {
                    const productsSection = document.querySelector('.products-catalog');
                    if (productsSection) {
                        setTimeout(() => {
                            productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 100);
                    }
                }
            });
        });
    }
});

// ==========================================
// 5. CONTACT FORM HANDLING
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            // Create WhatsApp message
            const message = `Hello! I'm interested in PACKTOSEAL packaging solutions.
            
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Company: ${data.company || 'Not specified'}
Product Interest: ${data.product}
Message: ${data.message}`;

            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);

            // Redirect to WhatsApp
            window.open(`https://wa.me/916003593460?text=${encodedMessage}`, '_blank');

            // Show success message
            alert('Thank you for your inquiry! You will be redirected to WhatsApp to complete your message.');

            // Reset form
            this.reset();
        });
    }
});

// ==========================================
// 6. SMOOTH SCROLLING FOR ANCHOR LINKS
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ==========================================
// 7. NAVBAR SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'var(--white)';
            navbar.style.backdropFilter = 'none';
        }
    }
});

// ==========================================
// 8. LOADING ANIMATION
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    // Add loading class to body initially
    document.body.classList.add('loading');

    // Remove loading class after page loads
    window.addEventListener('load', function () {
        document.body.classList.remove('loading');
    });
});

// ==========================================
// 9. WHATSAPP FLOATING BUTTON ANIMATION
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const whatsappFloat = document.querySelector('.whatsapp-float');

    if (whatsappFloat) {
        // Add click tracking
        whatsappFloat.addEventListener('click', function () {
            console.log('WhatsApp float button clicked');
        });

        // Show/hide based on scroll position
        let lastScrollTop = 0;
        window.addEventListener('scroll', function () {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > 500) {
                whatsappFloat.style.opacity = '1';
                whatsappFloat.style.visibility = 'visible';
            } else {
                whatsappFloat.style.opacity = '0.7';
            }

            // Scale animation on scroll
            if (scrollTop < lastScrollTop - 5) {
                whatsappFloat.style.transform = 'scale(1.1)';
            } else {
                whatsappFloat.style.transform = 'scale(1)';
            }

            lastScrollTop = scrollTop;
        });
    }
});

// ==========================================
// 10. SCROLL ANIMATION OBSERVER
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe elements with data-aos attributes
document.addEventListener('DOMContentLoaded', function () {
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// ==========================================
// 11. STATISTICS COUNTER ANIMATION
// ==========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.innerText.replace(/\D/g, ''));
        if (isNaN(target)) return;
        
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.floor(current) + (counter.innerText.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = counter.dataset.original || counter.innerText;
            }
        };

        // Store original text
        counter.dataset.original = counter.innerText;

        // Start animation when element comes into view
        const statsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(counter);
    });
}

// Initialize counter animation
document.addEventListener('DOMContentLoaded', animateCounters);

// ==========================================
// 12. ADD TO INQUIRY FUNCTION
// ==========================================
function addToInquiry(productName, productSpecs) {
    const message = `I'm interested in the ${productName}. Please provide more details about pricing and availability.

Product Specifications:
${productSpecs}

Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/916003593460?text=${encodedMessage}`, '_blank');
}

// ==========================================
// 13. LAZY LOADING IMAGES
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

// ==========================================
// 14. FORM VALIDATION ENHANCEMENT
// ==========================================
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });

    return isValid;
}

// Add error styling for form validation
const formStyle = document.createElement('style');
formStyle.textContent = `
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #dc3545;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
    }
`;
document.head.appendChild(formStyle);

// ==========================================
// 15. IMAGE MODAL FUNCTIONALITY
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <span class="image-modal-close">&times;</span>
        <img class="image-modal-content" id="modal-img">
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.image-modal-close');

    // Add click event to all product images
    document.querySelectorAll('.product-detail-card .product-img').forEach(img => {
        img.addEventListener('click', function () {
            modal.style.display = 'block';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
        });
    });

    // Close modal when clicking the close button
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
        });
    }

    // Close modal when clicking outside the image
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
});

// ==========================================
// 16. IMAGE MODAL STYLING (Dynamic)
// ==========================================
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    .image-modal {
        display: none;
        position: fixed;
        z-index: 9999;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
        background-color: rgba(0, 0, 0, 0.9);
        animation: fadeIn 0.3s ease;
    }

    .image-modal-content {
        margin: auto;
        display: block;
        width: 80%;
        max-width: 900px;
        max-height: 90vh;
        object-fit: contain;
        animation: zoomIn 0.3s ease;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    .image-modal-close {
        position: absolute;
        top: 20px;
        right: 35px;
        color: #f1f1f1;
        font-size: 40px;
        font-weight: bold;
        transition: 0.3s;
        cursor: pointer;
        z-index: 10000;
    }

    .image-modal-close:hover,
    .image-modal-close:focus {
        color: #ff6b35;
        text-decoration: none;
        cursor: pointer;
    }

    @keyframes zoomIn {
        from {
            transform: translate(-50%, -50%) scale(0);
        }
        to {
            transform: translate(-50%, -50%) scale(1);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @media (max-width: 768px) {
        .image-modal-content {
            width: 95%;
        }
        
        .image-modal-close {
            top: 10px;
            right: 20px;
            font-size: 35px;
        }
    }
`;
document.head.appendChild(modalStyle);

// ==========================================
// 17. ADVANCED FUZZY SEARCH SYSTEM
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('productSearch');
    const searchClear = document.getElementById('searchClear');
    const searchResultsCount = document.getElementById('searchResultsCount');
    const resultCount = document.getElementById('resultCount');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const suggestionsList = document.getElementById('suggestionsList');
    const productCards = document.querySelectorAll('.product-detail-card');

    if (!searchInput || productCards.length === 0) return;

    // Build product index for search
    const productIndex = Array.from(productCards).map(card => {
        const title = card.querySelector('h3')?.textContent || '';
        const specs = Array.from(card.querySelectorAll('.product-specs li'))
            .map(li => li.textContent)
            .join(' ');
        const category = card.getAttribute('data-category') || '';
        
        return {
            element: card,
            title: title,
            specs: specs,
            category: category,
            searchText: (title + ' ' + specs + ' ' + category).toLowerCase()
        };
    });

    // Advanced fuzzy matching function
    function fuzzyMatch(searchTerm, targetText) {
        // Normalize: remove spaces, convert to lowercase
        const normalizedSearch = searchTerm.toLowerCase().replace(/\s+/g, '');
        const normalizedTarget = targetText.toLowerCase().replace(/\s+/g, '');

        // Exact match
        if (normalizedTarget.includes(normalizedSearch)) {
            return 100;
        }

        // Similar character matching (ignore vowels a, e, i, o, u)
        const consonantsSearch = normalizedSearch.replace(/[aeiou]/g, '');
        const consonantsTarget = normalizedTarget.replace(/[aeiou]/g, '');
        
        if (consonantsTarget.includes(consonantsSearch)) {
            return 80;
        }

        // Calculate similarity score
        let score = 0;
        let searchIndex = 0;
        
        for (let i = 0; i < normalizedTarget.length && searchIndex < normalizedSearch.length; i++) {
            if (normalizedTarget[i] === normalizedSearch[searchIndex]) {
                score += 10;
                searchIndex++;
            }
        }

        // Partial word match
        const searchWords = searchTerm.toLowerCase().split(/\s+/);
        const targetWords = targetText.toLowerCase().split(/\s+/);
        
        let wordMatches = 0;
        searchWords.forEach(searchWord => {
            targetWords.forEach(targetWord => {
                if (targetWord.includes(searchWord) || searchWord.includes(targetWord)) {
                    wordMatches += 15;
                }
            });
        });

        score += wordMatches;

        // Bonus for matching at start
        if (normalizedTarget.startsWith(normalizedSearch.substring(0, 3))) {
            score += 20;
        }

        return score;
    }

    // Search and filter products
    function performSearch(searchTerm) {
        if (!searchTerm.trim()) {
            // Show all products
            productCards.forEach(card => {
                card.style.display = 'block';
                card.classList.remove('search-highlight');
            });
            searchResultsCount.style.display = 'none';
            searchSuggestions.style.display = 'none';
            searchClear.style.display = 'none';
            return;
        }

        searchClear.style.display = 'block';

        // Score all products
        const scoredProducts = productIndex.map(product => {
            const titleScore = fuzzyMatch(searchTerm, product.title) * 2;
            const specsScore = fuzzyMatch(searchTerm, product.specs);
            const categoryScore = fuzzyMatch(searchTerm, product.category) * 1.5;
            
            return {
                ...product,
                score: titleScore + specsScore + categoryScore
            };
        });

        // Sort by score and filter
        const threshold = 20;
        const matchedProducts = scoredProducts
            .filter(p => p.score >= threshold)
            .sort((a, b) => b.score - a.score);

        // Show/hide products
        productCards.forEach(card => {
            const isMatched = matchedProducts.some(p => p.element === card);
            card.style.display = isMatched ? 'block' : 'none';
            
            if (isMatched) {
                card.classList.add('search-highlight');
                setTimeout(() => card.classList.remove('search-highlight'), 600);
            }
        });

        // Update results count
        resultCount.textContent = matchedProducts.length;
        searchResultsCount.style.display = 'block';

        // Show suggestions
        showSuggestions(matchedProducts.slice(0, 5), searchTerm);
    }

    // Show search suggestions dropdown
    function showSuggestions(products, searchTerm) {
        if (products.length === 0) {
            suggestionsList.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>No products found</h4>
                    <p>Try different keywords like "band sealer", "vacuum", "filling machine"</p>
                </div>
            `;
            searchSuggestions.style.display = 'block';
            return;
        }

        suggestionsList.innerHTML = products.map(product => {
            const categoryName = getCategoryName(product.category);
            return `
                <div class="suggestion-item" data-product-title="${product.title}">
                    <div class="suggestion-icon">
                        <i class="fas fa-box"></i>
                    </div>
                    <div class="suggestion-content">
                        <div class="suggestion-name">${highlightMatch(product.title, searchTerm)}</div>
                        <div class="suggestion-category">${categoryName}</div>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers to suggestions
        suggestionsList.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', function() {
                const productTitle = this.getAttribute('data-product-title');
                scrollToProduct(productTitle);
                searchSuggestions.style.display = 'none';
            });
        });

        searchSuggestions.style.display = 'block';
    }

    // Highlight matching text
    function highlightMatch(text, searchTerm) {
        const regex = new RegExp(`(${searchTerm.split(' ').join('|')})`, 'gi');
        return text.replace(regex, '<strong style="color: var(--primary-color);">$1</strong>');
    }

    // Get friendly category name
    function getCategoryName(category) {
        const categoryMap = {
            'band-sealer': 'Band Sealer Machines',
            'vacuum': 'Vacuum Packaging',
            'l-sealer': 'L Sealer Machines',
            'shrink': 'Shrink Tunnel',
            'carton': 'Carton Systems',
            'strapping': 'Strapping Machines',
            'liquid': 'Liquid Filling',
            'granule': 'Granule Filling',
            'ffs': 'FFS Machines',
            'induction': 'Induction Sealing',
            'labeling': 'Labeling Machines',
            'tube': 'Tube Sealing',
            'conveyor': 'Conveyors',
            'foot': 'Foot Sealing',
            'capping': 'Capping Machines',
            'wrapper': 'Hand Wrapper',
            'inkjet': 'Inkjet Printers',
            'wrapping': 'Box Wrapping',
            'pallet': 'Pallet Equipment',
            'consumable': 'Consumable Items',
            'pillow': 'Pillow Packaging'
        };
        return categoryMap[category] || category;
    }

    // Scroll to specific product
    function scrollToProduct(productTitle) {
        const targetCard = Array.from(productCards).find(card => 
            card.querySelector('h3')?.textContent === productTitle
        );
        
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.classList.add('search-highlight');
            setTimeout(() => targetCard.classList.remove('search-highlight'), 1000);
        }
    }

    // Event listeners
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value);
        }, 300);
    });

    searchInput.addEventListener('focus', function() {
        if (this.value.trim()) {
            performSearch(this.value);
        }
    });

    searchClear.addEventListener('click', function() {
        searchInput.value = '';
        performSearch('');
        searchInput.focus();
    });

    // Close suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.style.display = 'none';
        }
    });

    // Keyboard navigation
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const firstSuggestion = suggestionsList.querySelector('.suggestion-item');
            if (firstSuggestion) {
                firstSuggestion.click();
            }
        }
    });

    console.log('✓ Fuzzy Search System Initialized');
    console.log(`✓ Indexed ${productIndex.length} products`);
});

// ==========================================
// 18. MOBILE FILTER TOUCH OPTIMIZATION
// ==========================================
if ('ontouchstart' in window && window.innerWidth <= 768) {
    document.addEventListener('DOMContentLoaded', function() {
        const filterButtons = document.querySelector('.filter-buttons');
        
        if (!filterButtons) return;

        let startY = 0;
        let scrollTop = 0;

        filterButtons.addEventListener('touchstart', function(e) {
            startY = e.touches[0].clientY;
            scrollTop = filterButtons.scrollTop;
        }, { passive: true });

        filterButtons.addEventListener('touchmove', function(e) {
            const touchY = e.touches[0].clientY;
            const deltaY = touchY - startY;
            
            // Allow vertical scrolling within filter container
            if (Math.abs(deltaY) > 5) {
                filterButtons.scrollTop = scrollTop - deltaY;
            }
        }, { passive: true });
    });
}

// ==========================================
// 19. CONSOLE LOG - INITIALIZATION
// ==========================================
console.log('=================================');
console.log('PACKTOSEAL™ Website Initialized');
console.log('=================================');
console.log('✓ Mobile Navigation');
console.log('✓ Product Filters (Normal Scroll)');
console.log('✓ Fuzzy Search System');
console.log('✓ WhatsApp Integration');
console.log('✓ Scroll Animations');
console.log('✓ Contact Form');
console.log('✓ Image Modal');
console.log('✓ Lazy Loading');
console.log('=================================');

// ==========================================
// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Optional: Add a little bounce effect
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });

    console.log('✓ Scroll to Top button initialized');
});

// ==========================================
// PROFESSIONAL SEARCH WITH DROPDOWN
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('productSearch');
    const searchClear = document.getElementById('searchClear');
    const searchInfo = document.getElementById('searchInfo');
    const resultText = document.getElementById('resultText');
    const searchDropdown = document.getElementById('searchDropdown');
    const suggestionsList = document.getElementById('suggestionsList');
    const productCards = document.querySelectorAll('.product-detail-card');

    if (!searchInput || productCards.length === 0) return;

    // Build product index
    const productIndex = Array.from(productCards).map(card => {
        const title = card.querySelector('h3')?.textContent || '';
        const specs = Array.from(card.querySelectorAll('.product-specs li'))
            .map(li => li.textContent)
            .join(' ');
        const category = card.getAttribute('data-category') || '';
        
        return {
            element: card,
            title: title,
            specs: specs,
            category: category,
            searchText: (title + ' ' + specs + ' ' + category).toLowerCase()
        };
    });

    // Fuzzy matching function
    function fuzzyMatch(searchTerm, targetText) {
        const normalizedSearch = searchTerm.toLowerCase().replace(/\s+/g, '');
        const normalizedTarget = targetText.toLowerCase().replace(/\s+/g, '');

        if (normalizedTarget.includes(normalizedSearch)) return 100;

        const consonantsSearch = normalizedSearch.replace(/[aeiou]/g, '');
        const consonantsTarget = normalizedTarget.replace(/[aeiou]/g, '');
        
        if (consonantsTarget.includes(consonantsSearch)) return 80;

        let score = 0;
        let searchIndex = 0;
        
        for (let i = 0; i < normalizedTarget.length && searchIndex < normalizedSearch.length; i++) {
            if (normalizedTarget[i] === normalizedSearch[searchIndex]) {
                score += 10;
                searchIndex++;
            }
        }

        const searchWords = searchTerm.toLowerCase().split(/\s+/);
        const targetWords = targetText.toLowerCase().split(/\s+/);
        
        let wordMatches = 0;
        searchWords.forEach(searchWord => {
            targetWords.forEach(targetWord => {
                if (targetWord.includes(searchWord) || searchWord.includes(targetWord)) {
                    wordMatches += 15;
                }
            });
        });

        score += wordMatches;

        if (normalizedTarget.startsWith(normalizedSearch.substring(0, 3))) {
            score += 20;
        }

        return score;
    }

    // Get category name
    function getCategoryName(category) {
        const categoryMap = {
            'band-sealer': 'Band Sealer Machines',
            'vacuum': 'Vacuum Packaging',
            'l-sealer': 'L Sealer Machines',
            'shrink': 'Shrink Tunnel',
            'carton': 'Carton Systems',
            'strapping': 'Strapping Machines',
            'liquid': 'Liquid Filling',
            'granule': 'Granule Filling',
            'ffs': 'FFS Machines',
            'induction': 'Induction Sealing',
            'labeling': 'Labeling Machines',
            'tube': 'Tube Sealing',
            'conveyor': 'Conveyors',
            'foot': 'Foot Sealing',
            'capping': 'Capping Machines',
            'wrapper': 'Hand Wrapper',
            'inkjet': 'Inkjet Printers',
            'wrapping': 'Box Wrapping',
            'pallet': 'Pallet Equipment',
            'consumable': 'Consumable Items',
            'pillow': 'Pillow Packaging'
        };
        return categoryMap[category] || category;
    }

    // Show dropdown suggestions
    function showDropdown(products, searchTerm) {
        if (products.length === 0) {
            suggestionsList.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>No products found</h4>
                    <p>Try "band sealer", "vacuum", or "filling machine"</p>
                </div>
            `;
            searchDropdown.style.display = 'block';
            return;
        }

        suggestionsList.innerHTML = products.slice(0, 5).map(product => {
            const categoryName = getCategoryName(product.category);
            const highlightedTitle = product.title.replace(
                new RegExp(`(${searchTerm.split(' ').join('|')})`, 'gi'),
                '<strong style="color: var(--primary-color);">$1</strong>'
            );
            
            return `
                <div class="suggestion-item" data-product-title="${product.title}">
                    <div class="suggestion-icon">
                        <i class="fas fa-box"></i>
                    </div>
                    <div class="suggestion-content">
                        <div class="suggestion-name">${highlightedTitle}</div>
                        <div class="suggestion-category">${categoryName}</div>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers
        suggestionsList.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', function() {
                const productTitle = this.getAttribute('data-product-title');
                scrollToProduct(productTitle);
                searchDropdown.style.display = 'none';
            });
        });

        searchDropdown.style.display = 'block';
    }

    // Scroll to product
    function scrollToProduct(productTitle) {
        const targetCard = Array.from(productCards).find(card => 
            card.querySelector('h3')?.textContent === productTitle
        );
        
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.style.animation = 'pulse 0.6s ease';
        }
    }

    // Search and filter
    function performSearch(searchTerm) {
        if (!searchTerm.trim()) {
            productCards.forEach(card => {
                card.style.display = 'block';
            });
            searchInfo.style.display = 'none';
            searchDropdown.style.display = 'none';
            searchClear.style.display = 'none';
            return;
        }

        searchClear.style.display = 'flex';

        const scoredProducts = productIndex.map(product => {
            const titleScore = fuzzyMatch(searchTerm, product.title) * 2;
            const specsScore = fuzzyMatch(searchTerm, product.specs);
            const categoryScore = fuzzyMatch(searchTerm, product.category) * 1.5;
            
            return {
                ...product,
                score: titleScore + specsScore + categoryScore
            };
        });

        const threshold = 20;
        const matchedProducts = scoredProducts
            .filter(p => p.score >= threshold)
            .sort((a, b) => b.score - a.score);

        productCards.forEach(card => {
            const isMatched = matchedProducts.some(p => p.element === card);
            card.style.display = isMatched ? 'block' : 'none';
        });

        const count = matchedProducts.length;
        resultText.textContent = count === 1 ? `${count} product found` : `${count} products found`;
        searchInfo.style.display = 'flex';

        showDropdown(matchedProducts, searchTerm);
    }

    // Event listeners
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value);
        }, 300);
    });

    searchInput.addEventListener('focus', function() {
        if (this.value.trim()) {
            performSearch(this.value);
        }
    });

    searchClear.addEventListener('click', function() {
        searchInput.value = '';
        performSearch('');
        searchInput.focus();
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
            searchDropdown.style.display = 'none';
        }
    });

    // Escape key to clear
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchInput.value = '';
            performSearch('');
            searchDropdown.style.display = 'none';
        }
    });

    console.log('✓ Professional Search with Dropdown Initialized');
});



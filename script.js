
        // Sample image data - replace with your actual images
        const imageData = [
            {
                id: 1,
                src: 'https://picsum.photos/400/300?random=1',
                title: 'Mountain Landscape',
                description: 'A breathtaking view of snow-capped mountains reflecting in a crystal clear lake.',
                category: 'nature'
            },
            {
                id: 2,
                src: 'https://picsum.photos/400/300?random=2',
                title: 'Modern Architecture',
                description: 'Contemporary building design showcasing clean lines and geometric patterns.',
                category: 'architecture'
            },
            {
                id: 3,
                src: 'https://picsum.photos/400/300?random=3',
                title: 'Portrait Study',
                description: 'An intimate portrait capturing natural emotion and lighting.',
                category: 'portrait'
            },
            {
                id: 4,
                src: 'https://picsum.photos/400/300?random=4',
                title: 'Abstract Composition',
                description: 'A colorful abstract piece exploring form and movement.',
                category: 'abstract'
            },
            {
                id: 5,
                src: 'https://picsum.photos/400/300?random=5',
                title: 'Forest Path',
                description: 'A mysterious path winding through an ancient forest.',
                category: 'nature'
            },
            {
                id: 6,
                src: 'https://picsum.photos/400/300?random=6',
                title: 'Urban Skyline',
                description: 'City lights creating a stunning nighttime skyline.',
                category: 'architecture'
            },
            {
                id: 7,
                src: 'https://picsum.photos/400/300?random=7',
                title: 'Creative Portrait',
                description: 'Artistic portrait with dramatic lighting and composition.',
                category: 'portrait'
            },
            {
                id: 8,
                src: 'https://picsum.photos/400/300?random=8',
                title: 'Color Flow',
                description: 'Abstract artwork featuring flowing colors and organic shapes.',
                category: 'abstract'
            },
            {
                id: 9,
                src: 'https://picsum.photos/400/300?random=9',
                title: 'Ocean Waves',
                description: 'Powerful waves crashing against rocky cliffs.',
                category: 'nature'
            },
            {
                id: 10,
                src: 'https://picsum.photos/400/300?random=10',
                title: 'Desert Sunset',
                description: 'Golden hour in the vast desert with dramatic cloud formations.',
                category: 'nature'
            },
            {
                id: 11,
                src: 'https://picsum.photos/400/300?random=11',
                title: 'Glass Tower',
                description: 'Reflective glass building reaching toward the sky.',
                category: 'architecture'
            },
            {
                id: 12,
                src: 'https://picsum.photos/400/300?random=12',
                title: 'Street Portrait',
                description: 'Candid street photography capturing authentic moments.',
                category: 'portrait'
            },
            {
                id: 13,
                src: 'https://picsum.photos/400/300?random=13',
                title: 'Geometric Dreams',
                description: 'Abstract geometric patterns in vibrant colors.',
                category: 'abstract'
            },
            {
                id: 14,
                src: 'https://picsum.photos/400/300?random=14',
                title: 'Autumn Forest',
                description: 'Fall colors painting the forest in warm hues.',
                category: 'nature'
            },
            {
                id: 15,
                src: 'https://picsum.photos/400/300?random=15',
                title: 'Bridge Architecture',
                description: 'Engineering marvel spanning across the water.',
                category: 'architecture'
            },
            {
                id: 16,
                src: 'https://picsum.photos/400/300?random=16',
                title: 'Fashion Portrait',
                description: 'High fashion photography with dramatic styling.',
                category: 'portrait'
            },
            {
                id: 17,
                src: 'https://picsum.photos/400/300?random=17',
                title: 'Liquid Motion',
                description: 'Abstract representation of flowing liquid forms.',
                category: 'abstract'
            },
            {
                id: 18,
                src: 'https://picsum.photos/400/300?random=18',
                title: 'Misty Mountains',
                description: 'Early morning mist rolling over mountain peaks.',
                category: 'nature'
            }
        ];

        let currentImageIndex = 0;
        let filteredImages = [...imageData];

        // DOM elements
        const gallery = document.getElementById('gallery');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxDesc = document.getElementById('lightboxDesc');
        const closeBtn = document.getElementById('closeBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const darkModeToggle = document.getElementById('darkModeToggle');

        // Dark mode functionality
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            
            // Update toggle button
            const icon = darkModeToggle.querySelector('.icon');
            const text = darkModeToggle.querySelector('span:last-child');
            
            if (isDarkMode) {
                icon.textContent = '☀️';
                text.textContent = 'Light Mode';
            } else {
                icon.textContent = '🌙';
                text.textContent = 'Dark Mode';
            }
            
            // Save preference
            localStorage.setItem('darkMode', isDarkMode);
        }

        // Load dark mode preference
        function loadDarkModePreference() {
            const isDarkMode = localStorage.getItem('darkMode') === 'true';
            if (isDarkMode) {
                document.body.classList.add('dark-mode');
                const icon = darkModeToggle.querySelector('.icon');
                const text = darkModeToggle.querySelector('span:last-child');
                icon.textContent = '☀️';
                text.textContent = 'Light Mode';
            }
        }

        // Initialize gallery
        function initGallery() {
            loadDarkModePreference();
            renderGallery(imageData);
            setupEventListeners();
        }

        // Render gallery items
        function renderGallery(images) {
            gallery.innerHTML = '';
            images.forEach((image, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.setAttribute('data-category', image.category);
                galleryItem.innerHTML = `
                    <img src="${image.src}" alt="${image.title}" loading="lazy">
                    <div class="category-badge">${image.category}</div>
                    <div class="overlay">
                        <div class="overlay-content">
                            <h3>${image.title}</h3>
                            <p>${image.description}</p>
                        </div>
                    </div>
                `;
                
                galleryItem.addEventListener('click', () => openLightbox(index, images));
                gallery.appendChild(galleryItem);
                
                // Add staggered animation delay
                setTimeout(() => {
                    galleryItem.style.animationDelay = `${index * 0.1}s`;
                }, index * 50);
            });
        }

        // Filter functionality
        function filterImages(category) {
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            if (category === 'all') {
                filteredImages = [...imageData];
                galleryItems.forEach(item => {
                    item.classList.remove('hidden');
                });
            } else {
                filteredImages = imageData.filter(img => img.category === category);
                galleryItems.forEach(item => {
                    if (item.getAttribute('data-category') === category) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            }
        }

        // Open lightbox
        function openLightbox(index, images) {
            currentImageIndex = index;
            filteredImages = images;
            updateLightboxContent();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Close lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Update lightbox content
        function updateLightboxContent() {
            const currentImage = filteredImages[currentImageIndex];
            lightboxImg.src = currentImage.src;
            lightboxImg.alt = currentImage.title;
            lightboxTitle.textContent = currentImage.title;
            lightboxDesc.textContent = currentImage.description;
        }

        // Navigate to next image
        function nextImage() {
            currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
            updateLightboxContent();
        }

        // Navigate to previous image
        function prevImage() {
            currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
            updateLightboxContent();
        }

        // Setup event listeners
        function setupEventListeners() {
            // Dark mode toggle
            darkModeToggle.addEventListener('click', toggleDarkMode);
            
            // Filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    filterImages(btn.getAttribute('data-filter'));
                });
            });

            // Lightbox controls
            closeBtn.addEventListener('click', closeLightbox);
            nextBtn.addEventListener('click', nextImage);
            prevBtn.addEventListener('click', prevImage);

            // Close lightbox on background click
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('active')) return;
                
                switch(e.key) {
                    case 'Escape':
                        closeLightbox();
                        break;
                    case 'ArrowRight':
                        nextImage();
                        break;
                    case 'ArrowLeft':
                        prevImage();
                        break;
                }
            });
        }

        // Initialize the gallery when the page loads
        document.addEventListener('DOMContentLoaded', initGallery);

        // Add smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    
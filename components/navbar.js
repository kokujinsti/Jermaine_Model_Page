class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    transition: background-color 0.3s ease;
                }
                nav.scrolled {
                    background-color: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                }
            </style>
            <nav class="fixed w-full z-50 py-4 px-4 md:px-8">
                <div class="flex justify-between items-center max-w-7xl mx-auto">
                    <a href="#" class="text-2xl font-bold">GlamFrame</a>
                    
                    <!-- Desktop Navigation -->
                    <div class="hidden md:flex space-x-8">
                        <a href="#" class="hover:text-secondary-500 transition">Home</a>
                        <a href="#portfolio" class="hover:text-secondary-500 transition">Portfolio</a>
                        <a href="#about" class="hover:text-secondary-500 transition">About</a>
                        <a href="#contact" class="hover:text-secondary-500 transition">Contact</a>
                    </div>
                    
                    <!-- Mobile Menu Button -->
                    <button data-collapse-toggle="mobile-menu" type="button" class="md:hidden p-2 rounded-lg hover:bg-primary-500 transition">
                        <i data-feather="menu"></i>
                    </button>
                </div>
                
                <!-- Mobile Navigation -->
                <div id="mobile-menu" class="hidden md:hidden mt-4">
                    <div class="flex flex-col space-y-2">
                        <a href="#" class="block px-4 py-2 hover:bg-primary-500 rounded transition">Home</a>
                        <a href="#portfolio" class="block px-4 py-2 hover:bg-primary-500 rounded transition">Portfolio</a>
                        <a href="#about" class="block px-4 py-2 hover:bg-primary-500 rounded transition">About</a>
                        <a href="#contact" class="block px-4 py-2 hover:bg-primary-500 rounded transition">Contact</a>
                    </div>
                </div>
            </nav>
        `;
        
        // Add scroll effect to navbar
        const nav = this.shadowRoot.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);
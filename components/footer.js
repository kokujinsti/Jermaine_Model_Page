class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: rgba(0, 0, 0, 0.05);
                }
            </style>
            <footer class="py-8 px-4 md:px-8">
                <div class="max-w-7xl mx-auto">
                    <div class="flex flex-col md:flex-row justify-between items-center">
                        <div class="mb-4 md:mb-0">
                            <p>&copy; ${new Date().getFullYear()} Jermaine White-Reid. All rights reserved.</p>
</div>
                        <div class="flex space-x-4">
                            <a href="https://www.instagram.com/jermainewhitereid?igsh=MTJxamdlYXZdjE1dg==" target="_blank" rel="noopener noreferrer" class="hover:text-secondary-500 transition">
<i data-feather="instagram"></i>
                            </a>
                            <a href="#" class="hover:text-secondary-500 transition">
                                <i data-feather="twitter"></i>
                            </a>
                            <a href="#" class="hover:text-secondary-500 transition">
                                <i data-feather="facebook"></i>
                            </a>
                            <a href="#" class="hover:text-secondary-500 transition">
                                <i data-feather="linkedin"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);
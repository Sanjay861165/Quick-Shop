document.addEventListener("DOMContentLoaded", () => {

    // Search functionality
    let searchTimeout;
    document.getElementById('searchBtn').addEventListener('click', () => {
        const dropdown = document.getElementById('searchDropdown');
        dropdown.classList.toggle('hidden');
        if (!dropdown.classList.contains('hidden')) {
            document.getElementById('searchInput').focus();
        }
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 300);
    });

    function performSearch(query) {
        const results = document.getElementById('searchResults');
        if (!query.trim()) {
            results.innerHTML = '';
            return;
        }

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase())
        );

        if (filteredProducts.length === 0) {
            results.innerHTML = '<p class="text-gray-500 text-sm py-2">No products found</p>';
            return;
        }

        results.innerHTML = filteredProducts.map(product => `
            <div class="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer" 
                onclick="addToCart(${product.id}); document.getElementById('searchDropdown').classList.add('hidden');">
                <img src="${product.image}" alt="${product.name}" class="w-12 h-12 object-cover rounded">
                <div class="flex-1">
                    <h4 class="text-sm font-medium">${product.name}</h4>
                    <p class="text-sm text-indigo-600 font-semibold">$${product.price}</p>
                </div>
            </div>
        `).join('');
    }

    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const searchBtn = document.getElementById('searchBtn');
        const searchDropdown = document.getElementById('searchDropdown');
        if (!searchBtn.contains(e.target) && !searchDropdown.contains(e.target)) {
            searchDropdown.classList.add('hidden');
        }
    });

    // Contact form functionality
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
        e.target.reset();
    });

    // Checkout functionality
    window.checkout = function() {
        if (cart.length === 0) {
            alert('Your cart is empty! Add some items before checking out.');
            return;
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        const orderSummary = cart.map(item => 
            `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
        ).join('\n');

        alert(`Order Summary:\n\n${orderSummary}\n\nTotal Items: ${itemCount}\nTotal Amount: $${total.toFixed(2)}\n\nThank you for your order! This is a demo checkout.`);
        
        cart = [];
        updateCartUI();
        
        document.getElementById('cartSidebar').classList.add('translate-x-full');
        document.getElementById('cartOverlay').classList.add('hidden');
    };

    // Initialize products (make sure you defined products & renderProducts somewhere)
    renderProducts();
});

// Sample products data - will be replaced by admin-uploaded products
const sampleProducts = [
    {
        id: 1,
        name: "Lenovo ThinkPad L14",
        category: "Laptops",
        price: "P4,500",
        description: "14-inch Intel Core i5, 8GB RAM, 256GB SSD - Perfect for business and productivity",
        image: "laptop-1"
    },
    {
        id: 2,
        name: "HP Pavilion 15",
        category: "Laptops",
        price: "P3,800",
        description: "15.6-inch AMD Ryzen 5, 8GB RAM, 512GB SSD - Great for everyday computing",
        image: "laptop-2"
    },
    {
        id: 3,
        name: "Dell OptiPlex Desktop",
        category: "Desktops",
        price: "P5,200",
        description: "Complete desktop setup with monitor, keyboard, mouse - Ready to use for office",
        image: "desktop-1"
    },
    {
        id: 4,
        name: "16GB DDR4 RAM",
        category: "Accessories",
        price: "P850",
        description: "High-speed memory module - Upgrade your computer performance instantly",
        image: "ram-1"
    },
    {
        id: 5,
        name: "512GB SSD Drive",
        category: "Accessories",
        price: "P1,200",
        description: "Fast solid state drive - Boost your system speed and storage capacity",
        image: "ssd-1"
    },
    {
        id: 6,
        name: "Point of Sale System",
        category: "Equipment",
        price: "P8,900",
        description: "Complete POS setup with printer, scanner, and software - Ready for retail business",
        image: "pos-1"
    }
];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
});

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    sampleProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                ?? ${product.image}
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">${product.price}</div>
                <div class="product-contact">
                    <a href="tel:+267706565" class="call-btn">Call Now</a>
                    <a href="https://wa.me/267706565?text=Hi%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}" target="_blank" class="whatsapp-link">WhatsApp</a>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Function to add new product (will be called from admin panel)
function addProduct(productData) {
    sampleProducts.push(productData);
    loadProducts();
}
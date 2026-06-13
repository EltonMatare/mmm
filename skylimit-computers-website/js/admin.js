// Check if admin is logged in
window.addEventListener('load', function() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }

    const username = localStorage.getItem('adminUsername');
    document.getElementById('userInfo').textContent = `User: ${username || 'Admin'}`;

    loadProducts();
});

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Update menu active state
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Update active menu link
    event.target.closest('a').classList.add('active');
}

// Load products from localStorage
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('skylimitProducts') || '[]');
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '';

    if (products.length === 0) {
        productsList.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#999;">No products yet. Add your first product!</td></tr>';
        return;
    }

    products.forEach((product, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>P${product.price}</td>
            <td>${product.description.substring(0, 50)}...</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduct(${index})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteProduct(${index})">Delete</button>
            </td>
        `;
        productsList.appendChild(row);
    });
}

// Add new product
document.getElementById('addProductForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const product = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: document.getElementById('productPrice').value,
        description: document.getElementById('productDescription').value,
        timestamp: new Date().toISOString()
    };

    // Get file
    const fileInput = document.getElementById('productImage');
    if (fileInput.files.length > 0) {
        const reader = new FileReader();
        reader.onload = function(event) {
            product.image = event.target.result;

            // Save to localStorage
            const products = JSON.parse(localStorage.getItem('skylimitProducts') || '[]');
            products.push(product);
            localStorage.setItem('skylimitProducts', JSON.stringify(products));

            // Show success message
            showMessage('Product added successfully!', 'success');

            // Reset form
            this.reset();

            // Reload products
            loadProducts();
        }.bind(this);
        reader.readAsDataURL(fileInput.files[0]);
    }
});

// Delete product
function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        const products = JSON.parse(localStorage.getItem('skylimitProducts') || '[]');
        products.splice(index, 1);
        localStorage.setItem('skylimitProducts', JSON.stringify(products));
        loadProducts();
        showMessage('Product deleted successfully!', 'success');
    }
}

// Edit product (load to form)
function editProduct(index) {
    const products = JSON.parse(localStorage.getItem('skylimitProducts') || '[]');
    const product = products[index];

    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description;

    showSection('add-product');
    document.querySelector('.sidebar-menu a:nth-child(2)').classList.add('active');
}

// Change password
document.getElementById('settingsForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    const defaultPassword = 'skylimit2024';

    if (currentPassword !== defaultPassword) {
        alert('? Current password is incorrect!');
        return;
    }

    if (newPassword !== confirmPassword) {
        alert('? New passwords do not match!');
        return;
    }

    if (newPassword.length < 6) {
        alert('? New password must be at least 6 characters!');
        return;
    }

    // Save new password (in real app, send to server)
    localStorage.setItem('adminPassword', newPassword);
    alert('? Password changed successfully!');
    this.reset();
});

// Show message
function showMessage(message, type) {
    const messageDiv = document.getElementById(type === 'success' ? 'successMsg' : 'errorMsg');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `message ${type}`;
        setTimeout(() => {
            messageDiv.className = 'message';
        }, 3000);
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminUsername');
        window.location.href = 'login.html';
    }
}
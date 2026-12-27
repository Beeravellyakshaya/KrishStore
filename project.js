// Product prices matching your store catalog
const PRODUCT_PRICES = {
    Textile: 2400,
    Pottery: 400,
    Carving: 4200,
    Jewellery: 800,
    Furniture: 18400,
    Crockery: 200
};

// 1. Mobile Menu Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.navbar a').forEach((link) => {
        link.addEventListener('click', () => {
            menuIcon.classList.remove('bx-x');
            navbar.classList.remove('active');
        });
    });
}

// 2. Auto-select product when clicking "Order Now"
const orderButtons = document.querySelectorAll('.products-container .btn');
const productSelect = document.querySelector('select[name="product"]');

orderButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const cardTitle = btn.closest('.box').querySelector('h2').textContent.trim();
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });

        if (productSelect) {
            for (const option of productSelect.options) {
                if (cardTitle.toLowerCase().includes(option.value.toLowerCase())) {
                    productSelect.value = option.value;
                    break;
                }
            }
            productSelect.focus();
        }
    });
});

// 3. Order Form Validation + Dynamic Total Calculation
const orderForm = document.querySelector('.form-container form');

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const product = orderForm.querySelector('select[name="product"]').value;
        const quantity = parseInt(orderForm.querySelector('input[name="quantity"]').value, 10);
        const name = orderForm.querySelector('input[name="name"]').value.trim();
        const phone = orderForm.querySelector('input[name="phone"]').value.trim();

        if (!product || quantity < 1) {
            alert('Please select a valid product and quantity.');
            return;
        }

        if (phone && !/^\d{10}$/.test(phone)) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        const unitPrice = PRODUCT_PRICES[product] || 0;
        const total = (unitPrice * quantity).toLocaleString('en-IN');

        alert(
            `Thank you, ${name}!\n` +
            `Order received for ${quantity}x ${product}.\n` +
            `Estimated Total: Rs. ${total}\n` +
            `We will contact you shortly.`
        );
        orderForm.reset();
    });
}

// 4. Subtle Header Shadow on Scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (header) {
        header.style.boxShadow =
            window.scrollY > 40
                ? '0 6px 16px rgba(0, 0, 0, 0.25)'
                : '0 4px 8px rgba(0, 0, 0, 0.2)';
    }
});
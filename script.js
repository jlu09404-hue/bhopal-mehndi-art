document.addEventListener('DOMContentLoaded', () => {
  
  // Handle Quantity Selectors in Shop Section
  const productItems = document.querySelectorAll('.product-item');

  productItems.forEach(item => {
    const minusBtn = item.querySelector('.minus');
    const plusBtn = item.querySelector('.plus');
    const qtyVal = item.querySelector('.qty-val');
    const addToCartBtn = item.querySelector('.btn-add-cart');
    const productName = item.querySelector('.product-details h3').innerText;

    let quantity = 1;

    // Increase Quantity
    plusBtn.addEventListener('click', () => {
      quantity++;
      qtyVal.textContent = quantity;
    });

    // Decrease Quantity
    minusBtn.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        qtyVal.textContent = quantity;
      }
    });

    // Add to Cart Alert
    addToCartBtn.addEventListener('click', () => {
      alert(`Successfully added ${quantity} x ${productName} to your cart!`);
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

});
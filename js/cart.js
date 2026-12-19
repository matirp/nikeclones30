$(document).ready(function() {
  

  const products = typeof productsData !== 'undefined' ? productsData : [];

  function renderCart() {
    const cartItems = window.getCartItems();
    const $listContainer = $('#cartItemsList');
    const $summarySection = $('#cartSummarySection');
    const $emptyState = $('#cartEmptyState');
    
    $listContainer.empty();

    if (cartItems.length === 0) {
      $listContainer.hide();
      $summarySection.hide();
      $emptyState.fadeIn(200);
      return;
    }

    $emptyState.hide();
    $listContainer.show();
    $summarySection.show();

    let subtotal = 0;

    cartItems.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return;

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      let qtyOptions = '';
      for (let i = 1; i <= 10; i++) {
        const selected = i === item.quantity ? 'selected' : '';
        qtyOptions += `<option value="${i}" ${selected}>${i}</option>`;
      }

      const itemHtml = `
        <div class="cart-item-row" data-id="${item.id}" data-size="${item.size}">
          <div class="cart-item-image-wrapper">
            <a href="product-detail.html?id=${product.id}">
              <img src="${product.images[0]}" alt="${product.name}" class="cart-item-image">
            </a>
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-name">
              <a href="product-detail.html?id=${product.id}">${product.name}</a>
            </h4>
            <div class="cart-item-cat">${product.category}</div>
            
            <div class="cart-item-meta">
              <span>Size: <strong>${item.size}</strong></span>
              <span>Quantity: 
                <select class="cart-item-qty-select ms-1">
                  ${qtyOptions}
                </select>
              </span>
            </div>

            <div class="cart-item-actions">
              <button class="btn-cart-action btn-remove-cart-item" aria-label="Remove item">
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>
          <div class="cart-item-price-info">
            <div class="cart-item-price">₹${itemTotal.toLocaleString('en-IN')}</div>
            <div class="small text-secondary mt-1">₹${product.price.toLocaleString('en-IN')} each</div>
          </div>
        </div>
      `;

      $listContainer.append(itemHtml);
    });

    const delivery = subtotal >= 10000 || subtotal === 0 ? 0 : 500;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + delivery + tax;

    $('#summarySubtotal').text(`₹${subtotal.toLocaleString('en-IN')}`);
    $('#summaryDelivery').text(delivery === 0 ? 'Free' : `₹${delivery.toLocaleString('en-IN')}`);
    $('#summaryTax').text(`₹${tax.toLocaleString('en-IN')}`);
    $('#summaryTotal').text(`₹${total.toLocaleString('en-IN')}`);

    window.updateCartBadge();
  }

  renderCart();


  $(document).on('change', '.cart-item-qty-select', function() {
    const $row = $(this).closest('.cart-item-row');
    const id = parseInt($row.attr('data-id'));
    const sizeVal = $row.attr('data-size');
    const size = isNaN(parseFloat(sizeVal)) ? sizeVal : parseFloat(sizeVal);
    const newQty = parseInt($(this).val());

    let cartItems = window.getCartItems();
    const idx = cartItems.findIndex(item => item.id === id && item.size === size);
    if (idx > -1) {
      cartItems[idx].quantity = newQty;
      window.saveCartItems(cartItems);
      renderCart();
    }
  });

  $(document).on('click', '.btn-remove-cart-item', function(e) {
    e.preventDefault();
    const $row = $(this).closest('.cart-item-row');
    const id = parseInt($row.attr('data-id'));
    const sizeVal = $row.attr('data-size');
    const size = isNaN(parseFloat(sizeVal)) ? sizeVal : parseFloat(sizeVal);

    $row.addClass('removing');
    setTimeout(function() {
      let cartItems = window.getCartItems();
      const newItems = cartItems.filter(item => !(item.id === id && item.size === size));
      window.saveCartItems(newItems);
      renderCart();
    }, 300);
  });


  function initCheckoutBtn() {
    const userJson = localStorage.getItem('nikeUser');
    if (userJson) {
      $('#btnOpenCheckout').text('Proceed to Checkout');
    } else {
      $('#btnOpenCheckout').text('Checkout as Guest');
    }
  }
  
  initCheckoutBtn();

  $('#btnOpenCheckout').click(function(e) {
    e.preventDefault();
    $('#checkoutModal').css('display', 'flex');
    $('body').css('overflow', 'hidden'); // disable background scroll

    const userJson = localStorage.getItem('nikeUser');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        if (user.firstName) {
          $('#shipName').val(`${user.firstName} ${user.lastName || ''}`.trim());
          $('#shipName').removeClass('is-invalid').addClass('is-valid');
        }
      } catch (err) {
        console.error('Error pre-populating checkout form', err);
      }
    }
  });

  function closeCheckout() {
    $('#checkoutModal').hide();
    $('body').css('overflow', ''); 
    // Reset forms & status
    $('#checkoutForm')[0].reset();
    $('#checkoutForm .form-control').removeClass('is-invalid is-valid');
    $('#checkoutForm').show();
    $('#checkoutHeaderTitle').text('Shipping & Payment');
    $('#checkoutSuccessState').hide();
  }

  $('#btnCloseCheckout').click(closeCheckout);
  
  $('#checkoutModal').click(function(e) {
    if (e.target === this) {
      closeCheckout();
    }
  });

  function checkFieldValidity($input, isValid) {
    if (isValid) {
      $input.removeClass('is-invalid').addClass('is-valid');
    } else {
      $input.removeClass('is-valid').addClass('is-invalid');
    }
  }

  $('#shipName').on('input blur', function() {
    const val = $(this).val().trim();
    checkFieldValidity($(this), val.length > 0 && /^[A-Za-z\s]+$/.test(val));
  });

  $('#shipAddress').on('input blur', function() {
    checkFieldValidity($(this), $(this).val().trim().length > 0);
  });

  $('#shipPin').on('input blur', function() {
    const val = $(this).val().trim();
    checkFieldValidity($(this), /^\d{6}$/.test(val));
  });

  $('#shipCity').on('input blur', function() {
    checkFieldValidity($(this), $(this).val().trim().length > 0);
  });

  $('#shipPhone').on('input blur', function() {
    const val = $(this).val().trim();
    checkFieldValidity($(this), /^\d{10}$/.test(val));
  });

  $('#cardName').on('input blur', function() {
    checkFieldValidity($(this), $(this).val().trim().length > 0);
  });

  $('#cardNumber').on('input blur', function() {
    const val = $(this).val().replace(/[\s-]/g, '');
    checkFieldValidity($(this), /^\d{16}$/.test(val));
  });

  $('#cardExpiry').on('input blur', function() {
    const val = $(this).val().trim();
    checkFieldValidity($(this), /^(0[1-9]|1[0-2])\/\d{2}$/.test(val));
  });

  $('#cardCvv').on('input blur', function() {
    const val = $(this).val().trim();
    checkFieldValidity($(this), /^\d{3}$/.test(val));
  });

  $('#checkoutForm').submit(function(e) {
    e.preventDefault();
    let isFormValid = true;

    const nameVal = $('#shipName').val().trim();
    if (nameVal === '' || !/^[A-Za-z\s]+$/.test(nameVal)) {
      checkFieldValidity($('#shipName'), false);
      isFormValid = false;
    }

    if ($('#shipAddress').val().trim() === '') {
      checkFieldValidity($('#shipAddress'), false);
      isFormValid = false;
    }

    const pinVal = $('#shipPin').val().trim();
    if (!/^\d{6}$/.test(pinVal)) {
      checkFieldValidity($('#shipPin'), false);
      isFormValid = false;
    }

    if ($('#shipCity').val().trim() === '') {
      checkFieldValidity($('#shipCity'), false);
      isFormValid = false;
    }

    const phoneVal = $('#shipPhone').val().trim();
    if (!/^\d{10}$/.test(phoneVal)) {
      checkFieldValidity($('#shipPhone'), false);
      isFormValid = false;
    }

    if ($('#cardName').val().trim() === '') {
      checkFieldValidity($('#cardName'), false);
      isFormValid = false;
    }

    const cardVal = $('#cardNumber').val().replace(/[\s-]/g, '');
    if (!/^\d{16}$/.test(cardVal)) {
      checkFieldValidity($('#cardNumber'), false);
      isFormValid = false;
    }

    const expiryVal = $('#cardExpiry').val().trim();
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryVal)) {
      checkFieldValidity($('#cardExpiry'), false);
      isFormValid = false;
    }

    const cvvVal = $('#cardCvv').val().trim();
    if (!/^\d{3}$/.test(cvvVal)) {
      checkFieldValidity($('#cardCvv'), false);
      isFormValid = false;
    }

    if (!isFormValid) {
      $('.checkout-form .is-invalid').first().focus();
      return;
    }

    const $btn = $('#btnSubmitCheckout');
    $btn.prop('disabled', true).html('<span class="auth-spinner"></span> Authorizing Payment...');

    setTimeout(function() {
      // Clear cart
      const cartItems = window.getCartItems();
      let subtotal = 0;
      cartItems.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) subtotal += product.price * item.quantity;
      });

      const delivery = subtotal >= 10000 || subtotal === 0 ? 0 : 500;
      const tax = Math.round(subtotal * 0.18);
      const total = subtotal + delivery + tax;

      const orderNumber = 'NK-' + Math.floor(10000000 + Math.random() * 90000000);
      $('#lblOrderNumber').text(orderNumber);
      $('#lblConfirmName').text(nameVal);
      $('#lblConfirmAddress').text($('#shipAddress').val().trim() + ', ' + $('#shipCity').val().trim() + ' - ' + pinVal);
      $('#lblConfirmAmount').text(`₹${total.toLocaleString('en-IN')}`);
      
      window.saveCartItems([]);

      $btn.prop('disabled', false).text('Place Order');
      $('#checkoutForm').hide();
      $('#checkoutHeaderTitle').text('Order Complete');
      $('#checkoutSuccessState').fadeIn(300);

    }, 2000);
  });

  $('#btnContinueShopping').click(function(e) {
    e.preventDefault();
    closeCheckout();
    window.location.href = 'products.html';
  });

});

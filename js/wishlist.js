$(document).ready(function() {
  
  const products = typeof productsData !== 'undefined' ? productsData : [];

  function renderWishlist() {
    const wishlistIds = window.getWishlistItems();
    const $grid = $('#wishlistItemsGrid');
    const $emptyState = $('#wishlistEmptyState');
    const $countLabel = $('#lblWishlistCount');

    $grid.empty();
    $countLabel.text(`${wishlistIds.length} Item${wishlistIds.length === 1 ? '' : 's'}`);

    if (wishlistIds.length === 0) {
      $grid.hide();
      $emptyState.fadeIn(200);
      return;
    }

    $emptyState.hide();
    $grid.show();

    wishlistIds.forEach(id => {
      const product = products.find(p => p.id === id);
      if (!product) return;

      const cardHtml = `
        <div class="wishlist-card" data-id="${product.id}">
          <button class="btn-wishlist-remove btn-remove-wishlist-item" aria-label="Remove from Wishlist">
            <i class="bi bi-x-lg"></i>
          </button>
          
          <div class="wishlist-img-wrapper">
            <a href="product-detail.html?id=${product.id}">
              <img src="${product.images[0]}" alt="${product.name}" class="wishlist-img">
            </a>
          </div>
          
          <div class="wishlist-details">
            <h4 class="wishlist-name">
              <a href="product-detail.html?id=${product.id}">${product.name}</a>
            </h4>
            <div class="wishlist-cat">${product.category}</div>
            <div class="wishlist-price">₹${product.price.toLocaleString('en-IN')}</div>
            
            <button class="btn-wishlist-add-cart btn-wishlist-add-cart-action">
              Add to Bag
            </button>
          </div>
        </div>
      `;

      $grid.append(cardHtml);
    });
  }

  renderWishlist();

  function showToast(message) {
    const $toast = $('#authToast');
    if ($toast.length === 0) return;
    $toast.find('.toast-message').text(message);
    $toast.addClass('show');
    setTimeout(function() {
      $toast.removeClass('show');
    }, 3000);
  }


  $(document).on('click', '.btn-remove-wishlist-item', function(e) {
    e.preventDefault();
    const $card = $(this).closest('.wishlist-card');
    const id = parseInt($card.attr('data-id'));

    $card.addClass('removing');
    setTimeout(function() {
      const wishlistIds = window.getWishlistItems();
      const updatedIds = wishlistIds.filter(itemId => itemId !== id);
      window.saveWishlistItems(updatedIds);
      renderWishlist();
    }, 300);
  });

  $(document).on('click', '.btn-wishlist-add-cart-action', function(e) {
    e.preventDefault();
    const $card = $(this).closest('.wishlist-card');
    const id = parseInt($card.attr('data-id'));
    const product = products.find(p => p.id === id);

    if (product) {
      const defaultSize = (product.sizes && product.sizes.length > 0) ? product.sizes[0] : 8;
      
      window.addProductToCart(product.id, defaultSize, 1);
      
      window.updateCartBadge();
      
      showToast(`Added ${product.name} to your Shopping Bag.`);
      
      const $badge = $('#cartBadgeCount');
      $badge.addClass('bounce-animation');
      setTimeout(function() {
        $badge.removeClass('bounce-animation');
      }, 400);
    }
  });

});

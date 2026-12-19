
const productsData = [
  { 
    id: 1, 
    name: "Nike Air Max Dn", 
    category: "Men's Shoes", 
    price: 13995, 
    gender: "Men", 
    sizes: [8, 9, 10], 
    desc: "Step into the next generation of Air technology. The Air Max Dn features our Dynamic Air unit system of dual-pressure tubes, creating a reactive sensation with every step. The result is a futuristic design that's comfortable enough to wear day to night.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 2, 
    name: "Nike Pegasus 41", 
    category: "Women's Running Shoes", 
    price: 11995, 
    gender: "Women", 
    sizes: [6, 7, 8], 
    desc: "Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual ReactX foam units combined with Zoom Air.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 3, 
    name: "Nike Air Force 1 '07", 
    category: "Men's Shoes", 
    price: 9695, 
    gender: "Men", 
    sizes: [7, 8, 9, 10, 11], 
    desc: "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best: durably stitched overlays, clean finishes and the perfect amount of flash to make you shine.",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf892?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 4, 
    name: "Nike Dunk Low", 
    category: "Men's Shoes", 
    price: 8295, 
    gender: "Men", 
    sizes: [8, 9, 10], 
    desc: "Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colors. This basketball icon channels '80s vibes.",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 5, 
    name: "Nike Vaporfly 3", 
    category: "Men's Road Racing Shoes", 
    price: 22795, 
    gender: "Men", 
    sizes: [9, 10], 
    desc: "Catch 'em if you can. Giving you race-day speed to conquer any distance, the Nike Vaporfly 3 is made for the chasers, the racers and the elevated pacers who can't turn down the thrill of the pursuit.",
    images: [
      "https://images.unsplash.com/photo-1620138546344-7b2c08516edc?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 6, 
    name: "Air Jordan 1 Retro High", 
    category: "Men's Shoes", 
    price: 16995, 
    gender: "Men", 
    sizes: [8, 9, 10, 11], 
    desc: "Familiar but always fresh, the iconic Air Jordan 1 is remastered for today's sneakerhead culture. This Retro High OG edition features premium leather, comfortable cushioning and classic design details.",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf892?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 7, 
    name: "Nike Court Vision Low", 
    category: "Women's Shoes", 
    price: 5995, 
    gender: "Women", 
    sizes: [6, 7, 8], 
    desc: "In love with the classic look of '80s basketball but have a thing for the fast-paced culture of today's game? Meet the Nike Court Vision Low. A classic remixed.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf892?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 8, 
    name: "Nike Revolution 7", 
    category: "Kids' Running Shoes", 
    price: 3695, 
    gender: "Kids", 
    sizes: [6, 7], 
    desc: "We've loaded the Revolution 7 with the sort of soft cushioning and support that might change your running life. Stylish as ever, comfortable when the rubber meets the road.",
    images: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf892?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 9, 
    name: "Nike Zoom Bella 6", 
    category: "Women's Workout Shoes", 
    price: 7495, 
    gender: "Women", 
    sizes: [6, 7, 8], 
    desc: "Unleash your innermost strength and drive in the Nike Zoom Bella 6. This design supports heavy lifts, explosive movements and post-set struts as you show off your hard-earned progress.",
    images: [
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 10, 
    name: "Nike Juniper Trail 2", 
    category: "Men's Trail Running Shoes", 
    price: 6495, 
    gender: "Men", 
    sizes: [8, 9, 10, 11], 
    desc: "Break away from the norm and dash up that enticing trail in the Nike Juniper Trail 2. Durable material on the top and tough traction on the bottom give you a confident ride.",
    images: [
      "https://images.unsplash.com/photo-1514989940723-e8e5163ccbe8?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620138546344-7b2c08516edc?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 11, 
    name: "Nike Flex Runner 3", 
    category: "Kids' Shoes", 
    price: 2995, 
    gender: "Kids", 
    sizes: [6, 7], 
    desc: "Who's ready to run? The Nike Flex Runner 3 is built for kids on the go who love to play all day. Lightweight, flexible, slip-on design that is easy to wear.",
    images: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 12, 
    name: "Nike Interact Run", 
    category: "Women's Road Running Shoes", 
    price: 5495, 
    gender: "Women", 
    sizes: [7, 8, 9], 
    desc: "Step into the future with the Nike Interact Run. It features a lightweight Flyknit upper, a soft foam midsole, and key touch points for comfort where you need it most.",
    images: [
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620138546344-7b2c08516edc?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 13, 
    name: "Nike Air Max SC", 
    category: "Kids' Shoes", 
    price: 3295, 
    gender: "Kids", 
    sizes: [6, 7, 8], 
    desc: "With its easygoing lines, heritage track look and visible Air cushioning, the Nike Air Max SC is the perfect finish to any outfit. The rich mixture of materials adds depth.",
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop"
    ]
  },
  { 
    id: 14, 
    name: "Nike Club Defender", 
    category: "Men's Slides", 
    price: 2495, 
    gender: "Men", 
    sizes: [8, 9, 10], 
    desc: "Featuring padded contours and a lightweight footbed, the Nike Club Defender slides offer pure relaxation for your feet after workouts or long walks.",
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf892?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ]
  }
];

$(document).ready(function() {
  
  if ($('#nikeHeroCarousel').length) {
    const heroCarousel = new bootstrap.Carousel(document.getElementById('nikeHeroCarousel'), {
      interval: 4000,
      ride: 'carousel',
      wrap: true
    });
  }

  $(window).scroll(function() {
    if ($(window).scrollTop() > 10) {
      $('#mainNavbar').addClass('scrolled');
    } else {
      $('#mainNavbar').removeClass('scrolled');
    }
  });

  $('#searchToggleBtn').click(function(e) {
    e.preventDefault();
    $('#searchOverlayBar').slideToggle(200, function() {
      if ($(this).is(':visible')) {
        $('#searchInputField').focus();
      }
    });
  });

  function performSearch(isDesktop = false) {
    const selector = isDesktop ? '#searchInputFieldDesktop' : '#searchInputField';
    const query = $(selector).val().trim().toLowerCase();
    if (query) {
      if (window.location.pathname.includes('products.html')) {
        // Sync values
        if (isDesktop) {
          $('#searchInputField').val(query);
        } else {
          $('#searchInputFieldDesktop').val(query);
        }
        filterProducts();
      } else {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
      }
    }
  }

  $('#searchSubmitBtn').click(function() {
    performSearch(false);
  });

  $('#searchInputField').keypress(function(e) {
    if (e.which === 13) {
      performSearch(false);
    }
  });

  $('#searchInputFieldDesktop').keypress(function(e) {
    if (e.which === 13) {
      performSearch(true);
    }
  });

  $('#mobileMenuToggler').click(function(e) {
    e.preventDefault();
    $('#navbarContent').slideToggle(300);
  });

  $(window).resize(function() {
    if ($(window).width() >= 992) {
      $('#navbarContent').css('display', '');
    }
  });

  window.getCartItems = function() {
    const items = localStorage.getItem('nikeCartItems');
    return items ? JSON.parse(items) : [];
  };

  window.saveCartItems = function(items) {
    localStorage.setItem('nikeCartItems', JSON.stringify(items));
    window.updateCartBadge();
  };

  window.updateCartBadge = function() {
    const items = window.getCartItems();
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    $('#cartBadgeCount').text(count);
    localStorage.setItem('nikeCartCount', count);
  };

  window.addProductToCart = function(productId, size, quantity) {
    let items = window.getCartItems();
    const existingIndex = items.findIndex(item => item.id === productId && item.size === size);
    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({ id: productId, size: size, quantity: quantity });
    }
    window.saveCartItems(items);
  };

  window.updateCartBadge();

  window.getWishlistItems = function() {
    const items = localStorage.getItem('nikeWishlistItems');
    return items ? JSON.parse(items) : [];
  };

  window.saveWishlistItems = function(items) {
    localStorage.setItem('nikeWishlistItems', JSON.stringify(items));
  };

  window.toggleWishlistItem = function(productId) {
    let items = window.getWishlistItems();
    const idx = items.indexOf(productId);
    let added = false;
    if (idx > -1) {
      items.splice(idx, 1);
    } else {
      items.push(productId);
      added = true;
    }
    window.saveWishlistItems(items);
    return added;
  };

  $(document).on('click', '.btn-add-to-cart-dummy', function(e) {
    e.preventDefault();
    const productId = parseInt($(this).attr('data-id'));
    const product = productsData.find(p => p.id === productId);
    const size = (product && product.sizes && product.sizes.length > 0) ? product.sizes[0] : 8;
    
    window.addProductToCart(productId, size, 1);
    
    const $badge = $('#cartBadgeCount');
    $badge.addClass('bounce-animation');
    setTimeout(function() {
      $badge.removeClass('bounce-animation');
    }, 400);
  });

  $('#newsletterForm').submit(function(e) {
    e.preventDefault();
    const email = $('#newsletterEmailInput').val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const $feedback = $('#newsletterFeedback');

    if (emailRegex.test(email)) {
      $feedback.removeClass('text-danger').addClass('text-success')
               .text('Thank you for subscribing! Welcome to Nike Club.');
      $('#newsletterEmailInput').val('');
    } else {
      $feedback.removeClass('text-success').addClass('text-danger')
               .text('Please enter a valid email address.');
    }
  });

  if (window.location.pathname.includes('products.html')) {
    
    const urlParams = new URLSearchParams(window.location.search);
    const genderParam = urlParams.get('gender');
    const searchParam = urlParams.get('search');

    if (genderParam) {
      $(`.gender-filter-cb[value="${genderParam}"]`).prop('checked', true);
      $(`.gender-filter-cb-mobile[value="${genderParam}"]`).prop('checked', true);
    }
    if (searchParam) {
      $('#searchInputField').val(searchParam);
      $('#searchInputFieldDesktop').val(searchParam);
      $('#searchOverlayBar').show();
    }

    filterProducts();

    $('.gender-filter-cb').change(function() {
      const val = $(this).val();
      const checked = $(this).prop('checked');
      $(`.gender-filter-cb-mobile[value="${val}"]`).prop('checked', checked);
      filterProducts();
    });

    $('.gender-filter-cb-mobile').change(function() {
      const val = $(this).val();
      const checked = $(this).prop('checked');
      $(`.gender-filter-cb[value="${val}"]`).prop('checked', checked);
      filterProducts();
    });

    $('.price-filter-cb').change(function() {
      const val = $(this).val();
      const checked = $(this).prop('checked');
      $(`.price-filter-cb-mobile[value="${val}"]`).prop('checked', checked);
      filterProducts();
    });

    $('.price-filter-cb-mobile').change(function() {
      const val = $(this).val();
      const checked = $(this).prop('checked');
      $(`.price-filter-cb[value="${val}"]`).prop('checked', checked);
      filterProducts();
    });

    $(document).on('click', '.btn-size-filter', function(e) {
      e.preventDefault();
      const size = $(this).attr('data-size');
      // Toggle active states on both mobile and desktop grids
      $(`.btn-size-filter[data-size="${size}"]`).toggleClass('active');
      filterProducts();
    });

    $('#productSorter').change(function() {
      const sortingVal = $(this).val();
      const $grid = $('#productsListingGrid');
      const $cards = $grid.children('.product-item-card').get();

      $cards.sort(function(a, b) {
        const priceA = parseFloat($(a).attr('data-price'));
        const priceB = parseFloat($(b).attr('data-price'));
        
        if (sortingVal === 'price-asc') {
          return priceA - priceB;
        } else if (sortingVal === 'price-desc') {
          return priceB - priceA;
        }
        return 0; 
      });

      $.each($cards, function(idx, item) {
        $grid.append(item);
      });
    });

    function filterProducts() {
      const searchQuery = $('#searchInputField').val().trim().toLowerCase();
      
      let selectedGenders = [];
      $('.gender-filter-cb:checked').each(function() {
        selectedGenders.push($(this).val());
      });
      
      let selectedPrices = [];
      $('.price-filter-cb:checked').each(function() {
        selectedPrices.push($(this).val());
      });

      let selectedSizes = [];
      $('.btn-size-filter.active').each(function() {
        selectedSizes.push($(this).attr('data-size'));
      });
      selectedSizes = [...new Set(selectedSizes)];

      let visibleCount = 0;

      $('.product-item-card').each(function() {
        const cardGender = $(this).attr('data-gender');
        const cardPrice = parseFloat($(this).attr('data-price'));
        const cardSizesStr = $(this).attr('data-sizes') || '';
        const cardSizes = cardSizesStr.split(',');
        const cardName = $(this).find('.product-name').text().toLowerCase();

        let genderMatch = selectedGenders.length === 0 || selectedGenders.includes(cardGender);

     
        let priceMatch = selectedPrices.length === 0;
        if (selectedPrices.length > 0) {
          selectedPrices.forEach(range => {
            if (range === 'under-3000' && cardPrice < 3000) priceMatch = true;
            if (range === '3000-6000' && cardPrice >= 3000 && cardPrice <= 6000) priceMatch = true;
            if (range === 'above-6000' && cardPrice > 6000) priceMatch = true;
          });
        }

    
        let sizeMatch = selectedSizes.length === 0;
        if (selectedSizes.length > 0) {
          selectedSizes.forEach(size => {
            if (cardSizes.includes(size)) sizeMatch = true;
          });
        }

        
        let searchMatch = searchQuery === '' || cardName.includes(searchQuery);

        if (genderMatch && priceMatch && sizeMatch && searchMatch) {
          $(this).fadeIn(250).addClass('reveal-item');
          visibleCount++;
        } else {
          $(this).fadeOut(150).removeClass('reveal-item');
        }
      });

      $('#productsCountText').text(visibleCount);
      initRevealObserver();
    }
  }

  
  if (window.location.pathname.includes('product-detail.html')) {
    
   
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    
   
    const product = productsData.find(p => p.id === productId) || productsData[0];
    
   
    document.title = `${product.name} | Nike India Clone`;
    $('#detailProductName').text(product.name);
    $('#detailProductCategory').text(product.category);
    $('#detailProductPrice').text(`₹${product.price.toLocaleString('en-IN')}`);
    $('#detailProductDesc').text(product.desc);
    
    const isWishlisted = window.getWishlistItems().includes(productId);
    const $wishlistBtn = $('#detailWishlistBtn');
    if ($wishlistBtn.length) {
      if (isWishlisted) {
        $wishlistBtn.addClass('active');
        $wishlistBtn.html('<i class="bi bi-heart-fill"></i> Added to Wishlist');
      } else {
        $wishlistBtn.removeClass('active');
        $wishlistBtn.html('<i class="bi bi-heart"></i> Add to Wishlist');
      }
    }
    
   
    const mainImgUrl = product.images[0];
    const subImg1 = product.images[0];
    const subImg2 = product.images[1];
    const subImg3 = product.images[2];
    const subImg4 = product.images[3];

    $('#detailMainProductImg').attr('src', mainImgUrl).attr('alt', product.name);
    
    const $thumbs = $('.thumbnail-img-wrapper');
    if ($thumbs.length >= 4) {
      $($thumbs[0]).attr('data-img-url', subImg1).find('img').attr('src', subImg1);
      $($thumbs[1]).attr('data-img-url', subImg2).find('img').attr('src', subImg2);
      $($thumbs[2]).attr('data-img-url', subImg3).find('img').attr('src', subImg3);
      $($thumbs[3]).attr('data-img-url', subImg4).find('img').attr('src', subImg4);
    }


    const $sizeGrid = $('#detailSizeGrid');
    if ($sizeGrid.length) {
      $sizeGrid.empty();
      product.sizes.forEach((size, index) => {
        const activeClass = index === 0 ? 'active' : '';
        $sizeGrid.append(`<button class="btn-detail-size ${activeClass}" data-size="${size}">${size}</button>`);
      });
    }

    const relatedProducts = productsData.filter(p => p.id !== product.id).slice(0, 4);
    const $relatedGrid = $('#relatedProductsGrid');
    if ($relatedGrid.length) {
      $relatedGrid.empty();
      relatedProducts.forEach(p => {
        $relatedGrid.append(`
          <div class="col-xl-3 col-lg-4 col-md-6 col-12 reveal-item">
            <div class="card product-card">
              <div class="product-img-wrapper">
                <a href="product-detail.html?id=${p.id}">
                  <img src="${p.images[0]}" alt="${p.name}" class="product-img">
                </a>
              </div>
              <div class="product-card-body">
                <h4 class="product-name"><a href="product-detail.html?id=${p.id}">${p.name}</a></h4>
                <p class="product-category">${p.category}</p>
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
                </div>
                <div class="product-cart-reveal">
                  <button class="btn btn-nike-add-cart btn-add-to-cart-dummy" data-id="${p.id}">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        `);
      });
    }

    $('.thumbnail-img-wrapper').click(function() {
      $('.thumbnail-img-wrapper').removeClass('active');
      $(this).addClass('active');
      
      const newImgUrl = $(this).attr('data-img-url');
      $('#detailMainProductImg').fadeOut(120, function() {
        $(this).attr('src', newImgUrl).fadeIn(120);
      });
    });

    $(document).on('click', '.btn-detail-size', function(e) {
      e.preventDefault();
      $('.btn-detail-size').removeClass('active');
      $(this).addClass('active');
    });

    $('#qtyPlusBtn').click(function() {
      let val = parseInt($('#qtyInputVal').val()) || 1;
      if (val < 10) {
        val++;
        $('#qtyInputVal').val(val);
      }
    });

    $('#qtyMinusBtn').click(function() {
      let val = parseInt($('#qtyInputVal').val()) || 1;
      if (val > 1) {
        val--;
        $('#qtyInputVal').val(val);
      }
    });

    $('#detailWishlistBtn').click(function(e) {
      e.preventDefault();
      const added = window.toggleWishlistItem(productId);
      $(this).toggleClass('active');
      if (added) {
        $(this).html('<i class="bi bi-heart-fill"></i> Added to Wishlist');
      } else {
        $(this).html('<i class="bi bi-heart"></i> Add to Wishlist');
      }
    });

    $('#detailAddToCartBtn').click(function(e) {
      e.preventDefault();
      const qty = parseInt($('#qtyInputVal').val()) || 1;
      const sizeVal = $('.btn-detail-size.active').attr('data-size') || $('.btn-detail-size').first().attr('data-size') || '8';
      const size = isNaN(parseFloat(sizeVal)) ? sizeVal : parseFloat(sizeVal);
      
      const urlParams = new URLSearchParams(window.location.search);
      const productId = parseInt(urlParams.get('id')) || 1;
      
      window.addProductToCart(productId, size, qty);
      
      const $badge = $('#cartBadgeCount');
      $badge.addClass('bounce-animation');
      setTimeout(function() {
        $badge.removeClass('bounce-animation');
      }, 400);
    });

    $('.nike-accordion-header').click(function(e) {
      e.preventDefault();
      const $header = $(this);
      const $content = $header.next('.nike-accordion-content');
      
      $header.toggleClass('active');
      $content.slideToggle(300);
    });

    $('#btnGoToReviews').click(function() {
      const $reviewsHeader = $('#accordionReviewsHeader');
      const $reviewsContent = $reviewsHeader.next('.nike-accordion-content');
      
      if (!$reviewsHeader.hasClass('active')) {
        $reviewsHeader.addClass('active');
        $reviewsContent.slideDown(300);
      }
      
      $('html, body').animate({
        scrollTop: $('#accordionReviewsSection').offset().top - 100
      }, 500);
    });

    $('#btnToggleReviewForm').click(function() {
      const $formContainer = $('#reviewFormContainer');
      $formContainer.slideToggle(300);
      
      if ($(this).text().trim() === 'Write a Review') {
        $(this).text('Cancel Review');
      } else {
        $(this).text('Write a Review');
      }
    });

    $('#formStarSelector i').hover(
      function() {
        const val = parseInt($(this).attr('data-value'));
        $('#formStarSelector i').each(function() {
          const starVal = parseInt($(this).attr('data-value'));
          if (starVal <= val) {
            $(this).addClass('hovered');
          } else {
            $(this).removeClass('hovered');
          }
        });
      },
      function() {
        $('#formStarSelector i').removeClass('hovered');
      }
    );

    $('#formStarSelector i').click(function() {
      const val = parseInt($(this).attr('data-value'));
      $('#formReviewRating').val(val);
      
      $('#formStarSelector i').each(function() {
        const starVal = parseInt($(this).attr('data-value'));
        if (starVal <= val) {
          $(this).addClass('active');
        } else {
          $(this).removeClass('active');
        }
      });

      if (val > 0) {
        $('#errReviewRating').fadeOut(150);
      }
    });

    $('#reviewCommentsInput').on('input keyup', function() {
      const len = $(this).val().length;
      const $counter = $('#reviewCharCounter');
      
      $counter.text(`${len} / 250`);
      
      if (len > 250) {
        $counter.addClass('limit-exceeded');
        $(this).addClass('is-invalid');
        $('#btnSubmitReview').prop('disabled', true);
      } else {
        $counter.removeClass('limit-exceeded');
        $(this).removeClass('is-invalid');
        $('#btnSubmitReview').prop('disabled', false);
        
        if (len > 0) {
          $('#errReviewComments').fadeOut(150);
        }
      }
    });

    $('#reviewNameInput').on('input', function() {
      if ($(this).val().trim() !== '') {
        $(this).removeClass('is-invalid');
        $('#errReviewName').fadeOut(150);
      }
    });
    
    $('#reviewTitleInput').on('input', function() {
      if ($(this).val().trim() !== '') {
        $(this).removeClass('is-invalid');
        $('#errReviewTitle').fadeOut(150);
      }
    });

    $('#productReviewForm').submit(function(e) {
      e.preventDefault();
      let isValid = true;
      
      const rating = parseInt($('#formReviewRating').val());
      const name = $('#reviewNameInput').val().trim();
      const title = $('#reviewTitleInput').val().trim();
      const comments = $('#reviewCommentsInput').val().trim();
      
      if (rating === 0) {
        $('#errReviewRating').fadeIn(150);
        isValid = false;
      } else {
        $('#errReviewRating').fadeOut(150);
      }
      
      if (name === '') {
        $('#reviewNameInput').addClass('is-invalid');
        $('#errReviewName').fadeIn(150);
        isValid = false;
      } else {
        $('#reviewNameInput').removeClass('is-invalid');
        $('#errReviewName').fadeOut(150);
      }
      
      if (title === '') {
        $('#reviewTitleInput').addClass('is-invalid');
        $('#errReviewTitle').fadeIn(150);
        isValid = false;
      } else {
        $('#reviewTitleInput').removeClass('is-invalid');
        $('#errReviewTitle').fadeOut(150);
      }
      
      if (comments === '' || comments.length > 250) {
        $('#reviewCommentsInput').addClass('is-invalid');
        $('#errReviewComments').fadeIn(150);
        isValid = false;
      } else {
        $('#reviewCommentsInput').removeClass('is-invalid');
        $('#errReviewComments').fadeOut(150);
      }
      
      if (isValid) {
        const $btn = $('#btnSubmitReview');
        const originalBtnHtml = $btn.html();
        $btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...');
        
        setTimeout(function() {
          let starsHtml = '';
          for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
              starsHtml += '<i class="bi bi-star-fill"></i> ';
            } else {
              starsHtml += '<i class="bi bi-star text-secondary"></i> ';
            }
          }
          
          const newReviewCard = `
            <div class="review-item-card" style="display: none;">
              <h5 class="review-item-title">${escapeHtml(title)}</h5>
              <div class="review-item-meta d-flex align-items-center">
                <div class="review-item-stars">
                  ${starsHtml}
                </div>
                <span>${escapeHtml(name)} • Just now</span>
              </div>
              <p class="m-0 text-secondary">${escapeHtml(comments)}</p>
            </div>
          `;
          
          $('#reviewsList').prepend(newReviewCard);
          $('#reviewsList .review-item-card:first-child').slideDown(400);
          
          let currentCount = parseInt($('#accordionReviewsCount').text()) || 0;
          currentCount++;
          $('#accordionReviewsCount').text(currentCount);
          $('#detailReviewsSummaryCount').text(currentCount);
          
          // Reset Form
          $('#productReviewForm')[0].reset();
          $('#formReviewRating').val(0);
          $('#formStarSelector i').removeClass('active');
          $('#reviewCharCounter').text('0 / 250');
          
          $btn.prop('disabled', false).html(originalBtnHtml);
          $('#reviewFormContainer').slideUp(300);
          $('#btnToggleReviewForm').text('Write a Review');
          
          const successAlert = `
            <div class="alert alert-success alert-dismissible fade show mt-3" role="alert" id="reviewSuccessAlert">
              <strong>Success!</strong> Your review has been added. Thank you for your feedback!
              <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
          `;
          $('#reviewsList').before(successAlert);
          
          setTimeout(function() {
            $('#reviewSuccessAlert').fadeOut(400, function() {
              $(this).remove();
            });
          }, 4000);
          
        }, 850);
      }
    });

    function escapeHtml(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
  }

  function initRevealObserver() {
    const revealCallback = function(entries, observer) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          observer.unobserve(entry.target);
        }
      });
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, {
      root: null,
      threshold: 0.1
    });

    $('.reveal-item').each(function() {
      revealObserver.observe(this);
    });
  }

  // Hero Slideshow Loop (3 seconds each)
  let slideshowInterval;
  let slideshowPaused = false;
  const slideDuration = 3000;

  function startSlideshow() {
    slideshowInterval = setInterval(function() {
      if (!slideshowPaused) {
        nextSlide();
      }
    }, slideDuration);
  }

  function nextSlide() {
    const $slides = $('.hero-slide');
    if ($slides.length === 0) return;
    let activeIdx = $slides.index($('.hero-slide.active'));
    let nextIdx = (activeIdx + 1) % $slides.length;
    
    $slides.eq(activeIdx).removeClass('active');
    $slides.eq(nextIdx).addClass('active');
  }

  if ($('.hero-slide').length > 0) {
    startSlideshow();
  }

  $('#playHeroVideoBtn').click(function(e) {
    e.preventDefault();
    slideshowPaused = !slideshowPaused;
    if (slideshowPaused) {
      $(this).html('Play <i class="bi bi-play-fill"></i>');
    } else {
      $(this).html('Pause <i class="bi bi-pause-fill"></i>');
    }
  });

  // Nike User Session handling
  function updateAuthHeader() {
    const userJson = localStorage.getItem('nikeUser');
    const $utilityLinks = $('.utility-links');
    if (userJson && $utilityLinks.length) {
      try {
        const user = JSON.parse(userJson);
        const name = user.firstName || 'Member';
        $utilityLinks.html(`
          <a href="#">Help</a>
          <span class="utility-divider">|</span>
          <span class="text-dark fw-semibold">Hi, ${name}</span>
          <span class="utility-divider">|</span>
          <a href="#" id="btnLogoutBtn">Log Out</a>
        `);
      } catch (e) {
        console.error('Error parsing nikeUser:', e);
      }
    }
  }

  updateAuthHeader();

  $(document).on('click', '#btnLogoutBtn', function(e) {
    e.preventDefault();
    localStorage.removeItem('nikeUser');
    window.location.reload();
  });

  initRevealObserver();

});


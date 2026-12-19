$(document).ready(function() {
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const nameRegex = /^[A-Za-z]+$/;

  function showInputStatus($input, isValid, errorMsg = '') {
    const $feedback = $input.closest('.form-group').find('.auth-feedback');
    if (isValid) {
      $input.removeClass('is-invalid').addClass('is-valid');
      if ($feedback.length) $feedback.hide();
    } else {
      $input.removeClass('is-valid').addClass('is-invalid');
      if ($feedback.length) {
        if (errorMsg) $feedback.text(errorMsg);
        $feedback.show();
      }
    }
  }

  $('#authEmail').on('input blur', function() {
    const val = $(this).val().trim();
    if (val === '') {
      showInputStatus($(this), false, 'Email address is required.');
    } else if (!emailRegex.test(val)) {
      showInputStatus($(this), false, 'Please enter a valid email address.');
    } else {
      showInputStatus($(this), true);
    }
  });

  function validatePasswordInput($input, isBlurEvent = false) {
    const val = $input.val();
    const $feedback = $input.closest('.form-group').find('.auth-feedback');
    
    if (val === '') {
      if (isBlurEvent) {
        showInputStatus($input, false, 'Password is required.');
      } else {
        $input.removeClass('is-valid is-invalid');
        if ($feedback.length) $feedback.hide();
      }
    } else if (!passwordRegex.test(val)) {
      if (isBlurEvent) {
        showInputStatus($input, false, 'Password must be at least 8 characters, with 1 uppercase, 1 lowercase letter, and 1 number.');
      } else {
        $input.removeClass('is-valid is-invalid');
        if ($feedback.length) $feedback.hide();
      }
    } else {
      showInputStatus($input, true);
    }
  }

  $('#loginPassword').on('input', function() {
    validatePasswordInput($(this), false);
  }).on('blur', function() {
    validatePasswordInput($(this), true);
  });

  $('#signupPassword').on('input', function() {
    validatePasswordInput($(this), false);
  }).on('blur', function() {
    validatePasswordInput($(this), true);
  });

  $(document).on('click', '.password-toggle-btn', function(e) {
    e.preventDefault();
    const $btn = $(this);
    const $input = $btn.siblings('.form-control');
    const $icon = $btn.find('i');

    if ($input.attr('type') === 'password') {
      $input.attr('type', 'text');
      $icon.removeClass('bi-eye').addClass('bi-eye-slash');
      $btn.attr('aria-label', 'Hide password').attr('title', 'Hide password');
    } else {
      $input.attr('type', 'password');
      $icon.removeClass('bi-eye-slash').addClass('bi-eye');
      $btn.attr('aria-label', 'Show password').attr('title', 'Show password');
    }
  });

  $('#firstName').on('input blur', function() {
    const val = $(this).val().trim();
    if (val === '') {
      showInputStatus($(this), false, 'First name is required.');
    } else if (!nameRegex.test(val)) {
      showInputStatus($(this), false, 'First name should only contain letters.');
    } else {
      showInputStatus($(this), true);
    }
  });

  $('#lastName').on('input blur', function() {
    const val = $(this).val().trim();
    if (val === '') {
      showInputStatus($(this), false, 'Last name is required.');
    } else if (!nameRegex.test(val)) {
      showInputStatus($(this), false, 'Last name should only contain letters.');
    } else {
      showInputStatus($(this), true);
    }
  });

  $('#dob').on('input change blur', function() {
    const val = $(this).val();
    if (val === '') {
      showInputStatus($(this), false, 'Date of birth is required.');
    } else {
      const dobDate = new Date(val);
      const today = new Date();
      let age = today.getFullYear() - dobDate.getFullYear();
      const m = today.getMonth() - dobDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
        age--;
      }
      if (age < 13) {
        showInputStatus($(this), false, 'You must be at least 13 years old to sign up.');
      } else {
        showInputStatus($(this), true);
      }
    }
  });

  function showToast(message, type = 'success') {
    const $toast = $('#authToast');
    $toast.removeClass('auth-toast-success auth-toast-error')
          .addClass(type === 'success' ? 'auth-toast-success' : 'auth-toast-error')
          .find('.toast-message').text(message);
    
    $toast.addClass('show');
    setTimeout(function() {
      $toast.removeClass('show');
    }, 3500);
  }

  $('#loginForm').submit(function(e) {
    e.preventDefault();
    let isFormValid = true;

    const emailVal = $('#authEmail').val().trim();
    if (emailVal === '') {
      showInputStatus($('#authEmail'), false, 'Email address is required.');
      isFormValid = false;
    } else if (!emailRegex.test(emailVal)) {
      showInputStatus($('#authEmail'), false, 'Please enter a valid email address.');
      isFormValid = false;
    }

    const passVal = $('#loginPassword').val();
    if (passVal === '') {
      showInputStatus($('#loginPassword'), false, 'Password is required.');
      isFormValid = false;
    } else if (!passwordRegex.test(passVal)) {
      showInputStatus($('#loginPassword'), false, 'Password must be at least 8 characters, with 1 uppercase, 1 lowercase letter, and 1 number.');
      isFormValid = false;
    }

    if (!isFormValid) {
      $('.is-invalid').first().focus();
      return;
    }

    const $btn = $('#loginSubmitBtn');
    const originalBtnHtml = $btn.html();
    $btn.prop('disabled', true).html('<span class="auth-spinner"></span> Signing In...');

    setTimeout(function() {
      const dummyUser = {
        email: emailVal,
        firstName: 'Nike Member',
        lastName: ''
      };
      localStorage.setItem('nikeUser', JSON.stringify(dummyUser));

      showToast('Successfully signed in! Redirecting...', 'success');
      
      setTimeout(function() {
        window.location.href = 'index.html';
      }, 1500);

    }, 1500);
  });

  $('#signupForm').submit(function(e) {
    e.preventDefault();
    let isFormValid = true;

    const emailVal = $('#authEmail').val().trim();
    if (emailVal === '') {
      showInputStatus($('#authEmail'), false, 'Email address is required.');
      isFormValid = false;
    } else if (!emailRegex.test(emailVal)) {
      showInputStatus($('#authEmail'), false, 'Please enter a valid email address.');
      isFormValid = false;
    }

    const passVal = $('#signupPassword').val();
    if (passVal === '') {
      showInputStatus($('#signupPassword'), false, 'Password is required.');
      isFormValid = false;
    } else if (!passwordRegex.test(passVal)) {
      showInputStatus($('#signupPassword'), false, 'Password does not meet the requirements.');
      isFormValid = false;
    }

    const firstVal = $('#firstName').val().trim();
    if (firstVal === '') {
      showInputStatus($('#firstName'), false, 'First name is required.');
      isFormValid = false;
    } else if (!nameRegex.test(firstVal)) {
      showInputStatus($('#firstName'), false, 'First name should only contain letters.');
      isFormValid = false;
    }

    const lastVal = $('#lastName').val().trim();
    if (lastVal === '') {
      showInputStatus($('#lastName'), false, 'Last name is required.');
      isFormValid = false;
    } else if (!nameRegex.test(lastVal)) {
      showInputStatus($('#lastName'), false, 'Last name should only contain letters.');
      isFormValid = false;
    }

    const dobVal = $('#dob').val();
    if (dobVal === '') {
      showInputStatus($('#dob'), false, 'Date of birth is required.');
      isFormValid = false;
    } else {
      const dobDate = new Date(dobVal);
      const today = new Date();
      let age = today.getFullYear() - dobDate.getFullYear();
      const m = today.getMonth() - dobDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
        age--;
      }
      if (age < 13) {
        showInputStatus($('#dob'), false, 'You must be at least 13 years old to sign up.');
        isFormValid = false;
      }
    }

    const termsChecked = $('#termsCheck').prop('checked');
    if (!termsChecked) {
      showToast('You must agree to the Terms of Use and Privacy Policy.', 'error');
      isFormValid = false;
    }

    if (!isFormValid) {
      $('.is-invalid').first().focus();
      return;
    }

    const $btn = $('#signupSubmitBtn');
    $btn.prop('disabled', true).html('<span class="auth-spinner"></span> Creating Account...');

    setTimeout(function() {
      const dummyUser = {
        email: emailVal,
        firstName: firstVal,
        lastName: lastVal
      };
      localStorage.setItem('nikeUser', JSON.stringify(dummyUser));

      showToast('Account created successfully! Welcome to Nike Club.', 'success');
      
      setTimeout(function() {
        window.location.href = 'index.html';
      }, 1800);

    }, 1500);
  });

});

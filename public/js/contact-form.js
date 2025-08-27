// Contact Form Handler

class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.submitButton = this.form?.querySelector('.form__submit');
    this.originalButtonText = this.submitButton?.textContent || 'Send Message';
    
    this.init();
  }

  init() {
    if (!this.form) {
      console.error('Contact form not found');
      return;
    }

    this.form.addEventListener('submit', this.handleSubmit.bind(this));
    this.setupValidation();
  }

  setupValidation() {
    const inputs = this.form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Remove existing error styling
    this.clearFieldError(field);

    // Required field validation
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = `${this.getFieldLabel(field)} is required`;
    }

    // Email validation
    if (fieldName === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    }

    // Phone validation (optional but if provided, should be valid)
    if (fieldName === 'phone' && value) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
      }
    }

    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }

    return isValid;
  }

  validateForm() {
    const inputs = this.form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  async handleSubmit(event) {
    event.preventDefault();

    // Validate form
    if (!this.validateForm()) {
      this.showMessage('Please correct the errors above', 'error');
      return;
    }

    // Show loading state
    this.setLoadingState(true);

    try {
      // Collect form data
      const formData = new FormData(this.form);

      // Send to Formspree
      const response = await fetch(this.form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        this.showMessage('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
        this.form.reset();

        // Log event to Analytics if available
        if (window.FirebaseConfig && window.FirebaseConfig.logEvent) {
          window.FirebaseConfig.logEvent('contact_form_submit', {
            event_type: formData.get('eventType') || 'unknown'
          });
        }

        // Scroll to top of contact section to show success message
        document.getElementById('contact').scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

      } else {
        const data = await response.json();
        if (data.errors) {
          this.showMessage('Please check your form and try again.', 'error');
        } else {
          throw new Error('Form submission failed');
        }
      }

    } catch (error) {
      console.error('Error submitting form:', error);
      this.showMessage('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
    } finally {
      this.setLoadingState(false);
    }
  }

  setLoadingState(isLoading) {
    if (!this.submitButton) return;

    if (isLoading) {
      this.submitButton.disabled = true;
      this.submitButton.textContent = 'Sending...';
      this.submitButton.style.opacity = '0.7';
    } else {
      this.submitButton.disabled = false;
      this.submitButton.textContent = this.originalButtonText;
      this.submitButton.style.opacity = '1';
    }
  }

  showFieldError(field, message) {
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = 'var(--color-error)';
    errorElement.style.fontSize = 'var(--font-size-sm)';
    errorElement.style.marginTop = 'var(--spacing-xs)';
    
    field.parentNode.appendChild(errorElement);
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
  }

  showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form-message form-message--${type}`;
    messageElement.textContent = message;
    
    // Style the message
    messageElement.style.padding = 'var(--spacing-md)';
    messageElement.style.borderRadius = 'var(--border-radius-md)';
    messageElement.style.marginBottom = 'var(--spacing-lg)';
    messageElement.style.fontWeight = 'var(--font-weight-medium)';
    
    if (type === 'success') {
      messageElement.style.backgroundColor = '#d4edda';
      messageElement.style.color = '#155724';
      messageElement.style.border = '1px solid #c3e6cb';
    } else if (type === 'error') {
      messageElement.style.backgroundColor = '#f8d7da';
      messageElement.style.color = '#721c24';
      messageElement.style.border = '1px solid #f5c6cb';
    }

    // Insert message at the top of the form
    this.form.insertBefore(messageElement, this.form.firstChild);

    // Auto-remove success messages after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        if (messageElement.parentNode) {
          messageElement.remove();
        }
      }, 5000);
    }
  }

  getFieldLabel(field) {
    const label = field.parentNode.querySelector('label');
    return label ? label.textContent.replace('*', '').trim() : field.name;
  }
}

// Initialize contact form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  new ContactForm();
});

// Form Validation System

const Validation = {
    // Validate form field
    validateField: function(field, rules) {
        const value = field.value.trim();
        const errors = [];

        rules.forEach(rule => {
            switch (rule.type) {
                case 'required':
                    if (!value) {
                        errors.push(rule.message || 'This field is required');
                    }
                    break;
                case 'email':
                    if (value && !validateEmail(value)) {
                        errors.push(rule.message || 'Please enter a valid email address');
                    }
                    break;
                case 'minLength':
                    if (value && value.length < rule.value) {
                        errors.push(rule.message || `Must be at least ${rule.value} characters`);
                    }
                    break;
                case 'maxLength':
                    if (value && value.length > rule.value) {
                        errors.push(rule.message || `Must be no more than ${rule.value} characters`);
                    }
                    break;
                case 'pattern':
                    if (value && !rule.value.test(value)) {
                        errors.push(rule.message || 'Invalid format');
                    }
                    break;
                case 'match':
                    const matchField = document.querySelector(rule.selector);
                    if (value !== matchField?.value) {
                        errors.push(rule.message || 'Fields do not match');
                    }
                    break;
                case 'custom':
                    const customResult = rule.validator(value);
                    if (customResult !== true) {
                        errors.push(customResult || rule.message || 'Invalid value');
                    }
                    break;
            }
        });

        return {
            valid: errors.length === 0,
            errors
        };
    },

    // Show field error
    showError: function(field, message) {
        this.clearError(field);
        field.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.setAttribute('role', 'alert');
        
        field.parentNode.appendChild(errorDiv);
    },

    // Clear field error
    clearError: function(field) {
        field.classList.remove('error');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    },

    // Validate entire form
    validateForm: function(form, rules) {
        let isValid = true;
        const firstErrorField = null;

        Object.keys(rules).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (!field) return;

            const fieldRules = rules[fieldName];
            const result = this.validateField(field, fieldRules);

            if (!result.valid) {
                isValid = false;
                this.showError(field, result.errors[0]);
                if (!firstErrorField) {
                    firstErrorField = field;
                }
            } else {
                this.clearError(field);
            }
        });

        if (!isValid && firstErrorField) {
            firstErrorField.focus();
            scrollToElement(firstErrorField, 100);
        }

        return isValid;
    },

    // Real-time validation
    setupRealTimeValidation: function(form, rules) {
        Object.keys(rules).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (!field) return;

            // Validate on blur
            field.addEventListener('blur', () => {
                const fieldRules = rules[fieldName];
                const result = this.validateField(field, fieldRules);
                if (!result.valid) {
                    this.showError(field, result.errors[0]);
                } else {
                    this.clearError(field);
                }
            });

            // Clear error on input
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    const fieldRules = rules[fieldName];
                    const result = this.validateField(field, fieldRules);
                    if (result.valid) {
                        this.clearError(field);
                    }
                }
            });
        });
    }
};

// Password strength indicator
function updatePasswordStrength(password) {
    const strengthIndicator = document.getElementById('passwordStrength');
    if (!strengthIndicator) return;

    const validation = validatePassword(password);
    let strength = 0;
    let strengthText = 'Weak';
    let strengthClass = 'weak';

    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    if (strength <= 2) {
        strengthText = 'Weak';
        strengthClass = 'weak';
    } else if (strength <= 3) {
        strengthText = 'Fair';
        strengthClass = 'fair';
    } else if (strength <= 4) {
        strengthText = 'Good';
        strengthClass = 'good';
    } else {
        strengthText = 'Strong';
        strengthClass = 'strong';
    }

    strengthIndicator.textContent = strengthText;
    strengthIndicator.className = `password-strength ${strengthClass}`;
}


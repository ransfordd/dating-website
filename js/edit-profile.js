// Edit Profile Functionality

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('editProfileForm');
    const photoInputs = document.querySelectorAll('.photo-input');

    // Photo upload handling
    photoInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;

            // Validate file type
            if (!file.type.startsWith('image/')) {
                Toast.error('Please select an image file');
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                Toast.error('Image size must be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onload = function(e) {
                const item = input.closest('.photo-upload-item');
                const preview = item.querySelector('.photo-preview');
                const label = item.querySelector('.photo-upload-label');
                const removeBtn = item.querySelector('.photo-remove');

                preview.src = e.target.result;
                preview.style.display = 'block';
                label.style.display = 'none';
                removeBtn.style.display = 'block';
            };
            reader.readAsDataURL(file);
        });
    });

    // Remove photo
    document.querySelectorAll('.photo-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = this.closest('.photo-upload-item');
            const input = item.querySelector('.photo-input');
            const preview = item.querySelector('.photo-preview');
            const label = item.querySelector('.photo-upload-label');

            input.value = '';
            preview.src = '';
            preview.style.display = 'none';
            label.style.display = 'flex';
            this.style.display = 'none';
        });
    });

    // Form validation rules
    const validationRules = {
        fullName: [
            { type: 'required', message: 'Full name is required' },
            { type: 'minLength', value: 2, message: 'Name must be at least 2 characters' }
        ],
        age: [
            { type: 'required', message: 'Age is required' },
            { type: 'custom', validator: (val) => {
                const age = parseInt(val);
                return age >= 18 && age <= 100 ? true : 'Age must be between 18 and 100';
            }}
        ],
        location: [
            { type: 'required', message: 'Location is required' }
        ],
        about: [
            { type: 'required', message: 'About section is required' },
            { type: 'minLength', value: 50, message: 'About section must be at least 50 characters' }
        ],
        lookingFor: [
            { type: 'required', message: 'Please select what you\'re looking for' }
        ]
    };

    // Setup real-time validation
    Validation.setupRealTimeValidation(form, validationRules);

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!Validation.validateForm(form, validationRules)) {
            Toast.error('Please fix the errors in the form');
            return;
        }

        const formData = new FormData(form);
        const data = {};

        // Collect form data
        for (const [key, value] of formData.entries()) {
            if (key === 'interests') {
                if (!data.interests) data.interests = [];
                data.interests.push(value);
            } else {
                data[key] = value;
            }
        }

        // Collect photos
        const photos = [];
        photoInputs.forEach((input, index) => {
            if (input.files[0]) {
                photos.push({
                    file: input.files[0],
                    index: index
                });
            }
        });

        // Show loading
        const loadingOverlay = Components.Loading.overlay();
        document.body.appendChild(loadingOverlay);

        try {
            // Upload photos first
            for (const photo of photos) {
                const result = await API.profile.uploadPhoto(photo.file);
                if (!result.success) {
                    throw new Error(result.error || 'Failed to upload photo');
                }
            }

            // Update profile
            const result = await API.profile.update(data);
            if (result.success) {
                Toast.success('Profile updated successfully!');
                setTimeout(() => {
                    window.location.href = 'profile.html';
                }, 1500);
            } else {
                throw new Error(result.error || 'Failed to update profile');
            }
        } catch (error) {
            Toast.error(error.message || 'An error occurred');
        } finally {
            if (loadingOverlay.parentNode) {
                loadingOverlay.parentNode.removeChild(loadingOverlay);
            }
        }
    });
});


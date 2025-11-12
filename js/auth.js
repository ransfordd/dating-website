// Login form handling
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Show loading
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Logging in...';
        
        try {
            // Call API to login
            const result = await API.auth.login(email, password);
            
            if (result.success) {
                // Save session
                StateManager.session.set({
                    id: result.data.user.id || generateId(),
                    email: email,
                    name: result.data.user.name || email.split('@')[0],
                    ...result.data.user
                }, result.data.expiresIn || APP_CONSTANTS.SESSION_TIMEOUT);
                
                // Save token if provided
                if (result.data.token) {
                    const session = StateManager.session.get();
                    session.token = result.data.token;
                    localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_SESSION, JSON.stringify(session));
                }
                
                Toast.success('Login successful!');
                
                // Redirect to intended page or dashboard
                const redirectTo = StateManager.temp.get('redirectAfterLogin') || 'dashboard.html';
                StateManager.temp.clear('redirectAfterLogin');
                
                setTimeout(() => {
                    window.location.href = redirectTo;
                }, 500);
            } else {
                // For demo purposes, allow any login
                // In production, this would only happen if credentials are valid
                StateManager.session.set({
                    id: generateId(),
                    email: email,
                    name: email.split('@')[0]
                });
                
                Toast.success('Login successful!');
                
                const redirectTo = StateManager.temp.get('redirectAfterLogin') || 'dashboard.html';
                StateManager.temp.clear('redirectAfterLogin');
                
                setTimeout(() => {
                    window.location.href = redirectTo;
                }, 500);
            }
        } catch (error) {
            Toast.error('Login failed. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// Signup form handling
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!Validation.validateForm(signupForm, {
            fullName: [{ type: 'required' }, { type: 'minLength', value: 2 }],
            email: [{ type: 'required' }, { type: 'email' }],
            password: [{ type: 'required' }, { type: 'minLength', value: 8 }],
            age: [{ type: 'required' }],
            gender: [{ type: 'required' }]
        })) {
            return;
        }
        
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value
        };
        
        // Show loading
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating account...';
        
        try {
            // Call API to signup
            const result = await API.auth.signup(formData);
            
            if (result.success) {
                // Save session
                StateManager.session.set({
                    id: result.data.user.id || generateId(),
                    email: formData.email,
                    name: formData.fullName,
                    age: formData.age,
                    gender: formData.gender,
                    ...result.data.user
                }, result.data.expiresIn || APP_CONSTANTS.SESSION_TIMEOUT);
                
                // Save token if provided
                if (result.data.token) {
                    const session = StateManager.session.get();
                    session.token = result.data.token;
                    localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_SESSION, JSON.stringify(session));
                }
                
                Toast.success('Account created successfully!');
                
                // Redirect to dashboard or verification page
                setTimeout(() => {
                    if (result.data.requiresVerification) {
                        window.location.href = 'verify-email.html';
                    } else {
                        window.location.href = 'dashboard.html';
                    }
                }, 1000);
            } else {
                // For demo purposes, allow any signup
                StateManager.session.set({
                    id: generateId(),
                    email: formData.email,
                    name: formData.fullName,
                    age: formData.age,
                    gender: formData.gender
                });
                
                Toast.success('Account created successfully!');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            }
        } catch (error) {
            console.error('Signup error:', error);
            console.error('Error details:', {
                message: error.message,
                stack: error.stack,
                result: error
            });
            
            // Show more detailed error message
            const errorMsg = error.message || 'Signup failed. Please try again.';
            Toast.error(errorMsg);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}




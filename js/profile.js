// Profile data (in production, this would come from the database)
const profileData = {
    1: {
        name: 'Emma',
        age: 28,
        location: 'San Francisco, CA',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop',
        interests: ['Photography', 'Travel', 'Yoga', 'Coffee', 'Beach'],
        about: 'Love traveling, photography, and exploring new places. Passionate about life and always looking for new adventures!',
        profession: 'Photographer',
        education: 'Bachelor\'s Degree in Fine Arts'
    },
    2: {
        name: 'James',
        age: 32,
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
        interests: ['Music', 'Cooking', 'Sports', 'Gaming'],
        about: 'Music enthusiast and food lover. Always up for trying new restaurants and attending concerts!',
        profession: 'Chef',
        education: 'Culinary School Graduate'
    }
};

// Load profile based on URL parameter
function loadProfile() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileId = urlParams.get('id') || 1;
    const profile = profileData[profileId] || profileData[1];
    
    // Populate profile data
    document.getElementById('profileName').textContent = profile.name;
    document.getElementById('profileAge').textContent = `${profile.age} years old`;
    document.getElementById('profileLocation').textContent = `📍 ${profile.location}`;
    document.getElementById('profileImage').src = profile.image;
    document.getElementById('profileAbout').textContent = profile.about;
    document.getElementById('detailAge').textContent = profile.age;
    document.getElementById('detailLocation').textContent = profile.location;
    document.getElementById('detailProfession').textContent = profile.profession;
    document.getElementById('detailEducation').textContent = profile.education;
    
    // Load interests
    const interestsContainer = document.getElementById('profileInterests');
    interestsContainer.innerHTML = profile.interests.map(interest => 
        `<span class="interest-tag">${interest}</span>`
    ).join('');
}

// Profile actions
function likeProfile() {
    alert('You liked this profile! ❤️');
}

function sendMessage() {
    window.location.href = 'messages.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
});




// Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#login' && href !== '#signup') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Profile Data (Mock data - in production, this would come from a database)
// Only define if not already defined (by browse.js)
if (typeof profiles === 'undefined') {
    var profiles = [
    {
        id: 1,
        name: 'Emma',
        age: 28,
        location: 'San Francisco, CA',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
        interests: ['Photography', 'Travel', 'Yoga'],
        verified: true,
        lookingFor: 'relationship',
        education: 'bachelors'
    },
    {
        id: 2,
        name: 'James',
        age: 32,
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        interests: ['Music', 'Cooking', 'Sports'],
        verified: true,
        lookingFor: 'dating',
        education: 'masters'
    },
    {
        id: 3,
        name: 'Sophia',
        age: 26,
        location: 'Los Angeles, CA',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
        interests: ['Art', 'Dancing', 'Beach'],
        verified: true,
        lookingFor: 'relationship',
        education: 'bachelors'
    },
    {
        id: 4,
        name: 'David',
        age: 30,
        location: 'Miami, FL',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
        interests: ['Surfing', 'Fitness', 'Movies'],
        verified: false,
        lookingFor: 'casual',
        education: 'bachelors'
    },
    {
        id: 5,
        name: 'Olivia',
        age: 29,
        location: 'Seattle, WA',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
        interests: ['Reading', 'Hiking', 'Coffee'],
        verified: true,
        lookingFor: 'relationship',
        education: 'masters'
    },
    {
        id: 6,
        name: 'Michael',
        age: 34,
        location: 'Chicago, IL',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
        interests: ['Technology', 'Gaming', 'Food'],
        verified: true,
        lookingFor: 'dating',
        education: 'phd'
    },
    {
        id: 7,
        name: 'Isabella',
        age: 27,
        location: 'San Francisco, CA',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop',
        interests: ['Fashion', 'Dancing', 'Travel'],
        verified: true,
        lookingFor: 'friendship',
        education: 'bachelors'
    },
    {
        id: 8,
        name: 'Daniel',
        age: 31,
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=500&fit=crop',
        interests: ['Business', 'Fitness', 'Reading'],
        verified: false,
        lookingFor: 'relationship',
        education: 'masters'
    },
    {
        id: 9,
        name: 'Ava',
        age: 25,
        location: 'Boston, MA',
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop',
        interests: ['Yoga', 'Meditation', 'Writing'],
        verified: true,
        lookingFor: 'relationship',
        education: 'bachelors'
    },
    {
        id: 10,
        name: 'Lucas',
        age: 33,
        location: 'Austin, TX',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop',
        interests: ['Guitar', 'Camping', 'BBQ'],
        verified: true,
        lookingFor: 'dating',
        education: 'bachelors'
    },
    {
        id: 11,
        name: 'Mia',
        age: 24,
        location: 'Denver, CO',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
        interests: ['Skiing', 'Hiking', 'Photography'],
        verified: true,
        lookingFor: 'relationship',
        education: 'bachelors'
    },
    {
        id: 12,
        name: 'Alexander',
        age: 35,
        location: 'Portland, OR',
        image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=500&fit=crop',
        interests: ['Craft Beer', 'Cycling', 'Music'],
        verified: false,
        lookingFor: 'casual',
        education: 'masters'
    },
    {
        id: 13,
        name: 'Charlotte',
        age: 28,
        location: 'Los Angeles, CA',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
        interests: ['Acting', 'Theater', 'Wine'],
        verified: true,
        lookingFor: 'dating',
        education: 'bachelors'
    },
    {
        id: 14,
        name: 'Benjamin',
        age: 29,
        location: 'Miami, FL',
        image: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=500&fit=crop',
        interests: ['Beach', 'Sailing', 'Cooking'],
        verified: true,
        lookingFor: 'relationship',
        education: 'bachelors'
    },
    {
        id: 15,
        name: 'Amelia',
        age: 26,
        location: 'Seattle, WA',
        image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop',
        interests: ['Coffee', 'Books', 'Rain'],
        verified: true,
        lookingFor: 'relationship',
        education: 'masters'
    },
    {
        id: 16,
        name: 'William',
        age: 36,
        location: 'Chicago, IL',
        image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=500&fit=crop',
        interests: ['Finance', 'Golf', 'Travel'],
        verified: true,
        lookingFor: 'marriage',
        education: 'masters'
    },
    {
        id: 17,
        name: 'Harper',
        age: 23,
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop',
        interests: ['Fashion', 'Brunch', 'Art'],
        verified: true,
        lookingFor: 'dating',
        education: 'bachelors'
    },
    {
        id: 18,
        name: 'Ethan',
        age: 30,
        location: 'San Francisco, CA',
        image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=500&fit=crop',
        interests: ['Tech', 'Startups', 'Running'],
        verified: true,
        lookingFor: 'relationship',
        education: 'masters'
    },
    {
        id: 19,
        name: 'Evelyn',
        age: 27,
        location: 'Boston, MA',
        image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=500&fit=crop',
        interests: ['Museums', 'History', 'Tea'],
        verified: true,
        lookingFor: 'relationship',
        education: 'phd'
    },
    {
        id: 20,
        name: 'Mason',
        age: 32,
        location: 'Austin, TX',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
        interests: ['Live Music', 'Tacos', 'Outdoors'],
        verified: false,
        lookingFor: 'casual',
        education: 'bachelors'
    }
    ];
}

// Load Profiles (for index.html only)
// Only define if not already defined (by browse.js)
if (typeof loadProfiles === 'undefined') {
    function loadProfiles() {
        const profilesGrid = document.getElementById('profilesGrid');
        if (!profilesGrid) return; // Only run on pages with profilesGrid
    
    profilesGrid.innerHTML = '';
    
    // Show only first 8 profiles on homepage
    profiles.slice(0, 8).forEach((profile, index) => {
        const profileCard = document.createElement('div');
        profileCard.className = 'profile-card';
        profileCard.innerHTML = `
            <img src="${profile.image}" alt="${profile.name}" class="profile-image">
            <div class="profile-info">
                <h3 class="profile-name">${profile.name}</h3>
                <p class="profile-age">${profile.age} years old</p>
                <p class="profile-location">📍 ${profile.location}</p>
                <div class="profile-interests">
                    ${profile.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
                </div>
                <div style="margin-top: 1rem;">
                    <a href="profile.html?id=${index + 1}" class="btn btn-primary" style="width: 100%; text-align: center; display: block;">View Profile</a>
                </div>
            </div>
        `;
        profilesGrid.appendChild(profileCard);
    });
    }
}

// Initialize on page load (only for index.html)
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('profilesGrid')) {
        loadProfiles();
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.step, .feature-card, .profile-card, .testimonial-card');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});


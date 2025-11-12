// Profile data - only define if not already defined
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

// Load profiles
function loadProfiles(filteredProfiles = profiles) {
    const profilesGrid = document.getElementById('profilesGrid');
    if (!profilesGrid) return; // Exit if element doesn't exist
    
    profilesGrid.innerHTML = '';
    
    filteredProfiles.forEach(profile => {
        const profileCard = document.createElement('div');
        profileCard.className = 'profile-card';
        profileCard.setAttribute('data-profile-id', profile.id);
        profileCard.style.cursor = 'grab';
        profileCard.innerHTML = `
            <img src="${profile.image}" alt="${profile.name}" class="profile-image" loading="lazy" decoding="async">
            <div class="profile-info">
                <h3 class="profile-name">${profile.name}</h3>
                <p class="profile-age">${profile.age} years old</p>
                <p class="profile-location">📍 ${profile.location}</p>
                <div class="profile-interests">
                    ${profile.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
                </div>
                <div class="profile-actions" style="margin-top: 0.75rem; display: flex; gap: 0.5rem;">
                    <a href="profile.html?id=${profile.id}" class="btn btn-primary" style="flex: 1; text-align: center; padding: 0.6rem; font-size: 0.9rem;">View Profile</a>
                    <button class="super-like-btn" onclick="event.stopPropagation(); SuperLike.handleSuperLike(this.closest('.profile-card'));" style="padding: 0.6rem 1rem; font-size: 0.9rem;">⭐</button>
                </div>
            </div>
        `;
        profilesGrid.appendChild(profileCard);
    });
}

// Toggle filters visibility
function toggleFilters() {
    const filtersContent = document.getElementById('filtersContent');
    const toggleBtn = document.getElementById('toggleFilters');
    const toggleText = toggleBtn.querySelector('span:first-child');
    
    if (filtersContent.classList.contains('collapsed')) {
        filtersContent.classList.remove('collapsed');
        toggleBtn.classList.remove('collapsed');
        toggleText.textContent = 'Show Less';
    } else {
        filtersContent.classList.add('collapsed');
        toggleBtn.classList.add('collapsed');
        toggleText.textContent = 'Show More';
    }
}

// Get all active filters
function getActiveFilters() {
    const filters = [];
    const ageMin = parseInt(document.getElementById('ageMin').value);
    const ageMax = parseInt(document.getElementById('ageMax').value);
    const location = document.getElementById('locationFilter').value;
    const distance = document.getElementById('distanceFilter').value;
    const interest = document.getElementById('interestFilter').value;
    const lookingFor = document.getElementById('lookingForFilter').value;
    const education = document.getElementById('educationFilter').value;
    const height = document.getElementById('heightFilter')?.value || '';
    const bodyType = document.getElementById('bodyTypeFilter')?.value || '';
    const religion = document.getElementById('religionFilter')?.value || '';
    const ethnicity = document.getElementById('ethnicityFilter')?.value || '';
    const verifiedOnly = document.getElementById('verifiedOnly').checked;
    
    if (ageMin !== 18 || ageMax !== 80) {
        filters.push({ type: 'age', label: `Age: ${ageMin}-${ageMax}`, value: { min: ageMin, max: ageMax } });
    }
    if (location) {
        filters.push({ type: 'location', label: `Location: ${location}`, value: location });
    }
    if (distance) {
        filters.push({ type: 'distance', label: distance === 'unlimited' ? 'Distance: Unlimited' : `Distance: ${distance} miles`, value: distance });
    }
    if (interest) {
        filters.push({ type: 'interest', label: `Interest: ${interest}`, value: interest });
    }
    if (lookingFor) {
        filters.push({ type: 'lookingFor', label: `Looking For: ${lookingFor}`, value: lookingFor });
    }
    if (education) {
        filters.push({ type: 'education', label: `Education: ${education}`, value: education });
    }
    if (height) {
        filters.push({ type: 'height', label: `Height: ${height}`, value: height });
    }
    if (bodyType) {
        filters.push({ type: 'bodyType', label: `Body Type: ${bodyType}`, value: bodyType });
    }
    if (religion) {
        filters.push({ type: 'religion', label: `Religion: ${religion}`, value: religion });
    }
    if (ethnicity) {
        filters.push({ type: 'ethnicity', label: `Ethnicity: ${ethnicity}`, value: ethnicity });
    }
    if (verifiedOnly) {
        filters.push({ type: 'verified', label: 'Verified Only', value: true });
    }
    
    return filters;
}

// Display active filter tags
function displayActiveFilters() {
    const activeFilters = getActiveFilters();
    const container = document.getElementById('activeFilters');
    if (!container) return; // Exit if container doesn't exist
    
    container.innerHTML = '';
    
    activeFilters.forEach(filter => {
        const tag = document.createElement('div');
        tag.className = 'filter-tag';
        const valueStr = typeof filter.value === 'object' ? JSON.stringify(filter.value) : filter.value;
        tag.innerHTML = `
            <span>${filter.label}</span>
            <button class="remove-tag" onclick="removeFilter('${filter.type}')" title="Remove filter">×</button>
        `;
        container.appendChild(tag);
    });
}

// Remove a specific filter
function removeFilter(type, value) {
    switch(type) {
        case 'age':
            document.getElementById('ageMin').value = 18;
            document.getElementById('ageMax').value = 80;
            document.getElementById('ageMinValue').textContent = '18';
            document.getElementById('ageMaxValue').textContent = '80';
            break;
        case 'location':
            document.getElementById('locationFilter').value = '';
            break;
        case 'distance':
            document.getElementById('distanceFilter').value = '';
            break;
        case 'interest':
            document.getElementById('interestFilter').value = '';
            break;
        case 'lookingFor':
            document.getElementById('lookingForFilter').value = '';
            break;
        case 'education':
            document.getElementById('educationFilter').value = '';
            break;
        case 'height':
            if (document.getElementById('heightFilter')) document.getElementById('heightFilter').value = '';
            break;
        case 'bodyType':
            if (document.getElementById('bodyTypeFilter')) document.getElementById('bodyTypeFilter').value = '';
            break;
        case 'religion':
            if (document.getElementById('religionFilter')) document.getElementById('religionFilter').value = '';
            break;
        case 'ethnicity':
            if (document.getElementById('ethnicityFilter')) document.getElementById('ethnicityFilter').value = '';
            break;
        case 'verified':
            document.getElementById('verifiedOnly').checked = false;
            break;
    }
    applyFilters();
}

// Search functionality
let searchQuery = '';

function performSearch(query) {
    searchQuery = query.toLowerCase().trim();
    applyFilters();
}

// Filter functionality
function applyFilters() {
    const ageMinEl = document.getElementById('ageMin');
    const ageMaxEl = document.getElementById('ageMax');
    const locationEl = document.getElementById('locationFilter');
    const distanceEl = document.getElementById('distanceFilter');
    const interestEl = document.getElementById('interestFilter');
    const lookingForEl = document.getElementById('lookingForFilter');
    const educationEl = document.getElementById('educationFilter');
    const heightEl = document.getElementById('heightFilter');
    const bodyTypeEl = document.getElementById('bodyTypeFilter');
    const religionEl = document.getElementById('religionFilter');
    const ethnicityEl = document.getElementById('ethnicityFilter');
    const verifiedOnlyEl = document.getElementById('verifiedOnly');
    const sortByEl = document.getElementById('sortFilter');
    
    if (!ageMinEl || !ageMaxEl) return; // Exit if required elements don't exist
    
    const ageMin = parseInt(ageMinEl.value) || 18;
    const ageMax = parseInt(ageMaxEl.value) || 80;
    const location = locationEl ? locationEl.value : '';
    const distance = distanceEl ? distanceEl.value : '';
    const interest = interestEl ? interestEl.value : '';
    const lookingFor = lookingForEl ? lookingForEl.value : '';
    const education = educationEl ? educationEl.value : '';
    const height = heightEl ? heightEl.value : '';
    const bodyType = bodyTypeEl ? bodyTypeEl.value : '';
    const religion = religionEl ? religionEl.value : '';
    const ethnicity = ethnicityEl ? ethnicityEl.value : '';
    const verifiedOnly = verifiedOnlyEl ? verifiedOnlyEl.checked : false;
    const sortBy = sortByEl ? sortByEl.value : 'newest';
    
    let filtered = profiles.filter(profile => {
        const ageMatch = profile.age >= ageMin && profile.age <= ageMax;
        const locationMatch = !location || profile.location.includes(location);
        const interestMatch = !interest || profile.interests.includes(interest);
        const lookingForMatch = !lookingFor || (profile.lookingFor === lookingFor);
        const educationMatch = !education || (profile.education === education);
        const heightMatch = !height || (profile.height === height);
        const bodyTypeMatch = !bodyType || (profile.bodyType === bodyType);
        const religionMatch = !religion || (profile.religion === religion);
        const ethnicityMatch = !ethnicity || (profile.ethnicity === ethnicity);
        const verifiedMatch = !verifiedOnly || profile.verified === true;
        
        // Search filter
        const searchMatch = !searchQuery || 
            profile.name.toLowerCase().includes(searchQuery) ||
            profile.location.toLowerCase().includes(searchQuery) ||
            profile.interests.some(i => i.toLowerCase().includes(searchQuery)) ||
            (profile.about && profile.about.toLowerCase().includes(searchQuery));
        
        return ageMatch && locationMatch && interestMatch && lookingForMatch && 
               educationMatch && heightMatch && bodyTypeMatch && religionMatch && 
               ethnicityMatch && verifiedMatch && searchMatch;
    });
    
    // Sort profiles
    if (sortBy === 'newest') {
        filtered = filtered.reverse();
    } else if (sortBy === 'closest') {
        // In a real app, this would sort by distance
        filtered = filtered.sort(() => Math.random() - 0.5);
    } else if (sortBy === 'most_popular') {
        filtered = filtered.sort(() => Math.random() - 0.5);
    } else if (sortBy === 'recently_active') {
        filtered = filtered.sort(() => Math.random() - 0.5);
    } else if (sortBy === 'highest_match') {
        filtered = filtered.sort(() => Math.random() - 0.5);
    }
    
    loadProfiles(filtered);
    updateProfileCount(filtered.length);
    displayActiveFilters();
}

function clearFilters() {
    const ageMin = document.getElementById('ageMin');
    const ageMax = document.getElementById('ageMax');
    
    if (ageMin) ageMin.value = 18;
    if (ageMax) ageMax.value = 80;
    
    document.getElementById('ageMinValue').textContent = '18';
    document.getElementById('ageMaxValue').textContent = '80';
    document.getElementById('locationFilter').value = '';
    document.getElementById('distanceFilter').value = '';
    document.getElementById('interestFilter').value = '';
    document.getElementById('lookingForFilter').value = '';
    document.getElementById('educationFilter').value = '';
    if (document.getElementById('heightFilter')) document.getElementById('heightFilter').value = '';
    if (document.getElementById('bodyTypeFilter')) document.getElementById('bodyTypeFilter').value = '';
    if (document.getElementById('religionFilter')) document.getElementById('religionFilter').value = '';
    if (document.getElementById('ethnicityFilter')) document.getElementById('ethnicityFilter').value = '';
    document.getElementById('sortFilter').value = 'newest';
    document.getElementById('verifiedOnly').checked = false;
    
    // Clear search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
    }
    
    // Trigger slider update if sliders exist (will update visual and z-index)
    if (ageMin && ageMax) {
        // Dispatch input event to trigger updateSlider
        ageMin.dispatchEvent(new Event('input'));
    }
    
    loadProfiles(profiles);
    updateProfileCount(profiles.length);
    displayActiveFilters();
}

function resetFilters() {
    clearFilters();
}

function updateProfileCount(count) {
    const countElement = document.getElementById('profileCount');
    if (countElement) {
        countElement.textContent = count;
    }
}

function loadMoreProfiles() {
    // In a real app, this would load more profiles from the server
    alert('Loading more profiles... This feature will load additional matches when connected to a backend.');
}

// Age range sliders - using pointer-events approach for dual range sliders
document.addEventListener('DOMContentLoaded', () => {
    const ageMin = document.getElementById('ageMin');
    const ageMax = document.getElementById('ageMax');
    const container = document.querySelector('.range-slider-container');
    
    if (ageMin && ageMax && container) {
        // Get display elements
        const ageMinValue = document.getElementById('ageMinValue');
        const ageMaxValue = document.getElementById('ageMaxValue');
        
        const minGap = 1; // Minimum distance between sliders
        const min = parseInt(ageMin.min) || 18;
        const max = parseInt(ageMax.max) || 80;
        
        // Function to update slider - handles validation, display updates, and visual highlight
        function updateSlider() {
            let minVal = parseInt(ageMin.value) || 18;
            let maxVal = parseInt(ageMax.value) || 80;
            
            // Prevent overlap
            if (maxVal - minVal <= minGap) {
                if (document.activeElement === ageMin) {
                    ageMin.value = maxVal - minGap;
                    minVal = parseInt(ageMin.value);
                } else {
                    ageMax.value = minVal + minGap;
                    maxVal = parseInt(ageMax.value);
                }
            }
            
            // Update displayed values
            if (ageMinValue) {
                ageMinValue.textContent = ageMin.value;
            }
            if (ageMaxValue) {
                ageMaxValue.textContent = ageMax.value;
            }
            
            // Update the range highlight between sliders using CSS variables
            const percent1 = ((ageMin.value - min) / (max - min)) * 100;
            const percent2 = ((ageMax.value - min) / (max - min)) * 100;
            container.style.setProperty('--range-left', `${percent1}%`);
            container.style.setProperty('--range-width', `${percent2 - percent1}%`);
            
            // Update z-index: when sliders are close to each other (within 10 units), put min on top
            if (maxVal - minVal <= 10) {
                // Close together - put min on top so it can be dragged
                ageMin.style.zIndex = 5;
                ageMax.style.zIndex = 4;
            } else {
                // Far apart - max on top (default)
                ageMin.style.zIndex = 3;
                ageMax.style.zIndex = 4;
            }
            
            // Update active filters display
            displayActiveFilters();
        }
        
        // Initialize and listen for changes
        updateSlider();
        ageMin.addEventListener('input', updateSlider);
        ageMax.addEventListener('input', updateSlider);
        ageMin.addEventListener('change', updateSlider);
        ageMax.addEventListener('change', updateSlider);
    }

            // Auto-update filters when select changes
            const filterSelects = ['locationFilter', 'distanceFilter', 'interestFilter', 'lookingForFilter', 'educationFilter', 'sortFilter', 'heightFilter', 'bodyTypeFilter', 'religionFilter', 'ethnicityFilter'];
            filterSelects.forEach(selectId => {
                const select = document.getElementById(selectId);
                if (select) {
                    select.addEventListener('change', () => {
                        displayActiveFilters();
                        applyFilters();
                    });
                }
            });

            const verifiedCheckbox = document.getElementById('verifiedOnly');
            if (verifiedCheckbox) {
                verifiedCheckbox.addEventListener('change', () => {
                    displayActiveFilters();
                    applyFilters();
                });
            }
            
            // Search functionality
            const searchInput = document.getElementById('searchInput');
            const searchButton = document.getElementById('searchButton');
            if (searchInput) {
                const debouncedSearch = debounce(() => {
                    performSearch(searchInput.value);
                }, APP_CONSTANTS.DEBOUNCE_DELAY);
                
                searchInput.addEventListener('input', debouncedSearch);
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        performSearch(searchInput.value);
                    }
                });
            }
            if (searchButton) {
                searchButton.addEventListener('click', () => {
                    const searchInput = document.getElementById('searchInput');
                    if (searchInput) {
                        performSearch(searchInput.value);
                    }
                });
            }
            
            // Initialize page
            loadProfiles();
            updateProfileCount(profiles.length);
            displayActiveFilters();
        });


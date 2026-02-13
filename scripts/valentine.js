// ===== State Management =====
let currentScreen = 1;
const totalScreens = 6;
const correctOrderId = '130307';
let isUnlocked = false;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateProgressIndicator();
    loadProgressFromStorage();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Form validation
    const validationForm = document.getElementById('validation-form');
    if (validationForm) {
        validationForm.addEventListener('submit', handleValidation);
    }

    // Order ID input
    const orderInput = document.getElementById('order-id');
    if (orderInput) {
        orderInput.addEventListener('input', clearValidationMessage);
    }

    // Progress dots
    const progressDots = document.querySelectorAll('.progress-dot');
    progressDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            if (isUnlocked) {
                const screenNumber = parseInt(e.target.dataset.screen);
                goToScreen(screenNumber);
            }
        });
    });
}

// ===== Order ID Validation =====
function handleValidation(e) {
    e.preventDefault();
    
    const orderInput = document.getElementById('order-id');
    const messageEl = document.getElementById('validation-message');
    const inputValue = orderInput.value.trim();

    // Clear previous message
    messageEl.textContent = '';
    messageEl.classList.remove('error', 'success');

    // Validate
    if (!inputValue) {
        showValidationMessage('Please enter an order ID', 'error');
        return;
    }

    if (inputValue === correctOrderId) {
        showValidationMessage('Access granted! Welcome!', 'success');
        isUnlocked = true;
        
        // Delay navigation to show success message
        setTimeout(() => {
            nextScreen();
            saveProgressToStorage();
        }, 1000);
    } else {
        showValidationMessage('Incorrect order ID. Please try again.', 'error');
        orderInput.value = '';
        orderInput.focus();
    }
}

function showValidationMessage(message, type) {
    const messageEl = document.getElementById('validation-message');
    messageEl.textContent = message;
    messageEl.classList.add(type);
}

function clearValidationMessage() {
    const messageEl = document.getElementById('validation-message');
    messageEl.textContent = '';
    messageEl.classList.remove('error', 'success');
}

// ===== Screen Navigation =====
function nextScreen() {
    if (currentScreen < totalScreens) {
        goToScreen(currentScreen + 1);
    }
}

function previousScreen() {
    if (currentScreen > 1) {
        // If we're going back from screen 2 to screen 1, lock it again
        if (currentScreen === 2) {
            isUnlocked = false;
            document.getElementById('order-id').value = '';
            document.getElementById('order-id').focus();
        }
        goToScreen(currentScreen - 1);
    }
}

function goToScreen(screenNumber) {
    // Validate screen number
    if (screenNumber < 1 || screenNumber > totalScreens) {
        return;
    }

    // Lock progression if not unlocked (except going back)
    if (screenNumber > 1 && !isUnlocked) {
        return;
    }

    // Hide current screen
    const currentScreenEl = document.getElementById(`screen-${currentScreen}`);
    if (currentScreenEl) {
        currentScreenEl.classList.remove('active');
    }

    // Update current screen
    currentScreen = screenNumber;

    // Show new screen
    const newScreenEl = document.getElementById(`screen-${currentScreen}`);
    if (newScreenEl) {
        newScreenEl.classList.add('active');
    }

    // Update progress indicator
    updateProgressIndicator();

    // Save progress
    saveProgressToStorage();

    // Special animations for specific screens
    if (screenNumber === 5) {
        setTimeout(() => {
            triggerCurtainAnimation();
        }, 300);
    }
}

// ===== Curtain Animation =====
function triggerCurtainAnimation() {
    const curtainContainer = document.querySelector('.curtain-container');
    if (curtainContainer) {
        curtainContainer.classList.add('curtain-open');
    }
}

// ===== Progress Indicator =====
function updateProgressIndicator() {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index + 1 === currentScreen) {
            dot.classList.add('active');
        }
    });
}

// ===== Reset Experience =====
function resetExperience() {
    currentScreen = 1;
    isUnlocked = false;
    
    // Hide all screens
    for (let i = 1; i <= totalScreens; i++) {
        const screen = document.getElementById(`screen-${i}`);
        if (screen) {
            screen.classList.remove('active');
        }
    }

    // Show screen 1
    const screen1 = document.getElementById('screen-1');
    if (screen1) {
        screen1.classList.add('active');
    }

    // Clear form
    const orderInput = document.getElementById('order-id');
    if (orderInput) {
        orderInput.value = '';
        orderInput.focus();
    }

    // Clear validation message
    const messageEl = document.getElementById('validation-message');
    if (messageEl) {
        messageEl.textContent = '';
        messageEl.classList.remove('error', 'success');
    }

    // Reset curtain
    const curtainContainer = document.querySelector('.curtain-container');
    if (curtainContainer) {
        curtainContainer.classList.remove('curtain-open');
    }

    // Reset video
    const video = document.getElementById('surprise-video');
    if (video) {
        video.currentTime = 0;
    }

    // Update progress
    updateProgressIndicator();

    // Clear storage
    clearProgressFromStorage();
}

// ===== Local Storage =====
function saveProgressToStorage() {
    const progress = {
        currentScreen: currentScreen,
        isUnlocked: isUnlocked,
        timestamp: new Date().getTime()
    };
    localStorage.setItem('valentineProgress', JSON.stringify(progress));
}

function loadProgressFromStorage() {
    const stored = localStorage.getItem('valentineProgress');
    if (stored) {
        try {
            const progress = JSON.parse(stored);
            // Only restore if within the last session (24 hours)
            const now = new Date().getTime();
            const dayInMs = 24 * 60 * 60 * 1000;
            
            if (now - progress.timestamp < dayInMs) {
                currentScreen = progress.currentScreen;
                isUnlocked = progress.isUnlocked;
                
                // Navigate to saved screen
                const screenEl = document.getElementById(`screen-${currentScreen}`);
                if (screenEl) {
                    screenEl.classList.add('active');
                }
                
                updateProgressIndicator();
            }
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }
}

function clearProgressFromStorage() {
    localStorage.removeItem('valentineProgress');
}

// ===== Error Handling =====
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') {
        console.warn('Media failed to load:', e.target.src);
    }
}, true);

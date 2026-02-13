const API_BASE_URL = 'https://try-1-2nos.onrender.com/'; // Update this with actual backend URL

let yesButton = document.getElementById('yesButton');
let noButton = document.getElementById('noButton');
let questionContainer = document.getElementById('questionContainer');
let fullscreenYes = document.getElementById('fullscreenYes');

let clickCount = 0;
let yesButtonSize = 1;
const noTexts = [
    'No ❤️',
    'Are you sure? 😢',
    'Absolutely sure? 💔',
    'Think again... 🥺',
    'Last chance! 😭',
    'Please? 🥹',
    'Don\'t break my heart 💘',
    'I\'ll be sad... 😔',
    'Pretty please? 🙏',
    'Okay but why? 😕',
    'This hurts... 💔',
    'One more time? 🌹'
];

// Get ID from URL
const urlParams = new URLSearchParams(window.location.search);
const valentineId = urlParams.get('id');

yesButton.addEventListener('click', async function() {
    if (valentineId) {
        // Check if content exists
        try {
            const response = await fetch(`${API_BASE_URL}/api/valentine/${valentineId}`);
            const data = await response.json();
            
            if (data.message || (data.images && data.images.length > 0)) {
                window.location.href = `content.html?id=${valentineId}`;
            } else {
                showFullscreenYes();
                setTimeout(() => {
                    window.location.href = `content.html?id=${valentineId}`;
                }, 1500);
            }
        } catch (error) {
            showFullscreenYes();
            setTimeout(() => {
                window.location.href = `content.html?id=${valentineId}`;
            }, 1500);
        }
    } else {
        showFullscreenYes();
        setTimeout(() => {
            window.location.href = 'content.html';
        }, 1500);
    }
});

noButton.addEventListener('click', function() {
    clickCount++;
    
    // Increase Yes button size
    yesButtonSize += 0.2;
    yesButton.style.transform = `scale(${yesButtonSize})`;
    yesButton.style.transition = 'all 0.3s ease';
    
    // Change No button text
    if (clickCount <= noTexts.length) {
        noButton.textContent = noTexts[clickCount - 1];
    }
    
    // Make Yes button take over screen
    if (yesButtonSize >= 2.5) {
        yesButton.style.width = '100vw';
        yesButton.style.height = '100vh';
        yesButton.style.position = 'fixed';
        yesButton.style.top = '0';
        yesButton.style.left = '0';
        yesButton.style.borderRadius = '0';
        yesButton.style.zIndex = '999';
        yesButton.style.fontSize = '4rem';
        noButton.style.opacity = '0';
        noButton.style.pointerEvents = 'none';
        questionContainer.style.opacity = '0';
    }
});

function showFullscreenYes() {
    questionContainer.classList.add('d-none');
    fullscreenYes.classList.remove('d-none');
}
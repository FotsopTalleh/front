const API_BASE_URL = 'https://try-1-2nos.onrender.com/'; // Update this with actual backend URL

document.addEventListener('DOMContentLoaded', async function() {
    const urlParams = new URLSearchParams(window.location.search);
    const valentineId = urlParams.get('id');
    const contentContainer = document.getElementById('contentContainer');
    
    if (!valentineId) {
        showEmptyState(contentContainer);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/valentine/${valentineId}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch Valentine');
        }
        
        const data = await response.json();
        
        if (!data.message && (!data.images || data.images.length === 0)) {
            showEmptyState(contentContainer);
        } else {
            showContent(contentContainer, data);
        }
        
    } catch (error) {
        showEmptyState(contentContainer);
        console.error(error);
    }
});

function showContent(container, data) {
    let html = '';
    
    if (data.message) {
        html += `
            <div class="message-container">
                <div class="message-text">${data.message.replace(/\n/g, '<br>')}</div>
            </div>
        `;
    }
    
    if (data.images && data.images.length > 0) {
        html += `<div class="images-grid">`;
        
        data.images.forEach(imageUrl => {
            html += `
                <div class="image-item">
                    <img src="${API_BASE_URL}${imageUrl}" alt="Valentine memory" class="valentine-image">
                </div>
            `;
        });
        
        html += `</div>`;
    }
    
    container.innerHTML = html;
}

function showEmptyState(container) {
    container.innerHTML = `
        <div class="cute-fallback">
            <h1>💝</h1>
            <h2>You said YES!</h2>
            <div class="hug-animation">
                <span class="display-4">🤗</span>
                <span class="display-4">❤️</span>
                <span class="display-4">💖</span>
            </div>
            <p class="mt-4 lead">Sending you a big Valentine's hug!</p>
            <p class="text-muted">This is a special moment, just for you.</p>
        </div>
    `;
}
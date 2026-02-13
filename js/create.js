const API_BASE_URL = 'https://try-1-2nos.onrender.com/'; // Update this with actual backend URL

document.getElementById('createForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const message = document.getElementById('message').value;
    const imageFiles = document.getElementById('images').files;
    
    const formData = new FormData();
    if (message) formData.append('message', message);
    
    for (let i = 0; i < imageFiles.length; i++) {
        formData.append('images', imageFiles[i]);
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/create`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Failed to create Valentine');
        }
        
        const data = await response.json();
        const shareUrl = `${window.location.origin}/valentine.html?id=${data.id}`;
        
        document.getElementById('shareUrl').value = shareUrl;
        document.getElementById('resultSection').classList.remove('d-none');
        
    } catch (error) {
        alert('Error creating Valentine. Please try again.');
        console.error(error);
    }
});

// Image preview functionality
document.getElementById('images').addEventListener('change', function(e) {
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.innerHTML = '';
    
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'preview-image';
                previewContainer.appendChild(img);
            };
            
            reader.readAsDataURL(file);
        }
    });
});

function copyUrl() {
    const urlInput = document.getElementById('shareUrl');
    urlInput.select();
    document.execCommand('copy');
    
    const copyBtn = document.querySelector('.btn-outline-secondary');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
    }, 2000);
}
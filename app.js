// Get form and container elements
const memeForm = document.getElementById('meme-form');
const memesContainer = document.getElementById('memes-container');

// Handle form submission
memeForm.addEventListener('submit', function(e) {
    // Prevent default form submission behavior (page refresh)
    e.preventDefault();
    
    // Get form values
    const imageUrl = document.getElementById('image-url').value;
    const topText = document.getElementById('top-text').value;
    const bottomText = document.getElementById('bottom-text').value;
    
    // Create meme
    createMeme(imageUrl, topText, bottomText);
    
    // Clear form inputs
    memeForm.reset();
});

// Function to create a meme
function createMeme(imageUrl, topText, bottomText) {
    // Create meme container div
    const memeDiv = document.createElement('div');
    memeDiv.classList.add('meme');
    
    // Create meme wrapper (for positioning text over image)
    const memeWrapper = document.createElement('div');
    memeWrapper.classList.add('meme-wrapper');
    
    // Create image element
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'Meme image';
    
    // Handle image load error
    img.onerror = function() {
        alert('Failed to load image. Please check the URL and try again.');
        memeDiv.remove();
    };
    
    // Create top text div
    const topTextDiv = document.createElement('div');
    topTextDiv.classList.add('meme-text', 'top');
    topTextDiv.textContent = topText;
    
    // Create bottom text div
    const bottomTextDiv = document.createElement('div');
    bottomTextDiv.classList.add('meme-text', 'bottom');
    bottomTextDiv.textContent = bottomText;
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = 'Delete Meme';
    
    // Add event listener to delete button
    deleteBtn.addEventListener('click', function(e) {
        // Navigate from button to the meme div and remove it
        e.target.closest('.meme').remove();
    });
    
    // Assemble the meme
    memeWrapper.appendChild(img);
    memeWrapper.appendChild(topTextDiv);
    memeWrapper.appendChild(bottomTextDiv);
    
    memeDiv.appendChild(memeWrapper);
    memeDiv.appendChild(deleteBtn);
    
    // Add meme to container
    memesContainer.appendChild(memeDiv);
}

document.addEventListener('DOMContentLoaded', () => {
    //State objects to store form data
    let portfolioData = { name: '', bio: '', services: '', social: '', theme: 'light' };

    //Get Form input elements
    const nameInput = document.getElementById('name');
    const bioInput = document.getElementById('bio');
    const servicesInput = document.getElementById('services');
    const socialInput = document.getElementById('social');
    const themeSelect = document.getElementById('theme');

    //Function to generate HTML file content 
    function generatePortfoilioHtml() {
        const htmlContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${portfolioData.name || 'My Portfolio'}</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    background: ${document.body.classList.contains('dark-theme') ? '#1a1a1a' : '#ffffff'};
                    color: ${document.body.classList.contains('dark-theme') ? '#ffffff' : '#333333'};
                    margin: 0;
                    padding: 20px;
                    text-align: center;
                }
                h1 {font-size: 28px; margin-bottom: 10px; }
                p {font-size: 16px; max-width: 500px; margin: 0; auto 20px; }
                ul {list-style: none; padding: 0; display: flex; justify-content: center; gap:1 10px; flex-wrap: wrap; }
                li {background: ${document.body.classList.contains('dark-theme') ? '#4dabf7' : '#007bff'};
                    color: white; padding: 5px 10px; border-raduis: 15px; }
                a { color: ${document.body.classList.contains('dark-theme') ? '#4dabf7' : '#007bff'};
                    text-decoration: none; }
                    img {width: 150px; height: 150px; object-fit: cover; margin: 20px auto; display: block; }
            </style>
        </head>
        <body>
            <h1>${portfolioData.name || 'Your Name'}</h1>
            <p>${portfolioData.bio || 'Your bio goes here...'}</p>
            <ul>
                ${portfolioData.services ? portfolioData.services.split(',').map(s => `<li>${s.trim()}</li>`).join('') : '<li>Service 1</li><li>Service 2</li>'}
            </ul>
            ${portfolioData.social ? `<a href="${portfolioData.social}">Social Link</a>` : '<a href="#">Social Link</a>'}
            <img src="${portfolioData.image || 'https://via.placeholder.com/150'}" alt="Profile Image">
        </body>
        </html>
        `;
        return htmlContent;
    }

    //Function to download HTML file
    function downloadPortfolio() {
        const htmlContent = generatePortfolioHTML();
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'portfolio.html';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    //Function to update preview with animation 
    function updatePreview() {
        const preview = document.getElementById('preview');
        preview.classList.remove('loaded');
        setTimeout(() => {
            const previewName = document.getElementById('previewName');
            const previewBio = document.getElementById('previewBio');
            const previewServices = document.getElementById('previewServices');
            const previewSocial = document.getElementById('previewSocial');
            previewName.textContent = portfolioData.name || 'Your Name';
            previewBio.textContent = portfolioData.bio || 'Your bio goes here...';
            if (portfolioData.services) {
                const servicesArray = portfolioData.services.split(',').map(s => s.trim());
                previewServices.innerHTML = servicesArray.map(s => `<li>${s}</li>`).join('');
            } else {
                previewServices.innerHTML = '<li>Service 1</li><li>Service 2</li>';
            }
            previewSocial.innerHTML = portfolioData.social ? `<a href="${portfolioData.social}">Social Link</a>` : '<a href="#">Social Link</a>';
            preview.classList.add('loaded');
        }, 0);
    }

    // Function to show error messages with animation
    function showError(inputId, message) {
        const input = document.getElementById(inputId);
        let errorDiv = input.nextElementSibling;
        if (!errorDiv || !errorDiv.classList.contains('error')) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'error';
            input.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
        errorDiv.classList.add('active');
    }

    // Function to clear error messages
    function clearError(inputId) {
        const input = document.getElementById(inputId);
        const errorDiv = input.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('error')) {
            errorDiv.classList.remove('active');
            setTimeout(() => { errorDiv.textContent = ''; }, 300);
        }
    }

    //localStorage functions
    function saveToLocalStorage() {
        localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
    }

    function loadFromLocalStorage() {
        const saved = localStorage.getItem('portfolioData');
        if (saved) {
            portfolioData = {...portfolioData, ...JSON.parse(saved) };
            nameInput.value = portfolioData.name || '';
           bioInput.value = portfolioData.bio || '';
           servicesInput.value = portfolioData.services || '';
            socialInput.value = portfolioData.social || '';
            themeSelect.value = portfolioData.theme || 'light';

            if (portfolioData.theme === 'dark') {
                document.body.classList.add('dark-theme');
            }
            updatePreview();
            
        }
    }

    //Load saved data
    loadFromLocalStorage();

    // Add input event listeners
    nameInput.addEventListener('input', () => {
        portfolioData.name = nameInput.value;
        updatePreview();
        saveToLocalStorage();
    });

    bioInput.addEventListener('input', () => {
        portfolioData.bio = bioInput.value;
        updatePreview();
        saveToLocalStorage();
    });

    servicesInput.addEventListener('input', () => {
        portfolioData.services = servicesInput.value;
        updatePreview();
        saveToLocalStorage();
    });

    socialInput.addEventListener('input', () => {
        portfolioData.social = socialInput.value;
        updatePreview();
        saveToLocalStorage();
    });    
    
    //Theme Change Listener
    themeSelect.addEventListener('change', () => {
        if (themeSelect.value === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
        portfolioData.theme = themeSelect.value;
        saveToLocalStorage();
        updatePreview();
    });

    //Validation on blur
    nameInput.addEventListener('blur', () => {
        if (!portfolioData.name.trim()) {
            showError('name', 'Name is required');
        } else {
            clearError('name');
        }
    });

    bioInput.addEventListener('blur', () => {
        if (!portfolioData.bio.trim()) {
            showError('bio', 'Bio is required');
        } else {
            clearError('bio');
        }
    });

    // Download button listener
    document.getElementById('downloadBtn').addEventListener('click', downloadPortfolio);

    // Initialize preview
    updatePreview();
});
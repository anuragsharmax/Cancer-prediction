document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('uploadForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingText = document.getElementById('loadingText');

    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop immediate submission
            
            // Show overlay
            loadingOverlay.style.display = 'flex';
            
            // Simulate AI Processing states
            setTimeout(() => { loadingText.innerText = "Extracting image features..."; }, 1000);
            setTimeout(() => { loadingText.innerText = "Running CNN classification models..."; }, 2500);
            setTimeout(() => { loadingText.innerText = "Calculating confidence intervals..."; }, 4000);
            
            // Actually submit the form after 5 seconds
            setTimeout(() => {
                uploadForm.submit();
            }, 5000);
        });
    }
});
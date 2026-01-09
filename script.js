// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    const payNowBtn = document.getElementById('payNowBtn');
    const closeNoticeBtn = document.getElementById('closeNoticeBtn');
    const modalOverlay = document.getElementById('modalOverlay');

    // Function to show the notice
    payNowBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'flex';
    });

    // Function to hide the notice when OK is clicked
    closeNoticeBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    // Optional: Close notice if clicking outside the box
    window.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });
});
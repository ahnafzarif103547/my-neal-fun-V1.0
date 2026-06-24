// script.js
document.addEventListener('DOMContentLoaded', () => {
    const countSpan = document.getElementById('waterCount');
    let count = parseInt(localStorage.getItem('nealWater')) || 0;
    countSpan.textContent = count;

    document.addEventListener('click', function(e) {
        // বাটন বা লিংকে ক্লিক করলে কাউন্ট না বাড়ে
        if (e.target.closest('button') || e.target.closest('a')) {
            return;
        }
        count++;
        countSpan.textContent = count;
        localStorage.setItem('nealWater', count);
        
        // অ্যানিমেশন
        countSpan.style.transform = 'scale(1.3)';
        setTimeout(() => countSpan.style.transform = 'scale(1)', 150);
    });
});
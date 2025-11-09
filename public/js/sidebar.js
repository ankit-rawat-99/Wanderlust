document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    hamburgerBtn.addEventListener('click', function () {
        sidebar.style.width = '250px';
        overlay.style.display = 'block';
    });

    closeBtn.addEventListener('click', function () {
        sidebar.style.width = '0';
        overlay.style.display = 'none';
    });

    overlay.addEventListener('click', function () {
        sidebar.style.width = '0';
        overlay.style.display = 'none';
    });
});


    const toggleButton = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav ul');

    toggleButton.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        toggleButton.classList.toggle('open'); 
    });

    document.querySelectorAll('.nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            toggleButton.classList.remove('open');
        });
    });


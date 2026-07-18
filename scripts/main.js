document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, idx) => {
                if (navMenu.classList.contains('open')) {
                    if (idx === 0) span.style.transform = 'rotate(45deg) translate(6px, 6px)';
                    if (idx === 1) span.style.opacity = '0';
                    if (idx === 2) span.style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }

    const typingHeader = document.getElementById('typingHeader');
    if (typingHeader) {
        const textStr = "Chidiebere David Ezeh";
        typingHeader.innerHTML = '';
        let index = 0;
        
        function appendCharacter() {
            if (index < textStr.length) {
                typingHeader.innerHTML += textStr.charAt(index);
                index++;
                setTimeout(appendCharacter, 100);
            } else {
                typingHeader.innerHTML = `Chidiebere David Ezeh<span style="color:#D4AF37; display:inline;">.</span>`;
            }
        }
        setTimeout(appendCharacter, 500);
    }

    const skillFills = document.querySelectorAll('.skill-progress-fill');
    if (skillFills.length > 0) {
        const triggerskillAnimation = () => {
            skillFills.forEach(fill => {
                const targetPercentage = fill.getAttribute('data-progress');
                fill.style.width = targetPercentage;
            });
        };
        setTimeout(triggerskillAnimation, 400);
    }
});
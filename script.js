function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    
    // Colores aleatorios
    const colors = ['#ff69b4', '#ffd700', '#00ced1', '#ffffff', '#adff2f'];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Posición inicial
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-20px";
    
    document.body.appendChild(confetti);

    // Animación manual para asegurar que funcione
    const fallDuration = Math.random() * 3000 + 2000;
    
    confetti.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: fallDuration,
        easing: 'linear'
    }).onfinish = () => confetti.remove();
}

// Empezar a tirar confeti
setInterval(createConfetti, 100);
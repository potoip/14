window.addEventListener('click', () => {
    const audio = document.getElementById('bgMusic');
    audio.play();
    audio.volume = 0.1;
}, { once: true })
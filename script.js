document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('audio');
    const playPauseBtn = document.getElementById('play-pause');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const playlistItems = document.querySelectorAll('#playlist li');
    const images = document.querySelectorAll('.gallery-grid img');
    const bukaBtn = document.getElementById('buka-btn');
    const modal = document.getElementById('letter-modal');
    const closeBtn = document.querySelector('.close');

    let currentSongIndex = 0;

    // Load first song and autoplay
    loadSong(currentSongIndex);
    audio.play().catch(error => {
        console.log('Autoplay prevented by browser:', error);
    });

    // Update play/pause button text
    function updatePlayPauseBtn() {
        if (audio.paused) {
            playPauseBtn.textContent = 'Putar';
        } else {
            playPauseBtn.textContent = 'Pause';
        }
    }

    // Load song
    function loadSong(index) {
        const songSrc = playlistItems[index].getAttribute('data-src');
        audio.src = songSrc;
        playlistItems.forEach(item => item.classList.remove('active'));
        playlistItems[index].classList.add('active');
        updatePlayPauseBtn();
    }

    // Play/Pause
    playPauseBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
        updatePlayPauseBtn();
    });

    // Previous song
    prevBtn.addEventListener('click', function() {
        currentSongIndex = (currentSongIndex - 1 + playlistItems.length) % playlistItems.length;
        loadSong(currentSongIndex);
        audio.play();
    });

    // Next song
    nextBtn.addEventListener('click', function() {
        currentSongIndex = (currentSongIndex + 1) % playlistItems.length;
        loadSong(currentSongIndex);
        audio.play();
    });

    // Playlist click
    playlistItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            audio.play();
        });
    });

    // Auto next on song end
    audio.addEventListener('ended', function() {
        currentSongIndex = (currentSongIndex + 1) % playlistItems.length;
        loadSong(currentSongIndex);
        audio.play();
    });

    // Photo click to change background
    images.forEach(img => {
        img.addEventListener('click', function() {
            const imgSrc = this.src;
            const bgImage = document.getElementById('bg-image');
            bgImage.style.backgroundImage = `url(${imgSrc})`;
        });
    });

    // Modal functionality
    bukaBtn.addEventListener('click', function() {
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.isShuffled = false;
        this.isRepeating = false;
        this.isAutoplay = false;
        this.isMuted = false;
        this.volume = 0.7;
        this.originalPlaylist = [];
        this.currentPlaylist = [];
        this.visualizerEnabled = false;

        this.initializeElements();
        this.setupEventListeners();
        this.loadPlaylist();
        this.updatePlayer();
    }

    initializeElements() {
        // [Keep all your existing initializeElements code...]
        // Player elements
        this.songTitle = document.getElementById('songTitle');
        this.songArtist = document.getElementById('songArtist');
        this.songAlbum = document.getElementById('songAlbum');
        this.albumArt = document.getElementById('albumArt');
        this.vinylRecord = document.getElementById('vinylRecord');

        // Controls
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.repeatBtn = document.getElementById('repeatBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.volumeIcon = document.getElementById('volumeIcon');

        // Progress
        this.currentTimeEl = document.getElementById('currentTime');
        this.durationEl = document.getElementById('duration');
        this.progress = document.getElementById('progress');
        this.progressBar = document.getElementById('progressBar');
        this.progressHandle = document.getElementById('progressHandle');

        // Volume
        this.volumeLevel = document.getElementById('volumeLevel');
        this.volumeBar = document.getElementById('volumeBar');
        this.volumeHandle = document.getElementById('volumeHandle');

        // Playlist
        this.playlist = document.getElementById('playlist');
        this.totalSongs = document.getElementById('totalSongs');
        this.totalDuration = document.getElementById('totalDuration');

        // Features
        this.lyricsBtn = document.getElementById('lyricsBtn');
        this.queueBtn = document.getElementById('queueBtn');
        this.favoriteBtn = document.getElementById('favoriteBtn');
        this.autoplayToggle = document.getElementById('autoplayToggle');
        this.clearQueueBtn = document.getElementById('clearQueueBtn');

        // Modals
        this.lyricsModal = document.getElementById('lyricsModal');
        this.queueModal = document.getElementById('queueModal');
        this.lyricsContent = document.getElementById('lyricsContent');
        this.queueContent = document.getElementById('queueContent');

        // Visualizer
        this.visualizer = document.getElementById('visualizer');
        this.visualizerToggle = document.getElementById('visualizerToggle');

        // Theme
        this.themeToggle = document.getElementById('themeToggle');

        // Toast
        this.toast = document.getElementById('toast');
    }

    setupEventListeners() {
        // [Keep all your existing setupEventListeners code...]
        // Audio events
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
        this.audio.addEventListener('canplay', () => this.handleCanPlay());
        this.audio.addEventListener('error', (e) => this.handleAudioError(e));

        // Control buttons
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.prevBtn.addEventListener('click', () => this.previousSong());
        this.nextBtn.addEventListener('click', () => this.nextSong());
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        this.muteBtn.addEventListener('click', () => this.toggleMute());

        // Progress bar
        this.progressBar.addEventListener('click', (e) => this.seek(e));
        this.progressBar.addEventListener('mousedown', () => this.startSeeking());
        document.addEventListener('mouseup', () => this.stopSeeking());
        document.addEventListener('mousemove', (e) => this.handleSeeking(e));

        // Volume control
        this.volumeBar.addEventListener('click', (e) => this.setVolume(e));
        this.volumeBar.addEventListener('mousedown', () => this.startVolumeDrag());
        document.addEventListener('mouseup', () => this.stopVolumeDrag());
        document.addEventListener('mousemove', (e) => this.handleVolumeDrag(e));

        // Feature buttons
        this.lyricsBtn.addEventListener('click', () => this.showLyrics());
        this.queueBtn.addEventListener('click', () => this.showQueue());
        this.favoriteBtn.addEventListener('click', () => this.toggleFavorite());
        this.autoplayToggle.addEventListener('click', () => this.toggleAutoplay());
        this.clearQueueBtn.addEventListener('click', () => this.clearQueue());

        // Modal close buttons
        document.getElementById('closeLyrics').addEventListener('click', () => this.hideLyrics());
        document.getElementById('closeQueue').addEventListener('click', () => this.hideQueue());

        // Visualizer toggle
        this.visualizerToggle.addEventListener('click', () => this.toggleVisualizer());

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Close modals on background click
        this.lyricsModal.addEventListener('click', (e) => {
            if (e.target === this.lyricsModal) this.hideLyrics();
        });
        this.queueModal.addEventListener('click', (e) => {
            if (e.target === this.queueModal) this.hideQueue();
        });
    }

    loadPlaylist() {
        // Using local audio files - UPDATE THESE PATHS TO MATCH YOUR FILES
        this.originalPlaylist = [
            {
                title: "Electronic Dreams",
                artist: "Digital Waves",
                album: "Synth Collection",
                year: "2023",
                duration: "1:42",
                src: "audio/song1.mp3", // Change to your actual file name
                artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                lyrics: "Floating through digital landscapes\nWhere the beats never fade\nIn this electronic paradise\nWe find our rhythm and rhyme"
            },
            {
                title: "Acoustic Morning",
                artist: "Natural Sounds",
                album: "Peaceful Moments", 
                year: "2023",
                duration: "1:42",
                src: "audio/song.mp3", // Change to your actual file name
                artwork: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                lyrics: "Morning light through the window\nSoft guitar strings gently play\nIn this quiet peaceful moment\nAll my worries fade away"
            },
            {
                title: "Urban Rhythm",
                artist: "City Beats",
                album: "Metropolitan",
                year: "2023",
                duration: "1:42",
                src: "audio/song.mp3", // Change to your actual file name
                artwork: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                lyrics: "City lights and busy streets\nDrum beats matching heartbeats\nIn this urban symphony\nWe find our energy"
            },
            {
                title: "Jazz Night",
                artist: "Smooth Operators", 
                album: "Midnight Sessions",
                year: "2023",
                duration: "1:42",
                src: "audio/song1.mp3", // Change to your actual file name
                artwork: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                lyrics: "Saxophone in the midnight air\nSmooth rhythms everywhere\nIn this jazz-filled night\nEverything feels so right"
            }
        ];

        this.currentPlaylist = [...this.originalPlaylist];
        this.renderPlaylist();
        this.updatePlaylistStats();
    }

    // [Keep all your other methods exactly as they were...]
    renderPlaylist() {
        this.playlist.innerHTML = '';
        
        this.currentPlaylist.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = `playlist-item ${index === this.currentSongIndex ? 'playing' : ''}`;
            item.innerHTML = `
                <img src="${song.artwork}" alt="${song.title}" class="item-artwork">
                <div class="item-info">
                    <div class="item-title">${song.title}</div>
                    <div class="item-artist">${song.artist}</div>
                </div>
                <div class="item-duration">${song.duration}</div>
            `;
            
            item.addEventListener('click', () => {
                this.playSong(index);
            });
            
            this.playlist.appendChild(item);
        });
    }

    playSong(index) {
        this.currentSongIndex = index;
        const song = this.currentPlaylist[this.currentSongIndex];
        
        this.showToast('Loading song...', 'info');
        
        this.audio.src = song.src;
        this.updatePlayer();
        
        if (this.isPlaying) {
            this.audio.play().catch(error => {
                console.error('Error playing audio:', error);
                this.handlePlayError(error);
            });
        }
        
        this.renderPlaylist();
    }

    togglePlayPause() {
        if (this.audio.src === '') {
            this.playSong(0);
            this.play();
        } else if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.audio.src === '') {
            this.playSong(0);
        }
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.playPauseBtn.classList.add('playing');
            this.vinylRecord.classList.add('playing');
            this.updateVisualizer();
            this.showToast('Now playing: ' + this.currentPlaylist[this.currentSongIndex].title);
        }).catch(error => {
            console.error('Error playing audio:', error);
            this.handlePlayError(error);
        });
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playPauseBtn.classList.remove('playing');
        this.vinylRecord.classList.remove('playing');
        this.stopVisualizer();
        this.showToast('Playback paused');
    }

    handlePlayError(error) {
        let errorMessage = 'Error playing audio. ';
        
        if (error.name === 'NotAllowedError') {
            errorMessage += 'Please click anywhere on the page first to enable audio.';
        } else if (error.name === 'NotSupportedError') {
            errorMessage += 'Audio format not supported. Try using MP3 files.';
        } else if (error.name === 'NetworkError') {
            errorMessage += 'File not found. Check if audio files exist in audio/ folder.';
        } else {
            errorMessage += 'Please check your audio files.';
        }
        
        this.showToast(errorMessage, 'error');
        console.error('Audio error details:', error);
    }

    handleAudioError(e) {
        console.error('Audio element error:', e);
        this.showToast('Failed to load audio file. Check browser console for details.', 'error');
    }

    previousSong() {
        this.currentSongIndex = this.currentSongIndex > 0 ? this.currentSongIndex - 1 : this.currentPlaylist.length - 1;
        this.playSong(this.currentSongIndex);
        this.showToast('Previous song: ' + this.currentPlaylist[this.currentSongIndex].title);
    }

    nextSong() {
        this.currentSongIndex = this.currentSongIndex < this.currentPlaylist.length - 1 ? this.currentSongIndex + 1 : 0;
        this.playSong(this.currentSongIndex);
        this.showToast('Next song: ' + this.currentPlaylist[this.currentSongIndex].title);
    }

    handleSongEnd() {
        if (this.isRepeating) {
            this.audio.currentTime = 0;
            this.audio.play();
            this.showToast('Repeating song');
        } else if (this.isAutoplay || this.currentSongIndex < this.currentPlaylist.length - 1) {
            this.nextSong();
        } else {
            this.pause();
            this.audio.currentTime = 0;
            this.showToast('Playback finished');
        }
    }

    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        this.shuffleBtn.classList.toggle('active', this.isShuffled);
        
        if (this.isShuffled) {
            this.shufflePlaylist();
            this.showToast('Shuffle enabled');
        } else {
            this.currentPlaylist = [...this.originalPlaylist];
            this.renderPlaylist();
            this.showToast('Shuffle disabled');
        }
    }

    shufflePlaylist() {
        const currentSong = this.currentPlaylist[this.currentSongIndex];
        this.currentPlaylist = [...this.originalPlaylist]
            .filter(song => song !== currentSong)
            .sort(() => Math.random() - 0.5);
        this.currentPlaylist.unshift(currentSong);
        this.currentSongIndex = 0;
        this.renderPlaylist();
    }

    toggleRepeat() {
        this.isRepeating = !this.isRepeating;
        this.repeatBtn.classList.toggle('active', this.isRepeating);
        this.showToast(this.isRepeating ? 'Repeat enabled' : 'Repeat disabled');
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        this.audio.muted = this.isMuted;
        
        if (this.isMuted) {
            this.volumeIcon.className = 'fas fa-volume-mute';
            this.showToast('Muted');
        } else {
            this.updateVolumeIcon();
            this.showToast('Unmuted');
        }
    }

    updateVolumeIcon() {
        if (this.volume === 0) {
            this.volumeIcon.className = 'fas fa-volume-mute';
        } else if (this.volume < 0.5) {
            this.volumeIcon.className = 'fas fa-volume-down';
        } else {
            this.volumeIcon.className = 'fas fa-volume-up';
        }
    }

    setVolume(e) {
        const rect = this.volumeBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.volume = Math.max(0, Math.min(1, percent));
        this.updateVolumeDisplay();
    }

    updateVolumeDisplay() {
        this.volumeLevel.style.width = `${this.volume * 100}%`;
        this.audio.volume = this.volume;
        this.updateVolumeIcon();
    }

    startVolumeDrag() {
        this.isVolumeDragging = true;
    }

    stopVolumeDrag() {
        this.isVolumeDragging = false;
    }

    handleVolumeDrag(e) {
        if (this.isVolumeDragging) {
            this.setVolume(e);
        }
    }

    updateDuration() {
        const duration = this.audio.duration;
        if (duration && !isNaN(duration)) {
            this.durationEl.textContent = this.formatTime(duration);
        }
    }

    updateProgress() {
        const currentTime = this.audio.currentTime;
        const duration = this.audio.duration;
        
        if (duration && !isNaN(duration)) {
            const progressPercent = (currentTime / duration) * 100;
            this.progress.style.width = `${progressPercent}%`;
            this.progressHandle.style.left = `${progressPercent}%`;
        }
        
        this.currentTimeEl.textContent = this.formatTime(currentTime);
    }

    seek(e) {
        if (!this.isSeeking && this.audio.duration) {
            const rect = this.progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            this.audio.currentTime = percent * this.audio.duration;
        }
    }

    startSeeking() {
        this.isSeeking = true;
    }

    stopSeeking() {
        this.isSeeking = false;
    }

    handleSeeking(e) {
        if (this.isSeeking) {
            this.seek(e);
        }
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    updatePlayer() {
        const song = this.currentPlaylist[this.currentSongIndex];
        
        this.songTitle.textContent = song.title;
        this.songArtist.textContent = song.artist;
        this.songAlbum.textContent = song.album;
        this.albumArt.src = song.artwork;
        
        document.querySelector('.song-year').textContent = `• ${song.year}`;
    }

    updatePlaylistStats() {
        this.totalSongs.textContent = this.currentPlaylist.length;
        
        const totalMinutes = this.currentPlaylist.reduce((total, song) => {
            const [mins, secs] = song.duration.split(':').map(Number);
            return total + mins + secs / 60;
        }, 0);
        
        const hours = Math.floor(totalMinutes / 60);
        const minutes = Math.floor(totalMinutes % 60);
        
        if (hours > 0) {
            this.totalDuration.textContent = `${hours}h ${minutes}m`;
        } else {
            this.totalDuration.textContent = `${minutes}m`;
        }
    }

    toggleAutoplay() {
        this.isAutoplay = !this.isAutoplay;
        this.autoplayToggle.classList.toggle('active', this.isAutoplay);
        this.showToast(this.isAutoplay ? 'Autoplay enabled' : 'Autoplay disabled');
    }

    clearQueue() {
        this.currentPlaylist = [this.currentPlaylist[this.currentSongIndex]];
        this.renderPlaylist();
        this.updatePlaylistStats();
        this.showToast('Queue cleared');
    }

    showLyrics() {
        const song = this.currentPlaylist[this.currentSongIndex];
        this.lyricsContent.textContent = song.lyrics;
        this.lyricsModal.classList.add('active');
    }

    hideLyrics() {
        this.lyricsModal.classList.remove('active');
    }

    showQueue() {
        this.queueContent.innerHTML = '';
        
        this.currentPlaylist.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = `queue-item ${index === this.currentSongIndex ? 'playing' : ''}`;
            item.innerHTML = `
                <img src="${song.artwork}" alt="${song.title}" class="item-artwork">
                <div class="item-info">
                    <div class="item-title">${song.title}</div>
                    <div class="item-artist">${song.artist}</div>
                </div>
                <div class="item-duration">${song.duration}</div>
            `;
            
            this.queueContent.appendChild(item);
        });
        
        this.queueModal.classList.add('active');
    }

    hideQueue() {
        this.queueModal.classList.remove('active');
    }

    toggleFavorite() {
        this.favoriteBtn.classList.toggle('active');
        const isFavorite = this.favoriteBtn.classList.contains('active');
        
        if (isFavorite) {
            this.favoriteBtn.innerHTML = '<i class="fas fa-heart"></i><span>Favorite</span>';
            this.showToast('Added to favorites');
        } else {
            this.favoriteBtn.innerHTML = '<i class="far fa-heart"></i><span>Favorite</span>';
            this.showToast('Removed from favorites');
        }
    }

    toggleVisualizer() {
        this.visualizerEnabled = !this.visualizerEnabled;
        this.visualizer.classList.toggle('active', this.visualizerEnabled);
        this.visualizerToggle.classList.toggle('active', this.visualizerEnabled);
        
        if (this.visualizerEnabled && this.isPlaying) {
            this.updateVisualizer();
        } else {
            this.stopVisualizer();
        }
        
        this.showToast(this.visualizerEnabled ? 'Visualizer enabled' : 'Visualizer disabled');
    }

    updateVisualizer() {
        if (this.visualizerEnabled && this.isPlaying) {
            this.visualizerAnimation = requestAnimationFrame(() => this.updateVisualizer());
        }
    }

    stopVisualizer() {
        if (this.visualizerAnimation) {
            cancelAnimationFrame(this.visualizerAnimation);
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        
        const icon = this.themeToggle.querySelector('i');
        if (newTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }

        this.showToast(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`);
    }

    handleKeyboard(e) {
        switch (e.key) {
            case ' ':
                e.preventDefault();
                this.togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                if (this.audio.duration) {
                    this.audio.currentTime = Math.max(0, this.audio.currentTime - 10);
                }
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (this.audio.duration) {
                    this.audio.currentTime = Math.min(this.audio.duration, this.audio.currentTime + 10);
                }
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.volume = Math.min(1, this.volume + 0.1);
                this.updateVolumeDisplay();
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.volume = Math.max(0, this.volume - 0.1);
                this.updateVolumeDisplay();
                break;
            case 'm':
            case 'M':
                e.preventDefault();
                this.toggleMute();
                break;
            case 'f':
            case 'F':
                e.preventDefault();
                this.toggleFavorite();
                break;
            case 'l':
            case 'L':
                e.preventDefault();
                this.showLyrics();
                break;
        }
    }

    handleCanPlay() {
        this.showToast('Song loaded successfully', 'success');
    }

    showToast(message, type = 'info') {
        this.toast.textContent = message;
        this.toast.className = 'toast show';
        
        const typeColors = {
            'success': '#10b981',
            'error': '#ef4444',
            'warning': '#f59e0b',
            'info': '#6b7280'
        };
        
        this.toast.style.background = typeColors[type] || typeColors.info;

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize music player when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const musicPlayer = new MusicPlayer();
    
    // Set initial theme based on system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
        musicPlayer.themeToggle.querySelector('i').className = 'fas fa-sun';
    }
    
    // Enable audio with user interaction
    function enableAudio() {
        // Create a silent audio context to unlock audio
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const buffer = audioContext.createBuffer(1, 1, 22050);
            const source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(audioContext.destination);
            source.start();
        } catch (e) {
            console.log('Audio context creation failed:', e);
        }
        
        document.removeEventListener('click', enableAudio);
        document.removeEventListener('touchstart', enableAudio);
        musicPlayer.showToast('Audio enabled - Click play to start music', 'success');
    }
    
    document.addEventListener('click', enableAudio);
    document.addEventListener('touchstart', enableAudio);
});
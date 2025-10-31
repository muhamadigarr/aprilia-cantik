// JavaScript untuk website romantis dengan animasi bunga
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const surpriseButton = document.getElementById('surpriseButton');
    const surpriseMessage = document.getElementById('surpriseMessage');
    const memoryCards = document.querySelectorAll('.memory-card');
    const romanticMessage = document.getElementById('romanticMessage');
    const creatorButtons = document.querySelectorAll('.creator-btn');
    const customMessage = document.getElementById('customMessage');
    const saveMessageBtn = document.getElementById('saveMessage');
    const savedMessagesContainer = document.getElementById('savedMessagesContainer');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Flower Animation Elements
    const sendRoses = document.getElementById('sendRoses');
    const sendBouquet = document.getElementById('sendBouquet');
    const sendFlowers = document.getElementById('sendFlowers');
    const sendAllFlowers = document.getElementById('sendAllFlowers');
    const flowerMessage = document.getElementById('flowerMessage');
    
    // Audio Elements
    const backgroundMusic = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const volumeUp = document.getElementById('volumeUp');
    const volumeDown = document.getElementById('volumeDown');
    const volumeText = document.getElementById('volumeText');
    
    // Footer Elements
    const currentYearElement = document.getElementById('currentYear');
    
    // Variables
    let savedMessages = [];
    let isPlaying = false;
    let volume = 0.5;
    
    // Message templates
    const messageTemplates = {
        love: [
            "kamu mengajarkan ku bahwa cinta itu ada💖",
            "Kamu adalah alasan di balik setiap senyumanku 😊",
            "Setiap detik bersamamu adalah anugerah yang tak ternilai 🌟",
            "terima kasih sudah hadir untuk ku 💕"
        ],
        promise: [
            "Maaf jika hal yang aku lakukan terlalu berlebihan kepadamu😊",
            "Maaf jika caraku mencintaimu sedikit berbeda dari orang lain 💫",
            "aku mencintai dirimu dengan caraku sendiri🌈",
            "Aku minta maaf jika ucapanku menyakiti hati kecil nan rapuhmu itu 🌷"
        ],
        memory: [
            "Kenangan indah bersamamu adalah harta berharganya 📸",
            "Setiap momen bersamamu adalah cerita terindah 🎭",
            "Aku akan selalu mengingat setiap senyumanmu 🌸",
            "Kita akan sama-sama mengukir kenangan ini🗺️"
        ],
        future: [
            "Aku tak sabar menciptakan lebih banyak kenangan bersamamu 🌈",
            "jika ada kesempatan aku ingin serius denganmu ✨",
            "Bersamamu, setiap hari adalah petualangan baru 🚀",
            "Aku berharap bisa tumbuh tua bersamamu 👵👴"
        ]
    };
    
    let surpriseMessages = [
        "Kamu adalah bintang paling terang di langit malamku ✨",
        "Setiap detik bersamamu adalah hadiah terindah 🎁",
        "Cintamu membuat hidupku seperti mimpi yang indah 💫",
        "Kamu adalah jawaban dari semua doaku 🙏",
        "Dunia lebih indah karena ada kamu di dalamnya 🌈",
        "Aku bersyukur setiap hari karena memiliki kamu 🌟",
        "Kamu adalah alasan di balik setiap senyumku 😊",
        "Cintaku padamu tumbuh lebih kuat setiap hari 🌷"
    ];
    
    let memoryMessages = {
        1: "kamu ingat, waktu pertama kali kita bertemu, kita belum saling mengenal dan cuek satu sama lain.Ternyata sekarang bisa sedekat ini 😊",
        2: "kamu pasti mengira bahwa dirimu lah yang awalnya cinta kepadaku dan aku tidak, tapi sebenarnya aku mencintaimu dari pandangan pertama saat kita bertemu🌹",
        3: "Marahmu membuatku takut tetapi juga membuatku bersyukur karena aku merasa ada seseorang yang perhatian dan peduli kepadaku🎉",
        4: "Kebersamaan kita adalah momen paling berharga. Setiap hari bersamamu adalah anugerah ✨"
    };
    
    // Flower messages
    const flowerMessages = [ 
        "Bunga-bunga ini untukmu yang cantik! 🌸",
        "Setiap bunga mewakili senyumanmu yang indah 💐",
        "Kamu secantik bunga di taman hatiku 🌹",
        "Bunga-bunga ini mengirimkan cintaku untukmu 🌺",
        "Seindah bunga di pagi hari, itulah kamu 🌷",
        "Bunga mawar untukmu yang selalu merekah di hatiku 🌹",
        "Setiap kelopak bunga adalah doa untuk kebahagiaanmu 🌼",
        "Kamu dan bunga, sama-sama membuat dunia lebih indah 💮"
    ];
    
    // Initialize
    initMessageCreator();
    initAudioPlayer();
    initFlowerAnimations();
    initFooter();
    
    // Footer Initialization
    function initFooter() {
        const currentYear = new Date().getFullYear();
        currentYearElement.textContent = currentYear;
    }
    
    // Flower Animation Functionality
    function initFlowerAnimations() {
        sendRoses.addEventListener('click', function() {
            createFlowerAnimation('🌹', 15, 'Mawar merah untuk cintaku! ❤️');
            animateButton(this);
        });
        
        sendBouquet.addEventListener('click', function() {
            createFlowerAnimation('💐', 25, 'Buket bunga spesial untukmu! 💝');
            animateButton(this);
        });
        
        sendFlowers.addEventListener('click', function() {
            const flowers = ['🌸', '🌺', '🌷', '🌼', '💮', '🏵️'];
            createMixedFlowerAnimation(flowers, 20, 'Bunga-bunga cantik untukmu! 🌸');
            animateButton(this);
        });
        
        sendAllFlowers.addEventListener('click', function() {
            createFlowerRain();
            showFlowerMessage('Hujan bunga untuk ratu hatiku! 👑💐');
            animateButton(this);
        });
    }
    
    function createFlowerAnimation(flowerType, count, message) {
        showFlowerMessage(message);
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                flower.innerHTML = flowerType;
                flower.classList.add('floating-flower');
                flower.style.left = Math.random() * window.innerWidth + 'px';
                flower.style.top = window.innerHeight + 'px';
                flower.style.fontSize = (20 + Math.random() * 20) + 'px';
                flower.style.color = getRandomFlowerColor();
                
                document.body.appendChild(flower);
                
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 3000);
            }, i * 100);
        }
        
        createFloatingHearts(5);
    }
    
    function createMixedFlowerAnimation(flowerTypes, count, message) {
        showFlowerMessage(message);
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                const randomFlower = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
                flower.innerHTML = randomFlower;
                flower.classList.add('floating-flower');
                flower.style.left = Math.random() * window.innerWidth + 'px';
                flower.style.top = window.innerHeight + 'px';
                flower.style.fontSize = (18 + Math.random() * 15) + 'px';
                flower.style.color = getRandomFlowerColor();
                
                document.body.appendChild(flower);
                
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 3000);
            }, i * 80);
        }
        
        createFloatingHearts(8);
    }
    
    function createFlowerRain() {
        const allFlowers = ['🌹', '🌸', '🌺', '🌷', '🌼', '💮', '🏵️', '💐', '🌻', '🌺'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                const randomFlower = allFlowers[Math.floor(Math.random() * allFlowers.length)];
                flower.innerHTML = randomFlower;
                flower.classList.add('flower-rain');
                flower.style.left = Math.random() * window.innerWidth + 'px';
                flower.style.top = '-50px';
                flower.style.fontSize = (15 + Math.random() * 25) + 'px';
                flower.style.color = getRandomFlowerColor();
                flower.style.animationDuration = (3 + Math.random() * 3) + 's';
                
                document.body.appendChild(flower);
                
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 6000);
            }, i * 50);
        }
        
        createFloatingHearts(12);
    }
    
    function showFlowerMessage(message) {
        flowerMessage.textContent = message;
        flowerMessage.classList.add('show');
        
        setTimeout(() => {
            flowerMessage.classList.remove('show');
        }, 4000);
    }
    
    function getRandomFlowerColor() {
        const colors = ['#ff6b9d', '#ff9e7d', '#e75480', '#ff1493', '#ff69b4', '#ff4444', '#ff8844', '#ffaa44'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Audio Player Functionality
    function initAudioPlayer() {
        // Set initial volume
        backgroundMusic.volume = volume;
        updateVolumeText();
        
        // Play button
        playBtn.addEventListener('click', function() {
            playMusic();
            animateButton(this);
        });
        
        // Pause button
        pauseBtn.addEventListener('click', function() {
            pauseMusic();
            animateButton(this);
        });
        
        // Volume controls
        volumeUp.addEventListener('click', function() {
            increaseVolume();
            animateButton(this);
        });
        
        volumeDown.addEventListener('click', function() {
            decreaseVolume();
            animateButton(this);
        });
    }
    
    function playMusic() {
        backgroundMusic.play().then(() => {
            isPlaying = true;
            playBtn.textContent = '🎵 Sedang Diputar';
            createMusicNotes(8);
            showTemporaryMessage('Musik romantis dimulai! 🎶', 2000);
        }).catch(error => {
            console.log('Autoplay prevented:', error);
            showTemporaryMessage('Klik tombol putar untuk memulai musik 🎵', 3000);
        });
    }
    
    function pauseMusic() {
        backgroundMusic.pause();
        isPlaying = false;
        playBtn.textContent = '🎵 Putar Musik';
        showTemporaryMessage('Musik dijeda ⏸️', 1500);
    }
    
    function increaseVolume() {
        if (volume < 1) {
            volume = Math.min(1, volume + 0.1);
            backgroundMusic.volume = volume;
            updateVolumeText();
            createMusicNotes(2);
        }
    }
    
    function decreaseVolume() {
        if (volume > 0) {
            volume = Math.max(0, volume - 0.1);
            backgroundMusic.volume = volume;
            updateVolumeText();
        }
    }
    
    function updateVolumeText() {
        volumeText.textContent = `Volume: ${Math.round(volume * 100)}%`;
    }
    
    function createMusicNotes(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const note = document.createElement('div');
                note.innerHTML = '🎵';
                note.className = 'music-note';
                note.style.left = Math.random() * window.innerWidth + 'px';
                note.style.top = window.innerHeight + 'px';
                note.style.fontSize = (15 + Math.random() * 15) + 'px';
                note.style.color = getRandomHeartColor();
                
                document.body.appendChild(note);
                
                setTimeout(() => {
                    if (note.parentNode) {
                        note.remove();
                    }
                }, 3000);
            }, i * 100);
        }
    }
    
    // Surprise Button Functionality
    surpriseButton.addEventListener('click', function() {
        const randomMessage = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
        
        surpriseMessage.textContent = randomMessage;
        surpriseMessage.classList.add('show');
        animateButton(this);
        
        createConfetti();
        
        setTimeout(() => {
            surpriseMessage.classList.remove('show');
        }, 5000);
    });
    
    function createConfetti() {
        const colors = ['#ff6b9d', '#ff9e7d', '#e75480', '#ffdab9', '#ffb6c1'];
        const symbols = ['✨', '💫', '🌟', '🎊', '🎉'];
        
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
                confetti.style.position = 'fixed';
                confetti.style.fontSize = '20px';
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-30px';
                confetti.style.zIndex = '1000';
                confetti.style.animation = `floatUp ${1 + Math.random() * 2}s ease-in forwards`;
                confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.remove();
                    }
                }, 3000);
            }, i * 50);
        }
    }
    
    // Memory Cards Functionality
    memoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const memoryId = this.getAttribute('data-memory');
            showMemoryMessage(memoryId);
            animateCard(this);
        });
    });
    
    function showMemoryMessage(memoryId) {
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '2000';
        
        const messageBox = document.createElement('div');
        messageBox.style.background = 'linear-gradient(135deg, var(--pink), var(--peach))';
        messageBox.style.padding = '30px';
        messageBox.style.borderRadius = '20px';
        messageBox.style.color = 'white';
        messageBox.style.fontSize = '1.3rem';
        messageBox.style.textAlign = 'center';
        messageBox.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        messageBox.style.maxWidth = '80%';
        messageBox.textContent = memoryMessages[memoryId];
        
        overlay.appendChild(messageBox);
        document.body.appendChild(overlay);
        
        overlay.addEventListener('click', function() {
            document.body.removeChild(overlay);
        });
    }
    
    function animateCard(card) {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Message Creator Functionality
    function initMessageCreator() {
        creatorButtons.forEach(button => {
            button.addEventListener('click', function() {
                const type = this.getAttribute('data-type');
                generateMessage(type);
                animateButton(this);
            });
        });
        
        saveMessageBtn.addEventListener('click', function() {
            saveCustomMessage();
            animateButton(this);
        });
    }
    
    function generateMessage(type) {
        const templates = messageTemplates[type];
        const randomMessage = templates[Math.floor(Math.random() * templates.length)];
        
        customMessage.textContent = randomMessage;
        customMessage.style.animation = 'pulse 0.5s ease';
        
        setTimeout(() => {
            customMessage.style.animation = '';
        }, 500);
    }
    
    function saveCustomMessage() {
        const message = customMessage.textContent;
        
        if (message && !message.includes('Pilih jenis pesan')) {
            savedMessages.push({
                text: message,
                timestamp: new Date().toLocaleTimeString('id-ID')
            });
            
            updateSavedMessages();
            showTemporaryMessage('Pesan disimpan! 💾', 2000);
            createFloatingHeart();
        } else {
            showTemporaryMessage('Buat pesan dulu ya! 💌', 2000);
        }
    }
    
    function updateSavedMessages() {
        savedMessagesContainer.innerHTML = '';
        
        savedMessages.forEach((msg, index) => {
            const messageElement = document.createElement('div');
            messageElement.className = 'saved-message';
            messageElement.innerHTML = `
                <p>${msg.text}</p>
                <small>Disimpan: ${msg.timestamp}</small>
            `;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '🗑️';
            deleteBtn.style.background = 'none';
            deleteBtn.style.border = 'none';
            deleteBtn.style.fontSize = '1.2rem';
            deleteBtn.style.cursor = 'pointer';
            deleteBtn.style.float = 'right';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                savedMessages.splice(index, 1);
                updateSavedMessages();
            });
            
            messageElement.appendChild(deleteBtn);
            savedMessagesContainer.appendChild(messageElement);
        });
    }
    
    function showTemporaryMessage(message, duration) {
        const tempMessage = document.createElement('div');
        tempMessage.textContent = message;
        tempMessage.style.position = 'fixed';
        tempMessage.style.top = '20px';
        tempMessage.style.left = '50%';
        tempMessage.style.transform = 'translateX(-50%)';
        tempMessage.style.background = 'linear-gradient(135deg, #e75480, #ff6b9d)';
        tempMessage.style.color = 'white';
        tempMessage.style.padding = '15px 25px';
        tempMessage.style.borderRadius = '25px';
        tempMessage.style.zIndex = '1001';
        tempMessage.style.fontWeight = '600';
        tempMessage.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        
        document.body.appendChild(tempMessage);
        
        setTimeout(() => {
            if (tempMessage.parentNode) {
                tempMessage.remove();
            }
        }, duration);
    }
    
    // Gallery items interaction
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            createFloatingHearts(3);
            animateCard(this);
        });
    });
    
    function createFloatingHearts(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 200);
        }
    }
    
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.classList.add('floating-heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.color = getRandomHeartColor();
        heart.style.fontSize = (20 + Math.random() * 20) + 'px';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 2000);
    }
    
    function getRandomHeartColor() {
        const colors = ['#ff6b9d', '#ff9e7d', '#e75480', '#ff1493', '#ff69b4'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    function animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }
    
    // Background animation
    let gradientIndex = 0;
    const gradients = [
        'linear-gradient(135deg, #ffe4e9, #fff0e6)',
        'linear-gradient(135deg, #ffd1dc, #ffecdd)',
        'linear-gradient(135deg, #ffc0cb, #ffdab9)',
        'linear-gradient(135deg, #ffb6c1, #ffe4b5)'
    ];
    
    setInterval(() => {
        document.body.style.background = gradients[gradientIndex];
        gradientIndex = (gradientIndex + 1) % gradients.length;
    }, 8000);
});
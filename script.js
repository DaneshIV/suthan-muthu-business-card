// Card flip functionality
const cardContainer = document.getElementById('card');
const flipBackBtn = document.getElementById('flipBack');
const saveContactBtn = document.getElementById('saveContact');

// Toggle card flip on click
cardContainer.addEventListener('click', function(e) {
    // Prevent flip when clicking on contact links
    if (e.target.closest('a')) return;
    this.classList.toggle('flipped');
});

// Flip back when clicking the arrow icon
if (flipBackBtn) {
    flipBackBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        cardContainer.classList.remove('flipped');
    });
}

// Generate wave lines for both sides
function generateWaveLines() {
    const waveFrontContainer = document.querySelector('.wave-lines');
    const waveBackContainer = document.querySelector('.wave-lines-back');
    
    // Generate front wave lines (curved from bottom-left)
    let frontLines = '';
    for (let i = 0; i < 40; i++) {
        const offset = i * 5;
        frontLines += `
            <path 
                d="M ${-50 + offset} 300 
                   Q ${50 + offset} 150, ${100 + offset} 100 
                   Q ${150 + offset} 50, ${200 + offset * 0.5} -50" 
                fill="none" 
                stroke="rgba(255,255,255,0.3)" 
                stroke-width="0.5"
            />
        `;
    }
    if (waveFrontContainer) {
        waveFrontContainer.innerHTML = frontLines;
    }
    
    // Generate back wave lines (S-curve on right side)
    let backLines = '';
    for (let i = 0; i < 40; i++) {
        const offset = i * 5;
        backLines += `
            <path 
                d="M ${300 + offset} -50 
                   Q ${350 + offset} 80, ${280 + offset} 150 
                   Q ${210 + offset} 220, ${350 + offset} 300" 
                fill="none" 
                stroke="rgba(255,255,255,0.3)" 
                stroke-width="0.5"
            />
        `;
    }
    if (waveBackContainer) {
        waveBackContainer.innerHTML = backLines;
    }
}

// Save contact functionality
saveContactBtn.addEventListener('click', function() {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:Suthan Muthu Krisnan
N:Krisnan;Suthan Muthu;;;
TITLE:ISO Pre-Audit Readiness & Compliance Consultant
TEL;TYPE=CELL:+60195530207
EMAIL:suthanmuthu96@gmail.com
END:VCARD`;

    const blob = new Blob([vCard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Suthan_Muthu_Krisnan.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Visual feedback
    this.style.borderColor = '#4caf50';
    this.style.color = '#4caf50';
    this.querySelector('span').textContent = 'Saved!';
    
    setTimeout(() => {
        this.style.borderColor = '';
        this.style.color = '';
        this.querySelector('span').textContent = 'Save';
    }, 2000);
});

// Add touch feedback for mobile
function addTouchFeedback() {
    const touchElements = document.querySelectorAll('.action-btn, .contact-item');
    
    touchElements.forEach(el => {
        el.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        el.addEventListener('touchend', function() {
            this.style.transform = '';
        }, { passive: true });
    });
}

// Haptic feedback for supported devices
function triggerHaptic() {
    if ('vibrate' in navigator) {
        navigator.vibrate(10);
    }
}

cardContainer.addEventListener('click', triggerHaptic);

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    generateWaveLines();
    addTouchFeedback();
    
    // Add subtle entrance animation
    cardContainer.style.opacity = '0';
    cardContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        cardContainer.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardContainer.style.opacity = '1';
        cardContainer.style.transform = 'translateY(0)';
    }, 100);
});

// Prevent zoom on double tap for iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Handle orientation change
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

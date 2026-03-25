function toggleMenu() {
            document.getElementById('sidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }

function toggleLike(btn) {
        const icon = btn.querySelector('i');
        icon.classList.toggle('fa-regular');
        icon.classList.toggle('fa-solid');
        
        if (icon.classList.contains('fa-solid')) {
            btn.style.color = '#ff4757'; // Қызыл түс белсенді болғанда
        } else {
            btn.style.color = '#b0b0b0'; // Сұр түс белсенді емес болғанда
        }
    }

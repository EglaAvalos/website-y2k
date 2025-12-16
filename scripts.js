document.addEventListener('DOMContentLoaded', function() {
    const topTimeDisplay = document.querySelector('.top-bar-hud .time-display'); 
    const bottomTimeDisplay = document.querySelector('.bottom-central-time .digital-time');

    function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        const bottomTimeText = `${hours}:${minutes}`;

        if (topTimeDisplay) {
            topTimeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
        }
        
        if (bottomTimeDisplay) {
            bottomTimeDisplay.textContent = bottomTimeText;
            bottomTimeDisplay.setAttribute('data-time', bottomTimeText);
        }
    }

    setInterval(updateTime, 1000);
    updateTime(); 

    const menuCore = document.querySelector('.menu-core');
    const centralMenu = document.querySelector('.central-circle-menu');
    const menuItems = document.querySelectorAll('.root-menu-items .menu-item');
    const radius = 120;
    const menuSound = document.getElementById('menu-sound'); 

    function playMenuSound() {
        if (menuSound) {
            menuSound.currentTime = 0; 
            menuSound.play();
        }
    }


    function calculateMenuPositions() {
        const numItems = menuItems.length;
        const angleStep = 360 / numItems; 
        
        menuItems.forEach((item, index) => {
            const angle = angleStep * index; 
            const rad = angle * (Math.PI / 180);
            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);
            item.style.transform = `translate(${x}px, ${y}px)`;
            item.style.opacity = '1';
        });
    }

    function handleMenuClick() {
        playMenuSound();
        centralMenu.classList.toggle('active');
        
        if (centralMenu.classList.contains('active')) {
            calculateMenuPositions();
        } else {
            menuItems.forEach(item => {
                item.style.transform = 'translate(0px, 0px)';
                item.style.opacity = '0'; 
            });
        }
    }

    if (menuCore && centralMenu) {
        menuItems.forEach(item => {
            item.style.transform = 'translate(0px, 0px)';
            item.style.opacity = '0';
        });
        
        menuCore.addEventListener('click', handleMenuClick);
    }

// en esta seccion esta la barra de busqueda y las barras de estadisticas
    const searchInput = document.getElementById('search-input');    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = searchInput.value;
                if (query) {
                    const searchURL = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
                    const link = document.createElement('a');
                    link.href = searchURL;
                    link.target = "_blank"; 
                    link.style.display = 'none';
                    
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    searchInput.value = ''; 
                }
            }
        });
    }
    

    const statBars = document.querySelectorAll('.stat-bar');
    
    document.querySelector('.cpu-bar').style.width = '89%'; 
    document.querySelector('.ram-bar').style.width = '70%';
    document.querySelector('.gpu-bar').style.width = '56%';
    
    function animateBars() {
        statBars.forEach(bar => {
            const currentWidth = parseFloat(bar.style.width);
            const fluctuation = (Math.random() - 0.5) * 5; 
            let newWidth = currentWidth + fluctuation;
            
            if (newWidth < 30) newWidth = 30;
            if (newWidth > 90) newWidth = 90;

            bar.style.width = `${newWidth}%`;
        });
    }
    
    setInterval(animateBars, 2000);
});

// empieza la IA OSIRIS y su consola de sistema
const aiConsole = document.querySelector('.ai-system-console');
const aiOutput = document.getElementById('ai-output');
let isTyping = false; 
function typeMessage(message, speed = 40) {
    if (isTyping) return; 
    
    isTyping = true;
    aiOutput.textContent = '';
    aiConsole.style.opacity = '1';

    let i = 0;
    const intervalId = setInterval(() => {
        if (i < message.length) {
            aiOutput.textContent += message.charAt(i);
            i++;
        } else {
            clearInterval(intervalId);
            isTyping = false;
            // Ocultar la consola después de unos segundos
            setTimeout(() => {
                aiConsole.style.opacity = '0';
            }, 5000); 
        }
    }, speed);
}
// Evento para el clic en el núcleo del menú
const menuCore = document.querySelector('.menu-core');

if (menuCore && aiConsole) {
    menuCore.addEventListener('click', () => {
        if (aiConsole.style.opacity !== '1') { 
            const menuMessage = "OSIRIS: // ACCESO A DATOS ROOT. MOSTRANDO ESTRUCTURA DE ARCHIVOS.";
            typeMessage(menuMessage);
        }
    });
}

// aqui es el preocargador del sistema
const preloader = document.querySelector('.system-preloader');
const loadingText = document.getElementById('loading-text');

let currentPercentage = 0;
const targetPercentage = 100;

function updateLoadingText() {
    if (currentPercentage < targetPercentage) {
        currentPercentage += 5; // Aumenta de 5 en 5
        loadingText.textContent = `INITIALIZING OSIRIS PROTOCOL ${currentPercentage}%`;
        if (currentPercentage < 90) {
            setTimeout(updateLoadingText, 80); 
        } else {
            setTimeout(updateLoadingText, 500); 
        }
    } else {
        loadingText.textContent = "SYSTEM_READY: 100%";
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500); 
        setTimeout(startAISystem, 1000); 
    }
}
// el mensajillo de bienvenida de la "IA OSIRIS"
function startAISystem() {
    const welcomeMessage = "OSIRIS_AI: // INICIANDO PROTOCOL 01. SYSTEMS ESTABLES. BIENVENIDA EGLA. TU PORTAFOLIO ESTÁ EN LÍNEA.";
    // Verificación final antes de escribir
    if (aiConsole && aiOutput) {
        typeMessage(welcomeMessage); 
    } else {
        console.error("ERROR: Consola de AI no encontrada.");
    }
}


// aqui se inicia el preloader y la "IA" al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    if (preloader && loadingText) {
        updateLoadingText();
    } else {
        startAISystem(); 
    }
});
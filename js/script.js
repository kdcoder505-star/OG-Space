 // Create space background animation
        function createSpaceBackground() {
            const spaceBg = document.getElementById('space-background');
            
            // Create stars
            for (let i = 0; i < 300; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                
                // Random size between 1-3px
                const size = Math.random() * 2 + 1;
                star.style.width = `${size}px`;
                star.style.height = `${size}px`;
                
                // Random position
                star.style.left = `${Math.random() * 100}%`;
                star.style.top = `${Math.random() * 100}%`;
                
                // Random opacity for depth effect
                star.style.opacity = Math.random() * 0.7 + 0.3;
                
                // Animation for stars (subtle movement)
                star.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
                star.style.animationDelay = `${Math.random() * 5}s`;
                
                spaceBg.appendChild(star);
            }
            
            // Create shooting stars
            function createShootingStar() {
                const shootingStar = document.createElement('div');
                shootingStar.classList.add('shooting-star');
                
                // Random position
                const startY = Math.random() * 50;
                shootingStar.style.top = `${startY}%`;
                shootingStar.style.left = `${Math.random() * 20}%`;
                
                // Random length
                const length = Math.random() * 100 + 50;
                shootingStar.style.width = `${length}px`;
                
                // Random speed
                const duration = Math.random() * 2 + 1;
                shootingStar.style.animation = `shoot ${duration}s linear`;
                
                spaceBg.appendChild(shootingStar);
                
                // Remove after animation completes
                setTimeout(() => {
                    spaceBg.removeChild(shootingStar);
                }, duration * 1000);
            }
            
            // Create shooting stars at intervals
            setInterval(createShootingStar, 2000);
            

            
            // Create nebula clouds
            for (let i = 0; i < 4; i++) {
                const nebula = document.createElement('div');
                nebula.classList.add('nebula');
                
                // Random size
                const size = Math.random() * 500 + 300;
                nebula.style.width = `${size}px`;
                nebula.style.height = `${size}px`;
                
                // Random position
                nebula.style.left = `${Math.random() * 100}%`;
                nebula.style.top = `${Math.random() * 100}%`;
                
                // Random color
                const colors = ['#8A2BE2', '#4B0082', '#0000FF', '#00BFFF'];
                nebula.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                spaceBg.appendChild(nebula);
            }
        }
        
        // Animation on scroll
        function checkAnimation() {
            const elements = document.querySelectorAll('.animate');
            elements.forEach(element => {
                const position = element.getBoundingClientRect();
                if (position.top < window.innerHeight - 100) {
                    element.classList.add('animated');
                }
            });
        }
        
        document.addEventListener('DOMContentLoaded', function() {
            createSpaceBackground();
            checkAnimation();
            window.addEventListener('scroll', checkAnimation);
        });






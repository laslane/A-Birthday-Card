// Small decorative sparkles. The page still works if JavaScript is disabled.
const layer = document.querySelector('.sparkle-layer');
if (layer) {
  const symbols = ['✦', '✧', '♡', '·'];
  for (let i = 0; i < 34; i++) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.fontSize = `${8 + Math.random() * 12}px`;
    sparkle.style.setProperty('--duration', `${2.5 + Math.random() * 4}s`);
    sparkle.style.animationDelay = `${Math.random() * 5}s`;
    layer.appendChild(sparkle);
  }
}

document.querySelectorAll('.flower-trigger').forEach(button => {
    button.addEventListener('click', () => {

        const flowers = ['🌸', '🌺', '🌷', '🌻', '🌼'];

        const rect = button.getBoundingClientRect();

        for (let i = 0; i < 25; i++) {
            const flower = document.createElement('span');

            flower.className = 'flower-pop';
            flower.textContent =
                flowers[Math.floor(Math.random() * flowers.length)];

            flower.style.left = (rect.left + rect.width / 2) + 'px';
            flower.style.top = (rect.top + rect.height / 2) + 'px';

            flower.style.setProperty('--x', (Math.random() * 300 - 150) + 'px');
            flower.style.setProperty('--y', (Math.random() * 300 - 150) + 'px');

            document.body.appendChild(flower);

            flower.addEventListener('animationend', () => {
                flower.remove();
            });
        }
    });
});

// Three different birthday card animations

document.querySelectorAll('.effect-trigger').forEach(button => {

    button.addEventListener('click', () => {

        const effect = button.dataset.effect;

        const effects = {
            flower: ['🌸', '🌺', '🌷', '🌻', '🌼'],
            star: ['⭐', '✨', '🌟', '💫', '✦'],
            butterfly: ['🦋', '🦋', '🌈', '✨', '🦋']
        };

        const rect = button.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 30; i++) {

            const particle = document.createElement('span');

            particle.className = 'effect-particle';

            const items = effects[effect];

            particle.textContent =
                items[Math.floor(Math.random() * items.length)];

            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';

            particle.style.setProperty(
                '--x',
                (Math.random() * 350 - 175) + 'px'
            );

            particle.style.setProperty(
                '--y',
                (Math.random() * 350 - 175) + 'px'
            );

            document.body.appendChild(particle);

            particle.addEventListener('animationend', () => {
                particle.remove();
            });

        }

    });

});

const candle = document.getElementById('birthdayCandle');

if (candle) {
    candle.addEventListener('click', () => {
        if (candle.classList.contains('blown')) return;

        candle.classList.add('blown');

        document.getElementById('wishMessage').textContent =
            'your wish will come true 🌚';
    });
}
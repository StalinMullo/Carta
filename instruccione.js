
const textoCarta = `Hay días en los que el mundo parece demasiado ruidoso, demasiado rápido y entonces pienso en ti.
Y de repente todo se vuelve más suave.

No sé exactamente en qué momento dejaste de ser solo alguien que me gustaba para convertirte en el lugar al que quiero volver siempre.
En la calma después de un día difícil.
En la sonrisa que se me escapa sin que me dé cuenta.
En la razón por la que a veces me quedo mirando el techo y sonrío como un tonto.

Te amo de una forma tranquila y profunda.
No es solo la emoción de los primeros días, es algo más grande: es querer cuidarte, escucharte, hacerte reír, abrazarte cuando el mundo se pone pesado y celebrarte cuando brillas.

Gracias por existir.
Gracias por permitirme quererte de esta manera.
Gracias por ser tú.

Hoy, mañana y todos los días que vengan, quiero seguir eligiendo amarte 
Ten siempre presente que mi corazon solo late por ti,mi mente siempre te piensa y mis sentimientos siempre van a ser solo hacia ti .`;

function crearCorazones() {
  const container = document.getElementById('hearts');
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (14 + Math.random() * 18) + 'px';
    container.appendChild(heart);
  }
}

function escribirTexto(texto, elemento, velocidad = 28) {
  let i = 0;
  elemento.innerHTML = '';
  function escribir() {
    if (i < texto.length) {
      elemento.innerHTML += texto.charAt(i);
      i++;
      elemento.parentElement.scrollTop = elemento.parentElement.scrollHeight;
      setTimeout(escribir, velocidad);
    } else {
      document.getElementById('actions').style.display = 'flex';
    }
  }
  escribir();
}
function abrirSobre() {
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  const instruction = document.getElementById('instruction');

  if (envelope.classList.contains('open')) return;

  envelope.classList.add('open');
  instruction.style.display = 'none';

  setTimeout(() => {
    envelope.style.display = 'none';
    letter.style.display = 'block';
    escribirTexto(textoCarta, document.getElementById('letterText'));
  }, 700);
}

function mostrarSecreto(num) {
  document.getElementById('secret1').style.display = 'none';
  document.getElementById('secret2').style.display = 'none';
  document.getElementById('secret3').style.display = 'none';
  document.getElementById('finalHeart').style.display = 'none';

  const secreto = document.getElementById('secret' + num);
  secreto.style.display = 'block';

  if (num === 3) {
    document.getElementById('finalHeart').style.display = 'block';
    // Lluvia de corazones extra
    crearLluviaCorazones();
  }
}

function crearLluviaCorazones() {
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.innerHTML = ['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.fontSize = (18 + Math.random() * 22) + 'px';
      heart.style.animationDuration = (4 + Math.random() * 3) + 's';
      document.getElementById('hearts').appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    }, i * 120);
  }
}
crearCorazones();
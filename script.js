let currentCorner = "top-left";
let canClick = true;
let availableIndexes = [];

let impactInterval = null;
let chaosAnimation = null;
let score = 0;
let combo = 0;



const correctTexts = [
  "ACERTOU!",
  "Facinho ",
  "Você é bom nisso 👀",
  "Bodãaaaoo",
  "Gênio",
  "Previsível demais."
];

const wrongTexts = [
  "ERROU!",
  "Bode Lavado... 😭",
  "Robozão 1 x Humanos 0",
  "A IA agradece."
];

const realImages = [
  ""https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/01-domesticated-dog.webp?w=760&h=507"",
  "https://wallpapers.com/images/featured/imagens-de-paisagens-a3hr6gk3xfx36dyg.jpg",
  "https://edb931018340aeb3dd4b37a7e6ef7c9a.cdn.bubble.io/f1705877853915x211770192702206660/pe%C3%A7as.para.motores.jpg",
  "https://mundobrink.com/blog/wp-content/uploads/2016/03/TDHA.jpg",
  "https://chocolate.co.ao/wp-content/uploads/2025/12/Imagem5.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvaxKfApjFGA75J1ni3ItamLvA_9Mr8-95cw&s",
  "https://veja.abril.com.br/wp-content/uploads/2016/12/bode.jpg?quality=70&strip=all",
  "https://cptstatic.s3.amazonaws.com/imagens/enviadas/materias/materia30238/dicas-para-escolher-os-bodes-cpt.jpg",
  "https://imagens-cdn.canalrural.com.br/2024/11/1494776349416.jpg",
  "https://www.petz.com.br/blog/wp-content/uploads/2022/01/curiosidades-sobre-leao2.jpg",
  "https://prodcontent.yoki.com.br/wp-content/uploads/2024/09/Pastel-Mineiro-800x450-1.jpg",
  "https://mercadoeconsumo.com.br/wp-content/uploads/2019/04/Que-comida-saud%C3%A1vel-que-nada-brasileiro-gosta-de-fast-food.jpg"
];

const iaImages = [
  "https://updateordie.com/wp-content/uploads/2022/09/Thumbnails-Gerais-1120x600-2022-09-29T083018621.jpg",
  "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2023/07/IMG_4005.jpg?w=419&h=283&crop=0",
  "https://s2-techtudo.glbimg.com/24eRz7yPCn6hR1s5iy95kxOnbOk=/0x0:600x600/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2023/j/G/jKrTDBR4yYtARvgmXMeQ/13.png",
  "https://img.freepik.com/fotos-premium/ilustracao-gerada-por-ia-de-um-urso-no-estilo-cyberpunk_665346-31758.jpg",
  "https://f.i.uol.com.br/fotografia/2023/04/20/16819653296440c111dd52c_1681965329_3x2_md.jpg",
  "https://s2-techtudo.glbimg.com/X8rrd4yVa-vOk5TcrDUlCyQ5jBI=/0x0:1200x800/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2023/I/9/rx83lGSzSQIo7xaLyB8Q/design-sem-nome.png",
  "https://preview.redd.it/5-images-are-real-photos-and-5-are-ai-generated-can-you-v0-0j7uxj37zahf1.jpg?width=640&crop=smart&auto=webp&s=754ba427954bada34a4aceedf1a319ef0976e2e3",
  "https://piktochart.com/wp-content/uploads/2023/11/millia-sophia-viral-ai-images-1.png",
  "https://preview.redd.it/a-guide-to-real-vs-ai-generated-crochet-images-v0-ybloo3c5rp8c1.jpg?width=640&crop=smart&auto=webp&s=8f380c4d3bf2e4ffb20aed19ad765ecf47836257",
  "https://piktochart.com/wp-content/uploads/2023/11/elon-musk-mary-barra-viral-ai-images.jpeg",
  "https://blog.ebaconline.com.br/blog/wp-content/uploads/2023/11/image5-1.png",
  "https://s2-g1.glbimg.com/S26Om3elEql7cPYeM9CQp8nexFo=/0x0:1169x768/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2024/d/r/td6247QKumh8BZR1LOqQ/whatsapp-image-2024-07-05-at-11.40.10.jpeg"
];

function shuffleIndexes() {

  availableIndexes = [...Array(realImages.length).keys()];

  for (let i = availableIndexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [availableIndexes[i], availableIndexes[j]] = 
    [availableIndexes[j], availableIndexes[i]];
  }
}






function showScreen(screenId) {


  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });


  const images = document.querySelector(".image-container");
  if (images) {
    images.style.display = "none";
  }

  setTimeout(() => {
    const nextScreen = document.getElementById(screenId);
    nextScreen.classList.add('active');

    // Se for a tela do jogo, mostra as imagens
    if (screenId === "game") {
      const gameImages = nextScreen.querySelector(".image-container");
      if (gameImages) {
        gameImages.style.display = "flex";
      }
    }

  }, 50);
}

function selectImage(choice) {

  if (!canClick) return; 

  canClick = false;

 const acertou = (choice === correctSide);

if (acertou) {
  combo++;
  score += 100 * combo;
  updateScoreDisplay();
} else {
  combo = 0;
}

if (acertou) {
  showImpact(getRandomText(correctTexts), true);
} else {
  showImpact(getRandomText(wrongTexts), false);
}


  setTimeout(() => {

    if (impactInterval) {
        clearInterval(impactInterval);
        impactInterval = null;
    }


    const overlay = document.getElementById("transition-overlay");

    if (currentCorner === "top-left") {
      overlay.style.transformOrigin = "top left";
    } else {
      overlay.style.transformOrigin = "bottom right";
    }

    overlay.classList.remove("overlay-exit");
    overlay.classList.add("overlay-enter");

    setTimeout(() => {

      loadRound(); // troca imagens

      overlay.classList.remove("overlay-enter");
overlay.classList.add("overlay-exit");

currentCorner = currentCorner === "top-left"
  ? "bottom-right"
  : "top-left";

// 🔥 apaga impacto depois da transição
const impact = document.getElementById("impact-text");
impact.classList.remove("impact-show");
impact.style.opacity = "0";

setTimeout(() => {
  canClick = true;
}, 600);

    }, 600);

  }, 1000); // tempo do impacto
}


function transitionTo(screenId) {
  const overlay = document.getElementById("transition-overlay");

  // Define origem baseado no canto atual
  if (currentCorner === "top-left") {
    overlay.style.transformOrigin = "top left";
  } else {
    overlay.style.transformOrigin = "bottom right";
  }

  overlay.classList.remove("overlay-exit");
  overlay.classList.add("overlay-enter");

  setTimeout(() => {
    
    const images = document.querySelector(".image-container");
    if (images) {
    images.style.display = "none";
    }
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });

    const nextScreen = document.getElementById(screenId);
    nextScreen.classList.add('active');

    if (screenId === "game") {
    const images = nextScreen.querySelector(".image-container");
    if (images) {
        images.style.display = "flex";
    }
    score = 0;
    combo = 0;
    updateScoreDisplay();
    startChaos();
    shuffleIndexes();
    loadRound();
}

    overlay.classList.remove("overlay-enter");
    overlay.classList.add("overlay-exit");

    // alterna o canto pra próxima vez
    currentCorner = currentCorner === "top-left"
      ? "bottom-right"
      : "top-left";

  }, 600);
}

let correctSide = null;

function loadRound() {

  if (availableIndexes.length === 0) {
    shuffleIndexes();
  }

  const randomIndex = availableIndexes.pop();

  const img1 = document.querySelectorAll(".zoomable")[0];
  const img2 = document.querySelectorAll(".zoomable")[1];

  const realImage = realImages[randomIndex];
  const iaImage = iaImages[randomIndex];

  const iaOnLeft = Math.random() < 0.5;

  if (iaOnLeft) {
    img1.src = iaImage;
    img2.src = realImage;
    correctSide = 1;
  } else {
    img1.src = realImage;
    img2.src = iaImage;
    correctSide = 2;
  }

  document.getElementById("result").textContent = "";
}


function showImpact(text, isCorrect) {

  const impact = document.getElementById("impact-text");

  impact.textContent = text;

  impact.classList.remove(
    "impact-show",
    "impact-glow-correct",
    "impact-glow-wrong"
  );

  impact.style.opacity = "1";

  if (isCorrect) {
    impact.classList.add("impact-glow-correct");
  } else {
    impact.classList.add("impact-glow-wrong");
  }

  void impact.offsetWidth;
  impact.classList.add("impact-show");

  // 🔥 limpa qualquer animação anterior
  if (impactInterval) {
    clearInterval(impactInterval);
    impactInterval = null;
  }

  startSpecialImpact(text);
}

function startSpecialImpact(text) {

  const impact = document.getElementById("impact-text");

  // ACERTOU!
  if (text === "ACERTOU!") {
    let count = 1;

    impactInterval = setInterval(() => {
      impact.textContent = "ACERTOU" + "!".repeat(count);
      count++;
    }, 100);
  }

  // ERROU!
  else if (text === "ERROU!") {
    let count = 1;

    impactInterval = setInterval(() => {
      impact.textContent = "ERROU" + "!".repeat(count);
      count++;
    }, 120);
  }

  // Bodãaaaoo
  else if (text === "Bodãaaaoo") {
    let count = 1;

    impactInterval = setInterval(() => {
      impact.textContent = "Bodãaaaoo " + "🐐".repeat(count);
      count++;
    }, 150);
  }

  // Robozão 1 x Humanos 0
  else if (text === "Robozão 1 x Humanos 0") {

  const impact = document.getElementById("impact-text");

  let roboScore = 1;

  impact.style.fontSize = "50px"; // diminui primeiro

  impactInterval = setInterval(() => {

    roboScore++;

    // volta pro tamanho grande
    impact.style.fontSize = "100px";

    impact.textContent = `Robozão ${roboScore} x Humanos 0`;

  }, 200);
}
}


function startChaos() {

  const scoreEl = document.getElementById("score-display");

  if (chaosAnimation) cancelAnimationFrame(chaosAnimation);

  function animate() {

    const chaosLevel = Math.min(score / 1000, 1);

    const hue = Math.floor(Math.random() * 360);
    const rotate = (Math.random() - 0.5) * 40 * chaosLevel;
    const scale = 1 + (chaosLevel * 0.6);
    const shakeX = (Math.random() - 0.5) * 30 * chaosLevel;
    const shakeY = (Math.random() - 0.5) * 20 * chaosLevel;

    scoreEl.style.color = `hsl(${hue}, 100%, 90%)`;
    scoreEl.style.textShadow = `
  0 0 10px hsl(${hue}, 100%, 50%),
  0 0 20px hsl(${hue}, 100%, 50%),
  0 0 40px hsl(${hue}, 100%, 50%)
`;
    scoreEl.style.transform = `
      scale(${scale})
      rotate(${rotate}deg)
      translate(${shakeX}px, ${shakeY}px)
    `;

    chaosAnimation = requestAnimationFrame(animate);
  }

  animate();
}


function updateScoreDisplay() {
  const scoreEl = document.getElementById("score-display");
  scoreEl.textContent = score;
}

function getRandomText(array) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}
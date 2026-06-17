const card = document.getElementById("card");
const topMessage = document.getElementById("topMessage");

let respostas = {};
let naoClicks = 0;

/* CORAÇÕES */

for(let i=0;i<25;i++){

  const heart =
  document.createElement("div");

  heart.className = "heart";

  heart.innerHTML = "🖤";

  heart.style.left =
  Math.random()*100 + "%";

  heart.style.animationDuration =
  (Math.random()*4+6) + "s";

  document.body.appendChild(heart);

}

/* BOTÃO NÃO */

function nao(){

  naoClicks++;

  topMessage.style.display = "block";

  if(naoClicks === 1){

    topMessage.innerHTML =
    "tem certeza? 👀";

  }

  else if(naoClicks === 2){

    topMessage.innerHTML =
    "muita certeza? 😭";

  }

  else if(naoClicks === 3){

    topMessage.innerHTML =
    "última chance 🥺";

  }

  else{

    topMessage.innerHTML =
    "vou fingir que não vi 😒";

  }

}

/* TELA 2 */

function aceitou(){

  topMessage.style.display = "none";

  card.innerHTML = `

    <div class="emoji">🤔</div>

    <div class="title">
      Primeira pergunta
    </div>

    <p>
      Qual foi sua primeira reação ao receber esse link?
    </p>

    <button class="btn"
    onclick="tela3('isso é golpe')">
    isso é golpe
    </button>

    <button class="btn"
    onclick="tela3('meu celular vai explodir')">
    meu celular vai explodir
    </button>

    <button class="btn"
    onclick="tela3('lá vem esse menino aprontar alguma')">
    lá vem esse menino aprontar alguma
    </button>

    <button class="btn"
    onclick="tela3('a curiosidade venceu')">
    a curiosidade venceu
    </button>

  `;

}

/* TELA 3 */

function tela3(resposta){

  respostas.reacao = resposta;

  card.innerHTML = `

    <div class="emoji">🌹</div>

    <div class="title">
      Só queria registrar uma coisa...
    </div>

    <p>
      você é ridiculamente bonita.
    </p>

    <button class="btn"
    onclick="tela4()">
    Continuar
    </button>

  `;

}

/* TELA 4 */

function tela4(){

  card.innerHTML = `

    <div class="emoji">❤️</div>

    <div class="title">
      O que faz você gostar de passar tempo com alguém?
    </div>

    <button class="btn"
    onclick="tela5('boas conversas')">
    boas conversas
    </button>

    <button class="btn"
    onclick="tela5('boas risadas')">
    boas risadas
    </button>

    <button class="btn"
    onclick="tela5('confiança')">
    confiança
    </button>

    <button class="btn"
    onclick="tela5('tudo isso junto')">
    tudo isso junto
    </button>

  `;

}

/* TELA 5 */

function tela5(resposta){

  respostas.companhia = resposta;

  card.innerHTML = `

    <div class="emoji">🎯</div>

    <div class="title">
      Qual rolê combina mais com você?
    </div>

    <button class="btn"
    onclick="tela6('🌳 Parque')">
    🌳 Parque
    </button>

    <button class="btn"
    onclick="tela6('🍧 Açaí')">
    🍧 Açaí
    </button>

    <button class="btn"
    onclick="tela6('🎬 Cinema')">
    🎬 Cinema
    </button>

    <button class="btn"
    onclick="tela6('🎉 Festa')">
    🎉 Festa
    </button>

    <button class="btn"
    onclick="tela6('😈 Surpresa')">
    😈 Surpresa
    </button>

  `;

}

/* TELA 6 */

function tela6(role){

  respostas.role = role;

  card.innerHTML = `

    <div class="emoji">📅</div>

    <div class="title">
      Escolha uma data
    </div>

    <input
    id="data"
    type="date">

    <br><br>

    <button class="btn"
    onclick="finalizar()">
    Confirmar
    </button>

  `;

}

/* FINAL */

function finalizar(){

  const data =
  document.getElementById("data").value;

  card.innerHTML = `

    <div class="emoji">❤️</div>

    <div class="title">
      RESUMO
    </div>

    <p>
      <b>Primeira reação:</b><br>
      ${respostas.reacao}
    </p>

    <p>
      <b>O que mais gosta:</b><br>
      ${respostas.companhia}
    </p>

    <p>
      <b>Rolê:</b><br>
      ${respostas.role}
    </p>

    <p>
      <b>Data:</b><br>
      ${data}
    </p>

    <p>
      Então...
      acho que ficou oficialmente registrado que você aceitou sair comigo 😌❤️
    </p>

    <p>
      Agora me manda um print dessa tela.
    </p>

  `;

}
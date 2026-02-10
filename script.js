  const btnStart=document.querySelector(".btn-start");
const btnRestart=document.querySelector(".btn-restart");
const btns = Array.from(document.querySelectorAll(".btn"));
const scoreSpan=document.querySelector(".score-span");
const btnsGrid=document.querySelector(".btn-grid");
const zoneText=document.querySelector(".text");
const scSpan=document.querySelector('.sc-span');
const nombreEssaieRestantSpan=document.querySelector(".mov-span");
const overlay = document.querySelector(".overlay");
const btnStop= document.querySelector(".btn-stop");
const winElement = document.getElementById("win");
const btnRestartFromWin=document.getElementById("btn-restart-from-win");
const btnStopFromWin=document.getElementById("btn-stop-from-win");

// const gameResult=document.querySelector(".game-result");
const symbols=["🍎","🍓","🍌","🥝","🍉","🍍","🍇","🍋"];
const arraySymbols=[...symbols,...symbols];
let canClick = false;
let premierButton=null;
let secondButton=null;
function melangerTableau(array){
    for(let i=array.length-1; i>0;i--){
        const j=Math.floor(Math.random() *(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
  return array;
}

function formatElement(value) {
  return String(value).padStart(2, "0");
}

function ajouterdataAttribut(element,symbol){
     element.dataset.symbol=symbol;
}
function score(){
    let score=0;
    function increment(){score++;}  
    function decrement(){score--;}
    function getscore(){return score;} 
    function reset(){score=0;} 
    return { increment,decrement,getscore,reset};
}
 function nombreEssaieRestant(){
    let essaie=5;
    function decrement(){ return (essaie>0) ? essaie-- : 0;}
     function reset(){essaie=5;} 
    function getEssaie(){return essaie;}
    return {decrement,getEssaie,reset};
 }

 let sc=score();
 let essaie=nombreEssaieRestant();

function retourner(element) {

    // sécurité : si on n’a pas le droit de cliquer → stop
    if (!canClick) return;

    //  empêcher de cliquer deux fois sur la même carte
    if (element === premierButton) return;

    //  retourner visuellement la carte
    element.classList.add("retourner");

    //  si aucune carte n’a encore ete cliquee → c’est la premiere
    if (premierButton === null) {
        premierButton = element;
        return; // on s’arrête ici
    }

    //  sinon → c’est la 2ᵉ carte
    secondButton = element;
    canClick = false; // on bloque les clicks pendant la comparaison

    //  comparaison des symboles
    if (premierButton.dataset.symbol === secondButton.dataset.symbol) {

        //  bonne paire
        sc.increment();
        scoreSpan.textContent = formatElement(sc.getscore());
        // appel la fonction qui verifie si on a gagné 
         checkWin();
        // reset pour la prochaine paire
        premierButton = null;
        secondButton = null;
        canClick = true;

    } else {

        //  mauvaise paire → on referme après un délai
        setTimeout(() => {
            premierButton.classList.remove("retourner");
            secondButton.classList.remove("retourner");

            premierButton = null;
            secondButton = null;
            canClick = true;
            essaie.decrement()
            nombreEssaieRestantSpan.textContent=formatElement(essaie.getEssaie());
            if(essaie.getEssaie()===0){
             gameOver();
             }
        }, 1000);

    }
    
    
}
 


 // cette  fonction melange les tableaux de symbol et de boutton et , remplit les boutons avec les différents symbols 
function melangerEtRemplirElement(){
    const symbolsMixte=melangerTableau(arraySymbols);
    btns.forEach((btn,index) => {
    ajouterdataAttribut(btn,symbolsMixte[index]); 
   
  }); 
}
window.winDebug = win;
function checkWin() {
  if (sc.getscore()===8) {
    win();
  }
}

function win(){
   stopGame();
   winElement.classList.remove("hidden");
}

function stopGame(){
    canClick=false;
}

function gameOver(){ 
 stopGame();
//  btnsGrid.style.display="none";
//  zoneText.style.display="none";
scSpan.textContent=`${formatElement(sc.getscore())} point(s)`;
overlay.classList.remove("hidden");


}
function resetDonne(){
     sc.reset();
    essaie.reset();
    scoreSpan.textContent=formatElement(sc.getscore());
    nombreEssaieRestantSpan.textContent=formatElement(essaie.getEssaie());
}

function preparerNouvellePartie(){
   btns.forEach(btn=>{
      btn.classList.remove("retourner");
    });
    resetDonne();
}
function restart(){
   preparerNouvellePartie();
    overlay.classList.add("hidden");
    winElement.classList.add("hidden");
    btnStart.style.display="none";
    canClick=false;
    start();
}
// on met un seul ecouteur sur chaque bouton pas plusieur à chaque appel de start
btns.forEach(btn=>{
btn.addEventListener("click",() => retourner(btn));
});
 
function start(){
        canClick=true;
        melangerEtRemplirElement();
        btnStart.classList.add("cacher");
       // btnRestart.style.display="block";
}
function stopTotalyTheGame(){
   stopGame();
    preparerNouvellePartie();
    overlay.classList.add("hidden");
    winElement.classList.add("hidden");
    btnStart.classList.remove("cacher");
}
btnRestart.addEventListener("click",()=>restart());
btnRestartFromWin.addEventListener("click",()=>restart());
btnStop.addEventListener("click",()=>stopTotalyTheGame());
btnStopFromWin.addEventListener("click",()=>stopTotalyTheGame());
btnStart.addEventListener("click",()=>start());
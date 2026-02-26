const form = document.querySelector(".form-quizz");
let tableauResultats = [];
const reponses =['c', 'a', 'b', 'a', 'c'];
const titreeResultat = document.querySelector(".resultats h2");
const noteResultat = document.querySelector(".note");
const aideResultat = document.querySelector(".aide");
const toutesLesQuestions= document.querySelectorAll(".question-block");
let verifTableau= [];

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    for(i=1; i<6; i++){
        tableauResultats.push(document.querySelector(`input[name="q${i}"]:checked`).value);
    }
        verifFunc(tableauResultats);
        tableauResultats= [];
})
function verifFunc(tableauResultats){
    for (let a=0; a<5; a++){
        if(tableauResultats[a] === reponses[a]){
            verifTableau.push(true);
        }else{
            verifTableau.push(false);
        }
    }
    afficherResultats(verifTableau);
    couleursFunction(verifTableau);
    verifTableau= [];
}

function afficherResultats(tabCheck){
    const nbDeFautes = tabCheck.filter (el => el !== true).length;
    switch(nbDeFautes){
        case 0:
            titreeResultat.innerText= "Bravo, c'est un sans fautes !";
            aideResultat.innerText= '';
            noteResultat.innerText= '5/5';
            break;

        case 1:
            titreeResultat.innerText= "Vous y etes presque !";
            aideResultat.innerText= 'Retentez une autre reponse dans les cases rouges puis validez !';
            noteResultat.innerText= '4/5';
            break;
        case 2:
            titreeResultat.innerText= "Encore un effort";
            aideResultat.innerText= 'Retentez une autre reponse dans les cases rouges puis validez !';
            noteResultat.innerText= '3/5';
            break;
        case 3:
            titreeResultat.innerText= "Il reste quelques erreurs";
            aideResultat.innerText= 'Retentez une autre reponse dans les cases rouges puis validez !';
            noteResultat.innerText= '2/5';
            break;
        case 4:
            titreeResultat.innerText= "Peut mieux faire ! ";
            aideResultat.innerText= 'Retentez une autre reponse dans les cases rouges puis validez !';
            noteResultat.innerText= '1/5';
            break;
        case 5: 
            titreeResultat.innerText= "Peut mieux faire!";
            aideResultat.innerText= 'Retentez une autre reponse dans les cases rouges puis validez !';
            noteResultat.innerText= '0/5';
            break;
        default :
        'Woops, cas innatendu !';
    }
}
function couleursFunction(tabValBool){
    for (let j= 0 ; j<tabValBool.length;j++){
        if(tabValBool[j]===true){
            toutesLesQuestions[j].style.background= 'lightgreen';
        }else{
            toutesLesQuestions[j].style.background= '#ffb8b8';
            toutesLesQuestions[j].classList.add('echec');

            setTimeout(()=>{
                toutesLesQuestions[j].classList.remove('echec');
            }, 500)
        }
    }
}
toutesLesQuestions.forEach(item=>{
    item.addEventListener('click', () =>{
        item.style.background = "white";
    })
})
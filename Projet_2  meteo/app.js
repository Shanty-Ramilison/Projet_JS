const joursSemaine= ['Lundi', 'Mardi', 'Mercredi','Jeudi' ,'Vendredi','Samedi','Dimanche'];

let adj=new Date();
let options= {weekday: 'long'};
let jourActuel= adj.toLocaleDateString('fr-FR', options);

jourActuel= jourActuel.charAt(0).toUpperCase() + jourActuel.slice(1);

let tabJourEnOrdre= joursSemaine.slice(joursSemaine.indexOf(jourActuel)).concat(joursSemaine.slice(0, joursSemaine.indexOf(jourActuel)));

const CLEFAPI = import.meta.env.VITE_OPENWEATHER_KEY;
let resultatAPI;
const temps= document.querySelector(".temps");
const temperature =document.querySelector(".temperature");
const localisation = document.querySelector(".localisation");   
const heure= document.querySelectorAll(".heure-nom-prevision");
const tempPourH= document.querySelectorAll(".heure-prevision-valeur");

const joursDiv= document.querySelectorAll(".jour-prevision-nom");
const tempsJoursDiv= document.querySelectorAll(".jour-prevision-temp");
const imIcon = document.querySelector(".logo-meteo");

const overlay = document.querySelector(".overlay");

if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(position=>{
        let long= position.coords.longitude;
        let lat= position.coords.latitude;
        AppelAPI(long, lat);

    }, ()=>{
        alert("Vous avez refuse la geolocalisation veuillez l'activer ")
    })  
}
function AppelAPI(Long, Lat){
   fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${Lat}&lon=${Long}&units=metric&lang=fr&appid=${CLEFAPI}`)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        resultatAPI=data;

        temps.innerText= resultatAPI.weather[0].description;
        temperature.innerText= `${Math.trunc(resultatAPI.main.temp)} °C`;
        localisation.innerText= resultatAPI.name;

let heureActuele = new Date().getHours();
for(let i=0; i< heure.length; i++){
    let heureIncr = heureActuele + i*3;
    if(heureIncr >= 24){
        heure[i].innerText = `${heureIncr - 24} h`;
    } else {
        heure[i].innerText = `${heureIncr} h`;
    }
    let tempSimulee = Math.trunc(resultatAPI.main.temp) + (Math.random() * 6 - 3);
    tempPourH[i].innerText = `${Math.trunc(tempSimulee)} °C`;
}
for(let k=0 ; k<tabJourEnOrdre.length; k++){
    joursDiv[k].innerText = tabJourEnOrdre[k].slice(0, 3);
}
for (let m=0 ; m<7; m++){
    let tempJourSimulee = Math.trunc(resultatAPI.main.temp) + (Math.random() * 8 - 4);
    tempsJoursDiv[m].innerText = `${Math.trunc(tempJourSimulee)} °C`;
}

       // let heureActuele = new Date().getHours();

        //for(let i=0; i< heure.length; i++){
          //  let heureIncr= heureActuele+ i*3;
            //if(heureIncr>24){
              //  heure[i].innerText= `${heureIncr - 24} h`;
            //}else if(heureIncr===24){
              //  heure[i].innerText= "00 h";
            //}else{
                //heure[i].innerText= `${heureIncr} h`;
            //}
        //}
   //     for(let j=0; j<tempPourH.length; j++){
     //       tempPourH[j].innerText= `${Math.trunc(resultatAPI.hourly[j*3].temp)} °C`;
       // }
        //for(let k=0 ; k<tabJourEnOrdre.length; k++){
        //    joursDiv[k].innerText=tabJourEnOrdre[k].slice(0, 3);
        //}
        //for (let m=0 ; m<7; m++){
          //  tempsJoursDiv[m].innerText= `${Math.trunc(resultatAPI.daily[m +1].temp.day)} °C`;
       // }
       
        if (heureActuele >=6 && heureActuele<21){
            imIcon.src= `img/jour/${resultatAPI.weather[0].icon}.svg`;
        }else{
            imIcon.src= `img/nuit/${resultatAPI.weather[0].icon}.svg`;
        }
        overlay.classList.add("disparition");
    })
}


const form= document.querySelector('form');
const liste= document.querySelector('ul');
const input = document.querySelector('form input');

let ToutesLesTaches= [];

form.addEventListener('submit', event=>{
    event.preventDefault();

    const text= input.value.trim();
    if (text !==''){
        rajouterTache(text);
        input.value='';
    }
})
function rajouterTache(text){
    const todo={
        text,

        id: Date.now()
    }
    afficherListe(todo);
}
function afficherListe(todo){
    const item = document.createElement('li');
    item.setAttribute('data-key', todo.id);

    const input= document.createElement('input');
    input.setAttribute('type', 'checkbox');
    input.addEventListener('click', tacheFaite);
    item.appendChild(input);

    const txt = document.createElement('span');
    txt.innerText= todo.text;
    item.appendChild(txt);

    const btn = document.createElement('button');
    btn.addEventListener('click', supprimerTache);
    const img= document.createElement('img');
    img.setAttribute('src', 'img/fermer.svg');
    btn.appendChild(img);
    item.appendChild(btn);

    liste.appendChild(item);
    ToutesLesTaches.push(todo);
}

function tacheFaite(e){
    e.target.parentNode.classList.toggle('finDeTache');
}

function supprimerTache(e){
    const li = e.target.closest('li');

    ToutesLesTaches.forEach(el => {
        if (li.getAttribute('data-key') == el.id) {
            li.remove();
            ToutesLesTaches = ToutesLesTaches.filter(t => t.id != el.id);
        }
    });
}


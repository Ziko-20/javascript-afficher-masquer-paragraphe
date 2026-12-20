
window.onload=masq;


   /* ------------------------------------------------------------------------------------ */

let paragraphe = document.getElementById('texte');

let hide = document.getElementById('Masquer');

function masq(){
    let paragraphe = document.getElementById('texte');
    paragraphe.style.display="none";

}
function aff(){
    let paragraphe = document.getElementById('texte');
    
    paragraphe.style.display="block";

}
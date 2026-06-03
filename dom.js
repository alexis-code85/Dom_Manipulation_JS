
//Partie 1 Console

document.getElementById('dom').addEventListener('click', function(){
console.log(document.getElementById('titre2').textContent);
console.log(document.querySelectorAll('.titre').length);
const titres = document.querySelectorAll('.titre');
titres.forEach(function(element) { console.log(element.textContent); });
const balises = document.querySelectorAll('li');
balises.forEach(function(balises) { console.log(balises.textContent); });
});



//Partie 2 Modification HTML

document.getElementById('dom_modif').addEventListener('click', function() {
document.querySelector('h1').innerHTML="Bienvenue";
document.querySelector('h2').innerHTML="Exo JS";
document.querySelector('p').innerHTML="Voici quelques fonctions exécutées en javascript";
document.querySelector('ul li:nth-child(1)').innerHTML="Liste 1";
document.querySelector('ul li:nth-child(2)').innerHTML="Liste 2";
document.querySelector('ul li:nth-child(3)').innerHTML="Liste 3";
document.querySelector('ul li:nth-child(4)').innerHTML="Liste 4";
document.querySelector('ul li:nth-child(5)').innerHTML="Liste 5";
});



//Partie 3 Modification Style

document.getElementById('style').addEventListener('click', function (){
document.querySelector('h1').style.textAlign="center";
const titreColor = document.querySelectorAll('.titre');
titreColor.forEach(function(element) { element.style.color = "red"; });
document.querySelector('p').style.border='solid 1px black';
document.querySelector('p').style.padding="10px"
document.querySelector('ul').style.display="none";
});

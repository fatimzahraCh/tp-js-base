ex1
var x =5;
let y= 10;
const z =30;

 x=10;
 y= 20;
 z=40;//erreur ici on ne peux pas affecter a une variable constante 

// ex2
function testScope(){
    if(true){
        var a ="var visible partout";
        let b="let visible ici seulement";
    }
    console.log(a);//var est visible dans tout le bloc 
    // console.log(b);//let est visible uniquement a l'interieur du bloc if 
}
testScope();
// ex3
function sayHello(name){
    return `Bonjour ${name}`;
}
const sayHelloArrow = (name)=> `Bonjour $(name)`;
console.log(sayHello("kawtar"));
console.log(sayHelloArrow("Fz"));// arrow function n'affiche pas le nom 
//ex4 
const person = {
name:"Sara",
sayHello: function () {
console.log("Bonjour"+ this.name);
},
sayHelloArrow: () => {
console.log("Bonjour" + this.name);
},
};
person.sayHello();
person.sayHelloArrow();//Bonjour undefined

//Import / Export de modules (ES6)
import message, { PI, carre } from "./mathUtils.js";
message(); 
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

//Tableaux et méthodes modernes
//Ex 5:Manipulation de base
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");//on ajoute kiwi a la table 
fruits.pop();//on le retire
console.log(fruits);//au final affichage de pomme, banane, orange 
//Ex 6: map, filter, reduce
const nums = [1, 2, 3, 4, 5];
console.log(nums.map(n => n * 2)); //affichage du tableau avec les valeurs 2,4,6,8,10
console.log(nums.filter(n =>n % 2 === 0));//affichage du tableau avec les valeurs 2,4
console.log(nums.reduce((sum, n) =>sum + n, 0));//la somme est 15
//Ex 7: find, some, every

//deja nums n'est pas declarer in case on l'a declare 
const nums1 = [1, 2, 3, 4, 5];
console.log(nums1.find(n => n > 3));//c'est 4 le 1er chiffre > 3
console.log(nums1.some(n => n <0));//retourne false aucun de ces chiffres n'est <0
console.log(nums1.every(n => n > 0));//retourne true tous les chiffres sont >0
//Objets et déstructuration
//Exercice 8
const user = { id: 1, name: "Ali", city:"Rabat" };
// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);//ali habite a rabat
// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);//ali
console.log(rest);//{id:1 , city:'rabat'}
//Asynchronisme et Promesses
//Ex9:Promise simple
const p = new Promise((resolve) => {
setTimeout(() =>resolve("Opération terminée"), 2000);
});//on attend 2000ms avent l'affichage
p.then(result => console.log(result));//operation terminee
//Exercice 10 – async/await
async function getUsers() {
try {
const res = await
fetch("https://jsonplaceholder.typicode.com/users");//Envoie une requete HTTP pour recuperer les users
const data = await res.json();//Transforme la réponse (res) en objet JavaScript
console.log(data);//Affichage de la liste complete des users
} catch (e) {
console.error("Erreur :", e.message);//en cas d'echec un msg d'erreur s'affichera 
}
}
getUsers();
//Fonctions avancées et opérateurs modernes
//Ex11:Template literals
const name1 = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name1}, il est ${hour}h`);//Bonjour nadia , il est 17h
//Ex 12:Spread / Rest
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);//[1,2,3,4]
function sum(...numbers) {
return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));//10
//Ex13 Optional chaining et Nullish coalescing
const settings = { theme: null };
console.log(settings.theme ?? "light"); //?? permet de voir si la valeur est null et theme ici c'est null donc le resultat sera light
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email);//? permet d'acceder meme si la propriete n'existe pas , ca renvoie x@y.com 
console.log(user2.address?.city); //user2.address n’existe pas , ca renvoie undefined
//Gestion des produits
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);//filter les produits dont la date est > a la date actuelle et les stockes dans tableau valides 

const total = valides.reduce((s, p) => s + p.prix, 0);//ici reduce parcours le tableau valides et additionne le prix 

console.log("Produits valides :", valides);
//Produits valides : [
 // { nom: 'Lait', prix: 10, expireLe: '2025-12-01' },
  //{ nom: 'Jus', prix: 8, expireLe: '2026-02-15' }]
console.log("Total :", total, "DH");//18

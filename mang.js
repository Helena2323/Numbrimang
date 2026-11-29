const arv = Math.floor(Math.random() * 10) + 1;

const vastus = prompt("Arva ära arv ühest kümneni!");

if (Number(vastus) === arv) {
console.log("Tubli! Arvasid õigesti!");
} else {
console.log("Vale arv! Õige vastus oli " + arv);
}
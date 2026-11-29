let maksimum = null;

while (maksimum === null) {
  const sisend = prompt("Sisesta maksimaalne arv (positiivne täisarv):");

  if (sisend === null) {
    console.log("Mäng lõpetati.");
    break;
  }

  const puhastatudSisend = sisend.trim();
  const sisestatudMaksimum = Number(puhastatudSisend);

  if (
    /^\+?\d+$/.test(puhastatudSisend) &&
    Number.isSafeInteger(sisestatudMaksimum) &&
    sisestatudMaksimum > 0
  ) {
    maksimum = sisestatudMaksimum;
  } else {
    console.log("Palun sisesta positiivne täisarv.");
  }
}

if (maksimum !== null) {
  const arv = Math.floor(Math.random() * maksimum) + 1;
  const vastus = prompt("Arva ära arv vahemikus 1 kuni " + maksimum + "!");

  if (Number(vastus) === arv) {
    console.log("Tubli! Arvasid õigesti!");
  } else {
    console.log("Vale arv! Õige vastus oli " + arv);
  }
}
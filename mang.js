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
  const maxKatseid = 5;
  let kasutatudKatseid = 0;

  while (kasutatudKatseid < maxKatseid) {
    const sisend = prompt("Arva ära arv vahemikus 1 kuni " + maksimum + "!");

    if (sisend === null) {
      console.log("Mäng lõpetati.");
      break;
    }

    const puhastatudSisend = sisend.trim();
    const pakkumine = Number(puhastatudSisend);

    if (
      !/^\+?\d+$/.test(puhastatudSisend) ||
      !Number.isSafeInteger(pakkumine) ||
      pakkumine < 1 ||
      pakkumine > maksimum
    ) {
      console.log("Palun sisesta täisarv vahemikus 1 kuni " + maksimum + ".");
      continue;
    }

    kasutatudKatseid++;

    if (pakkumine === arv) {
      console.log("Tubli! Arvasid õigesti!");
      console.log("Kasutasid " + kasutatudKatseid + " katset.");
      break;
    }

    if (pakkumine < arv) {
      console.log("Liiga väike!");
    } else {
      console.log("Liiga suur!");
    }

    const allesKatseid = maxKatseid - kasutatudKatseid;
    console.log("Katseid alles: " + allesKatseid);

    if (allesKatseid === 0) {
      console.log("Õige arv oli " + arv + ". Mäng läbi.");
      break;
    }
  }
}
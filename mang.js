const fs = require("node:fs");

function loeEdetabel() {
  try {
    return JSON.parse(fs.readFileSync("edetabel.json", "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

function salvestaTulemus(nimi, maksimum, katseid) {
  const tulemused = loeEdetabel();
  tulemused.push({ nimi, maksimum, katseid });

  const raskusastmeTulemused = tulemused
    .filter((tulemus) => tulemus.maksimum === maksimum)
    .sort((a, b) => a.katseid - b.katseid)
    .slice(0, 10);
  const muudTulemused = tulemused.filter(
    (tulemus) => tulemus.maksimum !== maksimum
  );

  fs.writeFileSync(
    "edetabel.json",
    JSON.stringify([...muudTulemused, ...raskusastmeTulemused], null, 2)
  );
}

function kuvaEdetabel(maksimum) {
  const tulemused = loeEdetabel()
    .filter((tulemus) => tulemus.maksimum === maksimum)
    .sort((a, b) => a.katseid - b.katseid)
    .slice(0, 10);

  console.log("Edetabel (maksimum " + maksimum + "):");

  if (tulemused.length === 0) {
    console.log("Tulemusi pole veel.");
    return;
  }

  console.log("Koht | Mängija | Katsed");
  console.log("-----|---------|-------");
  tulemused.forEach((tulemus, index) => {
    console.log(index + 1 + " | " + tulemus.nimi + " | " + tulemus.katseid);
  });
}

let nimi = null;

while (nimi === null) {
  const sisend = prompt("Sisesta mängija nimi:");

  if (sisend === null) {
    console.log("Mäng lõpetati.");
    break;
  }

  const puhastatudSisend = sisend.trim();

  if (puhastatudSisend.length > 0) {
    nimi = puhastatudSisend;
  } else {
    console.log("Nimi ei tohi olla tühi.");
  }
}

let maksimum = null;

while (nimi !== null && maksimum === null) {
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

if (nimi !== null && maksimum !== null) {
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
      salvestaTulemus(nimi, maksimum, kasutatudKatseid);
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

  kuvaEdetabel(maksimum);
}
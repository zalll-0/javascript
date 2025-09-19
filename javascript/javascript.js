// Funktio, joka vaihtaa kappaleen tekstin värin punaiseksi
function vaihdaVari() {
    document.getElementById("muokattava").style.color = "red";
}

// Funktio, joka vaihtaa kappaleen tekstin uuteen
function vaihdaTeksti() {
    document.getElementById("muokattava").innerHTML = "Teksti on nyt vaihdettu!";
}

// EHTOLAUSE: Tarkistetaan onko luku alaikäinen vai täysi-ikäinen
let luku = 17;

if (luku < 18) {
    document.getElementById("ikaTulos").innerHTML = "Alaikäinen";
} else {
    document.getElementById("ikaTulos").innerHTML = "Täysi-ikäinen";
}

// WHILE-LOOPPI: Tulostetaan "Huhuu?!" viisi kertaa
let i = 0;
let huhuuTeksti = "";

while (i < 5) {
    huhuuTeksti += "Huhuu?!<br>";
    i++;
}

document.getElementById("huhuu").innerHTML = huhuuTeksti;

// FOR-LOOP: Käydään lista eläimiä läpi ja lisätään huutomerkki
const elaimet = ["Koira", "Kissa", "Hevonen", "Hiiri", "Marsu"];
let listaTuloste = "";

for (let j = 0; j < elaimet.length; j++) {
    listaTuloste += elaimet[j] + "!<br>";
}

document.getElementById("lista").innerHTML = listaTuloste;

// FUNKTIO: Tervehdys omalla nimellä
function tervehdi(etunimi, sukunimi) {
    return "Hei " + etunimi + " " + sukunimi;
}

const tervehdys = tervehdi("Matti", "Meikäläinen");
document.getElementById("tervehdys").innerHTML = tervehdys;

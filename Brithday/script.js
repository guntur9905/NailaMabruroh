const openBtn = document.getElementById("openBtn");
const loading = document.getElementById("loading");
const main = document.getElementById("main");
const music = document.getElementById("music");
const video = document.getElementById("video");

function typingEffect() {
  const text = `Selamat ulang tahun, Naila Mabruroh ❤️

Heyooowwwwwwwwww Lalaaaaa
Cieeee sekarang dan 20 thn yaaa
Selamat yaa Laalaaaaaa

Semoga Lala sehat selalu, panjang umur, lancar rezekinya, bahagia selalu ya pinter, dan dipermudah segala urusan dunia dan akhiratnya. Semoga impian kamu tercapai jugaa


Akuuuu senenggg banget bisa ikut ngerayain ulang tahun kamu. Ini pengalaman seumur hidup aku, aku ngerayain orang yang aku sayang yang dia bukan keluarga aku tapi udah aku anggap sebagai keluargaa.


Tetap semangat ya pinterr, nanti kita lewatin semuanya bareng-bareng keyy. Jangan takut untuk libatin aku disetiap langkah kamu yaaaaa.


Oiyaa aku berdoa semoga di umur kamu yang 20 ini makin rajin mandi, tida galak lagi sama aku.
Tetep jadi Lala yang aku kenal yaa. Lala yang lucu, pinter, baik, random, cantik, manis, dll


Terima kasih sudah hadir dan menjadi orang yang istimewa.

Fakyuuu lalaaaaaa

Semoga hari-harimu selalu dipenuhi kebahagiaan. ❤️`;

  let i = 0;
  const p = document.getElementById("typing");

  const interval = setInterval(() => {
    p.innerHTML += text.charAt(i);
    i++;

    if (i >= text.length) {
      clearInterval(interval);
    }
  }, 50);
}

openBtn.addEventListener("click", () => {
  loading.style.display = "none";
  main.style.display = "block";

  music.play().catch(() => {});

  video.muted = true;
  video.loop = true;
  video.play().catch(() => {});

  typingEffect();
});
let score = 0;

// SOUND
function playSound(src){

  const sound = new Audio(src);

  sound.volume = 1;

  sound.play().catch(function(e){
    console.log(e);
  });

}

// SOUND BUTTON
function playClick(){

  playSound("sound/buttonclik.mp3");

}

// PINDAH HALAMAN
function goPage(event, page){

  // hentikan href default
  event.preventDefault();

  // bunyikan klik
  playClick();

  // pindah halaman
  setTimeout(function(){

    window.location.href = page;

  }, 200);

}

// QUIZ
function cekJawaban(button, benar){

  let semuaTombol =
    button.parentElement.querySelectorAll("button");

  semuaTombol.forEach(function(btn){

    btn.disabled = true;

  });

  if(benar){

    button.style.background = "green";

    playSound("sound/benar.mp3");

    score += 10;

    alert("Yey! Jawaban Benar 🎉");

  }else{

    button.style.background = "red";

    playSound("sound/salah.mp3");

    alert("Jawaban Masih Salah 😢");
  }

  document.getElementById("score").innerHTML =
    "Skor: " + score;
}
function cekEssay(idInput, jawabanBenar){

  let input = document.getElementById(idInput);

  let jawaban = input.value.trim();

  if(jawaban === jawabanBenar){

    playSound("sound/benar.mp3");

    score += 10;

    alert("Jawaban Benar 🎉");

    input.disabled = true;

  }else{

    playSound("sound/salah.mp3");

    alert("Jawaban Salah 😢");
  }

  document.getElementById("score").innerHTML =
    "Skor: " + score;
}

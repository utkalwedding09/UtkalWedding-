/*
  QUICK CUSTOMIZATION:
  Change the values below. Save the file and upload it to GitHub again.
  For music, add your own licensed MP3 file named "music.mp3" beside index.html.
*/
const weddingDetails = {
  bride: "Bride Name",
  groom: "Groom Name",
  date: "DD · MONTH · YYYY",
  time: "At 7:00 PM onwards",
  venue: "Your Wedding Venue\nCity, State",
  map: "https://maps.google.com/"
};

document.getElementById("brideName").textContent = weddingDetails.bride;
document.getElementById("groomName").textContent = weddingDetails.groom;
document.getElementById("weddingDate").textContent = weddingDetails.date;
document.getElementById("weddingTime").textContent = weddingDetails.time;
document.getElementById("venue").innerHTML = weddingDetails.venue.replace(/\n/g, "<br>");
document.getElementById("mapLink").href = weddingDetails.map;

const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
document.getElementById("openInvite").addEventListener("click", () => {
  intro.classList.add("opened");
  window.setTimeout(() => {
    intro.style.display = "none";
    invitation.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "smooth"});
  }, 1450);
});

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "♫ PAUSE MUSIC";
    } catch (error) {
      musicButton.textContent = "ADD music.mp3 FIRST";
    }
  } else {
    music.pause();
    musicButton.textContent = "♫ PLAY MUSIC";
  }
});

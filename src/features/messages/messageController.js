import { users } from "../../data/users.js";

export function initMessages() {
  const massagediv = document.querySelector(".full-massage");
  const massagebtn = document.querySelector("#mass");
  const back = document.querySelector("#arrow");

  massagebtn.addEventListener("click", function () {
    massagediv.style.display = "none";
  });

  back.addEventListener("click", function () {
    massagediv.style.display = "block";
  });

  let blank = "";
  users.slice(1).forEach(function (mass, idx) {
    blank = blank + ` <div class="massage">
                    <div id="${idx}" class="overlay"></div>
                    <div id="namemassageimg">
                        <img src="${mass.dp}" alt="">
                        <div id="namemassage">
                            <h2>${mass.username}</h2>
                            <p>hello kaise ho aap</p>
                        </div>
                    </div>
                    <h2 id="camera"><i class="ri-camera-line"></i></h2>
                </div>`;
  });

  const massageUsers = document.querySelector(".massageUsers");
  massageUsers.innerHTML = blank;

  const overlays = document.querySelectorAll(".overlay");
  const chatting = document.querySelector(".chatting-full");

  overlays.forEach(function (overlay) {
    overlay.addEventListener("click", function (dets) {
      const targetid = users[0];
      chatting.style.display = "none";
    });
  });
}

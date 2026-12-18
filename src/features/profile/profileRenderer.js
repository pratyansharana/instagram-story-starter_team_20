
import { users } from "../../data/users.js";

export function renderProfiles() {
  let khali = "";

  users.forEach(function (dets) {
    khali = khali + `  <div class="profile">
                <div class="profile-logo">
                   <div class="profile-name">
                       <img src="${dets.dp}" alt="">
                       <p>${dets.city} <br> <span>${dets.username}</span></p>
                   </div>
                   <h1><i class="ri-more-2-line"></i></h1>
                </div>
                <img src="${dets.dp}" alt="">
                <div id="image-bottom-1">
                   <div id="left">
                       <div id="bottom">
                           <h3><i class="ri-heart-3-line"></i></h3>
                           <h2>${dets.share}</h2>
                       </div>
                       <div id="bottom">
                           <h1><i class="ri-chat-1-line"></i></h1>
                           <h2>${dets.like}</h2>
                       </div>
                      <div id="bottom">
                        <h1><i class="ri-send-plane-line"></i></h1>
                        <h2>${dets.share}</h2>
                       </div>
                   </div>
                   <h1><i class="ri-bookmark-line"></i></h1>
                </div>
            </div>`;
  });

  const profiles = document.querySelector("#profiles");
  profiles.innerHTML = khali;
}

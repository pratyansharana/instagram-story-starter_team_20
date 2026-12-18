import { users } from "../../data/users.js";

export function initStories() {
  let clutter = "";

  users.forEach(function (elem, idx) {
    clutter = clutter + ` <div class="story-div">
             <div class="story">
                <img id="${idx}" src="${elem.dp}" alt="">
             </div>
            <h3 class="name">${elem.username}</h3>
        </div>`;
  });

  const storiya = document.querySelector("#storiya");
  const full = document.querySelector(".full-story");
  const dp = document.querySelector(".dp-full");
  const growth = document.querySelector("#growth");
  const username = document.querySelector(".username-full h4");
  const closeStory = document.querySelector("#close-story");

  closeStory.addEventListener("click", function (event) {
    event.stopPropagation();
    full.style.display = "none";
  });

  let time = 0;
  let currentStoryIndex = 0;
  let storyInterval = null;
  let storyTimeout = null;

  function showStory(index) {
    currentStoryIndex = index;
    const targetObject = users[currentStoryIndex];

    full.style.display = "block";
    full.style.backgroundImage = `url(${targetObject.story})`;
    dp.style.backgroundImage = `url(${targetObject.dp})`;
    username.innerHTML = `${targetObject.username}`;
  }

  storiya.innerHTML = clutter;

  storiya.addEventListener("click", function (dets) {
    const targetObject = users[0];
    full.style.display = "block";
    full.style.backgroundImage = `url(${targetObject.story})`;
    dp.style.backgroundImage = `url(${targetObject.dp})`;
    username.innerHTML = `${targetObject.username}`;

    storyInterval = setInterval(function () {
      time++;
      growth.style.width = "0%";
    }, 30);

    setTimeout(function () {
      clearInterval(storyInterval);
      time = 0;
      full.style.display = "none";
    }, 3000);

    full.addEventListener("click", function (dets) {
      var clickPosition = dets.clientX;
      var screenWidth = full.clientWidth;

      if (clickPosition > screenWidth / 2) {
        if (currentStoryIndex < users.length - 1) {
          showStory(currentStoryIndex);
        }
      } else {
        if (currentStoryIndex > 0) {
          showStory(currentStoryIndex);
        }
      }
    });
  });

}

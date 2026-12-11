/*
  A LITTLE SOMETHING FOR YOU

  Dates use South African time:
  Africa/Johannesburg.

  Each surprise unlocks at midnight.
  Earlier surprises remain unlocked.
*/

const surprises = [
  {
    day: 21,
    dateLabel: "21 DECEMBER",
    title: "A little hello",
    icon: "✉",
    message: `Hey, my love. ❤️

So, this is your first little surprise. I thought I'd leave you something to open each day while I'm away, just so you have a little reminder of me😂

I know I won't be around to call you as often as I'd like, but that doesn't mean you're any less on my mind. I'll probably find myself wanting to tell you about the most random things, or wishing I could hear your voice like I usually do.

I hope whenever you open one of these little surprises, it puts a smile on your face, even if it's just a small one.

I really do enjoy having you in my life, and I'm glad we found our way to talking like this. You have a way of making even an ordinary day feel a little more special.

Anyway, I won't make this first one too long. There are still a few more surprises waiting for you.

Just remember that someone's thinking about you. ❤️`
  },

  {
    day: 22,
    dateLabel: "22 DECEMBER",
    title: "Why you're my favourite person",
    icon: "♡",
    message: `I was thinking about what to write for this one, and I realised there's actually quite a lot I could say.

You make me smile so easily, sometimes without even realising you're doing it. It could be something silly you say, a random conversation we have, or just seeing your name pop up on my phone. Somehow, you always manage to put a smile on my face.

I find myself looking forward to hearing from you, whether it's a message, a call, or just hearing about how your day went. Even when I don't have anything particularly interesting to say, I still want to talk to you.

And that's one of my favourite things about us. We can talk about absolutely nothing, go from one random topic to another, tease each other, laugh at the most ridiculous things, and somehow I never get tired of it.

I love all your little quirks, your personality, the way you tease me, and all those little things that make you you. Even the things you probably don't think twice about are things I find myself appreciating.

You've become someone I genuinely look forward to having in my day. Someone I want to tell things to, share little moments with, and get to know more and more.

I don't think you realise just how much happiness you bring into my days, but I hope this gives you a little idea.

So, if you ever wonder why you're my favourite person, well... this is a pretty good start. ❤️`
  },

  {
    day: 23,
    dateLabel: "23 DECEMBER",
    title: "A little note for you",
    icon: "💌",
    message: `Hey, my love. ❤️

I thought I'd leave you another little note today because, well, I miss you.

It's funny how quickly someone can become part of your everyday routine. I'm so used to talking to you, hearing your voice and sharing all the random little things with you that not having that for a few days feels a little strange.

I probably won't get to call you until I'm back, so I thought these little messages would be a nice way to stay in touch in my own little way. 😂

I also haven't forgotten about the time you casually called me "mine". 😂

I'm still wondering when exactly that happened. I mean, nobody even gave me a warning or asked me to sign anything. But I suppose I can't complain too much, especially considering I quite liked the sound of it. 🙈❤️

Jokes aside, I really do miss hearing your voice, our little calls and getting to hear about your day. I can't wait until I'm back and we can catch up properly again. ❤️

I hope you're having a lovely day, my love. I can't wait to be back and hear all about everything I've missed.

Until then, just know that you're appreciated, you're special to me, and you're very much on my mind. ❤️`
  },

  {
    day: 24,
    dateLabel: "24 DECEMBER",
    title: "A Few Things I Like About You",
    icon: "🌷",
    message: `Hey, my love. ❤️

I thought I'd use today's little surprise to tell you a few things I really like about you.

I love how easy it is to talk to you, how we can go from one random topic to another, tease each other and somehow always find something to laugh about.

I enjoy hearing about your day, listening to your stories and getting to know all the little things that make you who you are.

And that night we were on a call and you took your medication? 😂❤️ That was honestly the cutest you've ever been. I know you find it weird or awkward, but I found you very adorable. I still stand by that. 😂

I also love how you can make me smile without even trying. Sometimes it's something you say, sometimes it's just hearing your voice, and sometimes it's simply seeing a message from you pop up.

I'm really enjoying getting to know you, and I hope you know that I appreciate having you in my life.

There's still so much I'd like to learn about you, and I'm looking forward to every little bit of it.

❤️`
  },

  {
    day: 25,
    dateLabel: "25 DECEMBER",
    title: "One last little surprise",
    icon: "✧",
    message: `Hey, my love. ❤️

And just like that, we've reached the last little surprise.

I wanted to leave you with one more message before this little series comes to an end.

I hope these past few days have made you smile, because that was honestly the whole idea behind them. I wanted to do something a little different, something you could open each day and hopefully look forward to.

I know I say it quite often, but I really do like you. I like talking to you, hearing your voice, making you laugh and getting to know you more with every conversation.

And hopefully, very soon, I won't have to settle for just hearing your voice through a call. 😂❤️

Thank you for being you, for making my days a little brighter and for giving me so many reasons to smile.

I hope you enjoyed these little surprises as much as I enjoyed putting them together for you.

One last thing: you're very special to me, my love. Never forget that. ❤️`
  }
];

const TIME_ZONE = "Africa/Johannesburg";

const grid = document.getElementById("dayGrid");
const progressText = document.getElementById("progressText");
const countdownLabel = document.getElementById("countdownLabel");

const modalBackdrop = document.getElementById("modalBackdrop");
const closeModal = document.getElementById("closeModal");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");


/* SOUTH AFRICAN DATE */

function southAfricanDateParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const get = type =>
    parts.find(part => part.type === type).value;

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day"))
  };
}


function dateKey(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}


function todayKey() {
  const today = southAfricanDateParts();

  return dateKey(
    today.year,
    today.month,
    today.day
  );
}


/* UNLOCK SYSTEM */

function unlockKey(day) {
  return dateKey(2026, 12, day);
}


// Change to true to test all five surprises.
// Change back to false before publishing.

const TESTING_MODE = false;


function isUnlocked(item) {
  return TESTING_MODE || todayKey() >= unlockKey(item.day);
}


/* DISPLAY SURPRISE CARDS */

function renderDays() {
  grid.innerHTML = "";

  let unlockedCount = 0;

  surprises.forEach((item, index) => {
    const unlocked = isUnlocked(item);

    if (unlocked) {
      unlockedCount++;
    }

    const card = document.createElement("button");

    card.type = "button";

    card.className = `day-card ${
      unlocked ? "unlocked" : "locked"
    }`;

    card.disabled = !unlocked;

    card.innerHTML = `
      <span class="day-number">
        DAY ${index + 1} · DEC ${item.day}
      </span>

      <span class="day-icon">
        ${item.icon}
      </span>

      <span class="day-title">
        ${item.title}
      </span>

      <span class="day-status">
        ${
          unlocked
            ? "✧ Open your surprise"
            : `🔒 Opens on ${item.day} December`
        }
      </span>
    `;

    if (unlocked) {
      card.addEventListener("click", () => {
        openSurprise(item);
      });
    }

    grid.appendChild(card);
  });

  progressText.textContent =
    `${unlockedCount} of 5 unlocked`;
}


/* OPEN SURPRISE */

function openSurprise(item) {
  document.getElementById("modalDate").textContent =
    item.dateLabel;

  document.getElementById("modalTitle").textContent =
    item.title;

  document.getElementById("modalMessage").textContent =
    item.message;

  modalBackdrop.classList.add("open");

  modalBackdrop.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}


/* CLOSE SURPRISE */

function closeSurprise() {
  modalBackdrop.classList.remove("open");

  modalBackdrop.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


closeModal.addEventListener("click", closeSurprise);


modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) {
    closeSurprise();
  }
});


document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeSurprise();
  }
});


/* COUNTDOWN */

function getTargetDate() {
  // Midnight on 21 December in South Africa.
  return new Date("2026-12-20T22:00:00.000Z");
}


function setCountdown(days, hours, minutes, seconds) {
  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}


function updateCountdown() {
  const today = southAfricanDateParts();

  const todayDate = dateKey(
    today.year,
    today.month,
    today.day
  );

  const firstDay = unlockKey(21);
  const lastDay = unlockKey(25);

  const now = new Date();


  // Before 21 December.

  if (todayDate < firstDay) {
    const difference = Math.max(
      0,
      getTargetDate().getTime() - now.getTime()
    );

    countdownLabel.textContent =
      "The first surprise unlocks in";

    setCountdown(
      Math.floor(difference / 86400000),

      Math.floor(
        (difference % 86400000) / 3600000
      ),

      Math.floor(
        (difference % 3600000) / 60000
      ),

      Math.floor(
        (difference % 60000) / 1000
      )
    );

    return;
  }


  // Between 21 and 24 December.

  if (todayDate <= lastDay && today.day < 25) {
    countdownLabel.textContent =
      "Your next little surprise unlocks in";

    const nextUnlock = new Date(
      `2026-12-${String(today.day + 1).padStart(2, "0")}T00:00:00+02:00`
    );

    const difference = Math.max(
      0,
      nextUnlock.getTime() - now.getTime()
    );

    setCountdown(
      Math.floor(difference / 86400000),

      Math.floor(
        (difference % 86400000) / 3600000
      ),

      Math.floor(
        (difference % 3600000) / 60000
      ),

      Math.floor(
        (difference % 60000) / 1000
      )
    );

    return;
  }


  // All surprises are unlocked.

  countdownLabel.textContent =
    "All five little surprises are unlocked ♡";

  setCountdown(0, 0, 0, 0);
}


/* MUSIC PLAYER */

musicButton.addEventListener("click", async () => {

  if (backgroundMusic.paused) {

    try {
      await backgroundMusic.play();

      musicIcon.textContent = "Ⅱ";

      musicLabel.textContent = "Pause our song";

    } catch (error) {

      musicLabel.textContent = "Add your song first";

    }

  } else {

    backgroundMusic.pause();

    musicIcon.textContent = "♫";

    musicLabel.textContent = "Play our song";

  }

});


/* START WEBSITE */

renderDays();

updateCountdown();


setInterval(() => {
  updateCountdown();
  renderDays();
}, 1000);
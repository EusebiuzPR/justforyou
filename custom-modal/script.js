const errorModal = document.getElementById("error-modal");
const modalMessage = document.getElementById("modal-message");
const button = document.getElementById("close-modal");
const openModal = document.getElementById("open-modal");



const errorMessages = [
    "You are beautiful, never forget that. 🌷💗",
    "Someone is thinking about you right now. 💭❤️",
    "You deserve the whole universe. 🌌✨",
    "Sending you the biggest hug! 🫂💕",
    "Your smile makes everything better. 😊💖",
    "You are someone's favorite person. 🥰",
    "Just a reminder: you are precious. 💎",
    "Keep shining, beautiful! ✨🌸",
    "You deserve flowers today. 💐",
    "I hope you feel loved today. ❤️",
    "You make the world more beautiful. 🌎💕",
    "Don't forget how amazing you are. 🦋",
    "You deserve endless happiness. 🌷💜",
    "Someone thinks you're absolutely adorable. 🥹",
    "Your happiness matters. 💖",
    "You are a whole masterpiece. 🎨✨",
    "A little kiss for you! 😘💋",
    "I hope today treats you like a queen. 👑",
    "You deserve soft days and warm hugs. 🧸",
    "You are more special than you know. 💗",
    "If you were a flower, you'd be my favorite. 🌹",
    "Sending you a pocket full of love. 💌",
    "You look beautiful even on your worst days. 🌸",
    "You deserve to be spoiled with love. 🎀",
    "Never stop being your wonderful self. 🦋",
    "You are someone's answered prayer. 🙏❤️",
    "I wish you could see yourself through my eyes. 🥹💕",
    "You make ordinary moments magical. ✨",
    "Here's a reminder that you're loved. 💞",
    "You deserve a thousand kisses. 😘💋",
    "You are sunshine on a cloudy day. ☀️",
    "Your existence is a beautiful thing. 🌷",
    "Keep that pretty smile going. 😊🌸",
    "You are one of a kind. 💎",
    "I hope someone makes you blush today. 🤭💕",
    "You deserve a love that feels like home. 🏡❤️",
    "A hug is waiting for you here. 🫂",
    "You are prettier than a sunset. 🌅💗",
    "May your heart always feel safe. 🕊️",
    "You deserve all the little things that make you happy. 🎀",
    "You are a blessing in disguise. 🌹",
    "Sending you virtual forehead kisses. 😚",
    "You deserve to feel like a princess. 👸💜",
    "Don't let anyone dim your sparkle. ✨",
    "I hope you have a beautiful day, gorgeous. 🌺",
    "You are loved more than words can explain. ❤️",
    "Remember to take care of yourself. 🧴💕",
    "You deserve butterflies in your stomach. 🦋",
    "You make hearts smile. 💓",
    "If hugs were flowers, you'd get a whole garden. 💐🫂",
    "You are someone's favorite notification. 📱💕",
    "May your day be as lovely as you are. 🌸",
    "You deserve princess treatment. 👑🎀",
    "Sending you kisses from wherever I am. 💋",
    "You are a beautiful soul. 🕊️💗",
    "I hope you never forget your worth. 💎",
    "You deserve a lifetime of happy moments. 🥰",
    "You are magic in human form. 🪄✨",
    "Someone is lucky to have you. ❤️",
    "Keep being beautiful inside and out. 🌷",
    "You are stronger than you think. 💪💜",
    "Take a deep breath, beautiful. Everything will be okay. 🌸",
    "You deserve peace, love, and happiness. 🕊️",
    "Your dreams are worth chasing. 🌙✨",
    "Never underestimate your magic. 🪄",
    "You make life a little sweeter. 🍓💕",
    "Today is another chance to shine. ☀️",
    "You are doing better than you think. 🥹",
    "Sending you positive energy. 🌈💗",
    "You deserve the softest kind of love. 🧸",
    "Your heart is something special. 💖",
    "Keep blooming at your own pace. 🌻",
    "You are a walking masterpiece. 🎨💜",
    "Don't forget to give yourself some love. 💆‍♀️",
    "You make everything feel a little warmer. ☀️",
    "A little reminder: you matter. 💌",
    "You deserve a thousand reasons to smile. 😊",
    "Your presence is a gift. 🎁💕",
    "I hope life surprises you with something beautiful. 🌷",
    "You are someone's favorite hello. 🥰",
    "You deserve to be someone's first choice. ❤️",
    "Sending you a million tiny kisses. 😘",
    "You are sweeter than chocolate. 🍫💗",
    "Your smile should be illegal. It's too cute! 🤭",
    "Stop being so adorable! 🥹💕",
    "Warning: you're dangerously cute. 🚨💖",
    "If beauty were a crime, you'd be serving life. 😂👑",
    "You owe the world one beautiful smile today. 😊",
    "I hope your coffee is as sweet as you. ☕💗",
    "You deserve a whole bouquet, not just one flower. 💐",
    "You are my favorite kind of sunshine. 🌞",
    "Sending you a virtual bear hug. 🐻🫂",
    "You make my heart do little flips. 💓",
    "If I could, I'd send you a thousand roses. 🌹",
    "You are worth every beautiful thing in this world. 🌍💜",
    "Never forget how loved and appreciated you are. 🥰",
    "I hope something wonderful happens to you today. ✨",
    "You deserve love that never makes you question it. ❤️",
    "Keep smiling, the world looks better that way. 🌸",
    "One last thing: you're absolutely amazing! 💜🦋"
];




function showError(message) {
    
    const randomIndex = Math.floor(Math.random() * errorMessages.length);


    modalMessage.textContent = errorMessages[randomIndex];
    errorModal.classList.add("active");
}

openModal.addEventListener("click", function () {
    showError("Can you give me un abrazo ? ")
});


button.addEventListener("click", function() {
    errorModal.classList.remove("active")
});

errorModal.addEventListener("click", function(event) {
    if (event.target === errorModal) {
        errorModal.classList.remove("active")
    }
});

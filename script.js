let trustPoints = 0;
let confidencePoints = 0;
let currentDayNumber = 1;

function updateDisplay() {
    document.getElementById("trustDisplay").innerText = trustPoints;
    document.getElementById("confidenceDisplay").innerText = confidencePoints;
    document.getElementById("dayDisplay").innerText = currentDayNumber;
}

function setCharacterImage(femaleImg, maleImg, animationClass) {
    let female = document.getElementById("femaleCharacterImage");
    let male = document.getElementById("maleCharacterImage");

    if (femaleImg == "" && maleImg == "") {
        female.classList.remove("visible");
        male.classList.remove("visible");
    } else {
        female.src = "images/characters/female protagonist/female_" + femaleImg + ".png";
        male.src = "images/characters/main character/male_" + maleImg + ".png"; 

        female.classList.add("visible");
        male.classList.add("visible");

        female.classList.remove("anim-shake", "anim-jump");
        void female.offsetWidth; 
        
        if (animationClass != "none") {
            female.classList.add(animationClass);
        }
    }
}

function createChoice(text, targetScene) {
    let button = document.createElement("button");
    button.innerText = text;
    button.onclick = function() { nextScene(targetScene); };
    document.getElementById("choiceContainer").appendChild(button);
}

function nextScene(sceneNumber) {
    let speaker = document.getElementById("speakerNameDisplay");
    let story = document.getElementById("storyTextDisplay");
    let choices = document.getElementById("choiceContainer");
    let background = document.getElementById("backgroundContainer");
    let music = document.getElementById("backgroundMusic");

    if (music.paused) { music.play(); }

    choices.innerHTML = "";
    updateDisplay();

    if (sceneNumber == 0) {
        background.innerHTML = "<img src='images/bg/library.png'>";
        speaker.innerText = "Narrator";
        story.innerText = "The summer heat shimmers over the pavement. 30 days remain.";
        createChoice("Enter the school library", 1);
    } 
    else if (sceneNumber == 1) {
        currentDayNumber = 1;
        setCharacterImage("happy", "neutral", "anim-jump");
        speaker.innerText = "Yonna";
        story.innerText = "You're late! I already found a table in the back. Ready to study?";
        createChoice("Sit down and open your books", 1.1);
        createChoice("Actually, let's talk first", 1.2);
    }
    else if (sceneNumber == 1.1) {
        trustPoints += 1;
        speaker.innerText = "Yonna";
        story.innerText = "She smiles and starts highlighting her textbook. The silence is comfortable.";
        createChoice("Focus on your math homework", 1.3);
    }
    else if (sceneNumber == 1.2) {
        confidencePoints += 1;
        setCharacterImage("neutral", "happy", "none");
        speaker.innerText = "Yonna";
        story.innerText = "She leans back. 'The future feels so heavy, doesn't it?' she whispers.";
        createChoice("Agree and share your fears", 1.3);
    }
    else if (sceneNumber == 1.3) {
        currentDayNumber = 3;
        speaker.innerText = "Marlon";
        story.innerText = "Day 3. You've spent hours here. The sun is starting to set through the library windows.";
        createChoice("Offer to buy her a snack", 1.4);
        createChoice("Suggest heading home", 1.5);
    }
    else if (sceneNumber == 1.4) {
        trustPoints += 2;
        setCharacterImage("happy", "neutral", "anim-jump");
        speaker.innerText = "Yonna";
        story.innerText = "She lights up. 'You remember I love strawberry milk!'";
        createChoice("Share the drink together", 1.6);
    }
    else if (sceneNumber == 1.5) {
        confidencePoints += 1;
        speaker.innerText = "Narrator";
        story.innerText = "The walk home is quiet. You watch the shadows stretch across the road.";
        createChoice("Walk closer to her", 1.6);
    }
    else if (sceneNumber == 1.6) {
        currentDayNumber = 7;
        setCharacterImage("neutral", "neutral", "none");
        speaker.innerText = "Marlon";
        story.innerText = "Day 7. One week has passed. The library feels like a second home to me now.";
        createChoice("Write a secret note in her book", 1.7);
        createChoice("Ask her about her dream university", 1.8);
    }
    else if (sceneNumber == 1.7) {
        trustPoints += 3;
        setCharacterImage("happy", "happy", "none");
        speaker.innerText = "Yonna";
        story.innerText = "She finds the note and blushes. She hides her face behind her workbook.";
        createChoice("Move to the Classroom", 2);
    }
    else if (sceneNumber == 1.8) {
        confidencePoints += 3;
        speaker.innerText = "Yonna";
        story.innerText = "'I want to go somewhere far,' she says. 'But... I don't want to be alone.'";
        createChoice("Move to the Classroom", 2);
    }
    else if (sceneNumber == 2) {
        currentDayNumber = 10;
        background.innerHTML = "<img src='images/bg/classroom2.png'>";
        setCharacterImage("neutral", "neutral", "none");
        speaker.innerText = "Narrator";
        story.innerText = "Day 10. The school is empty. Most students are already on vacation.";
        createChoice("Lean against the lockers", 2.1);
    }
    else if (sceneNumber == 2.1) {
        setCharacterImage("sad", "neutral", "anim-shake");
        speaker.innerText = "Yonna";
        story.innerText = "She stops walking. 'The movers are coming next week. My room is almost empty.'";
        createChoice("Take her hand", 2.2);
        createChoice("Try to make a joke", 2.3);
    }
    else if (sceneNumber == 2.2) {
        trustPoints += 5;
        speaker.innerText = "Marlon";
        story.innerText = "Her hand is cold. She squeezes back tightly, looking at the floor.";
        createChoice("Stay like this for a moment", 2.4);
    }
    else if (sceneNumber == 2.3) {
        confidencePoints += 5;
        setCharacterImage("happy", "neutral", "none");
        speaker.innerText = "Yonna";
        story.innerText = "She giggles softly. 'You're terrible at jokes, you know that?'";
        createChoice("I just wanted to see you smile", 2.4);
    }
    else if (sceneNumber == 2.4) {
        currentDayNumber = 15;
        speaker.innerText = "Narrator";
        story.innerText = "Day 15. Halfway, Marlon. You find an old poster on the wall and decide to sign it.";
        createChoice("Sign your names together", 2.5);
    }
    else if (sceneNumber == 2.5) {
        trustPoints += 2;
        speaker.innerText = "Narrator";
        story.innerText = "A permanent mark of your existence here. A memory left behind.";
        createChoice("Talk about the moving day", 2.6);
    }
    else if (sceneNumber == 2.6) {
        currentDayNumber = 18;
        setCharacterImage("sad", "sad", "none");
        speaker.innerText = "Narrator";
        story.innerText = "Day 18. The reality is setting in. She asks if you'll forget her voice.";
        createChoice("Never", 2.7);
        createChoice("I'll call you every day", 2.8);
    }
    else if (sceneNumber == 2.7) {
        trustPoints += 5;
        speaker.innerText = "Narrator";
        story.innerText = "The hallway feels tighter. You can hear the hum of the vending machine.";
        createChoice("Proceed to the Street", 3);
    }
    else if (sceneNumber == 2.8) {
        confidencePoints += 5;
        speaker.innerText = "Yonna";
        story.innerText = "She smiles sadly. 'Promises are hard to keep, but I want to believe you.'";
        createChoice("Proceed to the Street", 3);
    }
    else if (sceneNumber == 3) {
        currentDayNumber = 25;
        background.innerHTML = "<img src='images/bg/street.png'>";
        setCharacterImage("neutral", "neutral", "none");
        speaker.innerText = "Yonna";
        story.innerText = "Day 25. Five days left. 'Look! The sunset is painting the skies a deep orange..'.";
        createChoice("Sit on the curb", 3.1);
    }
    else if (sceneNumber == 3.1) {
        speaker.innerText = "Narrator";
        story.innerText = "You watch the cars pass by. Each one feels like time ticking away.";
        createChoice("Ask about her new house", 3.2);
    }
    else if (sceneNumber == 3.2) {
        trustPoints += 2;
        speaker.innerText = "Yonna";
        story.innerText = "She describes a room with a window facing the east. 'I won't see this sunset there.'";
        createChoice("Then I'll take a photo for you", 3.3);
    }
    else if (sceneNumber == 3.3) {
        confidencePoints += 2;
        currentDayNumber = 28;
        setCharacterImage("sad", "sad", "anim-shake");
        speaker.innerText = "Marlon";
        story.innerText = "Day 28. Two days. 'The air smells like rain and asphalt'.";
        createChoice("What was your favorite part of this summer?", 3.4);
    }
    else if (sceneNumber == 3.4) {
        speaker.innerText = "Yonna";
        story.innerText = "She looks at you. 'This. Right now. Just being with you.'";
        createChoice("I feel the same way", 3.5);
    }
    else if (sceneNumber == 3.5) {
        currentDayNumber = 30;
        speaker.innerText = "Narrator";
        story.innerText = "Day 30. The final hour. The streetlights flicker as you walk along the sidewalk that you both used to walk to school to.";
        createChoice("Walk her to the station", 3.6);
    }
    else if (sceneNumber == 3.6) {
        setCharacterImage("sad", "sad", "none");
        speaker.innerText = "Narrator";
        story.innerText = "As she slowly walks towards station you cant help but something that will possibly affect your relationship forever.";
        createChoice("Confess your true feelings", 4);
        createChoice("Say a heartfelt goodbye", 5);
    }
    else if (sceneNumber == 4) {
        confidencePoints += 20;
        determineEnding();
    }
    else if (sceneNumber == 5) {
        trustPoints += 15;
        determineEnding();
    }
}

function determineEnding() {
    let story = document.getElementById("storyTextDisplay");
    let choices = document.getElementById("choiceContainer");
    choices.innerHTML = "";

    if (trustPoints >= 35 && confidencePoints >= 30) {
        story.innerText = "You held onto each other through the distance. Four years later, she stands on this same street, waiting for you to come home.";
    } else if (confidencePoints >= 35) {
        story.innerText = "You became a great memory for each other. You both grew strong and independent, forever grateful for that one summer.";
    } else {
        story.innerText = "She walked away. You watched her face disappear through the thick fog. Some things are only meant to last for a season.";
    }
    createChoice("RESTART FROM DAY 1", 0);
}
const cards = [
  {
    question: "도서관___ 책을 읽어요.",
    choices: ["에", "에서", "와"],
    answer: "에서",
    sentence: "도서관에서 책을 읽어요.",
    translation: "At the library, I read a book.",
    explanation: "에서 marks the place where the action happens."
  },
  {
    question: "천 원___ 없어요.",
    choices: ["에", "에서", "밖에"],
    answer: "밖에",
    sentence: "천 원밖에 없어요.",
    translation: "I only have 1,000 won.",
    explanation: "밖에 pairs with a negative expression like 없어요. Literally, there's nothing apart from 1,000 won."
  },
    {
    question: "버스___ 학교에 가요.",
    choices: ["를", "로", "와"],
    answer: "로",
    sentence: "버스로 학교에 가요.",
    explanation: "로 marks the means of getting there. 버스 ends in a vowel, so it takes 로.",
    translation: "By bus, to school, I go."
  },
  {
    question: "내일 시험이 있어요. 오늘 공부___ 돼요.",
    choices: ["하는", "하고 있는", "해야"],
    answer: "해야",
    sentence: "내일 시험이 있어요. 오늘 공부해야 돼요.",
    explanation: "공부하다 becomes 공부해야 before 돼요. The -아/어야 ending makes studying a necessary condition.",
    translation: "Tomorrow, there is an exam. Today, I have to study. Literally, only if I study does it work out."
  },
  {
    question: "친구___ 같이 점심을 먹어요.",
    choices: ["에", "를", "와"],
    answer: "와",
    sentence: "친구와 같이 점심을 먹어요.",
    explanation: "와 marks who you do the action with. 친구 ends in a vowel, so it takes 와. 같이 adds the sense of doing it together.",
    translation: "With a friend, together, I eat lunch."
  }
];

const quiz = document.querySelector("#quiz");
const question = document.querySelector("#question");
const choices = document.querySelector("#choices");
const checkButton = document.querySelector("#check-answer");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-card");

const reviewButton = document.querySelector("#review-missed");
const missedCards = new Set();

let round = cards.map((_, index) => index);
let cardIndex = 0;

function showCard() {
    const card = cards[round[cardIndex]];

    question.textContent = card.question;
    choices.replaceChildren();
    feedback.replaceChildren();
    checkButton.disabled = true;
    nextButton.hidden = true;
    reviewButton.hidden = true;

    for(const choice of card.choices){
        const label = document.createElement("label");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = "answer";
        input.value = choice;

        label.append(input, `${choice}`);
        choices.append(label, " ");
    }
}


quiz.addEventListener("change", () =>{
    checkButton.disabled = false;
    feedback.replaceChildren();   
    nextButton.hidden = true;
    reviewButton.hidden = true;
});


quiz.addEventListener("submit", (event) =>{
    event.preventDefault();

    const card = cards[round[cardIndex]];
    const answer = new FormData(quiz).get("answer");

    const currentCard = round[cardIndex];

    if (answer === card.answer) {
    missedCards.delete(currentCard);
    } else {
    missedCards.add(currentCard);
    }

    const result = document.createElement("p");
    result.textContent = answer === card.answer
    ? "Correct!"
    : `The correct answer is ${card.answer}.`;
    
    const sentence = document.createElement("p");
    sentence.lang = "ko";
    sentence.textContent = card.sentence;

    const translation = document.createElement("p");
    translation.textContent = card.translation;

    const explanation = document.createElement("p");
    explanation.textContent = card.explanation;

    feedback.replaceChildren(result, sentence, translation, explanation);
    
    const isLastCard = cardIndex === round.length - 1;

    nextButton.hidden = isLastCard;
    reviewButton.hidden = !isLastCard || missedCards.size === 0;
});

nextButton.addEventListener("click", () =>{
    cardIndex++;
    showCard();
    choices.querySelector("input").focus();
});

reviewButton.addEventListener("click", () => {
  round = [...missedCards];
  cardIndex = 0;
  showCard();
  choices.querySelector("input").focus();
});

showCard();
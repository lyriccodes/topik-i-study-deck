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
  }
];

const quiz = document.querySelector("#quiz");
const question = document.querySelector("#question");
const choices = document.querySelector("#choices");
const checkButton = document.querySelector("#check-answer");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-card");

let cardIndex = 0;

function showCard() {
    const card = cards[cardIndex];

    question.textContent = card.question;
    choices.replaceChildren();
    feedback.replaceChildren();
    checkButton.disabled = true;
    nextButton.hidden = true;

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

/*
quiz.addEventListener("change", () =>{
    checkButton.disabled = false;
    feedback.replaceChildren();   
});
*/

quiz.addEventListener("submit", (event) =>{
    event.preventDefault();

    const card = cards[cardIndex];
    const answer = new FormData(quiz).get("answer");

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
    nextButton.hidden = cardIndex === cards.length - 1;
});

nextButton.addEventListener("click", () =>{
    cardIndex++;
    showCard();
    choices.querySelector("input").focus();
});

showCard();
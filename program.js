let exercise_tops = document.querySelectorAll('.exercise-top');

exercise_tops.forEach(function(exercise_top) {
  let exercise_bottom = exercise_top.nextElementSibling;

  exercise_top.addEventListener('click', function(event) {
    if (exercise_bottom.classList.contains('show')) {
      exercise_bottom.classList.remove('show');
    } else {
      exercise_bottom.classList.add('show');
    }
  });
});


let ex_3_answers = [
  "many wonderful experiences",
  "local people",
  "different cultures",
  "so exciting",
  "planning trips",
  "doing some research",
  "hotels",
  "tours",
  "hotel reservation",
  "no fixed plans",
  "hostels",
  "guest houses",
  "visit places that are off the beaten track"
];
let ex_4_answers = [
  "regular customer",
  "to make a living",
  "to make a long story short",
  "to make ends meet",
  "to make an impression on",
  "to make up one's mind",
  "to make a face at",
  "to make do with"
];
let ex_5_answers = [
  "to get busy", 
  "to get over something",
  "to get a checkup",
  "to get down to something",
  "to get in touch",
  "to get to know",
  "to get along with",
  "to get rid of",
  "to get a load off one’s mind",
  "to get up on the wrong side of the bed",
];
let ex_6_answers = [
  "crew",
  "monitors",
  "aircraft",
  "exit",
  "rows",
  "cabin",
  "loss",
  "masks",
  "seat",
  "nose",
  "make",
  "first",
  "event",
  "landing",
  "rafts",
  "below",
  "luggage",
  "flight",
  "take",
  "data"
];
let ex_7_answers = [
  "captain",
  "86A",
  "33000",
  "400",
  "1:25",
  "side",
  "15",
  "London",
  "25",
  "view",
  "cabin",
  "20",
  "inflight",
  "destination",
  "flight",
];
let ex_8_answers = [
  "or another",
  "a way with",
  "By the way",
  "give way",
  "in a way",
  "way",
  "the other way round",
  "putting on airs",
  "put off",
  "Put out",
  "put in his place",
  "put yourself in their shoes",
  "put",
  "into words",
];
let ex_9_answers = [
  "made her way",
  "putting on airs",
  "has a way",
  "put",
  "into words",
  "in a way",
  "Put in a good word",
  "One way or another",
  "give way",
  "put off",
  "the other way round",
  "puts",
  "way",
  "give way",
];
let ex_13_answers = [
  "get over",
  "get along",
  "get rid of",
  "got up on the wrong side of the bed",
  "trip",
  "get a load off my",
  "get over",
  "get in touch",
  "get rid of",
  "get down to work",
  "trip",
  "get a checkup",
  "get down",
  "voyage",
  "get a load off your head",
  "get along",
];

function checkTest(correctAnswers, formID) {
  // Получаем форму  по id 
  let form = document.getElementById(formID);
  // Получаем все теги <input> внутри этой формы
  let inputs = form.querySelectorAll('[name="answer"]');
  
  //предупраждение, если пользователь ввел не все ответы
  let empty = 0;
  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].value.trim() === '') {
      empty++;
    }
  }
  if (empty > 0) {
    let confirmation = confirm(`You have given ${inputs.length - empty} answers out of ${inputs.length}. Are you sure you want to finish?`);
    if (!confirmation) return;
  }

  let score = 0;
  
  for (let i = 0; i < inputs.length; i++) {
    let answer = inputs[i].value.trim().replace(/\s+/g, ' ').toLowerCase();
    let correctAnswer = correctAnswers[i];
    correctAnswer = correctAnswer.trim().replace(/\s+/g, ' ').toLowerCase();
    if (answer === correctAnswer) {
      score++;
      if (!inputs[i].classList.contains('correct')) inputs[i].classList.add('correct');
    } else {
      if (!inputs[i].classList.contains('error')) inputs[i].classList.add('error');
    }
  }
  
  //вывод результата
  // Находим <p> с классом "result" внутри этой формы
  const resultParagraph = form.querySelector('p.result');

  // Вписываем текст внутрь <p>
  resultParagraph.textContent = `Your score is ${score} which equals ${Math.round(score/inputs.length * 100)}%.`;
}

function clearTest(formID) {
  // Получаем форму  по id 
  let form = document.getElementById(formID);
  // Получаем все теги <input> внутри этой формы
  let inputs = form.querySelectorAll('[name="answer"]');
  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].classList.contains('error')) inputs[i].classList.remove('error');
    if (inputs[i].classList.contains('correct')) inputs[i].classList.remove('correct');
    inputs[i].value = '';
  }
  // Находим <p> с классом "result" внутри этой формы
  const resultParagraph = form.querySelector('p.result');

  // Вписываем текст внутрь <p>
  resultParagraph.textContent = ``;
}


let inputs = document.querySelectorAll('input');

inputs.forEach(function(input) {
  
  input.onfocus = function() {
    if (this.classList.contains('error')) {
      // удаляем индикатор ошибки, т.к. пользователь хочет ввести данные заново
      this.classList.remove('error');
    }
    if (this.classList.contains('correct')) {
      this.classList.remove('correct');
    }
  };
});



document.addEventListener("DOMContentLoaded", function () {

  // 15 вопросов про космос и пульсары
  const questions = [
    {question:"Как называется наша планета?",answers:["Марс","Земля","Юпитер","Сатурн"],correct:1},
    {question:"Кто был первым человеком в космосе?",answers:["Нил Армстронг","Юрий Гагарин","Илон Маск","Алексей Леонов"],correct:1},
    {question:"Как называется спутник Земли?",answers:["Марс","Луна","Венера","Комета"],correct:1},
    {question:"Какая планета самая большая?",answers:["Марс","Венера","Юпитер","Меркурий"],correct:2},
    {question:"Что светит днём?",answers:["Луна","Звезда","Солнце","Комета"],correct:2},
    {question:"Как называется костюм космонавта?",answers:["Скафандр","Шлем","Броня","Комбинезон"],correct:0},
    {question:"Как называется путь планеты вокруг Солнца?",answers:["Круг","Орбита","Тропа","Дорожка"],correct:1},
    {question:"Как называется галактика, в которой мы живём?",answers:["Андромеда","Млечный Путь","Орион","Сириус"],correct:1},
    {question:"Какая планета красная?",answers:["Марс","Земля","Юпитер","Уран"],correct:0},
    {question:"Сколько планет в Солнечной системе?",answers:["5","8","10","12"],correct:1},
    {question:"Что такое пульсар?",answers:["Планета","Нейтронная звезда","Комета","Спутник"],correct:1},
    {question:"Почему пульсар мигает?",answers:["Он взрывается","Луч вращается и направляется на Землю","Он исчезает","Он охлаждается"],correct:1},
    {question:"Из чего образуется пульсар?",answers:["Из планеты","Из взорвавшейся звезды","Из астероида","Из спутника"],correct:1},
    {question:"Насколько быстро вращаются пульсары?",answers:["Раз в день","Раз в час","Сотни раз в секунду","Раз в год"],correct:2},
    {question:"Можно ли дышать в космосе без скафандра?",answers:["Да","Нет"],correct:1}
  ];

  let currentQuestion = 0;
  let score = 0;

  const startScreen = document.getElementById("start-screen");
  const startBtn = document.getElementById("start-btn");
  const quizScreen = document.getElementById("quiz-screen");
  const questionEl = document.getElementById("question");
  const answersEl = document.getElementById("answers");
  const nextBtn = document.getElementById("next-btn");
  const resultEl = document.getElementById("result");
  const progressEl = document.getElementById("progress");

  // Нажатие кнопки "Начать"
  startBtn.onclick = function () {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
  };

  // Показ вопроса
  function showQuestion() {
    nextBtn.disabled = true; // кнопка "Далее" блокируется до выбора ответа
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.textContent = answer;
      button.classList.add("answer-btn");
      button.onclick = () => selectAnswer(index);
      answersEl.appendChild(button);
    });

    updateProgress();
  }

  // Выбор ответа
  function selectAnswer(index) {
    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach(btn => btn.disabled = true);

    const correct = questions[currentQuestion].correct;
    buttons[correct].classList.add("correct");
    if (index !== correct) buttons[index].classList.add("wrong");

    if (index === correct) score++;
    nextBtn.disabled = false; // кнопка "Далее" активна после выбора
  }

  // Переход к следующему вопросу
  nextBtn.onclick = function () {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  };

  // Показ результата
  function showResult() {
    document.getElementById("question-container").classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultEl.classList.remove("hidden");
    progressEl.style.width = "100%";
    resultEl.innerHTML = "Квиз завершён! Правильных ответов: " + score + " из " + questions.length;
  }
// Обновление прогресс-бара
  function updateProgress() {
    const percent = ((currentQuestion + 1) / questions.length) * 100;
    progressEl.style.width = percent + "%";
  }

});
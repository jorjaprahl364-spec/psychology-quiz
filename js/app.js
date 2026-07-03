import { initIcons } from './utils.js';

const questions = [
  ['Как часто вы чувствуете внутреннее напряжение?', ['Почти никогда', 'Иногда', 'Часто', 'Почти постоянно']],
  ['Насколько легко вам восстановиться после сложного дня?', ['Легко', 'Скорее легко', 'С трудом', 'Почти не удается']],
  ['Как вы справляетесь с сильными эмоциями?', ['Понимаю и проживаю их', 'Возвращаюсь к ним позже', 'Стараюсь подавить', 'Они управляют мной']],
  ['Можете ли вы говорить о своих потребностях?', ['Да, уверенно', 'Зависит от ситуации', 'Мне это сложно', 'Обычно молчу']],
  ['Влияет ли состояние на сон, работу или отношения?', ['Почти не влияет', 'Иногда мешает', 'Заметно влияет', 'Сильно мешает жить']],
];

const state = { step: 0, answers: [] };
const root = document.getElementById('app');
const icons = () => initIcons();

function result(score) {
  if (score <= 4) return 'Сейчас у вас достаточно внутренних ресурсов. Консультация поможет лучше понять себя и укрепить это состояние.';
  if (score <= 9) return 'Есть заметное эмоциональное напряжение. Разговор с психологом поможет найти причины и способы поддержки.';
  return 'Нагрузка стала высокой и влияет на повседневную жизнь. Стоит обсудить свое состояние со специалистом.';
}

function shell(content, step = state.step) {
  const progress = Math.min(step / questions.length * 100, 100);
  const label = step < questions.length ? `Вопрос ${step + 1} из ${questions.length}` : 'Ваш результат';
  return `<main class="quiz-shell"><header class="brand"><span class="brand-icon"><i data-lucide="heart-handshake"></i></span>Точка опоры</header><section class="quiz-panel"><div class="progress-label"><span>${label}</span><span>${Math.round(progress)}%</span></div><div class="progress"><span style="width:${progress}%"></span></div>${content}</section><p class="privacy"><i data-lucide="lock-keyhole"></i> Ответы нужны только для знакомства и не являются диагнозом.</p></main>`;
}

function showQuestion() {
  const [title, options] = questions[state.step];
  const answers = options.map((text, value) => `<button class="answer" data-value="${value}"><span>${text}</span><i data-lucide="arrow-right"></i></button>`).join('');
  root.innerHTML = shell(`<div class="question"><span class="eyebrow">Небольшая самопроверка</span><h1>${title}</h1><p>Выберите вариант, который точнее описывает последние две недели.</p></div><div class="answers">${answers}</div>${state.step ? '<button class="back"><i data-lucide="arrow-left"></i> Назад</button>' : ''}`);
  root.querySelectorAll('.answer').forEach(button => button.addEventListener('click', () => {
    state.answers[state.step++] = Number(button.dataset.value);
    state.step === questions.length ? showForm() : showQuestion();
    icons();
  }));
  root.querySelector('.back')?.addEventListener('click', () => { state.step--; showQuestion(); icons(); });
}

function showForm() {
  const score = state.answers.reduce((sum, value) => sum + value, 0);
  root.innerHTML = shell(`<div class="result-icon"><i data-lucide="sparkles"></i></div><div class="question result"><span class="eyebrow">Предварительный итог</span><h1>Вашему состоянию стоит уделить внимание</h1><p>${result(score)}</p></div><form class="lead-form"><div class="field"><label for="name">Имя</label><input id="name" name="name" autocomplete="name" placeholder="Как к вам обращаться" required></div><div class="field-row"><div class="field"><label for="phone">Телефон</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000-00-00" required></div><div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" placeholder="name@example.ru" required></div></div><label class="consent"><input type="checkbox" required><span>Согласен(на) на обработку персональных данных и обратную связь</span></label><button class="submit">Получить консультацию <i data-lucide="arrow-up-right"></i></button></form><button class="back restart"><i data-lucide="rotate-ccw"></i> Пройти заново</button>`, questions.length);
  root.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    event.currentTarget.innerHTML = '<div class="success"><i data-lucide="circle-check-big"></i><h2>Спасибо за доверие</h2><p>Данные заполнены. Заявка будет отправляться после подключения формы к вашему сервису.</p></div>';
    icons();
  });
  root.querySelector('.restart').addEventListener('click', () => { state.step = 0; state.answers = []; showQuestion(); icons(); });
}

showQuestion();
icons();
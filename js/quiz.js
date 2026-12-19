import { StorageBox } from './storage.js';
import { createElement } from './utils.js';

//kitxvebi, answer aris swori pasuxis indexi
const questions = [
  {
    text: 'What did Pirosmani usually paint on?',
    options: ['Stretched canvas', 'Black oilcloth', 'Wooden panels'],
    answer: 1,
  },
  {
    text: 'How did tavern owners often pay him?',
    options: [
      'With bread, wine and a bed',
      'With gold coins',
      'They never paid him',
    ],
    answer: 0,
  },
  {
    text: 'How do the animals in his paintings usually stand?',
    options: [
      'Running across the scene',
      'Hidden in tall grass',
      'Still, in profile',
    ],
    answer: 2,
  },
  {
    text: 'Which colors fill his palette?',
    options: [
      'Bright pinks and blues',
      'Ochres, deep reds and greens',
      'Soft pastel greys',
    ],
    answer: 1,
  },
];

class Quiz {
  //private velebi, garedan ver shecvlian
  #score = 0;
  #current = 0;

  constructor(questions, box) {
    this.questions = questions;
    this.box = box;
    this.best = new StorageBox('localStorage', 'pirosmani-quiz-best');
  }

  get isFinished() {
    return this.#current === this.questions.length;
  }

  //tavidan iwyebs
  start() {
    this.#score = 0;
    this.#current = 0;
    this.showQuestion();
  }

  //kitxvas da pasuxebis ghilakebs xatavs
  showQuestion() {
    const { text, options } = this.questions[this.#current];
    const step = `Question ${this.#current + 1} of ${this.questions.length}`;
    const list = createElement('div', 'quiz-options');

    options.forEach((option, index) => {
      const button = createElement('button', 'quiz-option', option);
      button.addEventListener('click', () => this.checkAnswer(index));
      list.append(button);
    });

    this.box.innerHTML = '';
    this.box.append(
      createElement('p', 'quiz-step', step),
      createElement('h3', '', text),
      list
    );
  }

  //amowmebs archeul pasuxs
  checkAnswer(index) {
    const correct = this.questions[this.#current].answer;
    const buttons = this.box.querySelectorAll('.quiz-option');

    buttons.forEach((button) => {
      button.disabled = true; //meored rom ver upasuxos
    });
    buttons[correct].classList.add('right');

    let message = 'Correct.';
    if (index === correct) {
      this.#score++;
    } else {
      buttons[index].classList.add('wrong');
      message = `Not quite. The answer is "${buttons[correct].textContent}".`;
    }
    this.box.append(createElement('p', 'quiz-feedback', message));

    this.#current++;
    if (this.isFinished) {
      this.addButton('See my result', () => this.showResult());
    } else {
      this.addButton('Next question', () => this.showQuestion());
    }
  }

  //shedegi, tu saukesoa localStorage-shi vinaxav
  showResult() {
    const total = this.questions.length;
    const best = this.best.read(0);
    let message = `Your best so far: ${best} of ${total}.`;

    if (this.#score > best) {
      this.best.write(this.#score);
      message = 'That is your new best score.';
    }

    this.box.innerHTML = '';
    this.box.append(
      createElement('h3', '', `You got ${this.#score} of ${total} right.`),
      createElement('p', 'quiz-feedback', message)
    );
    this.addButton('Try again', () => this.start());
  }

  //qmnis ghilaks da qvizshi amatebs
  addButton(text, onClick) {
    const button = createElement('button', 'btn', text);
    button.addEventListener('click', onClick);
    this.box.append(button);
    button.focus();
  }
}

//default export, main.js amas import()-it idzaxebs
export default function setupQuiz(box) {
  const quiz = new Quiz(questions, box);
  quiz.start();
}

import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcademyDataService } from '../../services/academy-data.service';
import { EnrollmentService } from '../enrollment.service';

@Component({
  selector: 'app-readiness-quiz',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="quiz-shell glass-card">
      @if (!finished()) {
        <div class="quiz-top">
          <div class="quiz-meta">
            <span class="badge"><i class="fa-solid fa-bolt"></i> {{ currentQuestion().subject }}</span>
            <span class="level-tag">{{ currentQuestion().level }}</span>
          </div>
          <span class="step-count">Question {{ currentIndex() + 1 }} of {{ questions.length }}</span>
        </div>

        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" [style.width.%]="((currentIndex() + 1) / questions.length) * 100"></div>
        </div>

        <h3 class="quiz-prompt">{{ currentQuestion().prompt }}</h3>

        <div class="options-grid">
          @for (option of currentQuestion().options; track $index) {
            <button type="button" class="option-btn"
              [class.selected]="selectedOption() === $index"
              [class.correct]="answered() && $index === currentQuestion().correctIndex"
              [class.wrong]="answered() && selectedOption() === $index && $index !== currentQuestion().correctIndex"
              [disabled]="answered()"
              (click)="selectOption($index)">
              <span class="opt-letter">{{ letters[$index] }}</span>
              <span>{{ option }}</span>
              @if (answered() && $index === currentQuestion().correctIndex) {
                <i class="fa-solid fa-circle-check result-ico"></i>
              } @else if (answered() && selectedOption() === $index && $index !== currentQuestion().correctIndex) {
                <i class="fa-solid fa-circle-xmark result-ico"></i>
              }
            </button>
          }
        </div>

        @if (answered()) {
          <div class="explanation-box" [class.is-correct]="isCurrentCorrect()">
            <strong>
              @if (isCurrentCorrect()) {
                <i class="fa-solid fa-check"></i> Spot on!
              } @else {
                <i class="fa-solid fa-lightbulb"></i> Key Concept:
              }
            </strong>
            <p>{{ currentQuestion().explanation }}</p>
          </div>

          <div class="quiz-actions">
            <button type="button" class="btn btn-primary" (click)="nextQuestion()">
              {{ currentIndex() + 1 === questions.length ? 'See My Readiness Score' : 'Next Question' }}
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        }
      } @else {
        <div class="quiz-summary">
          <div class="score-ring">
            <strong>{{ score() }}/{{ questions.length }}</strong>
            <span>Score</span>
          </div>
          <h3>{{ resultHeadline() }}</h3>
          <p>{{ resultAdvice() }}</p>

          <div class="summary-actions">
            <button type="button" class="btn btn-secondary" (click)="bookRecommendedDemo()">
              <i class="fa-solid fa-calendar-check"></i> Book Free Concept Clinic
            </button>
            <button type="button" class="btn btn-outline" (click)="restart()">
              <i class="fa-solid fa-rotate-right"></i> Retake Challenge
            </button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .quiz-shell {
      max-width: 780px;
      margin: 0 auto;
      padding: 32px;
      background: #ffffff;
    }

    .quiz-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }

    .quiz-meta {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .level-tag, .step-count {
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-gray);
    }

    .progress-track {
      height: 7px;
      border-radius: 999px;
      background: #e2e8f0;
      overflow: hidden;
      margin-bottom: 22px;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-primary);
      border-radius: 999px;
      transition: width 0.3s ease;
    }

    .quiz-prompt {
      font-size: 1.2rem;
      color: var(--navy-900);
      margin-bottom: 20px;
      line-height: 1.45;
    }

    .options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .option-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      border-radius: 12px;
      border: 1.5px solid #e2e8f0;
      background: #f8fafc;
      color: var(--navy-900);
      font-family: inherit;
      font-size: 0.94rem;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .option-btn:hover:not(:disabled) {
      border-color: var(--primary-color);
      background: #eff6ff;
    }

    .opt-letter {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 0.82rem;
      flex-shrink: 0;
    }

    .option-btn.correct {
      border-color: #10b981;
      background: rgba(16, 185, 129, 0.12);
      color: #065f46;
    }

    .option-btn.wrong {
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      color: #991b1b;
    }

    .result-ico {
      margin-left: auto;
      font-size: 1.1rem;
    }

    .explanation-box {
      margin-top: 18px;
      padding: 14px 16px;
      border-radius: 12px;
      background: #fffbeb;
      border: 1px solid #fde68a;
      color: #92400e;
      font-size: 0.9rem;
    }

    .explanation-box.is-correct {
      background: #ecfdf5;
      border-color: #a7f3d0;
      color: #065f46;
    }

    .explanation-box p {
      margin: 4px 0 0;
    }

    .quiz-actions {
      margin-top: 18px;
      display: flex;
      justify-content: flex-end;
    }

    .quiz-summary {
      text-align: center;
      padding: 12px 0;
    }

    .score-ring {
      width: 108px;
      height: 108px;
      margin: 0 auto 18px;
      border-radius: 50%;
      background: var(--gradient-primary);
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 12px 26px rgba(29, 78, 216, 0.28);
    }

    .score-ring strong {
      font-size: 1.75rem;
      line-height: 1.1;
    }

    .score-ring span {
      font-size: 0.78rem;
      opacity: 0.85;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .quiz-summary h3 {
      font-size: 1.5rem;
      color: var(--navy-900);
      margin-bottom: 8px;
    }

    .quiz-summary p {
      color: var(--text-gray);
      max-width: 520px;
      margin: 0 auto 24px;
    }

    .summary-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .quiz-shell { padding: 20px; }
      .options-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ReadinessQuizComponent {
  private data = inject(AcademyDataService);
  private enrollment = inject(EnrollmentService);

  readonly letters = ['A', 'B', 'C', 'D'];
  readonly questions = this.data.quizBank;

  currentIndex = signal(0);
  selectedOption = signal<number | null>(null);
  score = signal(0);
  finished = signal(false);

  currentQuestion = computed(() => this.questions[this.currentIndex()]);
  answered = computed(() => this.selectedOption() !== null);
  isCurrentCorrect = computed(
    () => this.selectedOption() === this.currentQuestion().correctIndex
  );

  resultHeadline = computed(() => {
    const s = this.score();
    if (s >= 4) return 'Board-Ready Scholar!';
    if (s >= 3) return 'Solid Conceptual Base!';
    return 'Great Starting Point — Let’s Sharpen Your Basics';
  });

  resultAdvice = computed(() => {
    const s = this.score();
    if (s >= 4) {
      return 'You have strong command over core concepts. Our weekly prelim series & advanced numericals can push you toward 98%+ scores.';
    }
    if (s >= 3) {
      return 'You know the essentials well! Focused doubt-solving clinics and formula practice will help eliminate silly mistakes.';
    }
    return 'Join a 2-day free trial batch at Sai Classes, Karvenagar — our small-group mentors break every topic down step-by-step.';
  });

  selectOption(index: number) {
    if (this.answered()) return;
    this.selectedOption.set(index);
    if (index === this.currentQuestion().correctIndex) {
      this.score.update(v => v + 1);
    }
  }

  nextQuestion() {
    if (this.currentIndex() + 1 < this.questions.length) {
      this.currentIndex.update(i => i + 1);
      this.selectedOption.set(null);
    } else {
      this.finished.set(true);
    }
  }

  restart() {
    this.currentIndex.set(0);
    this.selectedOption.set(null);
    this.score.set(0);
    this.finished.set(false);
  }

  bookRecommendedDemo() {
    this.enrollment.open({
      notes: `Scored ${this.score()}/${this.questions.length} on Quick Readiness Quiz`
    });
  }
}

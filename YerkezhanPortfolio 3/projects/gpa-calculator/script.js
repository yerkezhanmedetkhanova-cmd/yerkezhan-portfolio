const gradeForm = document.getElementById('gradeForm');
const errorMessage = document.getElementById('errorMessage');

function convertToGrade(score) {
  if (score >= 95) return { letter: 'A', gpa: 4.0, description: 'Өте жақсы' };
  if (score >= 90) return { letter: 'A−', gpa: 3.67, description: 'Өте жақсы' };
  if (score >= 85) return { letter: 'B+', gpa: 3.33, description: 'Жақсы' };
  if (score >= 80) return { letter: 'B', gpa: 3.0, description: 'Жақсы' };
  if (score >= 75) return { letter: 'B−', gpa: 2.67, description: 'Жақсы' };
  if (score >= 70) return { letter: 'C+', gpa: 2.33, description: 'Қанағаттанарлық' };
  if (score >= 65) return { letter: 'C', gpa: 2.0, description: 'Қанағаттанарлық' };
  if (score >= 60) return { letter: 'C−', gpa: 1.67, description: 'Қанағаттанарлық' };
  if (score >= 55) return { letter: 'D+', gpa: 1.33, description: 'Қанағаттанарлық' };
  if (score >= 50) return { letter: 'D', gpa: 1.0, description: 'Қанағаттанарлық' };
  return { letter: 'F', gpa: 0, description: 'Қанағаттанарлықсыз' };
}

gradeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  errorMessage.textContent = '';

  const scores = [1, 2, 3].map(number =>
    Number(document.getElementById(`grade${number}`).value)
  );

  const inputsFilled = [1, 2, 3].every(number =>
    document.getElementById(`grade${number}`).value.trim() !== ''
  );

  if (!inputsFilled || scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
    errorMessage.textContent = 'Әр пәнге 0 мен 100 аралығындағы балды енгізіңіз.';
    return;
  }

  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const grade = convertToGrade(average);

  document.getElementById('averageResult').textContent = average.toFixed(2);
  document.getElementById('gpaResult').textContent = grade.gpa.toFixed(2);
  document.getElementById('letterResult').textContent = grade.letter;
  document.getElementById('gradeDescription').textContent = grade.description;
  document.getElementById('resultStatus').textContent = 'ЕСЕПТЕУ АЯҚТАЛДЫ';
  document.getElementById('resultMessage').textContent =
    average >= 50
      ? 'Жақсы жұмыс! Оқу үлгеріміңнің нәтижесі жоғарыда көрсетілді.'
      : 'Орташа балл 50-ден төмен. Келесі жолы жақсырақ нәтиже көрсетуге тырыс!';
});

gradeForm.addEventListener('reset', () => {
  errorMessage.textContent = '';
  document.getElementById('averageResult').textContent = '—';
  document.getElementById('gpaResult').textContent = '—';
  document.getElementById('letterResult').textContent = '—';
  document.getElementById('gradeDescription').textContent = 'Бағаң осында шығады';
  document.getElementById('resultStatus').textContent = 'ӘЗІРГЕ ЕСЕПТЕЛМЕДІ';
  document.getElementById('resultMessage').textContent =
    'Бағаларыңды енгізіп, «Нәтижені есептеу» батырмасын бас.';
});

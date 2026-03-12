export const sortQuizQuestions = (questions: any[]): any[] =>
  [...questions].sort((a, b) => (a?.orderNumber || 0) - (b?.orderNumber || 0));

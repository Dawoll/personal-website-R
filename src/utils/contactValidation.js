export function validateContactMessage({ category, subject = '', message = '' }) {
  if (!['feature', 'bug', 'question', 'other'].includes(category)) {
    return { field: 'category', error: 'required' }
  }
  if (category === 'other' && subject.trim().length < 3) {
    return { field: 'customSubject', error: 'shortSubject' }
  }
  if (message.trim().length < 10) {
    return { field: 'message', error: 'shortMessage' }
  }
  return null
}

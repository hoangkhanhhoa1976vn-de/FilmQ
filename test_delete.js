import { deleteDocument } from './src/services/fibaseService.js';

console.log('Testing delete...');
try {
  await deleteDocument('Authors', 'test-id-123');
  console.log('Success!');
} catch (e) {
  console.error('Error:', e);
}

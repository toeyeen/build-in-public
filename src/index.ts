import app from './server';
import env from '../env'



console.log(env?.GITHUB_TOKEN, 'GITHUB_TOKEN');
// Start the server
app.listen(env?.PORT, () => {
  console.log(`Server is running on port ${env?.PORT}`
  );
}).on('error', (err) => {
  console.log(err);
});




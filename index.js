const express = require('express');
const app = express();
const PORT = process.env.PORT || 5678;

app.use(express.json());

app.post('/', (req, res) => {
  const { title, email, cv } = req.body;
  console.log('📥 New Submission:', { title, email, cv });
  res.status(200).json({ message: '✅ Data received successfully!' });
});

app.get('/', (req, res) => {
  res.send('🤖 Job Bot is running!');
});

app.listen(PORT, () => {
  console.log(`🚀 Bot running on port ${PORT}`);
});

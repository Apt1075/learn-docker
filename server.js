const express = require('express');
const app = express();

const PORT = process.env.PORT || 8000;

app.get('/',(req,res) => {
    return res.json({message : 'Hello i am node js container'});
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

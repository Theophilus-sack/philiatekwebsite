const express = require("express");
const bodyParser = require('body-parser');
const port = 3002;
const app = express();

app.use(bodyParser.json());






app.listen(port, () => {
      console.log(`Server is ready on localhost: ${port}`);
});


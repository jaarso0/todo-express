const express = require('express'); //is my api server
const app = express(); //express is a tool used to create web servers easily, app is an instance of express
const cors = require('cors'); //middleware = code that runs before your routes.
const dotenv = require('dotenv');

dotenv.config();

const dbService = require('./dbService');


app.use(cors());
app.use(express.json()); //allows json from frontend
app.use(express.urlencoded({ extended: false}));


//create

app.post('/insert', (request, response) => {  //post is used to send data to the server
    const { name } = request.body; //extract data
    const db = dbService.getDBServiceInstance();

    const result= db.insertNewName(name);

    result 
    .then(data => response.json({success: true}))
    .catch(err => console.log(err));
});





//read

app.get('/getAll', (request, response) => {  //fetch data/ GET
    const db = dbService.getDBServiceInstance();

    const result= db.getAllData();

    result
    .then(data => response.json({data: data}))
    .catch(err => console.log(err));
    
    //when i didn't call response.json, browser kept waiting forever
});




//update








//delete



app.listen(process.env.PORT, () =>  console.log(`Server started on port ${process.env.PORT}`));
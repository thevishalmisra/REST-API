const express = require("express");
require("./db/conn");
const Student = require("./db/models/students");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("hello world");
});

app.post("/students", async (req, res) => {
    try {
        const user = new Student(req.body);
        const createUser = await user.save();
        console.log(createUser);  // to show data from the postman to the terminal
        res.status(201).send(createUser);
    } catch (e) {
        res.status(400).send({ error: e.message });
        
    }
});

app.listen(port, () =>{
    console.log(`connection is setup at ${port}`);
});




// You DO NOT NEED express.json() and express.urlencoded()
// for GET Requests or DELETE Requests. We only need it for
// post and put req.

// express.json() is a method inbuilt in express to recognize the incoming
// Request Object as a JSON Object. This method is called as a middleware
// in your application using the code: app.use(express.json());

# Restful API

This project is a simple Node.js REST API built with Express and Mongoose.
It connects to a local MongoDB database and currently supports:

- a test route that returns `hello world`
- a student creation route that saves student data to MongoDB

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- Validator

## Project Structure

```text
restfulapi/
|-- package.json
|-- package-lock.json
|-- README.md
`-- src/
    |-- app.js
    `-- db/
        |-- conn.js
        `-- models/
            `-- students.js
```

## Features

- Connects to MongoDB on `mongodb://localhost:27017/students-api`
- Parses JSON request bodies with `express.json()`
- Creates a student document with validation
- Logs created student data in the terminal
- Returns friendly validation errors to the client

## Prerequisites

Before running the project, make sure you have:

- Node.js installed
- MongoDB installed and running locally on port `27017`

## Installation

```bash
npm install
```

## Run The Project

For normal start:

```bash
npm start
```

For development with nodemon:

```bash
npm run dev
```

If the app starts correctly, you should see:

```text
connection is setup at 3000
connection is successful
```

## Base URL

```text
http://localhost:3000
```

## API Routes

### 1. Test Route

Returns a simple text response.

- Method: `GET`
- URL: `/hello`

Example:

```text
GET http://localhost:3000/hello
```

Response:

```text
hello world
```

### 2. Create Student

Creates a new student and stores it in MongoDB.

- Method: `POST`
- URL: `/students`
- Content-Type: `application/json`

Example request:

```text
POST http://localhost:3000/students
```

Example body:

```json
{
  "name": "vishal raman",
  "email": "vishal_new@gmail.com",
  "phone": "2547856588",
  "address": "pune"
}
```

Success response:

```json
{
  "name": "vishal raman",
  "email": "vishal_new@gmail.com",
  "phone": "2547856588",
  "address": "pune",
  "_id": "someGeneratedId",
  "__v": 0
}
```

## Student Schema

The student model contains these fields:

- `name`
  - type: `String`
  - required: `true`
  - minimum length: `3`
- `email`
  - type: `String`
  - required: `true`
  - unique: `true`
  - must be a valid email format
- `phone`
  - type: `String`
  - required: `true`
  - unique: `true`
- `address`
  - type: `String`
  - required: `true`

## Validation Rules

The API validates:

- missing required fields
- invalid email format
- duplicate email values
- duplicate phone values

## Common Errors

### Missing Email

If `email` is not sent:

```json
{
  "error": "student validation failed: email: Path `email` is required."
}
```

### Invalid Email

If the email format is wrong:

```json
{
  "error": "Invalid Email"
}
```

### Duplicate Email

If the same email already exists:

```json
{
  "error": "Email id already present"
}
```

### Duplicate Phone

If the same phone number already exists, MongoDB may return an error like:

```json
{
  "error": "E11000 duplicate key error collection: students-api.students index: phone_1 dup key: { phone: \"2547856588\" }"
}
```

### Route Not Found

If you send the wrong URL, for example `/student` instead of `/students`, Express returns:

```text
Cannot POST /student
```

## What Is Logged In The Terminal

When a student is created successfully:

- the saved student object is printed in the terminal using `console.log(createUser)`
- the same saved object is also returned in Postman

## Important Notes

- `POST /students` saves student data to MongoDB
- `GET /hello` only returns `hello world`
- `res.send()` shows data in Postman or the browser
- `console.log()` shows data in the terminal
- MongoDB must be running locally before starting the server

## Available Scripts

From `package.json`:

- `npm start` runs `node src/app.js`
- `npm run dev` runs `nodemon src/app.js`
- `npm test` currently does not run real tests

## Current Limitations

This project currently includes only:

- one test route
- one create route

It does not yet include:

- get all students
- get student by id
- update student
- delete student
- automated tests
- environment variable configuration

## Future Improvements

Good next steps for this project:

- add `GET /students`
- add `GET /students/:id`
- add `PATCH /students/:id`
- add `DELETE /students/:id`
- move MongoDB URL to environment variables
- add better duplicate key error handling
- add request validation and cleaner error messages
- add tests

## Author

This project was created as a learning REST API project using Express and MongoDB.

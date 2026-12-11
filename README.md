# Employee Polls

A "Would You Rather" polling app for employees, built with React and Redux for Udacity's React & Redux course. Employees log in, answer polls, create their own and compare themselves on a leaderboard.

## Features

- Username and password login; every page asks you to log in first, then takes you where you were going
- Home page with **Unanswered** (default) and **Answered** polls, newest first
- Poll page: vote on an unanswered poll, or see vote counts, percentages and which option you chose
- Create a new poll at `/add`; it appears at the top of your Unanswered list
- Leaderboard ranked by polls asked plus polls answered
- 404 page for unknown routes and poll ids

## Requirements

- Node.js 20.19+ or 22.12+ (needed by Vite 8)
- npm

## Getting started

```bash
npm install
npm start
```

Then open the address Vite prints (usually http://localhost:5173).

## Tests

```bash
npm test          # or: npm start test
```

There are 25 tests across 11 files (Jest + React Testing Library), including the `_DATA.js` unit tests, a Leaderboard snapshot test, and DOM tests that use `fireEvent`.

Other scripts: `npm run build`, `npm run preview`, `npm run lint` (oxlint) and `npm run format` (Prettier).

## Demo accounts

| Username        | Password      |
| --------------- | ------------- |
| `sarahedo`      | `password123` |
| `tylermcginnis` | `abc321`      |
| `mtsamis`       | `xyz123`      |
| `zoshikanlu`    | `pass246`     |

The login page has the same list under "Demo accounts".

## Project structure

```
src/
  actions/      action types, action creators and thunks (shared, authedUser, users, questions)
  reducers/     authedUser, users, questions, loading
  middleware/   logger (development only)
  components/   pages (Login, Dashboard, PollPage, NewPoll, Leaderboard, NotFound) and smaller parts
  utils/        _DATA.js (fake backend), api.js (wraps it), helpers.js
  store.js      configureStore with the reducers above
public/avatars/ one SVG avatar per user
```

Components never call the backend directly: they dispatch thunks, and the thunks call `utils/api.js`.

## Notes

- **Changes to `_DATA.js`:** each user has an `avatarURL` pointing at `public/avatars/<id>.svg`, and `_saveQuestion` / `_saveQuestionAnswer` now `return` after `reject(...)`. Without that `return`, invalid input still ran the save timer and threw an error half a second later.
- **Which option a user picked** is read from each question's `votes` arrays, so the "Your vote" mark always agrees with the counts (the seed data has one question where `users[...].answers` and `votes` disagree).
- **Data is in memory only.** Reloading the page resets everything to the seed data and logs you out, so new polls and votes don't survive a reload.
- Files use `.js` rather than `.jsx`; `vite.config.js` contains a small plugin so Vite still parses JSX in them.

---

## Data

There are two types of objects stored in our database:

* Users
* Questions

### Users

Users include:

| Attribute    | Type             | Description           |
|-----------------|------------------|-------------------         |
| id                 | String           | The user’s unique identifier |
| password   | String           | The user’s password in order to log in the application |
| name          | String           | The user’s first name  and last name     |
| avatarURL  | String           | The path to the image file |
| questions | Array | A list of ids of the polling questions this user created|
| answers      | Object         |  The object's keys are the ids of each question this user answered. The value of each key is the answer the user selected. It can be either `'optionOne'` or `'optionTwo'` since each question has two options.

### Questions

Questions include:

| Attribute | Type | Description |
|-----------------|------------------|-------------------|
| id                  | String | The question’s unique identifier |
| author        | String | The author’s unique identifier |
| timestamp | String | The time when the question was created|
| optionOne | Object | The first voting option|
| optionTwo | Object | The second voting option|

### Voting Options

Voting options are attached to questions. They include:

| Attribute | Type | Description |
|-----------------|------------------|-------------------|
| votes             | Array | A list that contains the id of each user who voted for that option|
| text                | String | The text of the option |

Your code will talk to the database via 4 methods:

* `_getUsers()`
* `_getQuestions()`
* `_saveQuestion(question)`
* `_saveQuestionAnswer(object)`

1) `_getUsers()` Method

*Description*: Get all of the existing users from the database.  
*Return Value*: Object where the key is the user’s id and the value is the user object.

2) `_getQuestions()` Method

*Description*: Get all of the existing questions from the database.  
*Return Value*: Object where the key is the question’s id and the value is the question object.

3) `_saveQuestion(question)` Method

*Description*: Save the polling question in the database. If one of the parameters are missing, an error is thrown.
*Parameters*:  Object that includes the following properties: `author`, `optionOneText`, and `optionTwoText`. More details about these properties:

| Attribute | Type | Description |
|-----------------|------------------|-------------------|
| author | String | The id of the user who posted the question|
| optionOneText| String | The text of the first option |
| optionTwoText | String | The text of the second option |

*Return Value*:  An object that has the following properties: `id`, `author`, `optionOne`, `optionTwo`, `timestamp`. More details about these properties:

| Attribute | Type | Description |
|-----------------|------------------|-------------------|
| id | String | The id of the question that was posted|
| author | String | The id of the user who posted the question|
| optionOne | Object | The object has a text property and a votes property, which stores an array of the ids of the users who voted for that option|
| optionTwo | Object | The object has a text property and a votes property, which stores an array of the ids of the users who voted for that option|
|timestamp|String | The time when the question was created|

4) `_saveQuestionAnswer(object)` Method

*Description*: Save the answer to a particular polling question in the database. If one of the parameters are missing, an error is thrown.
*Parameters*: Object that contains the following properties: `authedUser`, `qid`, and `answer`. More details about these properties:

| Attribute | Type | Description |
|-----------------|------------------|-------------------|
| authedUser | String | The id of the user who answered the question|
| qid | String | The id of the question that was answered|
| answer | String | The option the user selected. The value should be either `"optionOne"` or `"optionTwo"`|


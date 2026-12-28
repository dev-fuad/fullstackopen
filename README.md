# FullStack Open

A certificate course to learn React, Redux, Node.js, MongoDB, GraphQL and TypeScript.

[Link](https://fullstackopen.com/en/)

Contents

- Part 0: Fundamentals of Web App
  - exercise 0.1: HTML Basics
  - exercise 0.2: CSS Basics
  - exercise 0.3: HTML Forms Basics
  - [exercise 0.4: New note diagram](/part0/04-New-note-diagram.md)
  - [exercise 0.5: Single page app diagram](/part0/05-Single-page-app-diagram.md)
  - [exercise 0.6: New note in SPA diagram](/part0/06-New-note-in-SPA-diagram.md)

- Part 1: Introduction to React

  - [course-information](/part1/11-course-information/README.md)
    - exercise 1.1: create course information project and extract header, content and total in its own components
    - exercise 1.2: extract parts from Content component
    - exercise 1.3: use objects for each parts
    - exercise 1.4: use array to store all parts
    - exercise 1.5: combine course name and parts into a single object

  - [unicafe](/part1/16-unicafe/README.md)
    - exercise 1.6: create an app to collect user feedback
    - exercise 1.7: add more statistics
    - exercise 1.8: extract statistics into its own component
    - exercise 1.9: display statistics only once the feedback has been gathered
    - exercise 1.10: extract Button and StatisticsLine
    - exercise 1.11: display the statistics in an HTML table

  - [anecdotes](/part1/112-anecdotes/README.md)
    - exercise 1.12: setup & display a random anecdote from the list of anecdotes
    - exercise 1.13: add ability to vote
    - exercise 1.14: display the most voted anecdote

- Part 2: Communicating with server

  - [course-information](/part2/21-course-information/README.md)
    - exercise 2.1: introduce Course component & make sure adding/removing a course doesn't break the app.
    - exercise 2.2: make sure to display total exercises
    - exercise 2.3: make sure to use reduce to calculate total
    - exercise 2.4: allow arbitrary number of courses
    - exercise 2.5: refactor

  - [phonebook](/part2/26-phonebook/README.md)
    - exercise 2.6: add names in phonebook
    - exercise 2.7: prevent user from adding person with duplicate names
    - exercise 2.8: allow users to add phone numbers
    - exercise 2.9: implement a search field
    - exercise 2.10: refactor phonebook
    - exercise 2.11: fetch initial data from json server
    - exercise 2.12: save new numbers added to our backend server
    - exercise 2.13: extract backend communication to its own module
    - exercise 2.14: allow users to delete entries from phonebook
    - exercise 2.15: allow users to update the phone number of already added person
    - exercise 2.16: show a notificaiton for a few seconds on a successful operation
    - exercise 2.17: handle 404 error

  - [countries](/part2/218-countries/README.md)
    - exercise 2.18: create a searchable countries app
    - exercise 2.19: let user select country to show details of.
    - exercise 2.20: show weather of capital of selected country

- Part 3: Programming a server with NodeJS and Express

  - [phonebook](/part3/31-phonebook/README.md)
    - exercise 3.1: serve a hardcoded list
    - exercise 3.2: return a info page with number of records present
    - exercise 3.3: create a route to get data for a single entry in phonebook
    - exercise 3.4: allow user to delete a single entry
    - exercise 3.5: allow user to add a new entry in phonebook
    - exercise 3.6: add error message if name already exist in phonebook
    - exercise 3.7: add morgan logger
    - exercise 3.8: log data sent in POST request
  - [phonebook](/part3/39-phonebook/backend/README.md)
    - exercise 3.9: make the backend work with frontend
    - exercise 3.10: deploy our backend at https://fullstackopen-486a.onrender.com
    - exercise 3.11: deploy our app (with frontend dist) at https://fullstackopen-486a.onrender.com
    - exercise 3.12: try connection to Mongo Atlas with mongoose
    - exercise 3.13: connect DB with actual Backend moving get and getAll functions to use our MongoDB
    - exercise 3.14: update POST method to save numbers to backend
    - exercise 3.15: update DELETE method to remove entry from DB
    - exercise 3.16: move the error handling of the application to a new error handler middleware
    - exercise 3.17: support updating an entry with PUT method
    - exercise 3.18: update /info path and verify get /:id path are working
    - exercise 3.19: validate name should be at-least 3 character long
    - exercise 3.20: Add validation for phone number
    - exercise 3.21: deploy
    - exercise 3.22: setup eslint

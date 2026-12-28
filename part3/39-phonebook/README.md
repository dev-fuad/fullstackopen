# 3.9 Phonebook

## Frontend

- Step 9:
  - copy app from ../part2/26-phonebook
  - update BASE_URL to point to API hosted on same server
  - add proxy to be able to use local server when debugging

## Backend

- Step 9:
  - copy Backend from ../31-phonebook
  - add scripts to build and copy FE to dist
  - add script to update and push server to deploy latest build
- Step 10:
  - deploy the backend on Render: https://fullstackopen-486a.onrender.com/
- Step 11:
  - deploy the complete App including frontend build in dist folder
- Step 12:
  - introduce a temporary mongo.js to test connection with DB
- Step 13:
  - connect DB with actual Backend moving get and getAll functions to use our MongoDB
- Step 14:
  - update POST method to save new numbers to DB
- Step 15:
  - update the DELETE method to remove entry from DB
- Step 16:
  - move the error handling of the application to a new error handler middleware
- Step 17:
  - support updating an entry with PUT method
- Step 18:
  - rectify and verify /info and /api/persons/:id paths
- Step 19:
  - validate name should be at-least 3 character long
- Step 20:
  - add validation for phone number too
- Step 21:
  - deploy
- Step 22:
  - setup eslint

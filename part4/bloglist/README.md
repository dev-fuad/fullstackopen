# Blog List

Part 4-a
- Step 1
  - setup the blog list project
- Step 2
  - refactor the application into separate modules

- Step 3 - 7 were made on temporary file

Part 4-b
- Step 1
  - setup supertest
  - write tests for the get API
  - update blogs controller to use async/await
- Step 2
  - write a test to assert that blog objects returned from APIs have identifier as "id" instead of "_id"
- Step 3
  - verify POST request creates a new blog
- Step 4
  - assert that if "likes" property is missing it defaults to 0 likes
- Step 5
  - assert that if either "title" 0r "url" is missing it fails with status 400
- Step 6
  - write the request for deleting a blog with tests
- Step 7
  - write the request for updating a blog with tests

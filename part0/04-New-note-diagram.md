## Sequence diagram of user submitting a form to Server

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note left of browser: User enters a note and<br> clicks the Save Button
    Note right of browser: The browser submits a form with method POST and action `/new_note`
    browser->>server: POST /exampleapp/new_note -d 'note=Sample'
    activate server
    Note left of server: The server adds the note to notes list.
    server-->>browser: 302 Redirect to /exampleapp/notes
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: The browser starts executing the JavaScript code that fetches the JSON from the server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "HTML is easy", "date": "2023-1-1" }, ... ]
    deactivate server
    Note left of server: The data also include the newly added note<br> `{"content": "Samlple", "date": "2026-12-14T19:26:06.463Z"
```

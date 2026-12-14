## Sequence diagram of User adding a new note in SPA app.

```mermaid
sequenceDiagram
    actor user
    participant browser
    participant server

    user->>browser: Adds a note in text field and press Save button
    activate browser
    Note over browser: adds the note to locally saved list of notes
    browser->>browser: updates the list on page
    browser->>server: POST /https://studies.cs.helsinki.fi/exampleapp/new_note_spa<br> -d '{content: "Sample", date: "2026-12-14T20:17:46.845Z"}'
    deactivate browser

    activate server
    Note left of server: The server adds the note to notes list.
    server-->>browser: 201 {"message":"note created"}
    deactivate server

    activate browser
    Note over browser: logs the response in console
    deactivate browser
    
```

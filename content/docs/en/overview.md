# Overview

Filament Rust is an unofficial community port of Filament 5.x to Laravel Rust.

A resource is a Rust type. `form` returns a schema. `table_columns` names the columns.
The panel sends that schema to the browser as JSON. The React renderer draws it.

When a field is `live`, the browser posts the new state to the server. The server runs the
closures and returns the next state. The browser does not reimplement the rules.

`GET /admin/dashboard` counts the notes, sums their votes, and counts comments. The numbers come
from MySQL. An empty table reports zero. `mine=true` counts only the signed-in user's notes, and
counts comments on those notes, including a comment written by someone else. Comments on another
person's notes are left out. A guest who asks for that receives 401.

`POST /admin/login` signs in with an email and a password. The email is matched in lower case.
A wrong password is 422 and leaves the visitor signed out. `GET /admin/me` returns the signed-in
user, or 401 for a guest. `POST /admin/logout` ends the session. Deleting a note accepts that session.

`GET /admin/search` finds notes by title or by the text of a comment. A note is listed once.
A blank search returns nothing. At most five
hits come back, each with a link to that note and the owner's name. A note with no user has a
null owner. A percent sign is a literal character.
`mine=true` limits the hits to the signed-in user. A guest who asks for that receives 401.

This project is not affiliated with the Filament team.

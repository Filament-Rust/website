# Overview

Filament Rust is an unofficial community port of Filament 5.x to Laravel Rust.

## What a resource is

A resource is a Rust type. `form` returns a schema. `table_columns` names the columns.
The panel sends that schema to the browser as JSON. The React renderer draws it.

## Panel shell

`GET /admin` returns the shell. Navigation has Dashboard at `/admin/dashboard` and Notes at
`/admin/notes`, each with a label and an icon. A guest has a null `user`. A signed-in caller
receives that person's name and email.

```json
{
  "navigation": [
    { "label": "Dashboard", "url": "/admin/dashboard", "icon": "chart-bar" },
    { "label": "Notes", "url": "/admin/notes", "icon": "document-text" }
  ],
  "user": null
}
```

## Live fields

When a field is `live`, the browser posts the new state to the server. The server runs the
closures and returns the next state. The browser does not reimplement the rules.

## Dashboard

`GET /admin/dashboard` returns `heading` `Dashboard` and one breadcrumb, Dashboard, with a null `url`.
It counts the notes, sums their votes, and counts comments. The numbers come
from MySQL. An empty table reports zero. `mine=true` counts only the signed-in user's notes, and
counts comments on those notes, including a comment written by someone else. Comments on another
person's notes are left out. A guest who asks for that receives 401.
The same response includes a bar chart named `Notes by owner`. Each point is an owner's name and
how many notes they have. Notes with no user are one point labeled `No owner`. Owners are ordered
by name. `mine=true` leaves only the signed-in user's point, or no points when that user has no notes.
The same response includes `tables`. The first table is `Recent notes`, with columns `title`, `votes`, `owner`, `created`, and `updated`.
It lists at most five notes, newest first. Each row includes `createdAt` and `updatedAt` and links to `/admin/notes/{id}`.
`mine=true` lists only the signed-in user's notes. An empty table has no records.

## Authentication

`POST /admin/login` signs in with an email and a password. The email is matched in lower case.
A wrong password is 422 and leaves the visitor signed out. `GET /admin/me` returns the signed-in
user, or 401 for a guest. `POST /admin/logout` ends the session. Deleting a note accepts that session.
`GET /admin/profile` reads the signed-in user's name and email. A guest receives 401.
`PATCH /admin/profile` changes the name and email. The email is stored in lower case. An email that another user already has is 422 and the profile stays.
Sending `password` also requires `currentPassword` and `passwordConfirmation`. A wrong current password is 422 and the message is `The password is incorrect.`
A confirmation that does not match is 422. A password shorter than 8 characters is 422. The old password then stops signing in, and the new password works.
The response notification title is `Profile updated`.
`POST /admin/forgot-password` sends a reset link when that email has an account. The response message is always `If that email has an account, we've sent it a reset link.`
A second request within a minute does not send another link.
`POST /admin/reset-password` sets a new password with `email`, `token`, `password`, and `passwordConfirmation`. The password must be at least 8 characters and the confirmation must match.
A wrong or used token is 422 and the message is `This password reset token is invalid.` The old password then stops signing in. The response does not sign the user in.
The notification title is `Password reset`.
`POST /admin/email/verification-notification` emails a verification link to the signed-in user. The response message is `We've sent a verification link.` A guest receives 401. An address that is already verified returns `Your email is already verified.` and sends nothing.
`GET /admin/email/verify/{id}/{hash}` opens the signed link and records `emailVerifiedAt`. The notification title is `Email verified`. Opening the same link again still succeeds. A link for another user is 403 and the message is `This verification link is invalid.`

## Search

`GET /admin/search` finds notes by title or by the text of a comment. A note is listed once.
A blank search returns nothing, and `empty` is null. A search with no matching note returns `empty` with heading `No results`.
A search that finds notes has a null `empty`. At most five
hits come back, each with a link to that note, the owner's name, and `createdAt` and `updatedAt`. A note with no user has a
null owner. Each hit says where it matched: `title`, `comment`, or `both`. When a comment
matched, `detail` is the oldest matching comment on that note. A title-only hit has a null `detail`.
A percent sign is a literal character.
`mine=true` limits the hits to the signed-in user. A guest who asks for that receives 401.

> This project is not affiliated with the Filament team.

# Resources

A resource describes one model. The sandbox uses it for notes.

`form` lists the fields. `table_columns` lists the columns a person can sort and search.
Unknown column names are rejected before any SQL is built.

## Listing notes

`GET /admin/notes` reads the rows from MySQL. `search` matches the title.
`sort` is `title` or `votes`, and `direction=desc` reverses the order.
`votes_min` keeps rows whose votes are at least that number. `has_comments=true` keeps notes
that have at least one comment, and `has_comments=false` keeps notes with none. `mine=true` keeps only the
signed-in user's notes. A guest who asks for `mine=true` receives 401.
`tab` is `all`, `mine`, `commented`, or `silent`. The list returns those four tabs and marks the
active one. `commented` and `silent` override `has_comments`. `mine` uses the signed-in user, and a
guest who asks for it receives 401. Any other tab is 422. `per_page` is 10, 15, 25,
or 50. The default is 15. Any other number is 422. The list also returns `lastPage`, and `from` and `to`
for the rows on this page. An empty page has null `from` and `to`. A page past the end is empty and
`lastPage` stays the real last page. Header actions are create, export, and import. The bulk action
is delete and it requires confirmation. Each row also has view, edit, and delete. View reads the
note, edit changes it, and delete asks for confirmation.
The list also returns `filters`. `votesMin` is a number filter and is active when `votes_min` is set.
`hasComments` is a ternary filter: `yes`, `no`, or blank. The commented and silent tabs set it.
The export uses the same filters and is not paged.
`GET /admin/notes/export` downloads those same rows as CSV. Commas and quotes are escaped,
and a cell that starts with `=` is prefixed so a spreadsheet does not run it as a formula.
`POST /admin/notes/import` reads that CSV. The caller must be signed in, or the answer is 401.
The header must be `title,votes`. One invalid row rejects the whole file, so no partial import is saved.

## The note form

The list includes that form. `title` is required and at most 255 characters. `votes` is a required number.
`POST /admin/notes` creates a row from `title` and `votes`. The caller must be signed in, or the
answer is 401 and nothing is saved. A form that fails validation is still 422. Fields outside that form are ignored.
Creating, updating, and deleting a note returns a success notification. A rejected form does not.
Importing a file and confirming a bulk delete return one too.

## Reading one note

`GET /admin/notes/{note}` reads one row and adds an infolist. It also returns the same form as the
list, with `state` set to the current title and votes. Editing the note changes that state.
The entries are Title, Votes,
and Comments. The comment count also appears on each row of the list. It is not a sort column.
The same page lists a comments relation. Its count matches the infolist, and its address is
`GET /admin/notes/{note}/comments`. `PATCH /admin/notes/{note}` changes those columns,
and `DELETE /admin/notes/{note}` removes the row. A missing note is 404. A missing or
too-long title is 422.

## Bulk delete

`POST /admin/notes/bulk` deletes the selected rows. Without `confirmed`, it opens a
confirmation and deletes nothing. An unknown action is 422.

## Owners

A signed-in user who creates or imports a note becomes its owner, stored as `userId`.
The list and the note page also show that person's name as `owner`. A note with no user has a
null owner. Changing the title or votes does not change the owner.
A guest cannot create or import a note.
Another signed-in user receives 403 when updating, deleting, bulk-deleting, or running the
delete action on that note, and the row stays. A note with no owner can be changed by any
signed-in user. Deleting a note requires a signed-in user. A guest receives 403 and the row stays.
This covers `DELETE /admin/notes/{note}`, a bulk delete, and the delete action.

## Comments

`GET /admin/notes/{note}/comments` lists the comments on that note, oldest first.
`tab` is `all` or `mine`. The list returns those two tabs and marks the active one.
`mine`, or `mine=true`, keeps only comments written by the signed-in user. A guest who asks for
that receives 401. Any other tab is 422. The export uses the same filter.
`sort=body` orders them by text, and `direction=desc` reverses that order or the default id order.
`sort=author` is 422 because the author is not a sort column. The body column is marked sortable.
It uses the same `per_page` values as the notes list, and the same `lastPage`, `from`, and `to` fields.
Its actions are create, export, and import for that note. Bulk delete requires confirmation.
`search` matches the comment text on that note only.
A blank search returns every comment. A percent sign is a literal character.
`GET /admin/notes/{note}/comments/export` downloads `comments.csv` with `body` and `author`.
It keeps the same search and sort, ignores paging, and leaves the author cell empty when the comment has no user.
A comma or quote in the body is escaped, and a body that starts with `=` is prefixed so a spreadsheet does not treat it as a formula.
`POST /admin/notes/{note}/comments/import` reads that same `body,author` file. The caller must be signed in, or the answer is 401.
Every imported row is stored on that note with the signed-in user as `author`; the author cell in the file is ignored.
An empty body, a body longer than 1000 characters, or a different header is 422 and nothing from that file is saved.
A header with no rows imports nothing. A missing note is 404.
The comment list includes that form. `body` is required and at most 1000 characters.
Each comment row can be edited or deleted. Delete asks for confirmation.
`POST /admin/notes/{note}/comments` adds one. The caller must be signed in, or the answer is 401.
The body is required and at most 1000 characters. The comment stores that user as `userId` and shows the user's name as `author`.
A comment with no user has a null author. Editing the body leaves the author unchanged.
`PATCH /admin/notes/{note}/comments/{comment}` changes the body when the caller wrote it or owns the note.
The author stays the same. `DELETE /admin/notes/{note}/comments/{comment}` removes it under the same rule.
`POST /admin/notes/{note}/comments/bulk` deletes the selected comments on that note. Without `confirmed`
it opens a confirmation and deletes nothing. A guest receives 401. Another signed-in user receives 403.
A missing comment, or a comment from another note, is 404 and nothing is deleted. An unknown action is 422.
Another signed-in user receives 403. A guest receives 401. A comment that belongs to a different note is 404.
Deleting the note removes its comments.

`POST /_filament/action` with `name` set to `delete` and a `record` id removes that note
after confirmation. Without `confirmed`, it opens a modal and leaves the row. A confirmed
delete of a missing note is 404. A different action name does not delete the row.

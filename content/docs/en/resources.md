# Resources

A resource describes one model. The sandbox uses it for notes.

`form` lists the fields. `table_columns` lists the columns a person can sort and search.
Unknown column names are rejected before any SQL is built.

## Listing notes

`GET /admin/notes` reads the rows from MySQL. `search` matches the title.
`sort` is `title` or `votes`, and `direction=desc` reverses the order.
The list returns `sort` with the column and direction that were applied. The default is `title` and `asc`.
`direction` is `asc` or `desc`. A blank direction is `asc`. Any other direction is 422.
`group=owner` groups the rows by owner. Notes with no owner come first, then owners in the order
they were created. Inside a group the requested sort still applies. The list returns `grouping`
and each row's `group`. With no `group` query, `grouping` is null and each `group` is null.
A blank group is the flat list. Any other group is 422. The export uses that order and still has
`title,votes` columns.
`votes_min` keeps rows whose votes are at least that number. `has_comments=true` keeps notes
that have at least one comment, and `has_comments=false` keeps notes with none. `mine=true` keeps only the
signed-in user's notes. A guest who asks for `mine=true` receives 401.
`tab` is `all`, `mine`, `commented`, or `silent`. The list returns those four tabs and marks the
active one. `commented` and `silent` override `has_comments`. `mine` uses the signed-in user, and a
guest who asks for it receives 401. Any other tab is 422. `per_page` is 10, 15, 25,
or 50. The default is 15. Any other number is 422. `columns` chooses the visible columns.
The default is `title`, `votes`, `comments`, `owner`, and `created`. `columns=owner,title` returns those two, in that order.
A blank value uses the default. An unknown name, a repeated name, or an empty item is 422.
The records still include every field, including `createdAt` and `url`. `url` is the address of that note.
`sort=created` orders by that time, and `direction=desc` lists the newest note first.
When `total` is 0 the list returns `empty`, with heading `No notes`. A list with rows has a null `empty`.
The list also returns `heading` `Notes` and `breadcrumbs`. They are Dashboard, then Notes.
Dashboard links to `/admin/dashboard`. The current page has a null `url`.
The export ignores `columns` and stays `title,votes`.
The list also returns `lastPage`, and `from` and `to`
for the rows on this page. An empty page has null `from` and `to`. A page past the end is empty and
`lastPage` stays the real last page. The list also returns `links`. `previous` is null on the first page.
`next` is null on the last page and on a page past the end. Both URLs keep the current search, sort, filters, tab, columns, and `per_page`.
`links.pages` lists the page numbers to show. Each item has `page`, `url`, and `active`. The current page is `active`.
A list longer than 7 pages keeps the first page, the last page, and the two pages on either side of the current page.
Header actions are create, export, and import. The bulk action
is delete and it requires confirmation. `all` set to true deletes every note that matches the list filters, and the posted ids are ignored.
The caller must be allowed to delete every match, or the answer is 403 and nothing is deleted. A guest also receives 403.
`confirmed` false returns the confirmation modal and deletes nothing.
Each row also has view, edit, and delete. View reads the
note, edit changes it, and delete asks for confirmation.
A guest sees only view on each row, only export in the header, and no bulk action.
Create, import, and bulk delete appear for any signed-in user. Edit and delete appear when that
user owns the note, or when the note has no owner. Someone else's note stays view-only.
The list also returns `summaries`. The votes summary is a `sum` of every matching note, including notes on other pages.
An empty match sums to `0`. `votes_min` changes that sum.
The same list adds a `count` of matching notes, plus the `min` and `max` vote.
They include notes on other pages. An empty match has count `0` and null `min` and `max`.
The list also returns `filters`. `votesMin` is a number filter and is active when `votes_min` is set.
`hasComments` is a ternary filter: `yes`, `no`, or blank. The commented and silent tabs set it.
`owner` is a select filter. Its value is a user id, or `none` for notes with no owner. A blank value leaves it off.
Any other value is 422. The options are the owners of existing notes, plus `No owner` when a note has no owner.
The export and the votes summary use that filter. The mine tab still applies as well, so the two can leave the list empty.
`created` is a select filter. `today`, `before`, and `after` compare the note's creation date with the application clock in UTC.
A blank value leaves it off. Any other value is 422. The export, the votes summary, and bulk delete with `all` use that filter.
`updated` uses the same `today`, `before`, and `after` values for the time the note was last changed.
A blank value leaves it off. Any other value is 422. The export, the votes summary, and bulk delete with `all` use it.
Each note includes `updatedAt`. `sort=updated` orders by that time. The export header stays `title,votes`.
Editing a note changes `updatedAt` and leaves `createdAt` as it was.
`rules` is a query filter. Rules are separated by `|`. Each rule is `column:operator:value`.
A note rule can use `title` with `contains`, `starts`, `ends`, `eq`, or `ne`, or `votes` with `eq`, `ne`, `gt`, `lt`, `ge`, or `le`.
A blank value leaves it off. An unknown column, an unknown operator, or a votes value that is not a whole number is 422.
Every rule must match. The export, the votes summary, and bulk delete with `all` use it.
`pinned=yes` keeps pinned notes and `pinned=no` keeps the others. A blank value leaves the filter off. Any other value is 422.
The export, the votes summary, and bulk delete with `all` use it. The export header stays `title,votes`.
The export uses the same filters and is not paged.
`ids` limits the export to those rows. A blank value exports every match. The other filters still apply, so a selected row that fails them is left out.
An unknown id is left out. A repeated id, an empty item, or a value that is not a whole number is 422. The header stays `title,votes`.
`GET /admin/notes/export` downloads those same rows as CSV. Commas and quotes are escaped,
and a cell that starts with `=` is prefixed so a spreadsheet does not run it as a formula.
`POST /admin/notes/import` reads that CSV. The caller must be signed in, or the answer is 401.
The header must be `title,votes`. One invalid row rejects the whole file, so no partial import is saved.
A client that asks for JSON gets a 422 body that names the problem. A bad header says `The header must be title,votes.`
Data rows are numbered from 1. An empty title says `Row 2: title is empty.`
A vote that is not a whole number says `Row 1: votes must be a whole number.`

## The note form

The list includes that form. `title` is required and at most 255 characters. `votes` is a required number.
`pinned` is a toggle. Omitting it stores false. Creating and updating a note save it with the title and votes.
`POST /admin/notes` creates a row from `title` and `votes`. The caller must be signed in, or the
answer is 401 and nothing is saved. A form that fails validation is still 422. Fields outside that form are ignored.
Creating, updating, and deleting a note returns a success notification. A rejected form does not.
Importing a file and confirming a bulk delete return one too.

## Reading one note

`GET /admin/notes/{note}` reads one row and adds an infolist. It also returns the same form as the
list, with `state` set to the current title and votes. Editing the note changes that state.
The entries are Title, Votes,
and Comments. The page also returns `sections`. `Details` holds title, votes, owner, and created.
The created value is the same UTC timestamp as `createdAt` on the list.
The page also shows `updated`, matching `updatedAt` on the list. The page returns `updatedAt`.
The page returns `heading` set to the note title, and `breadcrumbs`: Dashboard, Notes, then that title.
Notes links to `/admin/notes`. The current page has a null `url`.
`Activity` holds the comment count. The flat `entries` list keeps its order.
The comment count also appears on each row of the list. It is not a sort column.
The same page lists a comments relation. Its count matches the infolist, and its address is
`GET /admin/notes/{note}/comments`. The relation also returns `columns` for `body`, `author`, `created`, and `updated`,
and up to five comments, oldest first. `count` includes comments past those five. Each preview row includes `url`.
When the note has no comments, `empty` has heading `No comments`. A note with comments has a null `empty`. `PATCH /admin/notes/{note}` changes those columns,
and `DELETE /admin/notes/{note}` removes the row. A missing note is 404. A missing or
too-long title is 422.
The page also returns `actions`. A guest sees none. Any signed-in user sees replicate.
`POST /admin/notes/{note}/replicate` copies the title and votes into a new note owned by the caller.
Comments are not copied. The original note stays. The attachment is not copied. The copy keeps `pinned`. A guest receives 401. A missing note is 404.
Edit and delete appear when that user owns the note, or the note has no owner. Delete asks for confirmation.
The owner also sees attach. `POST /admin/notes/{note}/attachment` stores an image of at most 2048 kilobytes.
The notification title is `Attachment saved`. The page returns `attachmentName` and `attachmentUrl`.
`GET /admin/notes/{note}/attachment` downloads that image. A note with no image is 404.
A file that is not an image is 422 and the message is `The attachment field must be an image.`
Another user receives 403 and nothing is stored. `DELETE /admin/notes/{note}/attachment` removes the file.
The notification title is `Attachment removed`. Deleting the note removes the file too.

## Bulk delete

`POST /admin/notes/bulk` deletes the selected rows. Without `confirmed`, it opens a
confirmation and deletes nothing. An unknown action is 422.
`action` `edit` sets `votes` on the selected notes. `votes` is required, or the answer is 422.
Without `confirmed`, the title is `Confirm edit` and the votes stay. With `confirmed`, the type is `edited`, `updated` is how many notes changed, and the notification title is `Notes updated`.
`all` true uses the list filters and ignores the posted ids. A guest receives 403. If one selected note cannot be updated, the answer is 403 and every vote stays.
A signed-in list offers bulk actions delete, then edit.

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
The list returns `sort`. With no `sort` query the column is `id`. The direction rules match the notes list.
`columns` chooses `body`, `author`, `created`, and `updated`. The default is all four. `columns=author` returns only that column.
Each comment includes `createdAt` and `updatedAt`. `sort=created` orders by that time. `sort=updated` orders by the last change. The export header stays `body,author`.
`updated` uses the same `today`, `before`, and `after` values for the time the comment was last changed. Any other value is 422.
The export and bulk delete with `all` use it.
A comment rule uses `body` with `contains`, `starts`, `ends`, `eq`, or `ne`. Every rule must match. The export and bulk delete with `all` use those rules too.
An unknown name is 422. The comment records still include `body`.
`sort=author` is 422 because the author is not a sort column. The body column is marked sortable.
It uses the same `per_page` values as the notes list, and the same `lastPage`, `from`, `to`, and `links` fields.
`previous` and `next` keep that note's search, sort, tab, columns, and `per_page`.
The comment list uses the same `links.pages` numbers.
Each comment record includes `url`, the address of that comment. When no comment matches, `empty` has heading `No comments`.
A list with rows has a null `empty`.
The list returns `heading` `Comments` and `breadcrumbs`: Dashboard, Notes, the note title, then Comments.
The note title links to that note. The current page has a null `url`.
`GET /admin/notes/{note}/comments/{comment}` reads that comment. `heading` is the comment body.
`breadcrumbs` are Dashboard, Notes, the note title, Comments, then the body. Comments links to that note's comment list.
The current page has a null `url`. `Details` holds body, author, and created. It also holds updated, matching `updatedAt`. The created value matches `createdAt`.
Editing a comment changes `updatedAt` and leaves `createdAt`.
An unsigned comment has an empty author. The page returns the list form, and `state.body` is the current body.
A guest sees no page actions. Any signed-in user sees replicate.
`POST /admin/notes/{note}/comments/{comment}/replicate` copies the body onto the same note and sets the author to the caller.
The original comment stays. A guest receives 401. A comment on another note is 404.
Each row includes view. Edit and delete stay limited to the comment's author or the note's owner.
A comment that belongs to another note is 404.
The list also returns `filters`. `author` is a select filter. Its value is a user id, or `none` for a comment with no author.
A blank value leaves it off. Any other value is 422. The options are the authors of comments on that note, plus `No author` when one has no author.
`created` is `today`, `before`, or `after`, compared with the application clock in UTC. Any other value is 422.
The export and bulk delete with `all` use both filters. The mine tab still applies, so the two can leave the list empty.
Its actions are create, export, and import for that note. Bulk delete requires confirmation.
`search` matches the comment text on that note only.
A blank search returns every comment. A percent sign is a literal character.
`GET /admin/notes/{note}/comments/export` downloads `comments.csv` with `body` and `author`.
`ids` limits that download to those comments on this note. A blank value exports every match. The other filters still apply.
A comment on another note is left out. A repeated id, an empty item, or a value that is not a whole number is 422. The header stays `body,author`.
It keeps the same search and sort, ignores paging, and leaves the author cell empty when the comment has no user.
A comma or quote in the body is escaped, and a body that starts with `=` is prefixed so a spreadsheet does not treat it as a formula.
`POST /admin/notes/{note}/comments/import` reads that same `body,author` file. The caller must be signed in, or the answer is 401.
Every imported row is stored on that note with the signed-in user as `author`; the author cell in the file is ignored.
An empty body, a body longer than 1000 characters, or a different header is 422 and nothing from that file is saved.
An empty body on the second data row says `Row 2: body is empty.` A bad header says `The header must be body,author.`
A header with no rows imports nothing. A missing note is 404.
The comment list includes that form. `body` is required and at most 1000 characters.
Each comment row can be edited or deleted. Delete asks for confirmation.
A guest sees only export. Create and import appear for any signed-in user.
Edit and delete appear when the caller wrote the comment or owns the note.
Bulk delete appears when that user owns the note, or can delete at least one comment on the page.
`POST /admin/notes/{note}/comments` adds one. The caller must be signed in, or the answer is 401.
The body is required and at most 1000 characters. The comment stores that user as `userId` and shows the user's name as `author`.
A comment with no user has a null author. Editing the body leaves the author unchanged.
`PATCH /admin/notes/{note}/comments/{comment}` changes the body when the caller wrote it or owns the note.
The author stays the same. `DELETE /admin/notes/{note}/comments/{comment}` removes it under the same rule.
`POST /admin/notes/{note}/comments/bulk` deletes the selected comments on that note. Without `confirmed`
it opens a confirmation and deletes nothing. `all` set to true deletes every comment on that note that matches the list filters, and the posted ids are ignored.
The caller must be allowed to delete every match, or the answer is 403 and nothing is deleted.
A guest receives 401. Another signed-in user receives 403.
A missing comment, or a comment from another note, is 404 and nothing is deleted. An unknown action is 422.
Another signed-in user receives 403. A guest receives 401. A comment that belongs to a different note is 404.
Deleting the note removes its comments.

`POST /_filament/action` with `name` set to `delete` and a `record` id removes that note
after confirmation. Without `confirmed`, it opens a modal and leaves the row. A confirmed
delete of a missing note is 404. A different action name does not delete the row.

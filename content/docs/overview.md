# Overview

Filament Rust is an unofficial community port of Filament 5.x to Laravel Rust.

A resource is a Rust type. `form` returns a schema. `table_columns` names the columns.
The panel sends that schema to the browser as JSON. The React renderer draws it.

When a field is `live`, the browser posts the new state to the server. The server runs the
closures and returns the next state. The browser does not reimplement the rules.

This project is not affiliated with the Filament team.

## findings-route · The default findings route

Every action has one `findings` route to `planning`. A card states it only
when it has something to add.

- An `open` finding line stops the procedure at the next step that is not a
  review step. The action carries no known finding into an approval or a
  write.
- No other route is taken while a line is `open`.
- The route commits the entry with its lines. `planning` settles each one
  as the findings rule says.

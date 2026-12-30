(node
  kind: (kind) @type)

(node
  kind: (string) @string.special.symbol)

(missing
  kind: (kind) @type)

(missing
  kind: (string) @string.special.symbol)

(field
  name: (field_name) @variable.member)

[
  "ERROR"
  "MISSING"
  "UNEXPECTED"
] @keyword.exception

[
  "NULL"
  "INVALID"
] @constant.builtin

(character) @character

(integer) @number

[
  "("
  ")"
  "["
  "]"
] @punctuation.bracket

[
  ":"
  ","
  "-"
] @punctuation.delimiter

(comment) @comment @spell

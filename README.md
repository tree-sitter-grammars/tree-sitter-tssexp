# tree-sitter-tssexp

[![CI][ci]](https://github.com/tree-sitter-grammars/tree-sitter-tssexp/actions/workflows/ci.yml)
[![discord][discord]](https://discord.gg/w7nTvsVJhm)
[![matrix][matrix]](https://matrix.to/#/#tree-sitter-chat:matrix.org)
[![crates][crates]](https://crates.io/crates/tree-sitter-tssexp)

A tree-sitter parser for the S-expression trees printed by tree-sitter (`Node::to_sexp`,
`tree-sitter test`, and `tree-sitter parse` output with `[row, column]` ranges):

```scheme
(source_file
  ; a comment
  (function_definition
    name: (identifier)
    parameters: (parameters (MISSING ")"))
    body: (ERROR (UNEXPECTED '''))))

(module [0, 0] - [2, 0]
  (pass_statement [1, 2] - [1, 6]))
```

## References

- [`ts_subtree__write_to_string`](https://github.com/tree-sitter/tree-sitter/blob/master/lib/src/subtree.c)

[ci]: https://img.shields.io/github/actions/workflow/status/tree-sitter-grammars/tree-sitter-tssexp/ci.yml?logo=github&label=CI
[discord]: https://img.shields.io/discord/1063097320771698699?logo=discord&label=discord
[matrix]: https://img.shields.io/matrix/tree-sitter-chat%3Amatrix.org?logo=matrix&label=matrix
[crates]: https://img.shields.io/crates/v/tree-sitter-tssexp?logo=rust

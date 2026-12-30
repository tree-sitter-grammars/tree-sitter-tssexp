/**
 * @file S-expression trees printed by tree-sitter
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: 'tssexp',

  extras: $ => [/\s/, $.comment],

  word: $ => $.kind,

  rules: {
    document: $ => repeat($._node),

    _node: $ => choice($.node, $.error, $.missing, $.unexpected, $.null),

    node: $ => seq(
      '(',
      field('kind', choice($.kind, $.string)),
      optional($.range),
      repeat($._child),
      ')',
    ),

    error: $ => seq('(', 'ERROR', optional($.range), repeat($._child), ')'),

    missing: $ => seq(
      '(',
      'MISSING',
      field('kind', choice($.kind, $.string)),
      optional($.range),
      ')',
    ),

    unexpected: $ => seq(
      '(',
      'UNEXPECTED',
      field('character', choice($.character, $.integer, 'INVALID')),
      optional($.range),
      ')',
    ),

    null: _ => seq('(', 'NULL', ')'),

    _child: $ => choice($._node, $.field),

    field: $ => seq(field('name', $.field_name), ':', field('value', $._node)),

    range: $ => seq(field('start', $.point), '-', field('end', $.point)),

    point: $ => seq('[', field('row', $.integer), ',', field('column', $.integer), ']'),

    kind: _ => /[A-Za-z_$][A-Za-z0-9_$]*/,

    field_name: _ => /[A-Za-z_][A-Za-z0-9_]*/,

    // `'x'`, `'\n'`, `'\t'`, `'\r'`, `'\0'`, and `'''` for a quote.
    character: _ => token(seq('\'', choice(/\\[ntr0]/, /[^\n]/), '\'')),

    integer: _ => /\d+/,

    // An anonymous node's name. It is not escaped, so a missing `"` prints as `(MISSING """)`.
    string: _ => /"[^"\n]*"|"""/,

    comment: _ => /;.*/,
  },
});

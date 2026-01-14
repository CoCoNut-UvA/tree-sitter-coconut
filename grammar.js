/**
 * @file a tree-sitter grammar for the CoCoNut DSL
 * @author anon
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "coconut",

  extras: $ => [
    /[ \t\r\n]/,
    $.line_comment,
    $.block_comment,
  ],

  rules: {
    source_file: $ => sepBy(";", $._decl),

    line_comment: _ => seq("//", /.*/),
    block_comment: _ => seq("/*", optional(/([^*]|\*[^/])+/), "*/"),

    _decl: $ => choice($.phase, $.cycle, $.pass, $.traversal, $.node, $.nodeset, $.enum),

    phase: $ => seq(optional("start"), "phase", $.ident, "{", sepBy(",", $._phase_content), "}"),
    cycle: $ => seq(optional("start"), "cycle", $.ident, "{", sepBy(",", $._phase_content), "}"),
    _phase_content: $ => choice($.info, $.uid, $.gate, $.actions),

    gate: $ => seq("gate", optional(seq("=", $.ident))),

    pass: $ => seq("pass", field("name", $.ident), optional(choice(
      seq("{", sepBy(",", $._pass_content), "}"),
      seq("=", field("func", $.ident))
    ))),
    _pass_content: $ => choice($.info, $.uid, $.func),

    traversal: $ => seq("traversal", $.ident, "{", sepBy(",", $._traversal_content), "}"),
    _traversal_content: $ => choice($.info, $.uid, $.nodes, $.travdata),

    actions: $ => seq("actions", "{", sepBy(";", $._action), "}"),
    _action: $ => choice($.traversal, $.pass, $.phase, $.cycle, $.ident),

    nodes: $ => seq("nodes", "=", $.set_expression),

    set_expression: $ => $._set_expression,
    _set_expression: $ => choice(
      $._set_operation,
      seq("(", alias($._set_operation, $.set_expression), ")"),
      seq("{", sepBy(",", $.ident), "}"),
      $.ident,
    ),
    _set_operation: $ => prec.left(seq($._set_expression, choice("|", "&", "-"), $._set_expression)),

    node: $ => seq(optional("root"), "node", $.ident, "{", sepBy(",", $._node_content), "}"),
    _node_content: $ => choice($.children, $.attributes, $.equations, $.lifetimes),

    children: $ => seq("children", "{", sepBy(",", $.child), "}"),
    child: $ => seq(
      field("type", $.ident),
      field("name", $.ident),
      optional(alias($.child_specifications, $.specifications)),
    ),
    child_specifications: $ => seq("{", sepBy(",", $._child_specification), "}"),
    _child_specification: $ => choice("constructor", $.lifetime),

    attributes: $ => seq("attributes", "{", sepBy(",", $.attribute), "}"),
    attribute: $ => seq(
      optional("user"),
      field("type", $.ident),
      field("name", $.ident),
      optional(alias($.attribute_specifications, $.specifications))
    ),
    attribute_specifications: $ => seq("{", sepBy(",", $._attribute_specification), "}"),
    _attribute_specification: $ => choice("constructor", "inherited", "synthesized", $.lifetime),

    equations: $ => seq("equations", "{", sepBy(",", $.equation), "}"),
    equation: $ => seq($.equation_target, "=", $.equation_product),
    equation_target: $ => seq(field("value", $.ident), ".", field("field", $.ident)),
    equation_product: $ => seq("{", optional(seq("args", "=", $.equation_args)), "}"),
    equation_args: $ => seq("{", sepBy(",", alias($.equation_target, $.equation_dependency)), "}"),

    lifetimes: $ => seq("lifetime", "{", sepBy(",", $.lifetime), "}"),
    lifetime: $ => seq(
      choice("disallowed", "allowed", "mandatory", "optional"),
      optional(seq(optional($.lifetime_range), "->", optional($.lifetime_range))),
    ),
    lifetime_range: $ => choice(
      "(",
      ")",
      seq("(", $.range_spec),
      seq($.range_spec, ")"),
      seq($.range_spec, "]"),
      seq("[", $.range_spec),
    ),
    range_spec: $ => sepBy1(".", $.ident),

    nodeset: $ => seq("nodeset", $.ident, choice(
      seq("=", $.set_expression),
      seq("{", sepBy(",", choice($.info, $.nodes, $.attributes)), "}"),
    )),

    enum: $ => seq("enum", $.ident, "{", sepBy(",", $._enum_content), "}"),
    _enum_content: $ => choice($.info, $.prefix, $.values),

    values: $ => seq("values", "{", sepBy(",", $.ident), "}"),

    travdata: $ => seq("travdata", "{", sepBy(",", $.travdatum), "}"),
    travdatum: $ => seq(
      optional("user"),
      field("type", $.ident),
      field("name", $.ident),
    ),

    func: $ => seq("func", "=", $.ident),
    info: $ => seq("info", "=", $.string),
    prefix: $ => seq("prefix", "=", $.ident),
    uid: $ => seq("uid", "=", $.ident),

    ident: _ => /[A-Za-z][A-Za-z0-9_]*/,
    string: $ => seq('"', repeat(choice($.string_escape, /[^\\"]/)), '"'),
    string_escape: _ => token.immediate(seq("\\", /./)),
  }
});


/**
 * Creates a rule to optionally match one or more of the rules separated by the separator.
 *
 * Does not allow trailing seps
 *
 * @param {RuleOrLiteral} sep - The separator to use.
 * @param {RuleOrLiteral} rule
 *
 * @returns {SeqRule}
 */
function sepBy1(sep, rule) {
  return seq(rule, repeat(seq(sep, rule)));
}

/**
 * Creates a rule to optionally match one or more of the rules separated by the separator.
 *
 * Allows trailing seps.
 *
 * @param {RuleOrLiteral} sep - The separator to use.
 * @param {RuleOrLiteral} rule
 *
 * @returns {ChoiceRule}
 */
function sepBy(sep, rule) {
  return optional(seq(rule, repeat(seq(sep, rule)), optional(sep)));
}

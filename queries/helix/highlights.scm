[
  "node"
  "enum"
  "pass"
  "user"
  "start"
  "phase"
  "cycle"
  "nodeset"
  "traversal"
] @keyword.storage.type

[
  "root"
  "start"
] @keyword.storage.modifier

[
  "constructor"
  "synthesized"
  "inherited"
  "mandatory"
  "optional"
  "disallowed"
  "allowed"
] @keyword

;; :: children ::

[
  "uid"
  "info"
  "prefix"
  "nodes"
  "children"
  "attributes"
  "lifetime"
  "equations"
  "args"
  "actions"
  "values"
  "func"
  "travdata"
  "gate"
] @variable.other.member

;; == phase / cycle ==

(phase (ident) @function)
(cycle (ident) @function)

(gate (ident) @function)
(actions (ident) @function)

;; == pass ==

(pass (ident) @function)

;; == traversal ==

(traversal (ident) @function)

(travdatum
  type: (ident) @type
  name: (ident) @variable)

(travdatum
  .
  type: (ident) @type.builtin
  (#any-of? @type.builtin "int" "int8" "int16" "int32" "int64" "uint8" "uint16"
    "uint32" "uint64" "bool" "float" "double" "string"))

(travdatum
  "user"
  type: (ident) @type)

;; == node ==

(node (ident) @type)
(nodeset (ident) @type)

;; -- children --

(child
  type: (ident) @type
  name: (ident) @variable)

;; -- attributes --

(attribute
  type: (ident) @type
  name: (ident) @variable)

(attribute
  .
  type: (ident) @type.builtin
  (#any-of? @type.builtin "int" "int8" "int16" "int32" "int64" "uint8" "uint16"
    "uint32" "uint64" "bool" "float" "double" "string"))

(attribute
  "user"
  type: (ident) @type)

;; -- equations --

(equation_target
  value: (ident) @variable
  field: (ident) @variable.other.member)

(equation_target
  value: (ident) @variable.builtin
  (#eq? @variable.builtin "this"))

(equation_dependency
  value: (ident) @variable
  field: (ident) @variable.other.member)

;; -- lifetime --

(range_spec (ident) @variable)
(range_spec "." (ident) @constant .)

;; == enum ==

(enum (ident) @type)

(values (ident) @type.enum.variant)

;; == general ==

(func (ident) @function)
(uid (ident) @constant)
(prefix (ident) @constant)

(set_expression (ident) @type)

;; :: symbols and misc ::

(string) @string
(string_escape) @constant.character.escape

(line_comment) @comment
(block_comment) @comment

["=" "|" "&" "-" "->"] @operator

["," ";" "."] @punctuation.delimiter
["{" "}" "(" ")" "[" "]"] @punctuation.bracket

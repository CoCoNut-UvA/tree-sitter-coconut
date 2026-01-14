# tree-sitter-coconut

CoCoNut grammar for [tree-sitter](https://github.com/tree-sitter/tree-sitter).

## Setup

### neovim

The [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter) plugin for [neovim](neovim.io)
has a guide for [Adding custom languages](https://github.com/nvim-treesitter/nvim-treesitter/?tab=readme-ov-file#adding-custom-languages).

As of writing, the way to install it is by putting the following into your neovim config:

```lua
vim.api.nvim_create_autocmd('User', { pattern = 'TSUpdate',
callback = function()
  require('nvim-treesitter.parsers').coconut = {
    install_info = {
      url = 'https://github.com/CoCoNut-UvA/tree-sitter-coconut',
      queries = 'queries/neovim',
    },
  }
end})

vim.treesitter.language.register('coconut', { 'ccn' })

vim.filetype.add({
  extension = {
    ccn = 'coconut'
  }
})
```

After that you have to start `nvim` and run `:TSInstall coconut`.

### helix

The [helix-editor](https://helix-editor.com/) also has a guide for
[Adding new languages to helix](https://docs.helix-editor.com/guides/adding_languages.html).

As of writing, the way to install this grammar is by putting the following into your `~/.config/helix/languages.toml`:

```toml
[[language]]
name = "coconut"
scope = "source.coconut"
comment-token = "//"
block-comment-tokens = { start = "/*", end = "*/" }
file-types = ["ccn"]

[[grammar]]
name = "coconut"
source = { git = "https://github.com/CoCoNut-UvA/tree-sitter-coconut", rev = "<current revision>" }
```

and then copying the helix queries into the local runtime directory like so:

```bash
mkdir -p ~/.config/runtime/queries
cp -r queries/helix ~/.config/helix/runtime/queries/coconut
```

After that you have to run `hx -g fetch` and `hx -g build`.

## References

- [CoCoNut DSL](https://coconut-uva.github.io/coconut/dsl_syntax.html)
- [dsl-parser.y](https://github.com/CoCoNut-UvA/coconut/blob/master/cocogen/frontend/scanAndParse/dsl-parser.y)

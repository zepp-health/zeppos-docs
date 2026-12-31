/**
 * Catppuccin Latte syntax theme for Zepp OS Docs light mode.
 * Soft cool-gray #eff1f5 surface paired with Dracula in dark mode.
 */
/** @type {import('prism-react-renderer').PrismTheme} */
const prismLightTheme = {
  plain: {
    color: '#4c4f69',
    backgroundColor: '#eff1f5',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'cdata'],
      style: {
        color: '#7c7f93',
        fontStyle: 'italic',
      },
    },
    {
      types: ['doctype', 'punctuation', 'entity'],
      style: {
        color: '#6c6f85',
      },
    },
    {
      types: ['operator'],
      style: {
        color: '#04a5e5',
      },
    },
    {
      types: ['operator'],
      languages: ['json'],
      style: {
        color: '#6c6f85',
      },
    },
    {
      types: ['keyword', 'atrule'],
      style: {
        color: '#8839ef',
      },
    },
    {
      types: ['class-name', 'maybe-class-name'],
      style: {
        color: '#df8e1d',
      },
    },
    {
      types: ['number', 'boolean', 'constant', 'attr-name'],
      style: {
        color: '#fe640b',
      },
    },
    {
      types: ['function'],
      style: {
        color: '#1e66f5',
      },
    },
    {
      types: ['property', 'builtin', 'url'],
      style: {
        color: '#179299',
      },
    },
    {
      types: ['tag', 'deleted', 'symbol'],
      style: {
        color: '#d20f39',
      },
    },
    {
      types: ['selector', 'string', 'char', 'inserted', 'attr-value'],
      style: {
        color: '#40a02b',
      },
    },
    {
      types: ['variable', 'regex'],
      style: {
        color: '#d20f39',
      },
    },
    {
      types: ['deleted'],
      style: {
        textDecorationLine: 'line-through',
      },
    },
    {
      types: ['inserted'],
      style: {
        textDecorationLine: 'underline',
      },
    },
    {
      types: ['italic'],
      style: {
        fontStyle: 'italic',
      },
    },
    {
      types: ['important', 'bold'],
      style: {
        fontWeight: 'bold',
      },
    },
  ],
};

module.exports = prismLightTheme;

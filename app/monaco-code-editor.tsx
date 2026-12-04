'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import type { Monaco, OnMount } from '@monaco-editor/react'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <div className="code-loading">Loading editor…</div>,
})

type Props = {
  value: string
  onChange: (value: string) => void
  onSave: () => void
}

export default function ScriptCodeEditor({ value, onChange, onSave }: Props) {
  const [monaco, setMonaco] = useState<Monaco | null>(null)
  const [themeName, setThemeName] = useState('saturn-app-theme')

  useEffect(() => {
    if (!monaco) return

    const syncTheme = () => {
      const root = getComputedStyle(document.documentElement)
      const readColor = (name: string, fallback: string) => root.getPropertyValue(name).trim() || fallback
      const background = readColor('--bg', '#0d0e0e')
      const foreground = readColor('--text', '#e8e8e8')
      const border = readColor('--line', '#242525')
      const muted = readColor('--muted', '#8a8b8d')
      const accent = readColor('--accent', '#55d6a0')
      const isLight = document.documentElement.dataset.theme === 'light'

      monaco.editor.defineTheme('saturn-app-theme', {
        base: isLight ? 'vs' : 'vs-dark',
        inherit: true,
        rules: [
          { token: 'comment', foreground: muted.replace('#', ''), fontStyle: 'italic' },
          { token: 'string', foreground: foreground.replace('#', '') },
          { token: 'keyword', foreground: accent.replace('#', ''), fontStyle: 'bold' },
          { token: 'number', foreground: accent.replace('#', '') },
          { token: 'operator', foreground: foreground.replace('#', '') },
          { token: 'delimiter', foreground: foreground.replace('#', '') },
        ],
        colors: {
          'editor.background': background,
          'editor.foreground': foreground,
          'editorLineNumber.foreground': muted,
          'editorLineNumber.activeForeground': foreground,
          'editorCursor.foreground': accent,
          'editor.selectionBackground': `${accent}42`,
          'editor.inactiveSelectionBackground': `${accent}26`,
          'editor.lineHighlightBackground': `${foreground}0A`,
          'editorIndentGuide.background1': border,
          'editorIndentGuide.activeBackground1': accent,
          'editorGutter.background': background,
          'editorWidget.background': background,
          'editorWidget.border': border,
          'editorSuggestWidget.background': background,
          'editorSuggestWidget.border': border,
          'editorSuggestWidget.selectedBackground': `${accent}30`,
          'scrollbarSlider.background': `${muted}38`,
          'scrollbarSlider.hoverBackground': `${muted}70`,
        },
      })
      setThemeName('saturn-app-theme')
      monaco.editor.setTheme('saturn-app-theme')
    }

    syncTheme()
    const observer = new MutationObserver(syncTheme)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style'] })
    return () => observer.disconnect()
  }, [monaco])

  const handleMount: OnMount = (editor, api) => {
    setMonaco(api)
    if (!api.languages.getLanguages().some((language: { id: string }) => language.id === 'lua')) {
      api.languages.register({ id: 'lua', extensions: ['.lua', '.luau'] })
    }
    api.languages.setMonarchTokensProvider('lua', {
        tokenizer: {
          root: [
            [/--\[\[/, 'comment', '@comment'],
            [/--.*$/, 'comment'],
            [/("([^"\\]|\\.)*")/, 'string'],
            [/('([^'\\]|\\.)*')/, 'string'],
            [/\b(?:and|break|do|else|elseif|end|false|for|function|if|in|local|nil|not|or|repeat|return|then|true|until|while)\b/, 'keyword'],
            [/\b\d+(?:\.\d+)?\b/, 'number'],
            [/[{}()\[\]]/, '@brackets'],
            [/[=+\-*\/%^#<>~]+/, 'operator'],
            [/[;,.:]/, 'delimiter'],
            [/[a-zA-Z_]\w*/, 'identifier'],
          ],
          comment: [[/\]\]/, 'comment', '@pop'], [/./, 'comment']],
        },
      })
    editor.addAction({
      id: 'saturn-save-file',
      label: 'Save file',
      keybindings: [api.KeyMod.CtrlCmd | api.KeyCode.KeyS],
      run: onSave,
    })
  }

  return (
    <MonacoEditor
      className="code-editor-monaco"
      value={value}
      language="lua"
      theme={themeName}
      onChange={(nextValue) => onChange(nextValue ?? '')}
      onMount={handleMount}
      options={{
        automaticLayout: true,
        fontFamily: 'Geist Mono, ui-monospace, SFMono-Regular, Consolas, monospace',
        fontSize: 14,
        lineHeight: 23,
        tabSize: 4,
        insertSpaces: true,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        smoothScrolling: true,
        cursorSmoothCaretAnimation: 'on',
        bracketPairColorization: { enabled: true },
        suggestOnTriggerCharacters: false,
        quickSuggestions: false,
        wordBasedSuggestions: 'off',
        parameterHints: { enabled: false },
        inlineSuggest: { enabled: false },
        snippetSuggestions: 'none',
        suggest: { showKeywords: false, showWords: false, showSnippets: false },
        padding: { top: 18, bottom: 18 },
        renderLineHighlight: 'line',
        guides: { indentation: true, bracketPairs: true },
        accessibilitySupport: 'auto',
      }}
    />
  )
}

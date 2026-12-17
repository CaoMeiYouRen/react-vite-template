import { defineConfig } from 'eslint/config'
import cmyr from 'eslint-config-cmyr/react'
import eslintReact from '@eslint-react/eslint-plugin'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default defineConfig([
    cmyr,
    reactHooks.configs.flat['recommended-latest'],
    eslintReact.configs['disable-conflict-eslint-plugin-react-hooks'],
    reactRefresh.configs.recommended,
])

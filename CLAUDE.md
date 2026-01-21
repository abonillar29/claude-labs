# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Claude Code learning repository containing educational materials and example projects demonstrating Claude Code configuration best practices, hooks, MCP servers, and sub-agents.

## Project Structure

```
_Claude/Learning_Agentes/
  demo-proyecto/        # Example JavaScript calculator project
  nivel3-config/        # Configuration examples and documentation
```

## Build Commands

### Demo Calculator Project (`_Claude/Learning_Agentes/demo-proyecto/`)
```bash
npm test          # Run Jest tests (uses --experimental-vm-modules for ES modules)
npm run lint      # Run ESLint
```

### To run a single test file:
```bash
node --experimental-vm-modules node_modules/jest/bin/jest.js tests/calculadora.test.js
```

## Architecture

### Source Code
- ES modules (`type: "module"` in package.json)
- Pure utility functions with input validation
- JSDoc documentation on all exports

### Claude Code Configuration (`.claude/` directories)
- **mcp.json**: MCP server connections (GitHub, PostgreSQL, Slack, etc.)
- **settings.json**: Hooks configuration (PostToolUse for auto-linting)
- **settings.local.json**: Local permissions and environment-specific settings
- **agents/**: Sub-agent definitions for specialized tasks (reviewer, tester, documenter, debugger)

### Hook System
PostToolUse hooks auto-format JavaScript files with ESLint after Write operations. The stop hook runs `git status` to show pending changes.

### Code Conventions
- Use strict equality (`===`)
- Validate inputs with TypeError/RangeError
- Document with JSDoc
- Test with Jest using describe/test/expect pattern

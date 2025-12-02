# AI-Assisted Development Prompts for Desktop Applications

Complete guide to using AI assistants (like GitHub Copilot, ChatGPT, Claude) for desktop application development.

## 📋 Table of Contents

1. [Getting Started with AI Coding](#getting-started-with-ai-coding)
2. [Prompt Engineering Basics](#prompt-engineering-basics)
3. [Electron-Specific Prompts](#electron-specific-prompts)
4. [React Development Prompts](#react-development-prompts)
5. [TypeScript Prompts](#typescript-prompts)
6. [Debugging with AI](#debugging-with-ai)
7. [Architecture & Design Prompts](#architecture--design-prompts)
8. [Best Practices](#best-practices)

---

## 🚀 Getting Started with AI Coding

### What Can AI Help With?

✅ **Code Generation**

- Boilerplate code
- Component scaffolding
- Utility functions
- API integrations

✅ **Problem Solving**

- Debugging errors
- Performance optimization
- Security vulnerabilities
- Architecture decisions

✅ **Learning**

- Explaining concepts
- Code reviews
- Best practices
- Pattern recommendations

❌ **What AI Can't Do Well**

- Business logic without context
- Complex state management
- App-specific requirements
- Security-critical code (needs review)

---

## 🎯 Prompt Engineering Basics

### Anatomy of a Good Prompt

```
[CONTEXT] + [TASK] + [CONSTRAINTS] + [FORMAT]
```

#### Example

**Bad Prompt:**

```
Create a button
```

**Good Prompt:**

```
Create a React button component in TypeScript that:
- Accepts onClick handler and label as props
- Has loading state with spinner
- Supports primary and secondary variants
- Follows our design system colors
- Includes proper TypeScript types

Return as a functional component with styled-components.
```

### Prompt Templates

#### 1. Code Generation Template

```
Create a [COMPONENT_TYPE] that:
- Purpose: [WHAT IT DOES]
- Requirements: [LIST REQUIREMENTS]
- Technologies: [TECH STACK]
- Constraints: [LIMITATIONS]
- Format: [OUTPUT FORMAT]
```

#### 2. Debugging Template

```
I'm getting this error: [ERROR MESSAGE]

Context:
- File: [FILENAME]
- What I'm trying to do: [GOAL]
- What happens: [CURRENT BEHAVIOR]
- What should happen: [EXPECTED BEHAVIOR]

Here's the relevant code:
[CODE SNIPPET]

Help me fix this and explain why it happened.
```

#### 3. Refactoring Template

```
Refactor this code to:
- [GOAL 1: e.g., improve performance]
- [GOAL 2: e.g., better TypeScript types]
- [GOAL 3: e.g., follow React best practices]

Current code:
[CODE]

Explain the changes you make.
```

---

## ⚡ Electron-Specific Prompts

### Setting Up Electron

```
Create an Electron main process file with:
- TypeScript support
- Window management (1200x800 default size)
- DevTools enabled in development
- Secure context isolation
- Preload script integration
- IPC handlers for: [LIST YOUR NEEDS]
- Graceful shutdown on all platforms
```

### IPC Communication

```
Create secure IPC communication for:
- Main process: Handle file system operations
- Preload: Expose safe API to renderer
- Renderer: TypeScript types for API

Requirements:
- Context isolation enabled
- Type-safe communication
- Error handling
- Validation of inputs

Return: main.ts, preload.ts, and types.d.ts
```

### Native Features

```
Implement a native dialog in Electron that:
- Opens file picker for [FILE_TYPE]
- Validates file selection
- Returns file path to renderer
- Handles errors gracefully
- Works on Windows, macOS, Linux

Include TypeScript types and error handling.
```

### Menu System

```
Create an Electron application menu with:
- File menu: New, Open, Save, Exit
- Edit menu: Undo, Redo, Cut, Copy, Paste
- View menu: Reload, DevTools, Zoom
- Help menu: About, Documentation

Include:
- Keyboard shortcuts
- Platform-specific conventions
- Menu item enabling/disabling
- IPC triggers for actions
```

---

## ⚛️ React Development Prompts

### Component Creation

```
Create a React component for [FEATURE] with:
- TypeScript props interface
- State management using hooks
- Error boundary
- Loading states
- Responsive design
- Accessibility (ARIA labels)

Style with: [CSS-in-JS / CSS Modules / Tailwind]
```

### Hooks & State Management

```
Create a custom React hook for [PURPOSE] that:
- Manages [STATE_DESCRIPTION]
- Handles [SIDE_EFFECTS]
- Includes cleanup
- TypeScript generic types
- Returns: [WHAT IT RETURNS]

Example usage:
[SHOW EXAMPLE]
```

### Forms

```
Build a form component with:
- Fields: [LIST FIELDS]
- Validation: [RULES]
- Submit handler with async support
- Error display
- Loading state
- TypeScript form data types
- Accessibility

Use: React Hook Form / Formik / Custom
```

### Performance Optimization

```
Optimize this React component:
[CODE]

Focus on:
- Unnecessary re-renders
- Memoization opportunities
- useCallback/useMemo usage
- Code splitting potential
- Virtual scrolling if needed

Explain each optimization.
```

---

## 📘 TypeScript Prompts

### Type Definitions

```
Create TypeScript types for:
- API response: [DESCRIBE DATA]
- Component props: [LIST PROPS]
- State shape: [DESCRIBE STATE]
- Utility functions: [LIST FUNCTIONS]

Use:
- Proper type vs interface
- Generics where applicable
- Utility types (Partial, Pick, etc.)
- Strict null checks
```

### Generic Functions

```
Create a type-safe utility function that:
- Purpose: [WHAT IT DOES]
- Inputs: [PARAMETERS WITH TYPES]
- Output: [RETURN TYPE]
- Constraints: [GENERIC CONSTRAINTS]

Include:
- JSDoc comments
- Error handling
- Edge case handling
- Usage examples
```

### Advanced Types

```
Design TypeScript types for [SYSTEM] with:
- Discriminated unions for [CASES]
- Branded types for [IDS]
- Template literal types for [STRINGS]
- Conditional types for [LOGIC]

Goal: Maximum type safety with minimal runtime overhead
```

---

## 🐛 Debugging with AI

### Error Analysis

```
Analyze this error and provide solution:

Error:
[FULL ERROR MESSAGE AND STACK TRACE]

Environment:
- OS: [YOUR OS]
- Electron: [VERSION]
- React: [VERSION]
- Node: [VERSION]

Code context:
[RELEVANT CODE]

What I tried:
- [ATTEMPT 1]
- [ATTEMPT 2]

Provide:
1. Root cause explanation
2. Step-by-step fix
3. Prevention strategy
```

### Performance Issues

```
This code is slow: [CODE]

Metrics:
- Current performance: [MEASUREMENT]
- Expected performance: [TARGET]
- Bottleneck: [SUSPECTED AREA]

Profile data:
[PROFILER OUTPUT]

Optimize this with:
- Algorithm improvements
- Caching strategies
- Lazy loading
- Worker threads if needed

Explain tradeoffs.
```

### Memory Leaks

```
Help find memory leaks in:
[CODE]

Symptoms:
- Memory grows from [START] to [END] after [ACTION]
- Occurs when: [SCENARIO]

Likely suspects:
- Event listeners
- Timers
- Closures
- React state

Provide:
1. Leak detection strategy
2. Fix implementation
3. Testing approach
```

---

## 🏗️ Architecture & Design Prompts

### Project Structure

```
Design a project structure for:
- Application type: [DESKTOP APP TYPE]
- Scale: [SMALL/MEDIUM/LARGE]
- Team size: [NUMBER]
- Requirements: [LIST KEY FEATURES]

Include:
- Folder organization
- Module boundaries
- Shared utilities
- Testing structure
- Build configuration

Explain the reasoning.
```

### State Management

```
Design state management for:
- App complexity: [DESCRIPTION]
- State types: [GLOBAL/LOCAL/ASYNC]
- Requirements: [LIST]

Recommend:
- Architecture (Redux/Zustand/Context/etc.)
- State organization
- Side effect handling
- TypeScript integration
- Testing approach

Compare alternatives.
```

### Security Architecture

```
Design security for Electron app with:
- User data: [DESCRIPTION]
- External APIs: [LIST]
- File system access: [REQUIREMENTS]
- Authentication: [TYPE]

Provide:
- IPC security model
- Data encryption strategy
- CSP configuration
- Secret management
- Audit logging

Include implementation examples.
```

---

## ✅ Best Practices

### Effective Prompting Tips

1. **Be Specific**

   ```
   ❌ "Make this better"
   ✅ "Refactor this to use TypeScript generics and reduce code duplication"
   ```

2. **Provide Context**

   ```
   ❌ "Fix this error"
   ✅ "This Electron IPC call fails when [scenario]. Here's the main.ts and preload.ts..."
   ```

3. **Iterative Refinement**

   ```
   First: "Create basic component"
   Then: "Add error handling"
   Then: "Add loading states"
   Then: "Add accessibility"
   ```

4. **Ask for Explanations**
   ```
   "Explain why this approach is better than [ALTERNATIVE]"
   "What are the tradeoffs of this solution?"
   "How would this scale to [SCENARIO]?"
   ```

### Code Review Prompts

```
Review this code for:
- Security vulnerabilities
- Performance issues
- TypeScript improvements
- React best practices
- Electron-specific concerns
- Accessibility
- Error handling

Code:
[YOUR CODE]

Provide:
- Issues found (severity: high/medium/low)
- Specific fixes
- General improvements
```

### Documentation Prompts

```
Generate documentation for:
[CODE]

Include:
- JSDoc comments
- README section
- Usage examples
- API reference
- Common pitfalls
- TypeScript types explanation

Format: Markdown
```

---

## 🎓 Learning Prompts

### Concept Explanation

```
Explain [CONCEPT] in the context of Electron development:
- What is it?
- Why is it important?
- How does it work?
- When should I use it?
- Common mistakes to avoid?

Provide code examples for:
- Basic usage
- Advanced usage
- Real-world scenario
```

### Code Analysis

```
Analyze this code and teach me:
[CODE]

Explain:
- What each part does
- Why it's structured this way
- What patterns are used
- How to modify it for [SCENARIO]
- What could go wrong

Assume I know [CURRENT_LEVEL] but not [ADVANCED_TOPIC]
```

---

## 🚀 Advanced Prompts

### Multi-Step Features

```
Build a complete [FEATURE] with:

Step 1: Backend
- Electron main process handlers for [ACTIONS]
- File system operations
- Error handling

Step 2: IPC Layer
- Type-safe preload script
- API exposure
- Security validation

Step 3: Frontend
- React components
- State management
- User feedback

Step 4: Testing
- Unit tests
- Integration tests
- E2E scenarios

Provide code for each step with explanations.
```

### Migration Assistance

```
Help migrate from [OLD_TECH] to [NEW_TECH]:

Current implementation:
[CODE]

Requirements:
- Maintain functionality
- Improve [ASPECT]
- Keep backward compatibility where needed
- Minimize breaking changes

Provide:
1. Migration plan
2. Code transformations
3. Testing strategy
4. Rollback plan
```

---

## 🎯 Prompt Library for Common Tasks

### Quick Prompts

#### Create Component

```
React TypeScript component for [NAME] with props: [PROPS]. Include loading and error states.
```

#### Add IPC Handler

```
Electron IPC handler for [ACTION]. Main process logic in main.ts, expose via preload.ts with TypeScript types.
```

#### Debug Error

```
Error: [ERROR]. In [FILE]. Trying to [ACTION]. Expected [RESULT]. Getting [ACTUAL]. Fix and explain.
```

#### Optimize Code

```
Optimize: [CODE]. Focus on [PERFORMANCE/MEMORY/SIZE]. Explain changes.
```

#### Add Tests

```
Unit tests for: [CODE]. Use Jest. Cover: happy path, edge cases, errors. TypeScript.
```

---

## 🌟 Example Workflow

### Building a Feature Start-to-Finish

#### 1. Planning

```
I want to build a feature that [DESCRIPTION].
Users should be able to [ACTIONS].
The app needs to [REQUIREMENTS].

Suggest:
- Architecture approach
- Required components
- Potential challenges
- Implementation order
```

#### 2. Implementation

```
Based on your suggestion, implement [COMPONENT_1]:
[SPECIFIC REQUIREMENTS FROM PLAN]
```

#### 3. Integration

```
Integrate [COMPONENT_1] with [COMPONENT_2]:
- Handle [INTERACTION]
- Manage [STATE]
- Deal with [EDGE_CASE]
```

#### 4. Testing

```
Create tests for the [FEATURE]:
- Unit tests for [COMPONENTS]
- Integration tests for [FLOWS]
- E2E test for [USER_JOURNEY]
```

#### 5. Documentation

```
Document [FEATURE] for:
- Developers (API, architecture)
- Users (how to use)
- Future maintenance (gotchas, decisions)
```

---

## 💡 Pro Tips

### Context Window Management

For large features, break into smaller prompts:

```
1. "Design architecture for [FEATURE]"
2. "Implement component 1 based on architecture"
3. "Implement component 2..."
4. "Integrate all components"
```

### Template Reuse

Save successful prompts as templates:

```markdown
# templates/component-prompt.md

Create React component [NAME] with:

- Props: [FILL_IN]
- State: [FILL_IN]
- Style: [FILL_IN]
  [... rest of template]
```

### Iteration Strategy

```
Version 1: Basic functionality
Version 2: Error handling
Version 3: Optimization
Version 4: Accessibility
Version 5: Testing
```

---

## 🎨 Antigravity IDE Prompt

### For AI-Powered Development Environment

```
Design an "Antigravity IDE" concept for Electron desktop development:

Features:
1. **AI Code Generation**
   - Context-aware suggestions
   - Full component scaffolding
   - Pattern-based generation

2. **Intelligent Debugging**
   - Auto error analysis
   - Fix suggestions
   - Root cause detection

3. **Architecture Assistant**
   - Design pattern recommendations
   - Refactoring suggestions
   - Performance analysis

4. **Documentation Generator**
   - Auto JSDoc
   - README sections
   - API docs

5. **Testing Copilot**
   - Test generation
   - Coverage analysis
   - E2E scenario suggestions

Implementation:
- Electron app with React UI
- Integration with OpenAI/Anthropic APIs
- VS Code extension protocol
- Real-time code analysis
- Chat interface for natural language coding

Provide:
1. Architecture diagram
2. Core features implementation
3. API integration approach
4. User interaction flow
```

---

## 📚 Additional Resources

- [OpenAI Best Practices](https://platform.openai.com/docs/guides/prompt-engineering)
- [GitHub Copilot Docs](https://docs.github.com/en/copilot)
- [Anthropic Claude Guide](https://docs.anthropic.com/claude/docs)

---

**Master AI-Assisted Development! 🤖✨**

Remember: AI is a powerful tool, but you're the architect. Always review, test, and understand the code it generates.

# Project Context Template

> **This is a template for the OpenSpec + Spec-First AI Project Management System**
> When starting a new project, fill in the bracketed sections with your specific project details.

---

## Project Overview

### Purpose
[Describe your project's purpose and goals - the "why" this project exists]

**Example**: "Build an AI-powered tool to help assistant editors at post-production studios streamline their workflow"

### Success Criteria
[What does "success" look like for this project?]

**Example**:
- Reduces manual work by 50%
- Handles 100+ video clips per session
- 95% user satisfaction rating

---

## Tech Stack

### Core Technologies
- **Language**: [e.g., Python, JavaScript, TypeScript]
- **Framework**: [e.g., React, Next.js, FastAPI, Express]
- **Database**: [e.g., PostgreSQL, MongoDB, SQLite]
- **AI/ML**: [e.g., OpenAI API, Claude, local models]

### Development Tools
- **AI Assistant**: Claude Code
- **Project Management**: OpenSpec + Spec-First AI Workflow
- **Version Control**: Git
- **Package Manager**: [e.g., npm, yarn, pip, poetry]
- **Testing**: [e.g., Jest, Pytest, Vitest]

### Infrastructure
- **Hosting**: [e.g., Vercel, AWS, local]
- **CI/CD**: [e.g., GitHub Actions, none]
- **Monitoring**: [e.g., Sentry, LogRocket, none]

---

## Project Conventions

### File Organization
```
project-root/
├── openspec/              # OpenSpec project management
│   ├── project.md         # This file
│   ├── AGENTS.md          # AI assistant instructions
│   ├── specs/             # Delivered capabilities
│   └── changes/           # Active and archived work
├── src/                   # Source code
├── tests/                 # Test files
├── docs/                  # Documentation
├── scripts/               # Utility scripts
├── .claude/               # Claude Code configuration
└── README.md
```

### Naming Conventions
- **Files**: `kebab-case` (e.g., `data-processor.js`, `user-auth.py`)
- **Functions**: `camelCase` (e.g., `processData()`, `authenticateUser()`)
- **Classes**: `PascalCase` (e.g., `DataProcessor`, `UserAuth`)
- **Constants**: `SCREAMING_SNAKE_CASE` (e.g., `MAX_RETRIES`, `API_BASE_URL`)
- **Components** (if React/Vue): `PascalCase` (e.g., `UserProfile.tsx`)

### Code Style
- **Indentation**: [2 spaces / 4 spaces / tabs]
- **Line Length**: [80 / 100 / 120 characters max]
- **Quotes**: [single / double]
- **Semicolons**: [required / optional]
- **Comments**: [Describe when and how to write comments]
- **Formatting Tool**: [Prettier / Black / none]

### Architecture Patterns
[Document your architectural decisions]

**Example**:
- **MVC Pattern**: Separate models, views, controllers
- **Component-Driven**: Reusable UI components
- **API-First**: RESTful API design with clear endpoints
- **Error Handling**: Centralized error handler with logging

### Testing Strategy
[Explain your testing approach]

**Example**:
- **Unit Tests**: All core functions (80% coverage minimum)
- **Integration Tests**: API endpoints and database interactions
- **E2E Tests**: Critical user flows
- **Manual Testing**: [When and what to test manually]

### Git Workflow
**Branching Strategy**: [e.g., feature branches, main branch only]

**Example**:
- `main` - Production-ready code
- `feature/[feature-name]` - New features (from OpenSpec change IDs)
- `fix/[issue]` - Bug fixes
- `docs/[topic]` - Documentation updates

**Commit Conventions**: [e.g., Conventional Commits, descriptive messages]

**Example**:
```
feat: add user authentication
fix: resolve login redirect issue
docs: update API documentation
refactor: simplify data processing logic
```

---

## Workflow: Spec-First AI Development

This project follows the **SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE** workflow:

### 1. SPEC Phase
**Create change proposal in `openspec/changes/[change-id]/`**

Required files:
- `proposal.md` - Why this change, what it accomplishes, impact
- `tasks.md` - Implementation checklist
- `specs/[capability]/spec.md` - Requirements delta (ADDED/MODIFIED/REMOVED)
- `design.md` (optional) - Technical decisions for complex changes

### 2. ALIGN Phase
**Review and approve BEFORE implementation**

- Read proposal.md to understand the "why"
- Review spec deltas for requirements
- Confirm tasks are clear and complete
- Run `openspec validate [change-id] --strict`
- Get human approval

### 3. EXECUTE Phase
**Implement task-by-task**

- Claude Code reads proposal → design → tasks
- Implements one task at a time
- Checks off tasks as completed: `- [x]`
- References spec requirements throughout
- Asks clarifying questions when needed

### 4. VERIFY Phase
**Test against spec requirements**

- Verify all requirements met
- Test scenarios (GIVEN/WHEN/THEN)
- Run `openspec validate [change-id] --strict`
- Code review and quality check
- Confirm all tasks checked off

### 5. ARCHIVE Phase
**Move to archive after deployment**

- Run `openspec archive [change-id] --yes`
- Updates `specs/` with delivered capabilities
- Moves to `changes/archive/YYYY-MM-DD-[change-id]/`
- Preserves historical context

---

## Domain Context

[Add domain-specific knowledge that AI assistants need to understand your project]

**Example for a video editing tool**:
- **Assistant Editor Role**: Organizes footage, syncs audio, creates assemblies
- **Post-Production Workflow**: Ingest → Organize → Edit → Review → Deliver
- **Industry Terms**: Timecodes, proxies, dailies, EDL, XML
- **Common Tools**: DaVinci Resolve, Adobe Premiere, Avid Media Composer

---

## Important Constraints

### Technical Constraints
[List technical limitations]

**Example**:
- Must run on macOS (uses Apple's Notes API)
- Limited to 4GB RAM on target machines
- No internet connectivity in production environment

### Business Constraints
[List business or budget limitations]

**Example**:
- $100/month API budget
- Must deliver MVP in 6 weeks
- Cannot store user data (privacy requirement)

### Regulatory/Legal Constraints
[List compliance requirements]

**Example**:
- GDPR compliance required
- No PII in logs
- Data retention limited to 30 days

### Out of Scope
[What this project explicitly does NOT include]

**Example**:
- ❌ Mobile app (web only for now)
- ❌ Real-time collaboration
- ❌ Video encoding (uses existing tools)

---

## External Dependencies

### APIs and Services
[List external services your project depends on]

**Example**:
- **OpenAI API**: GPT-4 for content generation (requires API key)
- **Supabase**: Database and authentication
- **Stripe**: Payment processing (production only)

### Third-Party Libraries
[Major dependencies to be aware of]

**Example**:
- `@anthropic-ai/sdk` - Claude API client
- `next` - React framework
- `prisma` - Database ORM

### System Requirements
[What needs to be installed/configured]

**Example**:
- Node.js 18+
- PostgreSQL 14+
- FFmpeg for video processing

---

## Claude Code Expectations

### Communication Style
- **Verbose Mode**: Provide detailed explanations (this is a learning environment)
- **Teaching Approach**: Explain "why" behind decisions, not just "how"
- **Patient Guidance**: Break down complex concepts
- **Ask Questions**: When requirements are unclear, ask before implementing

### Development Approach
- **Spec Adherence**: Always reference and follow OpenSpec requirements
- **Incremental Progress**: Work task-by-task, not wholesale rewrites
- **Quality First**: Follow conventions, write clean code
- **Security Awareness**: Watch for vulnerabilities (XSS, injection, etc.)

### Todo List Management
- Mirror tasks from `tasks.md` to Claude Code TodoWrite
- Keep in sync as tasks complete
- One task in_progress at a time
- Mark complete immediately when done

---

## Quality Standards

### Definition of Done
A task is "done" when:
- [ ] All spec requirements met
- [ ] Code follows project conventions
- [ ] Tests written and passing (if applicable)
- [ ] Documentation updated
- [ ] `openspec validate --strict` passes
- [ ] No security vulnerabilities introduced
- [ ] Reviewed and approved

### Code Review Checklist
- [ ] Matches spec exactly
- [ ] Follows naming conventions
- [ ] Has appropriate error handling
- [ ] Includes comments for complex logic
- [ ] No hardcoded values (use config/env)
- [ ] Properly typed (if using TypeScript)

---

## Getting Started

### For New Projects (Using This Template)

1. **Copy this template**
   ```bash
   cp -r "AI Project" "Your New Project"
   cd "Your New Project"
   ```

2. **Fill out project.md**
   - Replace all `[bracketed sections]` with your project specifics
   - Update tech stack, conventions, constraints
   - Add domain context

3. **Create first change proposal**
   ```bash
   openspec list  # See what's there (should be empty)
   # Then create your first feature proposal
   ```

4. **Follow the workflow**: SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE

### For Continuing This Template Project

1. **Read AGENTS.md** - Understand OpenSpec workflow
2. **Create a demo change** - Practice the workflow
3. **Validate** - Run `openspec validate --strict`
4. **Iterate** - Refine the system based on learnings

---

## Project Evolution

### Version History
- **2025-11-08**: Template initialized with OpenSpec
- [Add milestones as project progresses]

### Lessons Learned
[Document learnings for future projects]

**Example**:
- Keep specs small and focused
- Validate frequently during SPEC phase
- Design.md is optional but valuable for complex changes

### Future Enhancements
[Ideas for improving this template]

**Example**:
- Add automated testing setup
- Create example change proposals
- Build custom slash commands library

---

**Last Updated**: 2025-11-08
**Template Version**: 1.0.0

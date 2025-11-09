# OpenSpec + Spec-First AI Project Template

**A complete project management system for building with AI assistants**

Version: 1.0.0
Created: 2025-11-08

---

## What is This?

This is a reusable project template that combines:
- **OpenSpec** - Spec-driven development framework by Fission-AI
- **Spec-First AI Workflow** - 5-phase methodology (SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE)
- **Claude Code Integration** - Custom slash commands and automation

Use this template to start any new project with AI-assisted development.

---

## Quick Start

### 1. Copy This Template

```bash
cp -r "AI Project" "Your New Project"
cd "Your New Project"
```

### 2. Customize for Your Project

Edit `openspec/project.md`:
- Fill in `[bracketed sections]` with your project details
- Update tech stack, conventions, constraints
- Add domain-specific context

### 3. Create Your First Feature

```bash
# See available commands
openspec list

# Or use Claude Code slash command
/spec-new
```

### 4. Follow the Workflow

```
SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE
```

See [docs/WORKFLOW.md](docs/WORKFLOW.md) for complete guide.

---

## What's Included

### OpenSpec Framework

```
openspec/
├── project.md              # Project context template
├── AGENTS.md               # AI assistant instructions
├── specs/                  # Delivered capabilities (initially empty)
└── changes/                # Active and archived work
```

### Custom Slash Commands

```
.claude/commands/
├── spec-new.md            # Create change proposal (SPEC)
├── spec-read.md           # Review proposal (ALIGN)
├── spec-next-task.md      # Get next task (EXECUTE)
├── spec-validate.md       # Validate format (VERIFY)
├── spec-archive.md        # Archive change (ARCHIVE)
├── spec-status.md         # Overview of all work
└── spec-workflow.md       # Explain workflow
```

### Automation Scripts

```
scripts/
├── openspec-task-parser.js    # Task management utility
└── README.md                  # Script documentation
```

### Documentation

```
docs/
└── WORKFLOW.md            # Complete workflow guide
```

---

## The Workflow

### SPEC Phase: Create Change Proposal

```
/spec-new
```

- Define what to build BEFORE building it
- Write proposal, spec deltas, tasks
- Validate format: `openspec validate --strict`

### ALIGN Phase: Review and Approve

```
/spec-read [change-id]
```

- Ensure everyone understands the spec
- Ask clarifying questions
- Get explicit approval before implementing

### EXECUTE Phase: Build Task-by-Task

```
/spec-next-task [change-id]
```

- Implement ONE task at a time
- Follow spec exactly
- Check off tasks immediately

### VERIFY Phase: Validate Implementation

```
/spec-validate [change-id]
```

- Check spec format
- Test requirements
- Verify all tasks complete

### ARCHIVE Phase: Complete and Preserve

```
/spec-archive [change-id]
```

- Archive to `changes/archive/YYYY-MM-DD-[change-id]/`
- Update `specs/` with delivered capabilities
- Preserve historical context

---

## Key Features

### ✅ Spec-Driven Development
- Requirements defined BEFORE coding
- AI builds exactly what's specified
- No scope creep

### ✅ Incremental Progress
- Work task-by-task
- Small, reviewable changes
- Clear completion criteria

### ✅ Historical Context
- All changes archived with timestamps
- Evolution tracked over time
- Rationale preserved

### ✅ AI Integration
- Custom slash commands for Claude Code
- Task automation scripts
- Clear instructions in AGENTS.md

### ✅ Quality Controls
- Format validation
- Scenario-based testing
- Code review checklist

---

## Commands Reference

### Slash Commands

| Command | Phase | Purpose |
|---------|-------|---------|
| `/spec-new` | SPEC | Create change proposal |
| `/spec-read [id]` | ALIGN | Review proposal |
| `/spec-next-task [id]` | EXECUTE | Get next task |
| `/spec-validate [id]` | VERIFY | Check format |
| `/spec-archive [id]` | ARCHIVE | Complete change |
| `/spec-status` | Any | Overview |
| `/spec-workflow` | Any | Show guide |

### OpenSpec CLI

```bash
openspec list                  # Active changes
openspec list --specs          # Delivered capabilities
openspec show [item]           # View details
openspec validate [item]       # Check format
openspec archive [id] --yes    # Archive change
```

### Task Parser

```bash
node scripts/openspec-task-parser.js list [id]      # List tasks
node scripts/openspec-task-parser.js next [id]      # Next task
node scripts/openspec-task-parser.js complete [id] [n]  # Mark complete
node scripts/openspec-task-parser.js status [id]    # Show progress
```

---

## File Structure

```
project-root/
├── .claude/
│   └── commands/           # Custom slash commands
├── .git/                   # Git repository
├── .gitignore
├── openspec/
│   ├── project.md          # Project context (customize this!)
│   ├── AGENTS.md           # AI instructions
│   ├── specs/              # Delivered capabilities
│   └── changes/            # Active/archived work
├── scripts/
│   ├── openspec-task-parser.js
│   └── README.md
├── docs/
│   └── WORKFLOW.md         # Complete guide
├── src/                    # Your source code here
├── tests/                  # Your tests here
└── README.md               # This file
```

---

## Best Practices

1. **Keep changes small** - Single feature per change, 3-10 tasks
2. **Write clear requirements** - Use SHALL/MUST, be specific
3. **Test with scenarios** - GIVEN/WHEN/THEN for each requirement
4. **Validate frequently** - Run `openspec validate --strict` often
5. **Ask questions** - Don't assume, clarify ambiguities
6. **Preserve context** - Archive properly, update docs
7. **One task at a time** - Complete before moving to next
8. **Follow the workflow** - Don't skip phases

---

## Example Usage

### Creating a New Feature

```bash
# 1. Start SPEC phase
/spec-new

# Claude asks questions, you answer
# Creates: openspec/changes/add-user-auth/

# 2. Review (ALIGN phase)
/spec-read add-user-auth

# Claude summarizes, you approve

# 3. Implement (EXECUTE phase)
/spec-next-task add-user-auth

# Claude implements task 1
# Repeat until all tasks done

# 4. Validate (VERIFY phase)
/spec-validate add-user-auth

# 5. Archive (ARCHIVE phase)
/spec-archive add-user-auth

# Done! Feature is built, tested, and archived
```

---

## Customization

### For New Projects

1. Copy template to new directory
2. Edit `openspec/project.md`:
   - Replace `[bracketed sections]` with specifics
   - Update tech stack
   - Define conventions
   - Add domain context
3. Initialize git (if needed)
4. Start creating features!

### Adding More Automation

- Add scripts to `scripts/` directory
- Create new slash commands in `.claude/commands/`
- Update `docs/WORKFLOW.md` with custom processes

---

## Requirements

- **OpenSpec CLI**: `npm install -g @fission-ai/openspec@latest`
- **Claude Code**: For slash commands and AI assistance
- **Node.js**: For task parser script
- **Git**: For version control

---

## Documentation

- [docs/WORKFLOW.md](docs/WORKFLOW.md) - Complete workflow guide
- [openspec/project.md](openspec/project.md) - Project context template
- [openspec/AGENTS.md](openspec/AGENTS.md) - AI assistant instructions
- [scripts/README.md](scripts/README.md) - Script documentation

---

## Learn More

- **OpenSpec**: [github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)
- **Claude Code**: [claude.com/claude-code](https://claude.com/claude-code)
- **Spec-First AI**: See original document that inspired this workflow

---

## License

This template is provided as-is for personal and commercial use.

---

## Contributing

Suggestions for improving this template:
1. Open an issue with your idea
2. Or fork and submit a pull request
3. Share learnings and patterns you discover

---

**Ready to build?** Run `/spec-workflow` to get started!

**Last Updated**: 2025-11-08
**Template Version**: 1.0.0

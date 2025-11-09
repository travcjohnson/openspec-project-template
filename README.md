# OpenSpec + Spec-First AI Project Template

> **Stop getting thousand-line code dumps from AI. Start building exactly what you spec'd.**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/travcjohnson/openspec-project-template/releases)
[![OpenSpec](https://img.shields.io/badge/OpenSpec-0.14.0-green.svg)](https://github.com/Fission-AI/OpenSpec)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

A production-ready project management system that ensures AI assistants build **exactly** what you specify, in small reviewable chunks, with full historical context.

**Built by a product manager learning to code. Battle-tested through vibecoding.** 🚀

---

## 🤔 The Problem

You're building with AI (Claude, Cursor, Copilot, whatever) and this keeps happening:

```
You: "Add user authentication"

AI: *generates 847 lines of code across 12 files*

You: "Wait, this isn't what I wanted..."
```

Sound familiar?

**The issue:** AI doesn't know what you actually want until you've already reviewed hundreds of lines of code.

**The cost:** Wasted time, scope creep, "I'll just rewrite this myself" moments, and zero historical context for why decisions were made.

---

## ✨ The Solution

This template gives you a **spec-driven development workflow** that fixes all of that:

### Before Implementation:
1. 📝 **SPEC** - Write what you want (not code, just requirements)
2. 🤝 **ALIGN** - AI confirms understanding, you approve
3. ✅ **Only then** does AI start building

### During Implementation:
4. 🛠️ **EXECUTE** - AI builds **one task at a time** (not wholesale dumps)
5. ✔️ **VERIFY** - Validate against your original spec
6. 📦 **ARCHIVE** - Preserve context for the future

**Result:** Small, reviewable changes. No surprises. Full traceability.

---

## 🎯 Why You'd Want This

### If you're building with AI:
- ✅ **No more scope creep** - AI builds exactly what's in the spec
- ✅ **Small, reviewable changes** - 5-10 tasks instead of 500 line dumps
- ✅ **Clear completion criteria** - You know when you're "done"
- ✅ **Historical context** - Understand decisions made 6 months ago

### If you're learning to code (like me):
- ✅ **Learn by doing** - See patterns emerge from real implementations
- ✅ **Understand the "why"** - Specs force you to think through requirements
- ✅ **Product manager friendly** - Write user stories, get working code
- ✅ **No CS degree needed** - Start building real projects today

### If you're managing projects:
- ✅ **Transparent progress** - See exactly what's done vs pending
- ✅ **Easy handoffs** - Complete context for new team members
- ✅ **Audit trail** - Every decision documented and timestamped
- ✅ **Quality controls** - Validation at every phase

---

## 🚀 What You Get

This isn't just docs - it's a **complete, working system**:

### 🎛️ OpenSpec Framework
Proven spec-driven development structure from [Fission-AI](https://github.com/Fission-AI/OpenSpec)

### ⚡ Custom Slash Commands
7 commands that guide you through the entire workflow:
- `/spec-new` - Start a feature
- `/spec-next-task` - Get next thing to build
- `/spec-validate` - Check your work
- ...and more

### 🤖 AI Integration
Works seamlessly with Claude Code (other AI assistants supported via OpenSpec)

### 📚 Complete Documentation
- Step-by-step workflow guide
- Troubleshooting playbook
- Real-world examples
- Best practices from actual usage

### 🛠️ Automation Scripts
Task parser utility, validation helpers, progress tracking

---

## 💪 Real-World Example

**Before this template:**
```
You: "Build a user dashboard"
AI: *3 hours later, 1200 lines of code you have to review*
You: "This is overwhelming, and half of it isn't what I wanted"
```

**With this template:**
```bash
# SPEC Phase (5 minutes)
/spec-new  # "Build a user dashboard"
# AI helps you write clear requirements

# ALIGN Phase (2 minutes)
/spec-read user-dashboard
# AI: "I understand you want: profile widget, activity feed, settings panel"
You: "Yes, approved"

# EXECUTE Phase (task-by-task)
/spec-next-task user-dashboard
# AI: "Task 1: Create profile widget component (30 lines)"
# ✅ Complete, review, approve

/spec-next-task user-dashboard
# AI: "Task 2: Add activity feed with mock data (45 lines)"
# ✅ Complete, review, approve

# Continue until done...
# Each step is small, reviewable, and matches your spec
```

**Result:** Same feature, built incrementally, zero surprises, full control.

---

## ⚙️ Installation & Setup

### Prerequisites

You'll need these installed first:

```bash
# Node.js (for OpenSpec CLI and scripts)
node --version  # Should be v18 or higher
# Don't have it? → https://nodejs.org/

# Git (for version control)
git --version
# Don't have it? → https://git-scm.com/

# Claude Code (for AI assistance)
# Get it → https://claude.com/claude-code

# GitHub CLI (optional but recommended)
gh --version
# Don't have it? → https://cli.github.com/
```

### Step 1: Install OpenSpec CLI

```bash
npm install -g @fission-ai/openspec@latest

# Verify installation
openspec --version
# Should show: 0.14.0 or higher
```

### Step 2: Create Your Project from Template

**Option A: Using GitHub (Recommended)**

1. Go to https://github.com/travcjohnson/openspec-project-template
2. Click the green **"Use this template"** button
3. Name your repo (e.g., `my-awesome-project`)
4. Clone it:
   ```bash
   gh repo clone yourusername/my-awesome-project
   cd my-awesome-project
   ```

**Option B: Using GitHub CLI (Faster)**

```bash
# Create new repo from template
gh repo create my-awesome-project \
  --template travcjohnson/openspec-project-template \
  --public \
  --clone

cd my-awesome-project
```

**Option C: Manual Clone**

```bash
# Clone the template
git clone https://github.com/travcjohnson/openspec-project-template.git my-awesome-project
cd my-awesome-project

# Remove template's git history
rm -rf .git
git init
git checkout -b main
```

### Step 3: Customize for Your Project

Edit `openspec/project.md` and replace all `[bracketed sections]`:

```bash
# Open in your editor
code openspec/project.md  # VS Code
# or
vim openspec/project.md   # Vim
# or
nano openspec/project.md  # Nano
```

**What to fill in:**
- Project purpose and goals
- Tech stack (language, framework, database)
- Coding conventions (naming, style)
- Domain context (industry terms, workflows)
- Constraints (timeline, budget, resources)

**Example:**
```markdown
## Project Overview

### Purpose
[DELETE THIS] Build an AI tool for video editors...

### Tech Stack
[DELETE THIS] Python, FastAPI, SQLite...
```

### Step 4: Commit Your Customizations

```bash
git add openspec/project.md
git commit -m "feat: customize project for my use case"
git push
```

### Step 5: Start Building! 🎉

```bash
# See what's available
openspec list

# Create your first feature
/spec-new

# Follow the prompts, and you're off!
```

---

## 🎬 Quick Start (TL;DR)

```bash
# 1. Install OpenSpec
npm install -g @fission-ai/openspec@latest

# 2. Create from template
gh repo create my-project --template travcjohnson/openspec-project-template --clone
cd my-project

# 3. Customize
code openspec/project.md  # Fill in [brackets]

# 4. Build
/spec-new
```

**That's it!** You're ready to build with AI the right way.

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

## 🏗️ How It Works

### The 5-Phase Workflow

```
📝 SPEC → 🤝 ALIGN → 🛠️ EXECUTE → ✔️ VERIFY → 📦 ARCHIVE
```

**1. SPEC Phase** (5-15 min)
- Write what you want to build (requirements, not code)
- Use `/spec-new` to create proposal
- AI helps structure your thinking
- Validate format: `openspec validate --strict`

**2. ALIGN Phase** (2-5 min)
- Review spec with `/spec-read [change-id]`
- AI summarizes understanding
- You ask questions, clarify, approve
- **No code written until you approve!**

**3. EXECUTE Phase** (varies by project)
- Use `/spec-next-task [change-id]` to get next task
- AI implements ONE task at a time
- You review each small chunk
- Check off when complete: `- [x]`

**4. VERIFY Phase** (10-20 min)
- Run `/spec-validate [change-id]`
- Test against requirements
- Verify all tasks complete
- Code review checklist

**5. ARCHIVE Phase** (2 min)
- Run `/spec-archive [change-id]`
- Moves to `changes/archive/YYYY-MM-DD-[change-id]/`
- Updates delivered specs
- Preserves full context forever

### Key Principle

**Specs are the source of truth. Code implements specs. Not the other way around.**

If something's wrong, you fix the spec first, then regenerate code. This prevents drift and keeps AI aligned with your intent.

---

## 📚 Documentation

| Resource | Description |
|----------|-------------|
| **[docs/WORKFLOW.md](docs/WORKFLOW.md)** | Complete workflow guide with examples |
| **[openspec/project.md](openspec/project.md)** | Project context template (customize this!) |
| **[openspec/AGENTS.md](openspec/AGENTS.md)** | AI assistant instructions |
| **[scripts/README.md](scripts/README.md)** | Automation script documentation |

---

## 🛟 Support & Community

### Need Help?

1. **Read the docs** - [docs/WORKFLOW.md](docs/WORKFLOW.md) covers 95% of questions
2. **Run `/spec-workflow`** - Interactive guide in Claude Code
3. **Check examples** - See patterns in the workflow guide
4. **Open an issue** - [GitHub Issues](https://github.com/travcjohnson/openspec-project-template/issues)

### Share Your Wins

Built something cool with this template? Let me know!
- Tweet at me: [@travcjohnson](https://twitter.com/travcjohnson) (if you know my handle)
- Open a discussion: [GitHub Discussions](https://github.com/travcjohnson/openspec-project-template/discussions)
- Show it off: Add a "Built with OpenSpec Template" badge

### Contributing

Found a bug? Have an improvement?

1. **Fork the repo**
2. **Make your changes**
3. **Submit a PR**
4. **Share what you learned**

All contributions welcome - from typo fixes to major features!

---

## 🙏 Credits

**Built on the shoulders of giants:**
- **[OpenSpec](https://github.com/Fission-AI/OpenSpec)** by Fission-AI - The spec-driven framework
- **[Claude Code](https://claude.com/claude-code)** by Anthropic - AI pair programmer
- **Spec-First AI** methodology - Inspired by product management best practices

**Created by:** [Travis Johnson](https://github.com/travcjohnson)
- Product manager learning to code through vibecoding
- Building in public, sharing what works

---

## 📄 License

MIT License - Use it however you want, personally or commercially.

See [LICENSE](LICENSE) for details.

---

## ⭐ Star This Repo

If this template saves you time (and sanity), give it a star! ⭐

It helps others discover it and motivates me to keep improving it.

---

<div align="center">

**Ready to stop fighting AI and start building with it?**

[**Use This Template →**](https://github.com/travcjohnson/openspec-project-template/generate)

Built with ❤️ by someone who was tired of reviewing thousand-line code dumps.

**Version 1.0.0** | Last Updated: 2025-11-08

</div>

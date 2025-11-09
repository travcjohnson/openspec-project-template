# OpenSpec + Spec-First AI Workflow Guide

**Complete guide to the 5-phase project management workflow**

Version: 1.0.0
Last Updated: 2025-11-08

---

## Table of Contents

1. [Overview](#overview)
2. [The 5 Phases](#the-5-phases)
3. [Detailed Phase Guide](#detailed-phase-guide)
4. [Slash Commands Reference](#slash-commands-reference)
5. [File Structure](#file-structure)
6. [Spec Format Guide](#spec-format-guide)
7. [Common Patterns](#common-patterns)
8. [Troubleshooting](#troubleshooting)
9. [Best Practices](#best-practices)

---

## Overview

The OpenSpec + Spec-First AI workflow ensures that:
- ✅ Requirements are clear BEFORE coding starts
- ✅ AI assistants build exactly what's specified
- ✅ Changes are small, reviewable, and traceable
- ✅ Historical context is preserved
- ✅ Work happens incrementally and transparently

### Key Principle

**Specs are the source of truth. Code implements specs. Not the other way around.**

---

## The 5 Phases

```
SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE
  ↓       ↓        ↓         ↓        ↓
Write  Review   Build     Test    Complete
```

### Quick Summary

| Phase | Goal | Duration | Output |
|-------|------|----------|---------|
| **SPEC** | Define what to build | 30-60 min | Change proposal with specs |
| **ALIGN** | Ensure understanding | 5-15 min | Approved proposal |
| **EXECUTE** | Build incrementally | Varies | Working implementation |
| **VERIFY** | Validate correctness | 15-30 min | Validated change |
| **ARCHIVE** | Preserve & complete | 5 min | Archived change, updated specs |

---

## Detailed Phase Guide

### Phase 1: SPEC (Create Change Proposal)

**When to create a spec:**
- Adding new features or capabilities
- Making breaking changes
- Changing architecture or patterns
- Optimizing performance (changes behavior)
- Updating security patterns

**When to skip spec (just fix directly):**
- Bug fixes restoring intended behavior
- Typos, formatting, comments
- Non-breaking dependency updates
- Configuration changes
- Tests for existing behavior

**How to create a spec:**

1. **Check existing work first**
   ```bash
   openspec list              # Active changes
   openspec list --specs      # Delivered capabilities
   ```

2. **Start the SPEC phase**
   ```
   /spec-new
   ```

   Claude will guide you through:
   - Asking clarifying questions
   - Choosing a unique change-id
   - Creating the proposal structure

3. **Files to create:**

   **`openspec/changes/[change-id]/proposal.md`**
   ```markdown
   # Change: [Brief description]

   ## Why
   [1-2 sentences on problem/opportunity]

   ## What Changes
   - [Bullet list of changes]
   - [Mark breaking changes with **BREAKING**]

   ## Impact
   - Affected specs: [list capabilities]
   - Affected code: [key files/systems]
   ```

   **`openspec/changes/[change-id]/tasks.md`**
   ```markdown
   ## 1. Implementation
   - [ ] 1.1 Create database schema
   - [ ] 1.2 Implement API endpoint
   - [ ] 1.3 Add frontend component
   - [ ] 1.4 Write tests

   ## 2. Documentation
   - [ ] 2.1 Update API docs
   - [ ] 2.2 Add usage examples
   ```

   **`openspec/changes/[change-id]/specs/[capability]/spec.md`**
   ```markdown
   ## ADDED Requirements
   ### Requirement: New Feature Name
   The system SHALL provide [specific behavior].

   #### Scenario: Success case
   - **GIVEN** initial state
   - **WHEN** user action
   - **THEN** expected result

   ## MODIFIED Requirements
   ### Requirement: Existing Feature
   [Complete modified requirement with all scenarios]

   ## REMOVED Requirements
   ### Requirement: Old Feature
   **Reason**: [Why removing]
   **Migration**: [How to handle]
   ```

   **`openspec/changes/[change-id]/design.md`** (optional)

   Only create if:
   - Cross-cutting change (multiple services/modules)
   - New architectural pattern
   - New external dependency
   - Security, performance, or migration complexity

   Minimal template:
   ```markdown
   ## Context
   [Background, constraints]

   ## Goals / Non-Goals
   - Goals: [...]
   - Non-Goals: [...]

   ## Decisions
   - Decision: [What and why]
   - Alternatives considered: [Options + rationale]

   ## Risks / Trade-offs
   - [Risk] → Mitigation

   ## Migration Plan
   [Steps, rollback]
   ```

4. **Validate the spec**
   ```bash
   openspec validate [change-id] --strict
   ```

   Fix any errors:
   - "Change must have at least one delta" → Check `specs/` folder exists
   - "Requirement must have at least one scenario" → Use `#### Scenario:` format
   - Silent parsing failures → Check exact format

5. **Ready for review**
   - All files created
   - Validation passes
   - Proposal is clear and complete

**Exit Criteria:**
- ✅ Change proposal exists and is well-formed
- ✅ `openspec validate --strict` passes
- ✅ Ready for human review

---

### Phase 2: ALIGN (Review and Approve)

**Goal:** Ensure everyone (human + AI) understands BEFORE implementation

**How to align:**

1. **Read the proposal**
   ```
   /spec-read [change-id]
   ```

   Claude will summarize:
   - Problem being solved
   - Scope of changes
   - Requirements (ADDED/MODIFIED/REMOVED)
   - Task breakdown
   - Current status

2. **Ask clarifying questions**

   If ANYTHING is ambiguous, ask before proceeding:
   - "What happens if...?"
   - "How should we handle...?"
   - "Is this in scope or out of scope?"
   - "What's the priority of...?"

3. **Iterate the spec if needed**

   Update `proposal.md`, `spec.md`, or `tasks.md` to clarify

   Re-validate:
   ```bash
   openspec validate [change-id] --strict
   ```

4. **Get human approval**

   Explicitly approve the proposal:
   - "This looks good, proceed"
   - "Approved, let's implement"
   - "Go ahead with this plan"

**Exit Criteria:**
- ✅ Proposal is clear and unambiguous
- ✅ All questions answered
- ✅ Human has explicitly approved
- ✅ Ready to start implementation

**CRITICAL:** Do NOT proceed to EXECUTE without approval!

---

### Phase 3: EXECUTE (Implement Task-by-Task)

**Goal:** Build exactly what's specified, incrementally

**How to execute:**

1. **Start with next task**
   ```
   /spec-next-task [change-id]
   ```

   Claude will show:
   - Next incomplete task from `tasks.md`
   - Related spec requirements
   - What needs to be done

2. **Implement ONE task**

   Claude will:
   - Read the spec requirements
   - Implement the specific task
   - Reference requirements throughout
   - Stay within scope (no extras)

3. **Check off immediately**

   When task is complete, mark it:
   - In `tasks.md`: Change `- [ ]` to `- [x]`
   - In Claude Code TodoWrite: Mark status as `completed`

4. **Repeat for all tasks**

   Continue running `/spec-next-task` until all complete

**Rules during EXECUTE:**
- ✅ One task at a time (no skipping ahead)
- ✅ Follow spec exactly (no scope creep)
- ✅ Ask questions if spec is unclear
- ✅ Update `tasks.md` as you go
- ✅ Commit frequently

**Exit Criteria:**
- ✅ All tasks in `tasks.md` checked off: `- [x]`
- ✅ Implementation matches spec
- ✅ Ready for validation

---

### Phase 4: VERIFY (Validate Implementation)

**Goal:** Ensure implementation matches spec and is high quality

**How to verify:**

1. **Format validation**
   ```
   /spec-validate [change-id]
   ```

   This runs:
   ```bash
   openspec validate [change-id] --strict
   ```

   Fix any format errors

2. **Requirements check**

   For each requirement in `spec.md`:
   - ✅ Is it implemented?
   - ✅ Does it work as specified?
   - ✅ Do scenarios pass?

3. **Task completion check**

   - ✅ All tasks checked off in `tasks.md`?
   - ✅ No skipped or partial tasks?

4. **Code quality check**

   - ✅ Follows project conventions?
   - ✅ Has appropriate error handling?
   - ✅ Includes comments for complex logic?
   - ✅ No security vulnerabilities?
   - ✅ Tests pass (if applicable)?

5. **Integration testing**

   - ✅ Works with existing code?
   - ✅ No breaking changes (unless intended)?
   - ✅ Performance acceptable?

**Exit Criteria:**
- ✅ `openspec validate --strict` passes
- ✅ All requirements implemented and tested
- ✅ All tasks complete
- ✅ Code quality meets standards
- ✅ Ready for deployment

---

### Phase 5: ARCHIVE (Complete and Preserve)

**Goal:** Archive completed work, preserve historical context

**When to archive:**
- After implementation is deployed
- After verification passes
- When change is truly "done"

**How to archive:**

1. **Final confirmation**
   ```
   /spec-archive [change-id]
   ```

   Claude will:
   - Show summary of what will be archived
   - Explain what happens
   - Ask for confirmation

2. **Run archive command**
   ```bash
   openspec archive [change-id] --yes
   ```

   For tooling-only changes (no spec updates):
   ```bash
   openspec archive [change-id] --skip-specs --yes
   ```

3. **What happens:**
   - `changes/[change-id]/` → `changes/archive/YYYY-MM-DD-[change-id]/`
   - `specs/[capability]/` updated with new requirements (if applicable)
   - Historical context preserved with timestamp
   - `openspec list` no longer shows this change

4. **Verify archive**
   ```bash
   ls openspec/changes/archive/     # Check archive exists
   openspec list                     # Should not show archived change
   openspec validate --strict        # Archived change should still validate
   ```

5. **Update documentation**
   - Add entry to `openspec/project.md` "Version History"
   - Document lessons learned
   - Note successful patterns for reuse

**Exit Criteria:**
- ✅ Change archived with timestamp
- ✅ Specs updated (if applicable)
- ✅ Historical record preserved
- ✅ Working directory clean

---

## Slash Commands Reference

### `/spec-new`
**Phase:** SPEC
**Purpose:** Create new change proposal
**Usage:** `/spec-new`
**What it does:**
- Asks clarifying questions
- Chooses unique change-id
- Creates proposal structure
- Guides through spec writing

### `/spec-read [change-id]`
**Phase:** ALIGN
**Purpose:** Review and understand proposal
**Usage:** `/spec-read add-user-auth`
**What it does:**
- Reads proposal, spec, tasks, design
- Summarizes understanding
- Highlights key points
- Identifies ambiguities

### `/spec-next-task [change-id]`
**Phase:** EXECUTE
**Purpose:** Show next incomplete task
**Usage:** `/spec-next-task add-user-auth`
**What it does:**
- Finds first uncompleted task
- Shows task description
- References related spec requirements
- Asks to proceed

### `/spec-validate [change-id]`
**Phase:** VERIFY
**Purpose:** Validate spec format
**Usage:** `/spec-validate add-user-auth`
**What it does:**
- Runs `openspec validate --strict`
- Explains errors
- Suggests fixes
- Confirms when valid

### `/spec-archive [change-id]`
**Phase:** ARCHIVE
**Purpose:** Archive completed change
**Usage:** `/spec-archive add-user-auth`
**What it does:**
- Confirms ready to archive
- Runs archive command
- Verifies archive
- Updates documentation

### `/spec-status`
**Phase:** Any
**Purpose:** Overview of all work
**Usage:** `/spec-status`
**What it does:**
- Lists active changes
- Shows delivered capabilities
- Displays recent archives
- Provides recommendations

### `/spec-workflow`
**Phase:** Any
**Purpose:** Explain workflow
**Usage:** `/spec-workflow`
**What it does:**
- Shows 5-phase guide
- Command reference
- Key principles
- Example flow

---

## File Structure

```
project-root/
├── openspec/
│   ├── project.md              # Project context and conventions
│   ├── AGENTS.md               # AI assistant instructions
│   ├── specs/                  # SOURCE OF TRUTH - delivered capabilities
│   │   └── [capability]/
│   │       ├── spec.md         # Requirements and scenarios
│   │       └── design.md       # Technical patterns (optional)
│   └── changes/                # PROPOSED & ARCHIVED work
│       ├── [change-id]/        # ACTIVE WORK
│       │   ├── proposal.md     # Why, what, impact
│       │   ├── tasks.md        # Implementation checklist
│       │   ├── design.md       # Technical decisions (optional)
│       │   └── specs/
│       │       └── [capability]/
│       │           └── spec.md # Delta (ADDED/MODIFIED/REMOVED)
│       └── archive/            # COMPLETED WORK
│           └── YYYY-MM-DD-[change-id]/
├── .claude/
│   └── commands/               # Custom slash commands
│       ├── spec-new.md
│       ├── spec-read.md
│       ├── spec-next-task.md
│       ├── spec-validate.md
│       ├── spec-archive.md
│       ├── spec-status.md
│       └── spec-workflow.md
├── scripts/
│   ├── openspec-task-parser.js # Task automation utility
│   └── README.md
├── docs/
│   └── WORKFLOW.md             # This file
├── src/                        # Source code
├── tests/                      # Test files
└── README.md
```

---

## Spec Format Guide

### Requirements

**Format:**
```markdown
### Requirement: [Name]
The system SHALL [specific behavior].
```

**Language:**
- Use SHALL/MUST for normative requirements (RFC 2119)
- Avoid should/may unless intentionally non-normative
- Be specific and testable

**Example:**
```markdown
### Requirement: User Authentication
The system SHALL verify user credentials against the database before granting access.
```

### Scenarios

**Format:**
```markdown
#### Scenario: [Name]
- **GIVEN** [initial state]
- **WHEN** [action]
- **THEN** [expected result]
```

**Critical:** Use exactly `####` (4 hashtags) for scenarios

**Example:**
```markdown
#### Scenario: Valid login
- **GIVEN** a registered user with correct credentials
- **WHEN** the user submits login form
- **THEN** the system returns a valid JWT token
```

### Delta Sections

**Sections:**
- `## ADDED Requirements` - New capabilities
- `## MODIFIED Requirements` - Changed behavior
- `## REMOVED Requirements` - Deprecated features
- `## RENAMED Requirements` - Name changes

**ADDED Example:**
```markdown
## ADDED Requirements
### Requirement: Two-Factor Authentication
Users SHALL provide a second factor during login.

#### Scenario: OTP required
- **GIVEN** valid primary credentials
- **WHEN** user attempts login
- **THEN** system prompts for OTP
```

**MODIFIED Example:**
```markdown
## MODIFIED Requirements
### Requirement: User Authentication
The system SHALL verify user credentials AND two-factor token before granting access.

#### Scenario: Valid login with 2FA
- **GIVEN** correct credentials and OTP
- **WHEN** user submits login form
- **THEN** system returns valid JWT token

#### Scenario: Invalid OTP
- **GIVEN** correct credentials but wrong OTP
- **WHEN** user submits login form
- **THEN** system rejects login attempt
```

**REMOVED Example:**
```markdown
## REMOVED Requirements
### Requirement: Simple Password Login
**Reason**: Replaced by two-factor authentication for security
**Migration**: All users must enroll in 2FA on next login
```

---

## Common Patterns

### Pattern 1: Single Feature Addition

**Use when:** Adding one new feature

```
openspec/changes/add-user-search/
├── proposal.md
├── tasks.md
└── specs/
    └── user-management/
        └── spec.md       # ADDED: User Search requirement
```

### Pattern 2: Cross-Capability Change

**Use when:** Change affects multiple capabilities

```
openspec/changes/add-audit-logging/
├── proposal.md
├── tasks.md
└── specs/
    ├── user-management/
    │   └── spec.md       # MODIFIED: Log user events
    ├── api/
    │   └── spec.md       # MODIFIED: Log API calls
    └── database/
        └── spec.md       # ADDED: Audit log table
```

### Pattern 3: Breaking Change

**Use when:** Changing existing behavior in incompatible way

```markdown
# proposal.md
## What Changes
- **BREAKING**: Change API response format from XML to JSON
- Update all clients to use new format
```

### Pattern 4: Architecture Change

**Use when:** Introducing new patterns or significant refactoring

```
openspec/changes/migrate-to-microservices/
├── proposal.md
├── tasks.md
├── design.md            # REQUIRED for architecture changes
└── specs/
    ├── api-gateway/
    │   └── spec.md       # ADDED: API Gateway
    └── user-service/
        └── spec.md       # ADDED: User Microservice
```

---

## Troubleshooting

### "Change must have at least one delta"

**Problem:** No spec files found in `changes/[change-id]/specs/`

**Solution:**
1. Check that `specs/` folder exists
2. Ensure at least one `.md` file inside
3. Verify file has `## ADDED|MODIFIED|REMOVED` sections

### "Requirement must have at least one scenario"

**Problem:** Requirement has no scenarios or wrong format

**Solution:**
```markdown
✅ CORRECT:
#### Scenario: Name
- **GIVEN** ...
- **WHEN** ...
- **THEN** ...

❌ WRONG:
- **Scenario: Name**      # Don't use bullet
**Scenario**: Name        # Don't use bold colon
### Scenario: Name        # Don't use 3 hashtags
```

### Silent scenario parsing failures

**Problem:** Scenarios not detected by validator

**Solution:**
- Use EXACTLY `#### Scenario: Name` format
- Debug with: `openspec show [change-id] --json --deltas-only`
- Check JSON output for parsed scenarios

### Tasks not syncing with Claude Code

**Problem:** Claude Code TodoWrite doesn't match `tasks.md`

**Solution:**
1. Use task parser: `node scripts/openspec-task-parser.js claude [change-id]`
2. Copy JSON output to Claude Code TodoWrite
3. Or use `/spec-next-task` which handles sync automatically

### Validation passes but archive fails

**Problem:** Archive command fails even after validation

**Solution:**
1. Check spec paths match capability names
2. Ensure all MODIFIED requirements exist in `specs/[capability]/spec.md`
3. Run `openspec show [change-id] --json --deltas-only` to debug

---

## Best Practices

### 1. Keep Changes Small

✅ **Good:**
- Single feature per change
- 3-10 tasks per `tasks.md`
- < 100 lines of new code per task

❌ **Bad:**
- Multiple features in one change
- 50+ tasks in `tasks.md`
- Wholesale rewrites

### 2. Write Clear Requirements

✅ **Good:**
```markdown
### Requirement: Password Validation
The system SHALL enforce passwords of at least 12 characters including uppercase, lowercase, and numbers.
```

❌ **Bad:**
```markdown
### Requirement: Security
The system should be secure.
```

### 3. Test Scenarios Thoroughly

✅ **Good:**
```markdown
#### Scenario: Strong password accepted
- **GIVEN** password "MyP@ssw0rd123"
- **WHEN** user submits registration
- **THEN** password is accepted

#### Scenario: Weak password rejected
- **GIVEN** password "weak"
- **WHEN** user submits registration
- **THEN** system shows validation error
```

❌ **Bad:**
```markdown
#### Scenario: Password works
- **WHEN** user enters password
- **THEN** it works
```

### 4. Validate Early and Often

- ✅ Run `openspec validate --strict` after creating spec
- ✅ Run again after any changes to spec
- ✅ Run before ALIGN phase
- ✅ Run during VERIFY phase

### 5. Ask Questions

- ✅ Ask in SPEC phase if requirements unclear
- ✅ Ask in ALIGN phase if implementation approach uncertain
- ✅ Ask in EXECUTE phase if task is ambiguous
- ❌ Don't guess or assume - always clarify

### 6. Preserve Context

- ✅ Update `project.md` with learnings
- ✅ Add comments explaining "why" in code
- ✅ Archive completed changes properly
- ✅ Document technical decisions in `design.md`

### 7. One Task at a Time

- ✅ Complete current task before starting next
- ✅ Check off immediately when done
- ✅ Update Claude Code TodoWrite to match
- ❌ Don't work on multiple tasks in parallel

### 8. Follow the Workflow

```
SPEC → ALIGN → EXECUTE → VERIFY → ARCHIVE
```

- ✅ Don't skip phases
- ✅ Don't implement without approval (ALIGN)
- ✅ Don't deploy without validation (VERIFY)
- ✅ Don't forget to archive (ARCHIVE)

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────────┐
│                    OpenSpec Workflow                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. SPEC      /spec-new                Create proposal     │
│               openspec validate --strict  Check format     │
│                                                             │
│  2. ALIGN     /spec-read [change-id]   Review proposal     │
│               Get approval to proceed                       │
│                                                             │
│  3. EXECUTE   /spec-next-task [change-id]  Get next task   │
│               Implement → Check off → Repeat               │
│                                                             │
│  4. VERIFY    /spec-validate [change-id]   Validate format │
│               Test requirements                             │
│                                                             │
│  5. ARCHIVE   /spec-archive [change-id]    Archive change  │
│               Update docs                                   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Status:  /spec-status         See all changes             │
│  Help:    /spec-workflow       Show this guide             │
└─────────────────────────────────────────────────────────────┘
```

---

**Next Steps:**
1. Copy this template to a new project
2. Run `/spec-workflow` for interactive guide
3. Create your first change with `/spec-new`
4. Follow the workflow!

**Questions?** Run `/spec-workflow` or read `openspec/AGENTS.md`

---

**Last Updated**: 2025-11-08
**Template Version**: 1.0.0

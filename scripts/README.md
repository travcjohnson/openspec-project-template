# OpenSpec Utility Scripts

Automation scripts for working with the OpenSpec + Spec-First AI workflow.

---

## openspec-task-parser.js

Parses and manages tasks from OpenSpec `tasks.md` files. Helps sync OpenSpec tasks with Claude Code's TodoWrite system.

### Usage

```bash
# List all tasks for a change
node scripts/openspec-task-parser.js list <change-id>

# Show next incomplete task
node scripts/openspec-task-parser.js next <change-id>

# Mark task N as complete
node scripts/openspec-task-parser.js complete <change-id> <n>

# Show task completion status
node scripts/openspec-task-parser.js status <change-id>

# Generate Claude Code TodoWrite format
node scripts/openspec-task-parser.js claude <change-id>
```

### Examples

```bash
# Working on add-user-auth change
node scripts/openspec-task-parser.js list add-user-auth
node scripts/openspec-task-parser.js next add-user-auth
node scripts/openspec-task-parser.js complete add-user-auth 1
node scripts/openspec-task-parser.js status add-user-auth
```

### Features

- ✅ Parse tasks from `tasks.md` files
- 📊 Track completion progress
- ⬜ Find next incomplete task
- ✍️ Mark tasks as complete
- 🔄 Generate Claude Code TodoWrite format

### Integration with Slash Commands

The slash commands in `.claude/commands/` use this script internally:

- `/spec-next-task` → Calls `next` command
- Custom slash commands can call this script for task management

### Output Format

**List Command:**
```
📋 Tasks for: add-user-auth

1. Implementation
  ✅ 1. Create user model
  ✅ 2. Add authentication endpoints
  ⬜ 3. Implement login flow
  ⬜ 4. Add password hashing

📊 Progress: 2/4 tasks (50%)
```

**Next Command:**
```
⬜ Next Task (3/4):

Section: 1. Implementation
Task: Implement login flow
```

**Status Command:**
```
📊 Status for: add-user-auth

   Completed: 2/4 tasks
   Progress:  50%
   Phase:     EXECUTE

⬜ Remaining tasks:

   1. Implement login flow
   2. Add password hashing
```

**Claude Command:**
```json
[
  {
    "content": "Create user model",
    "activeForm": "Creating user model",
    "status": "completed"
  },
  {
    "content": "Add authentication endpoints",
    "activeForm": "Adding authentication endpoints",
    "status": "completed"
  },
  {
    "content": "Implement login flow",
    "activeForm": "Implementing login flow",
    "status": "in_progress"
  },
  {
    "content": "Add password hashing",
    "activeForm": "Adding password hashing",
    "status": "pending"
  }
]
```

---

## Future Scripts

Ideas for additional automation scripts:

- `openspec-spec-generator.js` - Generate spec template from prompts
- `openspec-validator.js` - Custom validation rules
- `openspec-archiver.js` - Batch archive multiple changes
- `openspec-reporter.js` - Generate progress reports

---

## Contributing

When adding new scripts:

1. Add clear usage documentation
2. Follow Node.js best practices
3. Make scripts executable: `chmod +x script.js`
4. Update this README

---

**Last Updated**: 2025-11-08

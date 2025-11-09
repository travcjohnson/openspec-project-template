---
description: Show next incomplete task from OpenSpec change (EXECUTE phase)
---

# Show Next OpenSpec Task

Please find and show me the next incomplete task to work on.

**What to do:**

1. **Identify the active change:**
   - If I specify a change-id, use that
   - Otherwise, run `openspec list` to find active changes
   - If multiple active changes, ask which one to work on

2. **Read the tasks file:**
   - Open `openspec/changes/[change-id]/tasks.md`
   - Find the first uncompleted task (checkbox: `- [ ]`)
   - If all tasks are complete, report that the change is ready for VERIFY phase

3. **Present the next task:**
   - Show the task description
   - Explain what needs to be done
   - Reference related spec requirements from `specs/[capability]/spec.md`

4. **Confirm before starting:**
   - Ask if I want to proceed with this task
   - Clarify any ambiguities in the task description
   - Ensure we have all context needed to implement

5. **During implementation:**
   - Work on THIS task only (don't skip ahead)
   - Reference the spec requirements
   - Check off the task when complete: `- [x]`
   - Update Claude Code TodoWrite to mirror progress

**Remember:** One task at a time, checked off immediately when done. This is part of the EXECUTE phase.

---
description: Archive completed OpenSpec change (ARCHIVE phase)
---

# Archive Completed OpenSpec Change

Please archive a completed change after it's been deployed and verified.

**What to do:**

1. **Confirm change is ready to archive:**
   - All tasks in `tasks.md` are checked off: `- [x]`
   - `openspec validate [change-id] --strict` passes
   - Implementation is deployed and verified
   - All spec requirements are met

2. **Ask for confirmation:**
   - Show summary of what will be archived
   - Explain that this will:
     - Move `changes/[change-id]/` to `changes/archive/YYYY-MM-DD-[change-id]/`
     - Update `specs/[capability]/` with new requirements (if applicable)
     - Preserve historical context
   - Get approval before proceeding

3. **Run the archive command:**
   ```bash
   openspec archive [change-id] --yes
   ```

   **Note:** For tooling-only changes (no spec updates), use:
   ```bash
   openspec archive [change-id] --skip-specs --yes
   ```

4. **Verify the archive:**
   - Check that `changes/archive/YYYY-MM-DD-[change-id]/` exists
   - Verify `specs/[capability]/spec.md` is updated (if applicable)
   - Confirm `openspec list` no longer shows this change
   - Run `openspec validate --strict` to ensure archived change passes

5. **Update project documentation:**
   - Add entry to project.md "Version History"
   - Document any lessons learned
   - Note successful patterns for future reuse

**This is the ARCHIVE phase** - the final step to complete the workflow.

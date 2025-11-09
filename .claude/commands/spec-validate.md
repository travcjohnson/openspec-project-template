---
description: Validate OpenSpec change format (VERIFY phase)
---

# Validate OpenSpec Change

Please validate an OpenSpec change to ensure it follows the correct format.

**What to do:**

1. **Identify what to validate:**
   - If I specify a change-id, validate that change
   - Otherwise, run `openspec list` and ask which change to validate
   - If I say "all", validate all active changes

2. **Run OpenSpec validation:**
   ```bash
   openspec validate [change-id] --strict
   ```

3. **Interpret the results:**
   - ✅ **Success**: All format checks pass, ready for next phase
   - ❌ **Errors**: Explain what's wrong and how to fix it

4. **Common validation errors:**
   - "Change must have at least one delta" → Check `specs/` folder exists with .md files
   - "Requirement must have at least one scenario" → Ensure each requirement has `#### Scenario:` (4 hashtags)
   - "Silent scenario parsing failures" → Check exact format: `#### Scenario: Name`

5. **After fixing errors:**
   - Re-run validation
   - Repeat until all checks pass

6. **Debug if needed:**
   ```bash
   # See parsed deltas
   openspec show [change-id] --json --deltas-only

   # Check specific requirement
   openspec show [spec] --json -r 1
   ```

**This is part of the VERIFY phase** - ensure format is correct before archiving.

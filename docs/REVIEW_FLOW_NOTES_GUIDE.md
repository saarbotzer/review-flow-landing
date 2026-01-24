# Review Flow Notes - Best Practices

This guide shows how to write effective group notes using markdown and visual enhancements.

## Markdown Support

Review Flow notes support standard markdown formatting:

### Text Formatting
- **Bold** for important concepts: `**critical**`
- *Italic* for emphasis: `*recommended*`
- `Code` for technical terms: `` `useState` ``, `` `authService` ``
- ~~Strikethrough~~ for deprecated: `~~old method~~`

### Lists
```markdown
Review order:
1. First read the interface
2. Then check the implementation
3. Finally review tests

Key points:
- Check error handling
- Verify input validation
- Look for edge cases
```

### Links
```markdown
See [API Documentation](../docs/API.md) for endpoint details.
Related to [Issue #123](https://github.com/user/repo/issues/123)
```

### Code Blocks
```markdown
Example usage:
\`\`\`typescript
const result = await authService.login(email, password);
\`\`\`
```

## Color Usage

Use color-coded labels to categorize groups visually:

### When to Use Colors

**🔴 Red / Critical**
- Breaking changes
- Security vulnerabilities
- Must-review items
```markdown
🔴 **BREAKING CHANGE**: API endpoints changed from /users to /accounts
```

**🟡 Yellow / Caution**
- Potential issues
- Performance concerns
- Areas needing careful review
```markdown
🟡 **Performance**: This query may be slow with large datasets
```

**🟢 Green / Safe**
- Tests
- Documentation
- Low-risk changes
```markdown
🟢 **Safe to skim**: Just documentation updates
```

**🔵 Blue / Info**
- New features
- Enhancements
- General information
```markdown
🔵 **New Feature**: User authentication with JWT tokens
```

**🟣 Purple / Special**
- Architectural changes
- Important patterns
- Design decisions
```markdown
🟣 **Architecture**: New service layer pattern introduced
```

## Note Templates

### For Backend API Groups
```markdown
**Purpose**: Authentication endpoints for login/logout

**Key Review Points**:
- Verify input validation for `email` and `password`
- Check error responses (401 for invalid credentials)
- Ensure JWT tokens are generated securely

**Related**: See `authService.ts` for business logic

⚠️ **Security Note**: This is a demo implementation - production needs proper password hashing
```

### For Frontend Components
```markdown
**What Changed**: New login form with validation

**Review Focus**:
1. Form validation logic (email format, password length)
2. Error state handling
3. Loading states during authentication

**Testing**: Covered in `LoginPage.test.tsx`

💡 **Tip**: Check the `useAuth` hook for state management
```

### For Tests
```markdown
**Coverage**: Unit tests for authentication service

**Test Cases**:
- ✅ Valid credentials → returns token
- ✅ Invalid credentials → returns null
- ✅ Token verification works

**Note**: All tests passing locally
```

### For Refactoring
```markdown
**Refactoring Summary**: Renamed `User` → `Account` across codebase

**Files Changed**: 18 files (4 renamed, 8 new, 6 updated)

**Breaking Changes**:
- API endpoints: `/api/users` → `/api/accounts`
- Interface names: `User` → `Account`
- Service methods: `getUsers()` → `getAccounts()`

🔍 **Review Tip**: Use search to verify all references updated
```

### For Documentation
```markdown
**Updated**: API documentation for new account endpoints

**Changes**:
- All `/users` endpoints → `/accounts`
- Added CRUD operation examples
- Updated response schemas

📚 **Quick Read**: Just terminology changes, no new concepts
```

## Examples from Demo PRs

### Example 1: Authentication PR (Technical Focus)
```markdown
**Backend API Layer**

Review the authentication implementation:
- `authController.ts`: Handles HTTP requests and responses
- `authService.ts`: Contains business logic for login/verify
- `jwt.ts`: Token generation and verification utilities

⚠️ **Important**: This uses a simplified JWT implementation for demo purposes only.
Production code should use the `jsonwebtoken` library.

**Security Checklist**:
- [ ] Passwords validated
- [ ] Tokens have proper payload
- [ ] Error messages don't leak info
```

### Example 2: Refactoring PR (Change Tracking)
```markdown
**🔄 File Renames**

All `User` references changed to `Account`:
- `userService.ts` → `accountService.ts`
- `userController.ts` → `accountController.ts`
- `UserService` class → `AccountService`
- All method names updated

🔍 **How to Review**:
1. Check each renamed file for consistency
2. Use GitHub's search to find any missed references
3. Verify tests updated accordingly

📊 **Impact**: 18 files changed, 500+ lines modified
```

### Example 3: New Feature (User-Focused)
```markdown
**📱 New Login Page**

User-facing authentication interface with:
- Email/password input fields
- Client-side validation (format + length)
- Error messages for invalid input
- Loading state during submission

**User Experience**:
- Shows "Email is required" if empty
- Shows "Invalid email format" for bad emails
- Shows "Password must be at least 8 characters"
- Disables button while submitting

💡 **Try it**: Test the validation by submitting empty/invalid data
```

## Best Practices

### Do ✅
- Use markdown to structure complex notes
- Add colors for important warnings or categories
- Include code examples for technical changes
- Link to related files or issues
- Keep notes concise but informative
- Use checklists for multi-step reviews

### Don't ❌
- Overuse colors (1-2 per config is enough)
- Write essay-length notes (keep it scannable)
- Use markdown just for decoration
- Repeat information from file names
- Include sensitive information in notes

## When to Use Advanced Notes

**Use Rich Formatting When**:
- Complex technical changes need explanation
- Breaking changes or migrations
- Security-sensitive code
- Multiple review steps required
- Cross-file dependencies exist

**Keep It Simple When**:
- Changes are self-explanatory
- Standard CRUD operations
- Simple bug fixes
- Documentation-only updates
- Tests with clear names

## Note Length Guidelines

- **Short** (1 line): `Review the new validation logic`
- **Medium** (2-4 lines): Include key points and what to look for
- **Long** (5+ lines): Use for complex groups with checklists, links, and examples
- **Maximum**: Aim for ~6 lines; if longer, split into multiple groups

---

**Remember**: The goal is to make reviewing easier and faster. Use formatting that adds clarity, not complexity.

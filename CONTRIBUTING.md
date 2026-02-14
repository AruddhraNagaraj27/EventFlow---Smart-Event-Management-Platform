# Contributing to EventPro

Thank you for your interest in contributing to EventPro! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository on GitHub
2. Clone your forked repository locally
3. Create a new branch for your feature/fix
4. Make your changes
5. Test thoroughly
6. Submit a pull request

## Development Setup

```bash
# Clone repository
git clone https://github.com/yourusername/event-management.git
cd event-management

# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## Code Style Guidelines

- Use TypeScript for type safety
- Follow the existing code structure and naming conventions
- Use functional components with React hooks
- Keep components focused and single-responsibility
- Add proper error handling and logging
- Write meaningful commit messages

### TypeScript Guidelines

- Always define proper types/interfaces
- Avoid using `any` type
- Export types from `src/types/index.ts`
- Use strict mode in tsconfig

### React Guidelines

- Use functional components and hooks
- Use custom hooks for reusable logic
- Prop drilling should be avoided; use context for global state
- Components should be in `src/components/`
- Keep component files focused on single concerns

### Styling Guidelines

- Use Tailwind CSS classes
- Maintain consistent color scheme
- Mobile-first responsive design
- Follow established component patterns in `ui/` folder

## Commit Message Format

```
[Type] Brief description

Detailed explanation if needed.

Fixes #issue_number (if applicable)
```

Types:

- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code refactoring
- `style`: Style changes
- `docs`: Documentation
- `test`: Adding tests
- `chore`: Build, dependencies, etc.

Example:

```
[feat] Add event filtering by date range

Users can now filter events by selecting a date range.
This makes it easier to find specific events.

Fixes #123
```

## Testing

- Test your changes thoroughly in development mode
- Test responsive design on multiple screen sizes
- Test on different browsers if possible
- Check console for any errors or warnings
- Test with and without network connection

## Pull Request Process

1. Update the README.md with any new features or setup requirements
2. Ensure your code passes `npm run lint`
3. Test the application thoroughly
4. Create a descriptive PR title
5. Include a description of changes
6. Reference any related issues
7. Wait for review and address feedback

### PR Title Format

```
[Type] Brief description

Example:
[feat] Add budget export to CSV
[fix] Fix event date validation issue
```

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Breaking change
- [ ] Documentation update

## Related Issues

Fixes #123

## Testing

- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] No console errors

## Screenshots (if applicable)

Include before/after screenshots for UI changes
```

## Bug Reports

When reporting bugs, include:

- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, browser, etc.)
- Screenshots if applicable
- Error messages from console

## Feature Requests

When suggesting features, include:

- Clear description of the feature
- Why this feature is needed
- Potential implementation approach
- Any related issues or discussions

## Database Schema Changes

If modifying the database:

1. Update `database-schema.sql`
2. Include migration instructions
3. Test with fresh database setup
4. Document any breaking changes

## File Structure Conventions

New components:

```
src/components/feature-name/
├── FeatureName.tsx
├── FeatureName.module.css (if needed)
└── index.ts (export component)
```

New utilities:

```
src/lib/
├── utility-name.ts
└── index.ts (export if needed)
```

## Performance Considerations

- Minimize re-renders using React.memo for pure components
- Use useCallback for event handlers
- Use useMemo for expensive computations
- Lazy load components when appropriate
- Optimize images and assets

## Accessibility

- Use semantic HTML
- Include proper ARIA labels
- Ensure keyboard navigation works
- Test with screen readers
- Maintain sufficient color contrast

## Documentation

- Add JSDoc comments to complex functions
- Update README for major changes
- Document new environment variables
- Add inline comments for non-obvious logic

## Questions?

- Open a discussion on GitHub
- Check existing issues and pull requests
- Contact the maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making EventPro better! 🚀

<!--
Sync Impact Report:
- Version change: N/A → 1.0.0 (initial constitution)
- Principles added:
  - I. Client-Side Architecture
  - II. UI/UX Standards
  - III. Accessibility & Reusability
  - IV. API Integration
  - V. Testing Standards
- Sections added:
  - Technology Stack
  - Development Standards
- Templates requiring updates:
  - ✅ plan-template.md (Constitution Check section exists, aligns with principles)
  - ✅ spec-template.md (no constitution-specific references)
  - ✅ tasks-template.md (no constitution-specific references)
- Follow-up TODOs: None
-->

# Quizzy Constitution

## Core Principles

### I. Client-Side Architecture

All application logic MUST run entirely in the browser. No backend server or API endpoints are permitted. Data fetching from external APIs (e.g., Open Trivia DB) is allowed, but all state management, business logic, and data processing MUST occur client-side. This ensures simplicity, reduces infrastructure costs, and enables easy deployment to static hosting.

### II. UI/UX Standards

The user interface MUST be simple, clean, and responsive. Design decisions MUST prioritize clarity and ease of use over visual complexity. All UI components MUST be responsive and function correctly on both desktop and mobile devices. Visual design should follow modern best practices while maintaining simplicity.

**Design Pattern**: The application MUST follow the **Neubrutalism** design pattern, characterized by:

- Bold, thick borders (typically black, 2-4px)
- Stark, high contrast between elements
- Flat, saturated colors without gradients
- Offset drop shadows (translate-based, not blurred)
- Raw, brutalist aesthetic with geometric shapes
- Heavy use of black borders and shadows for visual separation

**Default Theme**: The application MUST default to **dark mode**. Light mode may be available as an optional toggle, but dark mode is the primary design target.

**Component Library**: All UI components MUST be added via the **shadcn CLI** using `npx shadcn@latest add <component_name>`. Manual component additions are forbidden. Before creating custom components, MUST verify that the component does not exist in the shadcn component library.

**Styling Framework**: **Tailwind CSS** MUST be used for all styling needs. Custom CSS should be minimized and reserved only for cases where Tailwind utilities are insufficient.

### III. Accessibility & Reusability

All components and utilities MUST be designed for accessibility (WCAG compliance) and reusability. Components MUST support keyboard navigation, screen readers, and proper ARIA attributes. Code MUST be modular and reusable across the application. Shared utilities MUST be extracted into common modules to avoid duplication.

### IV. API Integration

The application MUST use the Open Trivia DB API (https://opentdb.com/api.php) as the primary data source for quiz questions. API integration MUST handle errors gracefully, provide loading states, and support retry logic for failed requests. API responses MUST be validated before use.

### V. Testing Standards

All utility functions and reusable modules MUST have corresponding test cases. Tests MUST be written before or alongside implementation. Test coverage MUST be maintained for all utility functions. Component changes MUST include corresponding Storybook updates when applicable.

## Technology Stack

The application MUST be built using the following technologies:

- **React**: UI framework for component-based architecture
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Component library built on Radix UI and Tailwind

No deviations from this stack are permitted without explicit justification and constitution amendment.

## Development Standards

### Accessibility Requirements

- All interactive elements MUST be keyboard accessible
- Semantic HTML MUST be used appropriately
- ARIA labels MUST be provided where necessary
- Color contrast MUST meet WCAG AA standards
- Focus indicators MUST be visible and clear

### Code Reusability

- Shared logic MUST be extracted into utility functions
- Common UI patterns MUST be componentized
- Components MUST accept props for customization
- Code duplication MUST be avoided through abstraction

### Testing Discipline

- Utility functions MUST have unit tests
- Tests MUST be written using a testing framework (e.g., Vitest)
- Test files MUST be co-located with source files or in dedicated test directories
- Storybook stories MUST be updated when components change

## Governance

This constitution supersedes all other development practices and guidelines. All code contributions MUST comply with these principles.

**Amendment Procedure**: Changes to this constitution require:

1. Documentation of the proposed change and rationale
2. Review and approval process
3. Update to version number following semantic versioning
4. Propagation of changes to affected templates and documentation

**Versioning Policy**: Constitution versions follow semantic versioning (MAJOR.MINOR.PATCH):

- **MAJOR**: Backward incompatible principle removals or redefinitions
- **MINOR**: New principles added or materially expanded guidance
- **PATCH**: Clarifications, wording improvements, typo fixes

**Compliance Review**: All pull requests and code reviews MUST verify compliance with constitution principles. Violations MUST be addressed before merge. Complexity additions MUST be justified against simpler alternatives.

**Version**: 1.0.0 | **Ratified**: 2025-11-08 | **Last Amended**: 2025-11-08

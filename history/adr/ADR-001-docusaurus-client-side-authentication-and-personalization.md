# ADR-001: Docusaurus Client-Side Authentication and Personalization

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Frontend Stack" not separate ADRs for framework, styling, deployment).

- **Status:** Accepted
- **Date:** 2025-12-09
- **Feature:** ai-robotics-textbook
- **Context:** The AI-Native Physical AI & Humanoid Robotics Textbook needs to support user authentication for chapter gating and personalization. Docusaurus, as a static site generator, lacks native authentication capabilities, necessitating an external integration strategy.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

-   **Authentication Approach**: Integrate an external authentication service.
-   **Integration Pattern**: Leverage Docusaurus's "swizzling" mechanism to override the `Root` component (`src/theme/Root.js`) and inject an authentication context (`AuthContext.Provider`).
-   **Personalization**: Implement client-side conditional rendering using custom React components that consume the authentication context and user profile attributes. Markdown frontmatter will include metadata like `requires_auth` and `personalize_options`.

<!-- For technology stacks, list all components:
     - Framework: Next.js 14 (App Router)
     - Styling: Tailwind CSS v3
     - Deployment: Vercel
     - State Management: React Context (start simple)
-->

## Consequences

### Positive

-   **Scalability & Robustness**: Offloads user management and security to a specialized external authentication provider.
-   **Flexibility**: Allows integration with various authentication services (e.g., Pocketbase, SlashID, AWS Cognito, Google Authentication, or Entra ID).
-   **Enhanced User Experience**: Enables personalized content, tailored chapter sequencing, and access control, enhancing the learning experience.
-   **Maintainability**: Centralizes authentication logic within a dedicated context, reducing boilerplate across components.

<!-- Example: Integrated tooling, excellent DX, fast deploys, strong TypeScript support -->

### Negative

-   **Complexity**: Introduces external dependencies and requires custom React component development for UI and logic.
-   **Security Considerations**: Requires careful handling of tokens and user data on the client side; potential for client-side vulnerabilities if not implemented securely.
-   **Performance Overhead**: Client-side rendering and fetching of user data might introduce slight delays, though Docusaurus's static nature mitigates this for core content.
-   **Vendor Lock-in**: Potential reliance on a chosen external authentication service.

<!-- Example: Vendor lock-in to Vercel, framework coupling, learning curve -->

## Alternatives Considered

-   **Custom Backend Authentication**:
    -   **Rejected**: Significantly increases project complexity by requiring a separate backend service, database management, and API development, diverging from the simplicity of a static site generator. Introduces more moving parts, making deployment and maintenance harder for a primarily conceptual textbook.
-   **Purely Client-Side Authentication (without external service)**:
    -   **Rejected**: Raises significant security concerns as sensitive user data and authentication logic would be stored and processed entirely on the client. Lacks robust user management, password hashing, and secure token handling, making it unsuitable for even conceptual access control.

<!-- Group alternatives by cluster:
     Alternative Stack A: Remix + styled-components + Cloudflare
     Alternative Stack B: Vite + vanilla CSS + AWS Amplify
     Why rejected: Less integrated, more setup complexity
-->

## References

- Feature Spec: C:\Users\M Mehboob\AIBook\specs\1-ai-robotics-textbook\spec.md
- Implementation Plan: C:\Users\M Mehboob\AIBook\specs\1-ai-robotics-textbook\plan.md
- Related ADRs: null
- Evaluator Evidence: C:\Users\M Mehboob\AIBook\history\prompts\ai-robotics-textbook\009-complete-ai-robotics-textbook-planning-phase-1.plan.prompt.md
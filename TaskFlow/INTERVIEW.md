# TaskFlow interview preparation

1. **Explain your project.** TaskFlow is a MERN application for managing tasks and monitoring progress. React renders the interface, Express provides REST APIs, and MongoDB persists tasks.
2. **Why MERN?** JavaScript across frontend and backend simplifies development; MongoDB stores task documents and Mongoose enforces schema rules.
3. **How does task creation work?** The form validates inputs, Axios sends POST JSON, Express middleware validates the request, the controller calls Task.create, and the UI navigates to the saved task.
4. **How are statistics calculated?** MongoDB aggregation groups tasks by status and priority and selects recent tasks. Completion is completed divided by total times 100, or zero when empty.
5. **Why separate routes and controllers?** Routes map HTTP methods to handlers; controllers implement business logic; models define data structure.
6. **How is validation handled?** HTML constraints and React checks improve UX, Express validates incoming data, and Mongoose enforces schema constraints.
7. **Why use environment variables?** To keep credentials out of source code and allow environment-specific configuration.
8. **How does filtering work?** Axios sends query parameters; Express validates them and builds a MongoDB filter. Search escapes regex special characters.
9. **How does React refresh data?** Context increments a version after successful mutations. useLoad fetches again when dependencies change and ignores stale responses.
10. **Why place /stats before /:id?** Otherwise the parameter route could interpret stats as an ID.
11. **What is CORS?** Browser cross-origin access policy; Express permits the configured frontend origin. It is not authentication.
12. **How are errors handled?** Async wrappers forward errors to centralized middleware; invalid IDs and missing tasks have distinct status codes.
13. **How do you test?** Supertest exercises Express routes; integration tests use a dedicated MongoDB database. Describe only tests you actually ran.
14. **What would you improve?** Authentication, ownership checks, pagination, indexes, and automated browser tests.
15. **How did you use Code0?** Explain your actual prompts, suggestions, independent checks and changes. Do not claim unperformed work.

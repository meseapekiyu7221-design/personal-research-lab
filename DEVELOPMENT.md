Personal Research Lab - Development Guide

1. Project Vision

Personal Research Lab is a personal research environment for simulation, analysis, and experimentation.

The goal is to build independent web applications that help explore real-world systems and test hypotheses.

2. Development Environment

* Primary device: iPhone and iPad
* Development tools: GitHub, Claude, ChatGPT
* Runtime: Safari
* Technology: HTML, CSS, JavaScript
* Hosting: GitHub Pages initially

3. Application Modules

1. Irrigation Design Simulator
2. Irrigation Troubleshooting
3. Farm Management Simulator
4. Economic Structure Analysis
5. World Simulator
6. Virtual Ecosystem

4. Architecture

* Each application should be an independent module.
* Shared components should be managed separately.
* Avoid unnecessary dependencies.
* Keep the architecture simple and extensible.
* Prefer local-first data storage.
* Consider IndexedDB for local storage.
* Consider Supabase for future cloud synchronization.

5. Design Policy

* Simple Research Laboratory design.
* White and light gray backgrounds.
* Muted green accent color.
* Readable typography.
* Responsive layouts for iPhone, iPad, and PC.
* Large touch-friendly controls.

6. Automation Policy

* Use GitHub as the central source repository.
* Automate testing with GitHub Actions where practical.
* Use pull requests to review changes.
* Keep production deployment separate from development.
* Never expose API keys or passwords.

7. Development Priorities

1. Build a working dashboard.
2. Establish the shared application structure.
3. Develop each application independently.
4. Add local data storage.
5. Add offline support.
6. Add cloud synchronization.
7. Improve automated testing and deployment.

8. Important Rules

* Preserve existing functionality.
* Do not delete user data without approval.
* Test changes before considering them complete.
* Explain limitations honestly.
* Prefer practical working versions over unnecessary perfection.
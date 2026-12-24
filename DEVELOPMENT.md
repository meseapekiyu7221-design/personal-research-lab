Personal Research Lab - Development Guide

Project Vision

Personal Research Lab is a personal research environment for simulation, analysis, and experimentation.

The goal is to build independent web applications that help explore real-world systems and test hypotheses.

Development Environment

* Primary devices: iPhone and iPad
* Development tools: GitHub, Claude, ChatGPT
* Runtime: Safari
* Programming languages: HTML, CSS, JavaScript
* Hosting: GitHub Pages initially

Application Modules

* Irrigation Design Simulator
* Irrigation Troubleshooting
* Farm Management Simulator
* Economic Structure Analysis
* World Simulator
* Virtual Ecosystem

Architecture

* Each application should be an independent module.
* Shared components should be managed separately.
* Avoid unnecessary dependencies.
* Keep the architecture simple and extensible.
* Prefer local-first data storage.
* Consider IndexedDB for local storage.
* Consider Supabase for future cloud synchronization.

Design Policy

* Use a simple Research Laboratory design.
* Use white and light gray backgrounds.
* Use muted green as the accent color.
* Use readable typography.
* Support iPhone, iPad, and PC.
* Use large touch-friendly controls.

Automation Policy

* Use GitHub as the central source repository.
* Automate testing with GitHub Actions where practical.
* Use pull requests to review changes.
* Keep production deployment separate from development.
* Never expose API keys or passwords.

Development Priorities

* Build a working dashboard first.
* Establish the shared application structure.
* Develop each application independently.
* Add local data storage.
* Add offline support.
* Add cloud synchronization.
* Improve automated testing and deployment.

Important Rules

* Preserve existing functionality.
* Do not delete user data without approval.
* Test changes before considering them complete.
* Explain limitations honestly.
* Prefer practical working versions over unnecessary perfection.
* Make reasonable decisions without repeatedly asking the user for confirmation.
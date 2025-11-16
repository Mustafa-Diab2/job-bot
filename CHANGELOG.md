# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-07-12

### Added
- Initial release of Job Bot
- Express server setup with JSON body parsing
- POST endpoint (/) to receive job application data (title, email, cv)
- GET endpoint (/) for health check
- Console logging for incoming submissions
- Configurable port via environment variable (default: 5678)

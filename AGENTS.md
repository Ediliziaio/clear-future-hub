# Architecture

- Keep showroom destinations and calendar links in `src/lib/showrooms.ts`, with a shared visit page for both locations, so selection buttons and booking pages stay aligned.
- Render booking calendars only from confirmed URLs; a location without a supplied calendar uses its existing phone contact rather than a guessed booking endpoint.
# Market Creation Guidelines

## Quality Standards

Every market must satisfy:

### 1. Clarity

- No ambiguous wording (e.g., "soon", "significant")
- Precise definitions for outcomes
- Unambiguous resolution criteria

### 2. Binary or Categorical Outcomes

- Binary: Yes/No
- Categorical: Defined set (e.g., A, B, C) with clear boundaries

### 3. Verifiability

- Publicly accessible resolution source
- Official or widely recognized data (government, major media, financial providers)
- No subjective judgment required

### 4. Non-Manipulability

- Creator must not control the outcome
- No self-referential markets (e.g., "Will this market resolve Yes?")
- No markets on creator's own actions

### 5. Time Bound

- Explicit `resolution_deadline`
- Reasonable dispute window (e.g., 24–72 hours)

## Required Fields

| Field | Description |
|-------|-------------|
| `title` | Clear, concise market question |
| `description` | Full context; edge cases |
| `outcomes` | List of possible outcomes |
| `resolution_source` | URLs or official sources |
| `resolution_criteria` | Exact condition for each outcome |
| `oracle_sources` | Named sources (Fed, Bloomberg, etc.) |
| `resolution_deadline` | ISO 8601 date |
| `dispute_window` | Duration (e.g., "24 hours") |

## Anti-Patterns

- **Vague** — "Will X happen?" without defining X
- **Subjective** — "Is Y good?" (no objective standard)
- **Manipulable** — Creator can influence outcome
- **Unverifiable** — No public source
- **Undefined edge cases** — Tie-breakers, partial outcomes

## Examples

See `markets/examples/` for approved templates.

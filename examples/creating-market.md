# Creating a Market

## Step 1: Choose a Template

Copy a template from `markets/templates/`:

- `political-event.yaml` — Elections, policy decisions
- `economic-data.yaml` — Fed, CPI, employment
- `sports-event.yaml` — Game outcomes
- `tech-launch.yaml` — Product launches

## Step 2: Customize

Fill in the placeholders:

- `[EVENT/DECISION]` — The specific event
- `[DEADLINE]` — Resolution deadline (ISO 8601)
- `[OFFICIAL_URL]` — Primary source URL
- `[SOURCE]` — Named source (e.g., Federal Reserve)

## Step 3: Validate

```bash
npm run create-market -- markets/examples/fed-rate-market.yaml
```

## Step 4: Submit to Polymarket

Once validated, use the Polymarket API (or UI) to create the market. The framework provides:

- Schema validation
- Clarity checks (no ambiguous words)
- Verifiability (resolution source required)
- Non-manipulability checks

## Example: Fed Rate Market

See `markets/examples/fed-rate-market.yaml` for a complete example with:

- Clear resolution criteria
- Multiple oracle sources
- 24-hour dispute window
- Edge case definitions

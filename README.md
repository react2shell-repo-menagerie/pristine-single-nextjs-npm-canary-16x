# single-nextjs-npm-canary-16x - PRISTINE

## Project Type
Next.js app with 16.x canary version (patches to 16.1.0-canary.12)

## Test Scenario

This test case verifies that vulnerability scanners correctly handle
Next.js 16.x canary versions, which have different patch targets than
15.x canaries.

### Current Version: 16.1.0-canary.12

This is a SAFE version (16.1.0-canary.12 or later).

## 16.x Canary Patch Matrix

| Version Range | Status | Patch Target |
|---------------|--------|--------------|
| 16.0.0-canary.* to 16.1.0-canary.11 | Vulnerable | 16.1.0-canary.12 |
| 16.1.0-canary.12+ | Safe | - |
| 16.0.7+ (stable) | Safe | - |

## Comparison with 15.x Canaries

- 15.x canaries patch to: `15.6.0-canary.58`
- 16.x canaries patch to: `16.1.0-canary.12`

Scanners must correctly identify the major version and apply the appropriate patch.

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

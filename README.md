# @getdotrelay/react

React bindings for [DotRelay](https://dotrelay.app) analytics.
One component, cookie-less pageviews, zero configuration beyond your website ID.

## Install

```bash
npm install @getdotrelay/react @getdotrelay/tracker
# or: bun add @getdotrelay/react
```

## Usage

```tsx
import { RelayAnalytics, useRelay } from "@getdotrelay/react";

export default function App() {
  return (
    <>
      <RelayAnalytics
        websiteId="YOUR_WEBSITE_UUID"
        host="https://analytics.example.com"
      />
      <Routes />
    </>
  );
}
```

`<RelayAnalytics />` renders nothing, initializes once, and (unlike the bare
`init()` API) enables automatic pageviews by default.

### Next.js App Router

The component is already marked `"use client"`. Mount it in the root layout:

```tsx
// app/layout.tsx
import { RelayAnalytics } from "@getdotrelay/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <RelayAnalytics websiteId="YOUR_WEBSITE_UUID" host="https://analytics.example.com" />
      </body>
    </html>
  );
}
```

### Custom events

```tsx
import { useRelay } from "@getdotrelay/react";

function UpgradeButton() {
  const { track } = useRelay();
  return (
    <button onClick={() => track("upgrade_click", { plan: "pro" })}>
      Upgrade
    </button>
  );
}
```

## Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `websiteId` | `string` | required | Website UUID from the Relay dashboard |
| `host` | `string` | `window.location.origin` | Worker origin or full ingestion endpoint |
| `domains` | `string` | — | Comma-separated hostname allowlist |
| `respectDNT` | `boolean` | `false` | Honor browser DNT and GPC |
| `autoTrack` | `boolean` | `true` | Initial pageview + SPA navigation |
| `autoWhatsApp` | `boolean` | `false` | Auto-track WhatsApp link clicks |
| `excludePaths` | `string[]` | — | Path prefixes whose pageviews are dropped |

## License

MIT

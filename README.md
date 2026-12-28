# Fortnight: free calendar app UI kit for React, Next.js, Vue and HTML

[![Fortnight demo: Day](media/fortnight.jpg)](https://motionmart.store/p/fortnight/fortnight-day)

Fortnight is a free calendar app UI kit, MIT licensed. Twelve screens, including Day, Week, Month, Schedule, New event, Find a time and Time zones. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/fortnight)**

Twelve screens for a calendar and scheduling app, light first with a designed dark theme, set like a printed almanac: a big thin day numeral, hairline hour rules, ink for every control and red only for now and today. One person (a design lead in Lahore who works with Dubai and London), one fortnight of events and six calendars on a colour-blind-checked palette feed every screen, so the day, the week, the month, the invites and the widget agree. The signature is the elastic day: pinch the timeline (or ctrl and scroll) and the hour height runs from 32 to 120 px around your fingers, with quarter-hour labels when you zoom in; drag on an empty stretch to create an event with 5-minute snaps, and it tells you live when it overlaps something. Free gaps label themselves, travel time is drawn before the event that needs it, and the 14:32 leave time that clashes with a call is marked. The same engine draws the week (drag an event across days), the month (each day as a small strip of its busy hours), the invites (the proposed slot outlined on your day) and the lock screen widget. Also: a schedule list, an event with travel time, guests and a leave-by time, a new event typed in plain words ("lunch with Hira fri 1pm" fills the form as you type), find a time for three people in three time zones with the best slots ranked, time zones on 24-hour day and night bands you scrub, search, a lock screen with a Live Activity and a day widget, and settings with calendars and colours. Keyboard and screen reader ready, reduced motion, no dependencies.

## Screens

| Screen | What it does |
|---|---|
| [Day](https://motionmart.store/p/fortnight/fortnight-day) | Pinch the day from whole-day to quarter hours, drag an empty stretch to make an event with 5-minute snaps, and see a clash before you make it. |
| [Week](https://motionmart.store/p/fortnight/fortnight-week) | Three or seven days on one elastic grid; drag an event across days and the clash shows as you pass over it. |
| [Month](https://motionmart.store/p/fortnight/fortnight-month) | Every day drawn as a strip of its busy hours; tap a day and its numeral grows into the day view. |
| [Schedule](https://motionmart.store/p/fortnight/fortnight-schedule) | The days ahead as a list with almanac numerals in the margin, free time between, and now marked. |
| [Event](https://motionmart.store/p/fortnight/fortnight-event) | A parent‑teacher meeting with travel time, a leave-by time that clashes with a call, guests and notes. |
| [New event](https://motionmart.store/p/fortnight/fortnight-new) | Type “lunch with Hira fri 1pm” and the title, day, time, guest and calendar fill in as you type. |
| [Find a time](https://motionmart.store/p/fortnight/fortnight-find) | Three people in Lahore, Dubai and London: drag a 45-minute window across their days and the best times are ranked. |
| [Inbox](https://motionmart.store/p/fortnight/fortnight-inbox) | Invitations with your day drawn under each one, clashes named, and accept, maybe or decline inline. |
| [Time zones](https://motionmart.store/p/fortnight/fortnight-zones) | Four cities on 24-hour day and night bands; scrub the line and every local time follows. |
| [Search](https://motionmart.store/p/fortnight/fortnight-search) | Recent searches, then events and people as you type, with the match marked and an empty state. |
| [Lock screen](https://motionmart.store/p/fortnight/fortnight-lock) | The next meeting as a Live Activity counting down, and a day widget drawn by the same engine. |
| [Settings](https://motionmart.store/p/fortnight/fortnight-settings) | Calendars and their colours, week start, working hours, alerts, travel time and time zone, as a settings list. |

Each one has its own live demo on the store; click its name.

## Use it

Every screen is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the screen folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one screen at a time or all 12 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/fortnight-day.json
npx motionmart add fortnight
```

### With an AI coding agent

Claude Code can add Fortnight for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Fortnight screens to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#cd3b1d`. Set `--fortnight-accent` (and `--fortnight-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --fortnight-accent: #2c4a8a;
}
```

## Questions

### Can users drag to create an event?

Yes. Drag on an empty stretch of the day and the event snaps to 5 minutes, with a warning if it overlaps something.

### Does it understand typed events?

Yes. Type "lunch with Hira fri 1pm" and the title, day, time, guest and calendar fill in.

### Does Fortnight work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Fortnight in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free app UI kits

- [Encore](https://github.com/HubbaishRana/encore-music-streaming-app-ui): music streaming app UI kit
- [Sky](https://github.com/HubbaishRana/sky-weather-app-ui): weather app UI kit
- [Kip](https://github.com/HubbaishRana/kip-sleep-tracker-app-ui): sleep tracker app UI kit

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Fortnight is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.

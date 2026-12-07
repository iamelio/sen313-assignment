# BU-SEN313 Assignment (individual)

David Coker Aizebioje, 24/0826, Software Engineering Group C. Lecturer: Awoniyi Amos.

One Expo app (SDK 58, React Native 0.88, TypeScript) with a menu that opens one screen per task.
It started as a copy of my midsemester project (`midsemester-project`), which stays unchanged as the "before" code for Task 4.

## Run it

```sh
cd assignment-codebase
npm install          # first time only
npx tsc --noEmit     # type check
npm run ios          # iPhone simulator
npm run android      # Android emulator (start the emulator first)
npm run phone        # real phone with Expo Go, same Wi-Fi
```

The menu lists the four tasks. Tap one to open it and use the back button (or the Android back key) to return.

## The tasks

| Task | Where | How to check it |
|---|---|---|
| 1. List performance | `app/screens/task1/` | Switch between ScrollView and FlatList at the top. The screen shows mount time and JS FPS. Open the dev menu (Cmd+D on iOS, `adb shell input keyevent 82` on Android), choose "Toggle performance monitor", then fling the list or press "Scroll to end". "Re-run" remounts the list. The numbers are also printed to the Metro terminal as `[task1]` lines. |
| 2. Flexbox layout | `app/screens/task2/`, `app/components/TabBar.tsx` | The Midsemester screens (`docs/midsemester-screenshot.png`): fixed header, scrolling body, fixed tab bar. No `position: 'absolute'` in our styles. Feed opens the story screen. Home goes back to the menu. |
| 3. Platform styling | `shadows.card` in `app/theme.ts`, `app/screens/task3/` | Open it on iOS and on Android. Each card is shown with and without the shadow, and the style that was applied is printed at the top. |
| 4. Design tokens | `app/theme.ts`, `app/components/` | `StockCard`, `SectionHeader` and `TabBar` read every colour, gap, radius, size and font from `theme.ts`. Compare with `midsemester-project/app/components/*.js`. The Task 4 screen previews the tokens. |

## Other files

- The written report is submitted on Google Classroom as `SEN313_Assignment_David_Coker_Aizebioje.docx`, with a link to this repo.
- `docs/screenshots/` holds the screenshots from the iOS Simulator and the Android emulator used in the report.
- Simulator and emulator numbers are not the same as a real phone. Measure on a real device for final figures.

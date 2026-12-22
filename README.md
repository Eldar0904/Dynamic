# Dynamic

An iPhone-first workout and mobility PWA. Today has one original standing hold workout per weekday, in three difficulty levels. The Mobility, Sports and Strong tabs hold the longer routines. The static app is in `dist/`.

## Run locally

From this folder, run `python -m http.server 4173 --bind 127.0.0.1 --directory dist`, then open `http://127.0.0.1:4173`.

For iPhone installation, serve `dist/` over HTTPS and use Safari's **Add to Home Screen** action. Open the app online once to cache the routines. Session history, duration and reminder preferences are stored on the current device. Reminders appear while Dynamic is open.

## Fonts

DM Sans and Instrument Serif are bundled in `dist/fonts/` under the SIL Open Font License.

## Photo credits

- Arm circles, hip gates, lateral lunge, thread the needle, quadriceps stretch, calf stretches, cat-cow and forearm plank were cropped from the [U.S. Public Health Service APFT Training Guide](https://commons.wikimedia.org/wiki/File:U._S._Public_Health_Service_Commissioned_Corps_Annual_Physical_Fitness_Test_Training_Guide,_version_1.0.pdf), pages 15–17, 24, 26 and 31.
- Mountain climber by [Li Sun](https://www.pexels.com/photo/man-working-out-2294361/), [bodyweight squat](https://www.pexels.com/photo/healthy-model-young-health-4384679/) and the Today photo by [Andrea Piacquadio](https://www.pexels.com/photo/flexible-sportsman-stretching-on-sports-ground-3771071/) are used under the [Pexels license](https://www.pexels.com/license/).

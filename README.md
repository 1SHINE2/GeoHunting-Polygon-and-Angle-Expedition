# GeoHunting: Polygon & Angle Expedition
- An interactive, manipulative-based **Grade 7 Mathematics** geometry adventure set across the **University of Cebu Lapu-Lapu and Mandaue (UCLM)** campus.
- **Learning Competency (DepEd MATATAG / K–12 Grade 7 Mathematics — Measurement and Geometry, Quarter 1, Competency 06):** *Determine the measures of angles and the number of sides of polygons.*

## Play Now
- **Play Online (GitHub Pages):** https://1shine2.github.io/GeoHunting-Polygon-and-Angle-Expedition/
- **Play Offline:** Download or clone this repository and double-click `index.html` in any modern web browser (Chrome, Edge, Firefox, or Safari) — no installation or build step required.

## Activity Overview & Stages

In **GeoHunting: Polygon & Angle Expedition**, you step into the role of a Grade 7 campus explorer charting a path across the **UCLM Campus** to reach the **Student Lounge** through hands-on geometric manipulatives, guided lessons, mastery puzzles, and randomized assessments:

1. **Role Gateway & Backstory — The UCLM Campus Mission:** Sign in as a Student (using a Class Code or Quick Demo Explorer) or open the **Teacher Portal**, then step through the 3-panel illustrated comic backstory introducing your quest to map the way to the Student Lounge.
2. **Expedition Map — Campus Overworld:** Navigate the interactive UCLM campus trail showing unlocked chapters, 4-stage pillar completion banners, and your route toward the Student Lounge.
3. **Chapter 1 — UCLM Gate 2 (The Angle Measurement Wheel):** Explore the 5 interactive parts of the Angle Measurement Wheel, measure turns from `0°` to `360°`, classify **Acute, Right, Obtuse, Straight, and Reflex** angles, clear 4 Gate 2 mastery challenges, and pass a randomized 12-item assessment.
4. **Chapter 2 — Staircase & Elevator (Poly-Sticks: Build • Count • Name):** Snap magnetic yellow Poly-Sticks end-to-end into closed simple polygons (3 to 8 sides), count sides and vertices, match Greek prefixes (**Tri, Tetra, Penta, Hexa, Hepta, Octa**), complete 4 hallway building challenges, and pass the Chapter 2 assessment.
5. **Chapter 3 — CTE Office & Rooms (The Polygon Board & Angle Sum Theorem):** Map **CTE Office (Triangle)** through **BE 705 (Quadrilateral)**, **BE 706 (Pentagon)**, **BE 707 (Hexagon)**, **BE 708 (Heptagon)**, and **BE 709 (Octagon)** by tiling `(n − 2)` non-overlapping magnetic triangles inside each frame to prove the **Interior Angle Sum Theorem** (`(n − 2) × 180°`) and compute regular polygon interior angles (`((n − 2) × 180°) ÷ n`).
6. **Finale — UCLM Student Lounge (The Ultimate Challenge):** Combine all three manipulatives in a 3-step capstone challenge — dial a regular pentagon corner (`108°`) on the Angle Wheel, tile the BE 706 Pentagon (`540°`) and BE 707 Hexagon (`720°`) Polygon Boards, and verify their combined interior angle sum (`1260°`) to complete the expedition.
7. **Teacher Portal & Progress Matrix:** Generate class codes, configure passing score thresholds, review per-student chapter mastery and assessment trial history, preview any chapter, and export/import class data as JSON.

---

## Controls & Features

- **Interactive Manipulatives (Mouse & Touch):** Rotate the **Angle Measurement Wheel** (`0°–360°` with quick presets and a 5-part guided tour), drag and magnetically snap **Poly-Sticks** into closed polygons, and drag colored triangle tiles onto the **Polygon Board**.
- **Comic Story Advance:** Click the comic stack or press **`Enter`** on your keyboard to reveal each backstory panel sequentially.
- **Fullscreen Toggle:** Hover the auto-hiding fullscreen corner button or press **`F`** on your keyboard anytime to enter or exit fullscreen mode.
- **4-Pillar Chapter Progression:** Every chapter guides learners through **Content Introduction**, **Geometric Tool**, **Mastery**, and **Assessment** before unlocking the next campus stop.
- **Local Save & Classroom Backup:** Student progress and assessment trials persist automatically in browser `localStorage`, with JSON export and import available inside the **Teacher Portal**.

---

## Project Structure

```text
├── index.html                      # Standalone single-file playable app (GitHub Pages & offline)
├── app.html                        # Vite application HTML entry point
├── package.json                    # Dependencies and Vite build scripts
├── package-lock.json               # Locked dependency versions
├── vite.config.js                  # Vite + Tailwind CSS + single-file bundler configuration
├── README.md                       # Project documentation and activity guide
└── src/
    ├── main.jsx                    # React 19 entry point
    ├── App.jsx                     # Top-level view router, state handlers & fullscreen controller
    ├── index.css                   # Tailwind CSS theme and custom animations
    ├── data/
    │   └── curriculum.js           # DepEd Grade 7 competency, polygon catalog, challenges & quiz banks
    ├── store/
    │   └── storage.js              # LocalStorage state persistence, class codes & JSON export/import
    ├── components/
    │   ├── RoleGateway.jsx         # Title screen, Student/Demo login modal & Teacher Portal gateway
    │   ├── BackStoryScreen.jsx     # 3-panel interactive comic backstory
    │   ├── ExpeditionMap.jsx       # Interactive UCLM campus overworld map
    │   ├── Chapter1IntroScreen.jsx # Chapter introduction splash screen
    │   ├── Chapter1HubScreen.jsx   # 4-pillar chapter stage selector hub
    │   ├── ChapterWorkspace.jsx    # Interactive stage runner (Intro, Sandbox, Mastery, Assessment)
    │   ├── LessonIntroSlides.jsx   # Guided lesson slide deck per chapter
    │   ├── PavilionFinale.jsx      # UCLM Student Lounge 3-step capstone challenge
    │   ├── StorybookScroll.jsx     # Unrolled parchment scroll UI wrapper
    │   ├── TeacherDashboard.jsx    # Class code manager, mastery matrix & JSON backup tools
    │   └── manipulatives/
    │       ├── AngleWheel.jsx      # Interactive 0°–360° Angle Measurement Wheel with 5-part tour
    │       ├── PolySticks.jsx      # Magnetic stick-snapping polygon builder & Greek prefix namer
    │       └── PolygonBoard.jsx    # Magnetic triangle-tiling board for the Angle Sum Theorem
    └── assets/                     # Illustrated UCLM backdrops, UI sprites, mascots & banners
```

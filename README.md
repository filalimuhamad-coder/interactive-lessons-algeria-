# Interactive AI Lessons Project (Algerian Curriculum) — Shared Workspace Brief

## Project Overview
- **Owner:** Filali Muhamad (الأستاذ فيلالي محمد)
- **Target:** Interactive offline HTML classroom lessons, 3D storybook visuals, and short animated intro videos aligned 100% with the **Official Algerian National Curriculum (المنهاج الجزائري – الجيل الثاني)**.
- **Visual & Pedagogical Style:** Inspired by gamified 3D adventure lessons («مدرسة الخيال» / «غابة الأرقام»):
  - Arabic RTL UI with **Western digits (`0–9`)** and isolated `<span dir="ltr">` math spans so minus signs never flip.
  - Cover screen (editable Teacher & Class name) → Winding 3D Mission Map (5 stations) → Fixed 10:00 hourglass timer → Real-life Algerian Discovery Hook → Step-by-step teaching with yellow highlight boxes + live interactive simulator → Classroom Arcade Game (pill chips, 3 large 3D buttons, confetti/sparkles, Student Name Picker Wheel) → 4 Metallic Differentiated Shields («دروع المجموعات المتمايزة») → Official Printable Closing Card & Homework.

## Included Lesson #1: 2AM Mathematics — Term 2
- **Folder:** `lessons/2am-relative-numbers/`
- **Topic:** الأعداد النسبية: الجمع والطرح والمجموع الجبري (السنة الثانية متوسط – الفصل الثاني – التدرّج السنوي 2025–2026)
- **Files:**
  - `index.html` — Complete self-contained offline PRO lesson (all 6 Pixar 3D artworks embedded).
  - `assets/3d/` — All 6 optimized textless Pixar-style 3D artworks (`bg_cover`, `bg_map`, `bg_chrea`, `bg_arena`, `bg_shields`, `char_boy_robot`).
  - `assets/videos/story-intro-35s.mp4` — 35s 720p multi-scene 3D Pixar story intro with Arabic voiceover (`ar-DZ-IsmaelNeural`).
  - `assets/videos/lesson-demo-40s.mp4` — 40s 1280×800 live interactive walkthrough demo.
  - `src/` — Build scripts used to assemble the PRO file.

## How to Collaborate with Google Antigravity
1. Open this folder (`Interactive-Lessons-Antigravity`) in **Google Antigravity**.
2. Use `lessons/2am-relative-numbers/` as the template to:
   - Embed `assets/videos/story-intro-35s.mp4` as an optional opening video modal inside `index.html`, or
   - Build Lesson #2 (e.g., **الزوايا والتوازي — Angles & Parallel Lines**, 2AM Term 2) following the exact same visual system, RTL/LTR math rules, and 5-station architecture.
3. Keep all generated lessons self-contained so teachers can run them offline on classroom laptops and smartboards.

## Lesson #2 ready for Antigravity: 2AM Mathematics — الزوايا والتوازي
- **Folder:** `lessons/2am-angles-parallelism/`
- **Topic:** الزوايا والتوازي — الزوايا المعينة بمستقيمين وقاطع (السنة الثانية متوسط – الفصل الثاني – المقطع 5 هندسة)
- **Status:** The 6 studio Pixar-style 3D assets and the full curriculum blueprint are ready. `index.html` is **not built yet**.
- **Files:**
  - `LESSON-BRIEF.md` — Arabic blueprint: curriculum reminders, the 8-angle pairing table, technical rules, and the 5-station architecture with 10 verified game questions, 4 differentiated shields, and homework. **Read this before building `index.html`.**
  - `assets/3d/` — 6 optimized textless Pixar-style 3D artworks: `bg_cover_opt.jpg`, `bg_map_opt.jpg`, `bg_bridge_opt.jpg`, `bg_arena_opt.jpg`, `bg_shields_opt.jpg`, `char_boy_robot_opt.jpg` (same schoolboy and robot as Lesson 1).
- **Next step for Google Antigravity:** Build `lessons/2am-angles-parallelism/index.html` as one offline file, following `LESSON-BRIEF.md` and using Lesson 1 as the visual template, then push to `main`.

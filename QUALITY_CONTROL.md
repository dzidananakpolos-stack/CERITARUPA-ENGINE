# CERITARUPA Quality-Control Gate

Do not mark an episode final until each applicable item is checked against the rendered MP4.

## Project integrity
- [ ] Existing engine features and episode workflow remain intact.
- [ ] No unrelated files, character assets or prior episodes were removed.
- [ ] Build completes; report the exact command and result.

## Visual identity and scenes
- [ ] Character designs match approved references in every scene.
- [ ] 2D outlines remain consistent inside the 3D environment.
- [ ] Environment has foreground/midground/background depth and relevant detail.
- [ ] Props, vehicles, signs and set dressing are complete and correctly scaled.
- [ ] No unintended cropping, clipping, intersections, floating or missing objects.
- [ ] Lighting and shadows are coherent across shots.

## Animation and camera
- [ ] Body movement, gestures, facial expressions and reactions fit the dialogue.
- [ ] No generic looping motion where a specific action is required.
- [ ] Character interactions and prop contact are believable.
- [ ] Camera shots and transitions are motivated, smooth and readable.
- [ ] Full-speed playback has no obvious freezes, snapping or stutter.

## Audio and text
- [ ] Dialogue matches the approved script.
- [ ] Audio is synchronized with scene actions and subtitles.
- [ ] Subtitle spelling, timing, placement and safe margins are checked.
- [ ] Music and sound effects do not mask dialogue.

## Export and device
- [ ] Actual resolution, frame rate, duration, video codec and audio codec are measured.
- [ ] Full MP4 has been watched from beginning to end.
- [ ] Playback is tested on the target Android device when available.
- [ ] Any untested item is explicitly marked NOT TESTED, not passed.

## Final report
Provide:
1. Files changed and why.
2. Features preserved.
3. Build and render test results.
4. Exact timestamps for remaining visual/audio defects.
5. Items not tested and why.

A successful build is not proof of visual quality. A rendered file existing is not proof of correct animation, sync or device playback.

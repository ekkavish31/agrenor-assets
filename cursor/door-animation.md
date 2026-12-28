# Door cursor · v98.1084
Built-in image generation. Original: door-source.webp (4×2); runtime: door-atlas.webp (8×1, 96 px cells; 48 px CSS). OS fallback: os-door.png / os-door@2x.png, fully open pose. Hotspot: (24, 6) CSS px. Opens, holds, closes at 100 ms per frame. Reduced motion uses the still open door.

Prompt: eight successive opening poses of a single arched wooden door, fixed camera/frame, ivory stone with restrained antique gold trim, warm interior glow, painterly fantasy JRPG UI, actual transparent background, no text/grid/scenery. Imported by cropping cells and normalizing alpha bounds to a common baseline; generated source preserved.

# v98.1720 · arrow into the door
door-atlas.webp now has 18 cells: 0-7 the door opens (unchanged), 8-17 a gold arrow runs into the open door (repeats). Made by tools/make-door-cursor.py of the game repository from the 8-frame strip. Still picture: open door with the arrow. Hotspot: the middle, (24, 24) CSS px. 70 ms per frame.

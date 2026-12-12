# Cathedral score

[Play the preview](preview.mp3). The first twelve seconds introduce the chapel theme. The siege follows, then the mechanical layer fades up under the same orchestra.

- **Vigil** is a 24-bar menu loop at 80 BPM.
- **Siege** carries the melody into a 48-bar match loop at 120 BPM.
- **Breach** shares Siege’s clock. It rises during encounters with visible opponents and reaches full intensity at wave tier five or when either core loses its shield. The game still lowers the music during voice lines.

The production files are in [public/music](../public/music). They use original MIDI arrangements, synthesized percussion and bass, and samples from [FluidR3 GM](../public/music/FluidR3.txt). No soundfont is required to play.

To regenerate the three game files, install Python with NumPy, FluidSynth, FFmpeg with libmp3lame, and the FluidR3 GM soundfont. From the project root run the command below.

```sh
python music/render.py /path/to/FluidR3_GM.sf2
```

The preview is a separate listening mix. The game loads only the tracks for the current scene.

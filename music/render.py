"""Rebuild the original score with Python, numpy, FluidSynth, FluidR3 GM and ffmpeg.
Run from the project root with python music/render.py /path/to/FluidR3_GM.sf2
"""
import random
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

RATE = 44100
# Root and upper voices. The open fifth at the end turns back into D minor.
chords = {
    'd': (38, 57, 62, 65), 'b': (34, 58, 62, 65), 'f': (41, 57, 60, 65),
    'c': (36, 55, 60, 64), 'g': (31, 55, 58, 62), 'a': (33, 57, 61, 64),
    's': (33, 57, 62, 64), 'e': (39, 55, 58, 63),
}
changes = 'dbfcgbsa' + 'dfcgbcda' + 'gdbfcgsa' + 'dbecgbda' + 'bfcdgfca' + 'dbfcgbsa'
# The same call appears in the chapel, then at double density in the siege.
call = [
    [(0, 69, 1.4), (1.5, 72, .42), (2, 74, 1.8)],
    [(0, 77, 1.45), (1.5, 76, .45), (2, 74, 1.35), (3.5, 70, .42)],
    [(0, 69, 2.6), (3, 65, .8)],
    [(0, 67, 1.5), (1.5, 69, .42), (2, 64, 1.75)],
    [(0, 62, 1.45), (1.5, 65, .44), (2, 67, 1.9)],
    [(0, 70, 1.8), (2, 74, 1.42), (3.5, 72, .45)],
    [(0, 69, 1.45), (1.5, 67, .45), (2, 65, .9), (3, 64, .9)],
    [(0, 61, 2.5), (3, 64, .4), (3.5, 69, .4)],
]
answer = [
    [(0, 74, 2.8), (3, 70, .85)], [(0, 69, 1.9), (2, 65, 1.42), (3.5, 67, .42)],
    [(0, 70, 1.45), (1.5, 74, .42), (2, 77, 1.8)], [(0, 81, 2.5), (3, 79, .86)],
    [(0, 76, 1.8), (2, 72, .9), (3, 67, .9)], [(0, 70, 2.75), (3, 67, .91)],
    [(0, 69, 1.4), (1.5, 74, .46), (2, 76, 1.9)], [(0, 73, 3.1)],
]


def vlq(n):
    data = [n & 127]
    while n > 127:
        n >>= 7
        data.insert(0, (n & 127) | 128)
    return bytes(data)


def compose(name, folder):
    menu, machines = name == 'vigil', name == 'breach'
    beat = .75 if menu else .5
    bars = 24 if menu else 48
    length = int(beat * bars * 4 * RATE)
    rng = random.Random(101)
    noise = np.random.default_rng(2401)
    mix = np.zeros((length, 2), dtype=np.float32)
    notes = []

    def event(t, *data):
        notes.append((round(t * 480), bytes(data)))

    # Harp, ensemble, low strings, choir, horn, oboe, church bell, pizzicato, timpani.
    for ch, (program, pan) in enumerate(zip([46, 48, 42, 52, 60, 68, 14, 45, 47],
                                             [45, 75, 49, 61, 72, 60, 83, 86, 56])):
        event(0, 192 + ch, program)
        event(0, 176 + ch, 10, pan)
        event(0, 176 + ch, 91, 60 if menu else 38)

    def play(ch, pos, pitch, dur, vel):
        start = bar * 4 + pos + rng.uniform(.002, .024)
        event(start, 144 + ch, pitch, vel + rng.randint(-3, 3))
        event(start + dur, 128 + ch, pitch, 0)

    def sound(pos, wave, pan=0):
        start = int((4 * bar + pos) * beat * RATE)
        indices = (np.arange(len(wave)) + start) % length
        mix[indices, 0] += wave * (1 - pan)
        mix[indices, 1] += wave * (1 + pan)

    for bar, key in enumerate(changes[:bars]):
        root, low, mid, high = chords[key]
        part, m = divmod(bar, 8)
        freq = 440 * 2 ** ((root - 69) / 12)
        if machines:
            # Syncopated bass with a shrinking FM index, metallic answer and sub drum.
            for j, step in enumerate([0, 3, 6, 8, 11, 14] if part % 2 else [0, 3, 6, 10, 12]):
                t = np.arange(int(RATE * .32)) / RATE
                ph = 2 * np.pi * freq * t * (2 if j in (1, 4) else 1)
                env = np.minimum(t * 170, 1) * np.exp(-13 * t)
                voice = np.sin(ph + 2.8 * np.sin(2 * ph) * np.exp(-24 * t)) + .32 * np.sin(2 * ph)
                sound(step / 4, .052 * voice * env, .12 * (-1)**j)
            for pos in ([0, 1.5, 2, 3.25] if m % 2 else [0, 1.75, 2.5]):
                t = np.arange(int(.56 * RATE)) / RATE
                sound(pos, .116 * np.sin(2 * np.pi * (49 * t + 2.6 * (1 - np.exp(-39*t)))) * np.exp(-10*t))
            for step in ([2, 6, 10, 14, 15] if m != 7 else [2, 6, 9, 11, 12, 13, 14, 15]):
                t = np.arange(int(.13 * RATE)) / RATE
                metal = np.sin(2*np.pi*1171*t) * np.sin(2*np.pi*3480*t)
                sound(step/4, (.012*metal + .006*noise.normal(size=len(t))) * np.exp(-43*t), .46*(-1)**step)
            for pos in [1, 3]:
                play(9, pos, 38, .2, 67 if pos == 1 else 80)
                play(9, pos, 41, .35, 72)
            if m in (0, 4):
                play(9, 0, 49, 1.3, 60)
            continue

        # Air between phrases lets the next entrance read in a crowded fight.
        if part != 3 or m > 3:
            for n, pitch in enumerate([low, mid, high]):
                play(1, n * .026, pitch, 3.86, (48 if menu else 61) + (m % 4)*2)
        if menu or part in (2, 4, 5):
            for pitch in [low, mid]:
                play(3, .09, pitch, 3.8, 52 if menu else 62)
        if m == 0 or (m == 4 and part % 2 == 0):
            play(6, 0, mid, 2.8, 63 if menu else 69)
        if menu:
            play(2, 0, root + 12, 3.8, 57)
            for j, pitch in enumerate([root+12, low, mid, high, mid+12, high, mid, low]):
                if j in (5, 7) and m % 2:
                    continue
                play(0, j/2, pitch, .94, 74 - (j%4)*6)
        else:
            for j, step in enumerate([0, 3, 4, 6, 8, 11, 12, 14] if part != 3 else [0, 6, 8, 11]):
                pitch = root + [0, 12, 7, 12, 0, 7, 12, 7][j]
                play(2, step/4, pitch, .38 if j%2==0 else .19, 77 if j%2==0 else 62)
                if part in (0, 2, 5):
                    play(7, step/4, [low, mid, high, mid][j%4], .22, 67)
            for pos in ([0, 2.5] if m % 2 == 0 else [0, 1.5, 3]):
                play(8, pos, root, .74, 85 if pos == 0 else 72)
                play(9, pos, 36, .2, 75)
            if m == 7:
                for j in range(6):
                    play(9, 2.5+j/4, 45-j%3*2, .19, 51+7*j)
        if part in (0, 2, 5):
            line = answer if part == 2 else call
            for pos, pitch, dur in line[m]:
                lead = (0 if part == 0 else 5) if menu else (4 if part == 0 else 1)
                play(lead, pos, pitch - (12 if lead == 4 else 0), dur, 82 if lead == 0 else 72)
                if part == 5:
                    play(4, pos, pitch-12, dur*.88, 70)
        elif part != 3 or m >= 4:
            play(5 if menu else 4, 0, mid+12 if menu else mid, 2.4, 59)
            play(0, 2.5, high+12, .7, 74)
            play(0, 3, mid+12, .7, 66)
            play(0, 3.5, low+12, .44, 61)

    track = bytearray(b'\0\xff\x51\x03' + int(beat*1e6).to_bytes(3, 'big'))
    prev = 0
    for tick, data in sorted(notes):
        track += vlq(tick-prev) + data
        prev = tick
    track += vlq((4*bars+8)*480-prev) + b'\xff\x2f\0'
    midi = folder / (name+'.mid')
    midi.write_bytes(struct.pack('>4sIHHH4sI', b'MThd', 6, 0, 1, 480, b'MTrk', len(track)) + track)
    raw = folder / (name+'.raw')
    subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.6', '-r', str(RATE), '-T', 'raw', '-O', 'float',
                    '-o', 'synth.reverb.room-size=0.82', '-o', 'synth.reverb.level=0.44',
                    '-F', str(raw), sys.argv[1], str(midi)], check=True)
    samples = np.fromfile(raw, dtype='<f4').reshape(-1, 2)
    mix += samples[:length]
    tail = samples[length:]
    mix[:len(tail)] += tail
    # Soft knee, equal energy for the two orchestral cues, headroom for game audio.
    target = .085 if menu else .066 if machines else .083
    mix = .84 * np.tanh(mix * target / (.84 * np.sqrt(np.mean(mix**2))))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '2',
                    '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '160k', f'public/music/{name}.mp3'],
                   input=mix.astype('<f4').tobytes(), check=True)


with tempfile.TemporaryDirectory() as work:
    for cue in ['vigil', 'siege', 'breach']:
        compose(cue, Path(work))

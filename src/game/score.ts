export type MusicMode = 'none' | 'menu' | 'battle' | 'tension';

// Both match stems share a 48-bar clock. AudioContext schedules the starts together
// even if the rendering frame stalls or the player changes tabs.
export class Score {
  private scene: 'menu' | 'match' | 'none' = 'none';
  private controller?: AbortController;
  private voices: AudioBufferSourceNode[] = [];
  private fade?: GainNode;
  private drums?: GainNode;
  private intensity = 0;

  constructor(
    private ctx: AudioContext,
    private output: GainNode
  ) {}

  play(mode: MusicMode, contested = false) {
    const scene = mode === 'battle' || mode === 'tension' ? 'match' : mode;
    const intensity = mode === 'tension' ? 1 : contested ? 0.74 : 0.08;
    if (intensity !== this.intensity) {
      this.drums?.gain.setTargetAtTime(
        intensity,
        this.ctx.currentTime,
        intensity > this.intensity ? 0.32 : 1.65
      );
      this.intensity = intensity;
    }
    if (scene === this.scene) return;
    this.controller?.abort();
    const now = this.ctx.currentTime;
    if (this.fade) {
      // Cancel a pending fade-in if a match starts before the title has finished fading up.
      const gain = this.fade.gain;
      const current = gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(current, now);
      gain.setTargetAtTime(0, now, scene === 'none' ? 0.08 : 0.24);
    }
    for (const source of this.voices) source.stop(now + 1.4);
    this.voices = [];
    this.drums = this.fade = undefined;
    this.scene = scene;
    if (scene === 'none') return;

    this.controller = new AbortController();
    const { signal } = this.controller;
    const cues = scene === 'menu' ? ['vigil'] : ['siege', 'breach'];
    const load = async (name: string) => {
      const res = await fetch('/music/' + name + '.mp3', { signal });
      if (!res.ok) throw Error(name + ' ' + res.status);
      return this.ctx.decodeAudioData(await res.arrayBuffer());
    };
    void Promise.allSettled(cues.map(load)).then((results) => {
      if (signal.aborted) return;
      const fade = (this.fade = this.ctx.createGain());
      fade.connect(this.output);
      const start = this.ctx.currentTime + 0.06;
      fade.gain.setValueAtTime(0, start);
      fade.gain.linearRampToValueAtTime(1, start + 0.36);
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn('Music unavailable', result.reason);
          return;
        }
        const source = this.ctx.createBufferSource();
        source.buffer = result.value;
        source.loop = true;
        source.loopEnd = scene === 'menu' ? 72 : 96;
        if (index === 1) {
          const layer = (this.drums = this.ctx.createGain());
          layer.gain.value = this.intensity;
          layer.connect(fade);
          source.connect(layer);
        } else source.connect(fade);
        this.voices.push(source);
        source.start(start);
      });
    });
  }
}

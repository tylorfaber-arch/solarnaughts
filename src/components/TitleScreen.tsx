import { secondary } from '../game/secondary';
import { Crest, heroTheme } from './Heraldry';
import { roomInviteUrl } from '../platform';
import { usePadMode } from './usePadMode';
import { useEffect, useMemo, useState } from 'react';
import { Check, Link2, Mic, MicOff, Music, Volume2, VolumeX } from 'lucide-react';
import { gameAudio } from '../game/audio';
import { computeHeroStats, HERO_LIST, KEY_ART_URL, origin } from '../game/heroes';
import { buildAbilityTooltip } from '../game/tooltips';
import type { MatchMode, RoomSummary } from '../game/netTypes';
import type { Difficulty, HeroId, Team } from '../game/types';
import { gameVoices, type ActiveVoiceSubtitle } from '../game/voices';
import { AbilitySvgIcon, RelicCorners, SolarnautsLogo } from './AbilityIcon';
import { AbilityTooltipCard } from './TooltipCard';

const practiceTips: Record<HeroId, string> = {
  ysra: 'Land a needle as Stillwater forms. The ice freezes slowed enemies, even if an ally applied the slow.',
  ferren: 'Temper gets stronger as your health falls. Ignite a group with it, then ring Kiln Bell.',
  neris: 'Pull enemies toward your team, then sing Drowned Choir before they scatter.',
  oren: 'Stand between the enemy and a wounded ally. Hold the Gate buys your ally room to escape.',
  vhor: 'Let the volley enter your ring before eating it. Launch enemies to set up your allies.',
  silex: 'Blink behind a group, then turn their shots back on them.',
  mote: 'Lead your drones into a choke point. Reboot your team after they spend Q.',
  rasp: 'Launch above your prey. Save Cull for a wounded target to chain kills.',
  keth: 'Aim along a lane so all three strikes cover a retreat. Fire Reverse Thrust toward a pursuer to jump away.',

  marrow: 'Hook an enemy through a platform, then light Blight Furnace while they’re close.',
  seraph: 'Aim Judgment Spear into a clustered wave. Save Aegis Descent for the counterattack.',
  korak:
    'Plant your totem where both allies can reach it. Build three skulls, then cast again to launch them.',
  vorg: 'Dash through the enemy, then use Soul Maelstrom to stay on them as they retreat.',
  bastion: 'Start Divine Reckoning before you reach the crowd. The shockwave takes time to charge.',
  vexia: 'Bounce a cluster into a crowded lane and send the ram through the survivors.',
  xylar: 'Use your gravity field to draw enemies together. Cloak to close the distance before striking.',
  caldris:
    'Aim Orbital Smite ahead of a moving opponent. Your guard can keep the lane occupied while it lands.',
  vespra: 'Watch the green stack count over your target. Detonate five stacks of Venom for a strong burst.',
  vale: 'Blink away from an attacker, then use the extra attack speed to fire back while they chase.',
};

interface TitleScreenProps {
  selectedHero: HeroId;
  onSelectHero: (id: HeroId) => void;
  difficulty: Difficulty;
  onSelectDifficulty: (d: Difficulty) => void;
  mode: MatchMode;
  onSelectMode: (m: MatchMode) => void;
  roomCode: string;
  onChangeRoomCode: (code: string) => void;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  teamPref: 'auto' | Team;
  onChangeTeamPref: (team: 'auto' | Team) => void;
  lobbyNotice?: string | null;
  muted: boolean;
  musicMuted: boolean;
  voicesMuted: boolean;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleVoices: () => void;
  activeSubtitle: ActiveVoiceSubtitle | null;
  voiceError: string | null;
  onStartGame: (opts: {
    mode: MatchMode;
    heroId: HeroId;
    difficulty: Difficulty;
    roomId?: string;
    playerName?: string;
    preferredTeam?: Team;
  }) => void;
}

export function TitleScreen({
  selectedHero,
  onSelectHero,
  difficulty,
  onSelectDifficulty,
  mode,
  onSelectMode,
  roomCode,
  onChangeRoomCode,
  playerName,
  onChangePlayerName,
  teamPref,
  onChangeTeamPref,
  lobbyNotice,
  muted,
  musicMuted,
  voicesMuted,
  onToggleMute,
  onToggleMusic,
  onToggleVoices,
  activeSubtitle,
  voiceError,
  onStartGame,
}: TitleScreenProps) {
  const padMode = usePadMode();
  const inviteRoomParam = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const rawRoom = params.get('room');
    const cleanRoom = rawRoom
      ? rawRoom
          .toUpperCase()
          .replace(/[^A-Z0-9-]/g, '')
          .slice(0, 12)
      : '';
    return cleanRoom.length >= 2 ? cleanRoom : '';
  }, []);

  const [originFilter, setOriginFilter] = useState<'all' | ReturnType<typeof origin>>('all');
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [rooms, setRooms] = useState<RoomSummary[]>([]);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [voiceCycleIdx, setVoiceCycleIdx] = useState(0);
  const [hoveredAbility, setHoveredAbility] = useState<{
    slot: 'primary' | 'secondary' | 'skill1' | 'skill2';
    rect: DOMRect;
  } | null>(null);

  const handlePickHero = (heroId: HeroId) => {
    gameAudio.unlock();
    onSelectHero(heroId);
    setVoiceCycleIdx(1);
    if (!muted && !voicesMuted) {
      gameVoices.playChampionLine(heroId, 'select', { force: true });
    }
  };

  const handlePreviewVoice = () => {
    gameAudio.unlock();
    if (muted) onToggleMute();
    if (voicesMuted) onToggleVoices();
    const cycle = ['select', 'spawn', 'skill1', 'kill'] as const;
    const trigger = cycle[voiceCycleIdx % cycle.length];
    setVoiceCycleIdx((prev) => prev + 1);
    gameVoices.playChampionLine(activeHero.id, trigger, { force: true });
  };

  const handleCopyInvite = () => {
    const clean =
      roomCode
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9-]/g, '')
        .slice(0, 12) || 'SANCTUM-1';
    const url = roomInviteUrl(clean);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedInvite(true);
    window.setTimeout(() => setCopiedInvite(false), 1800);
  };

  const activeHero = HERO_LIST.find((h) => h.id === selectedHero) ?? HERO_LIST[0];
  const activeBaseStats = useMemo(() => computeHeroStats(activeHero.id, {}), [activeHero.id]);
  const signaturePaths = useMemo(() => {
    const counts = new Map<string, number>();
    for (const u of activeHero.upgrades) {
      counts.set(u.archetype, (counts.get(u.archetype) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);
  }, [activeHero]);

  const visibleHeroes =
    originFilter === 'all' ? HERO_LIST : HERO_LIST.filter((h) => origin(h.id) === originFilter);

  const matchingRoom = rooms.find((r) => r.roomId === (roomCode.trim().toUpperCase() || 'SANCTUM-1'));
  const takenInRoom = new Set<HeroId>(matchingRoom?.takenHeroes ?? []);

  useEffect(() => {
    let active = true;
    const fetchRooms = async () => {
      try {
        const res = await fetch('/api/rooms');
        if (!res.ok) return;
        const data = (await res.json()) as { rooms?: RoomSummary[] };
        if (active && Array.isArray(data.rooms)) {
          setRooms(data.rooms);
        }
      } catch {
        // Ignore transient network errors
      }
    };
    fetchRooms();
    const id = window.setInterval(fetchRooms, 3500);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const handleLaunch = (overrideRoom?: string) => {
    onStartGame({
      mode,
      heroId: selectedHero,
      difficulty,
      roomId: overrideRoom ?? (roomCode.trim() || 'SANCTUM-1'),
      playerName: playerName.trim() || 'Champion',
      preferredTeam: teamPref === 'auto' ? undefined : teamPref,
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleLaunch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="citadel lobby" style={heroTheme(activeHero.id)}>
      {/* Full-Bleed Medieval-Alien Cathedral Key Art Backdrop */}
      {!imgErrors.keyart ? (
        <img
          src={KEY_ART_URL}
          alt="Shattered cathedral battlements under alien warship invasion"
          referrerPolicy="no-referrer"
          onError={() => setImgErrors((prev) => ({ ...prev, keyart: true }))}
          className="absolute inset-0 w-full h-full object-cover object-right opacity-75"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#070910] via-[#121628] to-[#23182A]" />
      )}

      <div className="lobby-shade" />
      <main className="hall">
        <header className="masthead">
          <SolarnautsLogo className="wordmark" />
          <div className="masthead-rule" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicMuted ? 'Unmute symphonic soundtrack' : 'Mute symphonic soundtrack'}
                title={musicMuted ? 'Soundtrack: Off' : 'Soundtrack: On'}
                className="relative w-8 h-8 rounded-lg bg-[#090D18]/95 border border-slate-700/80 hover:border-amber-400/60 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
              >
                <Music
                  className={`w-3.5 h-3.5 ${musicMuted || muted ? 'text-slate-500' : 'text-amber-300'}`}
                />
                {(musicMuted || muted) && (
                  <span className="pointer-events-none absolute w-4 h-0.5 bg-rose-400 rotate-45 rounded" />
                )}
              </button>
              <button
                type="button"
                onClick={onToggleVoices}
                aria-label={voicesMuted ? 'Unmute champion voices' : 'Mute champion voices'}
                title={voicesMuted ? 'Voices: Off' : 'Voices: On'}
                className="w-8 h-8 rounded-lg bg-[#090D18]/95 border border-slate-700/80 hover:border-amber-400/60 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
              >
                {voicesMuted || muted ? (
                  <MicOff className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <Mic className="w-3.5 h-3.5 text-amber-300" />
                )}
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Unmute master audio' : 'Mute master audio'}
                title={muted ? 'Master Audio: Muted' : 'Master Audio: On'}
                className="w-8 h-8 rounded-lg bg-[#090D18]/95 border border-slate-700/80 hover:border-amber-400/60 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
              >
                {muted ? (
                  <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </header>

        <section aria-label="Roster">
          <div className="roster-heading">
            <h2 className="font-display">Choose your champion</h2>
            {/* Origin filter */}
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#090D18] border border-slate-800 text-xs">
              {(
                [
                  { key: 'all', label: 'All' },
                  { key: 'human', label: 'Humans' },
                  { key: 'naught', label: 'Naughts' },
                  { key: 'invader', label: 'Invaders' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={originFilter === tab.key}
                  onClick={() => setOriginFilter(tab.key)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    originFilter === tab.key
                      ? 'bg-[#192338] text-amber-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="portraits">
            {visibleHeroes.map((hero) => {
              const isSelected = hero.id === selectedHero;
              const isTaken = mode === 'online' && takenInRoom.has(hero.id);
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => handlePickHero(hero.id)}
                  aria-label={hero.name}
                  aria-pressed={isSelected}
                  title={hero.name + ' · ' + hero.role}
                  className="champion-tile"
                >
                  {!imgErrors[hero.id] ? (
                    <img
                      src={hero.portrait}
                      alt={hero.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((prev) => ({ ...prev, [hero.id]: true }))}
                      className={isTaken ? 'grayscale opacity-45' : ''}
                    />
                  ) : (
                    <div className="absolute inset-0 -z-10 flex items-center justify-center font-display text-xl font-extrabold text-amber-400">
                      {hero.name.slice(0, 2)}
                    </div>
                  )}
                  <span>{isTaken ? 'In match' : hero.name.split(' ').at(-1)}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="selection">
          <article className="dossier relic-panel" aria-label="Selected champion">
            <div className="portrait-stage">
              {!imgErrors[activeHero.id] && (
                <img key={activeHero.id} src={activeHero.portrait} alt={activeHero.name} />
              )}
              <div className="portrait-caption">
                <Crest id={activeHero.id} />
                <h1 className="font-display">{activeHero.name}</h1>
                <p>{activeHero.role}</p>
              </div>
            </div>
            <div className="champion-info">
              <div className="flex justify-between items-center gap-2">
                <h3 className="inscription">{activeHero.disciplineLabel}</h3>
                <button
                  type="button"
                  className="voice-sample"
                  onClick={handlePreviewVoice}
                  aria-label="Play champion voice line"
                  title="Play voice line"
                >
                  <Volume2 size={16} />
                </button>
              </div>
              <p className="lore">{activeHero.craftSummary}</p>
              <div className="attributes">
                <span>
                  <b>{activeHero.baseHp}</b> HP
                </span>
                <span>
                  <b>{activeHero.baseSpeed}</b> Speed
                </span>
                <span>{activeHero.mobilityLabel}</span>
              </div>
              <div className="spellbook">
                {(['primary', 'secondary', 'skill1', 'skill2'] as const).map((slot, index) => {
                  const ab = slot === 'secondary' ? secondary[activeHero.id] : activeHero[slot];
                  return (
                    <div
                      key={slot}
                      className="spell"
                      tabIndex={0}
                      onFocus={(e) =>
                        setHoveredAbility({ slot, rect: e.currentTarget.getBoundingClientRect() })
                      }
                      onMouseEnter={(e) =>
                        setHoveredAbility({ slot, rect: e.currentTarget.getBoundingClientRect() })
                      }
                      onBlur={() => setHoveredAbility(null)}
                      onMouseLeave={() => setHoveredAbility(null)}
                    >
                      <span className="spell-icon">
                        <AbilitySvgIcon icon={ab.icon} className="w-6 h-6" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-1">
                          <h4>{ab.name}</h4>
                          <small>
                            {padMode ? ['RT', 'LT', 'LB', 'RB'][index] : ab.keyLabel} · {ab.cooldown}s
                          </small>
                        </div>
                        <p>{ab.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="builds">
                <b>Builds</b> {signaturePaths.join('  ·  ')}
              </p>
            </div>
            {/* Active Voice Line Subtitle / Status Strip */}
            {(activeSubtitle || voiceError) && (
              <div className="audition flex items-center justify-between gap-3 text-xs" aria-live="polite">
                {activeSubtitle ? (
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="font-display font-bold shrink-0"
                      style={{ color: activeSubtitle.accentColor }}
                    >
                      {activeSubtitle.speakerName}:
                    </span>
                    <span className="text-slate-200 italic truncate">
                      &ldquo;{activeSubtitle.text}&rdquo;
                    </span>
                  </div>
                ) : (
                  <span className="text-rose-300/90 truncate">{voiceError}</span>
                )}
                {activeSubtitle?.loading && (
                  <span className="text-[11px] text-amber-300/80 shrink-0 font-mono-num">Voicing...</span>
                )}
              </div>
            )}
          </article>

          <aside className="launch relic-panel">
            <RelicCorners />
            <div className="launch-settings">
              <h2 className="font-display">The Arena</h2>
              <div className="modes grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#070910] border border-slate-800">
                <button
                  type="button"
                  aria-pressed={mode === 'online'}
                  onClick={() => onSelectMode('online')}
                  className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'online' ? 'bg-[#192338] text-amber-300' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Online 3v3
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'solo'}
                  onClick={() => onSelectMode('solo')}
                  className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'solo' ? 'bg-[#192338] text-amber-300' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Solo vs Bots
                </button>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Push either lane with your wave. Break through both towers, then destroy the enemy Core.
              </p>

              {lobbyNotice && (
                <div className="px-3 py-2 rounded-lg bg-amber-950/40 border border-amber-400/50 text-xs text-amber-100">
                  {lobbyNotice}
                </div>
              )}

              {mode === 'online' ? (
                <div className="flex flex-col gap-3">
                  {inviteRoomParam && !lobbyNotice && (
                    <div className="px-3 py-2 rounded-lg bg-emerald-950/35 border border-emerald-500/45 text-xs text-emerald-200">
                      Invite active for Room{' '}
                      <strong className="font-mono-num text-amber-300">{inviteRoomParam}</strong> — choose
                      your Champion and click Enter.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-slate-400">Callsign</span>
                      <input
                        type="text"
                        maxLength={16}
                        value={playerName}
                        onChange={(e) => onChangePlayerName(e.target.value)}
                        placeholder="Champion"
                        className="rounded-lg bg-[#070910] border border-slate-700 px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-slate-400">Room Code</span>
                      <input
                        type="text"
                        maxLength={12}
                        value={roomCode}
                        onChange={(e) => onChangeRoomCode(e.target.value.toUpperCase())}
                        placeholder="SANCTUM-1"
                        className="rounded-lg bg-[#070910] border border-slate-700 px-3 py-2 text-sm font-mono-num uppercase text-amber-300 focus:outline-none focus:border-amber-400"
                      />
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="w-full py-2 px-3 rounded-lg bg-[#101829] hover:bg-[#17233B] border border-amber-500/40 text-xs font-semibold text-amber-200 flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedInvite ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Invite link copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 text-amber-300" />
                        <span>Copy invite link</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-400">Faction</span>
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-[#070910] border border-slate-800">
                      {(['auto', 'blue', 'red'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onChangeTeamPref(t)}
                          className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            teamPref === t
                              ? t === 'blue'
                                ? 'bg-sky-500/25 text-sky-300'
                                : t === 'red'
                                  ? 'bg-rose-500/25 text-rose-300'
                                  : 'bg-[#192338] text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {t === 'auto' ? 'Auto' : t === 'blue' ? 'Sanctum' : 'Invasion'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Live Rooms */}
                  <div className="border-t border-slate-800 pt-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-slate-400">Live Rooms</span>
                      <span className="text-[11px] font-mono-num text-slate-500">{rooms.length} active</span>
                    </div>
                    {rooms.length === 0 ? (
                      <div className="text-xs text-slate-500 py-1.5">
                        Enter to open{' '}
                        <span className="font-mono-num text-slate-300">{roomCode || 'SANCTUM-1'}</span> · Bots
                        fill empty seats.
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1.5 max-h-24 overflow-y-auto">
                        {rooms.map((r) => (
                          <button
                            key={r.roomId}
                            type="button"
                            onClick={() => {
                              onChangeRoomCode(r.roomId);
                              handleLaunch(r.roomId);
                            }}
                            className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#070910] border border-slate-800 hover:border-amber-400/60 text-xs transition-colors cursor-pointer"
                          >
                            <span className="font-mono-num font-bold text-amber-300">{r.roomId}</span>
                            <span className="text-slate-400 font-mono-num">
                              {r.humans}/{r.maxHumans} · {Math.floor(r.matchTime / 60)}:
                              {String(r.matchTime % 60).padStart(2, '0')}
                            </span>
                            <span className="text-sky-300 font-semibold">Join</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-slate-400">Bot Difficulty</span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#070910] border border-slate-800">
                    {(['casual', 'standard', 'veteran'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={difficulty === d}
                        onClick={() => onSelectDifficulty(d)}
                        className={`py-2 px-2 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                          difficulty === d
                            ? 'bg-[#192338] text-amber-300'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {mode === 'solo' && (
              <div className="practice-tip">
                <h3 className="inscription">Practice with {activeHero.name.split(' ').at(-1)}</h3>
                <p>{practiceTips[activeHero.id]}</p>
              </div>
            )}
            <button
              type="button"
              data-pad-default
              onClick={() => handleLaunch()}
              className="enter-arena font-display"
            >
              {mode === 'online' ? `Enter ${roomCode || 'SANCTUM-1'}` : 'Start Match'}
            </button>
          </aside>
        </div>
      </main>

      <footer className="relative z-10 px-8 py-2.5 border-t border-amber-500/15 bg-[#070910]/92">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          {padMode ? (
            <>
              <span>
                <strong className="text-slate-200">L-Stick</strong> Move ·{' '}
                <strong className="text-slate-200">A</strong> Jump/Hover ·{' '}
                <strong className="text-slate-200">B / Down</strong> Drop / Fast-fall ·{' '}
                <strong className="text-slate-200">R-Stick</strong> Aim ·{' '}
                <strong className="text-slate-200">RT</strong> Primary ·{' '}
                <strong className="text-slate-200">LT</strong> Secondary · <strong>LB</strong> Skill 1 ·{' '}
                <strong className="text-slate-200">RB</strong> Skill 2 ·{' '}
                <strong className="text-slate-200">X</strong> Talent Forge ·{' '}
                <strong className="text-slate-200">Y</strong> Recall ·{' '}
                <strong className="text-slate-200">View</strong> Stats
              </span>
              <span className="text-slate-500">Press Start to Join</span>
            </>
          ) : (
            <>
              <span>
                <strong className="text-slate-200">A/D</strong> Move ·{' '}
                <strong className="text-slate-200">W/Space</strong> Jump/Hover ·{' '}
                <strong className="text-slate-200">S</strong> Drop / Fast-fall ·{' '}
                <strong className="text-slate-200">LMB</strong> Primary ·{' '}
                <strong className="text-slate-200">RMB</strong> Secondary · <strong>Q</strong> Skill 1 ·{' '}
                <strong className="text-slate-200">E/Shift</strong> Skill 2 ·{' '}
                <strong className="text-slate-200">B</strong> Talent Forge ·{' '}
                <strong className="text-slate-200">R</strong> Recall ·{' '}
                <strong className="text-slate-200">Tab</strong> Stats
              </span>
              <span className="text-slate-500">Press Enter to Join</span>
            </>
          )}
        </div>
      </footer>

      {/* Viewport-clamped Ability Tooltip on Champion Select */}
      {hoveredAbility && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: `${Math.max(
              12,
              Math.min(
                window.innerWidth - 322,
                hoveredAbility.rect.left + hoveredAbility.rect.width / 2 - 155
              )
            )}px`,
            top: `${Math.max(12, hoveredAbility.rect.top - 255)}px`,
          }}
        >
          <AbilityTooltipCard
            mode="select"
            data={buildAbilityTooltip(activeHero.id, hoveredAbility.slot, activeBaseStats, {})}
          />
        </div>
      )}
    </div>
  );
}

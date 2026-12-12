import { useState } from 'react';
import { Check, Lock, X } from 'lucide-react';
import { Crest } from './Heraldry';
import { AbilitySvgIcon, SolarCrystalIcon, UpgradeSvgIcon } from './AbilityIcon';
import {
  computeHeroStats,
  canForgeAscension,
  canForgeTalent,
  getForgedRowStatus,
  getTalentForgeCost,
  HERO_MAP,
  infusionsFor,
} from '../game/heroes';
import { secondary, secondaryBonus } from '../game/secondary';
import { buildUpgradeTooltip } from '../game/tooltips';
import type { HudSnapshot } from '../game/types';
import './forge.css';

interface SkillTreeModalProps {
  hud: HudSnapshot;
  onBuyUpgrade: (upgradeId: string) => void;
  onClose: () => void;
}

const rows = ['primary', 'skill1', 'skill2', 'utility'] as const;

export function SkillTreeModal({ hud, onBuyUpgrade, onClose }: SkillTreeModalProps) {
  const { heroId, upgrades, solar, stats } = hud.player;
  const hero = HERO_MAP[heroId];
  const { forgedRows, overclockUnlocked, allTalentsMaxed } = getForgedRowStatus(upgrades, heroId);
  const cost = getTalentForgeCost(upgrades, heroId);
  const [showInfusions, setShowInfusions] = useState(false);
  const [inspect, setInspect] = useState('');
  const node = hero.upgrades.find((n) => n.id === inspect);
  const bonusHp = stats.maxHp - computeHeroStats(heroId, upgrades).maxHp;
  const info = node && buildUpgradeTooltip(heroId, node, upgrades, solar, bonusHp);
  const infusionPage = overclockUnlocked && showInfusions;
  const title = overclockUnlocked ? 'Overclock unlocked' : forgedRows.size + ' of 4 rows forged';
  return (
    <div className="forge-overlay" onClick={onClose}>
      <section
        className="forge relic-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Talent Forge"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="forge-heading">
          <div>
            <h2>Talent Forge</h2>
            <p>
              {overclockUnlocked
                ? 'Forge any remaining talent or stack infusions.'
                : 'Choose one talent per row in any order. Complete all four to reopen every choice.'}
            </p>
          </div>
          <div className="forge-wallet">
            <strong>
              <SolarCrystalIcon className="w-5 h-5" />
              {solar.toLocaleString()} Relic
            </strong>
            {!infusionPage && !allTalentsMaxed && (
              <small>
                {cost} to forge · {cost > solar ? cost - solar + ' short' : 'Ready'}
              </small>
            )}
          </div>
          <button aria-label="Close talent forge" onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <div className="forge-body">
          <aside className="forge-rail">
            <div
              className="forge-portrait"
              style={{
                backgroundImage: 'linear-gradient(transparent 28%, #090c11 99%),url(' + hero.portrait + ')',
              }}
            >
              <Crest id={heroId} />
              <h3>{hero.name}</h3>
            </div>
            <div className="forge-progress">
              <div>
                {rows.map((row) => (
                  <i key={row} data-filled={forgedRows.has(row)} />
                ))}
              </div>
              {title}
            </div>
            {node && info && !infusionPage ? (
              <div className="forge-reading">
                <small>{node.archetype}</small>
                <h4>{node.name}</h4>
                <p>{node.capstoneText}</p>
                {info.deltas.map(({ label, before, after }) => (
                  <div key={label}>
                    <span>{label}</span>
                    <b>
                      {before} → {after}
                    </b>
                  </div>
                ))}
                <em>
                  {info.maxed
                    ? 'Forged'
                    : info.rowLocked
                      ? 'Reopens at Overclock'
                      : info.canAfford
                        ? 'Select to forge for ' + info.cost + ' Relic'
                        : info.cost - solar + ' more Relic needed'}
                </em>
              </div>
            ) : (
              <div className="forge-reading">
                <small>{hero.disciplineLabel}</small>
                <h4>Battle record</h4>
                {[
                  ['Health', stats.maxHp],
                  ['Move speed', Math.round(stats.moveSpeed)],
                  ['Attack damage', Math.round(stats.primaryDamage)],
                  ['Attacks / s', (1 / stats.primaryCooldown).toFixed(2)],
                  ['Relic / s', stats.passiveSolarPerSec.toFixed(1)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </div>
                ))}
                <p>Inspect a talent to compare its effects before spending Relic.</p>
              </div>
            )}
          </aside>
          <main className="forge-pages">
            {overclockUnlocked && (
              <div className="forge-tabs">
                <button aria-pressed={!infusionPage} onClick={() => setShowInfusions(false)}>
                  Talents
                </button>
                <button aria-pressed={infusionPage} onClick={() => setShowInfusions(true)}>
                  Infusions
                </button>
              </div>
            )}
            {infusionPage ? (
              <div className="forge-infusions">
                {infusionsFor(heroId).map((inf) => {
                  const check = canForgeAscension(upgrades, heroId, inf, solar);
                  return (
                    <button
                      key={inf.id}
                      className="talent"
                      aria-disabled={!check.allowed}
                      onClick={() => check.allowed && onBuyUpgrade(inf.id)}
                    >
                      <strong>
                        <UpgradeSvgIcon icon={inf.icon} />
                        {inf.name} ×{check.stacks}
                      </strong>
                      <span>{inf.perStackText}</span>
                      <p>{inf.instantBonusText}</p>
                      <b>
                        {check.cost} Relic · {check.allowed ? 'Infuse' : check.cost - solar + ' more needed'}
                      </b>
                    </button>
                  );
                })}
              </div>
            ) : (
              rows.map((row, i) => {
                const ability = row === 'utility' ? null : hero[row];
                const taken = forgedRows.has(row);
                return (
                  <section className="forge-row" key={row}>
                    <div className="forge-caption">
                      {ability ? <AbilitySvgIcon icon={ability.icon} /> : <UpgradeSvgIcon icon="solar" />}
                      <h3>
                        {row === 'primary'
                          ? hero.primary.name + ' & ' + secondary[heroId].name
                          : (ability?.name ?? 'Mastery')}
                      </h3>
                      <span>{['Attacks', 'First skill', 'Second skill', 'Utility'][i]}</span>
                      <small>{overclockUnlocked ? 'Overclock' : taken ? 'Forged' : 'Choose one'}</small>
                    </div>
                    <div className="forge-choices">
                      {hero.upgrades
                        .filter((n) => n.row === row)
                        .map((n, index) => {
                          const check = canForgeTalent(upgrades, heroId, n, solar);
                          const owned = check.reason === 'owned',
                            locked = check.reason === 'row_locked';
                          return (
                            <button
                              key={n.id}
                              className="talent"
                              data-owned={owned}
                              data-locked={locked}
                              aria-disabled={!check.allowed}
                              onFocus={() => setInspect(n.id)}
                              onMouseEnter={() => setInspect(n.id)}
                              onClick={() => {
                                setInspect(n.id);
                                if (check.allowed) onBuyUpgrade(n.id);
                              }}
                            >
                              <strong>
                                <UpgradeSvgIcon icon={n.icon} />
                                {n.name}
                                {owned ? <Check size={16} /> : locked ? <Lock size={13} /> : null}
                              </strong>
                              <span>{n.perRankText}</span>
                              {row === 'primary' && <span>{secondaryBonus[index]}</span>}
                              <p>{n.capstoneText}</p>
                            </button>
                          );
                        })}
                    </div>
                  </section>
                );
              })
            )}
          </main>
        </div>
      </section>
    </div>
  );
}

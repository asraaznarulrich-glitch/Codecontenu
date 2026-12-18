import { Check, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { ServiceStepDetail } from '../types';

interface ServiceStepScreenProps {
  step: ServiceStepDetail;
  serviceTitle: string;
  compact?: boolean;
}

export function ServiceStepScreen({
  step,
  serviceTitle,
  compact = false,
}: ServiceStepScreenProps) {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';

  return (
    <div
      className="w-full h-full flex flex-col bg-[#FAF8F4] dark:bg-[#171512] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm overflow-hidden select-none"
      aria-label={`${serviceTitle} — ${step.title[locale]}`}
    >
      {/* Minimal browser frame header */}
      <div
        className={`flex items-center justify-between gap-2 bg-[#EFE9DE] dark:bg-[#221F1B] border-b border-[#DDD5C7] dark:border-[#2E2A25] ${
          compact ? 'px-2 py-1.5' : 'px-3.5 py-2.5'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#C9C0B0] dark:bg-[#49433A]`} />
          <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#C9C0B0] dark:bg-[#49433A]`} />
          <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#C9C0B0] dark:bg-[#49433A]`} />
        </div>

        <div
          className={`flex-1 max-w-[72%] flex items-center justify-center gap-1 bg-[#FAF8F4] dark:bg-[#131210] border border-[#DDD5C7]/80 dark:border-[#2E2A25] rounded-xs text-[#5A544B] dark:text-[#B3AB9C] truncate ${
            compact ? 'px-1.5 py-0.5 text-[8px]' : 'px-3 py-1 text-[11px]'
          }`}
        >
          {!compact && <Lock className="w-2.5 h-2.5 shrink-0 opacity-70" aria-hidden="true" />}
          <span className="font-mono truncate">{step.urlPath}</span>
        </div>

        <span
          className={`font-mono tabular-nums text-[#5A544B] dark:text-[#B3AB9C] shrink-0 ${
            compact ? 'text-[8px]' : 'text-[11px]'
          }`}
        >
          {step.number}
        </span>
      </div>

      {/* Screen viewport content */}
      <div className={`flex-1 overflow-hidden ${compact ? 'p-2.5' : 'p-5 sm:p-6'}`}>
        {step.screenKey === 'brief' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-[#DDD5C7]/70 dark:border-[#2E2A25] pb-2">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] truncate ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                {isFr ? 'Fiche de cadrage' : 'Project brief'}
              </span>
              <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                {step.duration[locale]}
              </span>
            </div>
            <div className={`grid grid-cols-2 ${compact ? 'gap-1.5' : 'gap-3'}`}>
              <div className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'p-1.5' : 'p-3'}`}>
                <div className={`text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[7px]' : 'text-[11px] mb-1'}`}>
                  {isFr ? 'Objectif' : 'Goal'}
                </div>
                <div className={`h-1.5 w-3/4 bg-[#1B1917]/15 dark:bg-[#F3EFE6]/20 rounded-xs ${compact ? 'mt-1' : 'mb-1.5'}`} />
                <div className="h-1.5 w-1/2 bg-[#1B1917]/10 dark:bg-[#F3EFE6]/12 rounded-xs" />
              </div>
              <div className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'p-1.5' : 'p-3'}`}>
                <div className={`text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[7px]' : 'text-[11px] mb-1'}`}>
                  {isFr ? 'Audience' : 'Audience'}
                </div>
                <div className={`h-1.5 w-2/3 bg-[#1B1917]/15 dark:bg-[#F3EFE6]/20 rounded-xs ${compact ? 'mt-1' : 'mb-1.5'}`} />
                <div className="h-1.5 w-4/5 bg-[#1B1917]/10 dark:bg-[#F3EFE6]/12 rounded-xs" />
              </div>
            </div>
            <div className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs space-y-1.5 ${compact ? 'p-1.5' : 'p-3.5'}`}>
              <div className={`flex items-center justify-between text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[7px]' : 'text-[11.5px] font-medium'}`}>
                <span>{isFr ? 'Devis écrit & calendrier' : 'Written quote & schedule'}</span>
                <span className="text-[#1F4A3E] dark:text-[#7EB8A6] font-mono">OK</span>
              </div>
              <div className="h-1.5 w-full bg-[#EFE9DE] dark:bg-[#25221E] rounded-xs overflow-hidden">
                <div className="h-full w-3/4 bg-[#1F4A3E] dark:bg-[#7EB8A6]" />
              </div>
            </div>
          </div>
        )}

        {step.screenKey === 'wireframe' && (
          <div className="h-full flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className={`${compact ? 'w-8 h-1.5' : 'w-16 h-2.5'} bg-[#1B1917]/70 dark:bg-[#F3EFE6]/70 rounded-xs`} />
              <div className="flex gap-1.5">
                <div className={`${compact ? 'w-4 h-1' : 'w-8 h-1.5'} bg-[#1B1917]/20 dark:bg-[#F3EFE6]/20 rounded-xs`} />
                <div className={`${compact ? 'w-4 h-1' : 'w-8 h-1.5'} bg-[#1B1917]/20 dark:bg-[#F3EFE6]/20 rounded-xs`} />
                <div className={`${compact ? 'w-5 h-1.5' : 'w-10 h-2'} bg-[#1F4A3E] dark:bg-[#7EB8A6] rounded-xs`} />
              </div>
            </div>
            <div className={`flex-1 grid grid-cols-12 ${compact ? 'gap-1.5' : 'gap-3'}`}>
              <div className={`col-span-7 flex flex-col justify-center border border-dashed border-[#C9C0B0] dark:border-[#3D3730] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'p-1.5 gap-1' : 'p-4 gap-2'}`}>
                <div className={`${compact ? 'h-1.5 w-1/3' : 'h-2 w-1/3'} bg-[#1F4A3E]/50 dark:bg-[#7EB8A6]/50 rounded-xs`} />
                <div className={`${compact ? 'h-2 w-5/6' : 'h-4 w-5/6'} bg-[#1B1917]/25 dark:bg-[#F3EFE6]/25 rounded-xs`} />
                <div className={`${compact ? 'h-1.5 w-2/3' : 'h-2.5 w-3/4'} bg-[#1B1917]/12 dark:bg-[#F3EFE6]/15 rounded-xs`} />
                <div className={`mt-1 flex gap-1.5`}>
                  <div className={`${compact ? 'h-2 w-7' : 'h-5 w-16'} bg-[#1F4A3E] dark:bg-[#7EB8A6] rounded-xs`} />
                  <div className={`${compact ? 'h-2 w-6' : 'h-5 w-14'} border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 rounded-xs`} />
                </div>
              </div>
              <div className="col-span-5 border border-dashed border-[#C9C0B0] dark:border-[#3D3730] bg-[#EFE9DE]/80 dark:bg-[#25221E] rounded-xs flex items-center justify-center">
                <span className={`font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                  4 : 3
                </span>
              </div>
            </div>
            <div className={`grid grid-cols-3 ${compact ? 'gap-1' : 'gap-2.5'}`}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'h-3' : 'h-8 p-2 flex items-center'}`}>
                  {!compact && <div className="h-1.5 w-2/3 bg-[#1B1917]/15 dark:bg-[#F3EFE6]/20 rounded-xs" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {step.screenKey === 'build' && (
          <div className="h-full flex flex-col gap-2">
            <div className="flex items-center justify-between border-b border-[#DDD5C7]/70 dark:border-[#2E2A25] pb-1.5">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[8px]' : 'text-[14px]'}`}>
                Code<em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">contenu</em>
              </span>
              <div className={`flex items-center gap-2 font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[6.5px]' : 'text-[10.5px]'}`}>
                <span>FR / EN</span>
                {!compact && <span>Light · Dark</span>}
              </div>
            </div>
            <div className={`flex-1 grid grid-cols-12 ${compact ? 'gap-1.5' : 'gap-3.5'}`}>
              <div className={`col-span-6 flex flex-col justify-center ${compact ? 'gap-1' : 'gap-2.5'}`}>
                <span className={`font-serif leading-tight text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[19px]'}`}>
                  {isFr ? 'Design & code ' : 'Design & code '}
                  <em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">{isFr ? 'alignés' : 'aligned'}</em>
                </span>
                {!compact && (
                  <p className="text-[11.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                    {isFr ? 'Rendu responsive haute précision, bilingue et accessible AA.' : 'Responsive precision, bilingual copy, and AA contrast.'}
                  </p>
                )}
                <div className={`${compact ? 'h-2 w-8' : 'h-6 w-24'} bg-[#1F4A3E] dark:bg-[#7EB8A6] rounded-xs`} />
              </div>
              <div className="col-span-6 grid grid-rows-2 gap-1.5">
                <div className="bg-[#1F4A3E]/12 dark:bg-[#7EB8A6]/15 border border-[#DDD5C7] dark:border-[#2E2A25] rounded-xs flex items-center justify-center">
                  <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                    Desktop 1440
                  </span>
                </div>
                <div className="bg-[#EFE9DE] dark:bg-[#25221E] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-xs flex items-center justify-center">
                  <span className={`font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                    Mobile 390
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step.screenKey === 'launch' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[16px]'}`}>
                {isFr ? 'Contrôle final' : 'Launch checklist'}
              </span>
              <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                {isFr ? 'En ligne' : 'Live'}
              </span>
            </div>
            <div className={`divide-y divide-[#DDD5C7]/70 dark:divide-[#2E2A25] border-y border-[#DDD5C7]/70 dark:border-[#2E2A25]`}>
              {(isFr
                ? ['SEO & Open Graph configurés', 'Performance & mobile vérifiés', 'SSL & domaine connectés', 'Code source et accès remis']
                : ['SEO & Open Graph configured', 'Speed & mobile verified', 'SSL & domain connected', 'Source code & access handed over']
              ).map((label) => (
                <div key={label} className={`flex items-center justify-between gap-2 ${compact ? 'py-1' : 'py-2'}`}>
                  <span className={`text-[#1B1917] dark:text-[#F3EFE6] truncate ${compact ? 'text-[7px]' : 'text-[12.5px]'}`}>
                    {label}
                  </span>
                  <Check className={`${compact ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'} text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0`} aria-hidden="true" />
                </div>
              ))}
            </div>
            {!compact && (
              <div className="flex items-center justify-between text-[11px] font-mono text-[#5A544B] dark:text-[#B3AB9C] tabular-nums">
                <span>HTTPS · AA</span>
                <span>{step.deliverable[locale]}</span>
              </div>
            )}
          </div>
        )}

        {step.screenKey === 'database' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[15px]'}`}>
                {isFr ? 'Modèle de données' : 'Data schema'}
              </span>
              <span className={`font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[7px]' : 'text-[10.5px]'}`}>
                {isFr ? 'Accès sécurisés' : 'Role-based'}
              </span>
            </div>
            <div className={`flex-1 grid grid-cols-3 items-center ${compact ? 'gap-1.5' : 'gap-3'}`}>
              {[
                { name: 'users', rows: ['id', 'role', 'email'] },
                { name: 'projects', rows: ['id', 'owner', 'status'] },
                { name: 'orders', rows: ['id', 'amount', 'paid'] },
              ].map((table) => (
                <div key={table.name} className="border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs overflow-hidden">
                  <div className={`bg-[#1F4A3E] dark:bg-[#7EB8A6] text-[#F6F2EA] dark:text-[#131210] font-mono ${compact ? 'px-1 py-0.5 text-[6.5px]' : 'px-2.5 py-1 text-[10.5px]'}`}>
                    {table.name}
                  </div>
                  <div className={`space-y-1 font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'p-1 text-[6px]' : 'p-2.5 text-[10.5px]'}`}>
                    {table.rows.map((r) => (
                      <div key={r} className="flex items-center justify-between border-b border-[#DDD5C7]/50 dark:border-[#2E2A25] pb-0.5 last:border-none">
                        <span>{r}</span>
                        {!compact && <span className="opacity-60">key</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step.screenKey === 'dashboard' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className={`grid grid-cols-3 ${compact ? 'gap-1.5' : 'gap-3'}`}>
              {[
                { label: isFr ? 'Utilisateurs' : 'Users', val: '1 240' },
                { label: isFr ? 'Disponibilité' : 'Uptime', val: '99,9%' },
                { label: isFr ? 'Revenus' : 'Revenue', val: '4,8k €' },
              ].map((stat) => (
                <div key={stat.label} className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'p-1.5' : 'p-2.5'}`}>
                  <div className={`text-[#5A544B] dark:text-[#B3AB9C] truncate ${compact ? 'text-[6.5px]' : 'text-[10.5px]'}`}>{stat.label}</div>
                  <div className={`font-serif tabular-nums text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[18px]'}`}>{stat.val}</div>
                </div>
              ))}
            </div>
            <div className={`flex-1 flex items-end gap-1.5 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs ${compact ? 'p-1.5' : 'p-3.5'}`}>
              {[38, 52, 46, 68, 61, 82, 74, 92].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-xs ${
                    i === 7 ? 'bg-[#1F4A3E] dark:bg-[#7EB8A6]' : 'bg-[#1F4A3E]/25 dark:bg-[#7EB8A6]/30'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {step.screenKey === 'ai-flow' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[15px]'}`}>
                {isFr ? 'Flux IA serveur' : 'Server AI pipeline'}
              </span>
              <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[6.5px]' : 'text-[10.5px]'}`}>
                API / JSON
              </span>
            </div>
            <div className={`flex-1 flex items-center justify-between ${compact ? 'gap-1' : 'gap-2.5'}`}>
              {[
                { title: isFr ? 'Entrée' : 'Input', body: isFr ? 'Prompt métier' : 'Task prompt' },
                { title: isFr ? 'Traitement' : 'Model', body: isFr ? 'Règles & contexte' : 'Rules & context' },
                { title: isFr ? 'Sortie' : 'Output', body: isFr ? 'Résultat structuré' : 'Structured output' },
              ].map((node, i) => (
                <div key={node.title} className="flex-1 flex flex-col items-stretch">
                  <div className={`border rounded-xs ${i === 1 ? 'border-[#1F4A3E] dark:border-[#7EB8A6] bg-[#1F4A3E]/8 dark:bg-[#7EB8A6]/12' : 'border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17]'} ${compact ? 'p-1.5' : 'p-3.5'}`}>
                    <div className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[6px]' : 'text-[10.5px]'}`}>0{i + 1}</div>
                    <div className={`font-medium text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[7.5px]' : 'text-[13px] mt-0.5'}`}>{node.title}</div>
                    {!compact && <div className="text-[11px] text-[#5A544B] dark:text-[#B3AB9C] mt-1">{node.body}</div>}
                  </div>
                </div>
              ))}
            </div>
            {!compact && (
              <div className="text-[11px] font-mono text-[#5A544B] dark:text-[#B3AB9C] border-t border-[#DDD5C7]/70 dark:border-[#2E2A25] pt-2">
                {isFr ? 'Clé API protégée côté serveur · Sortie validée' : 'API key kept server-side · Validated output'}
              </div>
            )}
          </div>
        )}

        {step.screenKey === 'maintenance' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[9px]' : 'text-[15px]'}`}>
                {isFr ? 'État technique' : 'Site health'}
              </span>
              <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[7px]' : 'text-[11px]'}`}>
                {isFr ? 'Vérifié' : 'Verified'}
              </span>
            </div>
            <div className={`grid grid-cols-2 flex-1 ${compact ? 'gap-1.5' : 'gap-3'}`}>
              {(isFr
                ? [
                    { k: 'SSL / HTTPS', v: 'Actif' },
                    { k: 'Sauvegarde', v: 'Quotidienne' },
                    { k: 'Paquets', v: 'À jour' },
                    { k: 'Temps réponse', v: '180 ms' },
                  ]
                : [
                    { k: 'SSL / HTTPS', v: 'Active' },
                    { k: 'Backup', v: 'Daily' },
                    { k: 'Dependencies', v: 'Updated' },
                    { k: 'Response time', v: '180 ms' },
                  ]
              ).map((item) => (
                <div key={item.k} className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs flex flex-col justify-between ${compact ? 'p-1.5' : 'p-3'}`}>
                  <span className={`text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[6.5px]' : 'text-[11px]'}`}>{item.k}</span>
                  <span className={`font-medium font-mono tabular-nums text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[8px]' : 'text-[14px]'}`}>{item.v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step.screenKey === 'funnel' && (
          <div className="h-full flex flex-col justify-center items-center gap-1.5">
            {[
              { w: 'w-full', label: isFr ? '01 · Accroche & promesse claire' : '01 · Hook & clear promise' },
              { w: 'w-[86%]', label: isFr ? '02 · Preuves & démonstration' : '02 · Proof & demonstration' },
              { w: 'w-[72%]', label: isFr ? '03 · Offre, prix & FAQ' : '03 · Offer, pricing & FAQ' },
              { w: 'w-[58%]', label: isFr ? '04 · Passage à l’action' : '04 · Checkout / CTA' },
            ].map((row, idx) => (
              <div
                key={row.label}
                className={`${row.w} rounded-xs border text-center transition-colors ${
                  idx === 3
                    ? 'bg-[#1F4A3E] dark:bg-[#7EB8A6] border-[#1F4A3E] dark:border-[#7EB8A6] text-[#F6F2EA] dark:text-[#131210]'
                    : 'bg-[#F6F2EA] dark:bg-[#1C1A17] border-[#DDD5C7] dark:border-[#2E2A25] text-[#1B1917] dark:text-[#F3EFE6]'
                } ${compact ? 'py-1 px-1 text-[6px]' : 'py-2.5 px-3 text-[12px] font-medium'}`}
              >
                {compact ? `0${idx + 1}` : row.label}
              </div>
            ))}
          </div>
        )}

        {step.screenKey === 'book' && (
          <div className="h-full grid grid-cols-12 items-stretch gap-3">
            <div className={`col-span-5 bg-[#1F4A3E] dark:bg-[#244A3F] text-[#F6F2EA] rounded-xs flex flex-col justify-between ${compact ? 'p-1.5' : 'p-4'}`}>
              <span className={`font-mono opacity-80 ${compact ? 'text-[6px]' : 'text-[10px]'}`}>PDF · 2026</span>
              <span className={`font-serif leading-tight ${compact ? 'text-[8px]' : 'text-[16px]'}`}>
                {isFr ? 'Guide ' : 'Digital '}
                <em className="italic">{isFr ? 'pratique' : 'guide'}</em>
              </span>
              <span className={`font-mono opacity-80 ${compact ? 'text-[6px]' : 'text-[10px]'}`}>Codecontenu</span>
            </div>
            <div className={`col-span-7 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs flex flex-col justify-between ${compact ? 'p-1.5' : 'p-4'}`}>
              <div className={`font-serif text-[#1B1917] dark:text-[#F3EFE6] ${compact ? 'text-[7.5px]' : 'text-[13px]'}`}>
                {isFr ? 'Sommaire éditorial' : 'Table of contents'}
              </div>
              <div className="space-y-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[6px]' : 'text-[10px]'}`}>0{i + 1}</span>
                    <div className="flex-1 h-1.5 bg-[#1B1917]/15 dark:bg-[#F3EFE6]/18 rounded-xs" />
                  </div>
                ))}
              </div>
              {!compact && (
                <div className="text-[10.5px] font-mono text-[#5A544B] dark:text-[#B3AB9C]">
                  {isFr ? 'Prêt pour Chariow' : 'Ready for Chariow'}
                </div>
              )}
            </div>
          </div>
        )}

        {step.screenKey === 'video' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex-1 flex items-center justify-center gap-3">
              {[0, 1, 2].map((frame) => (
                <div
                  key={frame}
                  className={`h-full max-h-[150px] aspect-[9/16] rounded-xs border flex flex-col justify-between ${
                    frame === 1
                      ? 'border-[#1F4A3E] dark:border-[#7EB8A6] bg-[#1F4A3E]/12 dark:bg-[#7EB8A6]/15'
                      : 'border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE] dark:bg-[#25221E]'
                  } ${compact ? 'p-1' : 'p-2'}`}
                >
                  <span className={`font-mono text-[#5A544B] dark:text-[#B3AB9C] ${compact ? 'text-[5.5px]' : 'text-[9px]'}`}>
                    9:16
                  </span>
                  <div className="h-1 w-full bg-[#1B1917]/20 dark:bg-[#F3EFE6]/20 rounded-xs" />
                </div>
              ))}
            </div>
            <div className={`border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#F6F2EA] dark:bg-[#1C1A17] rounded-xs flex items-center gap-1 ${compact ? 'p-1' : 'p-2'}`}>
              <div className={`w-1/4 ${compact ? 'h-1.5' : 'h-2.5'} bg-[#1F4A3E] dark:bg-[#7EB8A6] rounded-xs`} />
              <div className={`w-1/2 ${compact ? 'h-1.5' : 'h-2.5'} bg-[#1F4A3E]/35 dark:bg-[#7EB8A6]/40 rounded-xs`} />
              <div className={`w-1/4 ${compact ? 'h-1.5' : 'h-2.5'} bg-[#DDD5C7] dark:bg-[#3D3730] rounded-xs`} />
            </div>
          </div>
        )}

        {step.screenKey === 'coaching' && (
          <div className="h-full grid grid-cols-12 gap-2">
            <div className={`col-span-5 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#1F4A3E]/10 dark:bg-[#7EB8A6]/12 rounded-xs flex flex-col justify-between ${compact ? 'p-1.5' : 'p-3'}`}>
              <span className={`font-mono text-[#1F4A3E] dark:text-[#7EB8A6] ${compact ? 'text-[6px]' : 'text-[10px]'}`}>
                {isFr ? 'En direct · 60 min' : 'Live · 60 min'}
              </span>
              <div className={`space-y-1`}>
                <div className="h-1.5 w-full bg-[#1B1917]/15 dark:bg-[#F3EFE6]/20 rounded-xs" />
                <div className="h-1.5 w-2/3 bg-[#1B1917]/12 dark:bg-[#F3EFE6]/15 rounded-xs" />
              </div>
              {!compact && (
                <span className="text-[11px] font-medium text-[#1B1917] dark:text-[#F3EFE6]">
                  {isFr ? 'Partage d’écran' : 'Screen share'}
                </span>
              )}
            </div>
            <div className={`col-span-7 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#1B1917] dark:bg-[#0E0D0B] text-[#F3EFE6] rounded-xs font-mono flex flex-col justify-center gap-1.5 ${compact ? 'p-1.5 text-[6px]' : 'p-3.5 text-[11px]'}`}>
              <div className="text-[#7EB8A6]">&gt; prompt</div>
              <div className="opacity-80 truncate">{isFr ? 'Créer une page...' : 'Build a page...'}</div>
              <div className="h-px bg-[#2E2A25] my-0.5" />
              <div className="text-[#7EB8A6]">{isFr ? 'Résultat validé' : 'Preview ready'}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

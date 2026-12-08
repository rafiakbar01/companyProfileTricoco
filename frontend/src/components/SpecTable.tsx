import { useLang } from '../lib/i18n'
import { tr } from '../lib/utils'
import type { Spec } from '../types'

export default function SpecTable({ specs }: { specs: Spec[] }) {
  const { lang, t } = useLang()
  if (!specs.length) return null
  return (
    <div className="overflow-x-auto border border-line bg-surface-2">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="border-b border-line bg-surface-1">
          <tr>
            <th className="px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">{t('specs.parameter')}</th>
            <th className="px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">Value</th>
            <th className="px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-muted">Unit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {specs.map((s, i) => (
            <tr key={i} className="transition-colors hover:bg-surface-3">
              <td className="px-5 py-3.5 text-ivory">{tr(s.parameter, lang)}</td>
              <td className="px-5 py-3.5 font-mono text-[13px] font-medium tabular-nums text-gold-700">{s.value}</td>
              <td className="px-5 py-3.5 text-ivory-muted">{s.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

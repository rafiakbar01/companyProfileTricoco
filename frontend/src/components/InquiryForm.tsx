import { useState, type FormEvent } from 'react'
import { api, ApiError } from '../lib/api'
import { useLang } from '../lib/i18n'
import { tr } from '../lib/utils'
import { useFetch } from '../lib/useFetch'
import type { Product } from '../types'

export default function InquiryForm({ productId }: { productId?: number }) {
  const { t, lang } = useLang()
  const { data: products } = useFetch<Product[]>('/public/products')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string[]>>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    setState('sending')
    setErrors({})
    try {
      await api.post('/public/inquiries', { ...fd, product_id: fd.product_id ? Number(fd.product_id) : null })
      setState('ok')
      form.reset()
    } catch (err) {
      setErrors(err instanceof ApiError ? err.errors : {})
      setState('error')
    }
  }

  const field = (name: string, label: string, props: { type?: string; required?: boolean } = {}) => (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
        {label}
        {props.required && <span className="text-danger ml-0.5">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={props.type ?? 'text'}
        required={props.required}
        className={`input ${errors[name] ? 'border-danger focus:ring-danger/20' : ''}`}
      />
      {errors[name] && <p className="mt-1 text-xs text-danger">{errors[name][0]}</p>}
    </div>
  )

  if (state === 'ok') {
    return (
      <div className="flex flex-col items-center border border-line bg-surface-2 p-10 text-center">
        <div className="mb-5 flex h-12 w-12 items-center justify-center border border-success/40 text-lg text-success">
          ✓
        </div>
        <h3 className="mb-2 font-display text-xl font-semibold text-ivory">Terima Kasih!</h3>
        <p className="max-w-md text-sm text-ivory-muted">{t('form.success')}</p>
        <button
          onClick={() => setState('idle')}
          className="btn-secondary mt-6"
        >
          Kirim Pesan Lain
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 md:p-8 animate-fade-in" noValidate>
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ivory">{t('form.title')}</h2>
        <p className="mt-2 text-sm text-ivory-muted">Silakan lengkapi formulir di bawah ini untuk mengajukan penawaran atau informasi produk.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', t('form.name'), { required: true })}
        {field('company', t('form.company'))}
        {field('email', t('form.email'), { type: 'email', required: true })}
        {field('phone', t('form.phone'))}
        {field('country', t('form.country'))}
        <div>
          <label htmlFor="product_id" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
            {t('form.product')}
          </label>
          <select id="product_id" name="product_id" defaultValue={productId ?? ''} className="input">
            <option value="">{t('form.select')}</option>
            {products?.map((p) => (
              <option key={p.id} value={p.id}>
                {tr(p.name, lang)}
              </option>
            ))}
          </select>
        </div>
      </div>
      {field('quantity', t('form.quantity'))}
      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
          {t('form.message')} <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className={`input ${errors.message ? 'border-danger' : ''}`}
        />
        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message[0]}</p>}
      </div>

      {/* Honeypot anti-spam */}
      <input type="text" name="_hp" className="hidden" tabIndex={-1} autoComplete="off" />

      {state === 'error' && (
        <div className="border border-danger/40 bg-danger/10 p-4 text-xs font-medium text-red-300">
          Gagal mengirim formulir. Silakan periksa kembali data Anda.
        </div>
      )}

      <button
        type="submit"
        disabled={state === 'sending'}
        className="btn-primary w-full"
      >
        {state === 'sending' ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            {t('common.loading')}
          </span>
        ) : (
          t('cta.send')
        )}
      </button>
    </form>
  )
}

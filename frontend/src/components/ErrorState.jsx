import Button from './Button'

export default function ErrorState({ error, onRetry, className = '' }) {
  return (
    <div role="alert" className={`border border-border p-8 ${className}`}>
      <p className="font-display text-2xl">We could not load this.</p>
      <p className="mt-2 text-muted">{error?.message || 'Something went wrong.'}</p>
      {onRetry && <Button type="button" variant="outline" className="mt-6" onClick={onRetry}>Try again</Button>}
    </div>
  )
}

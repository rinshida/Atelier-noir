export default function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status">
      <span className="h-px w-24 animate-pulse bg-burgundy" />
      <span className="sr-only">Loading</span>
    </div>
  )
}

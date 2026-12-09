import RevealText from './RevealText'

export default function SectionHeading({ id, title, intro, as = 'h2', className = '' }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <RevealText as={as} id={id} className="h-section">{title}</RevealText>
      {intro && <p className="text-lead mt-6">{intro}</p>}
    </div>
  )
}

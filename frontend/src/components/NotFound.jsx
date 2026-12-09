import Button from './Button'

export default function NotFound({ message = 'This page does not exist, or has moved.' }) {
  return (
    <section className="container-x flex min-h-screen flex-col justify-center pt-24">
      <p className="font-display text-[clamp(6rem,20vw,16rem)] font-light leading-none text-burgundy">404</p>
      <h1 className="h-section mt-4">Nothing is built here.</h1>
      <p className="text-lead mt-4">{message}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/projects" variant="outline">View projects</Button>
      </div>
    </section>
  )
}

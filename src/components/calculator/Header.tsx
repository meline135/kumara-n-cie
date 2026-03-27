import logo from '../../assets/ logo.png'

export default function Header() {
  return (
    <header className="flex items-center justify-center space-x-4 py-2 md:py-4">
      <img src={logo} alt="Kumara Logo" className="h-12 md:h-14 object-contain" />
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
        Kumara <span className="text-primary">&</span> Cie
      </h1>
    </header>
  )
}

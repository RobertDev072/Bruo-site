// Dunne gradient-balk bovenaan die meegroeit met het scrollen.
// De breedte volgt de CSS-variabele --scroll (0 → 1), gezet in useMotion.
export default function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />
}

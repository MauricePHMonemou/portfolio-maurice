// Charge jsPDF et le générateur du CV seulement au clic, pour alléger l'ouverture du site.
export default async function downloadCV() {
  try {
    const { default: generateCV } = await import('./generateCV')
    await generateCV()
  } catch (error) {
    console.error('CV error:', error)
    window.alert('Le CV n\'a pas pu être téléchargé. Rechargez la page, puis réessayez.')
  }
}

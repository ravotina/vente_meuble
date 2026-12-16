"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="section page-section"><h1>Chargement indisponible</h1>
    <p>Impossible de charger les données pour le moment.</p>
    <button type="button" className="shop-button" onClick={reset}>Réessayer</button>
  </section>;
}

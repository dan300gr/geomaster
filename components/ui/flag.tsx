export function CountryFlag({ iso2, label, large = false }: { iso2: string; label: string; large?: boolean }) {
  return (
    <span
      className={`fi fi-${iso2.toLocaleLowerCase()} country-flag${large ? " country-flag--large" : ""}`}
      role="img"
      aria-label={`Bandera de ${label}`}
    />
  );
}

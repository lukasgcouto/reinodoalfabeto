export function ProductMockup() {
  return (
    <div className="product-scene">
      <img
        className="product-mockup-img"
        src="/mockup.webp"
        srcSet="/mockup-640.webp 640w, /mockup-900.webp 900w, /mockup.webp 1146w"
        sizes="(min-width: 640px) 546px, 86vw"
        alt="Material Alfabetização Sem Segredo, do Reino do Alfabeto, com uma página de atividade de sílabas"
        width={900}
        height={729}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Star } from "lucide-react";

const testimonialIndexes = [0, 1, 2, 3, 4];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const drag = useRef<{ pointerId: number; startX: number; scrollLeft: number } | null>(null);

  const syncActive = () => {
    const container = containerRef.current;
    if (!container) return;
    const left = container.getBoundingClientRect().left;
    let closest = 0;
    let distance = Infinity;
    container.querySelectorAll<HTMLElement>(".testimonial-card").forEach((card, index) => {
      const next = Math.abs(card.getBoundingClientRect().left - left);
      if (next < distance) { closest = index; distance = next; }
    });
    setActive(closest);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    syncActive();
    const observer = new ResizeObserver(syncActive);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const container = containerRef.current;
    const card = container?.querySelectorAll<HTMLElement>(".testimonial-card")[index];
    if (!container || !card) return;
    container.scrollTo({ left: container.scrollLeft + card.getBoundingClientRect().left - container.getBoundingClientRect().left });
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const container = event.currentTarget;
    drag.current = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: container.scrollLeft };
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;
    if (event.currentTarget.dataset['dragging'] !== "true") {
      if (Math.abs(current.startX - event.clientX) < 6) return;
      event.currentTarget.dataset['dragging'] = "true";
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = current.scrollLeft + current.startX - event.clientX;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset['dragging'];
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  return (
    <section className="mt-16" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="text-center text-3xl font-extrabold text-royal-deep md:text-4xl">Quem já aplicou, aprovou</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-ink">Veja o que dizem mães e professoras que trocaram atividades soltas pelo nosso método:</p>
      <div ref={containerRef} className="testimonials-window mt-4" role="region" aria-label="Depoimentos" tabIndex={0} onScroll={syncActive}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag}
        onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
        <div className="testimonials-track">
          <figure className="testimonial-card flex flex-col rounded-lg border-2 border-border bg-card p-6 shadow-card">
            <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-5 fill-sun text-sun-deep" aria-hidden="true" />)}
            </div>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“Eu já tinha baixado várias atividades soltas da internet, mas era tudo bagunçado e sem sequência, e meu filho odiava. Com esse material dividido por níveis, ele mesmo pede para fazer a folhinha do dia.”</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-display text-lg font-extrabold text-royal-deep">Camila R.</p>
              <p className="text-sm font-semibold text-muted-foreground">Mãe do Davi, 5 anos</p>
            </figcaption>
          </figure>
          <figure className="testimonial-card flex flex-col rounded-lg border-2 border-border bg-card p-6 shadow-card">
            <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-5 fill-sun text-sun-deep" aria-hidden="true" />)}
            </div>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“Uso em sala de aula com meus alunos com dificuldade. A progressão de letras para sons e sílabas faz total sentido pedagógico e me economiza horas de planejamento.”</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-display text-lg font-extrabold text-royal-deep">Profa. Mariana S.</p>
              <p className="text-sm font-semibold text-muted-foreground">Alfabetizadora</p>
            </figcaption>
          </figure>
          <figure className="testimonial-card flex flex-col rounded-lg border-2 border-border bg-card p-6 shadow-card">
            <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-5 fill-sun text-sun-deep" aria-hidden="true" />)}
            </div>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“Em três semanas fazendo 15 minutinhos depois do jantar, minha filha juntou as primeiras sílabas sozinha. Foi a melhor forma que encontrei de tirar ela do tablet sem briga.”</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-display text-lg font-extrabold text-royal-deep">Fernanda T.</p>
              <p className="text-sm font-semibold text-muted-foreground">Mãe da Alice, 6 anos</p>
            </figcaption>
          </figure>
          <figure className="testimonial-card flex flex-col rounded-lg border-2 border-border bg-card p-6 shadow-card">
            <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-5 fill-sun text-sun-deep" aria-hidden="true" />)}
            </div>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“Os outros materiais eram tão simples e sem graça que meu filho perdia o interesse rapidinho. Com esse, ele fica muito mais animado para fazer as atividades!”</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-display text-lg font-extrabold text-royal-deep">Juliana M.</p>
              <p className="text-sm font-semibold text-muted-foreground">Mãe do Pedro, 4 anos</p>
            </figcaption>
          </figure>
          <figure className="testimonial-card flex flex-col rounded-lg border-2 border-border bg-card p-6 shadow-card">
            <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-5 fill-sun text-sun-deep" aria-hidden="true" />)}
            </div>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“Achei que não ia conseguir ensinar por não ser professora, mas o material guia a gente passo a passo. Vale cada centavo, muito superior às apostilas de banca.”</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-display text-lg font-extrabold text-royal-deep">Patrícia L.</p>
              <p className="text-sm font-semibold text-muted-foreground">Mãe do Theo, 7 anos</p>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="flex justify-center gap-1" role="group" aria-label="Paginação dos depoimentos">
        {testimonialIndexes.map((index) => (
          <button key={index} type="button" className="flex size-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-royal"
            aria-label={`Ver depoimento ${index + 1}`} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)}>
            <span className={`size-2 rounded-full ${active === index ? "bg-royal" : "bg-royal/30"}`} aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}

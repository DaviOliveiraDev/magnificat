import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { comBase } from '../../utils/url';

/**
 * Camada 3D da abertura (o único canvas do site).
 * Fica por cima da imagem de reserva, renderizada em HTML, e só aparece quando há um quadro 3D útil.
 *
 * Ativação automática em desktop e celular quando há WebGL e o GLB carrega.
 * Fica só a imagem quando: sem WebGL, falha do GLB ou economia de dados ligada.
 *
 * Parâmetros de teste na URL (só afetam esta prévia):
 *   ?webgl=0        simula navegador sem WebGL
 *   ?glb=falha      aponta para um GLB inexistente
 *   ?atraso=4000    atrasa o carregamento do 3D em milissegundos (simula rede lenta)
 */

type Estado3D = 'carregando' | 'pronto' | 'falhou' | 'indisponivel';

const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
const atraso = Number(params.get('atraso') ?? 0) || 0;

const VisualizadorPeca = lazy(() =>
  new Promise((r) => setTimeout(r, atraso)).then(() => import('./VisualizadorPeca')),
);

function webgl() {
  if (params.get('webgl') === '0') return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

class Protecao extends Component<{ aoFalhar: () => void; children: ReactNode }, { erro: boolean }> {
  state = { erro: false };
  static getDerivedStateFromError() { return { erro: true }; }
  componentDidCatch() { this.props.aoFalhar(); }
  render() { return this.state.erro ? null : this.props.children; }
}

function anunciar(estado: Estado3D) {
  document.documentElement.dataset.peca3d = estado;
  window.dispatchEvent(new CustomEvent('magnificat:3d', { detail: { estado } }));
}

export default function AberturaPeca({ src, rotulo, idControles }: { src: string; rotulo: string; idControles: string }) {
  const raiz = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [controles, setControles] = useState<HTMLElement | null>(null);
  const [revelado, setRevelado] = useState(false);
  const [ambiente, setAmbiente] = useState({ fino: false, desktop: false, reduzido: false });

  useEffect(() => {
    setControles(document.getElementById(idControles));
    const mq = (q: string) => window.matchMedia(q).matches;
    setAmbiente({
      fino: mq('(pointer: fine)'),
      desktop: mq('(min-width: 768px)'),
      reduzido: mq('(prefers-reduced-motion: reduce)') || document.documentElement.classList.contains('movimento-reduzido'),
    });

    const economia = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!webgl() || economia) { anunciar('indisponivel'); return; }
    anunciar('carregando');
    if (atraso > 0 || window.scrollY > 30) {
      setAtivo(true);
      return;
    }

    let ativado = false;
    const ativar = () => {
      if (ativado) return;
      ativado = true;
      setAtivo(true);
      window.removeEventListener('scroll', aoRolar);
      if (ociosoId && 'cancelIdleCallback' in window) window.cancelIdleCallback(ociosoId);
      if (timerId) window.clearTimeout(timerId);
    };
    const aoRolar = () => { if (window.scrollY > 30) ativar(); };
    window.addEventListener('scroll', aoRolar, { passive: true });
    const ociosoId = 'requestIdleCallback' in window
      ? window.requestIdleCallback(ativar, { timeout: 1200 })
      : 0;
    const timerId = ociosoId ? 0 : window.setTimeout(ativar, 900);

    const aoRevelar = () => setRevelado(true);
    if (document.documentElement.dataset.revelado) setRevelado(true);
    window.addEventListener('magnificat:revelado', aoRevelar);
    return () => {
      ativado = true;
      window.removeEventListener('scroll', aoRolar);
      if (ociosoId && 'cancelIdleCallback' in window) window.cancelIdleCallback(ociosoId);
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener('magnificat:revelado', aoRevelar);
    };
  }, [idControles]);

  useEffect(() => {
    const peca = raiz.current?.closest<HTMLElement>('[data-peca]');
    if (peca) peca.dataset.estado = pronto ? '3d' : 'imagem';
  }, [pronto]);

  const falhar = () => { setAtivo(false); setPronto(false); anunciar('falhou'); };
  const origem = params.get('glb') === 'falha' ? comBase('/modelos/nao-existe.glb') : src;

  return (
    <div ref={raiz} className="abertura-3d">
      {ativo && (
        <Protecao aoFalhar={() => falhar()}>
        <Suspense fallback={null}>
          <VisualizadorPeca
            src={origem}
            rotulo={rotulo}
            seguirCursor={ambiente.fino && ambiente.desktop && !ambiente.reduzido}
            arrastar
            controles
            alvoControles={controles}
            dica={ambiente.fino && ambiente.desktop && !ambiente.reduzido}
            aproximar={revelado && ambiente.desktop && !ambiente.reduzido}
            aoFicarPronto={() => { setPronto(true); anunciar('pronto'); }}
            aoFalhar={falhar}
          />
        </Suspense>
        </Protecao>
      )}
    </div>
  );
}

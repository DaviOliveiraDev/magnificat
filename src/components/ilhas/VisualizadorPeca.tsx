import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import type { Group } from 'three';

// Limites da peça de abertura (brief, seção 6): ±12° na horizontal, ±8° na vertical.
const LIMITE_Y = (12 * Math.PI) / 180;
const LIMITE_X = (8 * Math.PI) / 180;
const PASSO = (6 * Math.PI) / 180;
const REPOUSO_MS = 1500;

type Alvo = { x: number; y: number };
const limitar = (v: number, m: number) => Math.max(-m, Math.min(m, v));

// Câmera e escala compartilhadas: a imagem estática da abertura é um render
// exatamente deste enquadramento, para a troca imagem → 3D não ser percebida.
export const CAMERA = { fov: 30, position: [0, 0, 4.1] as [number, number, number], near: 0.1, far: 20 };

function Modelo({
  src, alvo, raio, invertido, aoPrimeiroQuadro,
}: {
  src: string; alvo: React.RefObject<Alvo>; raio: number; invertido: boolean; aoPrimeiroQuadro?: () => void;
}) {
  // Sem Draco (evita buscar o decodificador numa CDN); Meshopt vem embutido.
  const { scene } = useGLTF(src, false, true);
  const grupo = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const desenhou = useRef(false);

  useFrame((_, dt) => {
    const g = grupo.current;
    if (!g) return;
    if (!desenhou.current) {
      desenhou.current = true;
      // avisa depois que este quadro for pintado
      requestAnimationFrame(() => aoPrimeiroQuadro?.());
    }
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 8);
    g.rotation.x += (alvo.current.x - g.rotation.x) * k;
    g.rotation.y += (alvo.current.y - g.rotation.y) * k;
    const parado = Math.abs(alvo.current.x - g.rotation.x) < 1e-4 && Math.abs(alvo.current.y - g.rotation.y) < 1e-4;
    if (!parado) invalidate();
  });

  return (
    <group ref={grupo}>
      <primitive object={scene} scale={1 / raio} rotation={[0, invertido ? Math.PI : 0, 0]} />
    </group>
  );
}

// Aproximação breve: a câmera sai do enquadramento registrado com a foto (z = 4,1)
// e chega a 3,85 em 1,3 s. Roda uma vez, quando `ativa` passa a ser verdadeiro.
function Aproximacao({ ativa }: { ativa: boolean }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const inicio = useRef<number | null>(null);
  const feita = useRef(false);
  useEffect(() => { if (ativa && !feita.current) invalidate(); }, [ativa, invalidate]);
  useFrame((st) => {
    if (!ativa || feita.current) return;
    if (inicio.current === null) inicio.current = st.clock.getElapsedTime();
    const t = Math.min(1, (st.clock.getElapsedTime() - inicio.current) / 1.3);
    const e = 1 - Math.pow(1 - t, 3);
    camera.position.z = CAMERA.position[2] + (3.85 - CAMERA.position[2]) * e;
    camera.updateProjectionMatrix();
    if (t < 1) invalidate(); else feita.current = true;
  });
  return null;
}

class LimiteDeErro extends Component<{ aoFalhar?: () => void; children: ReactNode }, { erro: boolean }> {
  state = { erro: false };
  static getDerivedStateFromError() { return { erro: true }; }
  componentDidCatch() { this.props.aoFalhar?.(); }
  render() { return this.state.erro ? null : this.props.children; }
}

export function webglDisponivel() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

export interface PropsVisualizador {
  src: string;
  raio?: number;
  rotulo?: string;
  /** inclina a peça seguindo o cursor (desligado com movimento reduzido) */
  seguirCursor?: boolean;
  /** permite girar arrastando (toque ou mouse) */
  arrastar?: boolean;
  /** mostra a barra de botões */
  controles?: boolean;
  /** mostra "Mova o cursor sobre a peça" até a primeira interação */
  dica?: boolean;
  /** mostra o botão "Fechar" na barra e chama esta função */
  aoFechar?: () => void;
  aoFicarPronto?: () => void;
  aoFalhar?: () => void;
  /** mantém o buffer para capturar a imagem (só para gerar o render estático) */
  capturavel?: boolean;
  /** botão de teste para virar 180° */
  botaoVirar?: boolean;
  /** foca o palco ao montar (modo 3D aberto por botão) */
  focarAoMontar?: boolean;
  /** renderiza a barra de botões neste elemento (fora do palco) */
  alvoControles?: HTMLElement | null;
  /** aproximação breve da câmera depois do primeiro quadro */
  aproximar?: boolean;
}

export default function VisualizadorPeca({
  src,
  raio = 0.952,
  rotulo = 'Peça em 3D',
  seguirCursor = true,
  arrastar = false,
  controles = true,
  dica = true,
  aoFechar,
  aoFicarPronto,
  aoFalhar,
  capturavel = false,
  botaoVirar = false,
  focarAoMontar = false,
  alvoControles,
  aproximar = false,
}: PropsVisualizador) {
  const alvo = useRef<Alvo>({ x: 0, y: 0 });
  const timer = useRef<number | undefined>(undefined);
  const invalidar = useRef<() => void>(() => {});
  const arraste = useRef<{ id: number; x: number; y: number; alvo: Alvo } | null>(null);
  const palco = useRef<HTMLDivElement>(null);
  const [pronto, setPronto] = useState(false);
  const [interagiu, setInteragiu] = useState(false);
  const [invertido, setInvertido] = useState(false);
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const classe = document.documentElement.classList.contains('movimento-reduzido');
    setReduzido(mq.matches || classe);
    const f = () => setReduzido(mq.matches || classe);
    mq.addEventListener('change', f);
    if (focarAoMontar) palco.current?.focus({ preventScroll: true });
    return () => { mq.removeEventListener('change', f); window.clearTimeout(timer.current); };
  }, [focarAoMontar]);

  const mover = (x: number, y: number) => {
    alvo.current = { x: limitar(x, LIMITE_X), y: limitar(y, LIMITE_Y) };
    invalidar.current();
  };
  const agendarRepouso = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => mover(0, 0), REPOUSO_MS);
  };
  const marcarInteracao = () => { if (!interagiu) setInteragiu(true); };

  const cursorAtivo = seguirCursor && !reduzido;

  const aoMoverPonteiro = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = arraste.current;
    if (a && a.id === e.pointerId) {
      const r = e.currentTarget.getBoundingClientRect();
      const dx = (e.clientX - a.x) / r.width;
      const dy = e.pointerType === 'mouse' ? (e.clientY - a.y) / r.height : 0;
      mover(a.alvo.x + dy * LIMITE_X * 2, a.alvo.y + dx * LIMITE_Y * 2);
      marcarInteracao();
      return;
    }
    if (!cursorAtivo || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 2 - 1;
    const py = ((e.clientY - r.top) / r.height) * 2 - 1;
    mover(py * LIMITE_X, px * LIMITE_Y);
    marcarInteracao();
    agendarRepouso();
  };

  const aoPressionar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrastar) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    arraste.current = { id: e.pointerId, x: e.clientX, y: e.clientY, alvo: { ...alvo.current } };
  };
  const aoSoltar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (arraste.current?.id === e.pointerId) arraste.current = null;
  };

  const aoTeclar = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const { x, y } = alvo.current;
    const mapa: Record<string, () => void> = {
      ArrowLeft: () => mover(x, y - PASSO),
      ArrowRight: () => mover(x, y + PASSO),
      ArrowUp: () => mover(x - PASSO, y),
      ArrowDown: () => mover(x + PASSO, y),
      Home: () => mover(0, 0),
      Escape: () => aoFechar?.(),
    };
    if (mapa[e.key]) { e.preventDefault(); mapa[e.key](); marcarInteracao(); }
  };

  const barra = (
        <div className="vp-controles" role="group" aria-label="Controles da peça em 3D">
          <button type="button" onClick={() => { mover(alvo.current.x, alvo.current.y - PASSO); marcarInteracao(); }}>↺ Girar à esquerda</button>
          <button type="button" onClick={() => { mover(alvo.current.x, alvo.current.y + PASSO); marcarInteracao(); }}>Girar à direita ↻</button>
          <button type="button" onClick={() => mover(0, 0)}>Voltar à frente</button>
          {botaoVirar && <button type="button" onClick={() => { setInvertido((v) => !v); invalidar.current(); }}>Virar 180° (teste)</button>}
          {aoFechar && <button type="button" onClick={aoFechar}>Fechar</button>}
        </div>
  );

  return (
    <div className="vp" data-pronto={pronto}>
      <div
        ref={palco}
        className="vp-palco"
        tabIndex={0}
        role="img"
        aria-label={`${rotulo}. Use as setas para girar e Home para voltar à frente.`}
        data-arrastar={arrastar}
        onPointerMove={aoMoverPonteiro}
        onPointerDown={aoPressionar}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onPointerLeave={() => { if (cursorAtivo && !arraste.current) mover(0, 0); }}
        onKeyDown={aoTeclar}
      >
        <LimiteDeErro aoFalhar={aoFalhar}>
          <Canvas
            frameloop="demand"
            flat
            dpr={[1, 1.5]}
            // não remedir na rolagem: getBoundingClientRect inclui transformações CSS (o mergulho
            // escala a cena até 12×) e o buffer cresceria junto; o tamanho real só muda no resize
            resize={{ scroll: false }}
            camera={CAMERA}
            gl={{ alpha: true, antialias: true, stencil: false, preserveDrawingBuffer: capturavel }}
            onCreated={(s) => { invalidar.current = s.invalidate; }}
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[-3, 1.5, 3]} intensity={1.6} />
            <Suspense fallback={null}>
              <Modelo
                src={src}
                alvo={alvo}
                raio={raio}
                invertido={invertido}
                aoPrimeiroQuadro={() => { setPronto(true); aoFicarPronto?.(); }}
              />
            </Suspense>
            <Aproximacao ativa={aproximar && pronto} />
          </Canvas>
        </LimiteDeErro>
      </div>
      {controles && pronto && (alvoControles ? createPortal(barra, alvoControles) : barra)}
      {dica && cursorAtivo && pronto && !interagiu && <p className="vp-dica">Mova o cursor sobre a peça</p>}
    </div>
  );
}

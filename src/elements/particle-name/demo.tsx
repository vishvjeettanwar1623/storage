import ParticleName from './ParticleName';

export function ParticleNameDemo() {
  return (
    <div className="h-full w-full overflow-hidden">
      <ParticleName initialName="Liquid" count={2000} />
    </div>
  );
}

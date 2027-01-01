import { LiveBlockThumbnail } from './LiveBlockThumbnail';

interface CardThumbnailProps {
  id: string;
}

export function CardThumbnail({ id }: CardThumbnailProps) {
  return <LiveBlockThumbnail id={id} />;
}

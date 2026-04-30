import { LucideIcon } from 'lucide-react';

interface CardProps {
  icon?: LucideIcon;
  iconEmoji?: string;
  title: string;
  description: string;
  href?: string;
}

export default function Card({ icon: Icon, iconEmoji, title, description, href }: CardProps) {
  const cardContent = (
    <>
      {Icon && (
        <div className="card-icon">
          <Icon style={{ width: '1.2em', height: '1.2em' }} />
        </div>
      )}
      {iconEmoji && (
        <div className="card-icon">
          {iconEmoji}
        </div>
      )}
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
    </>
  );

  if (href) {
    return (
      <a href={href} className="card" style={{ display: 'block' }}>
        {cardContent}
      </a>
    );
  }

  return (
    <div className="card">
      {cardContent}
    </div>
  );
}

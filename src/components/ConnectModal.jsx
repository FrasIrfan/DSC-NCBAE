import { useEffect } from 'react';
import { LinkedInIcon, InstagramIcon } from './SocialIcons.jsx';

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/gdsc-ncba-e/',
    label: 'Follow us on LinkedIn',
    Icon: LinkedInIcon,
    className: 'connect-modal__link--linkedin',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ncbaedsc?igsh=MXhtZ3hnbzR4NmtqMQ==',
    label: 'Follow us on Instagram',
    Icon: InstagramIcon,
    className: 'connect-modal__link--instagram',
  },
];

export default function ConnectModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="connect-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      <button
        type="button"
        className="connect-modal__backdrop"
        aria-label="Close connect modal"
        onClick={onClose}
      />

      <div className="connect-modal__panel">
        <button
          type="button"
          className="connect-modal__close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="connect-modal__brand">
          <img src="/assets/images/brand/dsc-logo.webp" alt="" />
        </div>

        <p className="connect-modal__eyebrow">Stay in the loop</p>
        <h2 id="connect-modal-title" className="connect-modal__title">
          Connect with us
        </h2>
        <p className="connect-modal__subtitle">
          Follow DSC NCBAE on social media for workshops, events, and community updates.
        </p>

        <div className="connect-modal__links">
          {SOCIALS.map(({ name, href, label, Icon, className }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`connect-modal__link ${className}`}
              aria-label={label}
            >
              <span className="connect-modal__icon">
                <Icon />
              </span>
              <span className="connect-modal__link-text">
                <strong>{name}</strong>
                <span>{label}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

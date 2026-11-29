import { formatPhone, isMobilePhone, toTelLink, toWhatsAppLink } from '../utils/phone.js';
import { ChatIcon, PhoneIcon } from './Icons.jsx';

/**
 * Um telefone: número escrito + ícone de ligar.
 * Se for celular (e o cadastro não disser whatsapp: false), mostra também o ícone do WhatsApp.
 */
export function PhoneItem({ phone, name, whatsAppMessage, allowWhatsApp = true }) {
  const formatted = formatPhone(phone);
  const whatsApp = allowWhatsApp && isMobilePhone(phone) ? toWhatsAppLink(phone, whatsAppMessage) : null;
  const tel = toTelLink(phone);

  return (
    <li className="phone-item">
      <div className="phone-item__number">
        <span className="phone-item__type">{isMobilePhone(phone) ? 'Celular' : 'Telefone fixo'}</span>
        <span className="phone-item__digits">{formatted}</span>
      </div>
      <div className="phone-item__actions">
        {whatsApp && (
          <a
            className="icon-button icon-button--whatsapp"
            href={whatsApp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir conversa no WhatsApp com ${name}, ${formatted} (abre em nova aba)`}
            title="Conversar no WhatsApp"
          >
            <ChatIcon width="26" height="26" />
          </a>
        )}
        {tel && (
          <a
            className="icon-button icon-button--call"
            href={tel}
            aria-label={`Ligar para ${name}, ${formatted}`}
            title="Ligar"
          >
            <PhoneIcon width="24" height="24" />
          </a>
        )}
      </div>
    </li>
  );
}

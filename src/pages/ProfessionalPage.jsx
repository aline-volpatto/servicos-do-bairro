import { useParams } from 'react-router-dom';
import { professionals } from '../data/index.js';
import { findById } from '../utils/professionals.js';
import { formatPhone, isMobilePhone, toTelLink, toWhatsAppLink } from '../utils/phone.js';
import { SITE } from '../config.js';
import { Avatar } from '../components/Avatar.jsx';
import { BackLink } from '../components/Layout.jsx';
import { ChatIcon, PhoneIcon } from '../components/Icons.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { NotFound } from './NotFound.jsx';

export function ProfessionalPage() {
  const { id } = useParams();
  const professional = findById(professionals, id);
  useDocumentTitle(professional?.nome ?? 'Profissional não encontrado');

  if (!professional) return <NotFound message="Esse profissional não foi encontrado." />;

  const phone = formatPhone(professional.telefone);
  const whatsApp = isMobilePhone(professional.telefone)
    ? toWhatsAppLink(professional.telefone, SITE.mensagemWhatsApp)
    : null;
  const tel = toTelLink(professional.telefone);

  return (
    <>
      <BackLink to={`/categoria/${professional.categoriaSlug}`}>{professional.categoria}</BackLink>
      <article className="profile">
        <Avatar name={professional.nome} size="large" />
        <h1 className="profile__name">{professional.nome}</h1>
        <p className="profile__category">{professional.categoria}</p>

        <dl className="profile__details">
          <div className="profile__row">
            <dt>Telefone</dt>
            <dd className="profile__phone">{phone}</dd>
          </div>
        </dl>

        <div className="profile__actions">
          {whatsApp && (
            <a
              className="button button--whatsapp"
              href={whatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChatIcon /> Conversar no WhatsApp
              <span className="sr-only"> com {professional.nome} (abre em nova aba)</span>
            </a>
          )}
          {tel && (
            <a className="button button--secondary" href={tel}>
              <PhoneIcon /> Ligar
              <span className="sr-only"> para {professional.nome}</span>
            </a>
          )}
        </div>
      </article>
    </>
  );
}

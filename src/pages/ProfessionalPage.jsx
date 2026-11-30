import { useParams } from 'react-router-dom';
import { professionals } from '../data/index.js';
import { categoryNames, findById } from '../utils/professionals.js';
import { SITE } from '../config.js';
import { Avatar } from '../components/Avatar.jsx';
import { BackLink } from '../components/Layout.jsx';
import { PhoneItem } from '../components/PhoneItem.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { notFoundMeta, professionalMeta } from '../utils/seo.js';
import { NotFound } from './NotFound.jsx';

export function ProfessionalPage() {
  const { id } = useParams();
  const professional = findById(professionals, id);
  useDocumentTitle(professional ? professionalMeta(professional).title : notFoundMeta().title);

  if (!professional) return <NotFound message="Esse profissional não foi encontrado." />;

  const [mainCategory] = professional.categorias;
  return (
    <>
      <BackLink to={`/categoria/${mainCategory.slug}`}>{mainCategory.nome}</BackLink>
      <article className="profile">
        <Avatar name={professional.nome} size="large" />
        <h1 className="profile__name">{professional.nome}</h1>
        <p className="profile__category">{categoryNames(professional)}</p>
        {professional.descricao && <p className="profile__description">{professional.descricao}</p>}

        <h2 className="profile__section-title">{professional.telefones.length > 1 ? 'Telefones' : 'Telefone'}</h2>
        <ul className="phone-list">
          {professional.telefones.map((phone) => (
            <PhoneItem
              key={phone}
              phone={phone}
              name={professional.nome}
              whatsAppMessage={SITE.mensagemWhatsApp}
              allowWhatsApp={professional.temWhatsApp}
            />
          ))}
        </ul>
      </article>
    </>
  );
}

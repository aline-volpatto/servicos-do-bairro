import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App.jsx';
import { professionals } from './data/index.js';

const idOf = (nome) => professionals.find((p) => p.nome === nome).id;

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Página inicial', () => {
  it('mostra o logo (em texto real) como título, a busca e as categorias em ordem alfabética', () => {
    renderAt('/');
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent(/Parque Residencial\s*Bosque da Mata/i);
    expect(h1).toHaveTextContent('Lista de produtos e serviços');
    expect(screen.getByRole('searchbox', { name: /buscar serviço/i })).toBeInTheDocument();

    const section = screen.getByRole('region', { name: 'Categorias' });
    const names = within(section)
      .getAllByRole('link')
      .map((a) => a.querySelector('.row__title').textContent);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'pt-BR')));
    expect(names[0]).toBe('Acupuntura');
  });

  it('separa as categorias por letra inicial', () => {
    renderAt('/');
    const letraA = screen.getByRole('region', { name: 'A' });
    expect(within(letraA).getByRole('link', { name: /Acupuntura/ })).toBeInTheDocument();
    expect(within(letraA).queryByRole('link', { name: /Banho e Tosa/ })).not.toBeInTheDocument();
  });

  it('alterna entre tema claro e escuro e lembra a escolha', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', { name: /tema escuro/i }));
    expect(document.documentElement.dataset.theme).toBe('escuro');
    expect(localStorage.getItem('tema')).toBe('escuro');
    await userEvent.click(screen.getByRole('button', { name: /tema claro/i }));
    expect(document.documentElement.dataset.theme).toBe('claro');
  });

  it('busca filtra profissionais e esconde as categorias', async () => {
    renderAt('/');
    await userEvent.type(screen.getByRole('searchbox'), 'toldomar');
    expect(screen.getByRole('heading', { name: /1 resultado/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Toldomar/ })).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Categorias' })).not.toBeInTheDocument();
  });

  it('busca pela marca revendida', async () => {
    renderAt('/?q=mary kay');
    expect(screen.getByRole('link', { name: /Patricia/ })).toBeInTheDocument();
  });

  it('mostra erro de validação para caracteres inválidos', async () => {
    renderAt('/');
    const input = screen.getByRole('searchbox');
    await userEvent.type(input, '<script>');
    expect(screen.getByText(/apenas letras/)).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('valida também o termo que chega pela URL', () => {
    renderAt('/?q=%3Cscript%3E');
    expect(screen.getByText(/apenas letras/)).toBeInTheDocument();
    expect(document.querySelector('script')).toBeNull();
  });

  it('avisa quando o termo da URL passa do limite', () => {
    renderAt(`/?q=${'a'.repeat(60)}`);
    expect(screen.getByText(/no máximo/)).toBeInTheDocument();
  });

  it('mostra estado vazio quando nada é encontrado', () => {
    renderAt('/?q=astronauta');
    expect(screen.getByText(/Nenhum profissional encontrado/)).toBeInTheDocument();
  });

  it('o campo respeita o limite de caracteres', () => {
    renderAt('/');
    expect(screen.getByRole('searchbox')).toHaveAttribute('maxLength', '50');
  });
});

describe('Página de categoria', () => {
  it('lista os profissionais da categoria', () => {
    renderAt('/categoria/serralheria');
    expect(screen.getByRole('heading', { level: 1, name: 'Serralheria' })).toBeInTheDocument();
    const list = within(screen.getByRole('main')).getByRole('list');
    expect(within(list).getByRole('link', { name: /Toldomar/ })).toBeInTheDocument();
    expect(within(list).getByRole('link', { name: /Dirlei/ })).toBeInTheDocument();
  });

  it('quem tem duas categorias aparece nas duas', () => {
    renderAt('/categoria/toldos');
    expect(screen.getByRole('link', { name: /Toldomar/ })).toBeInTheDocument();
  });

  it('categoria inexistente mostra aviso', () => {
    renderAt('/categoria/nao-existe');
    expect(screen.getByText(/categoria não existe/)).toBeInTheDocument();
  });
});

describe('Página do profissional', () => {
  it('celular: número escrito + ícone do WhatsApp (conversa direta) + ícone de ligar', () => {
    renderAt(`/profissional/${idOf('Toldomar')}`);
    expect(screen.getByRole('heading', { level: 1, name: 'Toldomar' })).toBeInTheDocument();
    expect(screen.getByText('(48) 99620-5637')).toBeInTheDocument();

    const wa = screen.getByRole('link', { name: /WhatsApp com Toldomar/ });
    expect(wa.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/5548996205637\?text=/);
    expect(wa).toHaveAttribute('target', '_blank');
    expect(wa).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByRole('link', { name: /Ligar para Toldomar/ })).toHaveAttribute('href', 'tel:+5548996205637');
  });

  it('telefone fixo: só o ícone de ligar, sem WhatsApp', () => {
    renderAt(`/profissional/${idOf('Aroma Lavanderia')}`);
    expect(screen.getByText('(48) 3263-0914')).toBeInTheDocument();
    expect(screen.getByText('Telefone fixo')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /WhatsApp/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ligar para Aroma Lavanderia/ })).toHaveAttribute(
      'href',
      'tel:+554832630914',
    );
  });

  it('vários telefones: um par de ícones para cada número', () => {
    renderAt(`/profissional/${idOf('RS Veículos')}`);
    expect(screen.getByRole('heading', { name: 'Telefones' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /WhatsApp/ })).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: /Ligar/ })).toHaveLength(2);
  });

  it('celular antigo sem o 9 é corrigido no link', () => {
    renderAt(`/profissional/${idOf('Social Pet Agropecuária')}`);
    expect(screen.getByText('(47) 99733-3240')).toBeInTheDocument();
  });

  it('id inexistente mostra aviso', () => {
    renderAt('/profissional/999999');
    expect(screen.getByText(/não foi encontrado/)).toBeInTheDocument();
  });

  it('clicar no card abre o perfil', async () => {
    renderAt('/categoria/serralheria');
    await userEvent.click(screen.getByRole('link', { name: /Dirlei/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Dirlei' })).toBeInTheDocument();
  });
});

it('a Aline aparece como desenvolvedora de software, com WhatsApp', () => {
  renderAt(`/profissional/${idOf('Aline Volpatto')}`);
  expect(screen.getByRole('heading', { level: 1, name: 'Aline Volpatto' })).toBeInTheDocument();
  expect(document.querySelector('.profile__category')).toHaveTextContent('Desenvolvimento de Software');
  expect(screen.getByText('Automações, integrações e sistemas')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /WhatsApp com Aline Volpatto/ }).getAttribute('href')).toMatch(
    /^https:\/\/wa\.me\/5551980480309/,
  );
});

it('rota desconhecida mostra 404', () => {
  renderAt('/qualquer-coisa');
  expect(screen.getByText(/Página não encontrada/)).toBeInTheDocument();
});

it('não perde letras quando a pessoa digita muito rápido', async () => {
  const { fireEvent } = await import('@testing-library/react');
  renderAt('/');
  const input = screen.getByRole('searchbox');
  // várias mudanças seguidas, sem esperar a URL atualizar entre elas
  ['e', 'el', 'ele', 'elet', 'eletr', 'eletri', 'eletric'].forEach((value) => {
    fireEvent.change(input, { target: { value } });
  });
  expect(input).toHaveValue('eletric');
});

it('rodapé mostra o crédito, os contatos da desenvolvedora e o copyright', () => {
  renderAt('/');
  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByText(/Desenvolvido por/)).toBeInTheDocument();
  const links = within(footer).getByRole('list', { name: /Contatos de Aline Volpatto/ });
  for (const name of [/Portfólio/, /LinkedIn/, /GitHub/]) {
    const link = within(links).getByRole('link', { name });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.getAttribute('href')).toMatch(/^https:\/\//);
  }
  expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Aline Volpatto`);
});

it('busca "pães" encontra a padaria, sem mostrar as palavras-chave na tela', () => {
  renderAt('/?q=pães');
  expect(screen.getByRole('link', { name: /Padaria do Bosque/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Padaria do Bosque/ })).not.toHaveTextContent(/pão|confeitaria/i);
});

it('busca por sinônimo da categoria: "dentista"', () => {
  renderAt('/?q=dentista');
  expect(screen.getByRole('heading', { name: /4 resultados/ })).toBeInTheDocument();
});

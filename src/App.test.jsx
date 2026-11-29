import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App.jsx';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Página inicial', () => {
  it('mostra o logo como título, a busca e as categorias em ordem alfabética', () => {
    renderAt('/');
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(within(h1).getByRole('img', { name: /Bosque da Mata/ })).toBeInTheDocument();
    expect(h1).toHaveTextContent('Lista de produtos e serviços');
    expect(screen.getByRole('searchbox', { name: /buscar serviço/i })).toBeInTheDocument();

    const section = screen.getByRole('region', { name: 'Categorias' });
    const names = within(within(section).getByRole('list'))
      .getAllByRole('link')
      .map((a) => a.textContent.replace(/\d+ profissiona(l|is)$/, '').slice(1));
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'pt-BR')));
    expect(names[0]).toBe('Aulas particulares');
  });

  it('alterna entre tema claro e escuro e lembra a escolha', async () => {
    renderAt('/');
    const toggle = screen.getByRole('button', { name: /tema escuro/i });
    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('escuro');
    expect(localStorage.getItem('tema')).toBe('escuro');
    await userEvent.click(screen.getByRole('button', { name: /tema claro/i }));
    expect(document.documentElement.dataset.theme).toBe('claro');
  });

  it('busca filtra profissionais e esconde as categorias', async () => {
    renderAt('/');
    await userEvent.type(screen.getByRole('searchbox'), 'eletric');
    expect(screen.getByRole('heading', { name: /2 resultados/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Carlos Souza/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Categorias' })).not.toBeInTheDocument();
  });

  it('mostra erro de validação para caracteres inválidos', async () => {
    renderAt('/');
    const input = screen.getByRole('searchbox');
    await userEvent.type(input, '<script>');
    expect(screen.getByText(/apenas letras/)).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('mostra estado vazio quando nada é encontrado', async () => {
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
    renderAt('/categoria/diarista');
    expect(screen.getByRole('heading', { level: 1, name: 'Diarista' })).toBeInTheDocument();
    const list = screen.getByRole('list');
    expect(within(list).getByRole('link', { name: /Maria Lima/ })).toBeInTheDocument();
    expect(within(list).getByRole('link', { name: /Bruna Oliveira/ })).toBeInTheDocument();
    expect(within(list).getAllByRole('link')).toHaveLength(2);
  });
  it('categoria inexistente mostra aviso', () => {
    renderAt('/categoria/nao-existe');
    expect(screen.getByText(/categoria não existe/)).toBeInTheDocument();
  });
});

describe('Página do profissional', () => {
  it('mostra nome, telefone escrito e link do WhatsApp seguro', () => {
    renderAt('/profissional/1');
    expect(screen.getByRole('heading', { level: 1, name: 'Carlos Souza' })).toBeInTheDocument();
    expect(screen.getByText('(48) 99999-1234')).toBeInTheDocument();
    const wa = screen.getByRole('link', { name: /WhatsApp/ });
    expect(wa.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/5548999991234\?text=/);
    expect(wa).toHaveAttribute('target', '_blank');
    expect(wa).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByRole('link', { name: /Ligar/ })).toHaveAttribute('href', 'tel:+5548999991234');
  });

  it('telefone fixo não mostra botão de WhatsApp', () => {
    renderAt('/profissional/10');
    expect(screen.getByText('(48) 3265-0123')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /WhatsApp/ })).not.toBeInTheDocument();
  });

  it('id inexistente mostra aviso', () => {
    renderAt('/profissional/999');
    expect(screen.getByText(/não foi encontrado/)).toBeInTheDocument();
  });

  it('clicar no card abre o perfil', async () => {
    renderAt('/categoria/eletricista');
    await userEvent.click(screen.getByRole('link', { name: /João Pereira/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'João Pereira' })).toBeInTheDocument();
  });
});

it('rota desconhecida mostra 404', () => {
  renderAt('/qualquer-coisa');
  expect(screen.getByText(/Página não encontrada/)).toBeInTheDocument();
});

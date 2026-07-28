import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('Organo', () => {
  it('adiciona uma pessoa à equipe selecionada', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Nome'), 'Diego Alves');
    await user.type(screen.getByLabelText('Função'), 'SRE');
    await user.selectOptions(screen.getByLabelText('Equipe'), 'Cloud & Operações');
    await user.click(screen.getByRole('button', { name: 'Adicionar pessoa' }));

    expect(screen.getByText('Diego Alves')).toBeInTheDocument();
    expect(screen.getByText('SRE')).toBeInTheDocument();
  });

  it('filtra o diretório por equipe', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Filtrar por equipe'), 'Backend');

    expect(screen.getByText('Bruno Lima')).toBeInTheDocument();
    expect(screen.queryByText('Ana Souza')).not.toBeInTheDocument();
  });
});

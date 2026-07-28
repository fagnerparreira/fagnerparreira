import { useMemo, useState } from 'react';
import './App.css';

const TEAMS = ['Frontend', 'Backend', 'Cloud & Operações'];

const INITIAL_PEOPLE = [
  { id: 1, name: 'Ana Souza', role: 'Desenvolvedora Angular', team: 'Frontend' },
  { id: 2, name: 'Bruno Lima', role: 'Desenvolvedor Java', team: 'Backend' },
  { id: 3, name: 'Carla Rocha', role: 'Analista de Cloud', team: 'Cloud & Operações' }
];

export default function App() {
  const [people, setPeople] = useState(INITIAL_PEOPLE);
  const [activeTeam, setActiveTeam] = useState('Todas');
  const [form, setForm] = useState({ name: '', role: '', team: TEAMS[0] });

  const visiblePeople = useMemo(
    () => activeTeam === 'Todas'
      ? people
      : people.filter((person) => person.team === activeTeam),
    [activeTeam, people]
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const role = form.role.trim();
    if (!name || !role) {
      return;
    }

    setPeople((current) => [
      ...current,
      { id: crypto.randomUUID(), name, role, team: form.team }
    ]);
    setForm({ name: '', role: '', team: form.team });
  }

  function removePerson(id) {
    setPeople((current) => current.filter((person) => person.id !== id));
  }

  return (
    <main>
      <header className="hero">
        <div className="hero__content">
          <span className="eyebrow">React 19 + Vite</span>
          <h1>Organo</h1>
          <p>Uma forma simples de visualizar pessoas, funções e equipes.</p>
        </div>
      </header>

      <section className="workspace" aria-label="Organização de equipes">
        <form className="person-form" onSubmit={handleSubmit}>
          <div>
            <span className="section-label">Nova pessoa</span>
            <h2>Adicione alguém à equipe</h2>
          </div>

          <label>
            Nome
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nome completo"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Função
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Ex.: Desenvolvedor Java"
              required
            />
          </label>

          <label>
            Equipe
            <select name="team" value={form.team} onChange={handleChange}>
              {TEAMS.map((team) => <option key={team}>{team}</option>)}
            </select>
          </label>

          <button type="submit">Adicionar pessoa</button>
        </form>

        <section className="directory">
          <div className="directory__header">
            <div>
              <span className="section-label">Diretório</span>
              <h2>{people.length} pessoas cadastradas</h2>
            </div>

            <label className="filter">
              Filtrar por equipe
              <select value={activeTeam} onChange={(event) => setActiveTeam(event.target.value)}>
                <option>Todas</option>
                {TEAMS.map((team) => <option key={team}>{team}</option>)}
              </select>
            </label>
          </div>

          {visiblePeople.length > 0 ? (
            <ul className="people-grid">
              {visiblePeople.map((person) => (
                <li className="person-card" key={person.id}>
                  <div className="avatar" aria-hidden="true">
                    {person.name.split(' ').slice(0, 2).map((part) => part[0]).join('')}
                  </div>
                  <div>
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                    <span>{person.team}</span>
                  </div>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => removePerson(person.id)}
                    aria-label={`Remover ${person.name}`}
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-state">Nenhuma pessoa encontrada nesta equipe.</p>
          )}
        </section>
      </section>
    </main>
  );
}

import FournisseursCrud from './components/FournisseursCrud';
import CrudResource from './components/CrudResource';
import './App.css';

export default function App() {
  const modules = {
    fournisseurs: ['id', 'nom', 'ville'],
    articles: ['id', 'designation', 'prix', 'stock'],
    clients: ['id', 'nom', 'ville', 'email'],
    commandes: ['id', 'numero', 'client_id', 'date', 'total']
  };

  return (
    <main>
      <h1>Gestion des fournisseurs</h1>
      <FournisseursCrud />
      {
        Object.entries(modules).map(([endpoint, fields]) => (
          <CrudResource key={endpoint} endpoint={endpoint} fields={fields} />
        ))
      }
    </main>
  );
}

import { useEffect, useState } from 'react';

export default function CrudResource({ endpoint, fields }) {
    const [lignes, setLignes] = useState([])
    const [message, setMessage] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({});

    const charger = async () => { const r = await fetch(`/api/${endpoint}`); if (!r.ok) throw Error('HTTP ' + r.status); setLignes(await r.json()); };

    function preparer(row) { setEditingId(row.id); setForm(row); }

    useEffect(() => { charger().catch(e => setMessage(e.message)); }, [endpoint]);

    async function enregistrer(e) {
        e.preventDefault();
        try {
            const r = await fetch(editingId ? `/api/${endpoint}/${editingId}` : `/api/${endpoint}`, {
                method: editingId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(form)
            });
            if (!r.ok) throw Error('HTTP ' + r.status);
            setForm({}); setEditingId(null);
            await charger();
            setMessage('Enregistrement réussi');
        } catch (e) { setMessage(e.message); }
    }

    async function supprimer(id) {
        if (!window.confirm('Confirmer la suppression ?')) return;
        try {
            const r = await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE' });
            if (!r.ok) throw Error('HTTP ' + r.status);
            await charger(); setMessage('Enregistrement supprimé');
        } catch (e) { setMessage(e.message); }
    }

    return <>
        <form onSubmit={enregistrer}>
            {fields.filter(field => field !== 'id').map(field => (
                <input
                    key={field}
                    placeholder={field}
                    value={form[field] ?? ''}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    required
                />
            ))}
            <button>Enregistrer</button>
        </form>
        <p>{message}</p>
        <table>
            <thead><tr>{fields.map(field => <th key={field}>{field}</th>)}<th>Actions</th></tr></thead>
            <tbody>{lignes.map(f =>
                <tr key={f.id}>{fields.map(field => <td key={field}>{f[field]}</td>)}
                    <td>
                        <button type='button' onClick={() => preparer(f)}>Modifier</button>
                        <button type='button' onClick={() => supprimer(f.id)}>Supprimer</button>
                    </td>
                </tr>)}
            </tbody>
        </table >
    </>;
}

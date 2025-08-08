document.addEventListener('DOMContentLoaded', () => {
    const notebooksJsonUrl = './data/notebooks.json';
    const container = document.getElementById('comparison-container');
    const perfilSelect = document.getElementById('perfil-select');
    let allNotebooks = [];

    const fetchNotebooks = async () => {
        try {
            const response = await fetch(notebooksJsonUrl);
            if (!response.ok) {
                throw new Error(`Erro ao carregar o JSON: ${response.statusText}`);
            }
            allNotebooks = await response.json();
            displayNotebooks(allNotebooks);
        } catch (error) {
            console.error("Erro:", error);
            container.innerHTML = '<p>Erro ao carregar os dados dos notebooks. Tente novamente mais tarde.</p>';
        }
    };

    const displayNotebooks = (notebooks) => {
        container.innerHTML = '';
        
        const notebooksToDisplay = notebooks.slice(0, 3);

        if (notebooksToDisplay.length === 0) {
            container.innerHTML = '<p>Nenhum notebook encontrado para este perfil.</p>';
            return;
        }

        notebooksToDisplay.forEach(notebook => {
            const card = createNotebookCard(notebook);
            container.appendChild(card);
        });
    };

    const createNotebookCard = (notebook) => {
        const card = document.createElement('div');
        card.className = 'notebook-card';

        const specsTable = `
            <table>
                <tbody>
                    <tr><th>Processador</th><td>${notebook.especificacoes.processador}</td></tr>
                    <tr><th>RAM</th><td>${notebook.especificacoes.ram}</td></tr>
                    <tr><th>SSD</th><td>${notebook.especificacoes.ssd}</td></tr>
                    <tr><th>Tela</th><td>${notebook.especificacoes.tela}</td></tr>
                    <tr><th>GPU</th><td>${notebook.especificacoes.gpu}</td></tr>
                    <tr><th>Sistema</th><td>${notebook.especificacoes.sistemaOperacional}</td></tr>
                </tbody>
            </table>
        `;
        
        card.innerHTML = `
            <h2>${notebook.nome}</h2>
            <div class="notebook-card-content">
                ${specsTable}
                <div class="recommendation">
                    Recomendado para: ${notebook.perfil.join(', ')}
                </div>
            </div>
        `;
        return card;
    };

    const filterNotebooks = () => {
        const selectedPerfil = perfilSelect.value;
        let filteredNotebooks = allNotebooks;

        if (selectedPerfil !== 'todos') {
            filteredNotebooks = allNotebooks.filter(nb => 
                nb.perfil.includes(selectedPerfil)
            );
        }
        
        const shuffled = filteredNotebooks.sort(() => 0.5 - Math.random());
        displayNotebooks(shuffled);
    };

    perfilSelect.addEventListener('change', filterNotebooks);

    fetchNotebooks();
});
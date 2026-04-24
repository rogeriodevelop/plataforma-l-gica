export const module12 = {
    id: 12,
    title: "Módulo 12: Projeto Final",
    description: "Sistema de Gestão de Biblioteca",
    icon: "fa-rocket",
    color: "from-fuchsia-500 to-pink-600",
    lessons: [
        {
            id: 1201,
            title: "Aula 56: Planejamento e Modelagem",
            duration: "60 min",
            objectives: ["Requisitos", "Diagrama de Classes", "Estrutura de Dados"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">O Grand Finale</h2>
                    <p>Vamos construir um sistema para gerenciar livros e empréstimos.</p>
                    
                    <div class="glass p-6">
                        <h3 class="font-bold mb-2">Entidades:</h3>
                        <ul class="list-disc pl-5 space-y-1 text-sm text-gray-300">
                            <li><strong>Livro</strong>: Título, Autor, ID, Disponível</li>
                            <li><strong>Usuário</strong>: Nome, ID, LivrosEmprestados</li>
                            <li><strong>Biblioteca</strong>: Lista de Livros, Lista de Usuários</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            id: 1202,
            title: "Aula 57: Banco de Dados (Simulado)",
            duration: "60 min",
            objectives: ["Array de Objetos", "Carga Inicial", "Persistência Mock"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Nossa Base de Dados</h2>
                    <p>Como não temos SQL, usaremos Vetores de Objetos.</p>
                    
                    <div class="code-editor p-4">
                        <span class="syntax-keyword">var</span> livros = [<br>
                        &nbsp;&nbsp;{ id: 1, titulo: "Dom Casmurro", disponivel: <span class="syntax-keyword">True</span> },<br>
                        &nbsp;&nbsp;{ id: 2, titulo: "1984", disponivel: <span class="syntax-keyword">False</span> }<br>
                        ]
                    </div>
                </div>
            `
        },
        {
            id: 1203,
            title: "Aula 58: Lógica de Empréstimo",
            duration: "60 min",
            objectives: ["Validação", "Alterar Estado", "Relacionamento"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Emprestando Livros</h2>
                    <p>A lógica central do sistema.</p>
                    
                    <div class="glass p-6 border-l-4 border-fuchsia-500">
                        <h3 class="font-bold">Algoritmo:</h3>
                        <ol class="list-decimal pl-5 mt-2 space-y-1 text-sm">
                            <li>Buscar livro pelo ID</li>
                            <li>Se não existe -> Erro</li>
                            <li>Se não disponível -> Erro</li>
                            <li>Se OK -> disponivel = falso, registrar no usuário</li>
                        </ol>
                    </div>
                </div>
            `
        },
        {
            id: 1204,
            title: "Aula 59: Interface do Sistema",
            duration: "60 min",
            objectives: ["Menu Principal", "Entrada/Saída", "UX Básico"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Interface de Usuário</h2>
                    <p>O rosto do nosso sistema.</p>
                    
                    <div class="lab-box">
                        <div class="flex gap-2 mb-4">
                            <select id="lib-action" class="bg-black/30 p-2 rounded border border-white/20">
                                <option>Listar Livros</option>
                                <option>Emprestar</option>
                            </select>
                            <button class="btn-primary px-4 rounded">Executar</button>
                        </div>
                        <div class="bg-black/40 p-4 rounded h-32 font-mono text-xs">
                            > Sistema iniciado...<br>
                            > 50 livros carregados.
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1205,
            title: "Aula 60: Conclusão e Futuro",
            duration: "60 min",
            objectives: ["Revisão Geral", "Próximos Passos", "Certificado"],
            content: `
                <div class="space-y-6 text-center">
                    <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-400">Parabéns!</h2>
                    <p class="text-xl">Você completou as 60 aulas de Lógica de Programação.</p>
                    
                    <div class="py-10">
                        <i class="fas fa-trophy text-6xl text-yellow-400 animate-bounce"></i>
                    </div>
                    
                    <div class="glass p-8 max-w-2xl mx-auto">
                        <h3 class="text-2xl font-bold mb-4">O que você aprendeu:</h3>
                        <div class="grid grid-cols-2 gap-4 text-left">
                            <div><i class="fas fa-check text-green-400 mr-2"></i>Algoritmos</div>
                            <div><i class="fas fa-check text-green-400 mr-2"></i>Estruturas de Dados</div>
                            <div><i class="fas fa-check text-green-400 mr-2"></i>Modularização</div>
                            <div><i class="fas fa-check text-green-400 mr-2"></i>Orientação a Objetos</div>
                        </div>
                    </div>
                    
                    <button class="mt-8 btn-primary px-8 py-4 rounded-full text-xl font-bold shadow-lg shadow-fuchsia-500/50 hover:scale-105 transition">
                        Emitir Certificado
                    </button>
                </div>
            `
        }
    ]
};

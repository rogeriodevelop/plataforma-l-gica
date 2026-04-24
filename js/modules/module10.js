export const module10 = {
    id: 10,
    title: "Módulo 10: Manipulação de Arquivos",
    description: "Persistência: Lendo e escrevendo dados",
    icon: "fa-file-alt",
    color: "from-gray-500 to-slate-500",
    lessons: [
        {
            id: 1001,
            title: "Aula 46: Persistência",
            duration: "60 min",
            objectives: ["Memória Volátil vs Não-Volátil", "HD/SSD", "Tipos de Arquivo"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Persistência de Dados</h2>
                    <p>Até agora, quando desligamos o programa, os dados somem (RAM). Arquivos salvam para sempre (Disco).</p>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div class="glass p-4 text-center opacity-70">
                            <i class="fas fa-microchip text-4xl mb-2"></i>
                            <h3 class="font-bold">RAM</h3>
                            <p class="text-xs">Rápida, mas apaga ao desligar.</p>
                        </div>
                        <div class="glass p-4 text-center border border-green-500/50">
                            <i class="fas fa-hdd text-4xl mb-2 text-green-400"></i>
                            <h3 class="font-bold text-green-400">Disco</h3>
                            <p class="text-xs">Lento, mas guarda seus dados.</p>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1002,
            title: "Aula 47: Lendo Arquivos",
            duration: "60 min",
            objectives: ["Abrir, Ler, Fechar", "Texto simples", "Linha por linha"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Lendo Arquivos</h2>
                    <p>Extraindo informações de um arquivo de texto.</p>
                    
                    <div class="glass p-6 rounded-xl border-l-4 border-gray-500">
                        <div class="flex gap-4">
                            <i class="fas fa-file-alt text-4xl text-gray-400"></i>
                            <div class="font-mono text-sm">
                                <div>dados.txt</div>
                                <div class="text-gray-400">João</div>
                                <div class="text-gray-400">Maria</div>
                                <div class="text-gray-400">José</div>
                            </div>
                        </div>
                        <div class="mt-4 code-editor p-2">
                            arquivo = <span class="syntax-keyword">abrir</span>("dados.txt", "r")
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1003,
            title: "Aula 48: Escrevendo Arquivos",
            duration: "60 min",
            objectives: ["Modo Escrita (w)", "Modo Append (a)", "Salvando logs"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Escrevendo Arquivos</h2>
                    <p>Criando ou atualizando arquivos com nosso programa.</p>
                    
                    <div class="code-editor p-4">
                        <span class="syntax-keyword">var</span> arq: <span class="syntax-keyword">arquivo</span><br>
                        arq = <span class="syntax-keyword">abrir</span>("log.txt", "w")<br>
                        <span class="syntax-keyword">escreva_arq</span>(arq, "Sistema iniciou...")<br>
                        <span class="syntax-keyword">fechar</span>(arq)
                    </div>
                </div>
            `
        },
        {
            id: 1004,
            title: "Aula 49: Formatos (CSV/JSON)",
            duration: "60 min",
            objectives: ["Dados estruturados", "CSV (Vírgula)", "JSON (Chave:Valor)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Formatos de Dados</h2>
                    <p>Como organizar dados complexos em texto.</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-4">
                            <h3 class="font-bold mb-2">CSV</h3>
                            <code class="block bg-black/30 p-2 text-xs">
                                nome,idade,cidade<br>
                                Ana,20,SP<br>
                                Bob,25,RJ
                            </code>
                        </div>
                        <div class="glass p-4">
                            <h3 class="font-bold mb-2">JSON</h3>
                            <code class="block bg-black/30 p-2 text-xs">
                                {<br>
                                &nbsp;&nbsp;"nome": "Ana",<br>
                                &nbsp;&nbsp;"idade": 20<br>
                                }
                            </code>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1005,
            title: "Aula 50: Projeto Logger",
            duration: "60 min",
            objectives: ["Criar log de erros", "Timestamp", "Prática"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Projeto: Logger</h2>
                    <p>Vamos criar um sistema que registra tudo que acontece.</p>
                    
                    <div class="lab-box">
                         <div class="h-32 bg-black/30 rounded border border-white/10 p-2 font-mono text-xs overflow-y-auto" id="log-display">
                            <div class="text-gray-500">[12:00:01] Sistema iniciado.</div>
                         </div>
                         <button onclick="addLog()" class="mt-2 btn-primary px-4 py-1 rounded text-sm">Simular Evento</button>
                    </div>
                </div>
                <script>
                    function addLog() {
                        const display = document.getElementById('log-display');
                        const now = new Date().toLocaleTimeString();
                        const events = ["Erro de conexão", "Usuário logou", "Arquivo salvo", "Cálculo finalizado"];
                        const rand = events[Math.floor(Math.random() * events.length)];
                        display.innerHTML += '<div><span class="text-gray-400">[' + now + ']</span> ' + rand + '</div>';
                        display.scrollTop = display.scrollHeight;
                    }
                </script>
            `
        }
    ]
};

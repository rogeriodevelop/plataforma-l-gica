// ==========================================
// CURSO COMPLETO - 60 AULAS / 60 HORAS
// ==========================================

const courseData = {
    modules: [
        // MÓDULO 1: Fundamentos (5 aulas)
        {
            id: 1,
            title: "Módulo 1: Fundamentos da Lógica",
            description: "Conceitos básicos, algoritmos e pseudocódigo",
            icon: "fa-brain",
            color: "from-blue-500 to-cyan-500",
            lessons: [
                {
                    id: 101,
                    title: "Aula 1: Introdução à Lógica de Programação",
                    duration: "60 min",
                    objectives: ["Compreender o que é lógica", "Entender o pensamento computacional", "Conhecer a história da programação"],
                    content: `
                        <div class="space-y-6">
                            <div class="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                                <h3 class="text-xl font-bold mb-3 text-blue-400">Bem-vindo ao mundo da programação!</h3>
                                <p class="text-lg leading-relaxed">
                                    <strong class="text-blue-400">Lógica de programação</strong> é a técnica de encadear pensamentos para atingir determinado objetivo. 
                                    É a base de todo o desenvolvimento de software e sistemas computacionais.
                                </p>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-cyan-400"><i class="fas fa-lightbulb mr-2"></i>O que é Algoritmo?</h3>
                                    <p class="text-gray-300 mb-4">Um algoritmo é uma sequência finita de passos bem definidos para resolver um problema.</p>
                                    <div class="space-y-2 text-sm">
                                        <div class="flex items-center gap-2 p-2 rounded bg-white/5">
                                            <i class="fas fa-check text-green-400"></i>
                                            <span>Finitude (tem fim)</span>
                                        </div>
                                        <div class="flex items-center gap-2 p-2 rounded bg-white/5">
                                            <i class="fas fa-check text-green-400"></i>
                                            <span>Definitude (passos claros)</span>
                                        </div>
                                        <div class="flex items-center gap-2 p-2 rounded bg-white/5">
                                            <i class="fas fa-check text-green-400"></i>
                                            <span>Efetividade (pode ser executado)</span>
                                        </div>
                                        <div class="flex items-center gap-2 p-2 rounded bg-white/5">
                                            <i class="fas fa-check text-green-400"></i>
                                            <span>Entrada e Saída definidas</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-purple-400"><i class="fas fa-history mr-2"></i>Linha do Tempo</h3>
                                    <div class="space-y-3 text-sm">
                                        <div class="flex gap-3">
                                            <div class="w-16 text-gray-500">1843</div>
                                            <div>Ada Lovelace - Primeiro algoritmo</div>
                                        </div>
                                        <div class="flex gap-3">
                                            <div class="w-16 text-gray-500">1945</div>
                                            <div>ENIAC - Primeiro computador</div>
                                        </div>
                                        <div class="flex gap-3">
                                            <div class="w-16 text-gray-500">1970</div>
                                            <div>Pascal - Linguagem educacional</div>
                                        </div>
                                        <div class="flex gap-3">
                                            <div class="w-16 text-gray-500">1991</div>
                                            <div>Python - Simplicidade</div>
                                        </div>
                                        <div class="flex gap-3">
                                            <div class="w-16 text-gray-500">2024</div>
                                            <div>IA e Programação Visual</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3 text-green-400"><i class="fas fa-dumbbell mr-2"></i>Exercício 1: Identificando Algoritmos</h3>
                                <p class="mb-4">Quais dos seguintes são algoritmos válidos? Justifique sua resposta.</p>
                                <div class="space-y-3">
                                    <div class="flex items-start gap-3 p-3 rounded bg-black/20 cursor-pointer hover:bg-black/30 transition" onclick="toggleCheckbox('ex1-1')">
                                        <input type="checkbox" class="mt-1 pointer-events-none" id="ex1-1">
                                        <label class="cursor-pointer">Receita de bolo de chocolate</label>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 rounded bg-black/20 cursor-pointer hover:bg-black/30 transition" onclick="toggleCheckbox('ex1-2')">
                                        <input type="checkbox" class="mt-1 pointer-events-none" id="ex1-2">
                                        <label class="cursor-pointer">Instruções para montar um móvel IKEA</label>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 rounded bg-black/20 cursor-pointer hover:bg-black/30 transition" onclick="toggleCheckbox('ex1-3')">
                                        <input type="checkbox" class="mt-1 pointer-events-none" id="ex1-3">
                                        <label class="cursor-pointer">Um sonho que você teve ontem</label>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 rounded bg-black/20 cursor-pointer hover:bg-black/30 transition" onclick="toggleCheckbox('ex1-4')">
                                        <input type="checkbox" class="mt-1 pointer-events-none" id="ex1-4">
                                        <label class="cursor-pointer">Manual de instruções do celular</label>
                                    </div>
                                </div>
                                <button onclick="checkExercise1()" class="mt-4 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                    Verificar Respostas
                                </button>
                                <div id="ex1-feedback" class="mt-3 hidden"></div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3 text-primary"><i class="fas fa-flask mr-2"></i>Laboratório 1: Sequenciando Tarefas</h3>
                                <p class="mb-4">Arrange os passos na ordem correta para fazer um sanduíche (clique para mover):</p>
                                <div class="grid gap-2" id="lab1-container">
                                    <div class="draggable-item p-3 rounded bg-white/5 border border-white/10" data-order="3" onclick="moveItem(this)">
                                        <i class="fas fa-grip-vertical mr-2 text-gray-500"></i> Colocar a segunda fatia de pão
                                    </div>
                                    <div class="draggable-item p-3 rounded bg-white/5 border border-white/10" data-order="1" onclick="moveItem(this)">
                                        <i class="fas fa-grip-vertical mr-2 text-gray-500"></i> Pegar duas fatias de pão
                                    </div>
                                    <div class="draggable-item p-3 rounded bg-white/5 border border-white/10" data-order="4" onclick="moveItem(this)">
                                        <i class="fas fa-grip-vertical mr-2 text-gray-500"></i> Cortar ao meio e servir
                                    </div>
                                    <div class="draggable-item p-3 rounded bg-white/5 border border-white/10" data-order="2" onclick="moveItem(this)">
                                        <i class="fas fa-grip-vertical mr-2 text-gray-500"></i> Passar manteiga e colocar recheio
                                    </div>
                                </div>
                                <button onclick="checkLab1()" class="mt-4 btn-primary px-4 py-2 rounded">Verificar Ordem</button>
                            </div>
                        </div>
                    `
                },
                {
                    id: 102,
                    title: "Aula 2: Pensamento Computacional",
                    duration: "60 min",
                    objectives: ["Decomposição de problemas", "Reconhecimento de padrões", "Abstração", "Algoritmos"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Pensamento Computacional</h2>
                            
                            <div class="grid md:grid-cols-4 gap-4">
                                <div class="glass p-4 rounded-xl text-center">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-sitemap text-blue-400"></i>
                                    </div>
                                    <h3 class="font-bold text-blue-400">Decomposição</h3>
                                    <p class="text-xs text-gray-400 mt-2">Dividir problemas complexos em partes menores</p>
                                </div>
                                <div class="glass p-4 rounded-xl text-center">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-th text-purple-400"></i>
                                    </div>
                                    <h3 class="font-bold text-purple-400">Padrões</h3>
                                    <p class="text-xs text-gray-400 mt-2">Identificar similaridades e tendências</p>
                                </div>
                                <div class="glass p-4 rounded-xl text-center">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-pink-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-filter text-pink-400"></i>
                                    </div>
                                    <h3 class="font-bold text-pink-400">Abstração</h3>
                                    <p class="text-xs text-gray-400 mt-2">Focar no essencial, ignorar detalhes</p>
                                </div>
                                <div class="glass p-4 rounded-xl text-center">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-orange-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-code text-orange-400"></i>
                                    </div>
                                    <h3 class="font-bold text-orange-400">Algoritmos</h3>
                                    <p class="text-xs text-gray-400 mt-2">Criar passos para resolver</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-xl font-bold mb-4">Exemplo Prático: Preparar para a Escola</h3>
                                <div class="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 class="font-semibold mb-2 text-red-400">Sem Decomposição:</h4>
                                        <p class="text-sm text-gray-400">"Preparar para ir à escola" - Tarefa complexa e vaga</p>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold mb-2 text-green-400">Com Decomposição:</h4>
                                        <ul class="text-sm space-y-1">
                                            <li>1. Higiene pessoal (15min)</li>
                                            <li>2. Vestir uniforme (5min)</li>
                                            <li>3. Preparar material (10min)</li>
                                            <li>4. Café da manhã (20min)</li>
                                            <li>5. Ir ao ponto de ônibus (10min)</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Exercício: Decompondo Problemas</h3>
                                <p class="mb-4">Decomponha o problema "Fazer uma viagem de carro" em pelo menos 5 sub-tarefas:</p>
                                <textarea id="decomp-exercise" class="w-full h-32 p-3 rounded bg-black/30 border border-white/20 text-white resize-none" placeholder="1. 
2. 
3. 
4. 
5. "></textarea>
                                <button onclick="checkDecomposition()" class="mt-3 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                    Verificar
                                </button>
                                <div id="decomp-feedback" class="mt-3 hidden"></div>
                            </div>

                            <div class="challenge-box">
                                <h3 class="text-lg font-bold mb-3 text-orange-400"><i class="fas fa-trophy mr-2"></i>Desafio: Padrões Numéricos</h3>
                                <p class="mb-4">Complete a sequência e identifique o padrão:</p>
                                <div class="flex gap-4 text-2xl font-mono justify-center flex-wrap">
                                    <span class="px-3 py-2 bg-white/5 rounded">2</span>
                                    <span class="px-3 py-2 bg-white/5 rounded">4</span>
                                    <span class="px-3 py-2 bg-white/5 rounded">8</span>
                                    <span class="px-3 py-2 bg-white/5 rounded">16</span>
                                    <input type="number" id="pattern-1" class="w-16 px-3 py-2 bg-black/30 border border-white/20 rounded text-center" placeholder="?">
                                    <input type="number" id="pattern-2" class="w-16 px-3 py-2 bg-black/30 border border-white/20 rounded text-center" placeholder="?">
                                </div>
                                <button onclick="checkPattern()" class="mt-4 px-4 py-2 bg-orange-500/20 text-orange-400 rounded hover:bg-orange-500/30 transition">
                                    Verificar Resposta
                                </button>
                                <div id="pattern-feedback" class="mt-3 hidden"></div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 103,
                    title: "Aula 3: Representação de Algoritmos",
                    duration: "60 min",
                    objectives: ["Diagramas de fluxo", "Pseudocódigo", "Linguagem natural estruturada", "Portugol"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Formas de Representar Algoritmos</h2>
                            
                            <div class="grid md:grid-cols-3 gap-4">
                                <div class="glass-card p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-2 text-blue-400">1. Linguagem Natural</h3>
                                    <p class="text-sm text-gray-400 mb-3">Descrição em português</p>
                                    <div class="text-xs bg-black/30 p-3 rounded space-y-1">
                                        <div>Passo 1: Pegue o pão</div>
                                        <div>Passo 2: Corte o pão</div>
                                        <div>Passo 3: Passe manteiga</div>
                                    </div>
                                </div>
                                <div class="glass-card p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-2 text-purple-400">2. Fluxograma</h3>
                                    <p class="text-sm text-gray-400 mb-3">Representação gráfica</p>
                                    <div class="flex flex-col items-center text-xs space-y-1">
                                        <div class="px-4 py-2 bg-green-500/30 border border-green-500 rounded-full">Início</div>
                                        <div class="h-3 w-0.5 bg-white/30"></div>
                                        <div class="px-4 py-2 bg-blue-500/30 border border-blue-500">Entrada</div>
                                        <div class="h-3 w-0.5 bg-white/30"></div>
                                        <div class="px-4 py-2 bg-purple-500/30 border border-purple-500">Processo</div>
                                        <div class="h-3 w-0.5 bg-white/30"></div>
                                        <div class="px-4 py-2 bg-red-500/30 border border-red-500 rounded-full">Fim</div>
                                    </div>
                                </div>
                                <div class="glass-card p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-2 text-orange-400">3. Pseudocódigo</h3>
                                    <p class="text-sm text-gray-400 mb-3">Portugol estruturado</p>
                                    <div class="text-xs code-editor p-3">
                                        <span class="syntax-keyword">inicio</span><br>
                                        &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Olá"</span>)<br>
                                        <span class="syntax-keyword">fim</span>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-xl font-bold mb-4">Símbolos do Fluxograma</h3>
                                <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    <div class="text-center p-3 rounded bg-white/5">
                                        <div class="w-12 h-8 bg-green-500/30 border-2 border-green-500 rounded-full mx-auto mb-2 flex items-center justify-center text-xs">Início</div>
                                        <div class="text-xs">Terminal</div>
                                    </div>
                                    <div class="text-center p-3 rounded bg-white/5">
                                        <div class="w-12 h-8 bg-blue-500/30 border-2 border-blue-500 mx-auto mb-2 flex items-center justify-center text-xs">Ler</div>
                                        <div class="text-xs">Entrada</div>
                                    </div>
                                    <div class="text-center p-3 rounded bg-white/5">
                                        <div class="w-12 h-8 bg-purple-500/30 border-2 border-purple-500 mx-auto mb-2 flex items-center justify-center text-xs">Calc</div>
                                        <div class="text-xs">Processo</div>
                                    </div>
                                    <div class="text-center p-3 rounded bg-white/5">
                                        <div class="w-10 h-10 bg-yellow-500/30 border-2 border-yellow-500 mx-auto mb-2 transform rotate-45 flex items-center justify-center">
                                            <span class="transform -rotate-45 text-xs">?</span>
                                        </div>
                                        <div class="text-xs">Decisão</div>
                                    </div>
                                    <div class="text-center p-3 rounded bg-white/5">
                                        <div class="w-12 h-8 bg-orange-500/30 border-2 border-orange-500 mx-auto mb-2 flex items-center justify-center text-xs">Mostrar</div>
                                        <div class="text-xs">Saída</div>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Laboratório: Criando Fluxogramas</h3>
                                <p class="mb-4">Monte o fluxograma para calcular a média de duas notas:</p>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 class="text-sm font-bold mb-2 text-gray-400">Peças disponíveis (clique para adicionar):</h4>
                                        <div class="space-y-2" id="flow-pieces">
                                            <button onclick="addFlowPiece('start')" class="w-full p-2 rounded bg-green-500/20 border border-green-500/50 text-sm text-left hover:bg-green-500/30 transition">
                                                <i class="fas fa-play mr-2"></i>Início
                                            </button>
                                            <button onclick="addFlowPiece('input')" class="w-full p-2 rounded bg-blue-500/20 border border-blue-500/50 text-sm text-left hover:bg-blue-500/30 transition">
                                                <i class="fas fa-keyboard mr-2"></i>Ler Notas
                                            </button>
                                            <button onclick="addFlowPiece('process')" class="w-full p-2 rounded bg-purple-500/20 border border-purple-500/50 text-sm text-left hover:bg-purple-500/30 transition">
                                                <i class="fas fa-calculator mr-2"></i>Calcular Média
                                            </button>
                                            <button onclick="addFlowPiece('output')" class="w-full p-2 rounded bg-orange-500/20 border border-orange-500/50 text-sm text-left hover:bg-orange-500/30 transition">
                                                <i class="fas fa-desktop mr-2"></i>Mostrar Resultado
                                            </button>
                                            <button onclick="addFlowPiece('end')" class="w-full p-2 rounded bg-red-500/20 border border-red-500/50 text-sm text-left hover:bg-red-500/30 transition">
                                                <i class="fas fa-stop mr-2"></i>Fim
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 class="text-sm font-bold mb-2 text-gray-400">Seu fluxograma:</h4>
                                        <div id="flowchart-area" class="bg-black/30 p-4 rounded min-h-[300px] space-y-2">
                                            <div class="text-center text-gray-500 text-sm py-8">Clique nas peças à esquerda para construir</div>
                                        </div>
                                        <button onclick="clearFlowchart()" class="mt-2 px-3 py-1 rounded bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition">
                                            <i class="fas fa-trash mr-1"></i>Limpar
                                        </button>
                                        <button onclick="checkFlowchart()" class="mt-2 ml-2 px-3 py-1 rounded bg-green-500/20 text-green-400 text-sm hover:bg-green-500/30 transition">
                                            <i class="fas fa-check mr-1"></i>Verificar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 104,
                    title: "Aula 4: Introdução ao Portugol",
                    duration: "60 min",
                    objectives: ["Sintaxe do Portugol", "Estrutura básica", "Primeiros comandos", "Compilação e execução"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Portugol: Pseudocódigo Estruturado</h2>
                            
                            <div class="code-editor p-6">
                                <div class="text-gray-500 mb-2">// Estrutura básica de um algoritmo</div>
                                <div><span class="syntax-keyword">algoritmo</span> <span class="syntax-string">"NomeDoPrograma"</span></div>
                                <div class="mt-2 text-gray-500">// Seção de declarações</div>
                                <div><span class="syntax-keyword">var</span></div>
                                <div class="pl-4 text-gray-400">// declaração de variáveis</div>
                                <div class="mt-2 text-gray-500">// Seção de comandos</div>
                                <div><span class="syntax-keyword">inicio</span></div>
                                <div class="pl-4 text-gray-400">// comandos aqui</div>
                                <div><span class="syntax-keyword">fimalgoritmo</span></div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-green-400">Regras de Sintaxe</h3>
                                    <ul class="space-y-2 text-sm">
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Não usar acentos em nomes</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Comandos em minúsculo</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Usar aspas para textos</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Finalizar com ponto</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Usar ← para atribuição</span>
                                        </li>
                                    </ul>
                                </div>
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-red-400">Erros Comuns</h3>
                                    <ul class="space-y-2 text-sm">
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Esquecer de fechar aspas</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Nome começando com número</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Esquecer fimalgoritmo</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Usar = em vez de ←</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Acentos em variáveis</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Exercício: Corrigindo Código</h3>
                                <p class="mb-4">O código abaixo contém 5 erros. Identifique e corrija:</p>
                                <div class="code-editor p-4 text-sm mb-4">
                                    <div class="text-red-400 line-through">Algoritmo "Teste"</div>
                                    <div class="text-red-400 line-through">inicio</div>
                                    <div class="text-red-400 line-through pl-4">escreva(Hello World)</div>
                                    <div class="text-red-400 line-through">fim</div>
                                </div>
                                <textarea id="code-correction" class="w-full h-40 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="Escreva o código correto aqui...
algoritmo &quot;Teste&quot;
..."></textarea>
                                <button onclick="checkCodeCorrection()" class="mt-3 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                    Verificar Correção
                                </button>
                                <div id="code-feedback" class="mt-3 hidden"></div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Laboratório: Meu Primeiro Código</h3>
                                <p class="mb-4">Escreva um algoritmo que exiba "Olá, Mundo!" e seu nome:</p>
                                <textarea id="first-code" class="w-full h-48 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="algoritmo &quot;Apresentacao&quot;

var

inicio
    escreva(&quot;Olá, Mundo!&quot;)
    // Adicione seu nome aqui
fimalgoritmo"></textarea>
                                <div class="flex gap-2 mt-3">
                                    <button onclick="runFirstCode()" class="px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition">
                                        <i class="fas fa-play mr-2"></i>Executar
                                    </button>
                                    <button onclick="saveFirstCode()" class="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                        <i class="fas fa-save mr-2"></i>Salvar
                                    </button>
                                </div>
                                <div id="code-output" class="mt-3 p-3 rounded bg-black/50 font-mono text-sm hidden"></div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 105,
                    title: "Aula 5: Projeto - Meu Primeiro Algoritmo",
                    duration: "60 min",
                    objectives: ["Criar algoritmo completo", "Testar e depurar", "Documentar código", "Apresentar solução"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Projeto: Calculadora de Média Escolar</h2>
                            
                            <div class="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
                                <h3 class="text-xl font-bold mb-3 text-green-400">Objetivo do Projeto</h3>
                                <p>Criar um algoritmo completo que receba duas notas de um aluno, calcule a média e informe se está aprovado (média ≥ 6) ou reprovado.</p>
                            </div>

                            <div class="grid md:grid-cols-3 gap-4">
                                <div class="glass p-4 rounded-xl">
                                    <div class="text-3xl font-bold text-primary mb-2">1</div>
                                    <h4 class="font-bold mb-2">Análise</h4>
                                    <p class="text-sm text-gray-400">Entender o problema e definir entradas, processamento e saídas</p>
                                </div>
                                <div class="glass p-4 rounded-xl">
                                    <div class="text-3xl font-bold text-primary mb-2">2</div>
                                    <h4 class="font-bold mb-2">Algoritmo</h4>
                                    <p class="text-sm text-gray-400">Criar o pseudocódigo no Portugol Studio</p>
                                </div>
                                <div class="glass p-4 rounded-xl">
                                    <div class="text-3xl font-bold text-primary mb-2">3</div>
                                    <h4 class="font-bold mb-2">Teste</h4>
                                    <p class="text-sm text-gray-400">Executar com diferentes valores e verificar resultados</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-lg font-bold mb-3">Especificações Técnicas</h3>
                                <div class="space-y-2 text-sm">
                                    <div class="flex justify-between p-2 rounded bg-white/5">
                                        <span>Entradas:</span>
                                        <span class="text-primary">nota1, nota2 (valores reais 0-10)</span>
                                    </div>
                                    <div class="flex justify-between p-2 rounded bg-white/5">
                                        <span>Processamento:</span>
                                        <span class="text-primary">media = (nota1 + nota2) / 2</span>
                                    </div>
                                    <div class="flex justify-between p-2 rounded bg-white/5">
                                        <span>Saída:</span>
                                        <span class="text-primary">Média calculada + status (Aprovado/Reprovado)</span>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Desenvolvimento do Projeto</h3>
                                <p class="mb-4">Complete o algoritmo abaixo:</p>
                                <textarea id="project-code" class="w-full h-64 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="algoritmo &quot;CalculadoraMedia&quot;

var
    nota1, nota2, media: real

inicio
    // Escreva seu código aqui
    // 1. Ler nota1
    // 2. Ler nota2
    // 3. Calcular média
    // 4. Mostrar resultado
    
fimalgoritmo"></textarea>
                                
                                <div class="flex gap-2 mt-3">
                                    <button onclick="testProject()" class="px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition">
                                        <i class="fas fa-vial mr-2"></i>Testar
                                    </button>
                                    <button onclick="submitProject()" class="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                        <i class="fas fa-check-circle mr-2"></i>Entregar Projeto
                                    </button>
                                </div>
                                
                                <div id="project-test-results" class="mt-4 hidden">
                                    <h4 class="font-bold mb-2">Casos de Teste:</h4>
                                    <div class="space-y-2" id="test-cases"></div>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Documentação</h3>
                                <p class="mb-4">Documente seu projeto respondendo:</p>
                                <div class="space-y-3">
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">1. Qual o problema resolvido?</label>
                                        <textarea class="w-full p-2 rounded bg-black/30 border border-white/20 text-sm" rows="2"></textarea>
                                    </div>
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">2. Como você testou?</label>
                                        <textarea class="w-full p-2 rounded bg-black/30 border border-white/20 text-sm" rows="2"></textarea>
                                    </div>
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">3. Dificuldades encontradas?</label>
                                        <textarea class="w-full p-2 rounded bg-black/30 border border-white/20 text-sm" rows="2"></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        // MÓDULO 2: Memória e Variáveis (5 aulas)
        {
            id: 2,
            title: "Módulo 2: Memória e Variáveis",
            description: "Tipos de dados, constantes e operadores",
            icon: "fa-memory",
            color: "from-purple-500 to-pink-500",
            lessons: [
                {
                    id: 201,
                    title: "Aula 6: Conceitos de Memória",
                    duration: "60 min",
                    objectives: ["Entender memória RAM", "Endereçamento", "Bits e bytes", "Alocação de espaço"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Como a Memória Funciona</h2>
                            
                            <div class="p-6 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                                <p class="text-lg leading-relaxed">
                                    A <strong class="text-purple-400">memória RAM</strong> funciona como uma grande estante de armários numerados. 
                                    Cada "gaveta" (endereço de memória) pode armazenar um valor que pode ser alterado durante a execução do programa.
                                </p>
                            </div>

                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-xl font-bold mb-4"><i class="fas fa-database mr-2 text-purple-400"></i>Visualização Interativa da Memória</h3>
                                <p class="mb-4 text-sm text-gray-400">Clique nas células para simular armazenamento de valores:</p>
                                
                                <div class="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4" id="memory-grid">
                                    ${Array(16).fill(0).map((_, i) => `
                                        <div class="memory-cell" id="cell-${i}" onclick="allocateMemory(${i})">
                                            <div class="text-xs text-gray-400">0x${(i * 4).toString(16).toUpperCase().padStart(2, '0')}</div>
                                            <div class="text-sm font-bold mt-1 empty-text">Vazio</div>
                                        </div>
                                    `).join('')}
                                </div>
                                
                                <div class="flex gap-2 flex-wrap">
                                    <button onclick="allocateVariable('idade', 25, 'inteiro')" class="px-3 py-1 rounded bg-purple-500/20 border border-purple-500/50 text-sm hover:bg-purple-500/30 transition">
                                        idade = 25 (inteiro)
                                    </button>
                                    <button onclick="allocateVariable('nome', 'Ana', 'caractere')" class="px-3 py-1 rounded bg-pink-500/20 border border-pink-500/50 text-sm hover:bg-pink-500/30 transition">
                                        nome = "Ana" (texto)
                                    </button>
                                    <button onclick="allocateVariable('preco', 19.99, 'real')" class="px-3 py-1 rounded bg-blue-500/20 border border-blue-500/50 text-sm hover:bg-blue-500/30 transition">
                                        preco = 19.99 (real)
                                    </button>
                                    <button onclick="clearMemory()" class="px-3 py-1 rounded bg-red-500/20 border border-red-500/50 text-sm hover:bg-red-500/30 transition">
                                        <i class="fas fa-trash mr-1"></i>Limpar Memória
                                    </button>
                                </div>
                                
                                <div id="memory-log" class="mt-4 p-3 rounded bg-black/30 font-mono text-sm min-h-[100px] max-h-[200px] overflow-y-auto">
                                    <div class="text-gray-500">// Log de operações de memória...</div>
                                </div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl border-l-4 border-green-500">
                                    <h3 class="text-lg font-bold mb-3 text-green-400"><i class="fas fa-box mr-2"></i>Variáveis</h3>
                                    <p class="text-sm text-gray-300 mb-3">Espaço na memória que pode ter seu valor alterado durante a execução.</p>
                                    <div class="code-editor p-3 text-sm">
                                        <span class="syntax-keyword">var</span><br>
                                        <span class="syntax-string">idade</span>: <span class="syntax-keyword">inteiro</span> ← <span class="syntax-number">20</span><br>
                                        <span class="syntax-comment">// idade pode mudar para 21, 22...</span>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border-l-4 border-red-500">
                                    <h3 class="text-lg font-bold mb-3 text-red-400"><i class="fas fa-lock mr-2"></i>Constantes</h3>
                                    <p class="text-sm text-gray-300 mb-3">Espaço na memória cujo valor não pode ser alterado.</p>
                                    <div class="code-editor p-3 text-sm">
                                        <span class="syntax-keyword">const</span><br>
                                        <span class="syntax-string">PI</span> ← <span class="syntax-number">3.14159</span><br>
                                        <span class="syntax-comment">// PI sempre terá este valor</span>
                                    </div>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Exercício: Bits e Bytes</h3>
                                <p class="mb-4">Complete as conversões:</p>
                                <div class="space-y-3">
                                    <div class="flex items-center gap-4">
                                        <span class="w-32">1 byte =</span>
                                        <input type="number" id="bits-in-byte" class="w-20 px-2 py-1 rounded bg-black/30 border border-white/20 text-center" placeholder="?">
                                        <span>bits</span>
                                        <button onclick="checkBitsAnswer()" class="px-3 py-1 rounded bg-green-500/20 text-green-400 text-sm">Verificar</button>
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <span class="w-32">1 KB =</span>
                                        <input type="number" id="bytes-in-kb" class="w-20 px-2 py-1 rounded bg-black/30 border border-white/20 text-center" placeholder="?">
                                        <span>bytes</span>
                                        <button onclick="checkKbAnswer()" class="px-3 py-1 rounded bg-green-500/20 text-green-400 text-sm">Verificar</button>
                                    </div>
                                </div>
                                <div id="memory-exercise-feedback" class="mt-3 hidden"></div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 202,
                    title: "Aula 7: Variáveis e Constantes",
                    duration: "60 min",
                    objectives: ["Declarar variáveis", "Regras de nomenclatura", "Escopo", "Constantes"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Variáveis e Constantes</h2>
                            
                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-primary">Regras para Nomes</h3>
                                    <div class="space-y-2 text-sm">
                                        <div class="flex items-center gap-2 text-green-400">
                                            <i class="fas fa-check"></i>
                                            <span>Começar com letra</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-green-400">
                                            <i class="fas fa-check"></i>
                                            <span>Usar letras, números e _</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-green-400">
                                            <i class="fas fa-check"></i>
                                            <span>Ser descritivo</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-red-400">
                                            <i class="fas fa-times"></i>
                                            <span>Não usar acentos</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-red-400">
                                            <i class="fas fa-times"></i>
                                            <span>Não começar com número</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-red-400">
                                            <i class="fas fa-times"></i>
                                            <span>Não usar espaços</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-primary">Convenções</h3>
                                    <div class="code-editor p-3 text-sm space-y-2">
                                        <div><span class="syntax-comment">// CamelCase para variáveis</span></div>
                                        <div><span class="syntax-string">nomeCompleto</span>, <span class="syntax-string">idadeAluno</span></div>
                                        <div class="mt-2"><span class="syntax-comment">// Maiúsculas para constantes</span></div>
                                        <div><span class="syntax-string">PI</span>, <span class="syntax-string">TAXA_JUROS</span></div>
                                        <div class="mt-2"><span class="syntax-comment">// Descritivos</span></div>
                                        <div><span class="syntax-string">salarioBruto</span> <span class="syntax-operator">vs</span> <span class="syntax-string">sb</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Laboratório: Validando Nomes</h3>
                                <p class="mb-4">Classifique os nomes abaixo como válidos ou inválidos:</p>
                                <div class="grid md:grid-cols-2 gap-3" id="naming-exercise">
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>1nome</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>nomeCompleto</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>nome completo</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>_valor</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>média</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 rounded bg-white/5">
                                        <code>totalGeral2024</code>
                                        <div class="flex gap-2">
                                            <button onclick="checkName(this, true)" class="px-3 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm">Válido</button>
                                            <button onclick="checkName(this, false)" class="px-3 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm">Inválido</button>
                                        </div>
                                    </div>
                                </div>
                                <div id="naming-score" class="mt-3 text-center font-bold hidden"></div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Exercício: Declarações</h3>
                                <p class="mb-4">Escreva as declarações apropriadas para:</p>
                                <div class="space-y-3">
                                    <div class="flex items-center gap-4">
                                        <span class="flex-1">Uma constante para o valor de π (3.14159):</span>
                                        <input type="text" id="decl-pi" class="flex-1 px-3 py-2 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="const PI = ...">
                                        <button onclick="checkDeclPi()" class="px-3 py-2 rounded bg-green-500/20 text-green-400 text-sm">Verificar</button>
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <span class="flex-1">Uma variável para a idade do usuário:</span>
                                        <input type="text" id="decl-idade" class="flex-1 px-3 py-2 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="var idade: ...">
                                        <button onclick="checkDeclIdade()" class="px-3 py-2 rounded bg-green-500/20 text-green-400 text-sm">Verificar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 203,
                    title: "Aula 8: Tipos de Dados I",
                    duration: "60 min",
                    objectives: ["Inteiros", "Reais", "Caracteres", "Conversões"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Tipos de Dados Primitivos</h2>
                            
                            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div class="glass-card p-6 rounded-xl text-center cursor-pointer hover:scale-105 transition" onclick="showTypeDetails('inteiro')">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-hashtag text-blue-400"></i>
                                    </div>
                                    <h3 class="font-bold text-blue-400">Inteiro</h3>
                                    <p class="text-xs text-gray-400 mt-2">Números sem decimais</p>
                                    <div class="mt-3 text-xs font-mono bg-black/30 p-2 rounded">
                                        -32768 a 32767
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center cursor-pointer hover:scale-105 transition" onclick="showTypeDetails('real')">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-calculator text-green-400"></i>
                                    </div>
                                    <h3 class="font-bold text-green-400">Real</h3>
                                    <p class="text-xs text-gray-400 mt-2">Números com decimais</p>
                                    <div class="mt-3 text-xs font-mono bg-black/30 p-2 rounded">
                                        3.14159<br>-0.0001
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center cursor-pointer hover:scale-105 transition" onclick="showTypeDetails('caractere')">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-pink-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-font text-pink-400"></i>
                                    </div>
                                    <h3 class="font-bold text-pink-400">Caractere</h3>
                                    <p class="text-xs text-gray-400 mt-2">Textos e caracteres</p>
                                    <div class="mt-3 text-xs font-mono bg-black/30 p-2 rounded">
                                        "Olá, Mundo!"<br>'A'
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center cursor-pointer hover:scale-105 transition" onclick="showTypeDetails('logico')">
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-toggle-on text-purple-400"></i>
                                    </div>
                                    <h3 class="font-bold text-purple-400">Lógico</h3>
                                    <p class="text-xs text-gray-400 mt-2">Verdadeiro ou Falso</p>
                                    <div class="mt-3 text-xs font-mono bg-black/30 p-2 rounded">
                                        VERDADEIRO<br>FALSO
                                    </div>
                                </div>
                            </div>

                            <div id="type-details-panel" class="glass p-6 rounded-xl hidden">
                                <h3 class="text-xl font-bold mb-4" id="type-title">Detalhes do Tipo</h3>
                                <div id="type-content"></div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Laboratório: Classificação de Dados</h3>
                                <p class="mb-4">Arraste cada valor para o tipo correto:</p>
                                
                                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4" id="classification-targets">
                                    <div class="p-4 rounded border-2 border-dashed border-blue-500/50 bg-blue-500/10 text-center drop-zone" data-accept="inteiro" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-hashtag text-blue-400 mb-2 text-2xl"></i>
                                        <div class="text-sm font-bold">Inteiro</div>
                                        <div class="text-xs text-gray-400 mt-1 drop-count">0 itens</div>
                                    </div>
                                    <div class="p-4 rounded border-2 border-dashed border-green-500/50 bg-green-500/10 text-center drop-zone" data-accept="real" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-calculator text-green-400 mb-2 text-2xl"></i>
                                        <div class="text-sm font-bold">Real</div>
                                        <div class="text-xs text-gray-400 mt-1 drop-count">0 itens</div>
                                    </div>
                                    <div class="p-4 rounded border-2 border-dashed border-pink-500/50 bg-pink-500/10 text-center drop-zone" data-accept="caractere" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-font text-pink-400 mb-2 text-2xl"></i>
                                        <div class="text-sm font-bold">Caractere</div>
                                        <div class="text-xs text-gray-400 mt-1 drop-count">0 itens</div>
                                    </div>
                                    <div class="p-4 rounded border-2 border-dashed border-purple-500/50 bg-purple-500/10 text-center drop-zone" data-accept="logico" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-toggle-on text-purple-400 mb-2 text-2xl"></i>
                                        <div class="text-sm font-bold">Lógico</div>
                                        <div class="text-xs text-gray-400 mt-1 drop-count">0 itens</div>
                                    </div>
                                </div>

                                <div class="flex flex-wrap gap-2 justify-center" id="classification-items">
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="real">3.14159</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="caractere">"Python"</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="inteiro">-42</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="logico">VERDADEIRO</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="caractere">'A'</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="real">-0.5</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="inteiro">0</div>
                                    <div class="draggable-item px-4 py-2 rounded bg-white/10 border border-white/20 cursor-move" draggable="true" ondragstart="drag(event)" data-type="logico">FALSO</div>
                                </div>
                                
                                <button onclick="checkClassification()" class="mt-4 btn-primary px-6 py-2 rounded w-full">Verificar Classificação</button>
                                <div id="classification-feedback" class="mt-3 text-center hidden"></div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 204,
                    title: "Aula 9: Tipos de Dados II",
                    duration: "60 min",
                    objectives: ["Lógicos", "Cadeias", "Vetores simples", "Registros básicos"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Tipos Compostos e Avançados</h2>
                            
                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">Tipo Lógico (Booleano)</h3>
                                <p class="text-gray-300 mb-4">Armazena apenas dois valores: VERDADEIRO ou FALSO. Fundamental para controle de fluxo.</p>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="code-editor p-4">
                                        <div class="text-gray-500">// Declaração</div>
                                        <div><span class="syntax-string">aprovado</span>: <span class="syntax-keyword">logico</span></div>
                                        <div><span class="syntax-string">temEstoque</span>: <span class="syntax-keyword">logico</span></div>
                                        <div class="mt-2 text-gray-500">// Atribuição</div>
                                        <div><span class="syntax-string">aprovado</span> ← <span class="syntax-keyword">verdadeiro</span></div>
                                        <div><span class="syntax-string">temEstoque</span> ← <span class="syntax-number">quantidade</span> > <span class="syntax-number">0</span></div>
                                    </div>
                                    <div class="space-y-2">
                                        <div class="p-3 rounded bg-white/5">
                                            <div class="text-xs text-gray-400">Uso comum:</div>
                                            <div class="text-sm">Flags de controle</div>
                                        </div>
                                        <div class="p-3 rounded bg-white/5">
                                            <div class="text-xs text-gray-400">Uso comum:</div>
                                            <div class="text-sm">Resultados de comparações</div>
                                        </div>
                                        <div class="p-3 rounded bg-white/5">
                                            <div class="text-xs text-gray-400">Uso comum:</div>
                                            <div class="text-sm">Estados de sistema</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl">
                                <h3 class="text-xl font-bold mb-4 text-pink-400">Cadeia de Caracteres (String)</h3>
                                <p class="text-gray-300 mb-4">Sequência de caracteres alfanuméricos.</p>
                                
                                <div class="code-editor p-4 text-sm">
                                    <div><span class="syntax-keyword">var</span></div>
                                    <div class="pl-4"><span class="syntax-string">nome</span>: <span class="syntax-keyword">caractere</span>[50] <span class="syntax-comment">// até 50 caracteres</span></div>
                                    <div class="pl-4"><span class="syntax-string">email</span>: <span class="syntax-keyword">caractere</span>[100]</div>
                                    <div class="mt-2"><span class="syntax-keyword">inicio</span></div>
                                    <div class="pl-4"><span class="syntax-string">nome</span> ← <span class="syntax-string">"João da Silva"</span></div>
                                    <div class="pl-4"><span class="syntax-string">email</span> ← <span class="syntax-string">"joao@email.com"</span></div>
                                </div>
                            </div>

                            <div class="exercise-box">
                                <h3 class="text-lg font-bold mb-3">Exercício: Declarações de Tipos</h3>
                                <p class="mb-4">Declare variáveis apropriadas para:</p>
                                <div class="space-y-3">
                                    <div class="grid md:grid-cols-2 gap-4 items-center">
                                        <span>Status de um pedido (entregue/sim/não):</span>
                                        <input type="text" class="px-3 py-2 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="var ...">
                                    </div>
                                    <div class="grid md:grid-cols-2 gap-4 items-center">
                                        <span>Endereço de email:</span>
                                        <input type="text" class="px-3 py-2 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="var ...">
                                    </div>
                                    <div class="grid md:grid-cols-2 gap-4 items-center">
                                        <span>Salário mensal:</span>
                                        <input type="text" class="px-3 py-2 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="var ...">
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    id: 205,
                    title: "Aula 10: Operadores Aritméticos",
                    duration: "60 min",
                    objectives: ["Adição e subtração", "Multiplicação e divisão", "Módulo e potência", "Precedência"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Operadores Aritméticos</h2>
                            
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div class="glass p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer" onclick="showOperator('+')">
                                    <div class="text-3xl font-bold text-blue-400 mb-2">+</div>
                                    <div class="text-sm font-semibold">Adição</div>
                                    <div class="text-xs text-gray-400 mt-1">5 + 3 = 8</div>
                                </div>
                                <div class="glass p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer" onclick="showOperator('-')">
                                    <div class="text-3xl font-bold text-red-400 mb-2">−</div>
                                    <div class="text-sm font-semibold">Subtração</div>
                                    <div class="text-xs text-gray-400 mt-1">5 - 3 = 2</div>
                                </div>
                                <div class="glass p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer" onclick="showOperator('*')">
                                    <div class="text-3xl font-bold text-green-400 mb-2">×</div>
                                    <div class="text-sm font-semibold">Multiplicação</div>
                                    <div class="text-xs text-gray-400 mt-1">5 * 3 = 15</div>
                                </div>
                                <div class="glass p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer" onclick="showOperator('/')">
                                    <div class="text-3xl font-bold text-orange-400 mb-2">÷</div>
                                    <div class="text-sm font-semibold">Divisão</div>
                                    <div class="text-xs text-gray-400 mt-1">5 / 2 = 2.5</div>
                                </div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-4 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-yellow-400">Operadores Especiais</h3>
                                    <div class="space-y-3">
                                        <div class="flex items-center justify-between p-3 rounded bg-white/5">
                                            <div>
                                                <div class="font-bold">%</div>
                                                <div class="text-xs text-gray-400">Módulo (Resto)</div>
                                            </div>
                                            <div class="text-right">
                                                <div class="font-mono">10 % 3 = 1</div>
                                                <div class="text-xs text-gray-400">10 ÷ 3 = 3 resta 1</div>
                                            </div>
                                        </div>
                                        <div class="flex items-center justify-between p-3 rounded bg-white/5">
                                            <div>
                                                <div class="font-bold">^</div>
                                                <div class="text-xs text-gray-400">Potência</div>
                                            </div>
                                            <div class="text-right">
                                                <div class="font-mono">2 ^ 3 = 8</div>
                                                <div class="text-xs text-gray-400">2 × 2 × 2</div>
                                            </div>
                                        </div>
                                        <div class="flex items-center justify-between p-3 rounded bg-white/5">
                                            <div>
                                                <div class="font-bold">raiz()</div>
                                                <div class="text-xs text-gray-400">Raiz quadrada</div>
                                            </div>
                                            <div class="text-right">
                                                <div class="font-mono">raiz(16) = 4</div>
                                                <div class="text-xs text-gray-400">4 × 4 = 16</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="glass p-4 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-primary">Precedência</h3>
                                    <ol class="space-y-2 text-sm list-decimal list-inside">
                                        <li class="p-2 rounded bg-white/5">Parênteses (mais internos primeiro)</li>
                                        <li class="p-2 rounded bg-white/5">Potência e raiz</li>
                                        <li class="p-2 rounded bg-white/5">Multiplicação, divisão, módulo</li>
                                        <li class="p-2 rounded bg-white/5">Adição e subtração</li>
                                    </ol>
                                    <div class="mt-3 p-3 rounded bg-yellow-500/10 border border-yellow-500/30 text-sm">
                                        <strong>Dica:</strong> Use parênteses para garantir a ordem desejada!
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Calculadora Interativa</h3>
                                <div class="flex flex-wrap gap-4 items-end justify-center p-4">
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">Valor A</label>
                                        <input type="number" id="calc-a" class="w-24 px-3 py-2 rounded bg-black/30 border border-white/20 text-center text-lg" value="10">
                                    </div>
                                    <select id="calc-op" class="px-3 py-2 rounded bg-black/30 border border-white/20 text-lg">
                                        <option value="+">+</option>
                                        <option value="-">-</option>
                                        <option value="*">×</option>
                                        <option value="/">÷</option>
                                        <option value="%">%</option>
                                        <option value="^">^</option>
                                    </select>
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">Valor B</label>
                                        <input type="number" id="calc-b" class="w-24 px-3 py-2 rounded bg-black/30 border border-white/20 text-center text-lg" value="3">
                                    </div>
                                    <button onclick="calculate()" class="btn-primary px-6 py-2 rounded-lg text-lg">=</button>
                                    <div class="text-3xl font-bold text-primary min-w-[80px] text-center" id="calc-result">?</div>
                                </div>
                                
                                <div class="mt-4 p-4 rounded bg-black/30">
                                    <h4 class="font-bold mb-2 text-sm">Expressão Completa:</h4>
                                    <div id="calc-expression" class="font-mono text-lg text-center text-gray-400">
                                        Aguardando cálculo...
                                    </div>
                                </div>
                            </div>

                            <div class="challenge-box">
                                <h3 class="text-lg font-bold mb-3 text-orange-400">Desafio: Expressões Complexas</h3>
                                <p class="mb-4">Calcule o valor de:</p>
                                <div class="text-center text-xl font-mono mb-4 p-4 rounded bg-black/30">
                                    (10 + 5) × 2 - 8 ÷ 4 + 3^2
                                </div>
                                <div class="flex justify-center gap-2">
                                    <input type="number" id="challenge-expr" class="w-32 px-4 py-2 rounded bg-black/30 border border-white/20 text-center text-xl" placeholder="?">
                                    <button onclick="checkExpression()" class="px-4 py-2 bg-orange-500/20 text-orange-400 rounded hover:bg-orange-500/30 transition">
                                        Verificar
                                    </button>
                                </div>
                                <div id="expr-feedback" class="mt-3 text-center hidden"></div>
                            </div>
                        </div>
                    `
                }
            ]
        },
    ]
};
// Function to generate content for remaining modules
function generateLessonContent(moduleId, moduleTitle, lessonIndex) {
    const topics = {
        3: [
            "Estruturas Condicionais Simples (Se/Então)",
            "Estruturas Condicionais Compostas (Senão)",
            "Estruturas de Múltipla Escolha (Caso/Escolha)",
            "Operadores Relacionais (>, <, ==, !=)",
            "Operadores Lógicos (E, OU, NÃO)"
        ],
        4: [
            "Estruturas de Repetição (Enquanto)",
            "Estruturas de Repetição (Repita/Até)",
            "Estruturas de Repetição (Para/Faça)",
            "Acumuladores e Contadores",
            "Loops Infinitos e Como Evitar"
        ],
        5: [
            "Vetores (Arrays Unidimensionais)",
            "Operações com Vetores",
            "Matrizes (Arrays Multidimensionais)",
            "Percorrendo Matrizes",
            "Strings como Vetores de Caracteres"
        ],
        6: [
            "Introdução à Modularização",
            "Procedimentos vs Funções",
            "Parâmetros e Argumentos",
            "Escopo de Variáveis (Local vs Global)",
            "Retorno de Valores"
        ],
        7: [
            "Planejamento do Jogo da Velha",
            "Estrutura de Dados do Tabuleiro",
            "Lógica de Verificação de Vitória",
            "Implementação da IA Simples",
            "Interface e Interação do Usuário"
        ],
        8: [
            "Algoritmos de Ordenação (Bubble Sort)",
            "Algoritmos de Busca Linear",
            "Algoritmos de Busca Binária",
            "Complexidade de Algoritmos (Básico)",
            "Otimização de Código"
        ],
        9: [
            "Introdução à Recursividade",
            "Funções Recursivas Simples",
            "Fatorial e Fibonacci Recursivos",
            "Pilha de Execução (Call Stack)",
            "Riscos da Recursividade (Stack Overflow)"
        ],
        10: [
            "Manipulação de Arquivos (Leitura)",
            "Manipulação de Arquivos (Escrita)",
            "Persistência de Dados",
            "Formatos de Dados (CSV, JSON)",
            "Tratamento de Erros em Arquivos"
        ],
        11: [
            "Introdução à Orientação a Objetos",
            "Classes e Objetos",
            "Atributos e Métodos",
            "Encapsulamento",
            "Construtores"
        ],
        12: [
            "Projeto Final: Sistema de Biblioteca",
            "Modelagem de Dados",
            "Implementação do Menu Principal",
            "Cadastro e Consulta",
            "Conclusão e Próximos Passos"
        ]
    };

    const lessonTitle = topics[moduleId] ? topics[moduleId][lessonIndex] : `Tópico Avançado ${lessonIndex + 1}`;

    return `
        <div class="space-y-6">
            <h2 class="text-3xl font-bold">${lessonTitle}</h2>
            
            <div class="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <p class="text-lg leading-relaxed">
                    Nesta aula, vamos explorar em profundidade os conceitos de <strong class="text-blue-400">${lessonTitle}</strong>.
                    Este tópico é fundamental para avançar no seu conhecimento de lógica de programação.
                </p>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
                <div class="glass p-6 rounded-xl">
                    <h3 class="text-xl font-bold mb-4 text-primary">Conceitos Chave</h3>
                    <ul class="space-y-3">
                        <li class="flex items-start gap-3">
                            <i class="fas fa-check-circle text-green-400 mt-1"></i>
                            <span>Definição e importância do conceito</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <i class="fas fa-check-circle text-green-400 mt-1"></i>
                            <span>Sintaxe e uso em Portugol</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <i class="fas fa-check-circle text-green-400 mt-1"></i>
                            <span>Exemplos práticos do dia a dia</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <i class="fas fa-check-circle text-green-400 mt-1"></i>
                            <span>Boas práticas e erros comuns</span>
                        </li>
                    </ul>
                </div>

                <div class="glass p-6 rounded-xl">
                    <h3 class="text-xl font-bold mb-4 text-primary">Exemplo de Código</h3>
                    <div class="code-editor p-4 text-sm">
                        <div class="text-gray-500">// Exemplo para ${lessonTitle}</div>
                        <div><span class="syntax-keyword">algoritmo</span> <span class="syntax-string">"Exemplo${moduleId}_${lessonIndex + 1}"</span></div>
                        <div class="mt-2 text-gray-400">// O código completo será apresentado na aula</div>
                        <div class="mt-2"><span class="syntax-keyword">inicio</span></div>
                        <div class="pl-4 text-gray-400">// Implementação aqui...</div>
                        <div><span class="syntax-keyword">fimalgoritmo</span></div>
                    </div>
                </div>
            </div>

            <div class="lab-box">
                <h3 class="text-lg font-bold mb-3">Laboratório Prático</h3>
                <p class="mb-4">Desenvolva uma solução utilizando os conceitos aprendidos:</p>
                <div class="p-4 rounded bg-black/30 border border-white/10 mb-4">
                    <h4 class="font-bold mb-2">Desafio:</h4>
                    <p class="text-sm text-gray-300">Crie um algoritmo que aplique ${lessonTitle} para resolver um problema real.</p>
                </div>
                <textarea class="w-full h-40 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="Escreva sua solução aqui..."></textarea>
                <button class="mt-3 btn-primary px-4 py-2 rounded text-sm">Verificar Solução</button>
            </div>
        </div>
    `;
}

// Generate remaining modules (3-12)
const moduleConfig = [
    { title: "Tomada de Decisão", icon: "fa-code-branch", color: "from-green-500 to-emerald-500", desc: "Estruturas condicionais e operadores lógicos" },
    { title: "Repetição e Ciclos", icon: "fa-sync", color: "from-orange-500 to-red-500", desc: "Loops e iterações (While, For)" },
    { title: "Estruturas de Dados", icon: "fa-layer-group", color: "from-indigo-500 to-blue-500", desc: "Vetores e Matrizes" },
    { title: "Modularização", icon: "fa-cubes", color: "from-pink-500 to-rose-500", desc: "Funções e Procedimentos" },
    { title: "Projeto: Jogo da Velha", icon: "fa-gamepad", color: "from-yellow-500 to-amber-500", desc: "Desenvolvimento de um jogo completo" },
    { title: "Algoritmos Clássicos", icon: "fa-sort-amount-down", color: "from-teal-500 to-cyan-500", desc: "Busca e Ordenação" },
    { title: "Recursividade", icon: "fa-infinity", color: "from-violet-500 to-purple-500", desc: "Funções que chamam a si mesmas" },
    { title: "Manipulação de Arquivos", icon: "fa-file-alt", color: "from-gray-500 to-slate-500", desc: "Lendo e escrevendo dados" },
    { title: "Orientação a Objetos", icon: "fa-project-diagram", color: "from-blue-600 to-indigo-600", desc: "Introdução ao paradigma OO" },
    { title: "Projeto Final", icon: "fa-rocket", color: "from-fuchsia-500 to-pink-600", desc: "Sistema completo de gestão" }
];

moduleConfig.forEach((config, index) => {
    const modId = index + 3;
    const module = {
        id: modId,
        title: `Módulo ${modId}: ${config.title}`,
        description: config.desc,
        icon: config.icon,
        color: config.color,
        lessons: []
    };

    // Add 5 lessons for each module
    for (let i = 0; i < 5; i++) {
        module.lessons.push({
            id: parseInt(`${modId}0${i + 1}`),
            title: `Aula ${((modId - 1) * 5) + i + 1}: Tópico ${i + 1}`,
            duration: "60 min",
            objectives: ["Objetivo 1", "Objetivo 2", "Objetivo 3"],
            content: generateLessonContent(modId, config.title, i)
        });
    }

    courseData.modules.push(module);
});

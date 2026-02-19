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

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-brain mr-2"></i>Fundamentos: Lógica Booleana
                                </h3>
                                <p class="mb-4">
                                    A <strong class="text-purple-400">lógica booleana</strong> é a base matemática da programação. 
                                    Todo processador trabalha com apenas dois estados: verdadeiro (1) e falso (0). 
                                    Desenvolvida por George Boole em 1847, ela é fundamental para circuitos digitais e programação.
                                </p>
                                
                                <div class="grid md:grid-cols-3 gap-4 mb-4">
                                    <div class="bg-black/30 p-4 rounded border border-blue-500/30">
                                        <h4 class="font-bold text-blue-400 mb-2 text-center">AND (E)</h4>
                                        <div class="text-xs font-mono space-y-1 text-center">
                                            <div class="text-green-400">V AND V = V ✓</div>
                                            <div class="text-red-400">V AND F = F ✗</div>
                                            <div class="text-red-400">F AND V = F ✗</div>
                                            <div class="text-red-400">F AND F = F ✗</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-3 text-center">Todas condições devem ser verdadeiras</p>
                                    </div>
                                    
                                    <div class="bg-black/30 p-4 rounded border border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-2 text-center">OR (OU)</h4>
                                        <div class="text-xs font-mono space-y-1 text-center">
                                            <div class="text-green-400">V OR V = V ✓</div>
                                            <div class="text-green-400">V OR F = V ✓</div>
                                            <div class="text-green-400">F OR V = V ✓</div>
                                            <div class="text-red-400">F OR F = F ✗</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-3 text-center">Pelo menos uma deve ser verdadeira</p>
                                    </div>
                                    
                                    <div class="bg-black/30 p-4 rounded border border-red-500/30">
                                        <h4 class="font-bold text-red-400 mb-2 text-center">NOT (NÃO)</h4>
                                        <div class="text-xs font-mono space-y-1 text-center">
                                            <div class="text-green-400">NOT V = F</div>
                                            <div class="text-green-400">NOT F = V</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-3 text-center">Inverte o valor lógico</p>
                                    </div>
                                </div>

                                <div class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded border border-blue-500/20">
                                    <p class="text-sm"><strong>💡 Exemplo Real:</strong> "Se está CHOVENDO <strong class="text-blue-400">E</strong> está FRIO, então levar casaco" - ambas condições precisam ser verdadeiras!</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-orange-500">
                                <h3 class="text-xl font-bold mb-4 text-orange-400">
                                    <i class="fas fa-exchange-alt mr-2"></i>Da Matemática ao Código
                                </h3>
                                <p class="mb-4">
                                    Cada expressão lógica em matemática tem seu equivalente direto em programação. 
                                    Entender essa conexão é fundamental para criar algoritmos eficientes.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="bg-blue-500/10 p-4 rounded border border-blue-500/30">
                                        <h4 class="font-bold mb-3 text-blue-400">📐 Lógica Matemática</h4>
                                        <div class="font-mono text-sm space-y-2">
                                            <div class="bg-black/30 p-2 rounded">
                                                <div class="text-gray-400">P: "Está chovendo"</div>
                                                <div class="text-gray-400">Q: "Levo guarda-chuva"</div>
                                                <div class="text-green-400 mt-2">P → Q</div>
                                                <div class="text-xs text-gray-500">(Se P então Q)</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-purple-500/10 p-4 rounded border border-purple-500/30">
                                        <h4 class="font-bold mb-3 text-purple-400">💻 Portugol</h4>
                                        <div class="font-mono text-sm space-y-2">
                                            <div class="bg-black/30 p-2 rounded">
                                                <div class="text-gray-400">estaChovendo ← <span class="text-green-400">verdadeiro</span></div>
                                                <div class="text-gray-400">levoGuardaChuva ← <span class="text-red-400">falso</span></div>
                                                <div class="text-cyan-400 mt-2">se (estaChovendo) entao</div>
                                                <div class="pl-4 text-green-400">levoGuardaChuva ← verdadeiro</div>
                                                <div class="text-cyan-400">fimse</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 p-4 rounded border border-orange-500/20">
                                    <p class="text-sm"><strong>🎯 Insight:</strong> Programar é traduzir lógica matemática para uma linguagem que o computador entende!</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-yellow-500">
                                <h3 class="text-xl font-bold mb-4 text-yellow-400">
                                    <i class="fas fa-tachometer-alt mr-2"></i>Eficiência e Complexidade
                                </h3>
                                <p class="mb-4">
                                    Um algoritmo pode estar <strong class="text-green-400">correto</strong> mas ser <strong class="text-red-400">ineficiente</strong>.
                                    A diferença pode ser entre esperar 1 segundo ou 1 hora para o mesmo resultado!
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="bg-red-500/10 p-5 rounded border-2 border-red-500/30">
                                        <div class="flex items-center gap-2 mb-3">
                                            <i class="fas fa-snail text-2xl text-red-400"></i>
                                            <h4 class="font-bold text-red-400 text-lg">Algoritmo Lento</h4>
                                        </div>
                                        <p class="text-sm mb-3">Encontrar nome "Maria" em lista de 1000 pessoas:</p>
                                        <div class="font-mono text-xs bg-black/40 p-3 rounded space-y-1">
                                            <div>1. Verificar pessoa 1</div>
                                            <div>2. Verificar pessoa 2</div>
                                            <div>3. Verificar pessoa 3</div>
                                            <div class="text-gray-500">...</div>
                                            <div>998. Verificar pessoa 998</div>
                                            <div class="text-green-400">999. Encontrou "Maria"!</div>
                                            <div class="mt-3 text-red-400 font-bold">⏱️ Até 1000 comparações</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-green-500/10 p-5 rounded border-2 border-green-500/30">
                                        <div class="flex items-center gap-2 mb-3">
                                            <i class="fas fa-rocket text-2xl text-green-400"></i>
                                            <h4 class="font-bold text-green-400 text-lg">Algoritmo Rápido</h4>
                                        </div>
                                        <p class="text-sm mb-3">Lista ordenada alfabeticamente (busca binária):</p>
                                        <div class="font-mono text-xs bg-black/40 p-3 rounded space-y-1">
                                            <div>1. Meio = pessoa 500 (M &gt; L)</div>
                                            <div>2. Meio = pessoa 750 (M &lt; P)</div>
                                            <div>3. Meio = pessoa 625 (M &lt; N)</div>
                                            <div class="text-gray-500">...</div>
                                            <div class="text-green-400">10. Encontrou "Maria"!</div>
                                            <div class="mt-3 text-green-400 font-bold">⚡ Apenas ~10 comparações</div>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 p-4 rounded border border-yellow-500/20">
                                    <p class="text-sm">
                                        <strong>📊 Diferença Real:</strong> Para 1 milhão de itens, o algoritmo lento faz até 1.000.000 comparações, 
                                        enquanto o rápido faz apenas 20! Isso é a diferença entre 1 hora e 0.001 segundos.
                                    </p>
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

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-cyan-500">
                                <h3 class="text-xl font-bold mb-4 text-cyan-400">
                                    <i class="fas fa-lightbulb mr-2"></i>O Que É Pensamento Computacional?
                                </h3>
                                <p class="mb-4">
                                    Cunhado por <strong class="text-cyan-400">Jeannette Wing em 2006</strong>, 
                                    o pensamento computacional é uma abordagem para resolver problemas, 
                                    projetar sistemas e entender comportamentos humanos baseando-se em 
                                    conceitos fundamentais da ciência da computação.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="bg-red-500/10 p-4 rounded border border-red-500/30">
                                        <h4 class="font-bold text-red-400 mb-3">🧠 Pensamento Humano</h4>
                                        <ul class="text-sm space-y-2">
                                            <li class="flex items-start"><span class="mr-2">•</span> Intuitivo e criativo</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Baseado em experiências passadas</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Flexível mas por vezes impreciso</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Trabalha bem com ambiguidade</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="bg-green-500/10 p-4 rounded border border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-3">💻 Pensamento Computacional</h4>
                                        <ul class="text-sm space-y-2">
                                            <li class="flex items-start"><span class="mr-2">•</span> Lógico e estruturado</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Baseado em processos definidos</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Preciso e repetível</li>
                                            <li class="flex items-start"><span class="mr-2">•</span> Requer instruções claras</li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-4 rounded border border-cyan-500/20">
                                    <p class="text-sm"><strong>💡 Não é só para programadores!</strong> Médicos usam para diagnosticar doenças, 
                                    arquitetos para planejar prédios, músicos para compor, chefs para criar receitas!</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-blue-500">
                                <h3 class="text-xl font-bold mb-4 text-blue-400">
                                    <i class="fas fa-sitemap mr-2"></i>Decomposição: Duas Abordagens
                                </h3>
                                <p class="mb-4">
                                    Decomposição é dividir um problema complexo em partes menores e mais gerenciáveis. 
                                    Existem duas estratégias principais:
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-6 mb-4">
                                    <div class="bg-blue-500/10 p-5 rounded border-2 border-blue-500/30">
                                        <div class="flex items-center gap-2 mb-3">
                                            <i class="fas fa-arrow-down text-2xl text-blue-400"></i>
                                            <h4 class="font-bold text-blue-400 text-lg">Top-Down</h4>
                                        </div>
                                        <p class="text-sm mb-3">Do geral para o específico - "Divide e Conquista"</p>
                                        <div class="font-mono text-xs bg-black/40 p-3 rounded space-y-1">
                                            <div class="text-blue-400 font-bold">📦 Fazer Viagem</div>
                                            <div class="pl-3">├─ 🗺️ Planejar Rota</div>
                                            <div class="pl-6 text-gray-400">│ ├─ Escolher destino</div>
                                            <div class="pl-6 text-gray-400">│ └─ Calcular km</div>
                                            <div class="pl-3">├─ 🚗 Preparar Carro</div>
                                            <div class="pl-6 text-gray-400">│ ├─ Abastecer</div>
                                            <div class="pl-6 text-gray-400">│ └─ Verificar pneus</div>
                                            <div class="pl-3">└─ 🛣️ Executar Viagem</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-green-500/10 p-5 rounded border-2 border-green-500/30">
                                        <div class="flex items-center gap-2 mb-3">
                                            <i class="fas fa-arrow-up text-2xl text-green-400"></i>
                                            <h4 class="font-bold text-green-400 text-lg">Bottom-Up</h4>
                                        </div>
                                        <p class="text-sm mb-3">Do específico para o geral - "Construir Blocos"</p>
                                        <div class="font-mono text-xs bg-black/40 p-3 rounded space-y-1">
                                            <div class="text-gray-400 mb-2">Componentes prontos:</div>
                                            <div class="pl-3 text-green-400">✓ Gasolina</div>
                                            <div class="pl-3 text-green-400">✓ Pneus OK</div>
                                            <div class="pl-3 text-green-400">✓ GPS configurado</div>
                                            <div class="pl-3 text-green-400">✓ Lanche pronto</div>
                                            <div class="mt-2 text-orange-400">↑ = "Carro Pronto"</div>
                                            <div class="text-orange-400">↑ = "Viagem Completa"</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded border border-blue-500/20">
                                    <p class="text-sm"><strong>🗺️ Google Maps:</strong> Decomposição top-down em: 
                                    Carregar mapa → Calcular distâncias → Considerar trânsito → 
                                    Otimizar tempo → Renderizar rota visual.</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-th mr-2"></i>Padrões e Abstração em Ação
                                </h3>
                                <p class="mb-4">
                                    Reconhecer <strong>padrões</strong> nos permite reutilizar soluções. 
                                    A <strong>abstração</strong> nos ajuda a focar no essencial.
                                </p>
                                
                                <h4 class="font-bold text-lg mb-3 text-pink-400">Tipos de Padrões</h4>
                                <div class="grid md:grid-cols-3 gap-4 mb-6">
                                    <div class="bg-black/30 p-4 rounded border border-pink-500/30">
                                        <h5 class="font-bold text-pink-400 mb-2 text-sm">📊 Sequenciais</h5>
                                        <div class="text-xs space-y-1">
                                            <div class="font-mono">1,1,2,3,5,8...</div>
                                            <div class="font-mono">2,3,5,7,11...</div>
                                            <div class="text-gray-500 mt-2">Item depende do anterior</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-black/30 p-4 rounded border border-cyan-500/30">
                                        <h5 class="font-bold text-cyan-400 mb-2 text-sm">🏗️ Estruturais</h5>
                                        <div class="text-xs space-y-1">
                                            <div>Árvores, Listas</div>
                                            <div>Grafos, Pilhas</div>
                                            <div class="text-gray-500 mt-2">Organização de dados</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-black/30 p-4 rounded border border-orange-500/30">
                                        <h5 class="font-bold text-orange-400 mb-2 text-sm">🔁 Comportamentais</h5>
                                        <div class="text-xs space-y-1">
                                            <div>Repetição (loops)</div>
                                            <div>Recursão</div>
                                            <div class="text-gray-500 mt-2">Processos que se repetem</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <h4 class="font-bold text-lg mb-3 text-purple-400">Níveis de Abstração</h4>
                                <div class="flex flex-col gap-2">
                                    <div class="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-3 rounded border-l-4 border-purple-500">
                                        <strong class="text-purple-400">Python:</strong> <code class="text-xs ml-2">print("Olá")</code>
                                    </div>
                                    <div class="bg-gradient-to-r from-blue-500/15 to-purple-500/15 p-3 rounded border-l-4 border-blue-500">
                                        <strong class="text-blue-400">C:</strong> <code class="text-xs ml-2">printf("Olá\n");</code>
                                    </div>
                                    <div class="bg-gradient-to-r from-green-500/15 to-blue-500/15 p-3 rounded border-l-4 border-green-500">
                                        <strong class="text-green-400">Assembly:</strong> <code class="text-xs ml-2">MOV AX, msg</code>
                                    </div>
                                    <div class="bg-gradient-to-r from-yellow-500/10 to-green-500/10 p-3 rounded border-l-4 border-yellow-500">
                                        <strong class="text-yellow-400">Binário:</strong> <code class="text-xs ml-2">01001000...</code>
                                    </div>
                                    <div class="bg-gradient-to-r from-red-500/10 to-yellow-500/10 p-3 rounded border-l-4 border-red-500">
                                        <strong class="text-red-400">Hardware:</strong> <code class="text-xs ml-2">Sinais 5V/0V</code>
                                    </div>
                                </div>
                                
                                <div class="mt-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-4 rounded border border-purple-500/20">
                                    <p class="text-sm"><strong>🎬 Netflix:</strong> Usa <em>padrões</em> do que você assistiu, 
                                    <em>ignora</em> detalhes irrelevantes (ano) e <em>foca</em> no essencial (gênero, atores).</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-orange-500">
                                <h3 class="text-xl font-bold mb-4 text-orange-400">
                                    <i class="fas fa-code mr-2"></i>Algoritmos como Receitas Otimizadas
                                </h3>
                                <p class="mb-4">
                                    Algoritmos são a <strong>implementação</strong> dos três pilares anteriores. 
                                    Um bom algoritmo combina decomposição, padrões e abstração de forma eficiente.
                                </p>
                                
                                <h4 class="font-bold mb-3 text-orange-400">✅ Características de Bons Algoritmos</h4>
                                <div class="grid md:grid-cols-2 gap-3 mb-4">
                                    <div class="flex items-start gap-3 p-3 bg-green-500/10 rounded border border-green-500/30">
                                        <i class="fas fa-check-circle text-green-400 text-xl mt-0.5"></i>
                                        <div>
                                            <strong class="text-green-400">Correto:</strong>
                                            <p class="text-xs text-gray-400">Sempre produz resultado certo</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 bg-blue-500/10 rounded border border-blue-500/30">
                                        <i class="fas fa-tachometer-alt text-blue-400 text-xl mt-0.5"></i>
                                        <div>
                                            <strong class="text-blue-400">Eficiente:</strong>
                                            <p class="text-xs text-gray-400">Usa menos recursos</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 bg-purple-500/10 rounded border border-purple-500/30">
                                        <i class="fas fa-book-open text-purple-400 text-xl mt-0.5"></i>
                                        <div>
                                            <strong class="text-purple-400">Legível:</strong>
                                            <p class="text-xs text-gray-400">Outros entendem facilmente</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-3 p-3 bg-pink-500/10 rounded border border-pink-500/30">
                                        <i class="fas fa-recycle text-pink-400 text-xl mt-0.5"></i>
                                        <div>
                                            <strong class="text-pink-400">Reutilizável:</strong>
                                            <p class="text-xs text-gray-400">Serve para casos similares</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-gradient-to-r from-orange-500/10 to-red-500/10 p-5 rounded border border-orange-500/30">
                                    <h4 class="font-bold text-orange-400 mb-3 flex items-center gap-2">
                                        <i class="fab fa-instagram text-xl"></i> Exemplo: Feed do Instagram
                                    </h4>
                                    <div class="space-y-2 text-sm">
                                        <div class="flex items-start gap-2">
                                            <span class="text-blue-400">📦</span>
                                            <div><strong>Decomposição:</strong> Critérios (recência, likes, comentários, tempo)</div>
                                        </div>
                                        <div class="flex items-start gap-2">
                                            <span class="text-purple-400">🔍</span>
                                            <div><strong>Padrões:</strong> O que você costuma curtir e comentar</div>
                                        </div>
                                        <div class="flex items-start gap-2">
                                            <span class="text-pink-400">🎯</span>
                                            <div><strong>Abstração:</strong> Ignorar posts de contas que não interage</div>
                                        </div>
                                        <div class="flex items-start gap-2">
                                            <span class="text-orange-400">⚡</span>
                                            <div><strong>Algoritmo:</strong> Combinar em pontuação e ordenar</div>
                                        </div>
                                    </div>
                                    <div class="mt-3 text-xs text-gray-400 bg-black/30 p-2 rounded">
                                        💡 Resultado: Você vê primeiro o que tem maior chance de te interessar!
                                    </div>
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
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-cyan-500">
                                <h3 class="text-xl font-bold mb-4 text-cyan-400">
                                    <i class="fas fa-history mr-2"></i>História das Notações Algorítmicas
                                </h3>
                                <p class="mb-4">
                                    A forma como representamos algoritmos evoluiu ao longo do tempo.
                                </p>
                                
                                <div class="relative">
                                    <div class="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-purple-500"></div>
                                    
                                    <div class="ml-8 space-y-4">
                                        <div class="relative">
                                            <div class="absolute -left-10 w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-xs font-bold">50</div>
                                            <div class="glass p-3 rounded">
                                                <h4 class="font-bold text-cyan-400 text-sm mb-1">Anos 1950</h4>
                                                <p class="text-xs text-gray-400">Primeiros fluxogramas (Goldstine & von Neumann)</p>
                                            </div>
                                        </div>
                                        
                                        <div class="relative">
                                            <div class="absolute -left-10 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">60</div>
                                            <div class="glass p-3 rounded">
                                                <h4 class="font-bold text-blue-400 text-sm mb-1">Anos 1960</h4>
                                                <p class="text-xs text-gray-400">ALGOL introduz pseudocódigo estruturado</p>
                                            </div>
                                        </div>
                                        
                                        <div class="relative">
                                            <div class="absolute -left-10 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold">70</div>
                                            <div class="glass p-3 rounded">
                                                <h4 class="font-bold text-purple-400 text-sm mb-1">Anos 1970</h4>
                                                <p class="text-xs text-gray-400">Digramas Nassi-Shneiderman (código estruturado)</p>
                                            </div>
                                        </div>
                                        
                                        <div class="relative">
                                            <div class="absolute -left-10 w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center text-xs font-bold">24</div>
                                            <div class="glass p-3 rounded">
                                                <h4 class="font-bold text-pink-400 text-sm mb-1">Atualidade</h4>
                                                <p class="text-xs text-gray-400">Scratch, Blockly - programação com blocos visuais</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-blue-500">
                                <h3 class="text-xl font-bold mb-4 text-blue-400">
                                    <i class="fas fa-users mr-2"></i>Por Que Múltiplas Representações?
                                </h3>
                                <p class="mb-4">
                                    Cada formato serve a um <strong>público diferente</strong>.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="space-y-2">
                                        <div class="bg-green-500/10 p-3 rounded border-l-4 border-green-500">
                                            <div class="flex items-center gap-2 mb-1">
                                                <i class="fas fa-user text-green-400 text-sm"></i>
                                                <h4 class="font-bold text-green-400 text-sm">Clientes</h4>
                                            </div>
                                            <p class="text-xs"><strong>Formato:</strong> Linguagem Natural</p>
                                        </div>
                                        
                                        <div class="bg-purple-500/10 p-3 rounded border-l-4 border-purple-500">
                                            <div class="flex items-center gap-2 mb-1">
                                                <i class="fas fa-chart-line text-purple-400 text-sm"></i>
                                                <h4 class="font-bold text-purple-400 text-sm">Gerentes</h4>
                                            </div>
                                            <p class="text-xs"><strong>Formato:</strong> Fluxogramas</p>
                                        </div>
                                    </div>
                                    
                                    <div class="space-y-2">
                                        <div class="bg-orange-500/10 p-3 rounded border-l-4 border-orange-500">
                                            <div class="flex items-center gap-2 mb-1">
                                                <i class="fas fa-code text-orange-400 text-sm"></i>
                                                <h4 class="font-bold text-orange-400 text-sm">Programadores</h4>
                                            </div>
                                            <p class="text-xs"><strong>Formato:</strong> Pseudocódigo</p>
                                        </div>
                                        
                                        <div class="bg-red-500/10 p-3 rounded border-l-4 border-red-500">
                                            <div class="flex items-center gap-2 mb-1">
                                                <i class="fas fa-microchip text-red-400 text-sm"></i>
                                                <h4 class="font-bold text-red-400 text-sm">Máquinas</h4>
                                            </div>
                                            <p class="text-xs"><strong>Formato:</strong> Código Real (Python, Java...)</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded border border-blue-500/20">
                                    <p class="text-sm"><strong>💼 Microsoft:</strong> Requirements Doc → Flowchart → Pseudocode → C# Code</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-balance-scale mr-2"></i>Legibilidade vs Complexidade
                                </h3>
                                <p class="mb-4">
                                    Fluxogramas têm um <strong>limite de escalabilidade</strong>.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="bg-green-500/10 p-4 rounded border-2 border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-2">✅ Bom Para</h4>
                                        <ul class="text-sm space-y-1">
                                            <li>• Até ~20 blocos</li>
                                            <li>• Muitas decisões</li>
                                            <li>• Múltiplos caminhos</li>
                                            <li>• Apresentações</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="bg-red-500/10 p-4 rounded border-2 border-red-500/30">
                                        <h4 class="font-bold text-red-400 mb-2">❌ Ruim Para</h4>
                                        <ul class="text-sm space-y-1">
                                            <li>• Muito longo (50+ blocos)</li>
                                            <li>• Loops aninhados</li>
                                            <li>• Muitas variáveis</li>
                                            <li>• Detalhes técnicos</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div class="mt-3 bg-purple-500/10 p-3 rounded">
                                    <p class="text-sm"><strong>📏 Regra:</strong> Se não cabe em 1 página, use pseudocódigo!</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-orange-500">
                                <h3 class="text-xl font-bold mb-4 text-orange-400">
                                    <i class="fas fa-exchange-alt mr-2"></i>Tradução Entre Formatos
                                </h3>
                                <p class="mb-3 text-sm">
                                    <strong>Problema:</strong> Verificar se número é par
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-3">
                                    <div class="bg-blue-500/10 p-3 rounded border border-blue-500/30">
                                        <h4 class="font-bold text-blue-400 mb-2 text-sm">1️⃣ Linguagem Natural</h4>
                                        <div class="text-xs space-y-1">
                                            <div>1. Ler número</div>
                                            <div>2. Se resto da divisão por 2 = 0:</div>
                                            <div class="pl-4">→ Mostrar "Par"</div>
                                            <div>3. Senão: Mostrar "Ímpar"</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-purple-500/10 p-3 rounded border border-purple-500/30">
                                        <h4 class="font-bold text-purple-400 mb-2 text-sm">2️⃣ Fluxograma</h4>
                                        <div class="flex flex-col items-center text-xs space-y-1">
                                            <div class="px-3 py-1 bg-green-500/30 border border-green-500 rounded-full">Início</div>
                                            <div class="h-2 w-0.5 bg-white/30"></div>
                                            <div class="px-3 py-1 bg-blue-500/30 border border-blue-500">Ler n</div>
                                            <div class="h-2 w-0.5 bg-white/30"></div>
                                            <div class="w-12 h-12 bg-yellow-500/30 border border-yellow-500 transform rotate-45 flex items-center justify-center">
                                                <span class="transform -rotate-45">n%2=0?</span>
                                            </div>
                                            <div class="text-xs text-gray-400">Sim↓ / Não→</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-orange-500/10 p-3 rounded border border-orange-500/30">
                                        <h4 class="font-bold text-orange-400 mb-2 text-sm">3️⃣ Portugol</h4>
                                        <div class="code-editor text-xs">
                                            <div><span class="syntax-keyword">leia</span>(n)</div>
                                            <div><span class="syntax-keyword">se</span> (n % 2 = 0)</div>
                                            <div class="pl-3"><span class="syntax-keyword">escreva</span>("Par")</div>
                                            <div><span class="syntax-keyword">senao</span></div>
                                            <div class="pl-3"><span class="syntax-keyword">escreva</span>("Ímpar")</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-pink-500/10 p-3 rounded border border-pink-500/30">
                                        <h4 class="font-bold text-pink-400 mb-2 text-sm">4️⃣ Python</h4>
                                        <div class="code-editor text-xs">
                                            <div>n = <span class="syntax-keyword">int</span>(<span class="syntax-keyword">input</span>())</div>
                                            <div><span class="syntax-keyword">if</span> n % 2 == 0:</div>
                                            <div class="pl-3"><span class="syntax-keyword">print</span>("Par")</div>
                                            <div><span class="syntax-keyword">else</span>:</div>
                                            <div class="pl-3"><span class="syntax-keyword">print</span>("Ímpar")</div>
                                        </div>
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
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-cyan-500">
                                <h3 class="text-xl font-bold mb-4 text-cyan-400">
                                    <i class="fas fa-question-circle mr-2"></i>O Que É Pseudocódigo?
                                </h3>
                                <p class="mb-4">
                                    Pseudocódigo é uma <strong>linguagem intermediária</strong> entre o pensamento humano e o código de máquina.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="bg-green-500/10 p-4 rounded border-l-4 border-green-500">
                                        <h4 class="font-bold text-green-400 mb-2">✅ Por Que Existe?</h4>
                                        <ul class="text-sm space-y-1">
                                            <li>• Focar em <strong>lógica</strong>, não sintaxe</li>
                                            <li>• Mais fácil de aprender que linguagens reais</li>
                                            <li>• Independente de tecnologia</li>
                                            <li>• Facilita planejamento de algoritmos</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="bg-red-500/10 p-4 rounded border-l-4 border-red-500">
                                        <h4 class="font-bold text-red-400 mb-2">⚠️ Limitações</h4>
                                        <ul class="text-sm space-y-1">
                                            <li>• Não executa diretamente</li>
                                            <li>• Precisa de "simulador"</li>
                                            <li>• Menos recursos que linguagens reais</li>
                                            <li>• Eventualmente precisa migrar</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-4 rounded border border-cyan-500/20">
                                    <h4 class="font-bold text-cyan-400 mb-2">📝 Comparação: Mesmo Comando em 4 Linguagens</h4>
                                    <div class="grid md:grid-cols-2 gap-2 text-xs">
                                        <div class="bg-black/30 p-2 rounded">
                                            <div class="text-orange-400 font-bold mb-1">Portugol:</div>
                                            <div class="code-editor"><span class="syntax-keyword">escreva</span>("Olá")</div>
                                        </div>
                                        <div class="bg-black/30 p-2 rounded">
                                            <div class="text-yellow-400 font-bold mb-1">Python:</div>
                                            <div class="code-editor"><span class="syntax-keyword">print</span>("Olá")</div>
                                        </div>
                                        <div class="bg-black/30 p-2 rounded">
                                            <div class="text-blue-400 font-bold mb-1">Java:</div>
                                            <div class="code-editor">System.out.<span class="syntax-keyword">println</span>("Olá");</div>
                                        </div>
                                        <div class="bg-black/30 p-2 rounded">
                                            <div class="text-purple-400 font-bold mb-1">C++:</div>
                                            <div class="code-editor">std::cout &lt;&lt; "Olá";</div>
                                        </div>
                                    </div>
                                    <p class="text-sm mt-2"><strong>💡 Insight:</strong> Portugol é ~80% similar ao Python!</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-blue-500">
                                <h3 class="text-xl font-bold mb-4 text-blue-400">
                                    <i class="fas fa-brain mr-2"></i>Da Ideia ao Código: O Processo
                                </h3>
                                <p class="mb-4">
                                    Todo código passa por <strong>4 etapas mentais</strong> antes de ser escrito.
                                </p>
                                
                                <div class="space-y-3">
                                    <div class="bg-green-500/10 p-4 rounded border-l-4 border-green-500">
                                        <div class="flex items-center gap-2 mb-2">
                                            <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">1</div>
                                            <h4 class="font-bold text-green-400">Entender o Problema</h4>
                                        </div>
                                        <p class="text-sm text-gray-400">Ler com atenção e identificar <strong>entrada</strong> e <strong>saída</strong></p>
                                    </div>
                                    
                                    <div class="bg-blue-500/10 p-4 rounded border-l-4 border-blue-500">
                                        <div class="flex items-center gap-2 mb-2">
                                            <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">2</div>
                                            <h4 class="font-bold text-blue-400">Planejar a Solução</h4>
                                        </div>
                                        <p class="text-sm text-gray-400">Pensar mental or escreverhttps://en.wikipedia.org/wiki/Pseudocode no <strong>passo-a-passo</strong> necessário</p>
                                    </div>
                                    
                                    <div class="bg-purple-500/10 p-4 rounded border-l-4 border-purple-500">
                                        <div class="flex items-center gap-2 mb-2">
                                            <div class="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">3</div>
                                            <h4 class="font-bold text-purple-400">Escrever Pseudocódigo</h4>
                                        </div>
                                        <p class="text-sm text-gray-400">Formalizar a solução usando estrutura do Portugol</p>
                                    </div>
                                    
                                    <div class="bg-orange-500/10 p-4 rounded border-l-4 border-orange-500">
                                        <div class="flex items-center gap-2 mb-2">
                                            <div class="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">4</div>
                                            <h4 class="font-bold text-orange-400">Testar Mentalmente</h4>
                                        </div>
                                        <p class="text-sm text-gray-400">Simular com <strong>valores exemplo</strong> para verificar lógica</p>
                                    </div>
                                </div>
                                
                                <div class="mt-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded border border-blue-500/20">
                                    <h4 class="font-bold text-blue-400 mb-2">📐 Exemplo: Calcular área de círculo</h4>
                                    <div class="grid md:grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <p class="font-bold text-green-400 mb-1">1️⃣ Entender:</p>
                                            <p class="text-xs">Entrada: raio | Saída: área</p>
                                        </div>
                                        <div>
                                            <p class="font-bold text-blue-400 mb-1">2️⃣ Planejar:</p>
                                            <p class="text-xs">Usar fórmula: π × r²</p>
                                        </div>
                                        <div>
                                            <p class="font-bold text-purple-400 mb-1">3️⃣ Codificar:</p>
                                            <div class="code-editor text-xs">area ← 3.14 * raio * raio</div>
                                        </div>
                                        <div>
                                            <p class="font-bold text-orange-400 mb-1">4️⃣ Testar:</p>
                                            <p class="text-xs">raio=2 → área=12.56 ✓</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-cogs mr-2"></i>Compilador vs Interpretador
                                </h3>
                                <p class="mb-4">
                                    Existem <strong>duas formas</strong> de transformar código em programa executável.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="bg-blue-500/10 p-4 rounded border-2 border-blue-500/30">
                                        <h4 class="font-bold text-blue-400 mb-3 flex items-center gap-2">
                                            <i class="fas fa-book"></i> Compilador
                                        </h4>
                                        <p class="text-sm mb-3">Traduz <strong>TUDO de uma vez</strong> antes de executar</p>
                                        <div class="bg-black/30 p-3 rounded text-xs space-y-1 mb-3">
                                            <div>Código fonte → 📖 Compilador →</div>
                                            <div>→ Arquivo executável (.exe)</div>
                                            <div class="text-gray-500 mt-2">// Executa muito rápido</div>
                                        </div>
                                        <div class="text-xs space-y-1">
                                            <div class="text-green-400">✅ Muito rápido</div>
                                            <div class="text-red-400">❌ Precisa recompilar</div>
                                            <div class="text-gray-400">Exemplos: C, C++, Java</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-orange-500/10 p-4 rounded border-2 border-orange-500/30">
                                        <h4 class="font-bold text-orange-400 mb-3 flex items-center gap-2">
                                            <i class="fas fa-play"></i> Interpretador
                                        </h4>
                                        <p class="text-sm mb-3">Lê e executa <strong>linha por linha</strong></p>
                                        <div class="bg-black/30 p-3 rounded text-xs space-y-1 mb-3">
                                            <div>Linha 1 → 🎯 Executa</div>
                                            <div>Linha 2 → 🎯 Executa</div>
                                            <div>Linha 3 → 🎯 Executa...</div>
                                            <div class="text-gray-500 mt-2">// Executa direto</div>
                                        </div>
                                        <div class="text-xs space-y-1">
                                            <div class="text-green-400">✅ Fácil testar</div>
                                            <div class="text-red-400">❌ Mais lento</div>
                                            <div class="text-gray-400">Exemplos: Python, JavaScript, <strong>Portugol</strong></div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="mt-4 bg-purple-500/10 p-3 rounded">
                                    <p class="text-sm"><strong>📚 Analogia:</strong> Compilador = Traduzir livro inteiro antes de ler | Interpretador = Tradutor simultâneo</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-orange-500">
                                <h3 class="text-xl font-bold mb-4 text-orange-400">
                                    <i class="fas fa-i-cursor mr-2"></i>Convenções de Nomenclatura
                                </h3>
                                <p class="mb-4">
                                    Escolher <strong>bons nomes</strong> torna o código mais legível.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mb-4">
                                    <div class="bg-green-500/10 p-4 rounded border-2 border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-2">✅ Nomes Descritivos</h4>
                                        <div class="space-y-2 text-sm">
                                            <div class="code-editor"><span class="syntax-keyword">var</span> salarioMensal: real</div>
                                            <div class="code-editor"><span class="syntax-keyword">var</span> idadeAluno: inteiro</div>
                                            <div class="code-editor"><span class="syntax-keyword">var</span> notaFinal: real</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-2">Fácil entender o propósito!</p>
                                    </div>
                                    
                                    <div class="bg-red-500/10 p-4 rounded border-2 border-red-500/30">
                                        <h4 class="font-bold text-red-400 mb-2">❌ Nomes Vagos</h4>
                                        <div class="space-y-2 text-sm">
                                            <div class="code-editor"><span class="syntax-keyword">var</span> x: real</div>
                                            <div class="code-editor"><span class="syntax-keyword">var</span> valor: inteiro</div>
                                            <div class="code-editor"><span class="syntax-keyword">var</span> a1: real</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-2">Difícil saber o que é!</p>
                                    </div>
                                </div>
                                
                                <div class="bg-orange-500/10 p-4 rounded border border-orange-500/20 mb-4">
                                    <h4 class="font-bold text-orange-400 mb-2">📝 Padrões de Escrita</h4>
                                    <div class="grid md:grid-cols-3 gap-2 text-sm">
                                        <div>
                                            <div class="font-bold text-blue-400">camelCase</div>
                                            <div class="code-editor text-xs">nomeDoProduto</div>
                                        </div>
                                        <div>
                                            <div class="font-bold text-purple-400">snake_case</div>
                                            <div class="code-editor text-xs">nome_do_produto</div>
                                        </div>
                                        <div>
                                            <div class="font-bold text-pink-400">PascalCase</div>
                                            <div class="code-editor text-xs">NomeDoProduto</div>
                                        </div>
                                    </div>
                                    <p class="text-xs mt-2"><strong>Portugol:</strong> Maioria usa camelCase</p>
                                </div>
                                
                                <div class="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-4 rounded border border-green-500/20">
                                    <h4 class="font-bold text-green-400 mb-2 flex items-center gap-2">
                                        <i class="fab fa-whatsapp text-xl"></i> WhatsApp: Código Real
                                    </h4>
                                    <p class="text-sm mb-2">No código do WhatsApp:</p>
                                    <div class="grid md:grid-cols-2 gap-2 text-xs">
                                        <div class="bg-green-500/20 p-2 rounded">
                                            <div class="code-editor"><span class="text-green-400">mensagemRecebida</span></div>
                                            <div class="text-gray-400">✓ Claro e descritivo</div>
                                        </div>
                                        <div class="bg-red-500/20 p-2 rounded">
                                            <div class="code-editor"><span class="text-red-400">msgRec</span></div>
                                            <div class="text-gray-400">✗ Abreviado e confuso</div>
                                        </div>
                                    </div>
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

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-cyan-500">
                                <h3 class="text-xl font-bold mb-4 text-cyan-400">
                                    <i class="fas fa-sitemap mr-2"></i>Metodologias de Desenvolvimento
                                </h3>
                                <p class="mb-4">
                                    Profissionais usam <strong>metodologias</strong> para organizar o desenvolvimento.
                                </p>
                                
                                <div class="grid md:grid-cols-3 gap-3 mb-3">
                                    <div class="bg-blue-500/10 p-3 rounded border-2 border-blue-500/30">
                                        <h4 class="font-bold text-blue-400 mb-2 text-sm">Cascata</h4>
                                        <p class="text-xs mb-2">Linear e sequencial</p>
                                        <div class="text-xs space-y-1 bg-black/30 p-2 rounded">
                                            <div>1. Análise ↓</div>
                                            <div>2. Design ↓</div>
                                            <div>3. Código ↓</div>
                                            <div>4. Teste ↓</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-green-500/10 p-3 rounded border-2 border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-2 text-sm">Ágil/Scrum</h4>
                                        <p class="text-xs mb-2">Ciclos curtos iterativos</p>
                                        <div class="text-xs space-y-1 bg-black/30 p-2 rounded">
                                            <div>Sprint 1 ↻</div>
                                            <div>Sprint 2 ↻</div>
                                            <div>Sprint 3 ↻</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-orange-500/10 p-3 rounded border-2 border-orange-500/30">
                                        <h4 class="font-bold text-orange-400 mb-2 text-sm">TDD</h4>
                                        <p class="text-xs mb-2">Testes antes do código</p>
                                        <div class="text-xs space-y-1 bg-black/30 p-2 rounded">
                                            <div>1. Teste ✗</div>
                                            <div>2. Código ✓</div>
                                            <div>3. Refatorar ↻</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-cyan-500/10 p-3 rounded">
                                    <p class="text-sm"><strong>💡 Nosso projeto:</strong> Mini-cascata. Profissionais usam Ágil em projetos médios/grandes.</p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-red-500">
                                <h3 class="text-xl font-bold mb-4 text-red-400">
                                    <i class="fas fa-bug mr-2"></i>Debugging: Encontrar Erros
                                </h3>
                                <p class="mb-3 text-sm">
                                    Saber <strong>depurar</strong> é tão importante quanto escrever código.
                                </p>
                                
                                <div class="bg-red-500/10 p-3 rounded mb-3">
                                    <h4 class="font-bold text-red-400 mb-2 text-sm">3 Tipos de Erros</h4>
                                    <div class="space-y-1 text-xs">
                                        <div><strong class="text-yellow-400">Sintaxe:</strong> Código não interpreta</div>
                                        <div><strong class="text-orange-400">Lógica:</strong> Resultado errado</div>
                                        <div><strong class="text-red-400">Runtime:</strong> Quebra durante execução</div>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-r from-red-500/10 to-orange-500/10 p-3 rounded border border-red-500/20">
                                    <h4 class="font-bold text-red-400 mb-2 text-sm">4 Técnicas de Debug</h4>
                                    <div class="grid md:grid-cols-2 gap-2 text-xs">
                                        <div>
                                            <strong class="text-blue-400">1. Print Debug:</strong> Mostrar valores intermediários
                                        </div>
                                        <div>
                                            <strong class="text-purple-400">2. Rubber Duck:</strong> Explicar em voz alta
                                        </div>
                                        <div>
                                            <strong class="text-green-400">3. Dividir:</strong> Isolar seção problemática
                                        </div>
                                        <div>
                                            <strong class="text-orange-400">4. Extremos:</strong> Testar com 0, negativo
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-check-square mr-2"></i>Casos de Teste Sistemáticos
                                </h3>
                                <p class="mb-3 text-sm">
                                    Profissionais testam de forma <strong>completa</strong>.
                                </p>
                                
                                <div class="bg-purple-500/10 p-3 rounded mb-3">
                                    <div class="overflow-x-auto">
                                        <table class="w-full text-xs">
                                            <thead>
                                                <tr class="border-b border-purple-500/30">
                                                    <th class="p-1 text-left">Tipo</th>
                                                    <th class="p-1 text-center">n1</th>
                                                    <th class="p-1 text-center">n2</th>
                                                    <th class="p-1 text-center">Média</th>
                                                    <th class="p-1 text-left">Esperado</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr class="bg-green-500/10">
                                                    <td class="p-1">Normal</td>
                                                    <td class="p-1 text-center">7.0</td>
                                                    <td class="p-1 text-center">8.0</td>
                                                    <td class="p-1 text-center">7.5</td>
                                                    <td class="p-1">Aprovado</td>
                                                </tr>
                                                <tr class="bg-blue-500/10">
                                                    <td class="p-1">Máximo</td>
                                                    <td class="p-1 text-center">10.0</td>
                                                    <td class="p-1 text-center">10.0</td>
                                                    <td class="p-1 text-center">10.0</td>
                                                    <td class="p-1">Aprovado</td>
                                                </tr>
                                                <tr class="bg-blue-500/10">
                                                    <td class="p-1">Mínimo</td>
                                                    <td class="p-1 text-center">0.0</td>
                                                    <td class="p-1 text-center">0.0</td>
                                                    <td class="p-1 text-center">0.0</td>
                                                    <td class="p-1">Reprovado</td>
                                                </tr>
                                                <tr class="bg-orange-500/10">
                                                    <td class="p-1">Edge</td>
                                                    <td class="p-1 text-center">6.0</td>
                                                    <td class="p-1 text-center">6.0</td>
                                                    <td class="p-1 text-center">6.0</td>
                                                    <td class="p-1">Aprovado</td>
                                                </tr>
                                                <tr class="bg-red-500/10">
                                                    <td class="p-1">Reprov.</td>
                                                    <td class="p-1 text-center">4.0</td>
                                                    <td class="p-1 text-center">5.0</td>
                                                    <td class="p-1 text-center">4.5</td>
                                                    <td class="p-1">Reprovado</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-green-500">
                                <h3 class="text-xl font-bold mb-4 text-green-400">
                                    <i class="fas fa-code-branch mr-2"></i>Versionamento e Documentação
                                </h3>
                                <p class="mb-3 text-sm">
                                    Rastrear <strong>mudanças</strong> é essencial em projetos reais.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-3 mb-3">
                                    <div class="bg-green-500/10 p-3 rounded border-l-4 border-green-500">
                                        <h4 class="font-bold text-green-400 mb-1 text-sm">Versionamento</h4>
                                        <div class="text-xs space-y-1">
                                            <div><strong>v1.0:</strong> Inicial</div>
                                            <div><strong>v1.1:</strong> Bug fix</div>
                                            <div><strong>v2.0:</strong> Nova feature</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-blue-500/10 p-3 rounded border-l-4 border-blue-500">
                                        <h4 class="font-bold text-blue-400 mb-1 text-sm">Comentários</h4>
                                        <div class="text-xs space-y-1">
                                            <div>• <strong>O QUE</strong> faz</div>
                                            <div>• <strong>POR QUE</strong> assim</div>
                                            <div>• <strong>COMO</strong> usar</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-3 rounded border border-blue-500/20">
                                    <p class="text-xs"><strong><i class="fab fa-react mr-1"></i> React.js:</strong> Milhões de linhas, milhares de devs, Git + documentação extensa</p>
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
// MÓDULO 3: Tomada de Decisão (5 aulas)
courseData.modules.push({
    id: 3,
    title: "Módulo 3: Tomada de Decisão",
    description: "Estruturas condicionais (Se, Senão, Escolha) e operadores",
    icon: "fa-code-branch",
    color: "from-green-500 to-emerald-500",
    lessons: [
        {
            id: 301,
            title: "Aula 11: Estrutura Se/Então",
            duration: "60 min",
            objectives: ["Entender condições", "Desvios de fluxo", "Blocos de comando"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Tomada de Decisão</h2>
                    
                    <div class="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                        <p class="text-lg leading-relaxed">
                            Até agora, nossos programas seguiam uma linha reta. Com a estrutura <strong class="text-green-400">Se (If)</strong>, 
                            o computador pode "pensar" e decidir se executa ou não um bloco de código.
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6 rounded-xl">
                            <h3 class="text-xl font-bold mb-4 text-green-400">Fluxograma</h3>
                            <div class="flex flex-col items-center">
                                <div class="w-32 h-10 border-2 border-white/20 flex items-center justify-center rounded mb-2">Início</div>
                                <div class="h-4 w-0.5 bg-white/20"></div>
                                <div class="w-10 h-10 border-2 border-yellow-500 rotate-45 flex items-center justify-center mb-2">
                                    <div class="-rotate-45 text-xs">?</div>
                                </div>
                                <div class="flex w-full justify-between px-10 -mt-6">
                                    <div class="text-xs text-green-400 text-center w-20 pt-6">Verdadeiro<br>↓<br>[Comando]</div>
                                    <div class="text-xs text-red-400 text-center w-20 pt-6">Falso<br>↓<br>(Pula)</div>
                                </div>
                            </div>
                        </div>

                        <div class="glass p-6 rounded-xl">
                            <h3 class="text-xl font-bold mb-4 text-green-400">Sintaxe</h3>
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">se</span> (condicao) <span class="syntax-keyword">entao</span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-comment">// Executa se verdadeiro</span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"A condição é real!"</span>)<br>
                                <span class="syntax-keyword">fimse</span>
                            </div>
                        </div>
                    </div>

                    <div class="lab-box">
                        <h3 class="text-lg font-bold mb-3">Simulador de Radar</h3>
                        <p class="mb-4">Complete o código para multar se a velocidade for maior que 80:</p>
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <textarea id="ex-if-code" class="w-full h-40 p-3 rounded bg-black/30 border border-white/20 font-mono text-sm" placeholder="se (velocidade > 80) entao
    escreva(&quot;Multado!&quot;)
fimse"></textarea>
                                <button onclick="checkIfCode()" class="mt-2 btn-primary px-4 py-2 rounded text-sm">Verificar</button>
                                <div id="ex-if-feedback" class="mt-2 hidden"></div>
                            </div>
                            <div class="glass p-4 rounded text-center flex flex-col items-center justify-center">
                                <div class="text-4xl font-bold mb-2" id="radar-speed">85 km/h</div>
                                <input type="range" min="40" max="120" value="85" class="w-full" oninput="document.getElementById('radar-speed').innerText = this.value + ' km/h'">
                            </div>
                        </div>
                    </div>
                </div>
                <script>
                    function checkIfCode() {
                        const code = document.getElementById('ex-if-code').value.toLowerCase();
                        const feedback = document.getElementById('ex-if-feedback');
                        if(code.includes('se') && code.includes('>') && code.includes('80') && code.includes('entao')) {
                            feedback.innerHTML = '<span class="text-green-400">Código correto! A lógica bate com o radar.</span>';
                            feedback.classList.remove('hidden');
                        } else {
                            feedback.innerHTML = '<span class="text-red-400">Verifique a sintaxe: se (velocidade > 80) entao...</span>';
                            feedback.classList.remove('hidden');
                        }
                    }
                </script>
            `
        },
        {
            id: 302,
            title: "Aula 12: Estrutura Senão",
            duration: "60 min",
            objectives: ["Caminhos alternativos", "Decisões binárias", "Par ou Ímpar"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Condicional Composta (Se/Senão)</h2>
                    
                    <div class="glass p-6 rounded-xl">
                        <p class="mb-4">O <strong class="text-emerald-400">senão</strong> define o que fazer quando a condição do "se" falha.</p>
                        <div class="code-editor p-4">
                            <span class="syntax-keyword">se</span> (media >= 6) <span class="syntax-keyword">entao</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Aprovado"</span>)<br>
                            <span class="syntax-keyword">senao</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Reprovado"</span>)<br>
                            <span class="syntax-keyword">fimse</span>
                        </div>
                    </div>

                    <div class="exercise-box">
                        <h3 class="text-lg font-bold mb-3">Desafio: Par ou Ímpar</h3>
                        <p class="mb-2">Organize a lógica para verificar se um número é par:</p>
                        <div class="space-y-2 bg-black/20 p-4 rounded" id="sortable-if">
                            <div class="p-2 bg-white/10 rounded cursor-move">leia(numero)</div>
                            <div class="p-2 bg-white/10 rounded cursor-move">se (numero % 2 == 0) entao</div>
                            <div class="p-2 bg-white/10 rounded cursor-move">&nbsp;&nbsp;escreva("Par")</div>
                            <div class="p-2 bg-white/10 rounded cursor-move">senao</div>
                            <div class="p-2 bg-white/10 rounded cursor-move">&nbsp;&nbsp;escreva("Impar")</div>
                            <div class="p-2 bg-white/10 rounded cursor-move">fimse</div>
                        </div>
                         <p class="text-xs text-gray-400 mt-2">* Exercício mental: A ordem acima está correta?</p>
                    </div>
                </div>
            `
        },
        {
            id: 303,
            title: "Aula 13: Múltipla Escolha",
            duration: "60 min",
            objectives: ["Estrutura Caso/Escolha", "Menus de Opções", "Simplificação de Ifs"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Múltipla Escolha (Switch/Case)</h2>
                    <p>Quando temos muitas opções fixas (como um menu), usar vários "se" fica bagunçado. Usamos o <span class="text-purple-400 font-mono">escolha...caso</span>.</p>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="code-editor p-4 text-sm">
                            <span class="syntax-keyword">escolha</span> (opcao)<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">caso</span> 1:<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Sacar")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">caso</span> 2:<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Depositar")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">caso</span> 3:<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Sair")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">caso contrario</span>:<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Inválido")<br>
                            <span class="syntax-keyword">fimescolha</span>
                        </div>
                        <div class="glass p-4 rounded flex flex-col justify-center items-center">
                           <div class="space-y-2 w-full max-w-xs">
                                <button class="w-full text-left p-2 rounded bg-white/10 hover:bg-white/20">1. Iniciar Jogo</button>
                                <button class="w-full text-left p-2 rounded bg-white/10 hover:bg-white/20">2. Configurações</button>
                                <button class="w-full text-left p-2 rounded bg-white/10 hover:bg-white/20">3. Créditos</button>
                                <button class="w-full text-left p-2 rounded bg-white/10 hover:bg-white/20">4. Sair</button>
                           </div>
                           <p class="text-xs text-gray-400 mt-4">Estrutura ideal para menus!</p>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 304,
            title: "Aula 14: Operadores Relacionais",
            duration: "60 min",
            objectives: ["Comparação de valores", "Maior, menor, igual", "Diferente"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Relacionais</h2>
                    <p>Usados para comparar valores. O resultado é sempre <strong class="text-purple-400">LÓGICO</strong> (Verdadeiro ou Falso).</p>

                    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1">></div>
                            <div class="text-sm">Maior que</div>
                            <div class="text-xs text-gray-400">10 > 5 (V)</div>
                        </div>
                        <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1"><</div>
                            <div class="text-sm">Menor que</div>
                            <div class="text-xs text-gray-400">5 < 10 (V)</div>
                        </div>
                        <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1">==</div>
                            <div class="text-sm">Igual a</div>
                            <div class="text-xs text-gray-400">5 == 5 (V)</div>
                        </div>
                         <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1">>=</div>
                            <div class="text-sm">Maior ou Igual</div>
                        </div>
                        <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1"><=</div>
                            <div class="text-sm">Menor ou Igual</div>
                        </div>
                        <div class="glass p-4 text-center">
                            <div class="text-2xl font-bold mb-1">!=</div>
                            <div class="text-sm">Diferente de</div>
                            <div class="text-xs text-gray-400">10 != 5 (V)</div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 305,
            title: "Aula 15: Operadores Lógicos",
            duration: "60 min",
            objectives: ["E, OU, NÃO", "Tabela Verdade", "Condições Complexas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Lógicos</h2>
                    <p>Permitem combinar várias condições.</p>
                    
                    <div class="space-y-4">
                        <div class="glass p-4 border-l-4 border-blue-500">
                            <h3 class="font-bold text-blue-400">E (AND)</h3>
                            <p class="text-sm">Todas as condições devem ser verdadeiras.</p>
                            <code class="block mt-2 bg-black/30 p-2 rounded text-xs">se (temIngresso E maiorDe18)</code>
                        </div>
                         <div class="glass p-4 border-l-4 border-purple-500">
                            <h3 class="font-bold text-purple-400">OU (OR)</h3>
                            <p class="text-sm">Pelo menos UMA condição deve ser verdadeira.</p>
                            <code class="block mt-2 bg-black/30 p-2 rounded text-xs">se (temDinheiro OU temCartao)</code>
                        </div>
                         <div class="glass p-4 border-l-4 border-red-500">
                            <h3 class="font-bold text-red-400">NÃO (NOT)</h3>
                            <p class="text-sm">Inverte o valor lógico.</p>
                            <code class="block mt-2 bg-black/30 p-2 rounded text-xs">se (NAO chovendo)</code>
                        </div>
                    </div>
                </div>
            `
        }
    ]
});

// MÓDULO 4: Repetição e Ciclos (5 aulas)
courseData.modules.push({
    id: 4,
    title: "Módulo 4: Repetição e Ciclos",
    description: "Automação de tarefas com loops (Enquanto, Para, Repita)",
    icon: "fa-sync",
    color: "from-orange-500 to-red-500",
    lessons: [
        {
            id: 401,
            title: "Aula 16: Estrutura Enquanto",
            duration: "60 min",
            objectives: ["Loops condicionais", "Contadores", "Evitar loops infinitos"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Estrutura Enquanto (While)</h2>
                    <p>Repete um bloco de código <strong>enquanto</strong> uma condição for verdadeira. Verificação é feita no início.</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="code-editor p-4">
                            <span class="syntax-keyword">var</span> contador: <span class="syntax-keyword">inteiro</span><br>
                            contador ← 0<br><br>
                            <span class="syntax-keyword">enquanto</span> (contador < 5) <span class="syntax-keyword">faca</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(contador)<br>
                            &nbsp;&nbsp;contador ← contador + 1<br>
                            <span class="syntax-keyword">fimenquanto</span>
                        </div>
                        <div class="glass p-4 rounded flex items-center justify-center">
                            <div class="text-center">
                                <i class="fas fa-sync fa-spin text-4xl text-orange-500 mb-4"></i>
                                <p>O computador verifica a condição antes de cada volta!</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 402,
            title: "Aula 17: Estrutura Repita/Até",
            duration: "60 min",
            objectives: ["Do-While", "Menus de repetição", "Validação de entrada"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Repita...Até</h2>
                    <p>Semelhante ao Enquanto, mas a verificação é no final. Garante que o código execute <strong>pelo menos uma vez</strong>.</p>
                    
                    <div class="glass p-6 rounded-xl border-l-4 border-orange-500">
                        <h3 class="font-bold">Uso ideal: Validação de Senha</h3>
                        <div class="code-editor p-4 mt-2">
                            <span class="syntax-keyword">repita</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Digite a senha:")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">leia</span>(senha)<br>
                            <span class="syntax-keyword">ate</span> (senha == "1234")
                        </div>
                        <p class="text-sm mt-2 text-gray-400">O usuário precisa digitar pelo menos uma vez.</p>
                    </div>
                </div>
            `
        },
        {
            id: 403,
            title: "Aula 18: Estrutura Para",
            duration: "60 min",
            objectives: ["Loops contados", "Variável de controle", "Iteração definindas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Estrutura Para (For)</h2>
                    <p>A mais usada quando sabemos <strong>quantas vezes</strong> queremos repetir.</p>
                    
                    <div class="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl mb-6">
                        <div class="flex justify-between text-sm font-mono text-center">
                            <div class="text-green-400">Início</div>
                            <div class="text-blue-400">Fim</div>
                            <div class="text-purple-400">Passo</div>
                        </div>
                        <div class="text-center text-xl font-bold mt-2">
                             <span class="syntax-keyword">para</span> contador <span class="syntax-keyword">de</span> <span class="text-green-400">1</span> <span class="syntax-keyword">ate</span> <span class="text-blue-400">10</span> <span class="syntax-keyword">passo</span> <span class="text-purple-400">1</span> <span class="syntax-keyword">faca</span>
                        </div>
                    </div>

                    <div class="exercise-box">
                        <h3 class="text-lg font-bold mb-3">Contagem Regressiva</h3>
                        <p class="mb-2">Como seria um loop de 10 até 0?</p>
                        <div class="code-editor p-3">
                            <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 10 <span class="syntax-keyword">ate</span> 0 <span class="syntax-keyword">passo</span> -1 <span class="syntax-keyword">faca</span>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 404,
            title: "Aula 19: Acumuladores e Contadores",
            duration: "60 min",
            objectives: ["Somatórios", "Contagem de ocorrências", "Média acumulada"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Acumuladores e Contadores</h2>
                    <p>Padrões comuns dentro de loops.</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                         <div class="glass p-4">
                            <h3 class="font-bold text-blue-400">Contador</h3>
                            <p class="text-xs mb-2">Conta quantas vezes algo aconteceu.</p>
                            <code class="block bg-black/30 p-2 rounded">cont ← cont + 1</code>
                        </div>
                        <div class="glass p-4">
                            <h3 class="font-bold text-green-400">Acumulador</h3>
                            <p class="text-xs mb-2">Soma valores variáveis.</p>
                            <code class="block bg-black/30 p-2 rounded">total ← total + preco</code>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 405,
            title: "Aula 20: Projeto Tabuada",
            duration: "60 min",
            objectives: ["Prática de loops", "Tabuada automática", "Interação"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Projeto: Gerador de Tabuada</h2>
                    <p>Vamos criar um algoritmo que gera a tabuada de qualquer número!</p>
                    
                    <div class="lab-box">
                        <div class="flex gap-2 items-center mb-4">
                            <span>Digite um número:</span>
                            <input type="number" id="tab-num" class="w-20 px-2 py-1 bg-black/30 rounded border border-white/20" value="7">
                            <button onclick="gerarTabuada()" class="btn-primary px-4 py-1 rounded">Gerar</button>
                        </div>
                        <div id="tabuada-result" class="grid grid-cols-2 md:grid-cols-5 gap-2 font-mono text-sm max-h-60 overflow-y-auto">
                            <!-- JS vai preencher -->
                        </div>
                    </div>
                </div>
                <script>
                    function gerarTabuada() {
                        const num = document.getElementById('tab-num').value;
                        const container = document.getElementById('tabuada-result');
                        container.innerHTML = '';
                        for(let i=1; i<=10; i++) {
                            container.innerHTML += '<div class="p-2 bg-white/5 rounded text-center border border-white/10">' + num + ' x ' + i + ' = ' + (num*i) + '</div>';
                        }
                    }
                </script>
            `
        }
    ]
});


// Função melhorada para gerar os módulos restantes (5-12)
// Isso garante que o restante do curso exista, mesmo que menos detalhado por enquanto
function generateGenericModule(id, config) {
    const lessons = [];
    const topics = [
        "Conceitos Fundamentais",
        "Sintaxe e Estrutura",
        "Exemplos Práticos",
        "Técnicas Avançadas",
        "Exercício de Fixação"
    ];

    for (let i = 0; i < 5; i++) {
        lessons.push({
            id: parseInt(`${id}0${i + 1}`),
            title: `Aula ${((id - 1) * 5) + i + 1}: ${config.topics ? config.topics[i] : topics[i]}`,
            duration: "60 min",
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">${config.topics ? config.topics[i] : topics[i]}</h2>
                    <div class="p-6 rounded-xl bg-white/5 border border-white/10">
                        <h3 class="text-xl font-bold mb-3 text-${config.color.split('-')[1]}-400">Conteúdo do Módulo: ${config.title}</h3>
                        <p class="leading-relaxed text-gray-300">
                            Nesta aula, focaremos no desenvolvimento de habilidades em <strong>${config.title}</strong>. 
                            Este é um passo crucial na sua jornada de programação.
                        </p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6 rounded-xl">
                            <h3 class="font-bold mb-4 text-primary"><i class="fas fa-book-open mr-2"></i>Teoria</h3>
                            <p class="text-sm text-gray-400 mb-4">
                                Exploração detalhada dos conceitos, sintaxe correta e melhores práticas de implementação.
                            </p>
                            <div class="code-editor p-4">
                                <span class="syntax-comment">// Código de exemplo para ${config.title}</span><br>
                                <span class="syntax-keyword">algoritmo</span> "Exemplo_${id}_${i + 1}"
                            </div>
                        </div>
                        <div class="glass p-6 rounded-xl">
                            <h3 class="font-bold mb-4 text-primary"><i class="fas fa-laptop-code mr-2"></i>Prática</h3>
                            <p class="text-sm text-gray-400">
                                Exercícios práticos para fixar o conhecimento desta aula.
                            </p>
                            <button class="mt-4 w-full py-2 bg-white/10 hover:bg-white/20 rounded transition">
                                Iniciar Exercício
                            </button>
                        </div>
                    </div>
                </div>
            `
        });
    }

    return {
        id: id,
        title: `Módulo ${id}: ${config.title}`,
        description: config.desc,
        icon: config.icon,
        color: config.color,
        lessons: lessons
    };
}

// Configuração dos módulos 5-12
// MÓDULO 5: Estruturas de Dados (5 aulas)
courseData.modules.push({
    id: 5,
    title: "Módulo 5: Estruturas de Dados",
    description: "Organizando dados com Vetores e Matrizes",
    icon: "fa-layer-group",
    color: "from-indigo-500 to-blue-500",
    lessons: [
        {
            id: 501,
            title: "Aula 21: Vetores (Arrays)",
            duration: "60 min",
            objectives: ["Entender a necessidade de vetores", "Analogia do Condomínio", "Declaração e indexação (0-based)", "Leitura vs Escrita"],
            content: `
                <div class="space-y-6">
                    <!-- Introdução com Storytelling -->
                    <h2 class="text-3xl font-bold">A Necessidade de Organização</h2>
                    <div class="p-6 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
                        <h3 class="font-bold text-indigo-400 mb-2">O Problema das Variáveis Soltas</h3>
                        <p class="leading-relaxed mb-4">
                            Imagine que você precisa guardar as notas de 50 alunos. Sem vetores, você teria que criar 50 variáveis: 
                            <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota1</span>, 
                            <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota2</span>, ... 
                            <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota50</span>.
                            Isso seria um pesadelo para escrever e impossível de manter!
                        </p>
                        <p class="leading-relaxed">
                            <strong>Vetores (Arrays)</strong> resolvem isso permitindo criar uma única variável que guarda vários valores, acessados por um número (índice).
                        </p>
                    </div>

                    <!-- Analogia Visual Interativa -->
                    <div class="glass p-6 rounded-xl">
                        <h3 class="text-xl font-bold mb-4 text-indigo-400"><i class="fas fa-building mr-2"></i>Analogia: O Condomínio</h3>
                        <p class="mb-4 text-sm text-gray-300">
                            Pense em um vetor como um condomínio de casas. O nome do vetor é o nome da rua, e o índice é o número da casa.
                            Em programação, a primeira casa é sempre a <strong>número 0</strong>.
                        </p>
                        
                        <div class="flex flex-col items-center">
                            <div class="flex gap-1 overflow-x-auto pb-4 max-w-full">
                                ${Array.from({ length: 8 }).map((_, i) => `
                                    <div class="group relative flex flex-col items-center cursor-pointer transition hover:-translate-y-2" onclick="setHouseValue(${i})">
                                        <div class="w-16 h-16 border-2 border-indigo-500 rounded-lg flex items-center justify-center bg-indigo-500/10 font-bold text-xl relative overflow-hidden group-hover:bg-indigo-500/30 transition">
                                            <span id="house-val-${i}" class="z-10">-</span>
                                            <i class="fas fa-box-open absolute text-indigo-500/10 text-4xl z-0"></i>
                                        </div>
                                        <div class="mt-2 px-2 py-1 bg-black/40 rounded text-xs font-mono text-gray-400">
                                            casa[<span class="text-white">${i}</span>]
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <p class="text-xs text-gray-400 mt-2"><i class="fas fa-mouse-pointer"></i> Clique em uma casa para guardar um valor nela.</p>
                        </div>
                    </div>

                    <!-- Teoria e Sintaxe -->
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6">
                            <h3 class="font-bold mb-3"><i class="fas fa-code mr-2"></i>Sintaxe em Portugol</h3>
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">var</span> notas: <span class="syntax-keyword">vetor</span>[0..4] <span class="syntax-keyword">de inteiro</span><br>
                                <span class="syntax-comment">// Guardando valor (Escrita)</span><br>
                                notas[0] <- 10<br>
                                notas[1] <- 8<br>
                                <br>
                                <span class="syntax-comment">// Lendo valor (Leitura)</span><br>
                                <span class="syntax-keyword">escreva</span>(notas[0])
                            </div>
                        </div>
                        <div class="glass p-6">
                            <h3 class="font-bold mb-3"><i class="fas fa-exclamation-triangle mr-2 text-yellow-400"></i>Regras de Ouro</h3>
                            <ul class="space-y-2 text-sm text-gray-300">
                                <li class="flex gap-2"><i class="fas fa-check text-green-400 mt-1"></i> Os índices começam em 0.</li>
                                <li class="flex gap-2"><i class="fas fa-check text-green-400 mt-1"></i> Só guarda dados do mesmo tipo.</li>
                                <li class="flex gap-2"><i class="fas fa-check text-green-400 mt-1"></i> O tamanho é fixo (na maioria das linguagens básicas).</li>
                                <li class="flex gap-2"><i class="fas fa-times text-red-400 mt-1"></i> Acessar índice inválido (ex: -1) causa erro.</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Laboratório Prático -->
                    <div class="lab-box">
                        <h3 class="text-lg font-bold mb-3 text-primary"><i class="fas fa-flask mr-2"></i>Laboratório: Organizando a Mochila</h3>
                        <p class="mb-4">
                            Você tem uma mochila com 5 bolsos (índices 0 a 4). Organize os itens nos bolsos corretos conforme as instruções.
                        </p>
                        
                        <div class="bg-black/20 p-4 rounded mb-4 border border-white/10 text-sm">
                            <strong>Instruções:</strong><br>
                            1. Guarde a "Chave" no bolso [0].<br>
                            2. Guarde a "Carteira" no bolso [4].<br>
                            3. Guarde o "Celular" no bolso [2].
                        </div>

                        <div class="grid grid-cols-5 gap-2 mb-6" id="backpack-slots">
                            <!-- JS fills slots -->
                        </div>
                        
                        <div class="flex gap-2 justify-center" id="backpack-items">
                            <div draggable="true" ondragstart="drag(event)" id="item-key" class="p-2 bg-yellow-500/20 rounded cursor-move border border-yellow-500/50" data-name="Chave"><i class="fas fa-key"></i> Chave</div>
                            <div draggable="true" ondragstart="drag(event)" id="item-wallet" class="p-2 bg-green-500/20 rounded cursor-move border border-green-500/50" data-name="Carteira"><i class="fas fa-wallet"></i> Carteira</div>
                            <div draggable="true" ondragstart="drag(event)" id="item-phone" class="p-2 bg-blue-500/20 rounded cursor-move border border-blue-500/50" data-name="Celular"><i class="fas fa-mobile-alt"></i> Celular</div>
                        </div>

                        <button onclick="checkBackpack()" class="mt-6 w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded transition font-bold">Verificar Organização</button>
                        <div id="backpack-feedback" class="mt-3 hidden text-center font-bold"></div>
                    </div>
                </div>
                
                <script>
                    // Scripts para aula 501
                    function setHouseValue(idx) {
                        const val = prompt("Digite um número para a casa " + idx + ":");
                        if(val !== null) {
                            document.getElementById("house-val-" + idx).innerText = val;
                            // Efeito visual
                            const el = document.getElementById("house-val-" + idx).parentElement;
                            el.classList.add('bg-indigo-500', 'text-white');
                            setTimeout(() => el.classList.remove('bg-indigo-500', 'text-white'), 300);
                        }
                    }

                    // Drag and Drop Logic
                    function allowDrop(ev) { ev.preventDefault(); }
                    function drag(ev) { ev.dataTransfer.setData("text", ev.target.id); }
                    function drop(ev) {
                        ev.preventDefault();
                        var data = ev.dataTransfer.getData("text");
                        var item = document.getElementById(data);
                        if (ev.target.classList.contains('drop-slot') && ev.target.children.length === 1) { // 1 because of label
                            ev.target.appendChild(item);
                        }
                    }

                    // Init Backpack
                    setTimeout(() => {
                        const slots = document.getElementById('backpack-slots');
                        if(slots) {
                            slots.innerHTML = '';
                            for(let i=0; i<5; i++) {
                                const div = document.createElement('div');
                                div.className = 'drop-slot h-24 bg-white/5 border-2 border-dashed border-white/20 rounded flex flex-col items-center justify-center relative transition hover:border-indigo-400';
                                div.ondragover = allowDrop;
                                div.ondrop = drop;
                                div.innerHTML = '<span class="absolute top-1 right-1 text-xs text-gray-500 font-mono">['+i+']</span>';
                                slots.appendChild(div);
                            }
                        }
                    }, 500);

                    function checkBackpack() {
                        const slots = document.getElementsByClassName('drop-slot');
                        let correct = 0;
                        
                        // Check Slot 0 for Key
                        if(slots[0].querySelector('#item-key')) correct++;
                        // Check Slot 4 for Wallet
                        if(slots[4].querySelector('#item-wallet')) correct++;
                        // Check Slot 2 for Phone
                        if(slots[2].querySelector('#item-phone')) correct++;

                        const feedback = document.getElementById('backpack-feedback');
                        feedback.classList.remove('hidden', 'text-green-400', 'text-red-400');
                        
                        if(correct === 3) {
                            feedback.innerText = "Parabéns! Tudo organizado perfeitamente.";
                            feedback.classList.add('text-green-400');
                        } else {
                            feedback.innerText = "Ops! Algo está fora do lugar. Releia as instruções.";
                            feedback.classList.add('text-red-400');
                        }
                    }
                </script>
            `
        },
        {
            id: 502,
            title: "Aula 22: Operações com Vetores",
            duration: "60 min",
            objectives: ["Iteração (Looping)", "Acumuladores em vetores", "Algoritmos de busca simples", "Depuração"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Percorrendo Vetores</h2>
                    <p class="text-lg text-gray-300">
                        A verdadeira força dos vetores aparece quando os combinamos com laços de repetição (loops).
                        É assim que processamos milhões de dados em segundos.
                    </p>

                    <!-- Padrão de Iteração -->
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6 rounded-xl">
                            <h3 class="font-bold text-indigo-400 mb-3">O Padrão Padrão (The Standard Pattern)</h3>
                            <p class="text-sm mb-4">Quase sempre usamos um laço <span class="font-mono text-pink-400">PARA (FOR)</span> que vai de 0 até o tamanho-1.</p>
                            <div class="code-editor p-4">
                                <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 4 <span class="syntax-keyword">faca</span><br>
                                &nbsp;&nbsp;<span class="syntax-comment">// 'i' muda a cada volta: 0, 1, 2...</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>( vetor[i] )<br>
                                <span class="syntax-keyword">fimpara</span>
                            </div>
                        </div>
                        <div class="glass p-6 rounded-xl relative overflow-hidden">
                            <h3 class="font-bold text-green-400 mb-3">Visualizador de Loop</h3>
                            <div class="flex gap-2 justify-center mb-8 mt-4">
                                ${[5, 12, 8, 3, 9].map((n, idx) => `
                                    <div class="w-10 h-10 border border-white/20 flex items-center justify-center rounded bg-black/40 loop-box" id="loop-box-${idx}">${n}</div>
                                `).join('')}
                            </div>
                            <!-- Seta animada -->
                            <div id="cursor-arrow" class="absolute transition-all duration-300 transform -translate-x-1/2" style="left: 20%; bottom: 40px;">
                                <i class="fas fa-arrow-up text-yellow-400 text-2xl"></i>
                                <div class="text-xs font-bold text-yellow-400 text-center">i=<span id="val-i">0</span></div>
                            </div>
                            <button onclick="runLoopAnim()" class="absolute bottom-2 right-2 btn-primary px-3 py-1 text-xs rounded">Animar</button>
                        </div>
                    </div>

                    <!-- Exemplos Práticos: Abas -->
                    <div class="glass p-6">
                        <h3 class="text-xl font-bold mb-4">Algoritmos Comuns</h3>
                        <div class="flex gap-4 mb-4 border-b border-white/10 pb-2">
                            <button class="text-indigo-400 border-b-2 border-indigo-400 px-2 font-bold">1. Somatório</button>
                            <button class="text-gray-500 hover:text-white px-2">2. Maior Valor</button>
                            <button class="text-gray-500 hover:text-white px-2">3. Busca</button>
                        </div>
                        <div class="bg-black/30 p-4 rounded border-l-4 border-indigo-500">
                            <h4 class="font-bold mb-2">Somar todos os elementos</h4>
                            <p class="text-sm text-gray-400 mb-3">Útil para médias, totais de vendas, pontuações.</p>
                            <div class="code-editor p-2 text-sm">
                                soma <- 0<br>
                                <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 4 <span class="syntax-keyword">faca</span><br>
                                &nbsp;&nbsp;soma <- soma + vetor[i]<br>
                                <span class="syntax-keyword">fimpara</span><br>
                                <span class="syntax-keyword">escreva</span>("Total: " + soma)
                            </div>
                        </div>
                    </div>

                    <!-- Laboratório de Debug -->
                    <div class="lab-box border-red-500/30">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="p-2 bg-red-500/20 rounded-full"><i class="fas fa-bug text-red-500"></i></div>
                            <h3 class="text-lg font-bold">Laboratório: Encontre o Impostor (Bug)</h3>
                        </div>
                        <p class="mb-4 text-sm">O código abaixo tenta encontrar o MAIOR número do vetor, mas tem um erro lógico. Você consegue identificar?</p>
                        
                        <div class="grid md:grid-cols-2 gap-4">
                            <div class="code-editor p-4 text-xs">
                                vetor = [10, 50, 2, 8]<br>
                                maior <- 0 <span class="syntax-comment">// BUG AQUI?</span><br>
                                <br>
                                <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 3 <span class="syntax-keyword">faca</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">se</span> (vetor[i] > maior) <span class="syntax-keyword">entao</span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;maior <- vetor[i]<br>
                                &nbsp;&nbsp;<span class="syntax-keyword">fimse</span><br>
                                <span class="syntax-keyword">fimpara</span>
                            </div>
                            <div class="bg-black/20 p-4 rounded text-sm">
                                <p class="font-bold mb-2">Cenário de Teste:</p>
                                <p class="mb-2">Imagine se o vetor fosse: <code class="bg-white/10 p-1 rounded">[-5, -10, -2, -8]</code> (Todos negativos).</p>
                                <p class="mb-4">O código retornaria <strong>0</strong> como maior, mas 0 nem está no vetor! O maior deveria ser -2.</p>
                                
                                <strong class="text-indigo-400">Como corrigir?</strong>
                                <div class="mt-2 space-y-2">
                                    <label class="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="bugfix" value="wrong"> Iniciar maior = 100
                                    </label>
                                    <label class="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="bugfix" value="correct"> Iniciar maior = vetor[0]
                                    </label>
                                    <label class="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="bugfix" value="wrong"> Usar dois loops
                                    </label>
                                </div>
                                <button onclick="checkBugFix()" class="mt-4 btn-primary px-3 py-1 rounded text-xs w-full">Verificar Correção</button>
                                <div id="bug-feedback" class="mt-2 text-xs font-bold hidden"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    function runLoopAnim() {
                        const boxes = document.querySelectorAll('.loop-box');
                        const arrow = document.getElementById('cursor-arrow');
                        const valI = document.getElementById('val-i');
                        let current = 0;

                        function step() {
                            if(current >= boxes.length) {
                                arrow.style.left = '20%';
                                valI.innerText = 0;
                                return;
                            }
                            
                            // Highlight box
                            boxes.forEach(b => b.classList.remove('bg-indigo-500', 'text-white'));
                            boxes[current].classList.add('bg-indigo-500', 'text-white');
                            
                            // Move arrow (approximate logic for this layout)
                            const percent = 10 + (current * 18); 
                            arrow.style.left = percent + '%';
                            valI.innerText = current;

                            current++;
                            setTimeout(step, 800);
                        }
                        step();
                    }

                    function checkBugFix() {
                        const selected = document.querySelector('input[name="bugfix"]:checked');
                        const feedback = document.getElementById('bug-feedback');
                        feedback.classList.remove('hidden', 'text-green-400', 'text-red-400');

                        if(!selected) {
                            feedback.innerText = "Selecione uma opção.";
                            return;
                        }

                        if(selected.value === 'correct') {
                            feedback.innerText = "Correto! Ao pegar o primeiro item como referência, garantimos que funciona para qualquer intervalo de números.";
                            feedback.classList.add('text-green-400');
                        } else {
                            feedback.innerText = "Não bem isso. Pense: e se os números forem maiores que 100?";
                            feedback.classList.add('text-red-400');
                        }
                    }
                </script>
            `
        },
        {
            id: 503,
            title: "Aula 23: Matrizes",
            duration: "60 min",
            objectives: ["Vetores bidimensionais", "Linhas x Colunas", "Nested Loops (Laços aninhados)", "Aplicações Gráficas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Matrizes: O Mundo 2D</h2>
                    <p class="leading-relaxed">
                        A vida não é uma linha reta. Pense em um tabuleiro de xadrez, uma planilha do Excel ou a tela do seu monitor (pixels).
                        Para isso usamos <strong>Matrizes</strong>: vetores onde cada gaveta guarda outro vetor.
                    </p>

                    <!-- Visualização Conceitual -->
                    <div class="grid md:grid-cols-2 gap-8 items-center">
                        <div class="glass p-6 text-center">
                            <div class="inline-grid grid-cols-3 gap-2">
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[0][0]">0,0</div>
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[0][1]">0,1</div>
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[0][2]">0,2</div>
                                
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[1][0]">1,0</div>
                                <div class="w-12 h-12 bg-indigo-500 border border-indigo-400 flex items-center justify-center rounded hover:scale-110 transition cursor-help shadow-lg shadow-indigo-500/50" title="[1][1] - O CENTRO">1,1</div>
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[1][2]">1,2</div>
                                
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[2][0]">2,0</div>
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[2][1]">2,1</div>
                                <div class="w-12 h-12 border border-white/20 flex items-center justify-center rounded hover:bg-white/10 hover:scale-110 transition cursor-help" title="[2][2]">2,2</div>
                            </div>
                            <p class="text-xs text-gray-400 mt-4">Passe o mouse para ver os índices [Linha][Coluna]</p>
                        </div>
                        <div class="space-y-4">
                            <h3 class="font-bold text-xl"><i class="fas fa-search-location text-indigo-400"></i> Como acessar?</h3>
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">var</span> matriz[3][3]<br>
                                matriz[1][1] <- "X"<br>
                                <span class="syntax-keyword">escreva</span>(matriz[0][2])
                            </div>
                            <div class="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded text-sm">
                                <strong class="text-yellow-400">Dica:</strong> Lembre-se sempre: <strong>L</strong>inha primeiro, <strong>C</strong>oluna depois (L x C).
                            </div>
                        </div>
                    </div>

                    <!-- Loops Aninhados -->
                    <div class="glass p-6">
                        <h3 class="font-bold text-xl mb-4">Percorrendo uma Matriz</h3>
                        <p class="mb-4">Se para andar em uma linha usamos 1 loop, para andar em um quadrado usamos <strong>2 loops (um dentro do outro)</strong>.</p>
                        <div class="code-editor p-4">
                            <span class="syntax-keyword">para</span> linha <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 2 <span class="syntax-keyword">faca</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">para</span> coluna <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 2 <span class="syntax-keyword">faca</span><br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(matriz[linha][coluna])<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">fimpara</span><br>
                            <span class="syntax-keyword">fimpara</span>
                        </div>
                    </div>

                    <!-- Laboratório Pixel Art -->
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-2"><i class="fas fa-paint-brush text-pink-400"></i> CodeLab Paint: Pixel Art</h3>
                        <p class="mb-4 text-sm">Matrizes são a base de todas as imagens digitais. Use a matriz abaixo para desenhar uma carinha feliz!</p>
                        
                        <div class="flex flex-col items-center gap-4">
                            <div class="grid grid-cols-5 gap-1" id="pixel-grid">
                                <!-- Generated by JS -->
                            </div>
                            <div class="flex gap-2">
                                <button onclick="clearGrid()" class="px-4 py-2 border border-white/20 rounded hover:bg-white/10">Limpar</button>
                                <button onclick="checkArt()" class="px-4 py-2 btn-primary rounded">Verificar Arte</button>
                            </div>
                            <div id="art-feedback" class="text-sm font-bold hidden"></div>
                        </div>
                    </div>
                </div>

                <script>
                    // Pixel Art Logic
                    var grid = document.getElementById('pixel-grid');
                    if(grid) {
                        grid.innerHTML = '';
                        for(let i=0; i<25; i++) {
                            const pixel = document.createElement('div');
                            pixel.className = 'w-8 h-8 bg-black/40 border border-white/10 cursor-pointer hover:border-pink-500';
                            pixel.dataset.idx = i;
                            pixel.onclick = function() {
                                this.classList.toggle('bg-pink-500');
                                this.classList.toggle('active');
                            };
                            grid.appendChild(pixel);
                        }
                    }

                    function clearGrid() {
                        document.querySelectorAll('#pixel-grid div').forEach(d => {
                            d.classList.remove('bg-pink-500', 'active');
                        });
                        document.getElementById('art-feedback').classList.add('hidden');
                    }

                    function checkArt() {
                        // Simple check: Just check if *some* pixels are drawn. Creative freedom!
                        const pixels = document.querySelectorAll('#pixel-grid .active');
                        const feedback = document.getElementById('art-feedback');
                        feedback.classList.remove('hidden', 'text-green-400');
                        
                        if(pixels.length > 0) {
                            feedback.innerText = "Linda arte! Você acabou de manipular valores em uma matriz 5x5.";
                            feedback.classList.add('text-green-400');
                        } else {
                            feedback.innerText = "O quadro está em branco!";
                        }
                    }
                </script>
            `
        },
        {
            id: 504,
            title: "Aula 24: Strings Avançadas",
            duration: "60 min",
            objectives: ["String como Vetor de Caracteres", "ASCII", "Manipulação de Texto", "Imutabilidade (em algumas linguagens)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Strings: Os Vetores Escondidos</h2>
                    <p class="text-lg text-gray-300">
                        Você sabia que todo texto no computador é secretamente um vetor? 
                        A palavra "BOLA" é apenas um vetor de 4 letras: ['B', 'O', 'L', 'A'].
                    </p>

                    <!-- Explorador de String -->
                    <div class="glass p-8 rounded-xl text-center">
                        <input type="text" id="str-input" maxlength="10" placeholder="Digite algo..." 
                               class="bg-transparent border-b-2 border-indigo-500 text-center text-2xl outline-none mb-6 w-full max-w-xs text-white uppercase"
                               oninput="updateStrVisual()">
                        
                        <div class="flex justify-center gap-1 min-h-[80px]" id="str-visual">
                            <!-- JS fills -->
                            <div class="p-4 border border-white/20 rounded opacity-50">Digite acima...</div>
                        </div>
                        <div class="mt-4 text-xs text-gray-500 font-mono">Índices do vetor</div>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6">
                            <h3 class="font-bold mb-3">Operações Comuns</h3>
                            <ul class="space-y-3 text-sm">
                                <li class="flex items-center justify-between p-2 bg-white/5 rounded">
                                    <span>Tamanho</span>
                                    <code class="text-pink-400">texto.length</code>
                                </li>
                                <li class="flex items-center justify-between p-2 bg-white/5 rounded">
                                    <span>Caixa Alta</span>
                                    <code class="text-pink-400">texto.toUpperCase()</code>
                                </li>
                                <li class="flex items-center justify-between p-2 bg-white/5 rounded">
                                    <span>Substring</span>
                                    <code class="text-pink-400">texto.slice(0, 3)</code>
                                </li>
                            </ul>
                        </div>
                        <div class="glass p-6 border border-indigo-500/20">
                            <h3 class="font-bold mb-3">Tabela ASCII (Curiosidade)</h3>
                            <p class="text-xs mb-3">Cada letra é na verdade um número para o computador.</p>
                            <div class="grid grid-cols-4 gap-2 text-center text-xs font-mono">
                                <div class="bg-black/30 p-1">A = 65</div>
                                <div class="bg-black/30 p-1">B = 66</div>
                                <div class="bg-black/30 p-1">C = 67</div>
                                <div class="bg-black/30 p-1">...</div>
                            </div>
                        </div>
                    </div>

                    <!-- Desafio Validador -->
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-3">Laboratório: Validador de Senha</h3>
                        <p class="mb-4 text-sm">Crie a lógica (mentalmente) para validar se uma senha é forte.</p>
                        
                        <div class="flex gap-4 items-start">
                            <div class="flex-1 space-y-2">
                                <input type="text" id="pass-check" class="w-full p-3 rounded bg-black/40 border border-white/20" placeholder="Digite uma senha para testar...">
                                <button onclick="validatePass()" class="btn-primary px-4 py-2 w-full rounded">Validar</button>
                            </div>
                            <div class="flex-1 bg-black/20 p-4 rounded text-sm space-y-2">
                                <div id="rule-1" class="text-gray-500"><i class="fas fa-circle text-[8px] mr-2"></i> Pelo menos 5 caracteres</div>
                                <div id="rule-2" class="text-gray-500"><i class="fas fa-circle text-[8px] mr-2"></i> Contém a letra 'A' (Exemplo)</div>
                                <div id="rule-3" class="text-gray-500"><i class="fas fa-circle text-[8px] mr-2"></i> Não é "12345"</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <script>
                    function updateStrVisual() {
                        const input = document.getElementById('str-input');
                        const container = document.getElementById('str-visual');
                        const text = input.value.toUpperCase(); // Force uppercase for consistency with visual
                        
                        container.innerHTML = '';
                        if(!text) {
                             container.innerHTML = '<div class="p-4 border border-white/20 rounded opacity-50">Digite acima...</div>';
                             return;
                        }

                        for(let i=0; i<text.length; i++) {
                            const div = document.createElement('div');
                            div.className = 'flex flex-col items-center animate-fade-in-up';
                            div.innerHTML = \`
                                <div class="w-10 h-14 border border-white/30 flex items-center justify-center font-bold text-xl bg-white/5 rounded">\${text[i]}</div>
                                <div class="text-[10px] text-gray-500 mt-1">\${i}</div>
                            \`;
                            container.appendChild(div);
                        }
                    }

                    function validatePass() {
                        const pass = document.getElementById('pass-check').value;
                        const r1 = document.getElementById('rule-1');
                        const r2 = document.getElementById('rule-2');
                        const r3 = document.getElementById('rule-3');

                        // Reset
                        [r1,r2,r3].forEach(el => el.className = 'text-gray-500');

                        // Check 1
                        if(pass.length >= 5) r1.className = 'text-green-400';
                        else r1.className = 'text-red-400';

                        // Check 2
                        if(pass.toUpperCase().includes('A')) r2.className = 'text-green-400';
                        else r2.className = 'text-red-400';

                        // Check 3
                        if(pass !== '12345') r3.className = 'text-green-400';
                        else r3.className = 'text-red-400';
                    }
                </script>
            `
        },
        {
            id: 505,
            title: "Aula 25: Desafio Lista de Tarefas",
            duration: "60 min",
            objectives: ["CRUD (Create, Read, Update, Delete)", "Manipulação DOM", "Integração de Conceitos"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Projeto Final do Módulo: TaskMaster</h2>
                    <p>Vamos juntar tudo que aprendemos sobre vetores para criar um aplicativo de Lista de Tarefas funcional.</p>

                    <!-- Passo a Passo -->
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <div class="glass p-4 border-l-4 border-blue-500">
                                <h4 class="font-bold text-blue-400">1. A Estrutura de Dados</h4>
                                <p class="text-sm">Usaremos um vetor simples para guardar os textos: <code class="bg-black/30 p-1">var tarefas = []</code></p>
                            </div>
                            <div class="glass p-4 border-l-4 border-green-500">
                                <h4 class="font-bold text-green-400">2. Adicionar (Push)</h4>
                                <p class="text-sm">Pegar o texto do input e colocar no final do vetor.</p>
                            </div>
                            <div class="glass p-4 border-l-4 border-red-500">
                                <h4 class="font-bold text-red-400">3. Remover (Splice)</h4>
                                <p class="text-sm">Apagar um item do vetor baseado no seu índice.</p>
                            </div>
                        </div>

                        <!-- App Preview -->
                        <div class="lab-box bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-white/10">
                            <div class="bg-indigo-600 p-4 flex justify-between items-center">
                                <h3 class="font-bold text-white"><i class="fas fa-check-double mr-2"></i>TaskMaster</h3>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded text-white/50">v1.0</span>
                            </div>
                            <div class="p-4">
                                <div class="flex gap-2 mb-4">
                                    <input type="text" id="final-task-input" class="flex-1 bg-black/30 border border-white/10 rounded px-3 py-2 text-sm focus:border-indigo-500 outline-none" placeholder="O que precisamos fazer?">
                                    <button onclick="addFinalTask()" class="bg-indigo-500 hover:bg-indigo-400 px-4 py-2 rounded text-white transition"><i class="fas fa-plus"></i></button>
                                </div>
                                <ul id="final-task-list" class="space-y-2 max-h-48 overflow-y-auto pr-2">
                                    <!-- Populated by JS -->
                                    <li class="p-3 bg-white/5 rounded flex justify-between items-center group">
                                        <span>Aprender Vetores</span>
                                        <button class="text-gray-600 hover:text-red-400 transition" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
                                    </li>
                                </ul>
                                <div class="mt-4 pt-4 border-t border-white/5 text-center text-xs text-gray-500">
                                    <span id="task-count">1</span> tarefas pendentes
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="glass p-6 text-center">
                        <i class="fas fa-medal text-5xl text-yellow-400 mb-4 animate-bounce"></i>
                        <h3 class="text-2xl font-bold">Módulo Concluído!</h3>
                        <p class="text-gray-300 max-w-lg mx-auto mt-2">Você agora domina a arte de organizar dados. No próximo módulo, aprenderemos a organizar o próprio código!</p>
                    </div>
                </div>
                <script>
                    function addFinalTask() {
                        const input = document.getElementById('final-task-input');
                        const list = document.getElementById('final-task-list');
                        const count = document.getElementById('task-count');
                        
                        if(input.value.trim()) {
                            const li = document.createElement('li');
                            li.className = 'p-3 bg-white/5 rounded flex justify-between items-center group animate-fade-in-up';
                            li.innerHTML = \`
                                <span>\${input.value}</span>
                                <button class="text-gray-500 hover:text-red-400 transition" onclick="this.parentElement.remove(); updateCount(-1)"><i class="fas fa-trash"></i></button>
                            \`;
                            list.appendChild(li);
                            input.value = '';
                            
                            // Update count logic (simplified)
                            let curr = parseInt(count.innerText) || 0;
                            count.innerText = curr + 1;
                        }
                    }
                    
                    function updateCount(delta) {
                         const count = document.getElementById('task-count');
                         let curr = parseInt(count.innerText) || 0;
                         count.innerText = Math.max(0, curr + delta);
                    }
                </script>
            `
        }
    ]
});

// MÓDULO 6: Modularização (5 aulas)
courseData.modules.push({
    id: 6,
    title: "Módulo 6: Modularização",
    description: "Organizando código em Funções e Procedimentos",
    icon: "fa-cubes",
    color: "from-pink-500 to-rose-500",
    lessons: [
        {
            id: 601,
            title: "Aula 26: Divisão e Conquista (Sub-rotinas)",
            duration: "60 min",
            objectives: ["O problema do código monolítico", "Princípio DRY (Don't Repeat Yourself)", "Analogia da Cozinha (Chef)", "Vantagens da modularização"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Dividir para Conquistar</h2>
                    <p class="leading-relaxed text-gray-300">
                        Quando um programa fica grande, ele se torna um monstro impossível de entender. 
                        A solução? Quebrá-lo em pedaços pequenos e especialistas.
                    </p>

                    <!-- Analogia da Cozinha -->
                    <div class="glass p-6 rounded-xl">
                        <h3 class="font-bold text-pink-400 mb-4"><i class="fas fa-utensils mr-2"></i>Analogia: A Cozinha Profissional</h3>
                        <p class="mb-4 text-sm">
                            Imagine um Chef que tem que cortar cebola, assar a carne, lavar a louça e servir as mesas, tudo ao mesmo tempo. <strong>O caos!</strong>
                            Em uma cozinha organizada, temos estações:
                        </p>
                        
                        <div class="grid grid-cols-3 gap-4 text-center">
                            <div class="p-4 border border-white/10 rounded bg-white/5">
                                <i class="fas fa-carrot text-2xl text-orange-400 mb-2"></i>
                                <div class="font-bold text-sm">Sous-chef</div>
                                <div class="text-[10px] text-gray-400">Prepara ingredientes</div>
                            </div>
                            <div class="p-4 border border-white/10 rounded bg-white/5">
                                <i class="fas fa-fire text-2xl text-red-400 mb-2"></i>
                                <div class="font-bold text-sm">Grelhador</div>
                                <div class="text-[10px] text-gray-400">Cuida da carne</div>
                            </div>
                            <div class="p-4 border border-white/10 rounded bg-white/5">
                                <i class="fas fa-concierge-bell text-2xl text-yellow-400 mb-2"></i>
                                <div class="font-bold text-sm">Garçom</div>
                                <div class="text-[10px] text-gray-400">Entrega o prato</div>
                            </div>
                        </div>
                        <p class="mt-4 text-sm text-gray-300 text-center">
                            Cada um tem uma função específica. Se a carne queimar, sabemos quem culpar (o Grelhador!). No código é igual.
                        </p>
                    </div>

                    <!-- Visual Monolito vs Modular -->
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-4 border-l-4 border-red-500">
                            <h3 class="font-bold text-red-400 mb-2">Monolítico (Ruim)</h3>
                            <div class="space-y-1 opacity-50">
                                <div class="h-2 bg-white rounded w-full"></div>
                                <div class="h-2 bg-white rounded w-full"></div>
                                <div class="h-2 bg-white rounded w-full"></div>
                                <div class="h-2 bg-white rounded w-full"></div>
                                <div class="h-2 bg-white rounded w-full"></div>
                                <div class="h-2 bg-white rounded w-full"></div>
                            </div>
                            <p class="text-xs text-red-300 mt-2">1000 linhas seguidas. Se der erro na linha 800, boa sorte.</p>
                        </div>
                        <div class="glass p-4 border-l-4 border-green-500">
                            <h3 class="font-bold text-green-400 mb-2">Modular (Bom)</h3>
                            <div class="space-y-2">
                                <div class="h-8 border border-green-500/50 rounded flex items-center justify-center text-xs">Módulo A</div>
                                <div class="h-8 border border-green-500/50 rounded flex items-center justify-center text-xs">Módulo B</div>
                                <div class="h-8 border border-green-500/50 rounded flex items-center justify-center text-xs">Módulo C</div>
                            </div>
                            <p class="text-xs text-green-300 mt-2">Pequenos blocos independentes e testáveis.</p>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 602,
            title: "Aula 27: Procedimentos (Tarefas)",
            duration: "60 min",
            objectives: ["Sintaxe de Procedimento", "Chamada de procedimento", "Sem retorno de valor", "Exercício de Receita"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Procedimentos</h2>
                    <p class="text-gray-300">
                        Um procedimento é uma lista de comandos agrupados com um nome. Ele FAZ algo, mas não necessariamente responde algo.
                    </p>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="code-editor p-4 text-sm">
                            <span class="syntax-keyword">procedimento</span> pular(altura)<br>
                            <span class="syntax-keyword">inicio</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Agachei...")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Pulei " + altura + " metros!")<br>
                            <span class="syntax-keyword">fimprocedimento</span><br>
                            <br>
                            <span class="syntax-keyword">inicio_algoritmo</span><br>
                            &nbsp;&nbsp;pular(1.5)<br>
                            &nbsp;&nbsp;pular(2.0)<br>
                            <span class="syntax-keyword">fim_algoritmo</span>
                        </div>
                        <div class="glass p-4">
                            <h3 class="font-bold text-pink-400 mb-2">Características</h3>
                            <ul class="space-y-2 text-sm">
                                <li class="flex gap-2"><i class="fas fa-check text-green-400"></i> Tem um nome único (verbo)</li>
                                <li class="flex gap-2"><i class="fas fa-check text-green-400"></i> Pode receber dados (parâmetros)</li>
                                <li class="flex gap-2"><i class="fas fa-times text-red-400"></i> Não retorna valor</li>
                                <li class="flex gap-2"><i class="fas fa-check text-green-400"></i> Evita repetição de código</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Lab Builder -->
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-3">Laboratório: Montador de Receita</h3>
                        <p class="mb-4 text-sm">Você tem procedimentos soltos. Coloque-os na ordem certa para fazer um bolo.</p>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="space-y-2" id="recipe-source">
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-oven" data-order="1">1. procedimento AquecerForno()</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-mix" data-order="2">2. procedimento MisturarMassa()</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-bake" data-order="3">3. procedimento Assar(40min)</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-cool" data-order="4">4. procedimento Esfriar()</div>
                            </div>
                            
                            <div class="border-2 border-dashed border-pink-500/30 rounded p-4 min-h-[200px]" ondragover="allowDrop(event)" ondrop="dropRecipe(event)" id="recipe-target">
                                <p class="text-xs text-gray-500 text-center pointer-events-none">Arraste os passos para cá na ordem correta</p>
                            </div>
                        </div>
                        <button onclick="checkRecipe()" class="mt-4 btn-primary w-full py-2 rounded">Verificar Algoritmo</button>
                        <div id="recipe-feedback" class="mt-2 text-center font-bold hidden"></div>
                    </div>
                </div>
                
                <script>
                    function dragRecipe(ev) { ev.dataTransfer.setData("text", ev.target.id); }
                    
                    function dropRecipe(ev) {
                        ev.preventDefault();
                        var data = ev.dataTransfer.getData("text");
                        var target = document.getElementById('recipe-target');
                        if (ev.target.id === 'recipe-target' || ev.target.parentNode.id === 'recipe-target') {
                            const node = document.getElementById(data);
                            // If dropped on another node, insert before
                             if(ev.target.classList.contains('draggable-step')) {
                                target.insertBefore(node, ev.target);
                            } else {
                                target.appendChild(node);
                            }
                        }
                    }

                    function checkRecipe() {
                        const target = document.getElementById('recipe-target');
                        const steps = target.getElementsByClassName('draggable-step');
                        const feedback = document.getElementById('recipe-feedback');
                        feedback.classList.remove('hidden', 'text-green-400', 'text-red-400');
                        
                        if(steps.length !== 4) {
                            feedback.innerText = "Faltam passos na receita!";
                            return;
                        }

                        // Check order via data-order
                        let correct = true;
                        for(let i=0; i<steps.length; i++) {
                            if(steps[i].getAttribute('data-order') != (i+1)) correct = false;
                        }

                        if(correct) {
                            feedback.innerText = "Algoritmo Perfeito! O bolo saiu delicioso.";
                            feedback.classList.add('text-green-400');
                        } else {
                            feedback.innerText = "A ordem está errada. O bolo solou ou queimou!";
                            feedback.classList.add('text-red-400');
                        }
                    }
                </script>
            `
        },
        {
            id: 603,
            title: "Aula 28: Funções (Máquinas de Valor)",
            duration: "60 min",
            objectives: ["Diferença entre Função e Procedimento", "Palavra-chave RETORNE", "Funções Matemáticas", "Funções Lógicas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Funções</h2>
                    <p class="text-gray-300">
                        Funções são máquinas que recebem ingredientes (parâmetros) e devolvem um produto pronto (retorno).
                    </p>

                    <!-- Visual Machine -->
                    <div class="glass p-8 rounded-xl flex items-center justify-center gap-4 flex-wrap">
                        <div class="flex flex-col items-center">
                            <input type="number" id="func-in-a" class="w-16 p-2 bg-black/30 border border-white/20 rounded text-center mb-2" value="5">
                            <input type="number" id="func-in-b" class="w-16 p-2 bg-black/30 border border-white/20 rounded text-center" value="3">
                            <span class="text-xs text-gray-500 mt-2">Parâmetros</span>
                        </div>
                        
                        <div class="relative">
                            <div class="h-2 w-16 bg-white/20 animate-pulse"></div>
                            <i class="fas fa-chevron-right absolute right-0 top-1/2 -translate-y-1/2 text-white/50"></i>
                        </div>

                        <div class="bg-pink-600 p-6 rounded-lg shadow-lg shadow-pink-600/50 flex flex-col items-center relative">
                            <div class="absolute -top-3 bg-pink-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Função</div>
                            <i class="fas fa-cog fa-spin text-4xl text-white/20 mb-2"></i>
                            <span class="font-bold font-mono">SOMAR(A, B)</span>
                        </div>

                        <div class="relative">
                            <div class="h-2 w-16 bg-white/20 animate-pulse"></div>
                            <i class="fas fa-chevron-right absolute right-0 top-1/2 -translate-y-1/2 text-white/50"></i>
                        </div>

                        <div class="flex flex-col items-center">
                            <div id="func-out" class="w-20 h-16 bg-green-500/20 border-2 border-green-500 rounded flex items-center justify-center font-bold text-2xl text-green-400">8</div>
                            <span class="text-xs text-gray-500 mt-2">Retorno</span>
                        </div>
                    </div>
                    <div class="text-center">
                        <button onclick="runMachine()" class="btn-primary px-6 py-2 rounded-full shadow-lg hover:scale-105 transition">Executar Máquina</button>
                    </div>

                    <!-- Math Lab -->
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-4">Laboratório: A Máquina Matemática</h3>
                        <p class="mb-4 text-sm">Implemente mentalmente a função para calcular a área de um retângulo.</p>
                        
                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="code-editor p-4">
                                <span class="syntax-keyword">funcao</span> calcularArea(base, altura)<br>
                                <span class="syntax-keyword">inicio</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">var</span> area: real<br>
                                &nbsp;&nbsp;area <- <input type="text" id="code-gap" class="w-24 bg-transparent border-b border-white/50 outline-none text-center font-mono text-pink-300" placeholder="???"><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">retorne</span> area<br>
                                <span class="syntax-keyword">fimfuncao</span>
                            </div>
                            <div class="space-y-4">
                                <div>
                                    <label class="text-xs">Base:</label>
                                    <input type="range" id="slider-base" min="1" max="10" value="5" class="w-full accent-pink-500" oninput="updateLabArea()">
                                    <span id="val-base">5</span>m
                                </div>
                                <div>
                                    <label class="text-xs">Altura:</label>
                                    <input type="range" id="slider-height" min="1" max="10" value="5" class="w-full accent-pink-500" oninput="updateLabArea()">
                                    <span id="val-height">5</span>m
                                </div>
                                <div class="p-4 bg-white/10 rounded text-center">
                                    Área Esperada: <span id="val-area" class="font-bold text-xl">25</span>m²
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                     function runMachine() {
                        const a = parseFloat(document.getElementById('func-in-a').value) || 0;
                        const b = parseFloat(document.getElementById('func-in-b').value) || 0;
                        const out = document.getElementById('func-out');
                        
                        out.classList.remove('animate-bounce');
                        out.innerText = '...';
                        
                        setTimeout(() => {
                            out.innerText = a + b;
                            out.classList.add('animate-bounce');
                        }, 500);
                     }

                     function updateLabArea() {
                        const b = document.getElementById('slider-base').value;
                        const h = document.getElementById('slider-height').value;
                        document.getElementById('val-base').innerText = b;
                        document.getElementById('val-height').innerText = h;
                        document.getElementById('val-area').innerText = b * h;
                        
                        // Check if code gap is vaguely correct
                        const gap = document.getElementById('code-gap').value.toLowerCase();
                        if(gap.includes('base') && gap.includes('altura') && gap.includes('*')) {
                            document.getElementById('code-gap').classList.add('text-green-400');
                        }
                     }
                </script>
            `
        },
        {
            id: 604,
            title: "Aula 29: Escopo (A Casa de Vidro)",
            duration: "60 min",
            objectives: ["Variáveis Locais vs Globais", "A Metáfora da Casa de Vidro", "Shadowing (Sombra)", "Evitando Colisões"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Onde estou? (Escopo)</h2>
                    <p class="text-gray-300">
                        O escopo é como uma regra de visibilidade. Imagine que seu código é uma cidade cheia de casas de vidro espelhado.
                    </p>

                    <!-- Analogy: Glass House -->
                    <div class="grid md:grid-cols-2 gap-6 items-center">
                        <div class="glass p-6 rounded-xl border-l-4 border-pink-500">
                            <h3 class="font-bold text-xl mb-4 text-pink-400">A Regra da Casa de Vidro</h3>
                            <ul class="space-y-4 text-sm">
                                <li class="flex items-start gap-3">
                                    <div class="bg-green-500/20 p-2 rounded text-green-400"><i class="fas fa-eye"></i></div>
                                    <div>
                                        <strong class="text-white">De dentro pra fora:</strong>
                                        <p class="text-gray-400">Quem está dentro da casa (função) CONSEGUE ver o que está na rua (global).</p>
                                    </div>
                                </li>
                                <li class="flex items-start gap-3">
                                    <div class="bg-red-500/20 p-2 rounded text-red-400"><i class="fas fa-eye-slash"></i></div>
                                    <div>
                                        <strong class="text-white">De fora pra dentro:</strong>
                                        <p class="text-gray-400">Quem está na rua (global) NÃO VÊ o que tem dentro da casa (local).</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <!-- Interactive House -->
                        <div class="relative h-64 border-2 border-dashed border-white/20 rounded-xl bg-gray-900 overflow-hidden group">
                            <!-- Global Space (Outside) -->
                            <div class="absolute top-2 left-2 text-xs font-mono text-blue-400">GLOBAL (Rua)</div>
                            <div class="absolute top-8 left-8 animate-bounce">
                                <i class="fas fa-sun text-yellow-500 text-3xl"></i>
                                <span class="text-xs block text-center mt-1">Sol</span>
                            </div>

                            <!-- Local Space (House) -->
                            <div class="absolute bottom-4 right-4 w-48 h-40 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2 shadow-2xl transition hover:bg-white/15">
                                <div class="text-[10px] uppercase font-bold text-pink-400 mb-2 border-b border-pink-500/30 pb-1">Função (Casa)</div>
                                <div class="flex flex-col gap-2">
                                    <div class="flex items-center gap-2 text-white/80">
                                        <i class="fas fa-tv text-cyan-400"></i>
                                        <span class="text-xs">TV (Local)</span>
                                    </div>
                                    <p class="text-[9px] text-gray-400 leading-tight mt-2 italic">
                                        "Eu vejo a TV e o Sol. O Sol lá fora não vê minha TV."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Shadowing Concept -->
                    <div class="glass p-6 mt-6">
                        <h3 class="font-bold text-lg mb-2"><i class="fas fa-moon text-indigo-400 mr-2"></i>Conceito: Shadowing (Sombra)</h3>
                        <p class="text-sm text-gray-300 mb-4">
                            O que acontece se você tiver uma variável Global chamada <code class="text-pink-400">nome</code> e criar uma Local também chamada <code class="text-pink-400">nome</code>?
                            A Local "faz sombra" na Global. Dentro da função, a Global desaparece!
                        </p>
                        
                        <div class="grid grid-cols-2 gap-4 text-xs font-mono bg-black/30 p-4 rounded">
                            <div class="border-r border-white/10 pr-4">
                                <span class="text-blue-400">var nome = "Global";</span><br><br>
                                funcao teste() {<br>
                                &nbsp;&nbsp;<span class="text-pink-400">var nome = "Local";</span><br>
                                &nbsp;&nbsp;escreva(nome); <span class="text-gray-500">// Imprime "Local"</span><br>
                                }
                            </div>
                            <div class="pl-4 flex items-center text-gray-400 italic">
                                A variável local tem prioridade absoluta dentro do seu escopo.
                            </div>
                        </div>
                    </div>

                    <!-- Lab: Fix the Leak -->
                    <div class="lab-box border-red-500/30">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg"><i class="fas fa-tools text-orange-400 mr-2"></i>Laboratório: Vazamento de Escopo</h3>
                            <span class="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">Erro Encontrado</span>
                        </div>
                        <p class="mb-4 text-sm">O código abaixo tenta acessar uma variável secreta. Tente consertar movendo a declaração para o lugar certo (Global).</p>

                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="relative group">
                                <div id="scope-code" class="code-editor p-4 text-sm relative z-10">
                                    <span class="text-gray-500">// Onde declarar para todos verem?</span><br>
                                    <div id="var-movable" draggable="true" ondragstart="dragVar(event)" class="bg-pink-500/20 border border-pink-500/50 text-pink-300 px-2 rounded inline-block cursor-move hover:bg-pink-500/40 transition">
                                        var segredo = 123;
                                    </div>
                                    <br><br>
                                    <span class="text-blue-400">funcao</span> acessarDados() {<br>
                                    &nbsp;&nbsp;<span class="text-gray-500">// Tenta ler aqui dentro</span><br>
                                    &nbsp;&nbsp;escreva(segredo);<br>
                                    }<br><br>
                                    <span class="text-blue-400">inicio_algoritmo</span><br>
                                    &nbsp;&nbsp;acessarDados();<br>
                                    &nbsp;&nbsp;<span id="drop-zone-global" ondragover="allowDropVar(event)" ondrop="dropVar(event)" class="border-2 border-dashed border-white/20 bg-white/5 rounded px-2 py-1 inline-block min-w-[150px] text-xs text-gray-500 text-center transition">
                                        (Solte aqui para Global)
                                    </span>
                                </div>
                            </div>
                            
                            <div class="flex flex-col justify-center gap-4">
                                <div id="console-output" class="bg-black/50 p-4 rounded font-mono text-sm h-32 overflow-hidden border border-red-500/30 text-red-400">
                                    > ERRO: Variável 'segredo' não definida.<br>
                                    > (A função não consegue ver o que ainda não foi declarado ou está preso em outro escopo)
                                </div>
                                <button onclick="runScopeTest()" class="btn-primary py-2 rounded">Testar Código</button>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    var isVarGlobal = false;

                    function dragVar(ev) {
                        ev.dataTransfer.setData("text", ev.target.id);
                        ev.target.style.opacity = "0.5";
                    }

                    function allowDropVar(ev) {
                        ev.preventDefault();
                        ev.target.classList.add("bg-white/20", "border-green-400");
                    }

                    function dropVar(ev) {
                        ev.preventDefault();
                        var data = ev.dataTransfer.getData("text");
                        var el = document.getElementById(data);
                        ev.target.innerHTML = ""; // Clear placeholder
                        ev.target.appendChild(el);
                        ev.target.classList.remove("bg-white/20", "border-dashed", "text-gray-500");
                        ev.target.classList.add("border-solid", "border-transparent", "p-0");
                        el.style.opacity = "1";
                        isVarGlobal = true;
                    }

                    function runScopeTest() {
                        const consoleEl = document.getElementById('console-output');
                        consoleEl.innerHTML = "> Executando...<br>";
                        
                        setTimeout(() => {
                            if(isVarGlobal) {
                                consoleEl.innerHTML += "<span class='text-green-400'>SUCESSO: '123'</span><br>> A variável agora é GLOBAL e visível da função.";
                                consoleEl.className = "bg-black/50 p-4 rounded font-mono text-sm h-32 overflow-hidden border border-green-500/30";
                            } else {
                                consoleEl.innerHTML += "<span class='text-red-400'>ERRO: Variável indefinida.</span><br>> Tente mover a declaração para o escopo global (fora da função/bloco).";
                                consoleEl.className = "bg-black/50 p-4 rounded font-mono text-sm h-32 overflow-hidden border border-red-500/30";
                            }
                        }, 500);
                    }
                </script>
            `
        },
        {
            id: 605,
            title: "Aula 30: Refatoração (O Doutor)",
            duration: "60 min",
            objectives: ["Identificar Code Smells (Mau Cheiro)", "Técnica: Extrair Função", "Técnica: Nomes Descritivos", "Manter o comportamento original"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">O Doutor de Código 🩺</h2>
                    <p class="text-gray-300">
                        Código também fica doente. Chamamos isso de <strong>Code Smells</strong> (Mau Cheiro). 
                        Refatorar é curar o código sem mudar o que ele faz (apenas como ele faz).
                    </p>

                    <!-- Analogy: Before & After -->
                    <div class="grid md:grid-cols-2 gap-6 items-center">
                        <div class="glass p-6 text-center">
                            <div class="text-6xl mb-4 opacity-50"><i class="fas fa-biohazard text-red-500"></i></div>
                            <h3 class="font-bold text-red-400">Código "Doente"</h3>
                            <ul class="text-left text-sm space-y-2 mt-4 text-gray-400">
                                <li><i class="fas fa-times text-red-500 mr-2"></i>Duplicação (WET)</li>
                                <li><i class="fas fa-times text-red-500 mr-2"></i>Variáveis "x", "y", "temp"</li>
                                <li><i class="fas fa-times text-red-500 mr-2"></i>Função gigante</li>
                                <li><i class="fas fa-times text-red-500 mr-2"></i>Números mágica (86400??)</li>
                            </ul>
                        </div>
                        <div class="glass p-6 text-center border border-green-500/30">
                            <div class="text-6xl mb-4 opacity-50"><i class="fas fa-heartbeat text-green-400"></i></div>
                            <h3 class="font-bold text-green-400">Código Saudável</h3>
                            <ul class="text-left text-sm space-y-2 mt-4 text-gray-400">
                                <li><i class="fas fa-check text-green-500 mr-2"></i>Reutilizável (DRY)</li>
                                <li><i class="fas fa-check text-green-500 mr-2"></i>Nomes claros</li>
                                <li><i class="fas fa-check text-green-500 mr-2"></i>Funções pequenas</li>
                                <li><i class="fas fa-check text-green-500 mr-2"></i>Constantes nomeadas</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Lab: Refactoring Surgery -->
                    <div class="lab-box border-indigo-500/30">
                         <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg text-indigo-400"><i class="fas fa-user-md mr-2"></i>Laboratório: Cirurgia de Código</h3>
                            <div id="surgery-score" class="text-xs bg-indigo-500/20 px-3 py-1 rounded">Problemas: <span id="smell-count">3</span></div>
                        </div>
                        <p class="mb-4 text-sm">Este código funciona, mas está feio. Clique nas partes marcadas em <span class="text-red-400 font-bold bg-red-500/10 px-1 rounded">VERMELHO</span> para aplicar a cura.</p>

                        <div class="grid grid-cols-1 gap-4">
                            <div class="code-editor p-6 text-sm relative transition-all duration-500" id="surgery-table">
                                <span class="text-blue-400">funcao</span> calcular(p) {<br>
                                &nbsp;&nbsp;<span class="text-gray-500">// Problema 1: Variável com nome ruim</span><br>
                                &nbsp;&nbsp;<span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(1, this)" id="smell-1">var x = p * 0.10;</span><br>
                                <br>
                                &nbsp;&nbsp;<span class="text-gray-500">// Problema 2: Número Mágico</span><br>
                                &nbsp;&nbsp;se (p > <span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(2, this)" id="smell-2">1000</span>) {<br>
                                &nbsp;&nbsp;&nbsp;&nbsp;x = x + 20;<br>
                                &nbsp;&nbsp;}<br>
                                <br>
                                &nbsp;&nbsp;<span class="text-gray-500">// Problema 3: Duplicação de Lógica</span><br>
                                &nbsp;&nbsp;<span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(3, this)" id="smell-3">escreva("O valor é: " + x);<br>&nbsp;&nbsp;escreva("Fim");</span><br>
                                }
                            </div>
                        </div>
                        
                        <div id="surgery-feedback" class="mt-4 text-center hidden">
                            <h4 class="font-bold text-green-400 text-xl mb-2 animate-bounce">Paciente Curado! 🎉</h4>
                            <p class="text-xs text-gray-400">Veja como ficou mais fácil de ler.</p>
                        </div>
                    </div>
                </div>

                <script>
                    var smellsFixed = {1: false, 2: false, 3: false};

                    function fixSmell(id, el) {
                        if(smellsFixed[id]) return;
                        
                        if(id === 1) {
                            // Rename Variable
                            el.className = "text-green-400 animate-pulse";
                            el.innerHTML = "var imposto = preco * 0.10;";
                        }
                        else if(id === 2) {
                            // Magic Number to Constant
                            el.className = "text-green-400 animate-pulse";
                            el.innerHTML = "LIMITE_VIP";
                        }
                        else if(id === 3) {
                            // Extract Method
                            el.className = "text-green-400 animate-pulse";
                            el.innerHTML = "mostrarResultado(imposto);";
                        }

                        smellsFixed[id] = true;
                        el.onclick = null;
                        el.classList.remove('cursor-pointer', 'bg-red-500/20');

                        // Check completion
                        const remaining = 3 - Object.values(smellsFixed).filter(Boolean).length;
                        document.getElementById('smell-count').innerText = remaining;

                        if(remaining === 0) {
                            document.getElementById('surgery-feedback').classList.remove('hidden');
                            document.getElementById('surgery-table').classList.add('border', 'border-green-500/30', 'shadow-lg', 'shadow-green-500/10');
                        }
                    }
                </script>
            `
        },

    ]
});
courseData.modules.push({
    id: 7,
    title: "Módulo 7: Projeto Jogo da Velha",
    description: "Construindo um jogo completo do zero",
    icon: "fa-gamepad",
    color: "from-yellow-500 to-amber-500",
    lessons: [
        {
            id: 701,
            title: "Aula 31: O Tabuleiro e Estrutura",
            duration: "60 min",
            objectives: ["Mapeando o Mundo Real", "Matrizes na Prática", "Eventos de Clique", "Estado Inicial"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Mapeando o Jogo</h2>
                    <p class="text-gray-300">
                        Todo jogo começa com uma estrutura de dados. Para o Jogo da Velha, precisamos de uma grade 3x3.
                        No computador, isso é um <strong>Vetor de 9 posições</strong> (mais fácil que matriz para este caso).
                    </p>

                    <!--Visual Grid Mapping-->
                    <div class="glass p-6 rounded-xl flex flex-col items-center">
                        <h3 class="font-bold text-yellow-400 mb-4">Mapa de Índices</h3>
                        <div class="grid grid-cols-3 gap-2 w-64">
                            ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `
                                <div class="h-20 bg-white/5 border border-white/10 rounded flex items-center justify-center relative hover:bg-white/10 transition group cursor-help">
                                    <span class="text-2xl font-bold text-white/20 group-hover:text-white transition">?</span>
                                    <span class="absolute top-1 left-1 text-[10px] text-gray-500 font-mono">idx: ${i}</span>
                                </div>
                            `).join('')}
                        </div>
                        <p class="mt-4 text-xs text-gray-400">
                            Usaremos um vetor: <code class="bg-black/30 p-1 rounded">tabuleiro[9]</code>
                        </p>
                    </div>

                    <div class="glass p-6 border-l-4 border-yellow-500">
                        <h3 class="font-bold text-xl mb-2">A Lógica da Inicialização</h3>
                        <p class="text-sm mb-4">Antes de qualquer jogada, o tabuleiro precisa estar vazio (null ou "").</p>
                        <div class="code-editor p-4">
                            <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 8 <span class="syntax-keyword">faca</span><br>
                            &nbsp;&nbsp;tabuleiro[i] = ""<br>
                            <span class="syntax-keyword">fimpara</span>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 702,
            title: "Aula 32: Jogadas e Alternância",
            duration: "60 min",
            objectives: ["Controle de Turno (X/O)", "Validando Jogada Inválida", "Atualizando o Estado", "Imutabilidade (Conceito)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Gerenciando Turnos</h2>
                    <p>O jogo precisa saber de quem é a vez e não deixar jogar onde já tem peça.</p>

                    <!--Turn Switcher Lab-->
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-3">Laboratório: Alternador de Estado</h3>
                        <p class="mb-4 text-sm">Clique no botão para simular uma jogada e trocar o turno.</p>
                        
                        <div class="flex items-center justify-center gap-8 mb-6">
                            <div id="player-x" class="p-4 rounded-xl bg-blue-500 text-white font-bold text-4xl shadow-lg ring-4 ring-white/50 transition-all scale-110">X</div>
                            <i class="fas fa-exchange-alt text-gray-500 text-2xl" id="turn-icon"></i>
                            <div id="player-o" class="p-4 rounded-xl bg-white/5 text-gray-500 font-bold text-4xl border border-white/10 transition-all opacity-50">O</div>
                        </div>

                        <button onclick="toggleTurn()" class="w-full btn-primary py-3 rounded text-lg font-bold">Simular Jogada</button>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-4 border border-red-500/30">
                            <h4 class="font-bold text-red-300 mb-2"><i class="fas fa-ban mr-2"></i>Regra de Ouro</h4>
                            <p class="text-sm">Se <code class="bg-black/30 p-1">tabuleiro[i]</code> já tiver valor, NÃO faça nada. Jogada inválida!</p>
                        </div>
                        <div class="glass p-4 border border-green-500/30">
                            <h4 class="font-bold text-green-300 mb-2"><i class="fas fa-sync mr-2"></i>Alternância</h4>
                            <p class="text-xs font-mono bg-black/30 p-2 rounded">
                                turno = (turno == 'X') ? 'O' : 'X'
                            </p>
                        </div>
                    </div>
                </div >

        <script>
            var currentTurn = 'X';
            function toggleTurn() {
                        const px = document.getElementById('player-x');
            const po = document.getElementById('player-o');
            const icon = document.getElementById('turn-icon');

            icon.classList.add('fa-spin');
                        setTimeout(() => icon.classList.remove('fa-spin'), 300);

            if(currentTurn === 'X') {
                currentTurn = 'O';
            // Activate O
            po.className = 'p-4 rounded-xl bg-pink-500 text-white font-bold text-4xl shadow-lg ring-4 ring-white/50 transition-all scale-110';
            // Deactivate X
            px.className = 'p-4 rounded-xl bg-white/5 text-gray-500 font-bold text-4xl border border-white/10 transition-all opacity-50';
                        } else {
                currentTurn = 'X';
            // Activate X
            px.className = 'p-4 rounded-xl bg-blue-500 text-white font-bold text-4xl shadow-lg ring-4 ring-white/50 transition-all scale-110';
            // Deactivate O
            po.className = 'p-4 rounded-xl bg-white/5 text-gray-500 font-bold text-4xl border border-white/10 transition-all opacity-50';
                        }
                    }
        </script>
            `
        },
        {
            id: 703,
            title: "Aula 33: A Lógica da Vitória",
            duration: "60 min",
            objectives: ["Identificando padrões", "Matriz de vitórias", "Algoritmo de verificação", "Otimização manual"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">O Juiz Virtual</h2>
                    <p>Como o computador sabe que alguém ganhou? Ele precisa checar <strong>8 possibilidades</strong> a cada jogada.</p>

                    <!--Winning Lines Visual-->
                    <div class="glass p-6">
                        <div class="flex flex-wrap justify-center gap-4">
                            <div class="w-24 h-24 border border-white/20 relative opacity-70" title="Linha 0">
                                <div class="grid grid-cols-3 h-full"><div class="bg-green-500/50"></div><div class="bg-green-500/50"></div><div class="bg-green-500/50"></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
                            </div>
                            <div class="w-24 h-24 border border-white/20 relative opacity-70" title="Coluna 1">
                                <div class="grid grid-cols-3 h-full"><div></div><div class="bg-green-500/50"></div><div></div><div></div><div class="bg-green-500/50"></div><div></div><div></div><div class="bg-green-500/50"></div><div></div></div>
                            </div>
                             <div class="w-24 h-24 border border-white/20 relative opacity-70" title="Diagonal">
                                <div class="grid grid-cols-3 h-full"><div class="bg-green-500/50"></div><div></div><div></div><div></div><div class="bg-green-500/50"></div><div></div><div></div><div></div><div class="bg-green-500/50"></div></div>
                            </div>
                        </div>
                        <p class="text-center text-xs mt-4 text-gray-400">Exemplos de combinações vencedoras</p>
                    </div>

                    <div class="code-editor p-4">
                        <span class="syntax-keyword">const</span> vitorias = [<br>
                        &nbsp;&nbsp;[0, 1, 2], [3, 4, 5], [6, 7, 8], <span class="syntax-comment">// Linhas</span><br>
                        &nbsp;&nbsp;[0, 3, 6], [1, 4, 7], [2, 5, 8], <span class="syntax-comment">// Colunas</span><br>
                        &nbsp;&nbsp;[0, 4, 8], [2, 4, 6]             <span class="syntax-comment">// Diagonais</span><br>
                        ]
                    </div>

                    <!-- Interactive Logic Check -->
                    <div class="lab-box">
                         <h3 class="font-bold text-lg mb-3">Teste sua Lógica</h3>
                         <p class="text-sm mb-4">Se X está nas posições 0, 1 e 2. O jogo acabou?</p>
                         <div class="flex gap-2">
                            <button onclick="alert('Correto! É a primeira linha.')" class="btn-primary flex-1 py-2 rounded">Sim, X ganhou</button>
                            <button onclick="alert('Errado. Olhe a primeira linha horizontal.')" class="bg-white/10 hover:bg-white/20 flex-1 py-2 rounded transition">Não</button>
                         </div>
                    </div>
                </div>
            `
        },
        {
            id: 704,
            title: "Aula 34: Inteligência Artificial (Básica)",
            duration: "60 min",
            objectives: ["Jogar contra PC", "Math.random()", "Loops 'enquanto'", "Evitando jogadas infinitas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Criando um Oponente</h2>
                    <p>Vamos criar uma "IA" que joga aleatoriamente. Não é inteligente, mas é imprevisível!</p>
                    
                    <div class="grid md:grid-cols-2 gap-6 items-center">
                        <div class="glass p-6 text-center">
                            <div class="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                                <i class="fas fa-robot text-5xl text-yellow-500"></i>
                            </div>
                            <h3 class="font-bold text-xl">Robô Bob</h3>
                            <p class="text-xs text-gray-400">Estratégia: "Chutar qualquer lugar vazio"</p>
                        </div>
                        
                        <div class="code-editor p-4 text-sm">
                            <span class="syntax-keyword">enquanto</span> (verdadeiro) <span class="syntax-keyword">faca</span><br>
                            &nbsp;&nbsp;posicao = random(0, 8)<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">se</span> (tabuleiro[posicao] == vazio) <span class="syntax-keyword">entao</span><br>
                            &nbsp;&nbsp;&nbsp;&nbsp;jogar(posicao)<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">pare</span><br>
                            &nbsp;&nbsp;<span class="syntax-keyword">fimse</span><br>
                            <span class="syntax-keyword">fimenquanto</span>
                        </div>
                    </div>
                    
                    <div class="glass p-4 border border-yellow-500/20">
                        <h4 class="font-bold text-yellow-500 mb-2"><i class="fas fa-exclamation-triangle mr-2"></i>Perigo: Loop Infinito</h4>
                        <p class="text-sm">Se o tabuleiro estiver cheio (velha), o Robô Bob vai ficar tentando achar um lugar vazio para sempre e travar o navegador. Precisamos verificar empate antes!</p>
                    </div>
                </div>
            `
        },
        {
            id: 705,
            title: "Aula 35: Laboratório Final (Jogo Completo)",
            duration: "60 min",
            objectives: ["Integração Total", "Polimento de UI", "Reset", "Implantar"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Hora do Show!</h2>
                    <p>Junte todas as peças. Aqui está o jogo completo rodando.</p>
                    
                    <div class="lab-box text-center bg-gray-900 border border-white/10 shadow-2xl p-8 max-w-md mx-auto">
                        <div class="flex justify-between items-center mb-6">
                            <div class="text-left">
                                <div class="text-xs text-gray-500 uppercase tracking-widest">Placar</div>
                                <div class="font-bold font-mono text-xl"><span class="text-blue-400">X: 0</span> - <span class="text-pink-400">O: 0</span></div>
                            </div>
                            <button onclick="resetTTT()" class="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition"><i class="fas fa-redo mr-1"></i> Reiniciar</button>
                        </div>

                        <div id="tictactoe-board" class="grid grid-cols-3 gap-3 mb-6">
                            <!-- Cells generated by JS -->
                        </div>
                        
                        <div id="ttt-status" class="py-2 px-4 bg-white/5 rounded text-sm font-bold animate-pulse text-blue-400 border border-blue-400/30">
                            Vez do Jogador X
                        </div>
                    </div>
                </div>
                <script>
                    var tttBoard = Array(9).fill(null);
                    var tttTurn = 'X';
                    var gameActive = true;
                    
                    function initTTT() {
                        const board = document.getElementById('tictactoe-board');
                        board.innerHTML = '';
                        tttBoard.forEach((cell, i) => {
                            const div = document.createElement('div');
                            div.className = \`h-20 bg-white/5 flex items-center justify-center text-4xl font-bold cursor-pointer rounded transition duration-200 \${!cell && gameActive ? 'hover:bg-white/10' : ''}\`;
                            
                            if(cell === 'X') div.classList.add('text-blue-500');
                            if(cell === 'O') div.classList.add('text-pink-500');
                            
                            div.innerText = cell || '';
                            div.onclick = () => playTTT(i);
                            board.appendChild(div);
                        });
                    }
                    
                    function playTTT(i) {
                        if(!tttBoard[i] && gameActive) {
                            tttBoard[i] = tttTurn;
                            checkWin();
                            if(gameActive) {
                                tttTurn = tttTurn === 'X' ? 'O' : 'X';
                                updateStatus();
                            }
                            initTTT();
                        }
                    }
                    
                    function updateStatus() {
                        const el = document.getElementById('ttt-status');
                        el.innerText = 'Vez do Jogador ' + tttTurn;
                        el.className = \`py-2 px-4 bg-white/5 rounded text-sm font-bold animate-pulse border \${tttTurn === 'X' ? 'text-blue-400 border-blue-400/30' : 'text-pink-400 border-pink-400/30'}\`;
                    }
                    
                    function checkWin() {
                         const wins = [
                            [0, 1, 2], [3, 4, 5], [6, 7, 8],
                            [0, 3, 6], [1, 4, 7], [2, 5, 8],
                            [0, 4, 8], [2, 4, 6]
                        ];
                        
                        for(let w of wins) {
                            const [a,b,c] = w;
                            if(tttBoard[a] && tttBoard[a] === tttBoard[b] && tttBoard[a] === tttBoard[c]) {
                                gameActive = false;
                                const el = document.getElementById('ttt-status');
                                el.innerText = 'VENCEDOR: ' + tttBoard[a] + '! 🎉';
                                el.className = 'py-2 px-4 bg-green-500 text-white rounded text-sm font-bold shadow-lg shadow-green-500/50';
                                return;
                            }
                        }
                        
                        if(!tttBoard.includes(null)) {
                            gameActive = false;
                            const el = document.getElementById('ttt-status');
                            el.innerText = 'EMPATE! 🤝';
                            el.className = 'py-2 px-4 bg-yellow-500 text-black rounded text-sm font-bold';
                        }
                    }
                    
                    function resetTTT() {
                        tttBoard = Array(9).fill(null);
                        tttTurn = 'X';
                        gameActive = true;
                        updateStatus();
                        initTTT();
                    }
                    
                    // Auto-init
                    setTimeout(initTTT, 100);
                </script>
            `
        }
    ]
});

// MÓDULO 8: Algoritmos Clássicos (5 aulas)
courseData.modules.push({
    id: 8,
    title: "Módulo 8: Algoritmos Clássicos",
    description: "Busca e Ordenação (Sorting & Searching)",
    icon: "fa-sort-amount-down",
    color: "from-teal-500 to-cyan-500",
    lessons: [
        {
            id: 801,
            title: "Aula 36: Bubble Sort (Ordenação Bolha)",
            duration: "60 min",
            objectives: ["Algoritmo de Ordenação", "Lógica de Troca (Swap)", "Visualização do processo", "Complexidade O(n²)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Bubble Sort</h2>
                    <p class="text-gray-300">
                        Imagine bolhas na água: as mais leves sobem. No Bubble Sort, os números maiores "flutuam" para o final da lista através de trocas sucessivas.
                    </p>
                    
                    <div class="glass p-6 text-center">
                        <div id="bubble-container" class="flex items-end justify-center gap-2 h-40 mb-6 bg-black/20 p-4 rounded border border-white/10">
                            <!-- Bars generated by JS -->
                        </div>
                        
                        <div class="flex gap-2 justify-center">
                            <button onclick="initBubble()" class="px-4 py-2 border border-white/20 rounded hover:bg-white/10"><i class="fas fa-random mr-2"></i>Embaralhar</button>
                            <button onclick="stepBubble()" class="btn-primary px-6 py-2 rounded shadow-lg shadow-teal-500/50"><i class="fas fa-step-forward mr-2"></i>Próximo Passo</button>
                            <button onclick="playBubble()" class="px-4 py-2 bg-teal-600/50 rounded hover:bg-teal-600"><i class="fas fa-play mr-2"></i>Auto</button>
                        </div>
                        <p id="bubble-status" class="mt-4 text-sm font-mono text-teal-400 min-h-[20px]">Estado inicial.</p>
                    </div>

                    <div class="code-editor p-4 text-sm">
                        <span class="syntax-keyword">para</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> n-1 <span class="syntax-keyword">faca</span><br>
                        &nbsp;&nbsp;<span class="syntax-keyword">para</span> j <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> n-i-1 <span class="syntax-keyword">faca</span><br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">se</span> (vetor[j] > vetor[j+1]) <span class="syntax-keyword">entao</span><br>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;trocar(j, j+1)<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">fimse</span><br>
                        &nbsp;&nbsp;<span class="syntax-keyword">fimpara</span><br>
                        <span class="syntax-keyword">fimpara</span>
                    </div>
                </div>

                <script>
                    var bubbleArr = [40, 10, 80, 30, 60, 20, 90, 50, 70];
                    var bI = 0;
                    var bJ = 0;
                    var bubbleInterval = null;
                    var isSorted = false;

                    function initBubble() {
                        bubbleArr = Array.from({length: 8}, () => Math.floor(Math.random() * 90) + 10);
                        bI = 0;
                        bJ = 0;
                        isSorted = false;
                        clearInterval(bubbleInterval);
                        drawBubble();
                        document.getElementById('bubble-status').innerText = "Vetor embaralhado.";
                    }

                    function drawBubble(activeA, activeB) {
                        const container = document.getElementById('bubble-container');
                        if(!container) return;
                        container.innerHTML = '';
                        bubbleArr.forEach((val, idx) => {
                            const bar = document.createElement('div');
                            bar.style.height = val + '%';
                            bar.className = 'w-8 bg-teal-500/50 border border-teal-400/30 rounded-t transition-all duration-200 flex items-end justify-center text-xs font-bold pb-1';
                            bar.innerText = val;
                            
                            if(idx === activeA || idx === activeB) {
                                bar.className = 'w-8 bg-yellow-500 border border-yellow-400 rounded-t transition-all duration-200 flex items-end justify-center text-xs font-bold pb-1 text-black scale-110 shadow-lg shadow-yellow-500/50';
                            }
                            if(idx >= bubbleArr.length - bI && bI > 0) {
                                 bar.className = 'w-8 bg-green-500 border border-green-400 rounded-t transition-all duration-200 flex items-end justify-center text-xs font-bold pb-1 shadow-lg shadow-green-500/50';
                            }
                            container.appendChild(bar);
                        });
                    }

                    function stepBubble() {
                        if(isSorted) return;
                        
                        if(bI >= bubbleArr.length) {
                            isSorted = true;
                            drawBubble();
                            document.getElementById('bubble-status').innerText = "Ordenação Concluída! 🎉";
                            document.getElementById('bubble-status').className = "mt-4 text-sm font-mono text-green-400 font-bold";
                            return;
                        }

                        if(bJ >= bubbleArr.length - bI - 1) {
                            bJ = 0;
                            bI++;
                            // Re-check completion
                            if(bI >= bubbleArr.length) {
                                isSorted = true;
                                drawBubble();
                                document.getElementById('bubble-status').innerText = "Ordenação Concluída! 🎉";
                                return;
                            }
                        }

                        // Compare bJ and bJ+1
                        drawBubble(bJ, bJ+1);
                        const status = document.getElementById('bubble-status');
                        
                        if(bubbleArr[bJ] > bubbleArr[bJ+1]) {
                            status.innerText = \`Troca: \${bubbleArr[bJ]} > \${bubbleArr[bJ+1]} -> Invertendo...\`;
                            let temp = bubbleArr[bJ];
                            bubbleArr[bJ] = bubbleArr[bJ+1];
                            bubbleArr[bJ+1] = temp;
                        } else {
                            status.innerText = \`OK: \${bubbleArr[bJ]} <= \${bubbleArr[bJ+1]} -> Mantém.\`;
                        }
                        
                        bJ++;
                    }

                    function playBubble() {
                        if(bubbleInterval) clearInterval(bubbleInterval);
                        bubbleInterval = setInterval(stepBubble, 200);
                    }
                    
                    // Init on load
                    setTimeout(initBubble, 500);
                </script>
            `
        },
        {
            id: 802,
            title: "Aula 37: Busca Sequencial (Linear)",
            duration: "60 min",
            objectives: ["Algoritmo de Busca", "Iteração Simples", "Pior caso O(n)", "Melhor caso O(1)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Busca Linear</h2>
                    <p class="text-gray-300">
                        Como achar uma agulha num palheiro? Pegando palha por palha.
                        É o método mais simples: olhe o primeiro, depois o segundo, depois o terceiro...
                    </p>
                    
                    <div class="lab-box">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="font-bold">Onde está o 42?</h3>
                            <button onclick="startLinearSearch()" class="btn-primary px-4 py-1 rounded text-sm">Iniciar Busca</button>
                        </div>
                        
                        <div id="linear-grid" class="grid grid-cols-10 gap-2 mb-4">
                            <!-- Boxes -->
                        </div>
                        
                        <div class="flex justify-between text-xs font-mono">
                            <span id="linear-steps">Passos: 0</span>
                            <span id="linear-status" class="text-yellow-400">Aguardando...</span>
                        </div>
                    </div>
                </div>
                
                <script>
                    var linearArr = [];
                    
                    function startLinearSearch() {
                        const grid = document.getElementById('linear-grid');
                        grid.innerHTML = '';
                        linearArr = Array.from({length: 20}, () => Math.floor(Math.random() * 100));
                        // Ensure 42 is there randomly
                        const targetIdx = Math.floor(Math.random() * 20);
                        linearArr[targetIdx] = 42;
                        
                        linearArr.forEach((val, i) => {
                            const box = document.createElement('div');
                            box.id = 'box-'+i;
                            box.className = 'h-10 bg-white/5 border border-white/10 rounded flex items-center justify-center font-bold text-gray-500';
                            box.innerText = '?'; // Hidden initially
                            grid.appendChild(box);
                        });
                        
                        let current = 0;
                        document.getElementById('linear-steps').innerText = "Passos: 0";
                        document.getElementById('linear-status').innerText = "Procurando 42...";
                        
                        const interval = setInterval(() => {
                            if(current >= 20) {
                                clearInterval(interval);
                                document.getElementById('linear-status').innerText = "Não encontrado (impossível neste exemplo).";
                                return;
                            }
                            
                            const box = document.getElementById('box-'+current);
                            box.innerText = linearArr[current];
                            
                            if(linearArr[current] === 42) {
                                box.className = 'h-10 bg-green-500 border border-green-400 rounded flex items-center justify-center font-bold text-black shadow-lg shadow-green-500/50 scale-110 transition';
                                document.getElementById('linear-status').innerText = \`ENCONTRADO no índice \${current}!\`;
                                document.getElementById('linear-status').className = "text-green-400 font-bold";
                                clearInterval(interval);
                            } else {
                                box.className = 'h-10 bg-red-500/20 border border-red-500/50 rounded flex items-center justify-center font-bold text-red-300';
                            }
                            
                            document.getElementById('linear-steps').innerText = "Passos: " + (current + 1);
                            current++;
                        }, 300);
                    }
                </script>
            `
        },
        {
            id: 803,
            title: "Aula 38: Busca Binária",
            duration: "60 min",
            objectives: ["Dividir para Conquistar", "Vetor Ordenado", "Eficiência Logarítmica O(log n)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Busca Binária</h2>
                    <p class="text-gray-300">
                        Em vez de olhar um por um, vamos <strong>cortar o problema pela metade</strong> a cada passo.
                        Exige que os dados estejam ordenados (como um dicionário).
                    </p>
                    
                    <div class="glass p-6 rounded-xl border-l-4 border-teal-500 flex flex-col items-center">
                        <h3 class="font-bold mb-4">Jogo: Adivinhe o Número (1 a 100)</h3>
                        <p class="text-sm mb-6 text-center text-gray-400">
                            Pense em um número. O computador vai tentar adivinhar usando Busca Binária.
                        </p>
                        
                        <div class="text-6xl font-bold font-mono text-teal-400 mb-6 animate-pulse" id="guess-display">50?</div>
                        
                        <div class="flex gap-4" id="binary-controls">
                            <button onclick="binaryGuess('lower')" class="px-6 py-3 bg-red-500/20 border border-red-500/50 rounded hover:bg-red-500/40 transition">É Menor <i class="fas fa-arrow-down ml-2"></i></button>
                            <button onclick="binaryGuess('correct')" class="px-6 py-3 bg-green-500 text-white font-bold rounded shadow-lg shadow-green-500/50 hover:scale-105 transition"><i class="fas fa-check mr-2"></i>É esse!</button>
                            <button onclick="binaryGuess('higher')" class="px-6 py-3 bg-blue-500/20 border border-blue-500/50 rounded hover:bg-blue-500/40 transition">É Maior <i class="fas fa-arrow-up ml-2"></i></button>
                        </div>
                        <button onclick="resetBinary()" id="binary-reset" class="hidden mt-4 text-sm text-gray-500 underline">Jogar de novo</button>
                        
                        <div class="mt-6 w-full bg-black/30 h-2 rounded-full overflow-hidden">
                            <div id="binary-range" class="h-full bg-teal-500/50 transition-all duration-300" style="width: 100%; margin-left: 0%"></div>
                        </div>
                        <div class="flex justify-between w-full text-[10px] text-gray-500 mt-1">
                            <span id="range-min">Min: 1</span>
                            <span id="range-max">Max: 100</span>
                        </div>
                    </div>
                </div>
                
                <script>
                    var min = 1;
                    var max = 100;
                    var currentGuess = 50;
                    
                    function binaryGuess(feedback) {
                        const display = document.getElementById('guess-display');
                        const rangeBar = document.getElementById('binary-range');
                        
                        if(feedback === 'correct') {
                            display.innerText = "Acertei! 🎉";
                            display.className = "text-6xl font-bold font-mono text-green-400 mb-6 bounce";
                            document.getElementById('binary-controls').classList.add('hidden');
                            document.getElementById('binary-reset').classList.remove('hidden');
                            return;
                        }
                        
                        if(feedback === 'lower') {
                            max = currentGuess - 1;
                        } else {
                            min = currentGuess + 1;
                        }
                        
                        // Calculate next guess (middle)
                        currentGuess = Math.floor((min + max) / 2);
                        
                        // Prevent broken state
                        if(min > max) {
                            display.innerText = "Você mentiu! 😠";
                            display.className = "text-4xl font-bold font-mono text-red-500 mb-6";
                            document.getElementById('binary-controls').classList.add('hidden');
                             document.getElementById('binary-reset').classList.remove('hidden');
                            return;
                        }
                        
                        display.innerText = currentGuess + "?";
                        
                        // Update visuals
                        document.getElementById('range-min').innerText = "Min: " + min;
                        document.getElementById('range-max').innerText = "Max: " + max;
                        
                        // Visual bar logic is tricky for percent, roughly:
                        const total = 100;
                        const width = max - min;
                        const left = min;
                        rangeBar.style.width = width + '%';
                        rangeBar.style.marginLeft = left + '%';
                    }
                    
                    function resetBinary() {
                        min = 1;
                        max = 100;
                        currentGuess = 50;
                        document.getElementById('guess-display').innerText = "50?";
                        document.getElementById('guess-display').className = "text-6xl font-bold font-mono text-teal-400 mb-6 animate-pulse";
                        document.getElementById('binary-controls').classList.remove('hidden');
                        document.getElementById('binary-reset').classList.add('hidden');
                        document.getElementById('binary-range').style.width = '100%';
                        document.getElementById('binary-range').style.marginLeft = '0%';
                        document.getElementById('range-min').innerText = "Min: 1";
                        document.getElementById('range-max').innerText = "Max: 100";
                    }
                </script>
            `
        },
        {
            id: 804,
            title: "Aula 39: Complexidade (Big O)",
            duration: "60 min",
            objectives: ["Notação Big O", "Análise de Algoritmos", "Tempo vs Espaço", "O(1) vs O(n) vs O(n²)"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Complexidade (Big O)</h2>
                    <p class="text-gray-300">
                        Como sabemos se um algoritmo é rápido? Não contamos segundos, contamos <strong>operações</strong> em relação ao tamanho da entrada (N).
                    </p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <!-- O(1) -->
                        <div class="glass p-4 border-t-4 border-green-500 hover:scale-105 transition">
                            <h3 class="font-bold text-green-400 text-xl mb-2">O(1)</h3>
                            <p class="text-xs text-gray-400 mb-2">Constante</p>
                            <div class="h-20 flex items-center justify-center">
                                <i class="fas fa-fighter-jet text-4xl text-green-500"></i>
                            </div>
                            <p class="text-xs mt-2">Pegar um item do vetor pelo índice. Leva o mesmo tempo se o vetor tem 10 ou 1 milhão de itens.</p>
                        </div>
                        
                        <!-- O(n) -->
                        <div class="glass p-4 border-t-4 border-yellow-500 hover:scale-105 transition">
                            <h3 class="font-bold text-yellow-400 text-xl mb-2">O(n)</h3>
                            <p class="text-xs text-gray-400 mb-2">Linear</p>
                            <div class="h-20 flex items-center justify-center">
                                <i class="fas fa-running text-4xl text-yellow-500"></i>
                            </div>
                            <p class="text-xs mt-2">Loop simples (Busca Linear). Se dobrar os dados, dobra o tempo.</p>
                        </div>
                        
                        <!-- O(n^2) -->
                        <div class="glass p-4 border-t-4 border-red-500 hover:scale-105 transition">
                            <h3 class="font-bold text-red-400 text-xl mb-2">O(n²)</h3>
                            <p class="text-xs text-gray-400 mb-2">Quadrático</p>
                            <div class="h-20 flex items-center justify-center">
                                <i class="fas fa-turtle text-4xl text-red-500"></i>
                            </div>
                            <p class="text-xs mt-2">Loop dentro de loop (Bubble Sort). Fica lento MUITO rápido.</p>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 805,
            title: "Aula 40: Otimização",
            duration: "60 min",
            objectives: ["Refatorar para performance", "Evitar repetições", "Cache e Memória", "Early Return"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Otimização</h2>
                    <p>Fazer o mesmo trabalho com menos esforço.</p>
                    
                    <div class="lab-box">
                        <h3 class="font-bold text-lg mb-4">Desafio: Soma de 1 até N</h3>
                        <p class="mb-4 text-sm">Qual a forma mais rápida de somar 1 + 2 + 3 + ... + 100?</p>
                        
                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="p-4 border border-white/10 rounded bg-white/5 opacity-50 hover:opacity-100 transition cursor-pointer" onclick="alert('Funciona, mas é O(n). Se N for 1 bilhão, demora.')">
                                <div class="font-bold text-xs mb-2 text-gray-400">Opção A (Loop)</div>
                                <code class="text-xs text-pink-300">
                                    soma = 0<br>
                                    para i de 1 ate 100<br>
                                    &nbsp;&nbsp;soma = soma + i
                                </code>
                            </div>
                            
                            <div class="p-4 border border-teal-500/50 rounded bg-teal-500/10 hover:bg-teal-500/20 transition cursor-pointer" onclick="alert('Genial! É O(1). Fórmula de Gauss.')">
                                <div class="font-bold text-xs mb-2 text-teal-400">Opção B (Matemática)</div>
                                <code class="text-xs text-teal-300">
                                    soma = (100 * (100+1)) / 2
                                </code>
                                <div class="mt-2 text-[10px] text-teal-200"><i class="fas fa-bolt mr-1"></i> Instantâneo</div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }
    ]
});

// MÓDULO 9: Recursividade (5 aulas)
courseData.modules.push({
    id: 9,
    title: "Módulo 9: Recursividade",
    description: "Funções que chamam a si mesmas",
    icon: "fa-infinity",
    color: "from-violet-500 to-purple-500",
    lessons: [
        {
            id: 901,
            title: "Aula 41: O que é Recursão?",
            duration: "60 min",
            objectives: ["Conceito", "Caso Base", "Passo Recursivo"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Recursividade</h2>
                    <p>Uma função que chama a si mesma para resolver um problema menor.</p>
                    
                    <div class="glass p-6 text-center">
                        <div class="inline-block p-4 border border-violet-500 rounded relative">
                            <i class="fas fa-box text-3xl mb-2"></i>
                            <div class="text-xs">Função</div>
                            <div class="absolute -top-2 -right-2 w-6 h-6 bg-violet-500 rounded-full flex items-center justify-center text-xs">
                                <i class="fas fa-redo"></i>
                            </div>
                        </div>
                        <p class="mt-4 text-sm text-gray-400">Como bonecas russas: abre uma, tem outra igual dentro.</p>
                    </div>
                </div>
            `
        },
        {
            id: 902,
            title: "Aula 42: Fatorial",
            duration: "60 min",
            objectives: ["Matemática Recursiva", "5! = 5 * 4!", "Rastreio"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Exemplo Clássico: Fatorial</h2>
                    <p>Calculando 5! (Fatorial de 5).</p>
                    
                    <div class="code-editor p-4">
                        <span class="syntax-keyword">funcao</span> fatorial(n)<br>
                        &nbsp;&nbsp;<span class="syntax-keyword">se</span> (n == 1) <span class="syntax-keyword">entao</span><br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">retorne</span> 1 <span class="syntax-comment">// Caso Base</span><br>
                        &nbsp;&nbsp;<span class="syntax-keyword">senao</span><br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">retorne</span> n * fatorial(n - 1)<br>
                        &nbsp;&nbsp;<span class="syntax-keyword">fimse</span><br>
                        <span class="syntax-keyword">fimfuncao</span>
                    </div>
                </div>
            `
        },
        {
            id: 903,
            title: "Aula 43: Fibonacci",
            duration: "60 min",
            objectives: ["Sequência", "Dupla Recursão", "Árvore de Chamadas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Fibonacci</h2>
                    <p>Cada número é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8...</p>
                    
                    <div class="glass p-6">
                        <div class="flex items-center justify-center gap-2">
                            <div class="w-8 h-8 flex items-center justify-center border rounded">1</div>
                            <div class="w-8 h-8 flex items-center justify-center border rounded">1</div>
                            <div class="w-8 h-8 flex items-center justify-center border rounded border-violet-500 text-violet-400 font-bold">2</div>
                            <div class="w-8 h-8 flex items-center justify-center border rounded">3</div>
                            <div class="w-8 h-8 flex items-center justify-center border rounded">5</div>
                        </div>
                         <div class="text-center mt-2 text-xs">fib(n) = fib(n-1) + fib(n-2)</div>
                    </div>
                </div>
            `
        },
        {
            id: 904,
            title: "Aula 44: Stack Overflow",
            duration: "60 min",
            objectives: ["Pilha de Execução", "Memória", "Loops infinitos recursivos"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Perigo: Stack Overflow</h2>
                    <p>O que acontece se esquecermos o caso base?</p>
                    
                    <div class="glass p-6 border border-red-500/50 bg-red-500/5">
                        <h3 class="text-red-400 font-bold mb-2">Erro de Pilha</h3>
                        <div class="space-y-1 overflow-hidden h-32 relative">
                            <div class="w-full h-6 bg-red-500/20 rounded border border-red-500/30 text-xs flex items-center justify-center">Chamada N</div>
                            <div class="w-full h-6 bg-red-500/20 rounded border border-red-500/30 text-xs flex items-center justify-center">Chamada N+1</div>
                            <div class="w-full h-6 bg-red-500/20 rounded border border-red-500/30 text-xs flex items-center justify-center">Chamada N+2</div>
                             <div class="w-full h-6 bg-red-500/20 rounded border border-red-500/30 text-xs flex items-center justify-center">...</div>
                             <div class="absolute bottom-0 w-full text-center bg-black/80 text-red-500 font-bold">MEMÓRIA CHEIA</div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 905,
            title: "Aula 45: Torre de Hanoi",
            duration: "60 min",
            objectives: ["Problema complexo", "Solução elegante", "Jogo"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Torre de Hanoi</h2>
                    <p>Mover os discos da Torre A para C, um por vez, sem colocar maior sobre menor.</p>
                    
                    <div class="lab-box flex justify-center gap-8">
                         <div class="flex flex-col items-center justify-end w-24 h-32 border-b-4 border-white">
                            <div class="w-2 mb-full h-24 bg-white/20 absolute"></div>
                            <div class="w-16 h-4 bg-violet-500 rounded mb-1 z-10"></div>
                            <div class="w-20 h-4 bg-purple-600 rounded mb-1 z-10"></div>
                            <div class="w-24 h-4 bg-indigo-700 rounded z-10"></div>
                            <div class="mt-2 text-xs">A</div>
                         </div>
                         <div class="flex flex-col items-center justify-end w-24 h-32 border-b-4 border-white">
                            <div class="w-2 mb-full h-24 bg-white/20 absolute"></div>
                            <div class="mt-2 text-xs">B</div>
                         </div>
                         <div class="flex flex-col items-center justify-end w-24 h-32 border-b-4 border-white">
                            <div class="w-2 mb-full h-24 bg-white/20 absolute"></div>
                            <div class="mt-2 text-xs">C</div>
                         </div>
                    </div>
                </div>
            `
        }
    ]
});

// MÓDULO 10: Manipulação de Arquivos (5 aulas)
courseData.modules.push({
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
});

// MÓDULO 11: Orientação a Objetos (5 aulas)
courseData.modules.push({
    id: 11,
    title: "Módulo 11: Orientação a Objetos",
    description: "Classes, Objetos e Paradigma OO",
    icon: "fa-project-diagram",
    color: "from-blue-600 to-indigo-600",
    lessons: [
        {
            id: 1101,
            title: "Aula 51: Classes e Objetos",
            duration: "60 min",
            objectives: ["Molde vs Instância", "Abstração", "Mundo Real"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Classes e Objetos</h2>
                    <p>A Classe é a planta da casa. O Objeto é a casa construída.</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-4 text-center border border-blue-400/50">
                            <i class="fas fa-file-blueprint text-4xl text-blue-400 mb-2"></i>
                            <h3 class="font-bold text-blue-400">Classe (Carro)</h3>
                            <ul class="text-xs text-left mt-2 pl-4 list-disc text-gray-400">
                                <li>Cor</li>
                                <li>Modelo</li>
                                <li>Acelerar()</li>
                            </ul>
                        </div>
                        <div class="glass p-4 text-center border border-green-400/50">
                            <i class="fas fa-car text-4xl text-green-400 mb-2"></i>
                            <h3 class="font-bold text-green-400">Objeto (Ferrari)</h3>
                            <ul class="text-xs text-left mt-2 pl-4 list-disc text-gray-400">
                                <li>Vermelho</li>
                                <li>F50</li>
                                <li>VRUUUM!</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1102,
            title: "Aula 52: Atributos e Métodos",
            duration: "60 min",
            objectives: ["Características (Dados)", "Ações (Funções)", "this / self"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Atributos e Métodos</h2>
                    <p>O que o objeto TEM e o que ele FAZ.</p>
                    
                    <div class="code-editor p-4">
                        <span class="syntax-keyword">classe</span> Heroi {<br>
                        &nbsp;&nbsp;<span class="syntax-comment">// Atributos</span><br>
                        &nbsp;&nbsp;nome: texto<br>
                        &nbsp;&nbsp;hp: inteiro<br><br>
                        &nbsp;&nbsp;<span class="syntax-comment">// Método</span><br>
                        &nbsp;&nbsp;<span class="syntax-keyword">metodo</span> atacar() {<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(this.nome + " atacou!")<br>
                        &nbsp;&nbsp;}<br>
                        }
                    </div>
                </div>
            `
        },
        {
            id: 1103,
            title: "Aula 53: Encapsulamento",
            duration: "60 min",
            objectives: ["Proteção de dados", "Privado vs Público", "Getters e Setters"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Encapsulamento</h2>
                    <p>Não deixe ninguém mexer nos fios desencapados do seu objeto. Use uma capa!</p>
                    
                    <div class="glass p-6 flex items-center gap-4">
                         <div class="p-4 border border-red-500 rounded bg-red-500/10">
                            <i class="fas fa-lock"></i> Saldo Bancário
                         </div>
                         <i class="fas fa-arrow-right"></i>
                         <div class="text-sm">Só acessível via <span class="text-green-400 font-mono">depositar()</span> ou <span class="text-green-400 font-mono">sacar()</span>.</div>
                    </div>
                </div>
            `
        },
        {
            id: 1104,
            title: "Aula 54: Herança",
            duration: "60 min",
            objectives: ["Reuso de código", "Pai e Filho", "Extends"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Herança</h2>
                    <p>Cachorro É UM Animal. Carro É UM Veículo.</p>
                    
                    <div class="text-center">
                        <div class="inline-block p-4 border border-white/20 rounded mb-4">
                            <i class="fas fa-paw"></i> Animal (Comer, Dormir)
                        </div>
                        <div class="flex justify-center gap-8">
                            <div class="relative">
                                <div class="h-8 w-0.5 bg-white/20 absolute -top-8 left-1/2"></div>
                                <div class="p-3 border border-white/20 rounded bg-white/5">
                                    <i class="fas fa-dog"></i> Cachorro<br><span class="text-xs text-gray-400">+ Latir()</span>
                                </div>
                            </div>
                            <div class="relative">
                                <div class="h-8 w-0.5 bg-white/20 absolute -top-8 left-1/2"></div>
                                <div class="p-3 border border-white/20 rounded bg-white/5">
                                    <i class="fas fa-cat"></i> Gato<br><span class="text-xs text-gray-400">+ Miar()</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1105,
            title: "Aula 55: Polimorfismo",
            duration: "60 min",
            objectives: ["Múltiplas formas", "Sobrescrita", "Flexibilidade"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Polimorfismo</h2>
                    <p>O mesmo método se comporta diferente em objetos diferentes.</p>
                    
                    <div class="lab-box">
                        <button onclick="playSound('dog')" class="btn-primary m-2">Animal 1 (Cão)</button>
                        <button onclick="playSound('cat')" class="btn-primary m-2">Animal 2 (Gato)</button>
                        <button onclick="playSound('cow')" class="btn-primary m-2">Animal 3 (Vaca)</button>
                        <div id="poly-out" class="mt-4 text-xl font-bold animate-pulse"></div>
                    </div>
                </div>
                <script>
                    function playSound(type) {
                        const sounds = {
                            dog: "Au Au!",
                            cat: "Miau!",
                            cow: "Muuu!"
                        };
                        document.getElementById('poly-out').innerText = "animal.falar() -> " + sounds[type];
                    }
                </script>
            `
        }
    ]
});

// MÓDULO 12: Projeto Final (5 aulas)
courseData.modules.push({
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
                        &nbsp;&nbsp;{ id: 1, titulo: "Dom Casmurro", disponivel: <span class="syntax-keyword">verdadeiro</span> },<br>
                        &nbsp;&nbsp;{ id: 2, titulo: "1984", disponivel: <span class="syntax-keyword">falso</span> }<br>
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
});


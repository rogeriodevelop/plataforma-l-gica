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

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-cyan-500">
                                <h3 class="text-xl font-bold mb-4 text-cyan-400">
                                    <i class="fas fa-project-diagram mr-2"></i>Metodologias: O Caminho da Implementação
                                </h3>
                                <p class="mb-4">
                                    Metodologias organizam como saímos de uma ideia para um código funcional.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-6 mb-4">
                                    <div class="bg-blue-500/10 p-5 rounded border-2 border-blue-500/30">
                                        <h4 class="font-bold text-blue-400 mb-2 flex items-center gap-2">
                                            <i class="fas fa-water"></i> Cascata (Waterfall)
                                        </h4>
                                        <p class="text-xs mb-3 text-gray-400 italic">"Termine um antes de começar o próximo."</p>
                                        <div class="space-y-1 text-xs font-mono">
                                            <div class="p-1 bg-black/30 rounded">1. Requisitos Históricos</div>
                                            <div class="p-1 bg-black/30 rounded">2. Design Completo</div>
                                            <div class="p-1 bg-black/30 rounded">3. Implementação Rígida</div>
                                            <div class="p-1 bg-black/30 rounded">4. Testes Finais</div>
                                        </div>
                                        <p class="mt-3 text-[10px] text-gray-500">Ideal para sistemas onde erros custam vidas (aviões, hospitais).</p>
                                    </div>
                                    
                                    <div class="bg-green-500/10 p-5 rounded border-2 border-green-500/30">
                                        <h4 class="font-bold text-green-400 mb-2 flex items-center gap-2">
                                            <i class="fas fa-sync"></i> Ágil (Scrum/Kanban)
                                        </h4>
                                        <p class="text-xs mb-3 text-gray-400 italic">"Pequenas entregas, feedback constante."</p>
                                        <div class="space-y-1 text-xs font-mono">
                                            <div class="p-1 bg-black/30 rounded">↻ Planejar Sprint (1-4 semanas)</div>
                                            <div class="p-1 bg-black/30 rounded">↻ Desenvolver & Testar Diário</div>
                                            <div class="p-1 bg-black/30 rounded">↻ Revisar com o Cliente</div>
                                            <div class="p-1 bg-black/30 rounded">↻ Ajustar e Repetir</div>
                                        </div>
                                        <p class="mt-3 text-[10px] text-gray-500">Padrão da indústria moderna (Netflix, Instagram, Bancos).</p>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-red-500">
                                <h3 class="text-xl font-bold mb-4 text-red-400">
                                    <i class="fas fa-bug mr-2"></i>A Arte de Debugging (Depuração)
                                </h3>
                                <p class="mb-4">
                                    Até os melhores seniors cometem erros. A diferença está em como eles encontram o bug.
                                </p>
                                
                                <div class="grid md:grid-cols-3 gap-4 mb-4">
                                    <div class="p-3 bg-red-500/10 border border-red-500/20 rounded text-center">
                                        <i class="fas fa-spell-check text-2xl mb-2 text-red-400"></i>
                                        <h5 class="font-bold text-xs uppercase">Sintaxe</h5>
                                        <p class="text-[10px] text-gray-400">Escreveu errado. O PC nem executa.</p>
                                    </div>
                                    <div class="p-3 bg-orange-500/10 border border-orange-500/20 rounded text-center">
                                        <i class="fas fa-brain text-2xl mb-2 text-orange-400"></i>
                                        <h5 class="font-bold text-xs uppercase">Lógica</h5>
                                        <p class="text-[10px] text-gray-400">Código roda, mas o resultado é absurdo.</p>
                                    </div>
                                    <div class="p-3 bg-purple-500/10 border border-purple-500/20 rounded text-center">
                                        <i class="fas fa-bomb text-2xl mb-2 text-purple-400"></i>
                                        <h5 class="font-bold text-xs uppercase">Runtime</h5>
                                        <p class="text-[10px] text-gray-400">Explode no meio ("divisão por zero").</p>
                                    </div>
                                </div>

                                <div class="bg-gray-800/50 p-4 rounded-xl border border-white/5">
                                    <h4 class="font-bold text-sm mb-2 text-yellow-400 flex items-center gap-2">
                                        <i class="fas fa-duck"></i> Técnica do Pato de Borracha (Rubber Duck)
                                    </h4>
                                    <p class="text-xs text-gray-300">
                                        Explique seu código linha por linha para um objeto (ou seu pato). 
                                        No meio da explicação, você geralmente percebe onde sua lógica falhou. 
                                        <strong>"Ah, eu esqueci de somar as notas antes de dividir!"</strong>
                                    </p>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-purple-500">
                                <h3 class="text-xl font-bold mb-4 text-purple-400">
                                    <i class="fas fa-check-double mr-2"></i>Estratégia de Testes e Casos de Borda
                                </h3>
                                <div class="flex flex-col md:flex-row gap-6">
                                    <div class="flex-1">
                                        <p class="text-sm mb-4">
                                            Testar o "caminho feliz" (7.0 e 8.0) é fácil. O segredo está nos <strong class="text-purple-400">Casos de Borda (Edge Cases)</strong>:
                                        </p>
                                        <ul class="space-y-2 text-xs">
                                            <li class="flex items-center gap-2">
                                                <i class="fas fa-exclamation-triangle text-orange-400"></i>
                                                <span><strong>Zero:</strong> Como ele trata 0 e 0?</span>
                                            </li>
                                            <li class="flex items-center gap-2">
                                                <i class="fas fa-exclamation-triangle text-orange-400"></i>
                                                <span><strong>Máximo:</strong> 10 e 10 quebram a média?</span>
                                            </li>
                                            <li class="flex items-center gap-2">
                                                <i class="fas fa-exclamation-triangle text-orange-400"></i>
                                                <span><strong>Exatos:</strong> 6.0 (em cima da média) é aprovado?</span>
                                            </li>
                                            <li class="flex items-center gap-2">
                                                <i class="fas fa-exclamation-triangle text-orange-400"></i>
                                                <span><strong>Inválidos:</strong> Se o user digitar "dez" em vez de 10?</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div class="flex-1 bg-black/40 p-4 rounded-xl border border-purple-500/20 font-mono text-[11px]">
                                        <div class="text-purple-400 mb-2">// Plano de Teste System</div>
                                        <div>TEST_1: n1=7, n2=9 => AVG=8 status=PASS</div>
                                        <div>TEST_2: n1=5, n2=4 => AVG=4.5 status=FAIL</div>
                                        <div>TEST_3: n1=6, n2=6 => AVG=6 status=PASS (Edge)</div>
                                        <div class="text-green-400 mt-2">// Todos os testes passaram! ✓</div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6 border-l-4 border-green-500">
                                <h3 class="text-xl font-bold mb-4 text-green-400">
                                    <i class="fas fa-code-branch mr-2"></i>Versionamento: Sua Máquina do Tempo
                                </h3>
                                <p class="text-sm mb-4">
                                    Em projetos reais, usamos o <strong class="text-green-400">Git</strong> para salvar o histórico. Imagine que você deletou algo importante por erro. Sem Git, você perdeu. Com Git, você volta no tempo.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="bg-black/50 p-3 rounded font-mono text-xs">
                                        <div class="text-gray-500"># Iniciando projeto</div>
                                        <div class="text-blue-400">git init</div>
                                        <div class="text-gray-500 mt-2"># Preparando arquivos</div>
                                        <div class="text-blue-400">git add .</div>
                                        <div class="text-gray-500 mt-2"># Salvando (Commit)</div>
                                        <div class="text-blue-400">git commit -m "feat: calc media"</div>
                                    </div>
                                    <div class="flex flex-col justify-center gap-2">
                                        <div class="flex items-center gap-2 text-xs">
                                            <span class="w-4 h-4 rounded-full bg-green-500"></span>
                                            <span><strong>v1.0</strong>: Só calcula média</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-xs">
                                            <span class="w-4 h-4 rounded-full bg-blue-500"></span>
                                            <span><strong>v1.1</strong>: Adicionou cores no resultado</span>
                                        </div>
                                        <div class="flex items-center gap-2 text-xs">
                                            <span class="w-4 h-4 rounded-full bg-yellow-500"></span>
                                            <span><strong>v2.0</strong>: Suporte a 3 notas</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3 text-primary"><i class="fas fa-flask mr-2"></i>Mão na Massa: Desafio Final do Módulo 1</h3>
                                <p class="mb-4">Complete o algoritmo seguindo as especificações. Lembre-se de testar com 6.0 (limite) e 0.0!</p>
                                <textarea id="project-code" class="w-full h-64 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="algoritmo &quot;CalculadoraMedia&quot;

var
    nota1, nota2, media: real

inicio
    // Escreva seu código aqui
    // 1. Ler nota1
    // 2. Ler nota2
    // 3. Calcular média ( (n1 + n2) / 2 )
    // 4. Mostrar resultado
    // 5. Se media >= 6 ENTÃO escreva &quot;Aprovado&quot; SENÃO escreva &quot;Reprovado&quot;
    
fimalgoritmo"></textarea>
                                
                                <div class="flex gap-2 mt-3">
                                    <button onclick="testProject()" class="px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition">
                                        <i class="fas fa-vial mr-2"></i>Testar Agora
                                    </button>
                                    <button onclick="submitProject()" class="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                        <i class="fas fa-check-circle mr-2"></i>Entregar e Concluir Módulo
                                    </button>
                                </div>
                                
                                <div id="project-test-results" class="mt-4 hidden">
                                    <h4 class="font-bold mb-2">Relatório de Testes Sistemáticos:</h4>
                                    <div class="space-y-2" id="test-cases"></div>
                                </div>
                            </div>

                            <div class="exercise-box mt-6">
                                <h3 class="text-lg font-bold mb-3 text-yellow-500"><i class="fas fa-clipboard-check mr-2"></i>Auto-Avaliação do Projeto</h3>
                                <p class="mb-4">Refletir sobre o processo é parte da metodologia Ágil. Responda:</p>
                                <div class="space-y-3">
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">Que bug de lógica foi mais difícil de encontrar? (Ex: parênteses na média)</label>
                                        <textarea class="w-full p-2 rounded bg-black/30 border border-white/20 text-sm focus:border-primary outline-none" rows="2"></textarea>
                                    </div>
                                    <div>
                                        <label class="block text-sm text-gray-400 mb-1">Como o Git ajudaria se você precisasse desfazer uma alteração?</label>
                                        <textarea class="w-full p-2 rounded bg-black/30 border border-white/20 text-sm focus:border-primary outline-none" rows="2"></textarea>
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
                                <h3 class="text-xl font-bold mb-3 text-purple-400">O Cérebro de Curto Prazo do Computador</h3>
                                <p class="text-lg leading-relaxed">
                                    A <strong class="text-purple-400">memória RAM</strong> (Random Access Memory) funciona como uma grande estante de armários numerados ou como uma mesa de trabalho. 
                                    Tudo o que o computador está processando no momento exato (o jogo aberto, a aba do navegador) fica nessa mesa. 
                                    Quando desligamos o PC, essa mesa é "limpa" (memória volátil).
                                </p>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl border-l-4 border-purple-500">
                                    <h3 class="text-lg font-bold mb-3 text-purple-400"><i class="fas fa-boxes mr-2"></i>A Estante de Gavetas</h3>
                                    <p class="text-sm text-gray-300 mb-4">Imagine a memória como uma imensa parede cheia de gavetas.</p>
                                    <ul class="space-y-3 text-sm">
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-map-marker-alt text-purple-400 mt-1"></i>
                                            <div>
                                                <strong class="text-purple-400">Endereço:</strong> Toda gaveta tem número único (ex: 0xFF2A). O PC usa isso para achá-la.
                                            </div>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-tag text-pink-400 mt-1"></i>
                                            <div>
                                                <strong class="text-pink-400">Nome (Variável):</strong> Para não decorar endereços, colocamos etiquetas (ex: <code>idade</code>).
                                            </div>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-box-open text-blue-400 mt-1"></i>
                                            <div>
                                                <strong class="text-blue-400">Valor:</strong> É o que guardamos dentro (ex: o número 25, o texto "Ana").
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border-l-4 border-pink-500">
                                    <h3 class="text-lg font-bold mb-3 text-pink-400"><i class="fas fa-microchip mr-2"></i>Bits e Bytes</h3>
                                    <p class="text-sm text-gray-300 mb-4">Computadores só entendem energia: Ligado (1) ou Desligado (0).</p>
                                    <div class="space-y-2 text-sm bg-black/30 p-3 rounded">
                                        <div class="flex items-center justify-between">
                                            <span class="font-bold text-gray-400">1 Bit</span>
                                            <span>Menor unidade (0 ou 1)</span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="font-bold text-pink-400">1 Byte</span>
                                            <span>8 Bits <span class="text-xs text-gray-500">(Ex: Letra 'A')</span></span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="font-bold text-purple-400">1 KB</span>
                                            <span>1024 Bytes <span class="text-xs text-gray-500">(Texto curto)</span></span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="font-bold text-blue-400">1 MB</span>
                                            <span>1024 KB <span class="text-xs text-gray-500">(Uma foto)</span></span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="font-bold text-green-400">1 GB</span>
                                            <span>1024 MB <span class="text-xs text-gray-500">(Filme HD)</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl mt-6">
                                <h3 class="text-xl font-bold mb-4"><i class="fas fa-database mr-2 text-purple-400"></i>Laboratório: Alocando Memória</h3>
                                <p class="mb-4 text-sm text-gray-400">Ao pedir para criar uma variável, o computador reserva um espaço. Tente: (Requer implementação no app.js caso não exista)</p>
                                
                                <div class="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4" id="memory-grid">
                                    \${Array(16).fill(0).map((_, i) => \`
                                        <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-\${i}" onclick="typeof allocateMemory === 'function' ? allocateMemory(\${i}) : null">
                                            <div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x\${(i * 4).toString(16).toUpperCase().padStart(2, '0')}</div>
                                            <div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div>
                                        </div>
                                    \`).join('')}
                                </div>
                                
                                <div class="flex gap-2 flex-wrap">
                                    <button onclick="typeof allocateVariable === 'function' ? allocateVariable('idade', 25, 'inteiro') : console.log('Função faltando')" class="px-4 py-2 rounded bg-blue-500/20 border border-blue-500/50 text-blue-400 text-sm hover:bg-blue-500/30 transition">
                                        <i class="fas fa-hashtag mr-1"></i>idade: inteiro = 25
                                    </button>
                                    <button onclick="typeof allocateVariable === 'function' ? allocateVariable('nome', 'Ana', 'caractere') : null" class="px-4 py-2 rounded bg-pink-500/20 border border-pink-500/50 text-pink-400 text-sm hover:bg-pink-500/30 transition">
                                        <i class="fas fa-font mr-1"></i>nome: texto = "Ana"
                                    </button>
                                    <button onclick="typeof allocateVariable === 'function' ? allocateVariable('preco', 19.99, 'real') : null" class="px-4 py-2 rounded bg-green-500/20 border border-green-500/50 text-green-400 text-sm hover:bg-green-500/30 transition">
                                        <i class="fas fa-coins mr-1"></i>preco: real = 19.99
                                    </button>
                                    <button onclick="typeof clearMemory === 'function' ? clearMemory() : null" class="px-4 py-2 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm hover:bg-red-500/30 transition ml-auto">
                                        <i class="fas fa-trash mr-1"></i>Limpar
                                    </button>
                                </div>
                                
                                <div id="memory-log" class="mt-4 p-3 rounded bg-black/50 font-mono text-[11px] min-h-[100px] max-h-[150px] overflow-y-auto">
                                    <div class="text-gray-500">// Log do Sistema Operacional...</div>
                                </div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl border-l-4 border-blue-500 relative overflow-hidden">
                                    <div class="absolute -right-4 -top-4 opacity-10">
                                        <i class="fas fa-box text-9xl"></i>
                                    </div>
                                    <h3 class="text-xl font-bold mb-3 text-blue-400">Variáveis</h3>
                                    <p class="text-sm text-gray-300 mb-4">Como o nome diz, <strong class="text-blue-400">variam</strong>. Você pode trocar o que está dentro da gaveta livremente.</p>
                                    
                                    <div class="code-editor p-4 text-sm font-mono">
                                        <div><span class="syntax-keyword">var</span></div>
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span>: <span class="syntax-keyword">inteiro</span></div>
                                        <div class="mt-2"><span class="syntax-keyword">inicio</span></div>
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span> ← <span class="syntax-number">0</span>    <span class="syntax-comment">// Game start</span></div>
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span> ← <span class="syntax-number">100</span>  <span class="syntax-comment">// Inimigo morto</span></div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border-l-4 border-red-500 relative overflow-hidden">
                                    <div class="absolute -right-4 -top-4 opacity-10">
                                        <i class="fas fa-lock text-9xl"></i>
                                    </div>
                                    <h3 class="text-xl font-bold mb-3 text-red-400">Constantes</h3>
                                    <p class="text-sm text-gray-300 mb-4">São gavetas <strong class="text-red-400">trancadas a chave</strong>. Valor definido uma vez e nunca mais pode ser alterado.</p>
                                    
                                    <div class="code-editor p-4 text-sm font-mono">
                                        <div><span class="syntax-keyword">const</span></div>
                                        <div class="pl-4"><span class="syntax-string">PI</span> ← <span class="syntax-number">3.14159</span></div>
                                        <div class="mt-2"><span class="syntax-keyword">inicio</span></div>
                                        <div class="pl-4"><span class="syntax-string">PI</span> ← <span class="syntax-number">4.0</span>  <span class="syntax-comment text-red-400">// ERRO! O programa quebra!</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="exercise-box mt-6">
                                <h3 class="text-lg font-bold mb-3 text-green-400"><i class="fas fa-brain mr-2"></i>Exercício de Fixação: Tamanhos</h3>
                                <p class="mb-4">Complete as métricas modernas:</p>
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="bg-black/20 p-4 rounded border border-white/10">
                                        <p class="text-sm mb-2 text-gray-300">1. Quantos <strong>bits</strong> formam 1 Byte?</p>
                                        <div class="flex gap-2 items-center">
                                            <input type="number" id="bits-in-byte" class="w-full px-3 py-2 rounded bg-black/50 border border-white/20 text-center" placeholder="Ex: 8">
                                            <button onclick="typeof checkBitsAnswer === 'function' ? checkBitsAnswer() : document.getElementById('memory-exercise-feedback').innerText='Correto: 8'" class="btn-primary px-4 py-2 rounded whitespace-nowrap">Verificar</button>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-black/20 p-4 rounded border border-white/10">
                                        <p class="text-sm mb-2 text-gray-300">2. Se 1 música tem 4MB e 1GB = 1024MB. Quantas cabem em 1GB?</p>
                                        <div class="flex gap-2 items-center">
                                            <input type="number" id="music-in-gb" class="w-full px-3 py-2 rounded bg-black/50 border border-white/20 text-center" placeholder="Ex: 256">
                                            <button onclick="typeof checkMusicAnswer === 'function' ? checkMusicAnswer() : document.getElementById('memory-exercise-feedback').innerText='Correto: 256'" class="btn-primary px-4 py-2 rounded whitespace-nowrap">Verificar</button>
                                        </div>
                                    </div>
                                </div>
                                <div id="memory-exercise-feedback" class="mt-4 p-3 rounded font-bold text-center"></div>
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
                            <h2 class="text-3xl font-bold">Nomenclatura e Boas Práticas</h2>
                            
                            <div class="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                                <h3 class="text-xl font-bold mb-3 text-blue-400">O Código é Para Humanos!</h3>
                                <p class="text-lg leading-relaxed">
                                    Dar nomes às variáveis é uma das coisas mais importantes na programação. 
                                    Você escreve o código uma vez, mas ele será lido <strong class="text-blue-400">muitas vezes</strong> por outras pessoas (ou por você mesmo no futuro). 
                                    Bons nomes evitam bugs e dores de cabeça.
                                </p>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl border-t-4 border-red-500 relative overflow-hidden">
                                    <div class="absolute -right-4 -top-4 opacity-10">
                                        <i class="fas fa-ban text-9xl"></i>
                                    </div>
                                    <h3 class="text-xl font-bold mb-3 text-red-400">As Regras de Ouro (O que NÃO fazer)</h3>
                                    <div class="space-y-3 text-sm">
                                        <div class="p-3 rounded bg-red-500/10 border-l-2 border-red-500">
                                            <strong class="text-red-400 block mb-1"><i class="fas fa-times mr-2"></i>Começar com número</strong>
                                            <code>1nome</code>, <code>2024vendas</code> (Use: <code>nome1</code>, <code>vendas2024</code>)
                                        </div>
                                        <div class="p-3 rounded bg-red-500/10 border-l-2 border-red-500">
                                            <strong class="text-red-400 block mb-1"><i class="fas fa-times mr-2"></i>Usar espaços</strong>
                                            <code>salario bruto</code> (Use: <code>salario_bruto</code> ou <code>salarioBruto</code>)
                                        </div>
                                        <div class="p-3 rounded bg-red-500/10 border-l-2 border-red-500">
                                            <strong class="text-red-400 block mb-1"><i class="fas fa-times mr-2"></i>Usar acentos/símbolos</strong>
                                            <code>média</code>, <code>preço$</code> (Use: <code>media</code>, <code>preco</code>)
                                        </div>
                                        <div class="p-3 rounded bg-red-500/10 border-l-2 border-red-500">
                                            <strong class="text-red-400 block mb-1"><i class="fas fa-times mr-2"></i>Nomes sem sentido</strong>
                                            <code>a</code>, <code>x1</code>, <code>coisa</code> (Use: <code>idade</code>, <code>contador</code>)
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border-t-4 border-green-500 relative overflow-hidden">
                                    <div class="absolute -right-4 -top-4 opacity-10">
                                        <i class="fas fa-magic text-9xl"></i>
                                    </div>
                                    <h3 class="text-xl font-bold mb-3 text-green-400">Estilos de Nomeação (Case Styles)</h3>
                                    <p class="text-sm text-gray-300 mb-4">Como não podemos usar espaços, os programadores criaram "estilos" para juntar palavras:</p>
                                    
                                    <div class="space-y-3">
                                        <div class="p-3 rounded bg-black/30">
                                            <strong class="text-yellow-400 block mb-1">camelCase</strong>
                                            <p class="text-xs text-gray-400 mb-2">Primeira minúscula, as demais com primeira maiúscula. <strong class="text-white">Mais usado no mercado (JS, Java, C#)</strong>.</p>
                                            <code class="text-green-300">nomeCompletoCliente</code>, <code class="text-green-300">qtdEstoque</code>
                                        </div>
                                        <div class="p-3 rounded bg-black/30">
                                            <strong class="text-cyan-400 block mb-1">snake_case</strong>
                                            <p class="text-xs text-gray-400 mb-2">Tudo minúsculo, palavras separadas por underline. <strong class="text-white">Muito usado em Python e Banco de Dados</strong>.</p>
                                            <code class="text-green-300">nome_completo_cliente</code>, <code class="text-green-300">qtd_estoque</code>
                                        </div>
                                        <div class="p-3 rounded bg-black/30">
                                            <strong class="text-purple-400 block mb-1">SCREAMING_SNAKE_CASE</strong>
                                            <p class="text-xs text-gray-400 mb-2">Tudo maiúsculo com underline. <strong class="text-white">Padrão universal para CONSTANTES</strong>.</p>
                                            <code class="text-green-300">TAXA_DE_JUROS</code>, <code class="text-green-300">LIMITE_MAXIMO</code>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box mt-6">
                                <h3 class="text-lg font-bold mb-3"><i class="fas fa-clipboard-check mr-2 text-primary"></i>Laboratório Prático: O Crítico de Código</h3>
                                <p class="mb-4 text-sm text-gray-300">Você foi encarregado de revisar o código de um programador iniciante. Avalie os nomes das variáveis:</p>
                                
                                <div class="grid md:grid-cols-2 gap-3" id="naming-exercise">
                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">1_nome_cliente</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, false, 'Começa com número!')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, true, 'Correto, não pode começar com número')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>
                                    
                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">dataNascimento</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, true, 'Excelente! Usa camelCase')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, false, 'Errado, este nome é um ótimo exemplo camelCase')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>

                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">preço_total</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, false, 'Errado! Tem o caractere especial ç')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, true, 'Bom trabalho! Caracteres como ç e acentos quebram programas')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>

                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">VALOR_MAXIMO</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, true, 'Belo uso de SCREAMING_SNAKE_CASE para constante!')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, false, 'Ops! É um formato perfeitamente válido para constantes')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>
                                    
                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">x</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, false, 'Embora compile, não é descritivo. Reprove!')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, true, 'Boa! Programadores odeiam variáveis que não dizem para que servem (a não ser em matemática básica)')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>

                                    <div class="flex flex-col p-4 rounded bg-white/5 border border-white/10 hover:border-white/30 transition">
                                        <div class="flex justify-between items-center mb-2">
                                            <code class="text-lg bg-black/50 px-2 py-1 rounded">salario final</code>
                                        </div>
                                        <div class="flex gap-2 w-full">
                                            <button onclick="checkName(this, false, 'Espaços quebram a execução do computador!')" class="flex-1 py-1 rounded bg-white/10 hover:bg-green-500/20 text-sm border border-transparent hover:border-green-500/50">Aprovado</button>
                                            <button onclick="checkName(this, true, 'Exato! Espaços não são permitidos em nomes de variáveis')" class="flex-1 py-1 rounded bg-white/10 hover:bg-red-500/20 text-sm border border-transparent hover:border-red-500/50">Reprovado</button>
                                        </div>
                                    </div>
                                </div>
                                <div id="naming-score" class="mt-4 p-3 text-center font-bold bg-black/30 rounded hidden transition-all duration-300"></div>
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
                            <h2 class="text-3xl font-bold">Os "Tipos Sanguíneos" do Código</h2>
                            
                            <div class="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-teal-500/10 border border-green-500/20">
                                <h3 class="text-xl font-bold mb-3 text-green-400">Por que as variáveis têm tipo?</h3>
                                <p class="text-lg leading-relaxed">
                                    O computador precisa saber o <strong class="text-green-400">tipo de dado</strong> para saber quanto espaço de memória reservar e que tipo de operações matemáticas ele pode fazer. 
                                    Você pode somar dois números, mas o que acontece se tentar somar uma letra com um número?
                                </p>
                            </div>
                            
                            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div class="glass-card p-6 rounded-xl text-center hover:scale-105 transition border-t-4 border-blue-500 relative overflow-hidden group">
                                    <div class="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-hashtag text-7xl text-blue-500"></i>
                                    </div>
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-hashtag text-blue-400"></i>
                                    </div>
                                    <h3 class="font-bold text-blue-400 text-lg">Inteiro</h3>
                                    <p class="text-xs text-gray-300 mt-2">Números sem "quebrados" (decimais).</p>
                                    <div class="mt-4 text-sm font-mono bg-black/50 p-3 rounded text-left border border-white/5">
                                        <div><span class="text-gray-500">// Exemplos</span></div>
                                        <div class="text-blue-300">idade = 25</div>
                                        <div class="text-blue-300">ano = 2024</div>
                                        <div class="text-blue-300">contador = -5</div>
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center hover:scale-105 transition border-t-4 border-green-500 relative overflow-hidden group">
                                    <div class="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-divide text-7xl text-green-500"></i>
                                    </div>
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-calculator text-green-400"></i>
                                    </div>
                                    <h3 class="font-bold text-green-400 text-lg">Real (Float)</h3>
                                    <p class="text-xs text-gray-300 mt-2">Números com precisão decimal.</p>
                                    <div class="mt-4 text-sm font-mono bg-black/50 p-3 rounded text-left border border-white/5">
                                        <div><span class="text-gray-500">// Usam ponto!</span></div>
                                        <div class="text-green-300">preco = 19.99</div>
                                        <div class="text-green-300">altura = 1.75</div>
                                        <div class="text-green-300">pi = 3.1415</div>
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center hover:scale-105 transition border-t-4 border-pink-500 relative overflow-hidden group">
                                    <div class="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-quote-right text-7xl text-pink-500"></i>
                                    </div>
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-pink-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-font text-pink-400"></i>
                                    </div>
                                    <h3 class="font-bold text-pink-400 text-lg">Texto (String)</h3>
                                    <p class="text-xs text-gray-300 mt-2">Letras, palavras ou frases neutras.</p>
                                    <div class="mt-4 text-sm font-mono bg-black/50 p-3 rounded text-left border border-white/5">
                                        <div><span class="text-gray-500">// Entre aspas</span></div>
                                        <div class="text-pink-300">nome = "Ana"</div>
                                        <div class="text-pink-300">cpf = "123.456"</div>
                                        <div class="text-pink-300">letra = 'a'</div>
                                    </div>
                                </div>
                                
                                <div class="glass-card p-6 rounded-xl text-center hover:scale-105 transition border-t-4 border-purple-500 relative overflow-hidden group">
                                    <div class="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-toggle-on text-7xl text-purple-500"></i>
                                    </div>
                                    <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center text-2xl">
                                        <i class="fas fa-toggle-on text-purple-400"></i>
                                    </div>
                                    <h3 class="font-bold text-purple-400 text-lg">Lógico (Bool)</h3>
                                    <p class="text-xs text-gray-300 mt-2">Apenas dois estados: Sim ou Não.</p>
                                    <div class="mt-4 text-sm font-mono bg-black/50 p-3 rounded text-left border border-white/5">
                                        <div><span class="text-gray-500">// 1 bit</span></div>
                                        <div class="text-purple-300">VERDADEIRO</div>
                                        <div class="text-purple-300">FALSO</div>
                                        <div class="text-purple-300">is_admin = true</div>
                                    </div>
                                </div>
                            </div>

                            <div class="glass p-6 rounded-xl bg-orange-500/5 border border-orange-500/20">
                                <h3 class="text-lg font-bold mb-3 text-orange-400"><i class="fas fa-exclamation-triangle mr-2"></i>Cuidado com os disfarces!</h3>
                                <p class="text-sm text-gray-300 mb-4">Só porque parece um número, não significa que deve ser um número inteiro ou real na memória. <strong>Regra de Ouro:</strong> Você vai fazer contas matemáticas com isso?</p>
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="p-4 bg-black/30 rounded border border-white/10 flex items-start gap-4 hover:border-orange-500/50 transition">
                                        <i class="fas fa-phone text-3xl text-gray-500 mt-1"></i>
                                        <div>
                                            <div class="font-bold text-pink-400 mb-1">Telefone: "11999998888"</div>
                                            <p class="text-xs text-gray-400">Você não soma nem subtrai telefones. Se começar com zero (ex: 011), o número inteiro perderia o zero. <strong>Deve ser Texto (String)</strong>.</p>
                                        </div>
                                    </div>
                                    <div class="p-4 bg-black/30 rounded border border-white/10 flex items-start gap-4 hover:border-orange-500/50 transition">
                                        <i class="fas fa-id-card text-3xl text-gray-500 mt-1"></i>
                                        <div>
                                            <div class="font-bold text-pink-400 mb-1">CPF / RG</div>
                                            <p class="text-xs text-gray-400">Mesma regra. Possui pontuação e pode começar com zero. Não se multiplica um RG. <strong>Deve ser Texto (String)</strong>.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box mt-6">
                                <h3 class="text-xl font-bold mb-4 text-primary"><i class="fas fa-hospital mr-2"></i>Hospital das Variáveis: Triagem</h3>
                                <p class="mb-4 text-sm text-gray-300">Os dados chegaram à emergência. Envie-os para a ala correta de memória arrastando-os:</p>
                                
                                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6" id="classification-targets">
                                    <div class="p-4 rounded-xl border-2 border-dashed border-blue-500/50 bg-blue-500/10 text-center drop-zone hover:bg-blue-500/20 transition" data-accept="inteiro" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-hashtag text-blue-400 mb-2 text-3xl"></i>
                                        <div class="font-bold text-blue-100">Ala Inteiro</div>
                                        <div class="text-xs text-blue-300/50 mt-1 drop-count">0 pacientes</div>
                                    </div>
                                    <div class="p-4 rounded-xl border-2 border-dashed border-green-500/50 bg-green-500/10 text-center drop-zone hover:bg-green-500/20 transition" data-accept="real" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-calculator text-green-400 mb-2 text-3xl"></i>
                                        <div class="font-bold text-green-100">Ala Real</div>
                                        <div class="text-xs text-green-300/50 mt-1 drop-count">0 pacientes</div>
                                    </div>
                                    <div class="p-4 rounded-xl border-2 border-dashed border-pink-500/50 bg-pink-500/10 text-center drop-zone hover:bg-pink-500/20 transition" data-accept="caractere" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-font text-pink-400 mb-2 text-3xl"></i>
                                        <div class="font-bold text-pink-100">Ala Texto</div>
                                        <div class="text-xs text-pink-300/50 mt-1 drop-count">0 pacientes</div>
                                    </div>
                                    <div class="p-4 rounded-xl border-2 border-dashed border-purple-500/50 bg-purple-500/10 text-center drop-zone hover:bg-purple-500/20 transition" data-accept="logico" ondrop="drop(event)" ondragover="allowDrop(event)">
                                        <i class="fas fa-toggle-on text-purple-400 mb-2 text-3xl"></i>
                                        <div class="font-bold text-purple-100">Ala Lógico</div>
                                        <div class="text-xs text-purple-300/50 mt-1 drop-count">0 pacientes</div>
                                    </div>
                                </div>

                                <div class="p-4 rounded-xl bg-black/40 border border-white/5">
                                    <p class="text-xs text-gray-400 mb-3 uppercase tracking-wider font-bold">Pacientes Aguardando Triagem:</p>
                                    <div class="flex flex-wrap gap-3 justify-center" id="classification-items">
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="real">3.14159</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="caractere">"Python"</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="inteiro">-42</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="logico">VERDADEIRO</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="caractere">"123.456.789-00"</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="real">-0.50</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="inteiro">0</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="logico">FALSO</div>
                                        <div class="draggable-item px-4 py-2 rounded-lg bg-white/10 border border-white/20 cursor-move shadow-lg font-mono hover:scale-105 transition" draggable="true" ondragstart="drag(event)" data-type="caractere">"(11) 9999-9999"</div>
                                    </div>
                                </div>
                                
                                <button onclick="typeof checkClassification === 'function' ? checkClassification() : document.getElementById('classification-feedback').classList.remove('hidden')" class="mt-6 btn-primary px-8 py-3 rounded-xl w-full text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition">Processar Triagem</button>
                                <div id="classification-feedback" class="mt-4 p-4 rounded-xl text-center font-bold text-lg hidden border"></div>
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
                            <h2 class="text-3xl font-bold">Textos e Múltiplos Valores</h2>
                            
                            <div class="glass p-6 rounded-xl relative overflow-hidden group">
                                <div class="absolute -right-10 -top-10 opacity-5 group-hover:scale-110 transition">
                                    <i class="fas fa-quote-left text-9xl text-pink-500"></i>
                                </div>
                                <h3 class="text-xl font-bold mb-4 text-pink-400">Manipulando Textos (String)</h3>
                                <p class="text-gray-300 mb-4 text-lg">
                                    Strings não são apenas letras jogadas. Elas são <strong class="text-pink-400">correntes (cadeias) de caracteres</strong>. 
                                    Podemos juntar textos (concatenação) ou até mesmo descobrir o tamanho deles.
                                </p>
                                
                                <div class="grid md:grid-cols-2 gap-4 mt-6">
                                    <div class="code-editor p-5 bg-black/60 rounded-xl border border-white/10 font-mono text-sm shadow-inner relative">
                                        <div class="absolute top-2 right-2 text-xs text-gray-600">concatenação</div>
                                        <div><span class="syntax-keyword">var</span></div>
                                        <div class="pl-4"><span class="syntax-string">nome</span>: <span class="syntax-keyword">caractere</span></div>
                                        <div class="pl-4"><span class="syntax-string">sobrenome</span>: <span class="syntax-keyword">caractere</span></div>
                                        <div class="pl-4"><span class="syntax-string">nomeCompleto</span>: <span class="syntax-keyword">caractere</span></div>
                                        <div class="mt-2"><span class="syntax-keyword">inicio</span></div>
                                        <div class="pl-4 text-pink-300">nome ← "João"</div>
                                        <div class="pl-4 text-pink-300">sobrenome ← "Silva"</div>
                                        <div class="pl-4 text-gray-400 mt-2">// O símbolo + ou , junta os textos!</div>
                                        <div class="pl-4 text-pink-300 font-bold">nomeCompleto ← nome + " " + sobrenome</div>
                                        <div class="pl-4 mt-2 text-blue-300">escreva(nomeCompleto) <span class="text-gray-500">// Imprime: João Silva</span></div>
                                    </div>
                                    <div class="space-y-4">
                                        <div class="p-4 rounded-xl bg-pink-500/10 border border-pink-500/20">
                                            <div class="font-bold text-pink-300 mb-1 flex items-center"><i class="fas fa-link mr-2"></i>Concatenação</div>
                                            <p class="text-sm text-gray-300">É o ato de "colar" um texto no outro. Na vida real, seria pegar a palavra "Gato" e colar em "Pato" gerando "GatoPato". Na programação usamos muito para formar frases com variáveis: <code>"Olá " + nome_cliente</code>.</p>
                                        </div>
                                        <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                                            <div class="font-bold text-blue-300 mb-1 flex items-center"><i class="fas fa-ruler-horizontal mr-2"></i>Tamanho (Length)</div>
                                            <p class="text-sm text-gray-300">Todo texto tem um número invisível que diz quantos caracteres ele tem. "Oi" tem 2, "Gato" tem 4. Espaços também contam!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6 mt-6">
                                <div class="glass p-6 rounded-xl hover:border-purple-500/30 transition shadow-lg">
                                    <h3 class="text-xl font-bold mb-4 text-purple-400"><i class="fas fa-toggle-on mr-2"></i>Variáveis Lógicas (Bool)</h3>
                                    <p class="text-gray-300 mb-4 text-sm">Usadas como <strong class="text-purple-400">bandeiras de alerta (flags)</strong> ou interruptores de luz. Muito úteis para controle!</p>
                                    
                                    <div class="space-y-3">
                                        <div class="flex items-center justify-between p-3 rounded bg-white/5 font-mono text-sm border-l-4 border-green-500">
                                            <span class="text-gray-400">temSaldo =</span>
                                            <span class="text-green-400 font-bold">VERDADEIRO</span>
                                        </div>
                                        <div class="flex items-center justify-between p-3 rounded bg-white/5 font-mono text-sm border-l-4 border-red-500">
                                            <span class="text-gray-400">jogoPausado =</span>
                                            <span class="text-red-400 font-bold">FALSO</span>
                                        </div>
                                        <div class="mt-4 p-3 bg-purple-500/10 rounded text-xs text-gray-300 border border-purple-500/20">
                                            Geralmente mudamos o status de uma variável Lógica quando uma condição é atingida. Ex: O HP do jogador chegou a zero? <code>jogadorVivo = falso</code>.
                                        </div>
                                    </div>
                                </div>

                                <div class="glass p-6 rounded-xl hover:border-orange-500/30 transition shadow-lg">
                                    <h3 class="text-xl font-bold mb-4 text-orange-400"><i class="fas fa-boxes mr-2"></i>Vetores (Dica Rápida)</h3>
                                    <p class="text-gray-300 mb-4 text-sm">Se uma variável é uma gaveta, o vetor é um <strong class="text-orange-400">armário inteiro</strong> onde cada gaveta tem um número.</p>
                                    <div class="p-4 bg-black/40 rounded-xl flex gap-2 overflow-x-auto border border-white/5">
                                        <div class="min-w-14 h-14 flex flex-col items-center justify-center bg-white/10 rounded-lg border border-white/20">
                                            <span class="text-[10px] text-gray-500">[0]</span>
                                            <span class="font-bold">10</span>
                                        </div>
                                        <div class="min-w-14 h-14 flex flex-col items-center justify-center bg-white/10 rounded-lg border border-white/20 text-orange-400 shadow-[0_0_15px_rgba(251,146,60,0.2)]">
                                            <span class="text-[10px] text-orange-400/50">[1]</span>
                                            <span class="font-bold text-orange-300">15</span>
                                        </div>
                                        <div class="min-w-14 h-14 flex flex-col items-center justify-center bg-white/10 rounded-lg border border-white/20">
                                            <span class="text-[10px] text-gray-500">[2]</span>
                                            <span class="font-bold">20</span>
                                        </div>
                                        <div class="min-w-14 h-14 flex items-center justify-center text-gray-500 font-bold">...</div>
                                    </div>
                                </div>
                            </div>

                            <div class="exercise-box mt-6">
                                <div class="flex items-center justify-between mb-4">
                                    <h3 class="text-lg font-bold"><i class="fas fa-dumbbell mr-2 text-primary"></i>Exercício de Dedutibilidade</h3>
                                    <span class="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Desafio Prático</span>
                                </div>
                                <p class="mb-4 text-sm text-gray-300">Descubra o resultado da concatenação de textos e números lógicos:</p>
                                
                                <div class="space-y-4">
                                    <div class="glass p-4 rounded-xl border border-white/5">
                                        <div class="flex items-center gap-2 mb-2 font-mono text-sm">
                                            <span class="text-pink-400">"Super"</span> <span class="text-gray-500">+</span> <span class="text-pink-400">"Homem"</span> <span class="text-gray-500">=</span>
                                        </div>
                                        <input type="text" class="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white focus:border-primary focus:ring-1 focus:ring-primary transition" placeholder='Ex: "SuperHomem"'>
                                    </div>
                                    
                                    <div class="glass p-4 rounded-xl border border-white/5">
                                        <div class="flex items-center gap-2 mb-2 font-mono text-sm">
                                            <span class="text-pink-400">"Nota "</span> <span class="text-gray-500">+</span> <span class="text-blue-400">10</span> <span class="text-gray-500">=</span>
                                        </div>
                                        <input type="text" class="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white focus:border-primary focus:ring-1 focus:ring-primary transition" placeholder='Texto colado com número...'>
                                    </div>

                                    <div class="glass p-4 rounded-xl border border-warning/20 bg-warning/5 relative">
                                        <div class="absolute top-2 right-4 text-2xl text-warning/20"><i class="fas fa-exclamation-triangle"></i></div>
                                        <div class="flex items-center gap-2 mb-2 font-mono text-sm">
                                            <span class="text-pink-400">"1"</span> <span class="text-gray-500">+</span> <span class="text-pink-400">"1"</span> <span class="text-gray-500">=</span>
                                        </div>
                                        <input type="text" class="w-full px-4 py-3 rounded-lg bg-black/50 border border-warning/30 text-white focus:border-warning focus:ring-1 focus:ring-warning transition" placeholder="Pense bem: São textos ou números? (Não é 2!)">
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
                            <h2 class="text-3xl font-bold">Matemática no Código</h2>
                            <p class="text-gray-300 text-lg">
                                Os operadores são as ferramentas que o computador usa para transformar valores. Eles são o coração da lógica de qualquer programa!
                            </p>
                            
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div class="glass-card p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer border-t-4 border-blue-500 relative overflow-hidden group" onclick="showOperator('+')">
                                    <div class="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-plus text-5xl text-blue-500"></i>
                                    </div>
                                    <div class="text-3xl font-bold text-blue-400 mb-2">+</div>
                                    <div class="text-sm font-semibold">Adição</div>
                                    <div class="text-xs text-gray-400 mt-1 font-mono bg-black/30 p-1 rounded">5 + 3 = 8</div>
                                </div>
                                <div class="glass-card p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer border-t-4 border-red-500 relative overflow-hidden group" onclick="showOperator('-')">
                                    <div class="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-minus text-5xl text-red-500"></i>
                                    </div>
                                    <div class="text-3xl font-bold text-red-400 mb-2">−</div>
                                    <div class="text-sm font-semibold">Subtração</div>
                                    <div class="text-xs text-gray-400 mt-1 font-mono bg-black/30 p-1 rounded">5 - 3 = 2</div>
                                </div>
                                <div class="glass-card p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer border-t-4 border-green-500 relative overflow-hidden group" onclick="showOperator('*')">
                                    <div class="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-asterisk text-5xl text-green-500"></i>
                                    </div>
                                    <div class="text-3xl font-bold text-green-400 mb-2">× (Asterisco)</div>
                                    <div class="text-sm font-semibold">Multiplicação</div>
                                    <div class="text-xs text-gray-400 mt-1 font-mono bg-black/30 p-1 rounded">5 * 3 = 15</div>
                                </div>
                                <div class="glass-card p-4 rounded-xl text-center hover:scale-105 transition cursor-pointer border-t-4 border-orange-500 relative overflow-hidden group" onclick="showOperator('/')">
                                    <div class="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition">
                                        <i class="fas fa-divide text-5xl text-orange-500"></i>
                                    </div>
                                    <div class="text-3xl font-bold text-orange-400 mb-2">/ (Barra)</div>
                                    <div class="text-sm font-semibold">Divisão</div>
                                    <div class="text-xs text-gray-400 mt-1 font-mono bg-black/30 p-1 rounded">5 / 2 = 2.5</div>
                                </div>
                            </div>

                            <div class="grid md:grid-cols-2 gap-6 mt-6">
                                <div class="glass p-6 rounded-xl relative overflow-hidden border border-yellow-500/20">
                                    <div class="absolute right-0 bottom-0 opacity-5">
                                        <i class="fas fa-star text-9xl text-yellow-500"></i>
                                    </div>
                                    <h3 class="text-lg font-bold mb-4 text-yellow-400"><i class="fas fa-bolt mr-2"></i>Operadores Especiais</h3>
                                    <div class="space-y-4">
                                        <div class="flex items-start gap-4 p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition">
                                            <div class="text-2xl font-bold text-yellow-400 mt-1">%</div>
                                            <div class="flex-1">
                                                <div class="font-bold mb-1">Módulo (Resto da Divisão)</div>
                                                <p class="text-sm text-gray-400 mb-2">Na programação, '%' não significa porcentagem! Ele pega o que sobra depois de uma divisão inteira.</p>
                                                <div class="font-mono text-sm bg-black/50 p-2 rounded text-center border border-white/5">
                                                    <span class="text-blue-300">10</span> % <span class="text-green-300">3</span> = <span class="text-yellow-300 font-bold">1</span> <span class="text-gray-500 text-xs ml-2">(10 ÷ 3 é 3 e sobra 1)</span>
                                                </div>
                                                <p class="text-xs text-gray-500 mt-2"><i class="fas fa-lightbulb text-yellow-500 mr-1"></i>Dica: Muito usado para descobrir se um número é Par ou Ímpar (usando % 2).</p>
                                            </div>
                                        </div>
                                        <div class="flex items-start gap-4 p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition">
                                            <div class="text-2xl font-bold text-purple-400 mt-1">^</div>
                                            <div class="flex-1">
                                                <div class="font-bold mb-1">Potência</div>
                                                <p class="text-sm text-gray-400 mb-2">Eleva um número a outro.</p>
                                                <div class="font-mono text-sm bg-black/50 p-2 rounded text-center border border-white/5">
                                                    <span class="text-blue-300">2</span> ^ <span class="text-green-300">3</span> = <span class="text-purple-300 font-bold">8</span> <span class="text-gray-500 text-xs ml-2">(2 × 2 × 2)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border border-primary/20">
                                    <h3 class="text-lg font-bold mb-4 text-primary"><i class="fas fa-sort-numeric-down mr-2"></i>A Regra de Ouro (Precedência)</h3>
                                    <p class="text-sm text-gray-300 mb-4">O computador segue uma regra estrita de quem calcula primeiro. Se empatar, ele calcula da esquerda para a direita.</p>
                                    <ol class="space-y-3 text-sm list-decimal list-inside">
                                        <li class="p-3 rounded-lg bg-primary/20 font-bold border border-primary/30 shadow-[0_0_10px_rgba(var(--color-primary),0.2)]">1º: Parênteses ( )</li>
                                        <li class="p-3 rounded-lg bg-black/30 border border-white/10">2º: Potência e Raiz</li>
                                        <li class="p-3 rounded-lg bg-black/30 border border-white/10">3º: Multiplicação ( * ), Divisão ( / ), Módulo ( % )</li>
                                        <li class="p-3 rounded-lg bg-black/30 border border-white/10">4º: Adição ( + ) e Subtração ( - )</li>
                                    </ol>
                                    <div class="mt-4 p-4 rounded-xl bg-warning/10 border border-warning/30 text-sm">
                                        <strong class="text-warning"><i class="fas fa-exclamation-triangle mr-2"></i>Dica Pro:</strong> Na dúvida, <strong>sempre use parênteses</strong> para forçar a ordem desejada e deixar o código super legível!
                                    </div>
                                </div>
                            </div>

                            <div class="lab-box mt-6">
                                <h3 class="text-xl font-bold mb-4"><i class="fas fa-calculator mr-2 text-primary"></i>Simulador de Expressões</h3>
                                <p class="mb-4 text-sm text-gray-300">Brinque com os operadores para ver o resultado em tempo real:</p>
                                <div class="flex flex-wrap gap-4 items-center justify-center p-6 bg-black/40 rounded-xl border border-white/10 shadow-inner">
                                    <div class="relative">
                                        <label class="absolute -top-3 left-3 bg-[#111827] px-1 text-xs text-gray-400 rounded">Var A</label>
                                        <input type="number" id="calc-a" class="w-24 px-4 py-3 rounded-lg bg-transparent border-2 border-white/20 text-center text-xl focus:border-primary focus:ring-0 transition" value="10">
                                    </div>
                                    
                                    <div class="relative">
                                        <select id="calc-op" class="appearance-none px-6 py-3 rounded-lg bg-primary/20 border-2 border-primary text-xl font-bold text-primary focus:ring-0 cursor-pointer hover:bg-primary/30 transition text-center">
                                            <option value="+">+</option>
                                            <option value="-">−</option>
                                            <option value="*">×</option>
                                            <option value="/">÷</option>
                                            <option value="%">%</option>
                                            <option value="^">^</option>
                                        </select>
                                    </div>

                                    <div class="relative">
                                        <label class="absolute -top-3 left-3 bg-[#111827] px-1 text-xs text-gray-400 rounded">Var B</label>
                                        <input type="number" id="calc-b" class="w-24 px-4 py-3 rounded-lg bg-transparent border-2 border-white/20 text-center text-xl focus:border-primary focus:ring-0 transition" value="3">
                                    </div>
                                    
                                    <button onclick="calculate()" class="btn-primary w-14 h-14 rounded-full text-2xl shadow-lg shadow-primary/40 hover:scale-110 active:scale-95 transition flex items-center justify-center">=</button>
                                    
                                    <div class="text-4xl font-black text-white min-w-[100px] text-center drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" id="calc-result">?</div>
                                </div>
                            </div>

                            <div class="challenge-box mt-6 relative overflow-hidden group">
                                <div class="absolute -right-10 -top-10 opacity-5 group-hover:scale-110 transition">
                                    <i class="fas fa-brain text-9xl text-orange-500"></i>
                                </div>
                                <h3 class="text-xl font-bold mb-3 text-orange-400"><i class="fas fa-puzzle-piece mr-2"></i>Desafio: Quebrando a Cabeça</h3>
                                <p class="mb-4 text-sm text-gray-300">O computador resolverá esta expressão seguindo as regras de precedência. Qual será o resultado final?</p>
                                
                                <div class="text-center text-2xl font-mono mb-6 p-6 rounded-xl bg-black/50 border border-orange-500/20 shadow-inner">
                                    (10 + 5) × 2 - 8 ÷ 4 + 3^2
                                </div>
                                
                                <div class="flex justify-center gap-3">
                                    <input type="number" id="challenge-expr" class="w-48 px-6 py-4 rounded-xl bg-black/40 border-2 border-white/10 text-center text-2xl font-bold focus:border-orange-500 transition" placeholder="Sua resposta">
                                    <button onclick="checkExpression()" class="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition hover:scale-105">
                                        Verificar!
                                    </button>
                                </div>
                                <div id="expr-feedback" class="mt-6 p-4 rounded-xl text-center font-bold text-lg hidden border"></div>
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
                    <h2 class="text-3xl font-bold">Tomada de Decisão: O Caminho se Bifurca</h2>
                    
                    <div class="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                        <h3 class="text-xl font-bold mb-3 text-green-400">O Computador Ganha "Inteligência"</h3>
                        <p class="text-lg leading-relaxed">
                            Até agora, nossos programas seguiam uma linha reta: liam instruções uma abaixo da outra. 
                            Com a estrutura <strong class="text-green-400">Se (If)</strong>, o computador passa a "pensar" e decide se deve ou não executar um bloco de código baseado em uma condição real (Verdadeiro ou Falso).
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6 rounded-xl relative overflow-hidden group">
                            <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition">
                                <i class="fas fa-route text-9xl text-green-500"></i>
                            </div>
                            <h3 class="text-xl font-bold mb-4 text-green-400">O Fluxo Normal vs Desvio</h3>
                            <div class="flex flex-col items-center">
                                <div class="w-32 py-2 border-2 border-white/20 flex flex-col items-center justify-center rounded-lg mb-2 bg-black/30">
                                    <div class="text-xs text-gray-400 mb-1">Passo 1</div>
                                    <span class="font-bold">Início</span>
                                </div>
                                <div class="h-6 w-0.5 bg-white/40"></div>
                                <div class="w-16 h-16 border-4 border-yellow-500 rotate-45 flex items-center justify-center mb-4 bg-yellow-500/10 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                                    <div class="-rotate-45 text-2xl font-bold text-yellow-500">?</div>
                                </div>
                                <div class="flex w-full justify-between px-8 -mt-6">
                                    <div class="flex flex-col items-center">
                                        <div class="text-xs font-bold text-green-400 bg-green-500/20 px-2 py-1 rounded inline-block">VERDADEIRO</div>
                                        <div class="h-6 w-0.5 bg-green-500/40 my-1"></div>
                                        <div class="w-24 py-2 border border-green-500 flex flex-col items-center justify-center rounded mb-2 bg-green-500/10">
                                            <span class="text-xs">Executa 1</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center">
                                        <div class="text-xs font-bold text-red-400 bg-red-500/20 px-2 py-1 rounded inline-block">FALSO</div>
                                        <div class="h-6 w-0.5 bg-red-500/40 my-1"></div>
                                        <div class="text-xs text-gray-500 italic mt-2">(Ignora o bloco)</div>
                                    </div>
                                </div>
                                <div class="h-6 w-0.5 bg-white/40 mt-2"></div>
                                <div class="w-32 py-2 border-2 border-white/20 flex flex-col items-center justify-center rounded-lg bg-black/30">
                                    <div class="text-xs text-gray-400 mb-1">Passo Seguinte</div>
                                    <span class="font-bold">Continua...</span>
                                </div>
                            </div>
                        </div>

                        <div class="glass p-6 rounded-xl flex flex-col relative overflow-hidden">
                            <h3 class="text-xl font-bold mb-4 text-green-400">Sintaxe na Prática</h3>
                            <p class="mb-4 text-sm text-gray-300">A estrutura básica requer a palavra reservada <code>se</code>, seguida de uma condição entre chaves ou parênteses, e a palavra <code>entao</code>.</p>
                            
                            <div class="code-editor p-5 bg-black/50 text-sm flex-1 flex flex-col justify-center rounded-xl border border-white/10 shadow-inner">
                                <div class="mb-2"><span class="syntax-keyword">se</span> ( <span class="text-orange-400 font-bold italic">/* condição lógica aqui */</span> ) <span class="syntax-keyword">entao</span></div>
                                <div class="pl-4 border-l-2 border-green-500/50 my-2 py-1 bg-green-500/5">
                                    <span class="syntax-comment">// Este bloco SÓ RODA se a condição</span><br>
                                    <span class="syntax-comment">// lá em cima for VERDADEIRA.</span><br>
                                    <span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Tudo certo, chefia!"</span>)
                                </div>
                                <div><span class="syntax-keyword text-red-400">fimse</span></div>
                                
                                <div class="mt-4 pt-4 border-t border-white/10">
                                    <span class="syntax-comment">// O código contínua rodando aqui,</span><br>
                                    <span class="syntax-comment">// independente do resultado do "se".</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="lab-box mt-6 relative overflow-hidden border-2 border-green-500/30">
                        <div class="absolute top-0 right-0 p-2 bg-green-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Simulador Ativo</div>
                        <h3 class="text-2xl font-bold mb-3 flex items-center"><i class="fas fa-tachometer-alt mr-3 text-green-500"></i>O Radar Inteligente</h3>
                        <p class="mb-6 text-gray-300">Acelere o carro e veja o código em tempo real. O limite da via é <strong>80 km/h</strong>. Se você ultrapassar, o bloco do <code>se</code> será executado!</p>
                        
                        <div class="grid md:grid-cols-2 gap-8 items-center">
                            
                            <!-- Painel do Carro -->
                            <div class="flex flex-col items-center bg-black/60 p-6 rounded-2xl border-4 border-gray-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] relative">
                                
                                <!-- Luz da Multa (Alerta Visão) -->
                                <div id="radar-alert-light" class="absolute top-4 w-32 h-8 rounded-full bg-black border border-red-500/30 transition-all duration-300 flex items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,1)]">
                                    <span class="text-xs font-bold uppercase tracking-widest text-red-900/50" id="radar-alert-text">MULTA</span>
                                </div>

                                <div class="w-48 h-48 rounded-full border-[10px] border-gray-700 mt-8 mb-4 relative flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl">
                                    <!-- Marcações do radar (estéticos) -->
                                    <div class="absolute w-full h-full rounded-full border-2 border-white/5 border-dashed"></div>
                                    <div class="absolute bottom-4 text-xs font-bold text-gray-500 tracking-widest uppercase">km/h</div>
                                    
                                    <div id="radar-speed-display" class="text-6xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all">40</div>
                                </div>
                                
                                <div class="w-full relative px-6 mt-4">
                                    <div class="flex justify-between text-xs font-bold text-gray-500 mb-2 px-2">
                                        <span>0</span>
                                        <span class="text-orange-500">80</span>
                                        <span class="text-red-500">140</span>
                                    </div>
                                    <input type="range" id="car-throttle" min="0" max="140" value="40" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none" oninput="updateRadar(this.value)">
                                    <div class="text-center mt-4">
                                        <span class="px-4 py-1 bg-gray-800 rounded-full text-xs text-gray-400 font-bold uppercase tracking-wider border border-gray-700 shadow-inner">Acelerador</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Visualização do Código -->
                            <div class="bg-[#1e1e2e] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                                <div class="bg-black/40 px-4 py-2 flex items-center gap-2 border-b border-white/5">
                                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                                    <span class="ml-2 text-xs font-mono text-gray-500">radar_sao_paulo.alg</span>
                                </div>
                                <div class="p-6 font-mono text-sm leading-relaxed">
                                    <div class="text-gray-400 mb-4">// Velocímetro captou a velocidade atual</div>
                                    <div><span class="syntax-keyword">var</span> <span class="syntax-string">velocidade</span>: <span class="syntax-keyword">inteiro</span> ← <span id="code-var-speed" class="font-bold text-blue-400 transition-colors">40</span></div>
                                    <br>
                                    <div id="code-if-line" class="transition-colors p-1 -mx-1 rounded"><span class="syntax-keyword">se</span> ( <span class="syntax-string">velocidade</span> > <span class="text-orange-400">80</span> ) <span class="syntax-keyword">entao</span></div>
                                    
                                    <div id="code-fine-block" class="pl-6 border-l-2 border-white/10 my-2 py-2 opacity-30 transition-all duration-300">
                                        <div class="text-gray-500 mb-1">// Multa por excesso de velocidade!</div>
                                        <div><span class="syntax-keyword">escreva</span>(<span class="syntax-string">"ALERTA: Você foi multado!"</span>)</div>
                                        <div><span class="syntax-keyword">enviarMulta</span>()</div>
                                    </div>
                                    
                                    <div><span class="syntax-keyword text-red-400">fimse</span></div>
                                </div>
                            </div>

                        </div>
                        
                        <div class="mt-8 pt-6 border-t border-white/10 flex justify-between items-center bg-black/20 p-4 rounded-xl">
                            <div>
                                <h4 class="font-bold text-yellow-400"><i class="fas fa-check-circle mr-2"></i>Sua Missão</h4>
                                <p class="text-sm text-gray-300">Acelere o carro até tomar uma multa para liberar a próxima aula.</p>
                            </div>
                            <button id="btn-complete-radar" onclick="completeRadarMission()" class="btn-primary px-6 py-3 rounded-lg opacity-50 cursor-not-allowed transition transform" disabled>
                                Acelere mais!
                            </button>
                        </div>
                    </div>
                </div>
                <style>
                    /* Estilos para o input range do acelerador */
                    input[type=range]::-webkit-slider-thumb {
                        appearance: none;
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        background: #10b981; /* green-500 */
                        cursor: pointer;
                        box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
                        border: 2px solid white;
                        transition: all 0.2s;
                    }
                    input[type=range]:active::-webkit-slider-thumb {
                        transform: scale(1.2);
                        background: #ef4444; /* red-500 at max speed? handled in JS but visually click is nice */
                    }
                </style>
                <script>
                    let maxSpeedReached = 0;

                    function updateRadar(speedVal) {
                        const speed = parseInt(speedVal);
                        const display = document.getElementById('radar-speed-display');
                        const codeVar = document.getElementById('code-var-speed');
                        const ifLine = document.getElementById('code-if-line');
                        const fineBlock = document.getElementById('code-fine-block');
                        const alertLight = document.getElementById('radar-alert-light');
                        const alertText = document.getElementById('radar-alert-text');
                        const thumb = document.querySelector('#car-throttle');
                        const btnComplete = document.getElementById('btn-complete-radar');

                        if (!display) return;

                        // Track max speed for mission
                        if (speed > maxSpeedReached) {
                            maxSpeedReached = speed;
                        }

                        // Update visuals
                        display.textContent = speed;
                        codeVar.textContent = speed;

                        // Check condition (velocidade > 80)
                        if (speed > 80) {
                            // UI Updates for Multa
                            display.classList.add('text-red-500');
                            display.classList.remove('text-white');
                            
                            codeVar.classList.replace('text-blue-400', 'text-red-500');
                            
                            ifLine.classList.add('bg-red-500/20');
                            
                            fineBlock.classList.replace('opacity-30', 'opacity-100');
                            fineBlock.classList.replace('border-white/10', 'border-red-500');
                            fineBlock.classList.add('bg-red-500/10');

                            alertLight.classList.replace('bg-black', 'bg-red-600');
                            alertLight.classList.replace('border-red-500/30', 'border-red-400');
                            alertLight.classList.add('shadow-[0_0_30px_rgba(220,38,38,0.8)]');
                            alertText.classList.replace('text-red-900/50', 'text-white');

                            thumb.style.setProperty('--tw-bg-opacity', '1'); // Hack reset if needed

                            // Unlock mission
                            btnComplete.disabled = false;
                            btnComplete.classList.remove('opacity-50', 'cursor-not-allowed');
                            btnComplete.classList.add('hover:scale-105', 'hover:shadow-lg', 'hover:shadow-primary/50');
                            btnComplete.textContent = "Missão Cumprida! Concluir";
                            btnComplete.classList.replace('bg-primary/20', 'bg-gradient-to-r'); // Example tweak if needed
                            
                        } else {
                            // UI Updates for Normal
                            display.classList.remove('text-red-500');
                            display.classList.add('text-white');
                            
                            codeVar.classList.replace('text-red-500', 'text-blue-400');
                            
                            ifLine.classList.remove('bg-red-500/20');
                            
                            fineBlock.classList.replace('opacity-100', 'opacity-30');
                            fineBlock.classList.replace('border-red-500', 'border-white/10');
                            fineBlock.classList.remove('bg-red-500/10');

                            alertLight.classList.replace('bg-red-600', 'bg-black');
                            alertLight.classList.replace('border-red-400', 'border-red-500/30');
                            alertLight.classList.remove('shadow-[0_0_30px_rgba(220,38,38,0.8)]');
                            alertText.classList.replace('text-white', 'text-red-900/50');
                        }
                    }

                    function completeRadarMission() {
                        if (maxSpeedReached > 80) {
                            showNotification('Incrível! Você viu como o bloco muda quando a condição é verdadeira!', 'success');
                            markAsComplete();
                        }
                    }
                    
                    // Trigger initial state
                    setTimeout(() => updateRadar(40), 100);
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
                    <h2 class="text-3xl font-bold">Condicional Composta: O Plano B</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-emerald-500">
                        <h3 class="text-xl font-bold mb-3 text-emerald-400">Quando a Condição Falha</h3>
                        <p class="mb-4 text-gray-300">
                            Na aula anterior, aprendemos que o <code>se</code> executa um bloco quando a condição é <b>verdadeira</b>. 
                            Mas e se ela for <b>falsa</b>? Em vez de ignorar e seguir em frente, podemos criar um caminho alternativo usando o <strong class="text-emerald-400 font-mono">senão (else)</strong>.
                        </p>
                        <div class="code-editor p-5 bg-black/40 border border-white/5 mt-4 text-sm">
                            <div><span class="syntax-keyword">se</span> (media >= 6) <span class="syntax-keyword">entao</span></div>
                            <div class="pl-4 py-1 border-l-2 border-green-500/50 bg-green-500/5 my-1">
                                <span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Aprovado! Parabéns!"</span>) <span class="syntax-comment">// Roda se VERDADEIRO</span>
                            </div>
                            <div><span class="syntax-keyword text-emerald-400">senao</span></div>
                            <div class="pl-4 py-1 border-l-2 border-red-500/50 bg-red-500/5 my-1">
                                <span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Reprovado! Estude mais!"</span>) <span class="syntax-comment">// Roda se FALSO</span>
                            </div>
                            <div><span class="syntax-keyword text-red-500">fimse</span></div>
                        </div>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6 mt-6">
                        <div class="glass p-6 rounded-xl relative overflow-hidden group">
                            <div class="absolute right-0 bottom-0 opacity-10 group-hover:scale-110 transition">
                                <i class="fas fa-random text-8xl text-emerald-500"></i>
                            </div>
                            <h3 class="text-lg font-bold mb-4 text-emerald-400"><i class="fas fa-cogs mr-2"></i>Como o Computador Lê</h3>
                            <ul class="space-y-3 text-sm text-gray-300">
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-check text-green-500 mt-1"></i>
                                    <span>Se a condição for verdadeira, o computador entra no bloco do <code>se</code> e <b>ignora</b> completamente o bloco do <code>senão</code>.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-times text-red-500 mt-1"></i>
                                    <span>Se a condição for falsa, ele <b>ignora</b> o bloco do <code>se</code> e entra direto no bloco do <code>senão</code>.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-exclamation-triangle text-yellow-500 mt-1"></i>
                                    <span><strong>Impossível:</strong> Os dois blocos nunca são executados ao mesmo tempo. É um ou outro.</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div class="glass p-6 rounded-xl flex flex-col justify-center items-center text-center">
                             <div class="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] mb-4">
                                <i class="fas fa-yin-yang text-5xl text-white"></i>
                             </div>
                             <h4 class="font-bold text-lg mb-2">Decisões Binárias</h4>
                             <p class="text-sm text-gray-400">O <code>se/senão</code> é perfeito para situações de "ou é X, ou é Y". Ex: Dia/Noite, Ligado/Desligado, Par/Ímpar, Aprovado/Reprovado.</p>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-emerald-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Laboratório de Testes</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-vial text-emerald-400 mr-2"></i>A Máquina de Par ou Ímpar</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Testaremos a lógica inserindo números. Lembre-se: O <strong>Módulo (%)</strong> de um número por 2 responde se ele é par. Se o resto da divisão por 2 for ZERO, é par; <code>senão</code>, é ímpar.
                        </p>
                        
                        <div class="flex flex-col md:flex-row gap-6">
                            
                            <!-- Input Panel -->
                            <div class="flex-1 bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center justify-center">
                                <label class="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block">Variável "numero"</label>
                                <div class="flex items-center justify-center gap-4">
                                    <button onclick="changeNumber(-1)" class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition flex items-center justify-center border border-white/10"><i class="fas fa-minus text-gray-400"></i></button>
                                    <input type="number" id="lab-numero" value="10" readonly class="w-24 h-16 bg-transparent text-center text-4xl font-black text-blue-400 border-b-2 border-blue-400/30 focus:outline-none">
                                    <button onclick="changeNumber(1)" class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition flex items-center justify-center border border-white/10"><i class="fas fa-plus text-gray-400"></i></button>
                                </div>
                                <button onclick="runLogic()" class="mt-6 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.4)] transition transform hover:scale-105 active:scale-95">
                                    Testar Lógica <i class="fas fa-play ml-2 text-xs"></i>
                                </button>
                            </div>
                            
                            <!-- Code Execution Flow -->
                            <div class="flex-1 p-5 rounded-xl bg-[#1e1e2e] border border-gray-700 font-mono text-sm relative">
                                <div class="mb-3 text-gray-500 font-bold text-xs">// Código em execução</div>
                                
                                <div id="line-if" class="p-2 transition-colors rounded mb-1">
                                    <span class="syntax-keyword">se</span> ( <span class="text-blue-400 font-bold" id="code-val">10</span> % 2 == 0 ) <span class="syntax-keyword">entao</span>
                                    <span id="label-true" class="ml-2 text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400 hidden">VERDADEIRO</span>
                                    <span id="label-false" class="ml-2 text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-400 hidden">FALSO</span>
                                </div>
                                
                                <div id="block-if" class="pl-6 border-l-2 border-green-500/50 my-1 py-1 opacity-50 transition-all">
                                    <span class="syntax-keyword">escreva</span>(<span class="syntax-string">"O número é PAR!"</span>)
                                </div>
                                
                                <div id="line-else" class="p-2 transition-colors rounded mt-2 mb-1">
                                    <span class="syntax-keyword text-emerald-400">senao</span>
                                </div>
                                
                                <div id="block-else" class="pl-6 border-l-2 border-orange-500/50 my-1 py-1 opacity-50 transition-all">
                                    <span class="syntax-keyword">escreva</span>(<span class="syntax-string">"O número é ÍMPAR!"</span>)
                                </div>
                                
                                <div class="mt-2 text-red-500 p-2"><span class="syntax-keyword">fimse</span></div>
                            </div>
                            
                            <!-- Console Output -->
                            <div class="w-full md:w-64 bg-black rounded-xl border-t-8 border-gray-800 p-4 font-mono text-xs flex flex-col">
                                <div class="text-gray-500 mb-2 border-b border-gray-800 pb-2">Terminal / Console</div>
                                <div id="console-output" class="flex-1 flex flex-col justify-end text-green-500 space-y-1 overflow-hidden h-24">
                                    <!-- Output will appear here -->
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <script>
                    let currentNum = 10;
                    let testedEven = false;
                    let testedOdd = false;

                    function changeNumber(delta) {
                        currentNum += delta;
                        document.getElementById('lab-numero').value = currentNum;
                        document.getElementById('code-val').textContent = currentNum;
                        
                        // Reset UI
                        document.getElementById('line-if').classList.remove('bg-white/10');
                        document.getElementById('label-true').classList.add('hidden');
                        document.getElementById('label-false').classList.add('hidden');
                        document.getElementById('block-if').classList.replace('opacity-100', 'opacity-50');
                        document.getElementById('block-if').classList.remove('bg-green-500/10');
                        document.getElementById('line-else').classList.remove('bg-white/10');
                        document.getElementById('block-else').classList.replace('opacity-100', 'opacity-50');
                        document.getElementById('block-else').classList.remove('bg-orange-500/10');
                    }

                    function runLogic() {
                        const isEven = currentNum % 2 === 0;
                        const outConsole = document.getElementById('console-output');
                        
                        // Highlight If Line
                        document.getElementById('line-if').classList.add('bg-white/10');
                        
                        if (isEven) {
                            document.getElementById('label-true').classList.remove('hidden');
                            
                            setTimeout(() => {
                                document.getElementById('block-if').classList.replace('opacity-50', 'opacity-100');
                                document.getElementById('block-if').classList.add('bg-green-500/10');
                                printConsole('> O número é PAR!');
                                checkMissionComplete();
                            }, 500);
                        } else {
                            document.getElementById('label-false').classList.remove('hidden');
                            
                            setTimeout(() => {
                                document.getElementById('line-else').classList.add('bg-white/10');
                                document.getElementById('block-else').classList.replace('opacity-50', 'opacity-100');
                                document.getElementById('block-else').classList.add('bg-orange-500/10');
                                printConsole('> O número é ÍMPAR!');
                                checkMissionComplete();
                            }, 600);
                        }
                    }

                    function printConsole(text) {
                        const outConsole = document.getElementById('console-output');
                        const el = document.createElement('div');
                        el.textContent = text;
                        el.className = 'animate-pulse';
                        outConsole.appendChild(el);
                        
                        // Keep only last 4 lines
                        if(outConsole.children.length > 4) {
                            outConsole.removeChild(outConsole.firstChild);
                        }
                        
                        setTimeout(() => el.classList.remove('animate-pulse'), 500);
                    }

                    function checkMissionComplete() {
                        if (currentNum % 2 === 0) testedEven = true;
                        if (currentNum % 2 !== 0) testedOdd = true;

                        if (testedEven && testedOdd) {
                            setTimeout(() => {
                                showNotification('Excelente! Você testou os dois caminhos do código.', 'success');
                                markAsComplete();
                            }, 1000);
                        }
                    }
                </script>
            `
        },
        {
            id: 303,
            title: "Aula 13: Múltipla Escolha",
            duration: "60 min",
            objectives: ["Estrutura Caso/Escolha", "Menus de Opções", "Simplificação de Ifs"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Múltipla Escolha: O Menu do Jogo</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-purple-500">
                        <p class="mb-4 text-gray-300">
                            Quando temos <strong>muitas opções fixas</strong> (como responder 'A', 'B', 'C' ou 'D', ou escolher opções de um menu), 
                            escrever vários comandos <code>se/senão</code> para cada uma deixa o código gigante e confuso.<br><br>
                            A solução elegante é a estrutura <strong class="text-purple-400 font-mono">escolha...caso (Switch/Case)</strong>.
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6 mt-6">
                        <div class="glass p-6 rounded-xl">
                            <h3 class="text-lg font-bold mb-4 text-purple-400"><i class="fas fa-code mr-2"></i>Sintaxe Básica</h3>
                            <div class="code-editor p-4 text-sm bg-black/50 border border-white/5">
                                <span class="syntax-keyword">leia</span>(opcao)<br>
                                <span class="syntax-keyword mt-2 block">escolha</span> (opcao)<br>
                                <div class="pl-4 border-l-2 border-white/10 my-1 py-1">
                                    <span class="syntax-keyword text-purple-400">caso</span> 1:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Novo Jogo"</span>)<br>
                                    <span class="syntax-keyword text-purple-400 mt-1 block">caso</span> 2:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Carregar"</span>)<br>
                                    <span class="syntax-keyword text-purple-400 mt-1 block">caso</span> 3:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Sair"</span>)<br>
                                    <span class="syntax-keyword text-red-400 mt-1 block">caso contrario</span>:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword text-gray-400">// Se não for 1, 2 nem 3</span><br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Opção Inválida!"</span>)<br>
                                </div>
                                <span class="syntax-keyword">fimescolha</span>
                            </div>
                        </div>

                        <div class="flex flex-col gap-4">
                            <div class="glass p-6 rounded-xl bg-purple-900/10 border border-purple-500/30 flex-1 flex flex-col justify-center">
                                <h4 class="font-bold text-lg mb-2 text-purple-300"><i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Como Funciona?</h4>
                                <ul class="space-y-3 text-sm text-gray-300">
                                    <li><i class="fas fa-arrow-right text-purple-500 mr-2"></i>O programa olha o valor da variável testada (ex: <code>opcao</code>).</li>
                                    <li><i class="fas fa-arrow-right text-purple-500 mr-2"></i>Ele salta diretamente para o <code>caso</code> que for igual a esse valor.</li>
                                    <li><i class="fas fa-arrow-right text-red-500 mr-2"></i>Se nenhum caso bater, ele cai no <code>caso contrario</code> (conhecido como <em>default</em>).</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border-2 border-purple-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-purple-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">RPG Interativo</div>
                        <h3 class="text-xl font-bold mb-2 mt-4"><i class="fas fa-dragon text-purple-400 mr-2"></i>Menu do Aventureiro</h3>
                        <p class="text-gray-300 text-sm mb-6">Você encontrou um baú trancado. Escolha uma ação. Veja como o código reage à sua escolha e salta direto para o bloco correto.</p>

                        <div class="grid md:grid-cols-2 gap-8 items-start">
                            
                            <!-- Visualização do Código Executando -->
                            <div class="bg-[#1e1e2e] rounded-xl border border-gray-700 shadow-xl overflow-hidden font-mono text-sm">
                                <div class="bg-black/50 px-4 py-2 border-b border-white/5 flex gap-2">
                                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                                    <span class="ml-2 text-xs text-gray-500">bau_magico.alg</span>
                                </div>
                                <div class="p-5">
                                    <div class="mb-2"><span class="syntax-keyword">var</span> acao: <span class="syntax-keyword">inteiro</span> <span class="text-gray-500">// Sua escolha</span></div>
                                    
                                    <div id="rpg-switch" class="mt-4 transition-colors p-1 -mx-1 rounded"><span class="syntax-keyword">escolha</span> (acao)</div>
                                    
                                    <!-- Caso 1 -->
                                    <div id="rpg-case-1" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">caso</span> 1: <span class="syntax-comment">// Atacar o baú</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-1"><span class="syntax-keyword">escreva</span>(<span class="syntax-string">"A espada quebrou!"</span>)</div>
                                    </div>

                                    <!-- Caso 2 -->
                                    <div id="rpg-case-2" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">caso</span> 2: <span class="syntax-comment">// Tentar arrombar</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-2"><span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Mímica ataca você!"</span>)</div>
                                    </div>

                                    <!-- Caso 3 -->
                                    <div id="rpg-case-3" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">caso</span> 3: <span class="syntax-comment">// Usar chave dourada</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-3"><span class="syntax-keyword">escreva</span>(<span class="syntax-string">"O baú se abriu."</span>)</div>
                                    </div>

                                    <!-- Caso Contrário -->
                                    <div id="rpg-case-d" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-red-400">caso contrario</span>:</div>
                                        <div class="pl-4 opacity-50" id="rpg-block-d"><span class="syntax-keyword">escreva</span>(<span class="syntax-string">"Você ignora o baú."</span>)</div>
                                    </div>

                                    <div class="mt-2"><span class="syntax-keyword">fimescolha</span></div>
                                </div>
                            </div>

                            <!-- Interface do Jogo -->
                            <div class="flex flex-col items-center justify-center p-6 bg-black/60 rounded-xl border-4 border-gray-800 relative">
                                <div class="w-full text-center p-4 bg-gray-900 border-2 border-gray-700 rounded mb-6 min-h-[100px] flex items-center justify-center relative overflow-hidden">
                                    <!-- Visual feedback -->
                                    <div id="rpg-scene-icon" class="absolute opacity-10 blur-[2px] transition-all duration-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <i class="fas fa-box text-8xl"></i>
                                    </div>
                                    <p id="rpg-system-msg" class="text-gray-300 font-mono text-sm z-10">O que você fará?</p>
                                </div>

                                <div class="w-full space-y-3">
                                    <button onclick="playRpg(1)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group">
                                        <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 1:</span>
                                        <span class="text-gray-300 group-hover:text-white">Atacar o baú</span>
                                    </button>
                                    <button onclick="playRpg(2)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group">
                                        <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 2:</span>
                                        <span class="text-gray-300 group-hover:text-white">Tentar arrombar</span>
                                    </button>
                                    <button onclick="playRpg(3)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group flex justify-between items-center">
                                        <div>
                                            <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 3:</span>
                                            <span class="text-gray-300 group-hover:text-white">Usar a Chave Mágica</span>
                                        </div>
                                        <i class="fas fa-key text-yellow-500 opacity-0 group-hover:opacity-100 transition"></i>
                                    </button>
                                    <button onclick="playRpg(99)" class="w-full text-left px-4 py-3 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded transition group">
                                        <span class="text-gray-500 font-bold mr-2 group-hover:text-white">Opção 99:</span>
                                        <span class="text-gray-400 group-hover:text-white">Digitar qualquer lixo</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    let rpgCompletedFlags = new Set();

                    function playRpg(choice) {
                        // Reset animations/UI
                        ['1', '2', '3', 'd'].forEach(c => {
                            document.getElementById('rpg-case-'+c).classList.replace('border-purple-500', 'border-white/10');
                            document.getElementById('rpg-case-'+c).classList.remove('bg-purple-900/30');
                            document.getElementById('rpg-block-'+c).classList.replace('opacity-100', 'opacity-50');
                        });
                        
                        document.getElementById('rpg-switch').classList.remove('bg-purple-500/20');
                        
                        // Small delay to simulate execution flow
                        setTimeout(() => {
                            document.getElementById('rpg-switch').classList.add('bg-purple-500/20');
                        }, 100);

                        setTimeout(() => {
                            document.getElementById('rpg-switch').classList.remove('bg-purple-500/20');
                            
                            let targetId = choice;
                            let msg = "";
                            let icon = "";
                            let color = "";
                            
                            switch(choice) {
                                case 1:
                                    targetId = '1';
                                    msg = "> CLANG! Sua espada de ferro quebrou ao bater no baú encantado. -10 Dano.";
                                    icon = "fa-khanda";
                                    color = "text-red-500";
                                    rpgCompletedFlags.add(1);
                                    break;
                                case 2:
                                    targetId = '2';
                                    msg = "> ROAARRR! Era um Monstro Mímica! Ele morde seus dedos. Corre!";
                                    icon = "fa-teeth";
                                    color = "text-orange-500";
                                    rpgCompletedFlags.add(2);
                                    break;
                                case 3:
                                    targetId = '3';
                                    msg = "> CLICK! O baú se abre revelando o Cajado do Dev Pleno! +1000 XP";
                                    icon = "fa-gem";
                                    color = "text-green-500";
                                    rpgCompletedFlags.add(3);
                                    break;
                                default:
                                    targetId = 'd';
                                    msg = "> Opção 99... você assobia e vai embora. O baú fica lá para sempre.";
                                    icon = "fa-walking";
                                    color = "text-gray-400";
                                    rpgCompletedFlags.add('d');
                                    break;
                            }

                            // Highlight code
                            const caseBlock = document.getElementById('rpg-case-'+targetId);
                            const innerBlock = document.getElementById('rpg-block-'+targetId);
                            
                            caseBlock.classList.replace('border-white/10', 'border-purple-500');
                            caseBlock.classList.add('bg-purple-900/30');
                            innerBlock.classList.replace('opacity-50', 'opacity-100');
                            
                            // Update game UI
                            const sysMsg = document.getElementById('rpg-system-msg');
                            const iconEl = document.getElementById('rpg-scene-icon');
                            
                            sysMsg.textContent = msg;
                            sysMsg.className = "font-mono font-bold text-center z-10 " + color;
                            
                            iconEl.innerHTML = '<i class="fas ' + icon + ' text-8xl"></i>';
                            iconEl.className = "absolute transition-all duration-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 " + color + " opacity-20 blur-sm scale-110";
                            
                            setTimeout(() => {
                                iconEl.classList.remove('blur-sm', 'scale-110');
                            }, 50);

                            // Check complete
                            if (rpgCompletedFlags.size >= 3) {
                                setTimeout(() => {
                                    showNotification('Incrível! O Switch é perfeito para menus de jogos e sistemas.', 'success');
                                    markAsComplete();
                                }, 1500);
                            }

                        }, 400); // end delay
                    }
                </script>
            `
        },
        {
            id: 304,
            title: "Aula 14: Operadores Relacionais",
            duration: "60 min",
            objectives: ["Comparação de valores", "Maior, menor, igual", "Diferente"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Relacionais: A Balança do Código</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-blue-500">
                        <p class="mb-4 text-gray-300">
                            Os operadores relacionais são usados para <strong>comparar dois valores</strong>. 
                            O resultado dessa comparação nunca é um número, mas sempre uma resposta <strong class="text-blue-400">LÓGICA</strong>: <span class="text-green-400 font-bold">Verdadeiro</span> ou <span class="text-red-400 font-bold">Falso</span>.
                            Eles formam o "coração" das condições do <code>se</code> e do <code>enquanto</code>.
                        </p>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">></div>
                            <div class="font-bold mb-1">Maior que</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 > 5 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400"><</div>
                            <div class="font-bold mb-1">Menor que</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">5 < 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">==</div>
                            <div class="font-bold mb-1 text-sm">Igual a (Comparação)</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded px-2">5 == 5 <span class="text-green-400 font-bold">(V)</span> <br> <span class="text-red-400">(Não use = puro!)</span></div>
                        </div>
                         <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">>=</div>
                            <div class="font-bold mb-1">Maior ou Igual</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 >= 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400"><=</div>
                            <div class="font-bold mb-1">Menor ou Igual</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">8 <= 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">!=</div>
                            <div class="font-bold mb-1 text-sm">Diferente de (ou <>)</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 != 5 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-blue-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-bl-lg">Simulador de Expressões</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-balance-scale text-blue-400 mr-2"></i>Balança Relacional</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Ajuste os valores dos "pesos" A e B e escolha um operador. A balança avaliará a expressão em tempo real. Teste pelo menos 4 operadores diferentes!
                        </p>

                        <div class="bg-black/40 p-6 rounded-xl border border-white/5">
                            
                            <!-- Scale Display -->
                            <div class="flex justify-center items-end h-40 mb-8 relative">
                                <!-- Base -->
                                <div class="absolute bottom-0 w-32 h-4 bg-gray-600 rounded-t-lg z-10 left-1/2 -translate-x-1/2"></div>
                                <div class="absolute bottom-4 w-4 h-24 bg-gray-500 z-10 left-1/2 -translate-x-1/2"></div>
                                <!-- Beam -->
                                <div id="scale-beam" class="absolute bottom-28 w-64 h-2 bg-gray-400 left-1/2 -translate-x-1/2 origin-center transition-transform duration-500 rounded-full flex justify-between items-center">
                                    <div class="w-2 h-2 rounded-full bg-white absolute left-0 -translate-x-1/2"></div>
                                    <div class="w-3 h-3 rounded-full bg-blue-500 absolute left-1/2 -translate-x-1/2 z-20"></div>
                                    <div class="w-2 h-2 rounded-full bg-white absolute right-0 translate-x-1/2"></div>
                                </div>
                                
                                <!-- Panels -->
                                <div id="scale-left" class="absolute bottom-12 left-1/2 -translate-x-[128px] transition-transform duration-500 flex flex-col items-center">
                                    <div class="w-16 h-1 bg-gray-400 mb-1"></div>
                                    <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 border-2 border-white/10 relative">
                                        <span class="absolute top-1 left-1 text-[10px] text-white/50 font-bold">A</span>
                                        <span id="display-val-a" class="text-3xl font-black text-white">5</span>
                                    </div>
                                </div>
                                
                                <div id="scale-right" class="absolute bottom-12 left-1/2 translate-x-[128px] transition-transform duration-500 flex flex-col items-center">
                                    <div class="w-16 h-1 bg-gray-400 mb-1"></div>
                                    <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20 border-2 border-white/10 relative">
                                        <span class="absolute top-1 right-1 text-[10px] text-white/50 font-bold">B</span>
                                        <span id="display-val-b" class="text-3xl font-black text-white">5</span>
                                    </div>
                                </div>

                                <!-- Result Badge -->
                                <div id="scale-result" class="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-0 transition-opacity bg-gray-800 text-white border border-gray-600">
                                    Avaliando...
                                </div>
                            </div>

                            <!-- Controls -->
                            <div class="flex flex-col md:flex-row gap-4 items-center justify-center mt-8 bg-[#1e1e2e] py-4 px-6 rounded-xl border border-gray-700">
                                <div class="flex items-center gap-3 w-full md:w-auto">
                                    <span class="text-gray-400 font-bold">A:</span>
                                    <input type="range" id="val-a" min="0" max="20" value="5" class="w-full md:w-24 accent-blue-500" oninput="updateScale()">
                                </div>
                                
                                <select id="operator" class="bg-black border border-blue-500 text-blue-400 font-bold text-xl px-4 py-2 rounded-lg cursor-pointer hover:bg-white/5 focus:outline-none w-full md:w-auto text-center" onchange="updateScale()">
                                    <option value="==">==</option>
                                    <option value="!=">!=</option>
                                    <option value=">">></option>
                                    <option value="<"><</option>
                                    <option value=">=">>=</option>
                                    <option value="<="><=</option>
                                </select>
                                
                                <div class="flex items-center gap-3 w-full md:w-auto">
                                    <span class="text-gray-400 font-bold">B:</span>
                                    <input type="range" id="val-b" min="0" max="20" value="5" class="w-full md:w-24 accent-purple-500" oninput="updateScale()">
                                </div>
                            </div>

                            <!-- Expression Builder -->
                            <div class="mt-6 font-mono text-center">
                                <div class="text-gray-500 text-xs mb-2">Expressão Lógica (Como o computador lê):</div>
                                <div class="inline-flex items-center gap-3 px-6 py-3 bg-black/60 rounded-lg border border-white/10 text-lg flex-wrap justify-center">
                                    <span id="exp-a" class="text-blue-400 font-bold">5</span>
                                    <span id="exp-op" class="text-yellow-400">==</span>
                                    <span id="exp-b" class="text-purple-400 font-bold">5</span>
                                    <span class="text-gray-500 mx-2">=></span>
                                    <span id="exp-res" class="text-gray-500 font-bold">...</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <script>
                    let evaluatedOps = new Set();
                    let scaleInit = false;

                    function updateScale() {
                        const a = parseInt(document.getElementById('val-a').value);
                        const b = parseInt(document.getElementById('val-b').value);
                        const op = document.getElementById('operator').value;
                        
                        document.getElementById('display-val-a').textContent = a;
                        document.getElementById('display-val-b').textContent = b;
                        document.getElementById('exp-a').textContent = a;
                        document.getElementById('exp-b').textContent = b;
                        document.getElementById('exp-op').textContent = op;

                        let result = false;
                        
                        switch(op) {
                            case '==': result = (a == b); break;
                            case '!=': result = (a != b); break;
                            case '>':  result = (a > b); break;
                            case '<':  result = (a < b); break;
                            case '>=': result = (a >= b); break;
                            case '<=': result = (a <= b); break;
                        }

                        // Physical Animation (fake physics for visual feedback)
                        const beam = document.getElementById('scale-beam');
                        const pLeft = document.getElementById('scale-left');
                        const pRight = document.getElementById('scale-right');
                        
                        let rot = 0;
                        let dropLeft = 0;
                        let dropRight = 0;

                        if (a > b) {
                            rot = -15; dropLeft = 15; dropRight = -15;
                        } else if (b > a) {
                            rot = 15; dropLeft = -15; dropRight = 15;
                        }

                        beam.style.transform = "translateX(-50%) rotate(" + rot + "deg)";
                        pLeft.style.transform = "translate(min(-128px, -128px), " + dropLeft + "px) rotate(" + (-rot) + "deg)";
                        pRight.style.transform = "translate(max(128px, 128px), " + dropRight + "px) rotate(" + (-rot) + "deg)";

                        // Result Display
                        const resBadge = document.getElementById('scale-result');
                        const expRes = document.getElementById('exp-res');
                        
                        if (result) {
                            resBadge.textContent = "VERDADEIRO";
                            resBadge.className = "absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-100 transition-opacity bg-green-900 border border-green-500 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]";
                            expRes.textContent = "VERDADEIRO";
                            expRes.className = "text-green-400 font-bold";
                            
                            if (scaleInit) {
                                evaluatedOps.add(op);
                                checkBalancaComplete();
                            }
                            
                        } else {
                            resBadge.textContent = "FALSO";
                            resBadge.className = "absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-100 transition-opacity bg-red-900 border border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]";
                            expRes.textContent = "FALSO";
                            expRes.className = "text-red-400 font-bold";
                            
                            if (scaleInit) {
                                evaluatedOps.add(op + '_falso'); // To encourage testing Falso too
                            }
                        }
                        
                        scaleInit = true; // Prevents autocomplete on load
                    }

                    function checkBalancaComplete() {
                        // Requires finding evaluating different operators
                        let uniqueBaseOps = new Set(Array.from(evaluatedOps).map(x => x.replace('_falso', '')));
                        
                        if (uniqueBaseOps.size >= 4) {
                            setTimeout(() => {
                                showNotification('Perfeito! Você dominou as comparações relacionais.', 'success');
                                markAsComplete();
                            }, 1000);
                        }
                    }
                    
                    // Trigger UI setup without triggering completion
                    setTimeout(() => {
                       scaleInit = false; 
                       updateScale();
                       scaleInit = true;
                    }, 100);
                </script>
            `
        },
        {
            id: 305,
            title: "Aula 15: Operadores Lógicos",
            duration: "60 min",
            objectives: ["E, OU, NÃO", "Tabela Verdade", "Condições Complexas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Lógicos: Portas Lógicas</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-yellow-500">
                        <p class="mb-4 text-gray-300">
                            Enquanto os operadores relacionais combinam Variáveis (ex: A > B), os <strong>Operadores Lógicos</strong> existem para combinar <strong>Condições inteiras</strong>.<br>
                            Eles formam expressões complexas e funcionam exatamente como circuitos elétricos.
                        </p>
                    </div>
                    
                    <div class="space-y-4 mt-6">
                        <!-- AND -->
                        <div class="glass p-4 border-l-4 border-blue-500 hover:bg-blue-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-link absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-blue-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-blue-400 text-lg mb-2">E (AND) - O Exigente</h3>
                            <p class="text-sm text-gray-300 mb-2"><strong>Todas</strong> as condições têm que ser verdadeiras para o resultado final ser Verdadeiro. É como um circuito em série: se um fio cortar, a energia para.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-blue-300 border border-blue-500/20">se (temIngresso <span class="text-blue-500 font-bold">E</span> maiorDe18)</code>
                        </div>
                        
                        <!-- OR -->
                        <div class="glass p-4 border-l-4 border-purple-500 hover:bg-purple-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-code-branch absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-purple-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-purple-400 text-lg mb-2">OU (OR) - O Flexível</h3>
                            <p class="text-sm text-gray-300 mb-2">Basta que <strong>pelo menos UMA</strong> condição seja verdadeira para o resultado final ser Verdadeiro. Só será Falso se TODAS falharem. É como oferecer opções de pagamento.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-purple-300 border border-purple-500/20">se (temDinheiro <span class="text-purple-500 font-bold">OU</span> temCartao)</code>
                        </div>
                        
                        <!-- NOT -->
                        <div class="glass p-4 border-l-4 border-red-500 hover:bg-red-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-exchange-alt absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-red-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-red-400 text-lg mb-2">NÃO (NOT) - O do Contra</h3>
                            <p class="text-sm text-gray-300 mb-2">Ele simplesmente <strong>inverte</strong> a lógica. O que era Verdadeiro vira Falso, e o que era Falso vira Verdadeiro.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-red-300 border border-red-500/20">se (<span class="text-red-500 font-bold">NAO</span> chovendo)</code>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-yellow-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-yellow-600 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Circuito Lógico</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-microchip text-yellow-400 mr-2"></i>Painel Mestre: Lançamento de Foguete</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Sua missão: Acender a Lâmpada Mestre (Lançar Fogete). 
                            Alterne os Operadores Lógicos (E / OU) clicando no bloco central e ligue/desligue as Chaves. 
                            Experimente as combinações!
                        </p>

                        <div class="bg-[#111] p-6 rounded-xl border-2 border-gray-800 shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
                            
                            <!-- The Circuit Board -->
                            <div class="flex flex-col md:flex-row items-center justify-between gap-8 h-full min-h-[250px] relative">
                                
                                <!-- LEFT: The Switches (Inputs) -->
                                <div class="flex flex-col gap-8 z-10 w-full md:w-auto">
                                    
                                    <!-- Switch A -->
                                    <div class="flex items-center gap-4 bg-gray-900 p-3 rounded-lg border border-gray-700 w-full md:w-48 shadow-lg">
                                        <div class="w-3 h-3 rounded-full bg-red-500" id="led-a"></div>
                                        <div class="flex-1 font-mono text-xs text-gray-400">Combustível<br>Chave A</div>
                                        <label class="relative inline-flex items-center cursor-pointer scale-110">
                                            <input type="checkbox" id="switch-a" class="sr-only peer" onchange="updateLogicPanel()">
                                            <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                        </label>
                                    </div>
                                    
                                    <!-- Switch B -->
                                    <div class="flex items-center gap-4 bg-gray-900 p-3 rounded-lg border border-gray-700 w-full md:w-48 shadow-lg">
                                        <div class="w-3 h-3 rounded-full bg-red-500" id="led-b"></div>
                                        <div class="flex-1 font-mono text-xs text-gray-400">Tempo Bom<br>Chave B</div>
                                        <label class="relative inline-flex items-center cursor-pointer scale-110">
                                            <input type="checkbox" id="switch-b" class="sr-only peer" onchange="updateLogicPanel()">
                                            <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                        </label>
                                    </div>
                                </div>

                                <!-- Wires (SVG Lines between nodes) -->
                                <svg class="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style="z-index: 0;">
                                    <!-- Line A to Center -->
                                    <path id="wire-a" d="M 200 65 L 280 65 L 320 120" stroke="#333" stroke-width="4" fill="none" class="transition-colors duration-300"/>
                                    <!-- Line B to Center -->
                                    <path id="wire-b" d="M 200 185 L 280 185 L 320 130" stroke="#333" stroke-width="4" fill="none" class="transition-colors duration-300"/>
                                    <!-- Line Center to Output -->
                                    <path id="wire-out" d="M 450 125 L 550 125" stroke="#333" stroke-width="6" fill="none" class="transition-colors duration-300"/>
                                </svg>

                                <!-- MIDDLE: The Logic Gate (Operator) -->
                                <div class="z-10 group relative cursor-pointer" onclick="toggleGate()">
                                    <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                                    <div id="logic-gate" class="relative bg-gray-900 border-2 border-blue-500 text-blue-400 p-6 rounded-lg shadow-2xl flex flex-col items-center justify-center w-36 h-36 transition-colors mx-auto">
                                        <div class="text-xs text-center text-gray-500 mb-2 uppercase tracking-widest font-bold">Porta Lógica</div>
                                        <div id="gate-label" class="text-4xl font-black mb-1">E</div>
                                        <div id="gate-desc" class="text-[10px] text-center text-blue-300/50 leading-tight">PRECISA DOS 2</div>
                                        
                                        <!-- Interactive hint -->
                                        <div class="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-[10px] text-gray-400 border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-lg pointer-events-none">Clique para mudar</div>
                                    </div>
                                </div>

                                <!-- RIGHT: The Output (Lamp/Rocket) -->
                                <div class="z-10 bg-gray-900 border-2 border-gray-700 p-6 rounded-xl flex flex-col items-center justify-center w-full md:w-40 h-48 shadow-2xl relative" id="output-box">
                                    <div class="absolute inset-0 bg-green-500/20 rounded-xl opacity-0 transition-opacity duration-500" id="output-glow"></div>
                                    <i id="lamp-icon" class="fas fa-rocket text-6xl text-gray-600 mb-4 transition-all duration-500 drop-shadow-none z-10 transform"></i>
                                    <div id="output-label" class="font-bold text-gray-500 font-mono text-center z-10 transition-colors text-sm">STATUS: ABORTADO</div>
                                </div>
                                
                            </div>

                            <!-- Evaluation Console -->
                            <div class="mt-8 bg-black/80 p-4 rounded-lg border border-white/5 font-mono text-sm overflow-x-auto whitespace-nowrap">
                                <span class="text-blue-400">CÓDIGO:</span> 
                                <span class="text-gray-300">se ( Combustivel </span>
                                <span id="code-gate" class="text-blue-500 font-bold mx-1">E</span>
                                <span class="text-gray-300">Tempo_Bom ) entao { Lançar! }</span>
                                <br>
                                <span class="text-yellow-400">TESTE:&nbsp;&nbsp;</span> 
                                <span class="text-gray-300">se ( </span>
                                <span id="val-a" class="text-red-400 font-bold">FALSO</span>
                                <span id="val-gate" class="text-blue-500 font-bold mx-2">E</span>
                                <span id="val-b" class="text-red-400 font-bold">FALSO</span>
                                <span class="text-gray-300"> ) => </span>
                                <span id="val-res" class="text-red-500 font-bold ml-2">FALSO</span>
                            </div>

                        </div>
                    </div>
                </div>

                <script>
                    let currentGate = 'E'; // E, OU
                    let logicalOpsTested = { 'E': false, 'OU': false };
                    let panelInit = false;

                    function toggleGate() {
                        const gateBox = document.getElementById('logic-gate');
                        const gateLabel = document.getElementById('gate-label');
                        const gateDesc = document.getElementById('gate-desc');
                        const codeGate = document.getElementById('code-gate');
                        const valGate = document.getElementById('val-gate');

                        if (currentGate === 'E') {
                            currentGate = 'OU';
                            // Update Gate UI to OU (Purple)
                            gateBox.classList.replace('border-blue-500', 'border-purple-500');
                            gateBox.classList.replace('text-blue-400', 'text-purple-400');
                            gateLabel.textContent = 'OU';
                            gateDesc.textContent = 'BASTA 1';
                            gateDesc.classList.replace('text-blue-300/50', 'text-purple-300/50');
                            
                            // Update Code Display
                            codeGate.textContent = 'OU';
                            codeGate.classList.replace('text-blue-500', 'text-purple-500');
                            valGate.textContent = 'OU';
                            valGate.classList.replace('text-blue-500', 'text-purple-500');
                            
                            // Parent Glow
                            gateBox.parentElement.querySelector('div.absolute').classList.replace('from-blue-600', 'from-purple-600');
                        } else {
                            currentGate = 'E';
                            // Update Gate UI to E (Blue)
                            gateBox.classList.replace('border-purple-500', 'border-blue-500');
                            gateBox.classList.replace('text-purple-400', 'text-blue-400');
                            gateLabel.textContent = 'E';
                            gateDesc.textContent = 'PRECISA DOS 2';
                            gateDesc.classList.replace('text-purple-300/50', 'text-blue-300/50');
                            
                            // Update Code Display
                            codeGate.textContent = 'E';
                            codeGate.classList.replace('text-purple-500', 'text-blue-500');
                            valGate.textContent = 'E';
                            valGate.classList.replace('text-purple-500', 'text-blue-500');
                            
                            // Parent Glow
                            gateBox.parentElement.querySelector('div.absolute').classList.replace('from-purple-600', 'from-blue-600');
                        }
                        
                        updateLogicPanel();
                    }

                    function updateLogicPanel() {
                        const a = document.getElementById('switch-a').checked;
                        const b = document.getElementById('switch-b').checked;
                        
                        // Update LEDs
                        document.getElementById('led-a').className = "w-3 h-3 rounded-full " + (a ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-red-500");
                        document.getElementById('led-b').className = "w-3 h-3 rounded-full " + (b ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-red-500");
                        
                        // Try to update wires if they exist (mobile might hide them)
                        const wireA = document.getElementById('wire-a');
                        const wireB = document.getElementById('wire-b');
                        if(wireA) wireA.setAttribute('stroke', a ? "#22c55e" : "#333");
                        if(wireB) wireB.setAttribute('stroke', b ? "#22c55e" : "#333");

                        // Update Console Values
                        const elValA = document.getElementById('val-a');
                        elValA.textContent = a ? "VERD." : "FALSO";
                        elValA.className = "font-bold " + (a ? "text-green-400" : "text-red-400");
                        
                        const elValB = document.getElementById('val-b');
                        elValB.textContent = b ? "VERD." : "FALSO";
                        elValB.className = "font-bold " + (b ? "text-green-400" : "text-red-400");

                        // Evaluate Logic
                        let result = false;
                        if (currentGate === 'E') {
                            result = a && b;
                            if(result && panelInit) logicalOpsTested['E'] = true;
                        } else if (currentGate === 'OU') {
                            result = a || b;
                            if(result && panelInit) logicalOpsTested['OU'] = true;
                        }

                        // Update Output Wire
                        const wireOut = document.getElementById('wire-out');
                        if(wireOut) wireOut.setAttribute('stroke', result ? "#22c55e" : "#333");

                        // Update Output Box
                        const outBox = document.getElementById('output-box');
                        const outGlow = document.getElementById('output-glow');
                        const lamp = document.getElementById('lamp-icon');
                        const outLabel = document.getElementById('output-label');
                        const valRes = document.getElementById('val-res');

                        if (result) {
                            outBox.classList.replace('border-gray-700', 'border-green-500');
                            outGlow.classList.replace('opacity-0', 'opacity-100');
                            lamp.className = "fas fa-rocket text-6xl text-white mb-4 transition-all duration-500 z-10 transform -translate-y-4 shadow-xl";
                            
                            lamp.style.filter = "drop-shadow(0 20px 20px rgba(34,197,94,0.8))";
                            
                            outLabel.textContent = "LANÇAR!";
                            outLabel.className = "font-black text-green-400 text-xl z-10 transition-colors animate-pulse";
                            
                            valRes.textContent = "VERDADEIRO";
                            valRes.className = "text-green-500 font-bold ml-2 bg-green-900/30 px-2 py-1 rounded";
                            
                            if (panelInit) {
                                checkLogicComplete();
                            }
                        } else {
                            outBox.classList.replace('border-green-500', 'border-gray-700');
                            outGlow.classList.replace('opacity-100', 'opacity-0');
                            lamp.className = "fas fa-rocket text-6xl text-gray-600 mb-4 transition-all duration-500 drop-shadow-none z-10 transform translate-y-0";
                            lamp.style.filter = "none";
                            
                            outLabel.textContent = "ABORTADO";
                            outLabel.className = "font-bold text-gray-500 font-mono text-center z-10 transition-colors text-sm";
                            
                            valRes.textContent = "FALSO";
                            valRes.className = "text-red-500 font-bold ml-2 bg-red-900/30 px-2 py-1 rounded";
                        }
                    }

                    function checkLogicComplete() {
                        if (logicalOpsTested['E'] && logicalOpsTested['OU']) {
                            setTimeout(() => {
                                showNotification('Fantástico! Você provou que entende Operadores Lógicos.', 'success');
                                markAsComplete();
                            }, 1500);
                        }
                    }
                    
                    // Init logic board
                    setTimeout(() => {
                        panelInit = false;
                        updateLogicPanel();
                        panelInit = true;
                    }, 100);
                </script>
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
                    <p class="text-lg text-gray-300">
                        O laço <strong>ENQUANTO</strong> repete um bloco de código continuamente desde que uma condição seja <strong>VERDADEIRA</strong>. 
                        A verificação é sempre feita <em>antes</em> de executar o código de dentro do bloco.
                    </p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6">
                            <h3 class="font-bold mb-4 text-emerald-400"><i class="fas fa-search mr-2"></i>Como Funciona</h3>
                            <p class="text-sm mb-4 text-gray-300">Pense nele como uma pergunta constante: "Ainda posso fazer isso?". Se a resposta for sim, ele repete. Se for não, ele pula o bloco e segue o script.</p>
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">var</span> energia: <span class="syntax-keyword">inteiro</span><br>
                                energia ← 100<br><br>
                                <span class="syntax-keyword">enquanto</span> (energia > 0) <span class="syntax-keyword">faca</span><br>
                                &nbsp;&nbsp;<span class="syntax-comment">// Código repetido aqui</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Minerando...")<br>
                                &nbsp;&nbsp;energia ← energia - 20<br>
                                <span class="syntax-keyword">fimenquanto</span>
                            </div>
                        </div>
                        <div class="bg-black/40 border border-yellow-500/30 p-6 rounded-xl flex flex-col justify-center items-center text-center relative overflow-hidden group">
                            <div class="absolute inset-0 bg-yellow-500/5 group-hover:bg-yellow-500/10 transition"></div>
                            <i class="fas fa-radiation-alt text-5xl text-yellow-500 mb-4 animate-[spin_4s_linear_infinite]"></i>
                            <h3 class="font-bold text-yellow-400 mb-2">Cuidado: O Loop Infinito!</h3>
                            <p class="text-sm text-gray-300">
                                Se você esquecer de alterar o valor da variável de controle dentro do laço (ex: reduzir a energia), a condição NUNCA se tornará Falsa. O programa vai repetir para sempre até travar!
                            </p>
                        </div>
                    </div>

                    <!-- Interactive Lab: Mineração -->
                    <div class="lab-box mt-8 border-yellow-500/50 relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-900/20 pointer-events-none"></div>
                        <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                            
                            <!-- Left: The Game Area -->
                            <div class="flex-1 w-full bg-[#1a1a1a] rounded-xl border border-gray-700 p-6 flex flex-col items-center shadow-inner">
                                <h3 class="text-xl font-bold mb-4 text-yellow-400"><i class="fas fa-gem mr-2"></i>Simulador de Mineração</h3>
                                <p class="text-xs text-gray-400 mb-6 text-center">Clique no botão para minerar <strong>enquanto</strong> houver energia na bateria.</p>
                                
                                <div class="w-full max-w-xs mb-8">
                                    <div class="flex justify-between text-xs font-bold mb-1">
                                        <span class="text-green-400">Energia da Bateria</span>
                                        <span id="miner-energy-text" class="text-white">100%</span>
                                    </div>
                                    <div class="w-full bg-gray-900 rounded-full h-4 border border-gray-700 p-0.5 relative overflow-hidden">
                                        <div id="miner-battery-bar" class="bg-gradient-to-r from-green-500 to-green-400 h-full rounded-full transition-all duration-300" style="width: 100%"></div>
                                        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4=')] opacity-30"></div>
                                    </div>
                                </div>

                                <div class="relative w-32 h-32 mb-6">
                                    <div id="rock-element" class="absolute inset-0 bg-gray-600 rounded-3xl transform rotate-12 transition-transform duration-100 flex items-center justify-center border-b-8 border-r-8 border-gray-800 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-not-allowed">
                                        <i class="fas fa-mountain text-4xl text-gray-400 mix-blend-multiply opacity-50"></i>
                                    </div>
                                    <!-- Sparks effect container -->
                                    <div id="sparks-container" class="absolute inset-0 pointer-events-none"></div>
                                </div>

                                <button id="btn-mine" onclick="mineRock()" class="w-full max-w-xs bg-yellow-600 hover:bg-yellow-500 text-black font-black py-3 rounded-lg uppercase tracking-wider transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(202,138,4,0.4)]">
                                    <i class="fas fa-hammer mr-2"></i> Minerar (-20 Energia)
                                </button>
                                
                                <div class="mt-4 flex gap-4 text-sm font-mono">
                                    <div class="px-3 py-1 bg-black rounded border border-yellow-500/30 text-yellow-400">
                                        Ouro: <span id="gold-count" class="font-bold text-white">0</span> <i class="fas fa-coins text-xs ml-1 relative -top-0.5"></i>
                                    </div>
                                </div>
                            </div>

                            <!-- Right: The Code Execution -->
                            <div class="flex-1 w-full flex flex-col gap-4">
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col h-full">
                                    <div class="bg-gray-900 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
                                        <span class="text-xs text-gray-400">miner_loop.alg</span>
                                        <div class="flex gap-1">
                                            <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
                                            <div class="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                            <div class="w-3 h-3 rounded-full bg-green-500/50"></div>
                                        </div>
                                    </div>
                                    <div class="p-4 space-y-1">
                                        <div id="line-var" class="transition-colors px-2 py-0.5 rounded text-gray-400">energia &larr; 100</div>
                                        <div class="h-2"></div>
                                        <div id="line-while" class="transition-colors px-2 py-0.5 rounded text-purple-400 font-bold border-l-2 border-transparent">
                                            enquanto (<span id="code-energy-val" class="text-white">100</span> > 0) faca
                                        </div>
                                        <div id="line-mine" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            escreva("Minerando Ouro")
                                        </div>
                                        <div id="line-decrease" class="transition-colors px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent">
                                            energia &larr; <span id="code-energy-calc">100 - 20</span>
                                        </div>
                                        <div id="line-endwhile" class="transition-colors px-2 py-0.5 rounded text-purple-400/70 border-l-2 border-transparent">
                                            fimenquanto
                                        </div>
                                        <div class="h-2"></div>
                                        <div id="line-finish" class="transition-colors px-2 py-0.5 rounded text-gray-400 border-l-2 border-transparent">
                                            escreva("Bateria esgotada!")
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-black rounded-lg border border-gray-700 p-3 h-32 overflow-y-auto font-mono text-xs flex flex-col" id="miner-console">
                                    <div class="text-gray-500 mb-1">>> Iniciando simulação de mineração...</div>
                                    <div class="text-green-400">> Bateria inicializada em 100%.</div>
                                </div>
                                <button onclick="resetMiner()" class="text-xs text-gray-500 hover:text-white underline self-end mt-1"><i class="fas fa-redo mr-1"></i>Resetar Simulação</button>
                            </div>

                        </div>
                    </div>
                </div>

                <style>
                    .spark {
                        position: absolute;
                        width: 4px;
                        height: 4px;
                        background-color: #fbbf24;
                        border-radius: 50%;
                        pointer-events: none;
                        box-shadow: 0 0 10px #fbbf24, 0 0 20px #f59e0b;
                    }
                    @keyframes flyOut {
                        0% { transform: translate(0, 0) scale(1); opacity: 1; }
                        100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
                    }
                </style>

                <script>
                    let minerEnergy = 100;
                    let goldCount = 0;
                    let isMining = false;

                    function logMinerConsole(msg, type='normal') {
                        const consoleEl = document.getElementById('miner-console');
                        const div = document.createElement('div');
                        if(type === 'normal') div.className = 'text-gray-300';
                        else if(type === 'action') div.className = 'text-yellow-400';
                        else if(type === 'error') div.className = 'text-red-400 font-bold';
                        else if(type === 'eval') div.className = 'text-purple-300';
                        
                        div.innerText = "> " + msg;
                        consoleEl.appendChild(div);
                        consoleEl.scrollTop = consoleEl.scrollHeight;
                    }

                    // Highlight line helper
                    function highlightLineMiner(id, duration=400) {
                        const line = document.getElementById(id);
                        if(!line) return;
                        
                        // Clear active
                        document.querySelectorAll('[id^="line-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white');
                            el.classList.add('border-transparent');
                        });
                        
                        line.classList.remove('border-transparent');
                        line.classList.add('bg-white/10', 'border-white');
                        
                        if(duration > 0) {
                            setTimeout(() => {
                                line.classList.remove('bg-white/10', 'border-white');
                                line.classList.add('border-transparent');
                            }, duration);
                        }
                    }

                    function createSparks() {
                        const container = document.getElementById('sparks-container');
                        for(let i=0; i<8; i++) {
                            const spark = document.createElement('div');
                            spark.className = 'spark';
                            spark.style.left = '50%';
                            spark.style.top = '50%';
                            // Random direction
                            const angle = Math.random() * Math.PI * 2;
                            const distance = 40 + Math.random() * 60;
                            spark.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
                            spark.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
                            spark.style.animation = 'flyOut 0.5s ease-out forwards';
                            container.appendChild(spark);
                            setTimeout(() => spark.remove(), 500);
                        }
                    }

                    function mineRock() {
                        if (isMining) return;
                        if (minerEnergy <= 0) {
                            highlightLineMiner('line-while', 600);
                            logMinerConsole(\`enquanto(\${minerEnergy} > 0) -> FALSO\`, 'eval');
                            setTimeout(() => {
                                highlightLineMiner('line-finish', 0); // stays active
                                document.getElementById('btn-mine').classList.add('opacity-50', 'cursor-not-allowed', 'grayscale');
                                document.getElementById('btn-mine').innerText = "Sem Energia";
                                logMinerConsole("O laço NÃO EXECUTOU mais. Seguiu para o resto do código.", 'error');
                                
                                // Unlock condition check
                                setTimeout(() => {
                                    showNotification('Você controlou um laço Enquanto (While)! A repetição parou perfeitamente.', 'success');
                                    markAsComplete();
                                }, 1000);
                            }, 600);
                            return;
                        }

                        isMining = true;
                        
                        // Step 1: Check While Condition
                        logMinerConsole(\`enquanto(\${minerEnergy} > 0) -> VERDADEIRO\`, 'eval');
                        highlightLineMiner('line-while', 500);
                        
                        setTimeout(() => {
                            // Step 2: Execute code block (Rock animation & Gold)
                            highlightLineMiner('line-mine', 400);
                            logMinerConsole("Executando bloco de código...", 'normal');
                            
                            const rock = document.getElementById('rock-element');
                            rock.classList.replace('rotate-12', '-rotate-12');
                            rock.style.transform = "scale(0.9)";
                            createSparks();
                            
                            goldCount += Math.floor(Math.random() * 5) + 1;
                            document.getElementById('gold-count').innerText = goldCount;
                            
                            setTimeout(() => {
                                rock.classList.replace('-rotate-12', 'rotate-12');
                                rock.style.transform = "scale(1)";
                                
                                // Step 3: Decrease Energy (Variable update!)
                                highlightLineMiner('line-decrease', 400);
                                minerEnergy -= 20;
                                
                                document.getElementById('miner-energy-text').innerText = minerEnergy + "%";
                                const bar = document.getElementById('miner-battery-bar');
                                bar.style.width = minerEnergy + "%";
                                
                                // Color logic for battery
                                if(minerEnergy <= 20) {
                                    bar.classList.replace('from-yellow-500', 'from-red-600');
                                    bar.classList.replace('to-yellow-400', 'to-red-500');
                                } else if (minerEnergy <= 60) {
                                    bar.classList.replace('from-green-500', 'from-yellow-500');
                                    bar.classList.replace('to-green-400', 'to-yellow-400');
                                }

                                document.getElementById('code-energy-calc').innerText = \`\${minerEnergy+20} - 20 (\${minerEnergy})\`;
                                logMinerConsole(\`Energia reduzida para \${minerEnergy}\`, 'action');

                                setTimeout(() => {
                                    // Step 4: End while, point back to start
                                    highlightLineMiner('line-endwhile', 300);
                                    document.getElementById('code-energy-val').innerText = minerEnergy; // Prep next check
                                    
                                    setTimeout(() => {
                                        isMining = false;
                                        // Auto-fire click if 0 to show the abort naturally
                                        if (minerEnergy <= 0) {
                                            setTimeout(() => { mineRock() }, 500);
                                        }
                                    }, 400);
                                }, 600);
                            }, 200);
                        }, 700);
                    }
                    
                    function resetMiner() {
                        minerEnergy = 100;
                        goldCount = 0;
                        isMining = false;
                        document.getElementById('miner-energy-text').innerText = "100%";
                        document.getElementById('gold-count').innerText = "0";
                        const bar = document.getElementById('miner-battery-bar');
                        bar.style.width = "100%";
                        bar.className = "bg-gradient-to-r from-green-500 to-green-400 h-full rounded-full transition-all duration-300";
                        
                        document.getElementById('code-energy-val').innerText = "100";
                        document.getElementById('code-energy-calc').innerText = "100 - 20";
                        
                        const btn = document.getElementById('btn-mine');
                        btn.classList.remove('opacity-50', 'cursor-not-allowed', 'grayscale');
                        btn.innerHTML = '<i class="fas fa-hammer mr-2"></i> Minerar (-20 Energia)';
                        
                        document.querySelectorAll('[id^="line-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white');
                            el.classList.add('border-transparent');
                        });
                        
                        document.getElementById('miner-console').innerHTML = '<div class="text-gray-500 mb-1">>> Simulador Reiniciado...</div><div class="text-green-400">> Bateria recarregada em 100%.</div>';
                    }
                </script>
            `,
        },
        {
            id: 402,
            title: "Aula 17: Estrutura Repita/Até",
            duration: "60 min",
            objectives: ["Do-While", "Menus de repetição", "Validação de entrada"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Estrutura Repita/Até (Do-While)</h2>
                    <p class="text-lg text-gray-300">
                        O laço <strong>REPITA</strong> é parecido com o Enquanto, mas a principal diferença é que ele verifica a condição apenas no <strong>final</strong> do bloco.
                        Isso garante que o código seja executado <strong>pelo menos uma vez!</strong>
                    </p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6">
                            <h3 class="font-bold mb-4 text-orange-400"><i class="fas fa-undo-alt mr-2"></i>Como Funciona</h3>
                            <p class="text-sm mb-4 text-gray-300">Sabe quando um sistema pede a sua senha? O menu de digitar a senha <em>precisa</em> aparecer pelo menos a primeira vez para você digitar. Se errar, ele repete.</p>
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">var</span> senha: <span class="syntax-keyword">literal</span><br>
                                <span class="syntax-keyword">repita</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">escreva</span>("Digite a senha:")<br>
                                &nbsp;&nbsp;<span class="syntax-keyword">leia</span>(senha)<br>
                                <span class="syntax-keyword">ate</span> (senha == "1234")<br>
                                <span class="syntax-keyword">escreva</span>("Cofre Aberto!")
                            </div>
                        </div>
                        <div class="p-6 rounded-xl flex flex-col justify-center items-center text-center bg-orange-500/10 border border-orange-500/30">
                            <i class="fas fa-check-double text-5xl text-orange-400 mb-4 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]"></i>
                            <h3 class="font-bold text-orange-400 mb-2">A Garantia da Primeira Volta</h3>
                            <p class="text-sm text-gray-300">
                                Mesmo se a condição já for verdadeira (você já souber a senha), o bloco <code>repita</code> será executado. Ele não pergunta "Posso entrar?", ele entra, faz, e só depois pergunta "Devo voltar?".
                            </p>
                        </div>
                    </div>

                    <!-- Interactive Lab: Cofre de Senha -->
                    <div class="lab-box mt-8 border-orange-500/50 relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-orange-900/20 to-transparent pointer-events-none"></div>
                        <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                            
                            <!-- Left: The Safe -->
                            <div class="flex-1 w-full bg-[#111] rounded-2xl border-4 border-gray-800 p-8 flex flex-col items-center shadow-2xl relative">
                                <div class="absolute top-2 left-2 flex gap-1">
                                    <div class="w-2 h-2 rounded-full bg-gray-600"></div>
                                    <div class="w-2 h-2 rounded-full bg-gray-600"></div>
                                </div>
                                <div class="absolute top-2 right-2 flex gap-1">
                                    <div class="w-2 h-2 rounded-full bg-gray-600"></div>
                                    <div class="w-2 h-2 rounded-full bg-gray-600"></div>
                                </div>
                                
                                <h3 class="text-xl font-bold mb-6 text-gray-300 font-mono tracking-widest uppercase">Segurança Máxima</h3>
                                
                                <!-- The Digital Safe Display -->
                                <div class="bg-black border-2 border-gray-700 w-full max-w-sm rounded p-4 mb-6 shadow-inner font-mono relative overflow-hidden">
                                    <!-- Scanline effect -->
                                    <div class="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10 opacity-50"></div>
                                    
                                    <div id="safe-display-text" class="text-green-500 font-bold text-center text-lg mb-2 z-20 relative animate-pulse">
                                        INSIRA A SENHA
                                    </div>
                                    <div class="flex gap-2 justify-center">
                                        <input type="password" id="safe-input" class="bg-gray-900 border border-green-500/50 text-green-500 text-center text-xl font-bold rounded w-32 py-2 focus:outline-none focus:border-green-400 focus:shadow-[0_0_10px_rgba(34,197,94,0.5)] z-20 relative tracking-[0.3em]" placeholder="****" maxlength="4" disabled>
                                        <button id="btn-submit-safe" onclick="trySafePassword()" class="bg-gray-800 hover:bg-gray-700 text-green-500 border border-green-500/50 px-4 rounded font-bold z-20 relative transition" disabled>
                                            <i class="fas fa-sign-in-alt"></i>
                                        </button>
                                    </div>
                                </div>

                                <!-- The Safe Handle and Lock -->
                                <div class="relative w-32 h-32 flex items-center justify-center">
                                    <div id="safe-handle" class="w-24 h-24 rounded-full border-8 border-gray-600 flex items-center justify-center transition-transform duration-1000 bg-gray-800 shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] cursor-not-allowed">
                                        <div class="w-16 h-4 bg-gray-500 absolute rotate-0"></div>
                                        <div class="w-16 h-4 bg-gray-500 absolute rotate-90"></div>
                                        <div class="w-8 h-8 rounded-full bg-gray-400 absolute z-10 shadow-lg"></div>
                                    </div>
                                    <!-- Open state background -->
                                    <div id="safe-door-open" class="absolute inset-0 bg-yellow-400/20 rounded-full blur-xl opacity-0 transition-opacity duration-1000 pointer-events-none scale-150"></div>
                                </div>
                                
                                <!-- Password Hint -->
                                <div class="mt-6 text-[10px] text-gray-500 font-mono text-center border border-gray-700 p-2 rounded bg-black">
                                    DICA_DO_ADMIN: "A senha de fábrica é 1234."<br>
                                    Tente errar primeiro para ver o laço REPITA funcionando!
                                </div>
                            </div>

                            <!-- Right: The Code Execution -->
                            <div class="flex-1 w-full flex flex-col gap-4">
                                <div class="flex justify-between items-center mb-1">
                                    <span class="text-xs font-bold text-gray-400 uppercase tracking-widest"><i class="fas fa-cogs mr-2 text-orange-400"></i>Depurador (Debugger)</span>
                                    <button id="btn-start-safe" onclick="startSafeLoop()" class="btn-primary px-4 py-1.5 text-xs rounded shadow-lg shadow-orange-500/20">Iniciar Laço REPITA</button>
                                </div>
                                
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col relative w-full h-[220px]">
                                    <!-- Overlay to prevent interaction before started -->
                                    <div id="safe-code-overlay" class="absolute inset-0 bg-black/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                                        <span class="text-gray-400 font-bold bg-gray-900 border border-gray-700 px-3 py-1 rounded">Aguardando Início...</span>
                                    </div>
                                    
                                    <div class="p-4 space-y-1 z-0 absolute w-full left-0 top-0">
                                        <div id="line-r-start" class="transition-colors px-2 py-0.5 rounded text-orange-400 font-bold border-l-2 border-transparent">
                                            repita
                                        </div>
                                        <div id="line-r-prompt" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            escreva("Digite a senha:")
                                        </div>
                                        <div id="line-r-read" class="transition-colors px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent">
                                            leia(<span id="code-pwd-input" class="text-white">"..."</span>)
                                        </div>
                                        <div id="line-r-until" class="transition-colors px-2 py-0.5 rounded text-orange-400 font-bold border-l-2 border-transparent flex gap-2">
                                            ate ( <span id="code-pwd-val" class="text-white">"..."</span> == "1234" )
                                            <span id="code-pwd-res" class="text-xs bg-gray-800 px-1 rounded text-gray-500 border border-gray-700 opacity-0 transition-opacity">?</span>
                                        </div>
                                        <div class="h-2"></div>
                                        <div id="line-r-finish" class="transition-colors px-2 py-0.5 rounded text-green-400 font-bold border-l-2 border-transparent">
                                            escreva("Cofre Aberto!")
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-black rounded-lg border border-gray-700 p-3 h-28 overflow-y-auto font-mono text-xs flex flex-col" id="safe-console">
                                    <div class="text-gray-500">> Sistema de Segurança Carregado.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    let safeLoopRunning = false;
                    let safeTries = 0;

                    function logSafeConsole(msg, type='normal') {
                        const consoleEl = document.getElementById('safe-console');
                        const div = document.createElement('div');
                        if(type === 'normal') div.className = 'text-gray-300';
                        else if(type === 'action') div.className = 'text-green-400';
                        else if(type === 'error') div.className = 'text-red-400 font-bold';
                        else if(type === 'eval') div.className = 'text-orange-400';
                        
                        div.innerText = "> " + msg;
                        consoleEl.appendChild(div);
                        consoleEl.scrollTop = consoleEl.scrollHeight;
                    }

                    // Highlight line helper
                    function highlightLineSafe(id, duration=400) {
                        const line = document.getElementById(id);
                        if(!line) return;
                        
                        // Clear active
                        document.querySelectorAll('[id^="line-r-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white');
                            el.classList.add('border-transparent');
                        });
                        
                        line.classList.remove('border-transparent');
                        line.classList.add('bg-white/10', 'border-white');
                        
                        if(duration > 0) {
                            setTimeout(() => {
                                line.classList.remove('bg-white/10', 'border-white');
                                line.classList.add('border-transparent');
                            }, duration);
                        }
                    }

                    function startSafeLoop() {
                        if (safeLoopRunning) return;
                        safeLoopRunning = true;
                        
                        document.getElementById('safe-code-overlay').classList.add('hidden');
                        document.getElementById('btn-start-safe').classList.add('hidden');
                        
                        // Reset items if restarting
                        const input = document.getElementById('safe-input');
                        const btn = document.getElementById('btn-submit-safe');
                        input.value = '';
                        input.disabled = true;
                        btn.disabled = true;
                        document.getElementById('safe-display-text').innerText = "INSIRA A SENHA";
                        document.getElementById('safe-display-text').className = "text-green-500 font-bold text-center text-lg mb-2 z-20 relative animate-pulse";
                        
                        document.getElementById('safe-handle').style.transform = "rotate(0deg)";
                        document.getElementById('safe-door-open').classList.replace('opacity-100', 'opacity-0');
                        
                        logSafeConsole("Iniciando Laço REPITA...", 'eval');
                        
                        executeSafeLoopStep();
                    }
                    
                    function executeSafeLoopStep() {
                        // 1. repita
                        highlightLineSafe('line-r-start', 500);
                        
                        setTimeout(() => {
                            // 2. escreva("Digite a senha:")
                            highlightLineSafe('line-r-prompt', 400);
                            logSafeConsole("Digite a senha:", 'normal');
                            document.getElementById('safe-display-text').innerText = "INSIRA A SENHA";
                            document.getElementById('safe-display-text').classList.replace('text-red-500', 'text-green-500');
                            
                            setTimeout(() => {
                                // 3. leia(senha) -> Wait for user input
                                highlightLineSafe('line-r-read', 0); // Stays active waiting
                                document.getElementById('code-pwd-input').innerText = "\"...\"";
                                document.getElementById('code-pwd-input').classList.add('animate-pulse');
                                
                                const input = document.getElementById('safe-input');
                                const btnSubmit = document.getElementById('btn-submit-safe');
                                input.disabled = false;
                                btnSubmit.disabled = false;
                                input.focus();
                                
                            }, 500);
                        }, 600);
                    }

                    function trySafePassword() {
                        const input = document.getElementById('safe-input');
                        const btnSubmit = document.getElementById('btn-submit-safe');
                        const pwd = input.value;
                        
                        if(pwd === '') return;
                        
                        safeTries++;
                        
                        input.disabled = true;
                        btnSubmit.disabled = true;
                        document.getElementById('code-pwd-input').classList.remove('animate-pulse');
                        document.getElementById('code-pwd-input').innerText = \`"\${pwd}"\`;
                        document.getElementById('code-pwd-val').innerText = \`"\${pwd}"\`;
                        
                        logSafeConsole(\`Usuário digitou: \${pwd}\`, 'action');
                        
                        setTimeout(() => {
                            // 4. ate (senha == "1234")
                            highlightLineSafe('line-r-until', 800);
                            
                            const resBadge = document.getElementById('code-pwd-res');
                            resBadge.classList.replace('opacity-0', 'opacity-100');
                            
                            if (pwd === "1234") {
                                // SUCCESS (Condition Matched, loop ends!)
                                resBadge.innerText = "VERDADEIRO";
                                resBadge.className = "text-xs bg-green-900/50 px-1 rounded text-green-400 font-bold border border-green-500/50 opacity-100 transition-opacity ml-2";
                                logSafeConsole(\`ate ("\${pwd}" == "1234") -> VERDADEIRO (Sai do laço)\`, 'eval');
                                
                                setTimeout(() => {
                                    highlightLineSafe('line-r-finish', 0); // Stays active
                                    logSafeConsole("Cofre Aberto!", 'action');
                                    
                                    document.getElementById('safe-display-text').innerText = "ACESSO LIBERADO";
                                    document.getElementById('safe-display-text').className = "text-white font-bold text-center text-lg mb-2 z-20 relative animate-pulse shadow-[0_0_10px_white]";
                                    
                                    // Animate handle
                                    document.getElementById('safe-handle').style.transform = "rotate(-90deg)";
                                    setTimeout(() => {
                                        document.getElementById('safe-door-open').classList.replace('opacity-0', 'opacity-100');
                                    }, 800);
                                    
                                    setTimeout(() => {
                                        let msg = "Fantástico! Você usou a estrutura Repita/Até (Do-While).";
                                        if (safeTries === 1) msg += " Acertou de primeira!";
                                        else msg += \` Você viu o laço repetir \${safeTries} vezes.\`;
                                        
                                        showNotification(msg, 'success');
                                        markAsComplete();
                                        
                                        // Reset button appearance for replayability
                                        const startBtn = document.getElementById('btn-start-safe');
                                        startBtn.classList.remove('hidden');
                                        startBtn.innerText = "Reiniciar Cofre";
                                        safeLoopRunning = false;
                                        safeTries = 0;
                                        
                                    }, 1500);

                                }, 1000);

                            } else {
                                // FAIL (Condition False, loop repeats!)
                                resBadge.innerText = "FALSO (Volta ao inicio)";
                                resBadge.className = "text-xs bg-red-900/50 px-1 rounded text-red-400 font-bold border border-red-500/50 opacity-100 transition-opacity ml-2";
                                logSafeConsole(\`ate ("\${pwd}" == "1234") -> FALSO (Repete!)\`, 'error');
                                
                                document.getElementById('safe-display-text').innerText = "SENHA INCORRETA";
                                document.getElementById('safe-display-text').className = "text-red-500 font-bold text-center text-lg mb-2 z-20 relative";
                                input.value = '';
                                
                                // Shake the safe
                                const safeBody = document.querySelector('.bg-\\[\\#111\\]');
                                safeBody.classList.add('animate-[shake_0.5s_ease-in-out]');
                                setTimeout(() => safeBody.classList.remove('animate-[shake_0.5s_ease-in-out]'), 500);
                                
                                setTimeout(() => {
                                    resBadge.classList.replace('opacity-100', 'opacity-0'); // Hide badge
                                    executeSafeLoopStep(); // Loop back
                                }, 1500);
                            }
                        }, 600);
                    }
                    
                    // Allow Enter key to submit password
                    document.addEventListener('keydown', function(event) {
                        const inputVal = document.getElementById('safe-input');
                        if (event.key === "Enter" && document.activeElement === inputVal && !inputVal.disabled) {
                            trySafePassword();
                        }
                    });
                </script>
                
                <style>
                    @keyframes shake {
                        0%, 100% { transform: translateX(0); }
                        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                        20%, 40%, 60%, 80% { transform: translateX(5px); }
                    }
                </style>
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
                    <p class="text-lg text-gray-300">
                        O laço <strong>PARA</strong> é a ferramenta perfeita quando você sabe exatamente <strong>quantas vezes</strong> deseja repetir um bloco de código. 
                        Ele gerencia a variável de controle, o limite e o incremento tudo na mesma linha!
                    </p>
                    
                    <div class="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl mb-6">
                        <div class="flex justify-between text-base font-mono text-center px-8">
                            <div class="text-green-400 font-bold">1. Início</div>
                            <div class="text-blue-400 font-bold">2. Fim</div>
                            <div class="text-purple-400 font-bold">3. Passo</div>
                        </div>
                        <div class="text-center text-xl font-bold mt-2 bg-black/50 p-3 rounded border border-gray-700">
                             <span class="syntax-keyword">para</span> contador <span class="syntax-keyword">de</span> <span class="text-green-400">1</span> <span class="syntax-keyword">ate</span> <span class="text-blue-400">5</span> <span class="syntax-keyword">passo</span> <span class="text-purple-400">1</span> <span class="syntax-keyword">faca</span>
                        </div>
                    </div>

                    <!-- Interactive Lab: Esteira de Fábrica -->
                    <div class="lab-box mt-8 border-purple-500/50 relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/20 pointer-events-none"></div>
                        <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                            
                            <!-- Left: The Factory -->
                            <div class="flex-1 w-full bg-[#1a1a2e] rounded-xl border border-gray-700 p-6 flex flex-col items-center shadow-inner relative overflow-hidden">
                                <h3 class="text-xl font-bold mb-4 text-purple-400"><i class="fas fa-industry mr-2"></i>Fábrica de Caixas</h3>
                                <p class="text-xs text-gray-400 mb-6 text-center">Configure o laço para produzir lotes de caixas na esteira.</p>
                                
                                <div class="flex gap-4 mb-6 z-10">
                                    <div class="flex flex-col items-center">
                                        <label class="text-[10px] text-green-400 uppercase tracking-wider mb-1">INÍCIO</label>
                                        <input type="number" id="for-start" value="1" min="1" max="10" class="w-16 bg-black border border-green-500/50 text-green-400 text-center rounded font-mono p-1">
                                    </div>
                                    <div class="flex flex-col items-center">
                                        <label class="text-[10px] text-blue-400 uppercase tracking-wider mb-1">FIM</label>
                                        <input type="number" id="for-end" value="5" min="1" max="10" class="w-16 bg-black border border-blue-500/50 text-blue-400 text-center rounded font-mono p-1">
                                    </div>
                                    <div class="flex flex-col items-center">
                                        <label class="text-[10px] text-purple-400 uppercase tracking-wider mb-1">PASSO</label>
                                        <select id="for-step" class="w-16 bg-black border border-purple-500/50 text-purple-400 text-center rounded font-mono p-1">
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <button id="btn-start-factory" onclick="startFactoryLoop()" class="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-8 rounded uppercase tracking-wider transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(147,51,234,0.4)] z-10 mb-8">
                                    <i class="fas fa-play mr-2"></i> Ligar Máquina
                                </button>

                                <!-- The Conveyor Belt Visual -->
                                <div class="w-full relative h-32 flex items-center justify-center">
                                    <!-- Belt Background -->
                                    <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-gray-700 rounded-lg border-y-4 border-gray-600 overflow-hidden">
                                        <div id="conveyor-stripes" class="w-[200%] h-full flex">
                                            <!-- CSS background pattern -->
                                            <div class="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.3)_10px,rgba(0,0,0,0.3)_20px)]"></div>
                                        </div>
                                    </div>
                                    
                                    <!-- Boxes Container -->
                                    <div id="boxes-container" class="absolute inset-x-0 h-16 flex items-end justify-start pl-4 gap-2 z-10 overflow-hidden">
                                        <!-- Boxes injected here by JS -->
                                    </div>

                                    <!-- The Factory Machine (Spawn point) -->
                                    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-24 bg-gray-800 border-r-4 border-purple-500/50 rounded-r-xl z-20 flex items-center justify-center shadow-lg">
                                        <i class="fas fa-cog text-gray-500 text-3xl" id="factory-gear"></i>
                                    </div>
                                </div>
                                
                                <div class="mt-4 flex gap-4 text-sm font-mono z-10">
                                    <div class="px-3 py-1 bg-black rounded border border-purple-500/30 text-purple-400">
                                        Produzidas: <span id="box-count" class="font-bold text-white">0</span> <i class="fas fa-box text-xs ml-1"></i>
                                    </div>
                                </div>
                            </div>

                            <!-- Right: The Code Execution -->
                            <div class="flex-1 w-full flex flex-col gap-4">
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col h-full">
                                    <div class="bg-gray-900 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
                                        <span class="text-xs text-gray-400">fabrica.alg</span>
                                    </div>
                                    <div class="p-4 space-y-1 relative">
                                        <div id="line-f-var" class="transition-colors px-2 py-0.5 rounded text-gray-400">
                                            var c: inteiro
                                        </div>
                                        <div class="h-2"></div>
                                        <div id="line-f-for" class="transition-colors px-2 py-0.5 rounded text-purple-400 border-l-2 border-transparent relative">
                                            para <span class="bg-gray-800 text-white px-1 rounded mx-1 relative"><span id="anim-c" class="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-yellow-400 font-bold opacity-0 transition-all duration-300"></span>c <span id="code-c-val" class="text-green-400 text-xs shadow-inner bg-black px-1 rounded ml-1">?</span></span> de <span id="code-start" class="text-green-400">1</span> ate <span id="code-end" class="text-blue-400">5</span> passo <span id="code-step" class="text-purple-400">1</span> faca
                                        </div>
                                        <div id="line-f-do" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            escreva("Produzindo caixa " + c)
                                        </div>
                                        <div id="line-f-endfor" class="transition-colors px-2 py-0.5 rounded text-purple-400/70 border-l-2 border-transparent">
                                            fimpara
                                        </div>
                                        <div class="h-2"></div>
                                        <div id="line-f-finish" class="transition-colors px-2 py-0.5 rounded text-gray-400 border-l-2 border-transparent">
                                            escreva("Lote concluído!")
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-black rounded-lg border border-gray-700 p-3 h-32 overflow-y-auto font-mono text-xs flex flex-col" id="factory-console">
                                    <div class="text-gray-500">> Máquina pronta.</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <style>
                    @keyframes moveBelt {
                        from { transform: translateX(0); }
                        to { transform: translateX(-50%); }
                    }
                    .belt-animated {
                        animation: moveBelt 2s linear infinite;
                    }
                    @keyframes popInBox {
                        0% { transform: scale(0) translateX(-20px); opacity: 0; }
                        50% { transform: scale(1.1) translateX(0); }
                        100% { transform: scale(1) translateX(0); opacity: 1; }
                    }
                    .box-item {
                        animation: popInBox 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    }
                </style>

                <script>
                    let factoryRunning = false;
                    let fStart = 1, fEnd = 5, fStep = 1;

                    function logFactoryConsole(msg, type='normal') {
                        const consoleEl = document.getElementById('factory-console');
                        const div = document.createElement('div');
                        if(type === 'normal') div.className = 'text-gray-300';
                        else if(type === 'action') div.className = 'text-yellow-400';
                        else if(type === 'eval') div.className = 'text-purple-300 font-bold';
                        
                        div.innerText = "> " + msg;
                        consoleEl.appendChild(div);
                        consoleEl.scrollTop = consoleEl.scrollHeight;
                    }

                    function highlightLineFactory(id, duration=400) {
                        const line = document.getElementById(id);
                        if(!line) return;
                        
                        document.querySelectorAll('[id^="line-f-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white', 'font-bold');
                            el.classList.add('border-transparent');
                        });
                        
                        line.classList.remove('border-transparent');
                        line.classList.add('bg-white/10', 'border-white', 'font-bold');
                        
                        if(duration > 0) {
                            setTimeout(() => {
                                line.classList.remove('bg-white/10', 'border-white', 'font-bold');
                                line.classList.add('border-transparent');
                            }, duration);
                        }
                    }

                    function updateCodeParams() {
                        if(factoryRunning) return;
                        fStart = parseInt(document.getElementById('for-start').value) || 1;
                        fEnd = parseInt(document.getElementById('for-end').value) || 5;
                        fStep = parseInt(document.getElementById('for-step').value) || 1;
                        
                        document.getElementById('code-start').innerText = fStart;
                        document.getElementById('code-end').innerText = fEnd;
                        document.getElementById('code-step').innerText = fStep;
                        document.getElementById('code-c-val').innerText = "?";
                    }

                    // Attach events to inputs
                    document.getElementById('for-start').addEventListener('input', updateCodeParams);
                    document.getElementById('for-end').addEventListener('input', updateCodeParams);
                    document.getElementById('for-step').addEventListener('change', updateCodeParams);

                    async function startFactoryLoop() {
                        if (factoryRunning) return;
                        
                        // Validate
                        fStart = parseInt(document.getElementById('for-start').value);
                        fEnd = parseInt(document.getElementById('for-end').value);
                        fStep = parseInt(document.getElementById('for-step').value);
                        
                        if (fStart > fEnd) {
                            logFactoryConsole("Erro: Início maior que Fim (Laço impossível nesta configuração).", 'normal');
                            return;
                        }

                        factoryRunning = true;
                        document.getElementById('btn-start-factory').disabled = true;
                        document.getElementById('btn-start-factory').classList.add('opacity-50', 'cursor-not-allowed');
                        document.getElementById('for-start').disabled = true;
                        document.getElementById('for-end').disabled = true;
                        document.getElementById('for-step').disabled = true;
                        
                        // Clear previous boxes
                        document.getElementById('boxes-container').innerHTML = '';
                        document.getElementById('box-count').innerText = "0";
                        document.getElementById('factory-console').innerHTML = '';
                        logFactoryConsole(\`Iniciando lote: de \${fStart} até \${fEnd} passo \${fStep}\`, 'eval');
                        
                        // Start animations
                        document.getElementById('conveyor-stripes').classList.add('belt-animated');
                        document.getElementById('factory-gear').classList.add('fa-spin');
                        
                        let totalBoxes = 0;

                        // Async loop to simulate execution delay
                        for (let c = fStart; c <= fEnd; c += fStep) {
                            // Highlight "para" line
                            highlightLineFactory('line-f-for', 0);
                            
                            // Visual variable update
                            const cVal = document.getElementById('code-c-val');
                            cVal.innerText = c;
                            cVal.classList.replace('text-green-400', 'text-yellow-400');
                            
                            const animC = document.getElementById('anim-c');
                            animC.innerText = \`c=\${c}\`;
                            animC.style.opacity = '1';
                            animC.style.transform = 'translate(-50%, -10px)';
                            
                            await new Promise(r => setTimeout(r, 600));
                            
                            cVal.classList.replace('text-yellow-400', 'text-green-400');
                            animC.style.opacity = '0';
                            animC.style.transform = 'translate(-50%, 0)';
                            
                            // Execute body
                            highlightLineFactory('line-f-do', 400);
                            logFactoryConsole(\`Produzindo caixa \${c}\`, 'normal');
                            
                            // Spawn box visually
                            const box = document.createElement('div');
                            box.className = "w-12 h-12 bg-yellow-600 border-2 border-yellow-800 rounded flex flex-col items-center justify-center shadow-md relative group box-item flex-shrink-0 z-10 mx-1";
                            box.innerHTML = \`
                                <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] mix-blend-overlay"></div>
                                <span class="font-bold text-yellow-900 text-lg relative z-10">\${c}</span>
                            \`;
                            document.getElementById('boxes-container').appendChild(box);
                            
                            totalBoxes++;
                            document.getElementById('box-count').innerText = totalBoxes;
                            
                            // Let the box slide on the belt CSS logic (flex handles it)
                            const boxesCont = document.getElementById('boxes-container');
                            boxesCont.scrollLeft = boxesCont.scrollWidth;

                            await new Promise(r => setTimeout(r, 600));
                            
                            // End logic, loop back
                            highlightLineFactory('line-f-endfor', 300);
                            await new Promise(r => setTimeout(r, 400));
                        }

                        // Loop Finished
                        highlightLineFactory('line-f-for', 400);
                        logFactoryConsole(\`Fim do laço (próximo passo passaria de \${fEnd}).\`, 'eval');
                        
                        setTimeout(() => {
                            highlightLineFactory('line-f-finish', 0);
                            logFactoryConsole("Lote concluído com sucesso!", 'action');
                            
                            document.getElementById('conveyor-stripes').classList.remove('belt-animated');
                            document.getElementById('factory-gear').classList.remove('fa-spin');
                            
                            setTimeout(() => {
                                showNotification('Excelente! Você dominou o loop FOR (Para) controlando Início, Fim e Passo.', 'success');
                                markAsComplete();
                                
                                // Reset UI
                                document.getElementById('btn-start-factory').disabled = false;
                                document.getElementById('btn-start-factory').classList.remove('opacity-50', 'cursor-not-allowed');
                                document.getElementById('btn-start-factory').innerHTML = '<i class="fas fa-redo mr-2"></i> Produzir Novo Lote';
                                
                                document.getElementById('for-start').disabled = false;
                                document.getElementById('for-end').disabled = false;
                                document.getElementById('for-step').disabled = false;
                                factoryRunning = false;
                            }, 1000);
                        }, 500);
                    }
                    
                    // Init view
                    updateCodeParams();
                </script>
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
                    <p class="text-lg text-gray-300">
                        Dentro dos laços de repetição, frequentemente precisamos guardar informações sobre o que está acontecendo nas repetições.
                        É aqui que entram os <strong>Contadores</strong> e os <strong>Acumuladores</strong>.
                    </p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                         <div class="glass p-6 border-l-4 border-blue-500 relative overflow-hidden group">
                            <i class="fas fa-hand-pointer absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-blue-500 group-hover:scale-110 transition-transform"></i>
                            <h3 class="font-bold text-blue-400 mb-2 text-xl">Contadores (+1)</h3>
                            <p class="text-sm text-gray-300 mb-4">Servem para contar <em>quantas vezes</em> um evento aconteceu. Sempre somam um valor fixo (geralmente +1).</p>
                            <code class="block bg-black/50 p-3 rounded font-mono text-sm border border-gray-700">
                                contador &larr; contador + <span class="text-green-400 font-bold">1</span>
                            </code>
                        </div>
                        <div class="glass p-6 border-l-4 border-green-500 relative overflow-hidden group">
                            <i class="fas fa-coins absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-green-500 group-hover:scale-110 transition-transform"></i>
                            <h3 class="font-bold text-green-400 mb-2 text-xl">Acumuladores (+X)</h3>
                            <p class="text-sm text-gray-300 mb-4">Servem para somar <em>valores variáveis</em>. Como um cofrinho que guarda notas diferentes.</p>
                            <code class="block bg-black/50 p-3 rounded font-mono text-sm border border-gray-700">
                                total &larr; total + <span class="text-yellow-400 font-bold">valor_da_moeda</span>
                            </code>
                        </div>
                    </div>

                    <!-- Interactive Lab: Cofrinho -->
                    <div class="lab-box mt-8 border-pink-500/50 relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-t from-pink-900/10 to-transparent pointer-events-none"></div>
                        <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                            
                            <!-- Left: The Piggy Bank Area -->
                            <div class="flex-1 w-full bg-[#1e1e24] rounded-xl border border-gray-700 p-6 flex flex-col items-center shadow-inner relative overflow-hidden">
                                <h3 class="text-xl font-bold mb-2 text-pink-400"><i class="fas fa-piggy-bank mr-2"></i>Cofrinho Inteligente</h3>
                                <p class="text-xs text-gray-400 mb-6 text-center">Insira moedas. O sistema contará <strong>quantas</strong> moedas entraram e acumulará o <strong>valor total</strong>.</p>
                                
                                <div class="relative w-48 h-48 flex items-center justify-center mb-8 group cursor-pointer" onclick="shakePiggy()">
                                    <div id="piggy-element" class="text-8xl text-pink-500 drop-shadow-[0_10px_15px_rgba(236,72,153,0.3)] transition-transform duration-300 z-10 relative">
                                        <i class="fas fa-piggy-bank"></i>
                                    </div>
                                    <!-- Coin Slot -->
                                    <div class="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-2 bg-black rounded-full z-20 border-b border-gray-700"></div>
                                    
                                    <!-- Animated dropping coins container -->
                                    <div id="coin-drop-zone" class="absolute inset-x-0 -top-12 bottom-1/2 overflow-hidden pointer-events-none z-30"></div>
                                </div>

                                <div class="flex gap-4">
                                    <button onclick="insertCoin(1)" class="w-14 h-14 rounded-full bg-yellow-600 border-4 border-yellow-700 flex items-center justify-center text-white font-bold hover:scale-110 active:scale-95 transition shadow-lg relative group">
                                        R$1
                                        <span class="absolute -bottom-6 text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">Inserir 1 Real</span>
                                    </button>
                                    <button onclick="insertCoin(2)" class="w-14 h-14 rounded-full bg-gray-400 border-4 border-gray-500 flex items-center justify-center text-black font-bold hover:scale-110 active:scale-95 transition shadow-lg relative group">
                                        R$2
                                        <span class="absolute -bottom-6 text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">Inserir 2 Reais</span>
                                    </button>
                                    <button onclick="insertCoin(5)" class="w-14 h-14 rounded-full bg-yellow-500 border-4 border-yellow-600 flex items-center justify-center text-black font-bold hover:scale-110 active:scale-95 transition shadow-lg relative group">
                                        R$5
                                        <span class="absolute -bottom-6 text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">Inserir 5 Reais</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Right: The Code Execution & Variables -->
                            <div class="flex-1 w-full flex flex-col gap-4">
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col h-full">
                                    <div class="bg-gray-900 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
                                        <span class="text-xs text-gray-400">deposito.alg</span>
                                    </div>
                                    <div class="p-4 space-y-1">
                                        <div class="text-gray-500 mb-2">// Executado ao inserir moeda:</div>
                                        <div id="line-p-read" class="transition-colors px-2 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            leia(valor_moeda) <span id="code-coin-val" class="ml-2 text-xs bg-gray-800 px-1 rounded text-white opacity-0 transition-opacity"></span>
                                        </div>
                                        <div class="h-2"></div>
                                        
                                        <div class="text-blue-400/50 text-xs mt-2 uppercase tracking-wider font-bold">O Contador (+1)</div>
                                        <div id="line-p-count" class="transition-colors px-2 py-0.5 rounded text-blue-300 border-l-2 border-transparent flex gap-2">
                                            qtd_moedas &larr; qtd_moedas + 1 
                                            <span id="code-count-calc" class="text-xs bg-blue-900/50 border border-blue-500/30 px-1 rounded text-blue-200 opacity-0 transition-opacity whitespace-nowrap"></span>
                                        </div>
                                        
                                        <div class="text-green-400/50 text-xs mt-3 uppercase tracking-wider font-bold">O Acumulador (+X)</div>
                                        <div id="line-p-accum" class="transition-colors px-2 py-0.5 rounded text-green-300 border-l-2 border-transparent flex gap-2">
                                            total_dinheiro &larr; total_dinheiro + valor_moeda
                                            <span id="code-accum-calc" class="text-xs bg-green-900/50 border border-green-500/30 px-1 rounded text-green-200 opacity-0 transition-opacity whitespace-nowrap"></span>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Dashboards -->
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="bg-blue-950/40 border border-blue-500/50 rounded-lg p-3 flex flex-col items-center justify-center text-center">
                                        <div class="text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-1">Contador</div>
                                        <div class="text-3xl font-black text-white" id="dash-count">0</div>
                                        <div class="text-xs text-blue-300">Moedas Inseridas</div>
                                    </div>
                                    <div class="bg-green-950/40 border border-green-500/50 rounded-lg p-3 flex flex-col items-center justify-center text-center">
                                        <div class="text-[10px] text-green-400 font-bold uppercase tracking-widest mb-1">Acumulador</div>
                                        <div class="text-3xl font-black text-white" id="dash-accum">R$ 0</div>
                                        <div class="text-xs text-green-300">Valor Total</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <style>
                    @keyframes dropCoinAnim {
                        0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
                        50% { transform: translateY(20px) rotate(180deg); }
                        100% { transform: translateY(60px) rotate(360deg); opacity: 0; }
                    }
                    .drop-coin {
                        animation: dropCoinAnim 0.5s cubic-bezier(0.55, 0.085, 0.68, 0.53) forwards;
                    }
                    @keyframes jiggle {
                        0% { transform: scale(1); }
                        25% { transform: scale(1.1) rotate(-5deg); filter: brightness(1.2); }
                        50% { transform: scale(1.1) rotate(5deg); }
                        75% { transform: scale(1.1) rotate(-5deg); }
                        100% { transform: scale(1); filter: brightness(1); }
                    }
                    .jiggling {
                        animation: jiggle 0.4s ease-in-out;
                    }
                </style>                

                <script>
                    let pCount = 0;
                    let pAccum = 0;
                    let isInserting = false;

                    function highlightLinePiggy(id, duration=400) {
                        const line = document.getElementById(id);
                        if(!line) return;
                        
                        document.querySelectorAll('[id^="line-p-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white');
                            el.classList.add('border-transparent');
                        });
                        
                        line.classList.remove('border-transparent');
                        line.classList.add('bg-white/10', 'border-white');
                        
                        if(duration > 0) {
                            setTimeout(() => {
                                line.classList.remove('bg-white/10', 'border-white');
                                line.classList.add('border-transparent');
                            }, duration);
                        }
                    }

                    function shakePiggy() {
                        const piggy = document.getElementById('piggy-element');
                        piggy.classList.remove('jiggling');
                        void piggy.offsetWidth; // trigger reflow
                        piggy.classList.add('jiggling');
                    }

                    function dropCoinVisual(val) {
                        const zone = document.getElementById('coin-drop-zone');
                        const coin = document.createElement('div');
                        
                        // Styles based on coin
                        let bgClass = "bg-yellow-600 border-yellow-700";
                        if(val === 2) bgClass = "bg-gray-400 border-gray-500 text-black";
                        else if(val === 5) bgClass = "bg-yellow-500 border-yellow-600 text-black";
                        
                        coin.className = \`w-10 h-10 rounded-full border-4 flex items-center justify-center font-bold text-sm absolute left-1/2 -translate-x-1/2 drop-coin shadow-lg \${bgClass}\`;
                        coin.innerText = "R$" + val;
                        
                        zone.appendChild(coin);
                        setTimeout(() => coin.remove(), 600);
                    }

                    function animateValue(id, start, end, duration, prefix="") {
                        let startTimestamp = null;
                        const step = (timestamp) => {
                            if (!startTimestamp) startTimestamp = timestamp;
                            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                            const obj = document.getElementById(id);
                            const current = Math.floor(progress * (end - start) + start);
                            obj.innerHTML = prefix + current;
                            if (progress < 1) {
                                window.requestAnimationFrame(step);
                            }
                        };
                        window.requestAnimationFrame(step);
                    }

                    function insertCoin(val) {
                        if (isInserting) return;
                        isInserting = true;
                        
                        // 1. Drop visual and sound/shake
                        dropCoinVisual(val);
                        setTimeout(shakePiggy, 300);
                        
                        // Code flow mapping
                        // A: Leia
                        highlightLinePiggy('line-p-read', 500);
                        const coinVal = document.getElementById('code-coin-val');
                        coinVal.innerText = \`[R$ \${val}]\`;
                        coinVal.classList.replace('opacity-0', 'opacity-100');
                        
                        setTimeout(() => {
                            // B: Contador
                            highlightLinePiggy('line-p-count', 500);
                            const countCalc = document.getElementById('code-count-calc');
                            countCalc.innerText = \`-> \${pCount} + 1 = \${pCount + 1}\`;
                            countCalc.classList.replace('opacity-0', 'opacity-100');
                            
                            pCount++;
                            document.getElementById('dash-count').innerText = pCount;
                            document.getElementById('dash-count').classList.add('text-blue-400');
                            
                            setTimeout(() => {
                                document.getElementById('dash-count').classList.remove('text-blue-400');
                                
                                // C: Acumulador
                                highlightLinePiggy('line-p-accum', 500);
                                const accumCalc = document.getElementById('code-accum-calc');
                                accumCalc.innerText = \`-> \${pAccum} + \${val} = \${pAccum + val}\`;
                                accumCalc.classList.replace('opacity-0', 'opacity-100');
                                
                                const oldAccum = pAccum;
                                pAccum += val;
                                animateValue('dash-accum', oldAccum, pAccum, 400, "R$ ");
                                document.getElementById('dash-accum').classList.add('text-green-400');
                                
                                setTimeout(() => {
                                    document.getElementById('dash-accum').classList.remove('text-green-400');
                                    coinVal.classList.replace('opacity-100', 'opacity-0');
                                    countCalc.classList.replace('opacity-100', 'opacity-0');
                                    accumCalc.classList.replace('opacity-100', 'opacity-0');
                                    isInserting = false;
                                    
                                    // Check if they tested enough
                                    if(pCount === 4 && document.cookie.indexOf('piggy_done') === -1) {
                                        document.cookie = "piggy_done=1;max-age=86400";
                                        setTimeout(() => {
                                            showNotification('Percebeu a diferença? O Contador soma sempre 1, o Acumulador soma os valores!', 'success');
                                            markAsComplete();
                                        }, 500);
                                    }
                                }, 500);
                            }, 600);
                        }, 600);
                    }
                </script>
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
                    <p class="text-lg text-gray-300">
                        Chegou a hora de juntar tudo o que aprendemos sobre laços de repetição!
                        Vamos usar a estrutura <strong>PARA (For)</strong> para criar um painel cibernético que calcula a tabuada de qualquer número instantaneamente.
                    </p>
                    
                    <!-- Interactive Lab: Laser Board -->
                    <div class="lab-box mt-8 border-cyan-500/50 relative overflow-hidden bg-[#0a0a12]">
                        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIi8+Cjwvc3ZnPg==')] opacity-30 z-0 pointer-events-none"></div>
                        <div class="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                            
                            <!-- Left: Display & Controls -->
                            <div class="w-full md:w-1/3 flex flex-col gap-6">
                                <div class="bg-black/80 border border-cyan-500/30 rounded-xl p-6 shadow-[0_0_20px_rgba(6,182,212,0.15)] flex flex-col items-center text-center">
                                    <h3 class="font-bold text-cyan-400 mb-2 uppercase tracking-widest text-sm"><i class="fas fa-microchip mr-2"></i>CPU Matematico</h3>
                                    
                                    <div class="my-4 w-full">
                                        <label class="block text-xs text-gray-400 mb-2">SELECIONE O NÚMERO BASE:</label>
                                        <div class="flex items-center justify-center gap-4">
                                            <button onclick="changeBase(-1)" class="w-8 h-8 rounded-full bg-cyan-900 text-cyan-400 hover:bg-cyan-700 transition"><i class="fas fa-minus"></i></button>
                                            <span id="tab-base-num" class="text-4xl font-black text-white w-16 text-center drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">7</span>
                                            <button onclick="changeBase(1)" class="w-8 h-8 rounded-full bg-cyan-900 text-cyan-400 hover:bg-cyan-700 transition"><i class="fas fa-plus"></i></button>
                                        </div>
                                    </div>

                                    <button id="btn-fire-laser" onclick="fireLasers()" class="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-black py-3 rounded uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.4)] relative overflow-hidden group">
                                        <span class="relative z-10"><i class="fas fa-bolt mr-2"></i>Gerar Tabuada</span>
                                        <div class="absolute inset-0 h-full w-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
                                    </button>
                                </div>
                                
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col pt-2">
                                    <div class="px-4 pb-2 border-b border-gray-700">
                                        <span class="text-xs text-gray-400">tabuada.alg</span>
                                    </div>
                                    <div class="p-4 space-y-1 relative h-[140px]">
                                        <div id="line-t-for" class="px-2 py-0.5 rounded text-purple-400">
                                            para <span id="code-i" class="text-yellow-400 transition-colors">i</span> de 1 ate 10 faca
                                        </div>
                                        <div id="line-t-calc" class="px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent relative">
                                            res &larr; <span id="code-base">7</span> * <span id="code-i-val">i</span>
                                            <span id="anim-calc" class="absolute -right-6 text-green-400 font-bold opacity-0 transition-opacity whitespace-nowrap"></span>
                                        </div>
                                        <div id="line-t-print" class="px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            escreva(<span id="code-base2">7</span>, " x ", <span id="code-i-val2">i</span>, " = ", <span id="code-res">res</span>)
                                        </div>
                                        <div id="line-t-end" class="px-2 py-0.5 rounded text-purple-400/70">
                                            fimpara
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Right: The Neon Board -->
                            <div class="w-full md:w-2/3 flex flex-col h-full bg-black/40 border border-cyan-500/20 rounded-xl p-4 shadow-inner relative">
                                <h3 class="text-xs font-bold text-gray-500 tracking-widest uppercase mb-4 text-center">Painel de Resultados</h3>
                                
                                <div id="laser-board" class="grid grid-cols-2 gap-3 pb-2 h-full min-h-[300px] content-start">
                                    <!-- Results injected here -->
                                </div>
                                
                                <!-- Laser beam elements -->
                                <div id="laser-beam" class="absolute top-0 right-0 w-2 h-full bg-cyan-400 shadow-[0_0_20px_#22d3ee,0_0_40px_#22d3ee] scale-y-0 origin-top transition-transform duration-300 z-20"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <style>
                    @keyframes shimmer {
                        100% { transform: translateX(100%); }
                    }
                    @keyframes glowTextIn {
                        0% { opacity: 0; text-shadow: none; transform: translateX(-10px); }
                        50% { opacity: 1; text-shadow: 0 0 20px var(--glow-color), 0 0 30px var(--glow-color); transform: translateX(5px); }
                        100% { opacity: 1; text-shadow: 0 0 10px var(--glow-color); transform: translateX(0); }
                    }
                    .neon-row {
                        animation: glowTextIn 0.4s ease-out forwards;
                    }
                </style>

                <script>
                    let tabBase = 7;
                    let isTabGenerating = false;
                    
                    // Colors for multiplier blocks
                    const glowColors = [
                        '#ef4444', // 1 red
                        '#f97316', // 2 orange
                        '#eab308', // 3 yellow
                        '#84cc16', // 4 lime
                        '#22c55e', // 5 green
                        '#14b8a6', // 6 teal
                        '#06b6d4', // 7 cyan
                        '#3b82f6', // 8 blue
                        '#8b5cf6', // 9 violet
                        '#d946ef'  // 10 fuchsia
                    ];

                    function changeBase(delta) {
                        if (isTabGenerating) return;
                        tabBase += delta;
                        if (tabBase < 1) tabBase = 1;
                        if (tabBase > 99) tabBase = 99;
                        
                        document.getElementById('tab-base-num').innerText = tabBase;
                        document.getElementById('code-base').innerText = tabBase;
                        document.getElementById('code-base2').innerText = tabBase;
                        
                        // Clear board
                        document.getElementById('laser-board').innerHTML = '';
                    }

                    function hlLineTab(id) {
                        document.querySelectorAll('[id^="line-t-"]').forEach(el => {
                            el.classList.remove('bg-white/10', 'border-white');
                            el.classList.add('border-transparent');
                        });
                        const line = document.getElementById(id);
                        if(line) {
                            line.classList.remove('border-transparent');
                            line.classList.add('bg-white/10', 'border-white');
                        }
                    }

                    async function fireLasers() {
                        if (isTabGenerating) return;
                        isTabGenerating = true;
                        
                        const btn = document.getElementById('btn-fire-laser');
                        btn.classList.add('opacity-50', 'cursor-not-allowed');
                        
                        const board = document.getElementById('laser-board');
                        board.innerHTML = ''; // clear
                        
                        const beam = document.getElementById('laser-beam');
                        beam.style.transform = 'scaleY(1)'; // turn on main beam

                        for (let i = 1; i <= 10; i++) {
                            // Highlighting 'for' conceptually
                            hlLineTab('line-t-for');
                            document.getElementById('code-i').classList.replace('text-yellow-400', 'text-white');
                            document.getElementById('code-i').classList.add('bg-purple-900', 'px-1', 'rounded');
                            document.getElementById('code-i').innerText = i;
                            
                            await new Promise(r => setTimeout(r, 200)); // slight pause at top of loop
                            
                            // Calc step
                            hlLineTab('line-t-calc');
                            document.getElementById('code-i-val').innerText = i;
                            const res = tabBase * i;
                            const animCalc = document.getElementById('anim-calc');
                            animCalc.innerText = \`-> \${res}\`;
                            animCalc.style.opacity = '1';
                            animCalc.style.transform = 'translateY(-10px)';
                            
                            await new Promise(r => setTimeout(r, 300));
                            animCalc.style.opacity = '0';
                            animCalc.style.transform = 'translateY(0)';
                            
                            // Print step
                            hlLineTab('line-t-print');
                            document.getElementById('code-i-val2').innerText = i;
                            document.getElementById('code-res').innerText = res;
                            
                            // Create Neon Element on Board
                            const color = glowColors[i-1];
                            const item = document.createElement('div');
                            item.className = 'col-span-1 bg-black/60 border border-gray-700/50 rounded flex items-center justify-between p-3 font-mono text-lg font-bold neon-row relative overflow-hidden';
                            item.style.setProperty('--glow-color', color);
                            
                            // Scan line effect in the box
                            const scan = document.createElement('div');
                            scan.className = 'absolute inset-0 bg-white/20 w-0 transition-all duration-300';
                            item.appendChild(scan);
                            
                            // Content
                            const txt = document.createElement('div');
                            txt.className = 'relative z-10 w-full flex justify-between tracking-wider';
                            txt.innerHTML = \`<span class="text-gray-400">\${tabBase} <span class="text-xs mx-1 opacity-50">x</span> \${i}</span> <span style="color:\${color}">\${res}</span>\`;
                            item.appendChild(txt);
                            
                            board.appendChild(item);
                            
                            // Trigger scan animation
                            setTimeout(() => { scan.style.width = '100%'; }, 50);
                            setTimeout(() => { scan.style.opacity = '0'; }, 350);

                            await new Promise(r => setTimeout(r, 300));
                            
                            // End loop
                            hlLineTab('line-t-end');
                            await new Promise(r => setTimeout(r, 100));
                        }

                        // Done
                        beam.style.transform = 'scaleY(0)'; // turn off beam
                        hlLineTab(''); // clear highlights
                        document.getElementById('code-i').innerText = 'i';
                        document.getElementById('code-i').className = 'text-yellow-400 transition-colors';
                        document.getElementById('code-i-val').innerText = 'i';
                        document.getElementById('code-i-val2').innerText = 'i';
                        document.getElementById('code-res').innerText = 'res';
                        
                        setTimeout(() => {
                            isTabGenerating = false;
                            btn.classList.remove('opacity-50', 'cursor-not-allowed');
                            
                            if (document.cookie.indexOf('laser_done') === -1) {
                                document.cookie = "laser_done=1;max-age=86400";
                                showNotification('Incrível! O laço For gerou todos os cálculos em frações de segundo.', 'success');
                                markAsComplete();
                            }
                        }, 500);
                    }
                    
                    // Init
                    document.getElementById('code-base').innerText = tabBase;
                    document.getElementById('code-base2').innerText = tabBase;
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
                    <h2 class="text-3xl font-bold">Vetores e a Memória do Computador</h2>
                    
                    <div class="grid md:grid-cols-2 gap-6 mb-6">
                        <div class="p-6 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
                            <h3 class="font-bold text-indigo-400 mb-3"><i class="fas fa-boxes mr-2"></i>O Problema das Variáveis Soltas</h3>
                            <p class="leading-relaxed mb-4 text-sm text-gray-300">
                                Imagine que você precisa guardar as notas de 50 alunos. Sem vetores, você teria que criar 50 variáveis distintas na memória: 
                                <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota1</span>, 
                                <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota2</span>, até
                                <span class="font-mono bg-black/30 px-1 rounded text-pink-400">nota50</span>.
                            </p>
                            <p class="leading-relaxed text-sm text-gray-300">
                                E se você precisasse calcular a média da turma? Teria que somar o nome de cada uma das 50 variáveis no código. Impossível de manter!
                            </p>
                        </div>
                        
                        <div class="glass p-6 border-l-4 border-indigo-500">
                            <h3 class="font-bold text-white mb-3"><i class="fas fa-microchip mr-2 text-indigo-400"></i>Como a Memória RAM enxerga</h3>
                            <p class="text-sm text-gray-300 mb-3">
                                <strong>Vetores (Arrays)</strong> reservam um "espaço contíguo" (gavetas grudadas umas nas outras) na Memória RAM.
                            </p>
                            <p class="text-sm text-gray-300">
                                Em vez de 50 gavetas espalhadas, o computador acha a <strong>primeira</strong> gaveta e sabe que as outras 49 estão logo a seguir. É isso que torna os vetores extremamente rápidos para leitura!
                            </p>
                        </div>
                    </div>

                    <!-- Analogia Visual Interativa -->
                    <div class="glass p-6 rounded-xl">
                        <h3 class="text-xl font-bold mb-4 text-indigo-400"><i class="fas fa-building mr-2"></i>Analogia: O Condomínio</h3>
                        <p class="mb-4 text-sm text-gray-300">
                            Pense em um vetor como um condomínio de casas. O nome do vetor é o nome da rua, e o índice é o número da casa.
                        </p>
                        
                        <div class="bg-indigo-500/20 border border-indigo-500/30 p-3 rounded mb-4 flex items-start gap-3">
                            <i class="fas fa-info-circle text-indigo-400 mt-1"></i>
                            <div>
                                <strong class="text-indigo-300">A Regra do Zero (Zero-Indexed)</strong>
                                <p class="text-xs text-gray-300 mt-1">Em programação, quase tudo começa do ZERO. O computador calcula endereços de memória como "distância da primeira porta". A primeira casa está a 0 metros do início, por isso é a <strong>casa[0]</strong>. A segunda casa está a 1 salto de distância, virando <strong>casa[1]</strong>.</p>
                            </div>
                        </div>
                        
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
                    <h2 class="text-3xl font-bold">Trabalhando com Vetores</h2>
                    <p class="text-gray-300 mb-6">
                        Criar um vetor é apenas o primeiro passo. Onde a programação realmente brilha é na <strong>Computação em Massa</strong>: usar laços de repetição para percorrer, buscar, atualizar e manipular grandes volumes de dados de uma só vez.
                    </p>
                    
                    <div class="glass p-6 mb-8 border-l-4 border-indigo-500">
                        <h3 class="font-bold text-xl mb-3">Operações Clássicas</h3>
                        <ul class="space-y-4 text-sm text-gray-300">
                            <li><strong class="text-indigo-400">1. Busca Parcial:</strong> Procurar se um nome específico (ex: "Carlos") existe entre 1000 cadastros. (Leitura usando Loop e SE).</li>
                            <li><strong class="text-green-400">2. Atualização em Massa:</strong> Somar 1 ponto em todas as casas do vetor, varrendo do índice 0 até o final com um FOR.</li>
                            <li><strong class="text-pink-400">3. Inserção Dinâmica:</strong> Ocasionalmente, linguagens flexíveis (como Javascript ou Python) deixam você aumentar o vetor para colocar novos itens no final, e não apenas substituir valores existentes.</li>
                        </ul>
                    </div>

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
                    <div class="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <p class="leading-relaxed text-gray-300 mb-4">
                                A vida quase nunca é uma linha reta (Vetor). A maioria das informações e gráficos são estruturados bidimensionalmente.
                            </p>
                            <p class="leading-relaxed text-gray-300">
                                Pense em uma <strong>planilha do Excel (Linhas e Colunas)</strong>, os assentos de um cinema (Fila F, Cadeira 14), um tabuleiro de xadrez ou a resolução da tela do seu monitor (pixels dispostos em X e Y).
                            </p>
                        </div>
                        <div class="glass p-4 border border-indigo-500/30">
                            <h3 class="font-bold text-indigo-400 mb-2"><i class="fas fa-object-group mr-2"></i>Vetores dentro de Vetores</h3>
                            <p class="text-sm text-gray-400">
                                Matrizes nada mais são do que a combinação de múltiplos vetores. Você pega um Vetor Principal onde, em vez de guardar números soltos, cada "gavetinha" guarda um Segundo Vetor inteiro. Daí surge o cruzamento de eixos [Linha][Coluna].
                            </p>
                        </div>
                    </div>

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
                    <div class="glass p-6 mb-6 border-l-4 border-indigo-500">
                        <p class="text-lg text-gray-200 mb-4">
                            Você sabia que para o computador não existe "texto"? Tudo são números!
                            Uma <strong>String</strong> (Cadeia de Caracteres) é, por baixo dos panos, apenas um Vetor comum onde cada posição guarda o código numérico de uma única letra.
                        </p>
                        <p class="text-sm text-gray-400">
                            A palavra secreta "BOLA" não existe como entidade única. Na RAM, temos o vetor <code class="bg-black/30 p-1 text-pink-400">['B', 'O', 'L', 'A']</code> dispostos do índice 0 ao 3. Por ser um vetor, todas aquelas funções de repetição e iteração servem perfeitamente para texto!
                        </p>
                    </div>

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
                    <h2 class="text-3xl font-bold">Projeto Final: TaskMaster & CRUD</h2>
                    
                    <div class="glass p-6 mb-6">
                        <h3 class="font-bold text-xl text-indigo-400 mb-3"><i class="fas fa-database mr-2"></i>O Padrão Ouro da Indústria: C.R.U.D.</h3>
                        <p class="text-gray-300 text-sm mb-4">
                            Todo sistema do mundo, desde a agenda do celular até o painel do Instagram, baseia-se em 4 operações fundamentais sobre um banco de dados ou Vetor. São chamadas de CRUD:
                        </p>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div class="bg-black/20 p-3 rounded border border-white/5 shadow-inner">
                                <span class="font-bold text-green-400 text-lg block mb-1">C</span>
                                <span class="text-xs text-gray-400">CREATE (Criar)</span>
                            </div>
                            <div class="bg-black/20 p-3 rounded border border-white/5 shadow-inner">
                                <span class="font-bold text-blue-400 text-lg block mb-1">R</span>
                                <span class="text-xs text-gray-400">READ (Ler)</span>
                            </div>
                            <div class="bg-black/20 p-3 rounded border border-white/5 shadow-inner">
                                <span class="font-bold text-yellow-400 text-lg block mb-1">U</span>
                                <span class="text-xs text-gray-400">UPDATE (Atualizar)</span>
                            </div>
                            <div class="bg-black/20 p-3 rounded border border-white/5 shadow-inner">
                                <span class="font-bold text-red-400 text-lg block mb-1">D</span>
                                <span class="text-xs text-gray-400">DELETE (Apagar)</span>
                            </div>
                        </div>
                    </div>
                    
                    <p class="text-gray-300 mb-6">Neste projeto final, vamos unir seus conhecimentos de lógica e vetores para montar o modelo primitivo de um aplicativo que faz Create, Read e Delete de Tarefas!</p>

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
                    <h2 class="text-3xl font-bold">Sub-rotinas: A Arte de Delegar</h2>
                    <div class="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <p class="leading-relaxed text-gray-300 mb-4">
                                Quando um programa cresce além de poucas linhas, escrevê-lo como um bloco único (monolítico) cria um monstro impossível de testar e entender.
                            </p>
                            <p class="leading-relaxed text-gray-300">
                                A solução da Engenharia de Software é o princípio de <strong>Dividir para Conquistar</strong>: quebrar o grande problema em pequenos pedaços controláveis (Sub-rotinas, Funções, Módulos).
                            </p>
                        </div>
                        <div class="glass p-4 border border-pink-500/30">
                            <h3 class="font-bold text-pink-400 mb-2"><i class="fas fa-layer-group mr-2"></i>A Pilha de Chamadas (Call Stack)</h3>
                            <p class="text-sm text-gray-400">
                                Quando seu fluxo principal chama uma sub-rotina, ele <strong>pausa</strong>, empilha a sub-tarefa na RAM (Pilhas/Stack), espera ela terminar o seu trabalho, e só então retoma exatamente de onde parou.
                            </p>
                        </div>
                    </div>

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
                    <h2 class="text-3xl font-bold">Procedimentos: Agrupando Ações</h2>
                    <div class="glass p-6 border-l-4 border-pink-500 mb-6">
                        <p class="text-gray-300 mb-4">
                            Em muitas linguagens, dividimos sub-rotinas em dois tipos: <strong>Procedimentos</strong> e <strong>Funções</strong>.
                        </p>
                        <p class="text-gray-300 mb-4">
                            Um <strong>Procedimento</strong> é um bloco nomeado de comandos que FAZ algo na tela ou no sistema (ex: altera uma variável, imprime um texto, desenha um quadrado). Ele executa a sua lógica e termina, sem "devolver" uma reposta matemática para quem o chamou. 
                        </p>
                        <p class="text-sm text-gray-400 italic">
                            💡 Você já usa procedimentos o tempo todo! O clássico <code class="text-pink-400">escreva("Olá")</code> é um procedimento nativo que a linguagem criou para você. Você passa os ingredientes (Parâmetros) e ele executa o trabalho sujo de acender os pixels na tela.
                        </p>
                    </div>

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
                    <h2 class="text-3xl font-bold">Funções e a Palavra RETORNE</h2>
                    <div class="glass p-6 border-l-4 border-green-500 mb-6">
                        <p class="text-gray-300 mb-4">
                            Enquanto procedimentos apenas "fazem coisas de forma muda", as <strong>Funções</strong> são máquinas calculadoras. Elas recebem ingredientes (parâmetros), processam em segredo, e usam a mágica palavra-chave <strong>RETORNE</strong>.
                        </p>
                        <p class="text-gray-300">
                            A beleza do <code class="text-green-400">retorne</code> é que você pode embutir uma Função real dentro de uma conta matemática! Por exemplo:
                        </p>
                        <div class="code-editor mt-3 mb-2 p-2">
                            meuSalario <- salarioBase + <span class="bg-black/40 text-pink-400 px-1">CalcularBonus(vendas)</span>
                        </div>
                        <p class="text-xs text-gray-400 text-right">A máquina rodará, devolverá o número, e sumirá da linha de código.</p>
                    </div>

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
                    <h2 class="text-3xl font-bold">Onde estou? O ciclo de vida e Escopo</h2>
                    <p class="text-gray-300 mb-4">
                        Uma das dores de cabeça mais comuns na programação é entender a "Visibilidade" (Escopo) e o "Ciclo de Vida" das variáveis. Varíáveis nascem e morrem na Memória RAM.
                    </p>
                    <div class="bg-white/5 border border-white/10 p-4 rounded mb-6 text-sm text-gray-300">
                        <strong>O Lixeiro (Garbage Collector) 🗑️:</strong> Quando uma Função termina, a memória apaga TODAS as variáveis locais que nasceram dentro dela. Elas deixam de existir no microsegundo final! Somente as Variáveis definidas fora de tudo (Globais) vivem pelo tempo todo da aplicação.
                    </div>
                    <p class="text-gray-300">
                        Visualmente, imagine seu código como a rua de uma cidade cheia de casas com vidro espelhado.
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
                    <h2 class="text-3xl font-bold">O Doutor de Código: Refatoração 🩺</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Você sabia que um engenheiro de software passa <strong>10 vezes mais tempo lendo código</strong> do que escrevendo novos?
                        </p>
                        <p class="text-gray-300 mb-4">
                            Código também "fica doente" com o tempo. Chamamos isso de <strong>Code Smells</strong> (Mau Cheiro). Funções gigantes, variáveis com nomes confusos (<code class="text-pink-400">x</code>, <code class="text-pink-400">y</code>, <code class="text-pink-400">temp</code>) e lógica duplicada são sintomas de código doente.
                        </p>
                        <div class="border-l-4 border-indigo-500 pl-4 py-2 mt-2">
                            <strong class="text-white">Refatorar</strong> é a arte de curar a estrutura do código <em>sem alterar o seu comportamento final</em> (o que ele faz para o usuário). No mercado de trabalho, isso é o que separa um júnior de um sênior!
                        </div>
                    </div>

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
                    <h2 class="text-3xl font-bold">Mapeando o Mundo Real: Arrays vs Matrizes</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Em Engenharia de Software, o primeiro passo de qualquer projeto é a <strong>Abstração</strong>: como transformar um objeto do mundo físico (um tabuleiro com giz) em uma estrutura de dados matemática processável pela CPU.
                        </p>
                        <div class="grid md:grid-cols-2 gap-6 mt-4">
                            <div>
                                <h3 class="font-bold text-lg text-yellow-400 mb-2">A Intuição: Matriz 3x3</h3>
                                <p class="text-sm text-gray-400">
                                    A mente humana pensa em grade: <code class="text-xs bg-black/30 px-1">tabuleiro[linha][coluna]</code>. Isso é lógico, mas introduz complexidade ao código (dois laços de repetição aninhados para renderizar) e falhas pesadas para o processador carregar as posições no Cache L1 caso fique grande.
                                </p>
                            </div>
                            <div>
                                <h3 class="font-bold text-lg text-pink-400 mb-2">A Otimização: Flattening (Vetor 1D)</h3>
                                <p class="text-sm text-gray-400">
                                    Na arquitetura de jogos profissionais modernos (como em motores Unity ou Unreal), fazemos o <strong>achatamento</strong> (flattening). Transformamos o mapa ou grid em um gigantesco <strong>Vetor de múltiplas posições contíguas sequenciais</strong> na RAM.
                                </p>
                            </div>
                        </div>
                    </div>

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
                    <h2 class="text-3xl font-bold">Máquinas de Estado Finito (FSM)</h2>
                    <div class="glass p-6 mb-6 border-l-4 border-indigo-500">
                        <p class="text-gray-300 mb-4">
                            Sistemas complexos raramente possuem um fluxo de código reto do início ao fim. Eles usam uma arquitetura engenhosa baseada em <strong>Eventos e Estados</strong>. A interface inteira subentende e espera ativações por um "Estado Global" (De quem é a vez? Quantos players? Em Loading? Ganhou?).
                        </p>
                        <p class="text-gray-300 mb-4">
                            Quando um usuário dispara uma atividade de interface via clique do Mouse, o interpretador quebra o estado de dormência para processar a tão temida <strong>Transição de Estado</strong>, precisando blindar a lógica através da velha Programação Defensiva contra ataques caóticos:
                        </p>
                        <ul class="text-sm text-gray-400 space-y-3">
                            <li class="bg-black/20 p-2 rounded border border-white/5"><strong class="text-red-400"><i class="fas fa-lock mr-2"></i>1. Bloqueio de Imutabilidade:</strong> Se a célula do vetor (ex: <code class="text-xs text-pink-300">tabuleiro[4]</code>) não for vazia, o evento do input é recusado instantaneamente e descartado para o lixo em ms. Isso amarra falhas fatais e restringe trapaças de alterar jogadas alheias na plataforma on-line de um adversário.</li>
                            <li class="bg-black/20 p-2 rounded border border-white/5"><strong class="text-blue-400"><i class="fas fa-sync-alt mr-2"></i>2. Mutação Controlada (Turno):</strong> Estando vazia e liberada a área, aplicamos a injeção do símbolo central marcando as bordas e viramos como chave global o relógio invertido (<code class="text-xs text-blue-300">Turno=(Turno=='X')?'O':'X'</code>).</li>
                        </ul>
                    </div>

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
                    <h2 class="text-3xl font-bold">Algoritmos de Verificação Matemática</h2>
                    <div class="glass p-6 mb-6 text-gray-300">
                        <p class="mb-4">
                            Computadores não têm intuição geométrica ou visão periférica de profundidade; eles não conseguem "bater o olho" no Monitor para processar um enfileiramento vertical e dizer "alguém ganhou". Requerem um <strong>Algoritmo Lógico-Determinístico</strong> blindado escondido num escopo negro sob as luzes.
                        </p>
                        <div class="flex flex-col md:flex-row gap-6 mb-4 mt-6">
                            <div class="flex-1 bg-gradient-to-br from-red-900/20 to-transparent p-4 rounded border border-red-500/20">
                                <h3 class="text-lg font-bold text-white mb-2"><i class="fas fa-hammer text-red-500 mr-2"></i>A Abordagem Pura de Força Bruta</h3>
                                <p class="text-sm text-gray-400">
                                    Enquanto tabuleiros gigantes pedem buscas com eixos XY super dinâmicas num loop, essa modalidade micro do jogo engloba rigidamente apenas 8 combinações limitadas e literais. Escrevê-las estaticamente numa constante consome um ínfimo tiquinho na Memória e roda brutalmente mais rápido para um script JS iterativo.
                                </p>
                            </div>
                            <div class="flex-1 bg-gradient-to-br from-teal-900/20 to-transparent p-4 rounded border border-teal-500/20">
                                <h3 class="text-lg font-bold text-white mb-2"><i class="fas fa-search text-teal-400 mr-2"></i>Interrogadores de Estado</h3>
                                <p class="text-sm text-gray-400">
                                    Para cada pulso de jogada, extraímos esses oito limites vetoriais fixos usando iterações (para...faça) e submetemos no avaliador. Se qualquer valor de <code class="text-xs text-pink-300">Vetor[A]</code> der Math.equal perante <code class="text-xs text-pink-300">Vetor[B] & Vetor[C]</code> e ele for um dado legível (<code class="text-xs">!=' '</code>), deflagramos a Tela Vermelha Final!
                                </p>
                            </div>
                        </div>
                    </div>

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
                    <h2 class="text-3xl font-bold">IA, Pseudo-Aleatoriedade e Paradoxo do Loop</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Em nosso projeto base, a suposta inteligência executa ações randômicas. Utilizamos funções atreladas aos contadores de cristais do relógio real da Placa Mãe e geramos <strong>Números Frios Pseudo-Aleatórios</strong> para forçar um pulo digital da máquina sobre nós. Mas esse conceito rudimentar expõe o software à grandes fragilidades.
                        </p>
                        <div class="grid md:grid-cols-2 gap-6 mt-4">
                            <div class="bg-red-500/10 border border-red-500/30 p-4 rounded shadow">
                                <h3 class="font-bold text-red-400 mb-2"><i class="fas fa-biohazard mr-1"></i>A Lógica Destruidora do "Gargalo Sortudo"</h3>
                                <p class="text-xs text-gray-400">
                                    Para um script preguiçoso atirando aleatoriamente num tabuleiro <code class="text-pink-400 bg-black/50 px-1 text-xs">while(Vetor== Vazio) =&gt; Role o Num</code>, o final do jogo com apenas uma casinha virgem restante dá à IA a chance desesperadora de 1 em 9 de sortear o bloco certo. Ele repetirá esse erro dentro do microprocessador infinitas vezes tentando achar uma combinação vaga. A aba do Chrome vai congelar ou consumir 100% de CPU aquecendo os coolers de laptops velhos se nunca der a maldita "sorte" na Randomização.
                                </p>
                            </div>
                            <div class="bg-blue-500/10 border border-blue-500/30 p-4 rounded shadow">
                                <h3 class="font-bold text-blue-400 mb-2"><i class="fas fa-brain mr-1"></i>O Real Futuro do Machine Logic (Minimax)</h3>
                                <p class="text-xs text-gray-400">
                                    Bot de Xadrez como o Stockfish não caçam aleatoriamente. Implementam algoritmos profundos como o formidável algoritmo matemático <strong>Minimax</strong>! Criando uma floresta gigante de dados das 250 mil variáveis teóricas seguintes como 'Árvores de Game Branches', medem uma métrica global do que acarreta mais danos (Maximiza o dano para si sobre si ou o Minimiza contra o usuário). Ele joga turnos futuros fantasmas simulados da Memória Ram. Um monstro engenhoso super denso de Processamento para te bater no fim sem errar um clique.
                                </p>
                            </div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">O Ciclo de Vida do Engine (Padrão Game Loop)</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Softwares corporativos grandiosos ou Engines gigantes (Godot, Unreal, LibGDX) nunca contam apenas com bloquinhos independentes soltos; as sub-rotinas dançam ao som atrelado de um coração chamado <strong>Main Event Pipeline / Game Loop Master</strong>.
                        </p>
                        <p class="text-gray-300 mb-6 text-sm">
                            Jogos pesados de Playstation/PC geram esse Loop no vazio a 144 vezes estressantes num singelo segundo disparando Updates com Frames. Plataformas na V8 JavaScript e Node de alto volume trafegam por <strong>Events and Pollings Assíncronos</strong> silenciosamente. Ao interligarmos todos os microssistemas do nosso projeto simples as fases de disparo surgem como:
                        </p>
                        
                        <div class="border-l-4 border-emerald-400 pl-4 py-2 space-y-4">
                            <div><strong class="text-emerald-400 text-sm"><i class="fas fa-hammer mr-2"></i>FASE 1: Bootstrap Lifecycle (A Criação)</strong><br><span class="text-xs text-gray-400">Varre e limpa integralmente a grade do Buffer de Registros Lógicos e aloca via DOM os Canvas físicos de 9 slots injetando cordões de interligamento (Click Listeners Callback).</span></div>
                            <div><strong class="text-purple-400 text-sm"><i class="fas fa-bolt mr-2"></i>FASE 2: Fluxo de Input User (Coleta)</strong><br><span class="text-xs text-gray-400">A aba receptora escuta passivamente a antena tátil vinda dos fios e drivers C++ do Kernel. Se permitido por bloqueios semânticos ele altera globalmente variáveis cruciais de controle e estado do Turno no vetor puro JS.</span></div>
                            <div><strong class="text-blue-400 text-sm"><i class="fas fa-desktop mr-2"></i>FASE 3: Mutação e Paint do Rendering Layer</strong><br><span class="text-xs text-gray-400">Gatilhos quebram a interface atual sincronizando rigorosamente os valores escondidos contíguos da Arrays [0 a 8] para as matrizes iluminadas reativas emitidas sobre painéis curvos de monitor pra refletir os status atual com SVG/Texto visualizados.</span></div>
                            <div><strong class="text-orange-400 text-sm"><i class="fas fa-hand-paper mr-2"></i>FASE 4: GateKeeper Check (Parada do Halt O(1))</strong><br><span class="text-xs text-gray-400">A rotina invoca rapidamente em um flash a Avaliadora do Juiz. Ele busca e confirma ou invalida o desmonte da infraestrutura para uma rotina congelante caso tenhamos ou Vencedores Absolutos ou "Draw/Empate de Matriz cheia" estagnado no Loop.</span></div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">Bubble Sort vs Algoritmos Industriais</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            O coração da Ciência da Computação moderna depende do fluxo organizado de dados (buscas no Google, filtros no MercadoLivre). O <strong>Bubble Sort</strong> é a raiz histórica disso: o algoritmo mais famoso e, ao mesmo tempo, um dos mais destrutivos por ineficiência caso usado em Cloud computing.
                        </p>
                        <p class="text-gray-300 mb-4 text-sm">
                            A lógica é brutal: comparar em loop os vizinhos constantes <code class="text-pink-400 bg-black/50 px-1">N</code> com <code class="text-pink-400 bg-black/50 px-1">N+1</code>. O problema grave de lentidão mora nos seus laços duplamente atrelados (um loop <code class="text-green-400 bg-black/50 px-1">Para...</code> dentro de outro).
                        </p>
                        <div class="grid md:grid-cols-2 gap-6 mt-4">
                            <div class="bg-red-500/10 border border-red-500/30 p-4 rounded text-xs text-gray-400">
                                <strong class="text-red-400 block mb-1 uppercase font-bold text-sm"><i class="fas fa-server mr-1"></i>O Custo Computacional Mínimo</strong>
                                Ordenar dados de um banco médio com apenas 200 mil clientes causaria o processamento bizarro de <strong>40 BILHÕES</strong> de trocas. Um tempo morto onde o Server congela 100% gastando energia térmica para processar o dobro do que devia crescer.
                            </div>
                            <div class="bg-green-500/10 border border-green-500/30 p-4 rounded text-xs text-gray-400">
                                <strong class="text-green-400 block mb-1 uppercase font-bold text-sm"><i class="fas fa-code-branch mr-1"></i>QuickSort e MergeSort</strong>
                                Para driblar este gargalo, cientistas modernos criaram sortings nativos (embutidos no javascript <code class="text-gray-200">Array.sort()</code>) O(N log N). Funções magistrais que usam a recursividade para fatiar o grid na memória reduzindo brutalmente o tempo através do padrão <em>"Dividir para Conquistar"</em>.
                            </div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">Busca Linear e o Preço da Carga (O(N))</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            O Paradigma Sequencial (Linear) varre índices partindo rigorosamente do zero sem abstração. É imperativamente essencial caso os dados em massa não possuam nenhum índice prévio de Banco de Dados.
                        </p>
                        <div class="flex flex-col space-y-4">
                            <div class="border border-white/10 p-4 bg-black/20 rounded">
                                <h3 class="font-bold text-yellow-400 mb-2">O Pior Cenário Absoluto (Worst-Case)</h3>
                                <p class="text-sm text-gray-400">
                                    Na arquitetura de software avaliamos a métrica pelo pior acidente possível. Caso seu app busque num log de dados com 1 milhão de posições desordenadas e a variável seja encontrada logo no <code class="text-green-400 bg-black/50 px-1 text-xs">índice 0</code>, foi "sorte". Porém, a engenharia foca na garantia sistêmica do Pior-Caso (Worst), quando o dado amarga isolado sendo o último da array: custando absurdos milhões de ciclos na AWS.
                                </p>
                            </div>
                            <div class="border border-white/10 p-4 bg-black/20 rounded">
                                <h3 class="font-bold text-gray-200 mb-2">A Morte do Backend: Full Table Scan</h3>
                                <p class="text-sm text-gray-400">
                                    Fazer SELECTS em Bancos Postgres sem indexação obriga a infraestrutura a ler em força bruta blocos no SSD até o fim da tabela. DBAs suam frio quando uma feature em produção desencadeia repetidas Buscas Lineares em dados massivos ("Full Table Scans").
                                </p>
                            </div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">Busca Binária: Magia Logarítmica O(log N)</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            A Busca Binária é onde a genialidade abstrata destrói a ineficiência usando pura "Divisão e Conquista". O pré-requisito Ouro é ser aplicada apenas em arrays <strong>100% Ordenados</strong>.
                        </p>
                        <div class="grid md:grid-cols-2 gap-6 mt-4">
                            <div>
                                <h3 class="text-teal-400 font-bold mb-2">Poder do Divisor "Logaritmo Base 2"</h3>
                                <p class="text-sm text-gray-400 mb-2">
                                    Um dicionário físico usa Binário. Na Linear, um vetor de 1 Milhão varre 1M de posições de leitura. Na Binária partimos no meio. Jogamos fora 500 mil opções do lixo no primeiro pulso. Lemos o miolo. Cortamos 250 mil lixo.
                                </p>
                                <p class="font-bold text-white bg-black/30 p-2 rounded text-sm text-center">
                                    <i class="fas fa-magic text-purple-400 mr-2"></i>De 1 Milhão p/ 20 Passos. <br>
                                    <i class="fas fa-dragon text-orange-400 mr-2"></i>De 1 Bilhão p/ incriveis 30 Passos!
                                </p>
                            </div>
                            <div class="bg-indigo-500/10 border border-indigo-500/30 rounded p-4">
                                <h3 class="text-indigo-400 font-bold mb-2 border-b border-indigo-500/20 pb-2"><i class="fas fa-balance-scale mr-2"></i>Trade-off de Arquitetura</h3>
                                <p class="text-xs text-gray-400">
                                    Se é a forma mais leve de ler porque não usar em todas as arrays do planeta eternamente? O grande trade off é a dor de "Gravar Lento". Manter um vetor 100% organizado obriga o CPU a realizar processamentos pesados de realocação para INSERIR cada um dos dados novos. Beneficia aplicativos feitos 99% pra leitura leve pagando o triplo dos custos na escrita.
                                </p>
                            </div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">Complexidade Assintótica (Notação Big-O)</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Na Engenharia de Software não importa debater ciclos de hardware rápidos ou lentos (Um servidor em nuvem humilha um Motorola 2011). Classificamos arquiteturas modelando seus algoritmos baseados num cenário abstrato onde injetamos N ao infinito e acompanhamos a Degradação Matemática gerada pelas <strong>Árvores de Crescimento Assintóticas</strong>.
                        </p>
                        
                        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                            <div class="bg-black/30 p-3 rounded border border-white/5 border-t-2 border-t-green-400">
                                <strong class="text-green-400 font-bold block mb-1 text-sm"><i class="fas fa-fighter-jet mr-1"></i>O(1) - Magia Constante</strong>
                                Indiferente à massa N. Pegar valor exato de Índice <code class="text-green-300 bg-black/50 px-1 text-xs">X[3]</code> em Arrays. Latência plana. Atingir O(1) com Dicionários Hash é o orgasmo arquitetural da latência Zero.
                            </div>
                            <div class="bg-black/30 p-3 rounded border border-white/5 border-t-2 border-t-blue-400">
                                <strong class="text-blue-400 font-bold block mb-1 text-sm"><i class="fas fa-rocket mr-1"></i>O(Log N) - Logarítmico</strong>
                                O Santo Graal das buscas (ex: Binares ou Elasticsearch). Multiplicar de Milhão de linhas pro Bilhão causa engasgos ridículos de um só pulso. É extremamente amortecido e seguro.
                            </div>
                            <div class="bg-black/30 p-3 rounded border border-white/5 border-t-2 border-t-yellow-400">
                                <strong class="text-yellow-400 font-bold block mb-1 text-sm"><i class="fas fa-running mr-1"></i>O(N) - Tédio Linear</strong>
                                Uma balança de 1-pra-1. Ao dobrar dados em um arquivo TXT de logs, exige dobrar passivamente a potência. Preocupa quando o dataset global expande absurdamente pagando alta infra.
                            </div>
                            <div class="bg-black/30 p-3 rounded border border-white/5 border-t-2 border-t-red-600">
                                <strong class="text-red-500 font-bold block mb-1 text-sm"><i class="fas fa-radiation mr-1"></i>O(N²) - Inferno Quadrático</strong>
                                Loops aninhados como Bubble. Adicionar poucas linhas faz as combinações multiplicarem por mil ou mais gerando Deadlocks, estouros e os mortais TimeOut 504 no Gateway da operadora Cloud.
                            </div>
                        </div>
                    </div>
                    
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
                    <h2 class="text-3xl font-bold">Trade-offs Caching (Mecanismo Tempo x Espaço)</h2>
                    <div class="glass p-6 mb-6">
                        <p class="text-gray-300 mb-4">
                            Desenvolvedores maduros atuam como engenheiros em mesas de mesa física manuseando a grande alavanca corporativa chamada <strong>O Trade-Off Espaço vs Velocidade</strong>. Podemos alcançar tempo misticamente instantâneo trocando essa bênção alugando baldes absurdos e milionários de memória física para guardar Pré-Computações fixas (Caches como Redis e RAM).
                        </p>
                        <div class="bg-gray-800 p-4 border border-teal-500 relative overflow-hidden rounded">
                            <div class="absolute right-0 top-0 opacity-10 text-9xl text-teal-500"><i class="fas fa-server"></i></div>
                            <h3 class="text-teal-400 font-bold relative z-10"><i class="fas fa-database mr-2"></i>Escalabilidade p/ Black Friday (Memcached)</h3>
                            <p class="text-sm text-gray-300 relative z-10 mt-2">
                                Se uma API de E-commerce precisa exibir os carrinhos gigantes com cálculos de promoções <code class="text-red-400 px-1 bg-black/50 text-xs">O(n)</code> com loops pesados e chamadas à Discos SSDs lentos milhões de vezes no pico do dia, a arquitetura pisa no acelerador. O software gera a tela 1 vez apenas, fotografa ela no "Redis/RAM" e engole a memória extra gerando a tag O(1) de atalho para entregar para os próximos milhares de visitantes nos próximos cinco minutos com taxa de ocupação <code class="text-green-400 text-xs px-1 bg-black/50">CPU a 2%</code>.
                            </p>
                        </div>
                    </div>
                    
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
                    <p class="text-gray-300">
                        Uma função que chama a si mesma para resolver um problema menor de forma repetitiva até atingir uma condição de parada (Caso Base).
                    </p>
                    
                    <div class="lab-box mt-4 border-violet-500/30">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg text-violet-400"><i class="fas fa-layer-group mr-2"></i>Laboratório: Bonecas Matryoshka</h3>
                            <button onclick="resetDolls()" class="text-violet-400 hover:text-violet-300 text-sm bg-violet-500/10 px-3 py-1 rounded transition"><i class="fas fa-redo mr-1"></i>Reset</button>
                        </div>
                        <p class="mb-4 text-sm text-gray-300">
                            Clique na boneca para abri-la. Ela só vai parar de revelar uma boneca menor quando chegar no "Caso Base" (Tamanho 0).
                        </p>
                        
                        <div class="grid md:grid-cols-2 gap-6 items-center">
                            <div class="flex flex-col items-center justify-center min-h-[220px] relative bg-black/20 rounded-xl border border-white/5" id="matryoshka-container">
                                <div id="doll-5" class="relative group cursor-pointer transition-transform hover:scale-105" onclick="openDoll(5)">
                                    <i class="fas fa-female text-[120px] text-violet-600 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"></i>
                                    <div class="absolute inset-0 flex items-center justify-center">
                                        <span class="bg-black/90 px-2 py-0.5 rounded font-bold text-xs text-violet-300 border border-violet-500/50 shadow-lg group-hover:bg-violet-600 group-hover:text-white transition">abrir(5)</span>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-black/50 p-4 rounded-xl border border-white/10 h-full flex flex-col justify-start">
                                <h4 class="font-bold text-xs text-gray-500 uppercase tracking-widest mb-3 border-b border-white/10 pb-2">Terminal de Execução</h4>
                                <div class="font-mono text-xs text-gray-300 flex flex-col gap-2 overflow-y-auto max-h-[160px]" id="doll-log">
                                    <span class="text-gray-500">> Aguardando primeira chamada...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    function openDoll(size) {
                        const container = document.getElementById('matryoshka-container');
                        const log = document.getElementById('doll-log');
                        const currentDoll = document.getElementById('doll-' + size);
                        
                        if (!currentDoll) return;

                        if (size === 5) log.innerHTML = "<span class='text-blue-400'>> chamada inicial abrir(5)</span>";

                        // Animate current doll opening/fading
                        currentDoll.className = "relative group scale-125 opacity-0 transition-all duration-300";
                        
                        setTimeout(() => {
                            currentDoll.remove(); // remove old doll
                            
                            const nextSize = size - 1;
                            let html = '';
                            
                            if (nextSize > 0) {
                                // Recursive step
                                const iconSizes = {4: '100px', 3: '80px', 2: '60px', 1: '40px'};
                                const colors = {4: 'text-purple-500', 3: 'text-fuchsia-500', 2: 'text-pink-500', 1: 'text-rose-500'};
                                const shadowColors = {4: '168,85,247', 3: '217,70,239', 2: '236,72,153', 1: '244,63,94'};
                                
                                html = \`
                                    <div id="doll-\${nextSize}" class="relative group cursor-pointer transition-transform hover:scale-110 animate-fade-in-up" onclick="openDoll(\${nextSize})">
                                        <i class="fas fa-female text-[\${iconSizes[nextSize]}] \${colors[nextSize]} drop-shadow-[0_0_10px_rgba(\${shadowColors[nextSize]},0.5)]"></i>
                                        <div class="absolute inset-0 flex items-center justify-center">
                                            <span class="bg-black/80 px-2 py-0.5 rounded font-bold text-[10px] text-white border border-white/20 shadow-lg group-hover:bg-white/20 transition">abrir(\${nextSize})</span>
                                        </div>
                                    </div>
                                \`;
                                log.innerHTML += \`<span class="text-gray-300">  ↳ <span class="text-purple-400">abrir(\${nextSize})</span> ...criando subproblema</span>\`;
                            } else {
                                // Base Case
                                html = \`
                                    <div class="flex flex-col items-center animate-bounce-short">
                                        <i class="fas fa-gem text-5xl text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]"></i>
                                        <span class="mt-4 font-bold text-yellow-400 bg-black/80 px-3 py-1 text-sm rounded border border-yellow-500/50">CASO BASE ATINGIDO</span>
                                        <span class="text-xs text-gray-400 mt-2">Fim da recursão!</span>
                                    </div>
                                \`;
                                log.innerHTML += \`<span class="text-yellow-400 font-bold mt-2">> IF (tamanho == 0) -> PARAR!</span>\`;
                            }
                            
                            container.innerHTML = html;
                            // Scroll log to bottom
                            log.scrollTop = log.scrollHeight;
                            
                        }, 300);
                    }

                    function resetDolls() {
                        const container = document.getElementById('matryoshka-container');
                        const log = document.getElementById('doll-log');
                        
                        container.innerHTML = \`
                            <div id="doll-5" class="relative group cursor-pointer transition-transform hover:scale-105 animate-fade-in" onclick="openDoll(5)">
                                <i class="fas fa-female text-[120px] text-violet-600 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"></i>
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <span class="bg-black/90 px-2 py-0.5 rounded font-bold text-xs text-violet-300 border border-violet-500/50 shadow-lg group-hover:bg-violet-600 group-hover:text-white transition">abrir(5)</span>
                                </div>
                            </div>
                        \`;
                        log.innerHTML = \`<span class="text-gray-500">> Aguardando primeira chamada...</span>\`;
                    }
                </script>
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
                    <p class="text-gray-300">
                        O cálculo de fatorial <strong>5!</strong> (5 * 4 * 3 * 2 * 1) é perfeito para entender a <strong>Pilha de Execução (Call Stack)</strong> da memória.
                    </p>
                    
                    <div class="lab-box border-blue-500/30">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg text-blue-400"><i class="fas fa-layer-group mr-2"></i>Laboratório: Call Stack Explorer</h3>
                            <div class="flex gap-2">
                                <button onclick="stepFac()" class="btn-primary py-1 px-4 text-sm rounded shadow-lg shadow-blue-500/30"><i class="fas fa-step-forward mr-2"></i>Próximo Passo</button>
                                <button onclick="resetFac()" class="bg-white/10 hover:bg-white/20 py-1 px-3 text-sm rounded transition"><i class="fas fa-redo"></i></button>
                            </div>
                        </div>
                        
                        <div class="grid md:grid-cols-2 gap-6 relative">
                            <!-- Code Execution -->
                            <div class="code-editor p-4 text-sm relative">
                                <span class="syntax-keyword">funcao</span> fatorial(n) <span class="text-yellow-400 text-xs ml-2 font-bold" id="fac-n-val"></span><br>
                                &nbsp;&nbsp;<span id="fac-line-1" class="transition-colors px-1 rounded"><span class="syntax-keyword">se</span> (n == 1) <span class="syntax-keyword">entao</span></span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span id="fac-line-2" class="transition-colors px-1 rounded"><span class="syntax-keyword">retorne</span> 1</span> <span class="syntax-comment">// Caso Base</span><br>
                                &nbsp;&nbsp;<span id="fac-line-3" class="transition-colors px-1 rounded"><span class="syntax-keyword">senao</span></span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span id="fac-line-4" class="transition-colors px-1 rounded"><span class="syntax-keyword">retorne</span> n * fatorial(n - 1)</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">fimse</span><br>
                                <span class="syntax-keyword">fimfuncao</span>
                                
                                <div class="mt-4 p-3 bg-black/50 border border-white/10 rounded min-h-[80px]">
                                    <div class="text-xs text-gray-500 mb-1">Status da Execução:</div>
                                    <div id="fac-msg" class="font-bold text-blue-400 text-[13px] leading-tight">Aguardando início de fatorial(5)...</div>
                                </div>
                            </div>
                            
                            <!-- Call Stack Visual -->
                            <div class="bg-black/40 rounded-xl border border-white/10 p-4 h-[300px] flex flex-col justify-end relative shadow-inner overflow-hidden">
                                <h4 class="absolute top-4 left-4 font-bold text-xs text-gray-500 uppercase tracking-widest bg-black/80 px-2 py-1 rounded z-10"><i class="fas fa-database mr-1"></i>Pilha de Execução (RAM)</h4>
                                <div id="fac-stack" class="flex flex-col-reverse gap-2 overflow-y-auto w-full mt-10 z-0">
                                    <!-- Stack items -->
                                    <div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-6 flex flex-col items-center justify-center gap-2">
                            <span class="text-gray-400 text-xs uppercase tracking-widest font-bold">Resultado Final (fatorial de 5):</span>
                            <div id="fac-result" class="text-3xl font-mono font-bold text-gray-600 bg-black/50 px-8 py-2 rounded-xl border border-white/5 transition-all duration-500">???</div>
                        </div>
                    </div>
                </div>

                <script>
                    var facState = 0; // 0=start, 1-4=pushing, 5=base, 6-9=popping, 10=done
                    var facN = 5;
                    var stack = [];
                    
                    function resetFac() {
                        facState = 0;
                        facN = 5;
                        stack = [];
                        document.getElementById('fac-stack').innerHTML = '<div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>';
                        document.getElementById('fac-result').innerText = '???';
                        document.getElementById('fac-result').className = 'text-3xl font-mono font-bold text-gray-600 bg-black/50 px-8 py-2 rounded-xl border border-white/5 transition-all duration-500';
                        document.getElementById('fac-n-val').innerText = '';
                        document.getElementById('fac-msg').innerText = 'Aguardando início de fatorial(5)...';
                        document.getElementById('fac-msg').className = 'font-bold text-blue-400 text-[13px] leading-tight';
                        
                        [1,2,3,4].forEach(i => document.getElementById('fac-line-'+i).className = 'transition-colors px-1 rounded');
                    }
                    
                    function hl(line) {
                        [1,2,3,4].forEach(i => document.getElementById('fac-line-'+i).className = 'transition-colors px-1 rounded');
                        if(line) document.getElementById('fac-line-'+line).className = 'transition-colors px-1 rounded bg-blue-500/30 text-blue-200';
                    }

                    function renderStack() {
                        const container = document.getElementById('fac-stack');
                        if(stack.length === 0) {
                            container.innerHTML = '<div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>';
                            return;
                        }
                        
                        let html = '';
                        // Render Top to Bottom
                        [...stack].reverse().forEach((frame, idx) => {
                            const isTop = (idx === 0);
                            
                            html += \`
                                <div class="w-full bg-blue-900/30 border \${isTop ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.3)] animate-fade-in-up' : 'border-blue-500/20 opacity-60'} rounded p-3 flex justify-between items-center transition-all duration-300">
                                    <div class="font-mono text-sm font-bold text-white"><span class="text-blue-300">fatorial</span>(\${frame.n})</div>
                                    <div class="text-[10px] font-mono \${frame.val === '?' ? 'text-gray-400 bg-black/50 px-2 py-1 rounded border border-white/10' : 'text-green-400 font-bold bg-green-500/10 border border-green-500/30 px-2 py-1 rounded shadow-[0_0_10px_rgba(74,222,128,0.2)]'}">
                                        \${frame.val === '?' ? (\`Retorno Pendente ( \${frame.n} * fac(\${frame.n-1}) )\`) : 'Retornando: ' + frame.val}
                                    </div>
                                </div>
                            \`;
                        });
                        container.innerHTML = html;
                        container.scrollTop = 0; // Keep top visible
                    }

                    function stepFac() {
                        const msg = document.getElementById('fac-msg');
                        const nVal = document.getElementById('fac-n-val');
                        
                        if (facState === 10) {
                            resetFac();
                            return;
                        }
                        
                        if(facState < 4) {
                            // PUSHING PHASE (from n=5 down to n=2)
                            nVal.innerText = \`// n = \${facN}\`;
                            hl(4);
                            stack.push({n: facN, val: '?'});
                            msg.innerHTML = \`<span class='text-yellow-400'>n (\${facN}) != 1</span>. Pausando execução atual.<br>Empilhando nova chamada para <span class='text-purple-400 font-bold'>fatorial(\${facN-1})</span>\`;
                            renderStack();
                            facN--;
                            facState++;
                        } else if(facState === 4) {
                            // BASE CASE n=1
                            nVal.innerText = \`// n = 1\`;
                            hl(2);
                            stack.push({n: 1, val: 1});
                            msg.innerHTML = "Chegamos ao <span class='text-green-400 font-bold'>CASO BASE (n == 1)</span>.<br>Retorna 1 direto, sem chamar nova função.";
                            renderStack();
                            facState++;
                        } else if(facState >= 5 && facState < 9) {
                            // POPPING PHASE
                            hl(4); 
                            const popped = stack.pop();
                            const currentTop = stack[stack.length - 1]; 
                            
                            if(currentTop) {
                                // Resolving
                                const calcVal = currentTop.n * popped.val;
                                msg.innerHTML = \`<span class='text-green-400'>fatorial(\${popped.n}) retornou \${popped.val}</span>. <br>Resolvendo pendência: <span class='text-white font-bold text-lg'>\${currentTop.n} * \${popped.val} = \${calcVal}</span>\`;
                                currentTop.val = calcVal;
                                nVal.innerText = \`// n = \${currentTop.n}\`;
                            }
                            
                            renderStack();
                            facState++;
                        } else if (facState === 9) {
                            // FINISHED
                            hl(0);
                            nVal.innerText = '';
                            const finalVal = stack.pop().val;
                            renderStack();
                            msg.innerHTML = "Pilha completamente esvaziada!<br>Todas as pendências resolvidas.";
                            msg.className = "font-bold text-green-400 text-[13px] leading-tight";
                            
                            const resBox = document.getElementById('fac-result');
                            resBox.innerText = finalVal;
                            resBox.className = 'text-5xl font-mono font-bold text-green-400 bg-green-500/10 px-10 py-4 rounded-xl border-2 border-green-500/50 shadow-[0_0_40px_rgba(74,222,128,0.3)] animate-bounce-short';
                            facState = 10;
                        }
                    }
                </script>
            `
        },
        {
            id: 903,
            title: "Aula 43: Fibonacci",
            duration: "60 min",
            objectives: ["Sequência", "Dupla Recursão", "Árvore de Chamadas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Fibonacci e a Árvore de Recursão</h2>
                    <p class="text-gray-300">
                        Cada número é a soma dos dois anteriores. Na programação, <code class="bg-black/50 px-1 rounded text-fuchsia-300">fib(n) = fib(n-1) + fib(n-2)</code> significa que a função se divide em DUAS a cada passo, criando subproblemas repetidos.
                    </p>
                    
                    <div class="lab-box border-fuchsia-500/30">
                        <div class="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
                            <h3 class="font-bold text-lg text-fuchsia-400"><i class="fas fa-sitemap mr-2"></i>Laboratório: Árvore de Chamadas</h3>
                            <div class="flex flex-wrap justify-center items-center gap-4">
                                <div class="text-sm">
                                    <label class="text-gray-400 mr-2">Calcular:</label>
                                    <select id="fib-n-select" class="bg-black/50 border border-white/20 rounded px-3 py-1.5 outline-none text-white focus:border-fuchsia-500 transition cursor-pointer">
                                        <option value="3">Fib(3)</option>
                                        <option value="4" selected>Fib(4)</option>
                                        <option value="5">Fib(5)</option>
                                    </select>
                                </div>
                                <button onclick="startFibTree()" class="btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-fuchsia-500/30"><i class="fas fa-play mr-2"></i>Gerar Árvore</button>
                                <button onclick="resetFibTree()" class="bg-white/10 hover:bg-white/20 py-1.5 px-3 text-sm rounded transition cursor-pointer"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                        
                        <div class="bg-black/40 rounded-xl border border-white/10 p-4 h-[350px] overflow-auto relative shadow-inner">
                            <div id="fib-tree-container" class="flex flex-col items-center justify-start min-w-[600px] w-full pt-4 h-full relative">
                                <div class="text-gray-500 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 italic">
                                    Selecione um número e clique em "Gerar Árvore"
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-4 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
                            <div class="flex-1 bg-black/50 px-4 py-3 rounded border border-white/5 flex items-center justify-between">
                                <span class="text-gray-400 uppercase tracking-widest text-xs">Total de Chamadas</span>
                                <span id="fib-call-count" class="font-bold text-fuchsia-400 text-2xl font-mono leading-none">0</span>
                            </div>
                            <div class="flex-1 bg-black/50 px-4 py-3 rounded border border-white/5 flex items-center justify-between">
                                <span class="text-gray-400 uppercase tracking-widest text-xs">Resultado</span>
                                <span id="fib-result-val" class="font-bold text-green-400 text-2xl font-mono leading-none">-</span>
                            </div>
                        </div>
                        <div class="bg-rose-500/10 border-l-4 border-rose-500 p-3 mt-4 rounded-r">
                            <p class="text-xs text-rose-300">
                                <i class="fas fa-lightbulb text-rose-400 mr-2"></i><strong>Note o desperdício:</strong> Os mesmos cálculos (ex: Fib(2)) são refeitos várias vezes. Isso mostra o alto custo de uma recursão ingênua!
                            </p>
                        </div>
                    </div>
                </div>

                <style>
                    .fib-node { transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
                    .fib-line { transform-origin: top left; z-index: 0; pointer-events: none; }
                </style>
                <script>
                    var fibCallCount = 0;
                    var fibQueue = [];
                    var fibTimer = null;
                    const fibContainer = document.getElementById('fib-tree-container');
                    
                    function resetFibTree() {
                        clearTimeout(fibTimer);
                        fibCallCount = 0;
                        fibQueue = [];
                        fibContainer.innerHTML = \`<div class="text-gray-500 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 italic">Selecione um número e clique em "Gerar Árvore"</div>\`;
                        document.getElementById('fib-call-count').innerText = '0';
                        document.getElementById('fib-result-val').innerText = '-';
                    }

                    function calculateFib(n) {
                        if(n <= 1) return n;
                        return calculateFib(n-1) + calculateFib(n-2);
                    }

                    // Structure generation
                    function buildFibTreeStruct(n, x, y, width, idStr, pX=null, pY=null) {
                        let node = { n: n, x: x, y: y, pX: pX, pY: pY, id: idStr, left: null, right: null };
                        if (n > 1) {
                            node.left = buildFibTreeStruct(n-1, x - width/2, y + 65, width/2.2, idStr + 'L', x, y);
                            node.right = buildFibTreeStruct(n-2, x + width/2, y + 65, width/2.2, idStr + 'R', x, y);
                        }
                        return node;
                    }

                    function enqueueFibNodes(node) {
                        fibQueue.push(node);
                        if(node.left) enqueueFibNodes(node.left);
                        if(node.right) enqueueFibNodes(node.right);
                    }

                    function startFibTree() {
                        resetFibTree();
                        fibContainer.innerHTML = '<div id="fib-canvas" class="w-[800px] h-[350px] relative mx-auto"></div>'; // Fixed size canvas centered
                        
                        const n = parseInt(document.getElementById('fib-n-select').value);
                        
                        // Root at 50% width
                        const root = buildFibTreeStruct(n, 50, 20, 30, 'root');
                        enqueueFibNodes(root);
                        
                        drawNextFibNode();
                        setTimeout(() => {
                           document.getElementById('fib-result-val').innerText = calculateFib(n);
                        }, 500);
                    }

                    function drawNextFibNode() {
                        if (fibQueue.length === 0) return;
                        
                        const node = fibQueue.shift();
                        fibCallCount++;
                        document.getElementById('fib-call-count').innerText = fibCallCount;
                        
                        const canvas = document.getElementById('fib-canvas');
                        
                        // Draw line to parent first (if it has one)
                        if (node.pX !== null && node.pY !== null) {
                            // Convert percentages to roughly pixels for line math
                            const canvasW = 800; // matching wrapper w-[800px]
                            const x1 = (node.pX / 100) * canvasW;
                            const y1 = node.pY + 20; // offset from parent center down
                            const x2 = (node.x / 100) * canvasW;
                            const y2 = node.y + 10;
                            
                            const length = Math.sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1));
                            const angle  = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
                            
                            const line = document.createElement('div');
                            line.className = 'fib-line absolute h-[2px] bg-white/20 animate-fade-in';
                            line.style.width = length + 'px';
                            line.style.left = x1 + 'px';
                            line.style.top = y1 + 'px';
                            line.style.transform = \`rotate(\${angle}deg)\`;
                            canvas.appendChild(line);
                        }

                        // Determine type/color
                        const isBase = (node.n <= 1);
                        const bgColor = isBase ? 'bg-green-500/20 border-green-400 text-green-300' : 'bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-100';
                        const shadow = isBase ? 'shadow-[0_0_15px_rgba(74,222,128,0.4)]' : 'shadow-[0_0_15px_rgba(217,70,239,0.4)]';
                        const scaleIn = isBase ? 'animate-bounce-short' : 'animate-fade-in';
                        
                        // Create Node HTML
                        const nodeEl = document.createElement('div');
                        nodeEl.id = 'fib-node-' + node.id;
                        nodeEl.className = \`fib-node absolute flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 \${bgColor} \${shadow} \${scaleIn} z-10 text-xs md:text-sm font-bold font-mono\`;
                        nodeEl.style.left = \`calc(\${node.x}% - 24px)\`;
                        nodeEl.style.top = \`\${node.y}px\`;
                        
                        // Small label for the function call
                        const labelHtml = \`<span class="text-[9px] \${isBase ? 'text-green-500/70' : 'text-fuchsia-300/70'} absolute -top-5 bg-black/50 px-1 rounded whitespace-nowrap">F(\${node.n})</span>\`;
                        nodeEl.innerHTML = labelHtml + (isBase ? node.n : '...');
                        
                        if (!isBase) {
                             // Update value visually slightly later to simulate return
                             setTimeout(() => {
                                 const el = document.getElementById('fib-node-' + node.id);
                                 if(el) {
                                     el.innerHTML = labelHtml + calculateFib(node.n);
                                     el.className = el.className.replace('text-fuchsia-100', 'text-fuchsia-300').replace('bg-fuchsia-500/20', 'bg-purple-600/30');
                                 }
                             }, 1200);
                        }

                        canvas.appendChild(nodeEl);
                        
                        fibTimer = setTimeout(drawNextFibNode, isBase ? 100 : 250);
                    }
                </script>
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
                    <p class="text-gray-300">
                        O que acontece se <strong>esquecermos o Caso Base</strong>? A função chamará a si mesma infinitamente, enchendo a Memória RAM até o navegador ou sistema operacional forçar a parada (Crash).
                    </p>
                    
                    <div class="lab-box border-red-500/30 relative overflow-hidden" id="crash-sim-box">
                        <div class="flex items-center justify-between mb-4 relative z-10">
                            <h3 class="font-bold text-lg text-red-500"><i class="fas fa-radiation mr-2"></i>Laboratório: Crash Simulator</h3>
                            <button onclick="startCrash()" id="btn-crash" class="bg-red-600 hover:bg-red-500 text-white py-1 px-4 text-sm rounded shadow-[0_0_15px_rgba(220,38,38,0.5)] transition font-bold"><i class="fas fa-bomb mr-2"></i>Executar Loop Infinito</button>
                        </div>
                        
                        <div class="grid md:grid-cols-2 gap-6 relative z-10">
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">funcao</span> falhaCatastrofica()<br>
                                &nbsp;&nbsp;<span class="syntax-comment">// Ops! Esqueci o caso base...</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">retorne</span> falhaCatastrofica()<br>
                                <span class="syntax-keyword">fimfuncao</span>
                                
                                <div class="mt-8 text-center">
                                    <div class="text-xs text-gray-500 uppercase tracking-widest mb-1">Uso de Memória RAM</div>
                                    <div class="w-full h-4 bg-black rounded-full overflow-hidden border border-white/10 relative">
                                        <div id="ram-bar" class="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-600 w-[0%] transition-all duration-75"></div>
                                    </div>
                                    <div id="ram-text" class="text-xs font-mono mt-1 text-gray-400">0 MB / 8000 MB</div>
                                </div>
                            </div>
                            
                            <div class="bg-black/80 rounded-xl border border-red-500/20 p-4 h-[200px] flex flex-col justify-end relative shadow-inner overflow-hidden">
                                <div id="crash-stack" class="flex flex-col-reverse gap-1 overflow-visible w-full absolute bottom-0 max-h-full">
                                    <!-- Stack items -->
                                </div>
                                <div id="crash-overlay" class="absolute inset-0 bg-red-600/30 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300" style="z-index: -1;">
                                    <i class="fas fa-skull text-6xl text-red-500 drop-shadow-[0_0_20px_rgba(220,38,38,1)] animate-bounce"></i>
                                    <span class="mt-4 font-bold text-white text-xl uppercase tracking-widest drop-shadow-md">Stack Overflow</span>
                                    <button onclick="resetCrash()" class="mt-4 bg-white text-red-600 px-4 py-1 rounded text-sm font-bold shadow-lg hover:bg-gray-200 transition">Reset System</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    var crashInterval;
                    var ramUsage = 0;
                    var stackFrames = 0;
                    
                    function resetCrash() {
                        clearInterval(crashInterval);
                        ramUsage = 0;
                        stackFrames = 0;
                        document.getElementById('ram-bar').style.width = '0%';
                        document.getElementById('ram-text').innerText = '0 MB / 8000 MB';
                        document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-gray-400';
                        document.getElementById('crash-stack').innerHTML = '';
                        document.getElementById('crash-overlay').classList.replace('opacity-100', 'opacity-0');
                        setTimeout(() => document.getElementById('crash-overlay').style.zIndex = '-1', 300);
                        document.getElementById('crash-sim-box').classList.remove('animate-pulse');
                        const btn = document.getElementById('btn-crash');
                        btn.disabled = false;
                        btn.className = "bg-red-600 hover:bg-red-500 text-white py-1 px-4 text-sm rounded shadow-[0_0_15px_rgba(220,38,38,0.5)] transition font-bold";
                    }

                    function startCrash() {
                        const btn = document.getElementById('btn-crash');
                        btn.disabled = true;
                        btn.className = "bg-gray-600 text-gray-400 py-1 px-4 text-sm rounded cursor-not-allowed";
                        document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-gray-400';
                        
                        const stackContainer = document.getElementById('crash-stack');
                        stackContainer.innerHTML = '';
                        ramUsage = 0;
                        stackFrames = 0;
                        
                        crashInterval = setInterval(() => {
                            // Add memory
                            ramUsage += Math.floor(Math.random() * 300) + 100;
                            const percent = Math.min((ramUsage / 8000) * 100, 100);
                            
                            document.getElementById('ram-bar').style.width = percent + '%';
                            document.getElementById('ram-text').innerText = Math.min(ramUsage, 8000) + ' MB / 8000 MB';
                            
                            // Visual effects as memory fills
                            if(percent > 50) document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-yellow-500 font-bold';
                            if(percent > 80) document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-red-500 font-bold animate-pulse';
                            if(percent > 90) document.getElementById('crash-sim-box').classList.add('animate-pulse');
                            
                            // Add stack frame visual
                            stackFrames++;
                            const frame = document.createElement('div');
                            frame.className = 'w-full h-4 bg-red-500/30 border-b border-red-500/50 text-[10px] font-mono leading-none flex items-center justify-center text-red-200 flex-shrink-0';
                            frame.innerText = 'stack_frame_0x' + Math.floor(Math.random()*99999).toString(16).padStart(5, '0');
                            stackContainer.appendChild(frame);
                            
                            // Keep max 20 visual frames so DOM doesn't actually crash
                            if(stackContainer.children.length > 20) {
                                stackContainer.removeChild(stackContainer.firstChild);
                            }
                            
                            // Check for crash
                            if (ramUsage >= 8000) {
                                clearInterval(crashInterval);
                                document.getElementById('crash-overlay').style.zIndex = '50';
                                document.getElementById('crash-overlay').classList.replace('opacity-0', 'opacity-100');
                                document.getElementById('ram-text').innerText = 'FATAL ERROR: STACK OVERFLOW';
                                document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-red-500 font-bold text-center border border-red-500 bg-red-500/20 px-2 py-1 rounded inline-block';
                            }
                        }, 50);
                    }
                </script>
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
                    <p class="text-gray-300">
                        O objetivo é mover todos os discos da Torre A para a Torre C. 
                        <strong>Regra de ouro:</strong> Um disco maior nunca pode ficar sobre um disco menor.
                    </p>
                    
                    <div class="lab-box border-indigo-500/30">
                        <div class="flex items-center justify-between mb-8">
                            <h3 class="font-bold text-lg text-indigo-400"><i class="fas fa-chess-rook mr-2"></i>Laboratório: Torre de Hanoi</h3>
                            <button onclick="solveHanoi()" id="btn-solve-hanoi" class="btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-indigo-500/30"><i class="fas fa-robot mr-2"></i>Resolver com Recursão</button>
                        </div>
                        
                        <div class="flex justify-center gap-6 md:gap-16 relative h-[220px]" id="hanoi-container">
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(0)">
                                <div class="w-3 mb-full h-36 bg-white/20 absolute bottom-0 rounded-t shadow-inner"></div>
                                <div id="hanoi-tower-0" class="flex flex-col-reverse items-center justify-start w-full absolute bottom-0 gap-1 pb-1 pointer-events-none z-10">
                                    <!-- Discos iniciais -->
                                </div>
                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre A</div>
                             </div>
                             
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(1)">
                                <div class="w-3 mb-full h-36 bg-white/20 absolute bottom-0 rounded-t shadow-inner"></div>
                                <div id="hanoi-tower-1" class="flex flex-col-reverse items-center justify-start w-full absolute bottom-0 gap-1 pb-1 pointer-events-none z-10"></div>
                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre B</div>
                             </div>
                             
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(2)">
                                <div class="w-3 mb-full h-36 bg-white/20 absolute bottom-0 rounded-t shadow-inner"></div>
                                <div id="hanoi-tower-2" class="flex flex-col-reverse items-center justify-start w-full absolute bottom-0 gap-1 pb-1 pointer-events-none z-10"></div>
                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre C <i class="fas fa-flag-checkered ml-1 text-green-400/80"></i></div>
                             </div>
                        </div>
                        
                        <div class="mt-20 bg-black/60 p-4 rounded-xl border border-white/10 flex justify-between items-center h-24 shadow-inner relative">
                            <div class="font-mono text-xs text-indigo-300 w-full h-full flex flex-col justify-center leading-relaxed" id="hanoi-log">
                                <span>Aguardando movimento...<br>Clique em uma torre para selecionar o disco do topo, depois clique em outra torre para mover.</span>
                            </div>
                            <div class="flex flex-col items-end ml-4 border-l border-white/10 pl-6 h-full justify-center">
                                <span class="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Movimentos</span>
                                <span id="hanoi-moves" class="text-3xl font-mono font-bold text-white leading-none">0</span>
                                <button onclick="resetHanoi()" class="mt-2 text-[10px] text-gray-400 bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded transition uppercase"><i class="fas fa-redo mr-1"></i>Resetar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <style>
                    .hanoi-disk { transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.2s; }
                    .hanoi-disk.selected { transform: translateY(-40px); filter: drop-shadow(0 0 15px rgba(255,255,255,0.6)); z-index: 50; }
                </style>    
                <script>
                    var hanoiTowers = [[3,2,1], [], []];
                    var hanoiMoves = 0;
                    var selectedTower = null;
                    var isHanoiSolving = false;
                    
                    const diskWidths = {
                        3: 'w-[90%] md:w-28 bg-indigo-700 h-6',
                        2: 'w-[70%] md:w-20 bg-purple-600 h-6',
                        1: 'w-[50%] md:w-12 bg-violet-500 h-6'
                    };

                    function renderHanoi() {
                        for(let i=0; i<3; i++) {
                            const tDiv = document.getElementById('hanoi-tower-'+i);
                            tDiv.innerHTML = '';
                            
                            hanoiTowers[i].forEach((diskSize, idx) => {
                                const d = document.createElement('div');
                                d.className = \`hanoi-disk rounded \${diskWidths[diskSize]} shadow-md border border-white/20\`;
                                
                                // if this is the top disk of the selected tower
                                if (selectedTower === i && idx === hanoiTowers[i].length - 1) {
                                    d.classList.add('selected');
                                }
                                tDiv.appendChild(d);
                            });
                        }
                        document.getElementById('hanoi-moves').innerText = hanoiMoves;
                        
                        // Check win
                        if (hanoiTowers[2].length === 3 && !isHanoiSolving) {
                            document.getElementById('hanoi-log').innerHTML = '<span class="text-green-400 font-bold text-lg"><i class="fas fa-trophy mr-2 text-yellow-400"></i>Você venceu! Torre concluída com sucesso.</span>';
                        }
                    }

                    function clickTower(tIndex) {
                        if (isHanoiSolving) return;
                        const log = document.getElementById('hanoi-log');
                        
                        // Selecting a disk
                        if (selectedTower === null) {
                            if (hanoiTowers[tIndex].length === 0) return; // empty tower
                            selectedTower = tIndex;
                            log.innerHTML = \`<span class="text-gray-400">Disco selecionado da Torre \${['A','B','C'][tIndex]}.<br>Selecione a torre de destino para o movimento.</span>\`;
                        } 
                        // Moving a disk
                        else {
                            if (selectedTower === tIndex) {
                                // deselect
                                selectedTower = null;
                                log.innerHTML = \`<span class="text-gray-400">Seleção cancelada.</span>\`;
                            } else {
                                const movingDisk = hanoiTowers[selectedTower][hanoiTowers[selectedTower].length - 1];
                                const targetTopDisk = hanoiTowers[tIndex][hanoiTowers[tIndex].length - 1] || 999;
                                
                                if (movingDisk > targetTopDisk) {
                                    log.innerHTML = \`<span class="text-red-400 font-bold bg-red-500/10 px-2 py-1 rounded inline-block"><i class="fas fa-times-circle mr-1"></i>Movimento Inválido: Não pode colocar disco maior sobre menor!</span>\`;
                                    selectedTower = null;
                                } else {
                                    // Valid move
                                    hanoiTowers[tIndex].push(hanoiTowers[selectedTower].pop());
                                    hanoiMoves++;
                                    log.innerHTML = \`<span class="text-indigo-300">Disco movido para Torre \${['A','B','C'][tIndex]}.</span>\`;
                                    selectedTower = null;
                                }
                            }
                        }
                        renderHanoi();
                    }

                    function resetHanoi() {
                        isHanoiSolving = false;
                        hanoiTowers = [[3,2,1], [], []];
                        hanoiMoves = 0;
                        selectedTower = null;
                        document.getElementById('hanoi-log').innerHTML = '<span>Aguardando movimento...<br>Clique em uma torre para selecionar o disco.</span>';
                        document.getElementById('btn-solve-hanoi').disabled = false;
                        document.getElementById('btn-solve-hanoi').className = "btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-indigo-500/30 transition";
                        renderHanoi();
                    }

                    // Auto Solve
                    var solveMoves = [];
                    function hanoiRecursive(n, source, target, auxiliary) {
                        if (n > 0) {
                            hanoiRecursive(n - 1, source, auxiliary, target);
                            solveMoves.push({s: source, t: target, d: n});
                            hanoiRecursive(n - 1, auxiliary, target, source);
                        }
                    }

                    function solveHanoi() {
                        resetHanoi();
                        isHanoiSolving = true;
                        
                        const btn = document.getElementById('btn-solve-hanoi');
                        btn.disabled = true;
                        btn.className = "bg-gray-600 text-gray-400 py-1.5 px-4 text-sm rounded cursor-not-allowed";
                        
                        solveMoves = [];
                        hanoiRecursive(3, 0, 2, 1); // 3 disks from A(0) to C(2) auxiliary B(1)
                        
                        let moveIdx = 0;
                        const log = document.getElementById('hanoi-log');
                        
                        function executeNextMove() {
                            if (!isHanoiSolving) return; // user cancelled/reset
                            
                            if (moveIdx >= solveMoves.length) {
                                log.innerHTML = '<span class="text-green-400 font-bold bg-green-500/10 px-3 py-2 rounded inline-block border border-green-500/30"><i class="fas fa-robot mr-2"></i>Resolução Automática Concluída! <br><span class="text-xs text-green-500 font-normal">O algoritmo recursivo encontrou a solução com (2^n - 1) = 7 movimentos perfeitos.</span></span>';
                                isHanoiSolving = false;
                                return;
                            }
                            
                            const move = solveMoves[moveIdx];
                            
                            // Visual highlight select
                            selectedTower = move.s;
                            renderHanoi();
                            log.innerHTML = \`<span class="text-purple-400">Passo Recursivo \${moveIdx+1}/7:<br><i class="fas fa-arrow-right mx-2"></i>Mover disco do topo da Torre \${['A','B','C'][move.s]} para Torre \${['A','B','C'][move.t]}</span>\`;
                            
                            setTimeout(() => {
                                if (!isHanoiSolving) return;
                                // actual move
                                hanoiTowers[move.t].push(hanoiTowers[move.s].pop());
                                hanoiMoves++;
                                selectedTower = null;
                                renderHanoi();
                                
                                moveIdx++;
                                setTimeout(executeNextMove, 800); // Wait bit before next move select
                            }, 500); // Time moving disc is selected
                        }
                        
                        executeNextMove();
                    }

                    // Initial render safely after DOM load
                    setTimeout(renderHanoi, 100);
                </script>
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


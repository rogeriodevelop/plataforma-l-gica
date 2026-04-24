export const module1 = {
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
                                        <h4 class="font-bold mb-3 text-purple-400">💻 Python</h4>
                                        <div class="font-mono text-sm space-y-2">
                                            <div class="bg-black/30 p-2 rounded">
                                                <div class="text-gray-400">estaChovendo = <span class="text-green-400">True</span></div>
                                                <div class="text-gray-400">levoGuardaChuva = <span class="text-red-400">False</span></div>
                                                <div class="text-cyan-400 mt-2">if estaChovendo:</div>
                                                <div class="pl-4 text-green-400">levoGuardaChuva = True</div>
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
5."></textarea>
                                <button onclick="checkDecomposition()" class="mt-3 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                    Verificar
                                </button>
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
                                                            </div>
                        </div>
                    `
                },
                {
                    id: 103,
                    title: "Aula 3: Representação de Algoritmos",
                    duration: "60 min",
                    objectives: ["Diagramas de fluxo", "Pseudocódigo", "Linguagem natural estruturada", "Python"],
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
                                                                                <div class="px-4 py-2 bg-blue-500/30 border border-blue-500">Entrada</div>
                                                                                <div class="px-4 py-2 bg-purple-500/30 border border-purple-500">Processo</div>
                                                                                <div class="px-4 py-2 bg-red-500/30 border border-red-500 rounded-full">Fim</div>
                                    </div>
                                </div>
                                <div class="glass-card p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-2 text-orange-400">3. Pseudocódigo</h3>
                                    <p class="text-sm text-gray-400 mb-3">Python estruturado</p>
                                    <div class="text-xs code-editor p-3">
                                        <span class="syntax-comment"># OlaPrograma</span><br>
                                        <span class="syntax-keyword">inicio</span><br>
                                        &nbsp;&nbsp;<span class="syntax-keyword">print</span>(<span class="syntax-string">"Olá"</span>)<br>
                                        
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
                                                                                        <div class="px-3 py-1 bg-blue-500/30 border border-blue-500">Ler n</div>
                                                                                        <div class="w-12 h-12 bg-yellow-500/30 border border-yellow-500 transform rotate-45 flex items-center justify-center">
                                                <span class="transform -rotate-45">n%2=0?</span>
                                            </div>
                                            <div class="text-xs text-gray-400">Sim↓ / Não→</div>
                                        </div>
                                    </div>
                                    
                                    <div class="bg-orange-500/10 p-3 rounded border border-orange-500/30">
                                        <h4 class="font-bold text-orange-400 mb-2 text-sm">3️⃣ Python</h4>
                                        <div class="code-editor text-xs">
                                            <div><span class="syntax-keyword">input</span>(n)</div>
                                            <div><span class="syntax-keyword">if</span> (n % 2 = 0)</div>
                                            <div class="pl-3"><span class="syntax-keyword">print</span>("Par")</div>
                                            <div><span class="syntax-keyword">else:</span></div>
                                            <div class="pl-3"><span class="syntax-keyword">print</span>("Ímpar")</div>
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
                    title: "Aula 4: Introdução ao Python",
                    duration: "60 min",
                    objectives: ["Sintaxe do Python", "Estrutura básica", "Primeiros comandos", "Compilação e execução"],
                    content: `
                        <div class="space-y-6">
                            <h2 class="text-3xl font-bold">Python: Pseudocódigo Estruturado</h2>
                            
                            <div class="code-editor p-6">
                                <div class="text-gray-500 mb-2"># Estrutura básica de um programa Python</div>
                                <div><span class="syntax-comment"># NomeDoPrograma</span></div>
                                <div class="mt-2 text-gray-500"># Variáveis</div>
                                                                <div class="pl-4 text-gray-400"># ex: nome = ""</div>
                                <div class="mt-2 text-gray-500"># Código principal</div>
                                                                <div class="pl-4 text-gray-400"># seu código aqui</div>
                                                            </div>

                            <div class="grid md:grid-cols-2 gap-6">
                                <div class="glass p-6 rounded-xl">
                                    <h3 class="text-lg font-bold mb-3 text-green-400">Regras de Sintaxe</h3>
                                    <ul class="space-y-2 text-sm">
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Não usar acentos em nomes de variáveis</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Comandos em minúsculo (<code>if</code>, <code>for</code>, <code>while</code>)</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Usar aspas para textos: <code>"texto"</code></span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Usar ponto decimal: <code>nota = 10.5</code></span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check text-green-400 mt-1"></i>
                                            <span>Indentar blocos com 4 espaços</span>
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
                                            <span>Nome de variável começando com número</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Usar vírgula ao invés de ponto em decimais</span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Esquecer os dois-pontos após <code>if</code>, <code>else</code>, <code>for</code></span>
                                        </li>
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-times text-red-400 mt-1"></i>
                                            <span>Usar = em vez de ←</span>
                                        </li>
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
                                        <p class="text-sm text-gray-400">Formalizar a solução usando estrutura do Python</p>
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
                                            <div class="code-editor text-xs">area = 3.14 * raio * raio</div>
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
                                            <div class="code-editor">salario_mensal = 2500.5</div>
                                            <div class="code-editor">idade_aluno = 18</div>
                                            <div class="code-editor">nota_final = 9.5</div>
                                        </div>
                                        <p class="text-xs text-gray-400 mt-2">Fácil entender o propósito!</p>
                                    </div>
                                    
                                    <div class="bg-red-500/10 p-4 rounded border-2 border-red-500/30">
                                        <h4 class="font-bold text-red-400 mb-2">❌ Nomes Vagos</h4>
                                        <div class="space-y-2 text-sm">
                                            <div class="code-editor">x = 10.5</div>
                                            <div class="code-editor">valor = 0</div>
                                            <div class="code-editor">a1 = 4.2</div>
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
                                    <p class="text-xs mt-2"><strong>Python:</strong> Maioria usa snake_case</p>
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
                                <p class="mb-4">O código abaixo contém <strong>4 erros</strong>. Reescreva-o corretamente em Python:</p>
                                <div class="code-editor p-4 text-sm mb-4">
                                    <div class="flex gap-3"><div class="text-red-400 line-through flex-1">escreva(Hello World)</div><div class="text-red-300 text-xs self-center">← Erro 1: use <code>print()</code> e coloque o texto entre aspas</div></div>
                                    <div class="flex gap-3"><div class="text-red-400 line-through flex-1">nota = 10,5</div><div class="text-red-300 text-xs self-center">← Erro 2: use ponto decimal: <code>nota = 10.5</code></div></div>
                                    <div class="flex gap-3"><div class="text-red-400 line-through flex-1">If nota >= 6:</div><div class="text-red-300 text-xs self-center">← Erro 3: Python usa <code>if</code> minúsculo</div></div>
                                    <div class="flex gap-3"><div class="text-red-400 line-through flex-1">    escreva("Aprovado")</div><div class="text-red-300 text-xs self-center">← Erro 4: use <code>print("Aprovado")</code></div></div>
                                </div>
                                <div class="bg-blue-500/10 border border-blue-500/30 rounded p-3 mb-4 text-sm">
                                    <strong class="text-blue-400">💡 Python:</strong> sem <code>inicio</code> nem <code>fimalgoritmo</code> — a indentação (espaços) define os blocos!
                                </div>
                                <textarea id="code-correction" class="w-full h-40 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="print(&quot;Hello World&quot;)
nota = 10.5
if nota >= 6:
    print(&quot;Aprovado&quot;)"></textarea>
                                <button onclick="checkCodeCorrection()" class="mt-3 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                    Verificar Correção
                                </button>
                                                            </div>

                            <div class="lab-box">
                                <h3 class="text-lg font-bold mb-3">Laboratório: Meu Primeiro Código</h3>
                                <p class="mb-4">Escreva um algoritmo que exiba "Olá, Mundo!" e seu nome:</p>
                                <textarea id="first-code" class="w-full h-48 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="# Apresentacao


    print(&quot;Olá, Mundo!&quot;)
    // Adicione seu nome aqui"></textarea>
                                <div class="flex gap-2 mt-3">
                                    <button onclick="runFirstCode()" class="px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition">
                                        <i class="fas fa-play mr-2"></i>Executar
                                    </button>
                                    <button onclick="saveFirstCode()" class="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition">
                                        <i class="fas fa-save mr-2"></i>Salvar
                                    </button>
                                </div>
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
                                    <p class="text-sm text-gray-400">Criar o pseudocódigo no Python</p>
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
                                <textarea id="project-code" class="w-full h-64 p-3 rounded bg-black/30 border border-white/20 text-white font-mono text-sm" placeholder="# CalculadoraMedia


    nota1, nota2, media: float


    // Escreva seu código aqui
    // 1. Ler nota1
    // 2. Ler nota2
    // 3. Calcular média ( (n1 + n2) / 2 )
    // 4. Mostrar resultado
    // 5. if media >= 6 ENTÃO escreva &quot;Aprovado&quot; SENÃO escreva &quot;Reprovado&quot;"></textarea>
                                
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
        };

export const module6 = {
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
                            <span class="syntax-keyword">def</span> pular(altura):<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">print</span>(f"Agachei...")<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">print</span>(f"Pulei {altura} metros!")<br>
                            <br>
                            <span class="syntax-comment"># Programa Principal</span><br>
                            pular(1.5)<br>
                            pular(2.0)<br>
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
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-oven" data-order="1">1. def AquecerForno():</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-mix" data-order="2">2. def MisturarMassa():</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-bake" data-order="3">3. def Assar(minutos):</div>
                                <div class="draggable-step p-3 bg-white/5 border border-white/10 rounded cursor-move hover:bg-white/10" draggable="true" ondragstart="dragRecipe(event)" id="step-cool" data-order="4">4. def Esfriar():</div>
                            </div>
                            
                            <div class="border-2 border-dashed border-pink-500/30 rounded p-4 min-h-[200px]" ondragover="allowDrop(event)" ondrop="dropRecipe(event)" id="recipe-target">
                                <p class="text-xs text-gray-500 text-center pointer-events-none">Arraste os passos para cá na ordem correta</p>
                            </div>
                        </div>
                        <button onclick="checkRecipe()" class="mt-4 btn-primary w-full py-2 rounded">Verificar Algoritmo</button>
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
                                                        <i class="fas fa-chevron-right absolute right-0 top-1/2 -translate-y-1/2 text-white/50"></i>
                        </div>

                        <div class="bg-pink-600 p-6 rounded-lg shadow-lg shadow-pink-600/50 flex flex-col items-center relative">
                            <div class="absolute -top-3 bg-pink-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Função</div>
                            <i class="fas fa-cog fa-spin text-4xl text-white/20 mb-2"></i>
                            <span class="font-bold font-mono">SOMAR(A, B)</span>
                        </div>

                        <div class="relative">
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
                                <span class="syntax-keyword">def</span> calcularArea(base, altura)<br>
                                <span class="syntax-keyword">inicio</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">var</span> area: real<br>
                                &nbsp;&nbsp;area <- <input type="text" id="code-gap" class="w-24 bg-transparent border-b border-white/50 outline-none text-center font-mono text-pink-300" placeholder="???"><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">return</span> area<br>
                                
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
                                <span class="text-blue-400">nome = "Global"</span><br><br>
                                <span class="syntax-keyword">def</span> teste():<br>
                                &nbsp;&nbsp;<span class="text-pink-400">nome = "Local"</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">print</span>(nome) <span class="text-gray-500"># Imprime "Local"</span><br>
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
<span class="text-gray-500"># Onde declarar para todos verem?</span><br>
                                <div id="var-movable" draggable="true" ondragstart="dragVar(event)" class="bg-pink-500/20 border border-pink-500/50 text-pink-300 px-2 rounded inline-block cursor-move hover:bg-pink-500/40 transition">
                                    segredo = 123
                                </div>
                                <br><br>
                                <span class="syntax-keyword">def</span> acessarDados():<br>
                                &nbsp;&nbsp;<span class="text-gray-500"># Tenta ler aqui dentro</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">print</span>(segredo)<br>
                                <br>
                                <span class="syntax-comment"># Programa Principal</span><br>
                                acessarDados()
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
                                <span class="syntax-keyword">def</span> calcular(preco):<br>
                                &nbsp;&nbsp;<span class="text-gray-500"># Problema 1: Variável com nome ruim</span><br>
                                &nbsp;&nbsp;<span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(1, this)" id="smell-1">imposto = preco * 0.10</span><br>
                                <br>
                                &nbsp;&nbsp;<span class="text-gray-500"># Problema 2: Número Mágico</span><br>
                                &nbsp;&nbsp;<span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(2, this)" id="smell-2">LIMITE_GRANDE = 1000</span><br>
                                &nbsp;&nbsp;if preco > LIMITE_GRANDE:<br>
                                &nbsp;&nbsp;&nbsp;&nbsp;imposto += 20<br>
                                <br>
                                &nbsp;&nbsp;<span class="text-gray-500"># Problema 3: Duplicação de Lógica</span><br>
                                &nbsp;&nbsp;<span class="cursor-pointer bg-red-500/20 text-red-300 px-1 rounded hover:bg-red-500/40 transition" onclick="fixSmell(3, this)" id="smell-3"><span class="syntax-keyword">print</span>(f"O valor é: {imposto}")</span><br>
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
};

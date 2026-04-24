export const module5 = {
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
                            <h3 class="font-bold mb-3"><i class="fas fa-code mr-2"></i>Sintaxe em Python</h3>
                            <div class="code-editor p-4 text-sm">
                                notas = [0] * 5  # Python: lista de 5 posições<br>
                                <span class="syntax-comment"># Guardando valor (Escrita)</span><br>
                                notas[0] = 10<br>
                                notas[1] = 8<br>
                                <br>
                                <span class="syntax-comment"># Lendo valor (Leitura)</span><br>
                                <span class="syntax-keyword">print</span>(notas[0])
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
                                <span class="syntax-keyword">for</span> i <span class="syntax-keyword">de</span> 0 <span class="syntax-keyword">ate</span> 4<span class="syntax-keyword">:</span><br>
                                &nbsp;&nbsp;<span class="syntax-comment">// 'i' muda a cada volta: 0, 1, 2...</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">print</span>( vetor[i] )<br>
                                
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
                                soma = 0<br>
                                <span class="syntax-keyword">for</span> i <span class="syntax-keyword">in</span> range(5):<br>
                                &nbsp;&nbsp;soma += vetor[i]<br>
                                <br>
                                <span class="syntax-keyword">print</span>(f"Total: {soma}")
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
                                maior = vetor[0] <span class="syntax-comment"># CORRIGIDO!</span><br>
                                <br>
                                <span class="syntax-keyword">for</span> i <span class="syntax-keyword">in</span> range(4):<br>
                                &nbsp;&nbsp;<span class="syntax-keyword">if</span> vetor[i] > maior:<br>
                                &nbsp;&nbsp;&nbsp;&nbsp;maior = vetor[i]<br>
                                &nbsp;&nbsp;<br>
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
                                matriz = [[0]*3 for _ in range(3)]<br>
                                matriz[1][1] = "X"<br>
                                <span class="syntax-keyword">print</span>(matriz[0][2])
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
                            <span class="syntax-keyword">for</span> linha <span class="syntax-keyword">in</span> range(3):<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">for</span> coluna <span class="syntax-keyword">in</span> range(3):<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">print</span>(matriz[linha][coluna])<br>
                            &nbsp;&nbsp;<br>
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
                                <input type="text" id="pass-check" class="w-full p-3 rounded bg-black/40 border border-white/20" placeholder="Digite uma senha for testar...">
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
};

export const module7 = {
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
                            <span class="syntax-keyword">for</span> i <span class="syntax-keyword">in</span> range(9):<br>
                            &nbsp;&nbsp;tabuleiro[i] = ""<br>
                            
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
                            <span class="syntax-keyword">while</span> (verdadeiro)<span class="syntax-keyword">:</span><br>
                            &nbsp;&nbsp;posicao = random(0, 8)<br>
                            &nbsp;&nbsp;<span class="syntax-keyword">if</span> (tabuleiro[posicao] == vazio)<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;jogar(posicao)<br>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">pare</span><br>
                            &nbsp;&nbsp;<br>
                            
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
};

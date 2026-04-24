export const module4 = {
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
                                <span class="syntax-keyword">var</span> energia: <span class="syntax-keyword">int</span><br>
                                energia = 100<br><br>
                                <span class="syntax-keyword">while</span> (energia > 0):<br>
                                &nbsp;&nbsp;<span class="syntax-comment"># Código repetido aqui</span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">print</span>("Minerando...")<br>
                                &nbsp;&nbsp;&nbsp;&nbsp;energia = energia - 20<br>
                                <span class="syntax-keyword">print</span>("Bateria esgotada!")<br>
                                </div>
                        </div>
                        <div class="bg-black/40 border border-yellow-500/30 p-6 rounded-xl flex flex-col justify-center items-center text-center relative overflow-hidden group">
                                                        <i class="fas fa-radiation-alt text-5xl text-yellow-500 mb-4 animate-[spin_4s_linear_infinite]"></i>
                            <h3 class="font-bold text-yellow-400 mb-2">Cuidado: O Loop Infinito!</h3>
                            <p class="text-sm text-gray-300">
                                Se você esquecer de alterar o valor da variável de controle dentro do laço (ex: reduzir a energia), a condição NUNCA se tornará Falsa. O programa vai repetir para sempre até travar!
                            </p>
                        </div>
                    </div>

                    <!-- Interactive Lab: Mineração -->
                    <div class="lab-box mt-8 border-yellow-500/50 relative overflow-hidden">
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
                                                                    <div class="w-full bg-gray-800 rounded-full h-3 border border-gray-700">
                                        <div id="miner-battery-bar" class="bg-gradient-to-r from-green-500 to-green-400 h-full rounded-full transition-all duration-300" style="width: 100%"></div>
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
                                                                            </div>
<div class="p-4 space-y-1">
                                        <div id="line-var" class="transition-colors px-2 py-0.5 rounded text-gray-400">energia = 100</div>
                                        <div id="line-while" class="transition-colors px-2 py-0.5 rounded text-purple-400 font-bold border-l-2 border-transparent">
                                            while (energia > 0): <span class="text-gray-500 font-normal ml-2"># atual: <span id="code-energy-val" class="text-white font-bold">100</span></span>
                                        </div>
                                        <div id="line-mine" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            print("Minerando Ouro")
                                        </div>
                                        <div id="line-decrease" class="transition-colors px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent">
                                            energia -= <span id="code-energy-calc">20</span>
                                        </div>
                                        <div id="line-finish" class="transition-colors px-2 py-0.5 rounded text-gray-400 border-l-2 border-transparent">
                                            print("Bateria esgotada!")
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
                            logMinerConsole(\`while(\${minerEnergy} > 0) -> FALSO\`, 'eval');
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
                        logMinerConsole(\`while(\${minerEnergy} > 0) -> VERDADEIRO\`, 'eval');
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
                                    // Step 4: Volta para verificar condição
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
                    <h2 class="text-3xl font-bold">Estrutura de Repetição (While)</h2>
                    <p class="text-lg text-gray-300">
                        O laço <strong>WHILE</strong> é usado para repetir um bloco de código enquanto uma condição for verdadeira. Diferente de outras linguagens que possuem o Do-While, em Python nós usamos o <code>while</code> inicializando as variáveis antes para garantir que o código seja executado <strong>pelo menos uma vez!</strong>
                    </p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6">
                            <h3 class="font-bold mb-4 text-orange-400"><i class="fas fa-undo-alt mr-2"></i>Como Funciona</h3>
                            <p class="text-sm mb-4 text-gray-300">Sabe quando um sistema pede a sua senha? O menu de digitar a senha <em>precisa</em> aparecer pelo menos a primeira vez para você digitar. Se errar, ele repete.</p>
                            <div class="code-editor p-4 text-sm">
                                senha = "" <span class="text-gray-500"># Inicializa a variável senha</span><br>
                                <span class="syntax-keyword">while</span> senha != "1234": <span class="text-gray-500"># Loop enquanto a senha for diferente de "1234"</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">print</span>("Digite a senha:")<br>
                                &nbsp;&nbsp;senha = <span class="syntax-keyword">input</span>() <span class="text-gray-500"># Atribui o valor digitado à variável senha</span><br>
                                <span class="syntax-keyword">print</span>("Cofre Aberto!")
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
                                                <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                            
                            <!-- Left: The Safe -->
                            <div class="flex-1 w-full bg-[#111] rounded-2xl border-4 border-gray-800 p-8 flex flex-col items-center shadow-2xl relative">
                                                                                                
                                <h3 class="text-xl font-bold mb-6 text-gray-300 font-mono tracking-widest uppercase">Segurança Máxima</h3>
                                
                                <!-- The Digital Safe Display -->
                                <div class="bg-black border-2 border-gray-700 w-full max-w-sm rounded p-4 mb-6 shadow-inner font-mono relative overflow-hidden">
                                    <!-- Scanline effect -->
                                                                        
                                    <div id="safe-display-text" class="text-green-500 font-bold text-center text-lg mb-2 z-20 relative animate-pulse">
                                        INSIRA A SENHA
                                    </div>
                                    <div class="flex gap-2 justify-center">
                                        <input type="password" id="safe-input" class="bg-gray-900 border border-green-500/50 text-green-500 text-center text-xl font-bold rounded w-32 py-2 focus:outline-none focus:border-green-400 focus:shadow-[0_0_10px_rgba(34,197,94,0.5)] z-20 relative tracking-[0.3em]" placeholder="****" maxlength="4">
                                        <button id="btn-submit-safe" onclick="window.trySafePassword()" class="bg-gray-800 hover:bg-gray-700 text-green-500 border border-green-500/50 px-4 rounded font-bold z-20 relative transition">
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
                                    Tente errar primeiro para ver o laço WHILE repetindo!
                                </div>
                            </div>

                            <!-- Right: The Code Execution -->
                            <div class="flex-1 w-full flex flex-col gap-4">
                                <div class="flex justify-between items-center mb-1">
                                    <span class="text-xs font-bold text-gray-400 uppercase tracking-widest"><i class="fas fa-cogs mr-2 text-orange-400"></i>Depurador (Debugger)</span>
                                    <button id="btn-start-safe" onclick="window.startSafeLoop()" class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 text-xs rounded shadow-lg shadow-indigo-500/20 transition-all active:scale-95 font-bold">Iniciar Laço</button>
                                </div>
                                
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col relative w-full h-[240px]">
                                    <!-- Overlay to prevent interaction before started -->
                                    <div id="safe-code-overlay" class="absolute inset-0 bg-black/70 z-10 flex items-center justify-center backdrop-blur-[1px] transition-opacity duration-500">
                                        <span class="text-indigo-300 font-bold bg-indigo-950/50 border border-indigo-500/30 px-4 py-2 rounded-full animate-pulse shadow-lg">Aguardando Início...</span>
                                    </div>
                                    
                                    <div class="p-4 space-y-1 z-0 absolute w-full left-0 top-0 overflow-x-auto">
                                        <div id="line-r-var" class="transition-colors px-2 py-0.5 rounded text-gray-400 border-l-2 border-transparent whitespace-nowrap">
                                            senha = "" <span class="text-gray-600"># Inicializa a variável senha</span>
                                        </div>
                                        <div id="line-r-start" class="transition-colors px-2 py-0.5 rounded text-orange-400 font-bold border-l-2 border-transparent flex items-center gap-2 whitespace-nowrap">
                                            <span>while <span id="code-pwd-val" class="text-white">senha</span> != "1234":</span>
                                            <span class="text-gray-600 font-normal text-xs ml-2"># Loop enquanto a senha for diferente</span>
                                            <span id="code-pwd-res" class="opacity-0 transition-opacity"></span>
                                        </div>
                                        <div id="line-r-prompt" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent whitespace-nowrap">
                                            print("Digite a senha:")
                                        </div>
                                        <div id="line-r-read" class="transition-colors px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent flex items-center gap-2 whitespace-nowrap">
                                            <span>senha = input(<span id="code-pwd-input" class="text-white font-bold"></span>)</span>
                                            <span class="text-gray-600 text-xs ml-2"># Atribui o valor digitado</span>
                                        </div>
                                        <div id="line-r-finish" class="transition-colors px-2 py-0.5 rounded text-green-400 font-bold border-l-2 border-transparent whitespace-nowrap">
                                            print("Cofre Aberto!")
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
                    window.safeLoopRunning = false;
                    window.safeTries = 0;

                    window.logSafeConsole = function(msg, type='normal') {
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
                    window.highlightLineSafe = function(id, duration=400) {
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

                    window.startSafeLoop = function() {
                        if (window.safeLoopRunning) return;
                        window.safeLoopRunning = true;
                        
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
                        
                        window.logSafeConsole("Iniciando Laço...", 'eval');
                        
                        // Enable input immediately so user doesn't feel stuck
                        input.disabled = false;
                        btn.disabled = false;
                        input.focus();
                        
                        window.executeSafeLoopStep();
                    }
                    
                    window.executeSafeLoopStep = function() {
                        // 1. repita
                        window.highlightLineSafe('line-r-start', 500);
                        
                        setTimeout(() => {
                            // 2. escreva("Digite a senha:")
                            window.highlightLineSafe('line-r-prompt', 400);
                            window.logSafeConsole("Digite a senha:", 'normal');
                            document.getElementById('safe-display-text').innerText = "INSIRA A SENHA";
                            document.getElementById('safe-display-text').classList.replace('text-red-500', 'text-green-500');
                            
                            setTimeout(() => {
                                // 3. leia(senha) -> Wait for user input
                                window.highlightLineSafe('line-r-read', 0); // Stays active waiting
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

                    window.trySafePassword = function() {
                        const input = document.getElementById('safe-input');
                        const btnSubmit = document.getElementById('btn-submit-safe');
                        const pwd = input.value;
                        
                        if(pwd === '') return;
                        
                        window.safeTries++;
                        
                        input.disabled = true;
                        btnSubmit.disabled = true;
                        document.getElementById('code-pwd-input').classList.remove('animate-pulse');
                        document.getElementById('code-pwd-input').innerText = \`"\${pwd}"\`;
                        document.getElementById('code-pwd-val').innerText = \`"\${pwd}"\`;
                        
                        window.logSafeConsole(\`Usuário digitou: \${pwd}\`, 'action');
                        
                        setTimeout(() => {
                            // 4. while check
                            window.highlightLineSafe('line-r-start', 800);
                            
                            const resBadge = document.getElementById('code-pwd-res');
                            resBadge.classList.replace('opacity-0', 'opacity-100');
                            
                            if (pwd === "1234") {
                                // SUCCESS (Condition Matched, loop ends!)
                                resBadge.innerText = "FALSO (Sai do laço)";
                                resBadge.className = "text-xs bg-green-900/50 px-1 rounded text-green-400 font-bold border border-green-500/50 opacity-100 transition-opacity ml-2";
                                window.logSafeConsole(\`while ("\${pwd}" != "1234") -> FALSO (Sai do laço)\`, 'eval');
                                
                                setTimeout(() => {
                                    window.highlightLineSafe('line-r-finish', 0); // Stays active
                                    window.logSafeConsole("Cofre Aberto!", 'action');
                                    
                                    document.getElementById('safe-display-text').innerText = "ACESSO LIBERADO";
                                    document.getElementById('safe-display-text').className = "text-white font-bold text-center text-lg mb-2 z-20 relative animate-pulse shadow-[0_0_10px_white]";
                                    
                                    // Animate handle
                                    document.getElementById('safe-handle').style.transform = "rotate(-90deg)";
                                    setTimeout(() => {
                                        document.getElementById('safe-door-open').classList.replace('opacity-0', 'opacity-100');
                                    }, 800);
                                    
                                    setTimeout(() => {
                                        let msg = "Fantástico! Você usou a estrutura While.";
                                        if (window.safeTries === 1) msg += " Acertou de primeira!";
                                        else msg += \` Você viu o laço repetir \${window.safeTries} vezes.\`;
                                        
                                        showNotification(msg, 'success');
                                        markAsComplete();
                                        
                                        // Reset button appearance for replayability
                                        const startBtn = document.getElementById('btn-start-safe');
                                        startBtn.classList.remove('hidden');
                                        startBtn.innerText = "Reiniciar Cofre";
                                        window.safeLoopRunning = false;
                                        window.safeTries = 0;
                                        
                                    }, 1500);

                                }, 1000);

                            } else {
                                // FAIL (Condition False, loop repeats!)
                                resBadge.innerText = "VERDADEIRO (Repete!)";
                                resBadge.className = "text-xs bg-red-900/50 px-1 rounded text-red-400 font-bold border border-red-500/50 opacity-100 transition-opacity ml-2";
                                window.logSafeConsole(\`while ("\${pwd}" != "1234") -> VERDADEIRO (Repete!)\`, 'error');
                                
                                document.getElementById('safe-display-text').innerText = "SENHA INCORRETA";
                                document.getElementById('safe-display-text').className = "text-red-500 font-bold text-center text-lg mb-2 z-20 relative";
                                input.value = '';
                                
                                // Shake the safe
                                const safeBody = document.querySelector('.bg-\\[\\#111\\]');
                                safeBody.classList.add('animate-[shake_0.5s_ease-in-out]');
                                setTimeout(() => safeBody.classList.remove('animate-[shake_0.5s_ease-in-out]'), 500);
                                
                                setTimeout(() => {
                                    resBadge.classList.replace('opacity-100', 'opacity-0'); // Hide badge
                                    window.executeSafeLoopStep(); // Loop back
                                }, 1500);
                            }
                        }, 600);
                    }
                    
                    // Allow Enter key to submit password
                    document.addEventListener('keydown', function(event) {
                        const inputVal = document.getElementById('safe-input');
                        if (event.key === "Enter" && document.activeElement === inputVal && !inputVal.disabled) {
                            window.trySafePassword();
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
                             <span class="syntax-keyword">for</span> contador <span class="syntax-keyword">de</span> <span class="text-green-400">1</span> <span class="syntax-keyword">ate</span> <span class="text-blue-400">5</span> <span class="syntax-keyword">passo</span> <span class="text-purple-400">1</span><span class="syntax-keyword">:</span>
                        </div>
                    </div>

                    <!-- Interactive Lab: Esteira de Fábrica -->
                    <div class="lab-box mt-8 border-purple-500/50 relative overflow-hidden">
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
                                            c = 0  # contador
                                        </div>
                                        <div id="line-f-for" class="transition-colors px-2 py-0.5 rounded text-purple-400 border-l-2 border-transparent relative">
                                            for c in range(<span id="code-start" class="text-green-400">1</span>, <span id="code-end" class="text-blue-400">6</span>, <span id="code-step" class="text-purple-400">1</span>):
                                        </div>
                                        <div id="line-f-do" class="transition-colors px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            print(f"Produzindo caixa {c}")
                                        </div>
                                                        <div id="line-f-finish" class="transition-colors px-2 py-0.5 rounded text-gray-400 border-l-2 border-transparent">
                                            print("Lote concluído!")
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
                                contador = contador + <span class="text-green-400 font-bold">1</span>
                            </code>
                        </div>
                        <div class="glass p-6 border-l-4 border-green-500 relative overflow-hidden group">
                            <i class="fas fa-coins absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-green-500 group-hover:scale-110 transition-transform"></i>
                            <h3 class="font-bold text-green-400 mb-2 text-xl">Acumuladores (+X)</h3>
                            <p class="text-sm text-gray-300 mb-4">Servem para somar <em>valores variáveis</em>. Como um cofrinho que guarda notas diferentes.</p>
                            <code class="block bg-black/50 p-3 rounded font-mono text-sm border border-gray-700">
                                total = total + <span class="text-yellow-400 font-bold">valor_da_moeda</span>
                            </code>
                        </div>
                    </div>

                    <!-- Interactive Lab: Cofrinho -->
                    <div class="lab-box mt-8 border-pink-500/50 relative overflow-hidden">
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
                                                                        
                                    <!-- Animated dropping coins container -->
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
                                            valor_moeda = input("Digite o valor:")  <span id="code-coin-val" class="ml-2 text-xs bg-gray-800 px-1 rounded text-white opacity-0 transition-opacity"></span>
                                        </div>
                                                                                
                                        <div class="text-blue-400/50 text-xs mt-2 uppercase tracking-wider font-bold">O Contador (+1)</div>
                                        <div id="line-p-count" class="transition-colors px-2 py-0.5 rounded text-blue-300 border-l-2 border-transparent flex gap-2">
                                            qtd_moedas = qtd_moedas + 1 
                                            <span id="code-count-calc" class="text-xs bg-blue-900/50 border border-blue-500/30 px-1 rounded text-blue-200 opacity-0 transition-opacity whitespace-nowrap"></span>
                                        </div>
                                        
                                        <div class="text-green-400/50 text-xs mt-3 uppercase tracking-wider font-bold">O Acumulador (+X)</div>
                                        <div id="line-p-accum" class="transition-colors px-2 py-0.5 rounded text-green-300 border-l-2 border-transparent flex gap-2">
                                            total_dinheiro = total_dinheiro + valor_moeda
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
                                                                            </button>
                                </div>
                                
                                <div class="bg-black/80 rounded-lg border border-gray-700 font-mono text-sm overflow-hidden flex flex-col pt-2">
                                    <div class="px-4 pb-2 border-b border-gray-700">
                                        <span class="text-xs text-gray-400">tabuada.alg</span>
                                    </div>
                                    <div class="p-4 space-y-1 relative h-[140px]">
                                        <div id="line-t-for" class="px-2 py-0.5 rounded text-purple-400">
                                            for <span id="code-i" class="text-yellow-400 transition-colors">i</span> in range(1, 11):
                                        </div>
                                        <div id="line-t-calc" class="px-6 py-0.5 rounded text-blue-300 border-l-2 border-transparent relative">
                                            res = <span id="code-base">7</span> * <span id="code-i-val">i</span>
                                            <span id="anim-calc" class="absolute -right-6 text-green-400 font-bold opacity-0 transition-opacity whitespace-nowrap"></span>
                                        </div>
                                        <div id="line-t-print" class="px-6 py-0.5 rounded text-yellow-300 border-l-2 border-transparent">
                                            print(f"{<span id="code-base2">7</span>} x {<span id="code-i-val2">i</span>} = {<span id="code-res">res</span>}")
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
};

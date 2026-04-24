export const module2 = {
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
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-0" onclick="typeof allocateMemory === 'function' ? allocateMemory(0) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x00</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-1" onclick="typeof allocateMemory === 'function' ? allocateMemory(1) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x04</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-2" onclick="typeof allocateMemory === 'function' ? allocateMemory(2) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x08</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-3" onclick="typeof allocateMemory === 'function' ? allocateMemory(3) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x0C</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-4" onclick="typeof allocateMemory === 'function' ? allocateMemory(4) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x10</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-5" onclick="typeof allocateMemory === 'function' ? allocateMemory(5) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x14</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-6" onclick="typeof allocateMemory === 'function' ? allocateMemory(6) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x18</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-7" onclick="typeof allocateMemory === 'function' ? allocateMemory(7) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x1C</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-8" onclick="typeof allocateMemory === 'function' ? allocateMemory(8) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x20</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-9" onclick="typeof allocateMemory === 'function' ? allocateMemory(9) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x24</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-10" onclick="typeof allocateMemory === 'function' ? allocateMemory(10) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x28</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-11" onclick="typeof allocateMemory === 'function' ? allocateMemory(11) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x2C</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-12" onclick="typeof allocateMemory === 'function' ? allocateMemory(12) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x30</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-13" onclick="typeof allocateMemory === 'function' ? allocateMemory(13) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x34</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-14" onclick="typeof allocateMemory === 'function' ? allocateMemory(14) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x38</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
                                    <div class="memory-cell relative p-2 border border-white/10 rounded bg-white/5 transition-all duration-300" id="cell-15" onclick="typeof allocateMemory === 'function' ? allocateMemory(15) : null"><div class="text-[10px] text-gray-500 font-mono absolute top-1 left-1">0x3C</div><div class="text-sm font-bold mt-3 empty-text text-center text-gray-600">Vazio</div></div>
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
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span>: <span class="syntax-keyword">int</span></div>
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span> = <span class="syntax-number">0</span>    <span class="syntax-comment"># Game start</span></div>
                                        <div class="pl-4"><span class="syntax-string">pontuacao</span> = <span class="syntax-number">100</span>  <span class="syntax-comment"># Inimigo morto</span></div>
                                    </div>
                                </div>
                                
                                <div class="glass p-6 rounded-xl border-l-4 border-red-500 relative overflow-hidden">
                                    <div class="absolute -right-4 -top-4 opacity-10">
                                        <i class="fas fa-lock text-9xl"></i>
                                    </div>
                                    <h3 class="text-xl font-bold mb-3 text-red-400">Constantes</h3>
                                    <p class="text-sm text-gray-300 mb-4">São gavetas <strong class="text-red-400">trancadas a chave</strong>. Valor definido uma vez e nunca mais pode ser alterado.</p>
                                    
                                    <div class="code-editor p-4 text-sm font-mono">
                                        <div><span class="syntax-keyword">PI</span> = 3.14159</div>
                                        <div class="pl-4 text-red-400"># ERRO! Não pode alterar constante!</div>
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
                                                                                <div class="pl-4"><span class="syntax-string">nome</span>: <span class="syntax-keyword">str</span></div>
                                        <div class="pl-4"><span class="syntax-string">sobrenome</span>: <span class="syntax-keyword">str</span></div>
                                        <div class="pl-4"><span class="syntax-string">nomeCompleto</span>: <span class="syntax-keyword">str</span></div>
                                                                                <div class="pl-4 text-pink-300">nome = "João"</div>
                                        <div class="pl-4 text-pink-300">sobrenome = "Silva"</div>
                                        <div class="pl-4 text-gray-400 mt-2"># O símbolo + ou f-string junta os textos!</div>
                                        <div class="pl-4 text-pink-300 font-bold">nomeCompleto = f"{nome} {sobrenome}"</div>
                                        <div class="pl-4 mt-2 text-blue-300">print(nomeCompleto) <span class="text-gray-500"># Imprime: João Silva</span></div>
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
                                                            </div>
                        </div>
                    `
                }
            ]
        };


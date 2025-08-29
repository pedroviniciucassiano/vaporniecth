// ==========================================
// VAPORWAVE TERMINAL - NIETZSCHE EDITION
// ==========================================

// Terminal System
class VaporwaveTerminal {
    constructor() {
        this.output = document.getElementById('terminal-output');
        this.input = document.getElementById('terminal-input');
        this.currentDirectory = 'C:\\NIETZSCHE';
        this.commandHistory = [];
        this.historyIndex = 0;
        
        // ASCII Art
        this.asciiNietzsche = `
    ╔══════════════════════════════════════╗
    ║     _   _ _      _                   ║
    ║    | \\ | (_) ___| |_ _______  ___   ║
    ║    |  \\| | |/ _ \\ __|_  / __|/ __|  ║
    ║    | |\\  | |  __/ |_ / /\\__ \\ (__   ║
    ║    |_| \\_|_|\\___|\\__/___|___/\\___|  ║
    ║                                      ║
    ║    P H I L O S O P H E R  1.0        ║
    ╚══════════════════════════════════════╝`;

        this.nietzscheQuotes = [
            "Aquele que tem um porquê para viver pode suportar quase qualquer como.",
            "Sem música, a vida seria um erro.",
            "Deus está morto. Deus permanece morto. E nós o matamos.",
            "O que não me mata, me fortalece.",
            "Há sempre alguma loucura no amor. Mas há sempre também alguma razão na loucura.",
            "Torna-te quem tu és.",
            "A esperança é o pior dos males, pois prolonga o tormento do homem.",
            "Não há fatos eternos, como não há verdades absolutas.",
            "O homem é uma corda estendida entre o animal e o super-homem - uma corda sobre um abismo.",
            "É preciso ter caos dentro de si para dar à luz uma estrela dançante."
        ];

        this.philosophyData = {
            "ubermensch": "O Übermensch (Super-homem) é o objetivo da humanidade, aquele que cria seus próprios valores.",
            "eterno_retorno": "A ideia de que toda a existência recorre infinitamente, exatamente como foi.",
            "vontade_de_poder": "A força motriz fundamental de todos os seres vivos - o impulso de crescer, expandir e dominar.",
            "amor_fati": "Amor ao destino - a aceitação e afirmação total de tudo o que acontece na vida.",
            "niilismo": "A crença de que a vida não tem significado intrínseco ou propósito.",
            "alem_do_bem_e_mal": "A transcendência das noções tradicionais de moralidade para criar novos valores."
        };

        this.commands = {
            'help': () => this.showHelp(),
            'clear': () => this.clearTerminal(),
            'cls': () => this.clearTerminal(),
            'quote': () => this.showRandomQuote(),
            'philosophy': (args) => this.showPhilosophy(args),
            'about': () => this.showAbout(),
            'nietzsche': () => this.showNietzscheInfo(),
            'system': () => this.showSystemInfo(),
            'date': () => this.showDate(),
            'time': () => this.showTime(),
            'echo': (args) => this.echo(args),
            'matrix': () => this.startMatrix(),
            'glitch': () => this.activateGlitch(),
            'vaporwave': () => this.vaporwaveMode(),
            'dir': () => this.listDirectory(),
            'ls': () => this.listDirectory(),
            'whoami': () => this.whoAmI(),
            'hack': () => this.hackingSequence(),
            'ascii': () => this.showAsciiArt(),
            'wisdom': () => this.showWisdom(),
            'exit': () => this.exitTerminal()
        };

        this.initializeTerminal();
    }

    initializeTerminal() {
        this.showWelcomeMessage();
        
        // Input handler
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.processCommand(this.input.value);
                this.commandHistory.push(this.input.value);
                this.historyIndex = this.commandHistory.length;
                this.input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    this.input.value = this.commandHistory[this.historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.historyIndex < this.commandHistory.length - 1) {
                    this.historyIndex++;
                    this.input.value = this.commandHistory[this.historyIndex];
                } else {
                    this.historyIndex = this.commandHistory.length;
                    this.input.value = '';
                }
            }
        });

        // Keep focus on input
        document.addEventListener('click', () => {
            this.input.focus();
        });
    }

    showWelcomeMessage() {
        const welcome = `
${this.asciiNietzsche}

SISTEMA FILOSÓFICO v1.0 - 1985
Copyright (c) Future Past Systems

Inicializando módulos existenciais...
[OK] Vontade de Poder................CARREGADA
[OK] Eterno Retorno.................ATIVADO
[OK] Além do Bem e do Mal...........TRANSCENDIDO
[OK] Übermensch Protocol.............ONLINE

Digite 'help' para ver os comandos disponíveis.
        `;
        this.printOutput(welcome, 'system');
    }

    processCommand(cmd) {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd) return;

        // Echo the command
        this.printOutput(`${this.currentDirectory}> ${trimmedCmd}`, 'command');

        // Parse command and arguments
        const parts = trimmedCmd.toLowerCase().split(' ');
        const command = parts[0];
        const args = parts.slice(1);

        // Execute command
        if (this.commands[command]) {
            this.commands[command](args);
        } else {
            this.printOutput(`Comando não reconhecido: ${command}`, 'error');
            this.printOutput(`Digite 'help' para ver os comandos disponíveis.`, 'hint');
        }
    }

    printOutput(text, type = 'normal') {
        const line = document.createElement('div');
        line.className = 'terminal-output-line';
        
        switch(type) {
            case 'error':
                line.style.color = '#FF006E';
                line.style.textShadow = '0 0 5px #FF006E';
                break;
            case 'success':
                line.style.color = '#00FF41';
                line.style.textShadow = '0 0 5px #00FF41';
                break;
            case 'warning':
                line.style.color = '#FFB700';
                line.style.textShadow = '0 0 5px #FFB700';
                break;
            case 'system':
                line.style.color = '#06FFE4';
                line.style.textShadow = '0 0 5px #06FFE4';
                break;
            case 'command':
                line.style.color = '#8338EC';
                line.style.textShadow = '0 0 3px #8338EC';
                break;
            case 'hint':
                line.style.color = '#FB5607';
                line.style.textShadow = '0 0 3px #FB5607';
                break;
            default:
                line.style.color = '#00FF41';
        }
        
        line.textContent = text;
        this.output.appendChild(line);
        
        // Auto-scroll to bottom
        const terminal = document.querySelector('.terminal-body');
        terminal.scrollTop = terminal.scrollHeight;
    }

    showHelp() {
        const helpText = `
╔════════════════════════════════════════════════╗
║               COMANDOS DISPONÍVEIS             ║
╠════════════════════════════════════════════════╣
║ help       - Mostra esta lista de comandos    ║
║ clear/cls  - Limpa o terminal                 ║
║ quote      - Mostra uma citação de Nietzsche  ║
║ philosophy - Explora conceitos filosóficos     ║
║ about      - Sobre este sistema               ║
║ nietzsche  - Informações sobre Nietzsche      ║
║ system     - Informações do sistema           ║
║ date       - Mostra a data atual              ║
║ time       - Mostra a hora atual              ║
║ echo       - Repete o texto digitado          ║
║ matrix     - Ativa modo Matrix                ║
║ glitch     - Ativa efeito glitch              ║
║ vaporwave  - Modo vaporwave extremo           ║
║ dir/ls     - Lista arquivos filosóficos       ║
║ whoami     - Quem é você?                     ║
║ hack       - Sequência de hacking             ║
║ ascii      - Arte ASCII                       ║
║ wisdom     - Sabedoria aleatória              ║
║ exit       - Sair (simulado)                  ║
╚════════════════════════════════════════════════╝

Uso: philosophy [conceito]
Conceitos: ubermensch, eterno_retorno, vontade_de_poder, 
          amor_fati, niilismo, alem_do_bem_e_mal
        `;
        this.printOutput(helpText, 'system');
    }

    clearTerminal() {
        this.output.innerHTML = '';
        this.printOutput('Terminal limpo.', 'success');
    }

    showRandomQuote() {
        const quote = this.nietzscheQuotes[Math.floor(Math.random() * this.nietzscheQuotes.length)];
        this.printOutput('', 'normal');
        this.printOutput('╔══════════════════════════════════════════════╗', 'warning');
        this.printOutput(`  "${quote}"`, 'warning');
        this.printOutput('                           - Friedrich Nietzsche', 'warning');
        this.printOutput('╚══════════════════════════════════════════════╝', 'warning');
        this.printOutput('', 'normal');
    }

    showPhilosophy(args) {
        if (args.length === 0) {
            this.printOutput('Conceitos disponíveis:', 'system');
            Object.keys(this.philosophyData).forEach(concept => {
                this.printOutput(`  - ${concept}`, 'hint');
            });
            this.printOutput('\nUso: philosophy [conceito]', 'normal');
        } else {
            const concept = args[0].toLowerCase();
            if (this.philosophyData[concept]) {
                this.printOutput(`\n[${concept.toUpperCase()}]`, 'warning');
                this.printOutput(this.philosophyData[concept], 'system');
            } else {
                this.printOutput(`Conceito não encontrado: ${concept}`, 'error');
            }
        }
    }

    showAbout() {
        const about = `
╔══════════════════════════════════════════════════════╗
║           VAPORWAVE TERMINAL FILOSÓFICO             ║
║                    Versão 1.0                       ║
║                                                      ║
║  Um sistema operacional existencial inspirado       ║
║  na filosofia de Friedrich Nietzsche e na           ║
║  estética vaporwave dos anos 80.                    ║
║                                                      ║
║  Desenvolvido em 1985 (ou seria 2024?)              ║
║  Future Past Systems © Todos os direitos            ║
║  transcendidos                                      ║
╚══════════════════════════════════════════════════════╝
        `;
        this.printOutput(about, 'system');
    }

    showNietzscheInfo() {
        const info = `
╔══════════════════════════════════════════════════════╗
║              FRIEDRICH WILHELM NIETZSCHE            ║
║                    (1844-1900)                      ║
╠══════════════════════════════════════════════════════╣
║  Filósofo, filólogo, crítico cultural e poeta       ║
║  alemão do século XIX.                              ║
║                                                      ║
║  Obras principais:                                  ║
║  • Assim Falou Zaratustra (1883-1885)              ║
║  • Além do Bem e do Mal (1886)                     ║
║  • Genealogia da Moral (1887)                      ║
║  • O Anticristo (1888)                             ║
║  • Ecce Homo (1888)                                ║
║                                                      ║
║  Conceitos fundamentais:                            ║
║  • Übermensch (Super-homem)                        ║
║  • Eterno Retorno                                  ║
║  • Vontade de Poder                                ║
║  • Morte de Deus                                   ║
║  • Transvaloração de todos os valores              ║
╚══════════════════════════════════════════════════════╝
        `;
        this.printOutput(info, 'system');
    }

    showSystemInfo() {
        const now = new Date();
        const info = `
INFORMAÇÕES DO SISTEMA
======================
OS: VaporOS 1.0
Kernel: Existencial 2.4.1
CPU: Übermensch Processor 486
RAM: ∞ MB (Eterno Retorno Enabled)
GPU: Neon Dreams Graphics Card
Storage: Void Drive 1TB
Uptime: ${Math.floor(Math.random() * 999)} dias desde a morte de Deus
User: Andarilho#${Math.floor(Math.random() * 9999)}
Terminal: VT-AESTHETIC-100
        `;
        this.printOutput(info, 'success');
    }

    showDate() {
        const date = new Date();
        const vaporDate = `${date.getDate()}.${date.getMonth() + 1}.1985`;
        this.printOutput(`Data atual: ${vaporDate}`, 'system');
        this.printOutput(`(ou seria ${date.getFullYear()}?)`, 'hint');
    }

    showTime() {
        const date = new Date();
        const time = date.toLocaleTimeString('pt-BR');
        this.printOutput(`Hora atual: ${time}`, 'system');
        this.printOutput(`Tempo é uma ilusão...`, 'hint');
    }

    echo(args) {
        if (args.length === 0) {
            this.printOutput('', 'normal');
        } else {
            this.printOutput(args.join(' '), 'normal');
        }
    }

    startMatrix() {
        this.printOutput('Iniciando Matrix Mode...', 'success');
        this.printOutput('', 'normal');
        
        let matrixChars = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01';
        let matrixLine = '';
        
        for (let i = 0; i < 5; i++) {
            matrixLine = '';
            for (let j = 0; j < 50; j++) {
                matrixLine += matrixChars[Math.floor(Math.random() * matrixChars.length)];
            }
            this.printOutput(matrixLine, 'success');
        }
        
        setTimeout(() => {
            this.printOutput('\nMatrix desativada. Realidade restaurada.', 'warning');
        }, 100);
    }

    activateGlitch() {
        this.printOutput('G̸L̵I̶T̷C̴H̶ ̸A̷C̶T̵I̸V̶A̴T̷E̵D̸', 'error');
        
        const glitchText = [
            'R̵̰̈Ë̵́͜Ä̶̱́L̸̺̇Ï̶̜T̷̬̾Y̶̱̌ ̸͇̇Ï̶͉̾S̷̱̈ ̶̜́B̴̰̈R̶̺̈Ë̸̜́Ä̶̱́K̷̬̾Ï̶͉̾Ṅ̸͇Ǵ̶̜',
            'Ë̵́͜R̵̰̈R̵̰̈Ö̶̱́Ṙ̸̺ ̸͇̇4̶͉̾0̷̬̾4̶̱̌:̷̱̌ ̸͇̇M̶͉̾Ë̸̜́Ä̶̱́N̷̬̾Ï̶͉̾Ṅ̸͇Ǵ̶̜ ̸͇̇N̶͉̾Ö̶̱́T̷̬̾ ̸͇̇F̶͉̾Ö̶̱́Ǘ̶̱Ṅ̸͇D̶̜́',
            'Ṯ̷͝H̸̱̊Ë̸́͜ ̶̜́V̸̺̇Ö̶̱́Ï̶͉̾Ḋ̸͇ ̸͇̇S̶͉̾T̷̬̾Ä̶̱́Ṙ̸̺Ë̸̜́S̷̱̈ ̶̜́B̴̰̈Ä̶̱́C̷̬̾Ḵ̶̌'
        ];
        
        glitchText.forEach((text, index) => {
            setTimeout(() => {
                this.printOutput(text, 'error');
            }, (index + 1) * 200);
        });
        
        setTimeout(() => {
            this.printOutput('\nGlitch resolvido. Sistema estabilizado.', 'success');
        }, 1000);
    }

    vaporwaveMode() {
        const vaporText = [
            '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
            '█ V A P O R W A V E  M O D E █',
            '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
            '',
            '      ☆ﾟ.*･｡ﾟ A E S T H E T I C ☆ﾟ.*･｡ﾟ',
            '',
            '    【﻿ＦＵＴＵＲＥ　ＰＡＳＴ】',
            '         ナイトドライブ',
            '      ♪ ♫ ♪ ♫ ♪ ♫ ♪',
            ''
        ];
        
        vaporText.forEach(line => {
            this.printOutput(line, 'system');
        });
        
        // Trigger visual effect
        document.body.style.animation = 'hueRotate 2s linear';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }

    listDirectory() {
        const files = `
Volume: EXISTENTIAL_DRIVE
Directory: ${this.currentDirectory}

<DIR>  FILOSOFIA
<DIR>  OBRAS
<DIR>  CONCEITOS
<DIR>  AFORISMOS
zaratustra.txt          42KB
alem_bem_mal.exe       666KB
eterno_retorno.dll     ∞KB
ubermensch.sys         404KB
vontade_poder.dat      100KB
niilismo.ini            0KB
amor_fati.cfg          777KB

7 arquivo(s) - ∞ bytes disponíveis
        `;
        this.printOutput(files, 'normal');
    }

    whoAmI() {
        const responses = [
            "Você é o que você supera.",
            "Um andarilho no caminho do Übermensch.",
            "Alguém dançando na beira do abismo.",
            "O criador de seus próprios valores.",
            "Aquele que disse Sim à vida.",
            "Um espírito livre em busca da verdade."
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        this.printOutput(response, 'warning');
    }

    hackingSequence() {
        this.printOutput('Iniciando sequência de hacking...', 'success');
        this.printOutput('', 'normal');
        
        const hackSteps = [
            '[■□□□□□□□□□] 10% - Conectando ao mainframe existencial...',
            '[■■■□□□□□□□] 30% - Bypassing realidade consensual...',
            '[■■■■■□□□□□] 50% - Decodificando matrix filosófica...',
            '[■■■■■■■□□□] 70% - Acessando consciência coletiva...',
            '[■■■■■■■■■□] 90% - Transcendendo limitações...',
            '[■■■■■■■■■■] 100% - ACESSO CONCEDIDO'
        ];
        
        hackSteps.forEach((step, index) => {
            setTimeout(() => {
                this.printOutput(step, index < 5 ? 'warning' : 'success');
                
                if (index === 5) {
                    setTimeout(() => {
                        this.printOutput('\nVocê hackeou a realidade!', 'success');
                        this.printOutput('Novo achievement: ÜBERMENSCH HACKER', 'system');
                    }, 500);
                }
            }, (index + 1) * 500);
        });
    }

    showAsciiArt() {
        const art = `
    ╔═══════════════════════════════════════╗
    ║  ███╗   ██╗██╗███████╗████████╗      ║
    ║  ████╗  ██║██║██╔════╝╚══██╔══╝      ║
    ║  ██╔██╗ ██║██║█████╗     ██║         ║
    ║  ██║╚██╗██║██║██╔══╝     ██║         ║
    ║  ██║ ╚████║██║███████╗   ██║         ║
    ║  ╚═╝  ╚═══╝╚═╝╚══════╝   ╚═╝         ║
    ║                                       ║
    ║         ▄▀▄     ▄▀▄                  ║
    ║        ▄█░░▀▀▀▀▀░░█▄                 ║
    ║    ▄▄  █░░░░░░░░░░░█  ▄▄             ║
    ║   █▄▄█ █░░▀░░┬░░▀░░█ █▄▄█            ║
    ║                                       ║
    ╚═══════════════════════════════════════╝
        `;
        this.printOutput(art, 'system');
    }

    showWisdom() {
        const wisdoms = [
            "O caos é uma escada.",
            "A verdade é uma ilusão necessária.",
            "Todo criador deve primeiro destruir.",
            "O abismo também olha para você.",
            "Dançar é a metáfora da existência.",
            "O sofrimento é o caminho para a grandeza.",
            "Seja duro consigo mesmo.",
            "A solidão é a escola dos gênios.",
            "Ame seu destino, mesmo que seja terrível.",
            "Torne-se a mudança que deseja ver."
        ];
        
        const wisdom = wisdoms[Math.floor(Math.random() * wisdoms.length)];
        this.printOutput(`\n✧･ﾟ: *✧･ﾟ:* ${wisdom} *:･ﾟ✧*:･ﾟ✧\n`, 'warning');
    }

    exitTerminal() {
        this.printOutput('Saindo do sistema...', 'warning');
        this.printOutput('', 'normal');
        
        setTimeout(() => {
            this.printOutput('ERRO: Você não pode escapar da existência.', 'error');
            this.printOutput('O eterno retorno te trará de volta...', 'hint');
            
            setTimeout(() => {
                this.printOutput('\nReiniciando...', 'system');
                setTimeout(() => {
                    this.clearTerminal();
                    this.showWelcomeMessage();
                }, 1500);
            }, 1000);
        }, 1000);
    }
}

// Initialize terminal when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const terminal = new VaporwaveTerminal();
    
    // Add some visual effects
    addVisualEffects();
});

// Additional visual effects
function addVisualEffects() {
    // Random glitch effect
    setInterval(() => {
        if (Math.random() > 0.95) {
            document.body.style.filter = 'hue-rotate(90deg)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 100);
        }
    }, 3000);
    
    // Floating text animation enhancement
    const floatingElements = document.querySelectorAll('.floating-text');
    floatingElements.forEach(el => {
        el.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.5) rotate(180deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 500);
        });
    });
    
    // Philosophy matrix items interaction
    const matrixItems = document.querySelectorAll('.matrix-item');
    matrixItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s ease-in-out';
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '100%';
            ripple.style.height = '100%';
            ripple.style.top = '0';
            ripple.style.left = '0';
            ripple.style.background = 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
                this.style.animation = '';
            }, 600);
        });
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes hueRotate {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
import type { TranslationKey } from './en';

const pt: Record<TranslationKey, string> = {
	'brand.title': 'Cute Pomodoro',
	'brand.homeAria': 'Início do Cute Pomodoro Timer',
	'topbar.langAria': 'Alterar idioma',
	'topbar.themeAria': 'Alternar modo escuro',
	'topbar.settingsAria': 'Abrir configurações',
	'topbar.enterFs': 'Entrar em tela cheia',
	'topbar.exitFs': 'Sair da tela cheia',

	'lang.menuAria': 'Escolher idioma',
	'lang.current': 'Idioma',

	'timer.cycleAria': 'Progresso do ciclo pomodoro',
	'timer.modeAria': 'Modo do timer',
	'timer.focus': 'Foco',
	'timer.short': 'Pausa curta',
	'timer.long': 'Pausa longa',
	'timer.resetAria': 'Reiniciar timer',
	'timer.skipAria': 'Pular para a próxima fase',
	'phase.focus': 'Hora de focar!',
	'phase.short': 'Hora do lanche',
	'phase.long': 'Hora da soneca ♡',
	'btn.start': 'Iniciar',
	'btn.pause': 'Pausar',
	'btn.resume': 'Continuar',
	'todo.tapAdd': 'Toque para adicionar uma tarefa ♡',

	'settings.dialogAria': 'Configurações do timer',
	'settings.title': 'Configurações',
	'settings.closeAria': 'Fechar configurações',
	'settings.durations': 'Durações',
	'settings.focus': 'Foco',
	'settings.short': 'Pausa curta',
	'settings.long': 'Pausa longa',
	'settings.minusFocus': 'Diminuir minutos de foco',
	'settings.plusFocus': 'Aumentar minutos de foco',
	'settings.minusShort': 'Diminuir minutos da pausa curta',
	'settings.plusShort': 'Aumentar minutos da pausa curta',
	'settings.minusLong': 'Diminuir minutos da pausa longa',
	'settings.plusLong': 'Aumentar minutos da pausa longa',
	'settings.autoBreaks': 'Iniciar pausas automaticamente',
	'settings.chime': 'Toque ao terminar',
	'settings.notify': 'Notificações do navegador',

	'todo.panelAria': 'Lista de tarefas',
	'todo.title': 'Minhas tarefas',
	'todo.closeAria': 'Fechar lista de tarefas',
	'todo.inputPlaceholder': 'No que você está focando…',
	'todo.inputAria': 'Nova tarefa',
	'todo.add': 'Adicionar',
	'todo.empty': 'Ainda sem tarefas — adicione uma coisinha para focar ♡',
	'todo.markDone': 'Marcar como concluída',
	'todo.markNotDone': 'Marcar como não concluída',
	'todo.deleteAria': 'Excluir tarefa',

	'dock.regionAria': 'Tarefas e música lo-fi',
	'dock.todoAria': 'Abrir lista de tarefas',
	'dock.playMusic': 'Tocar música lo-fi',
	'dock.pauseMusic': 'Pausar música lo-fi',
	'dock.track0': 'cafeteria',
	'dock.track1': 'beats lofi',
	'dock.switchTrack': 'trocar faixa lo-fi',
	'dock.volumeAria': 'Volume da música',
	'dock.muteAria': 'Silenciar música',
	'dock.spotifyVolumeHint': 'O Spotify controla o próprio volume — use o volume dentro do player do Spotify.',
	'dock.spotifyTrack': 'Spotify',
	'dock.spotifyAria': 'Abrir lista de reprodução do Spotify',
	'dock.uploadAria': 'Enviar sua própria música',
	'dock.removeCustomAria': 'Remover faixa enviada',
	'dock.custom': 'minha música',

	/* Spotify */
	'spotify.panelAria': 'Playlist de foco do Spotify',
	'spotify.title': 'Playlist de foco',
	'spotify.closeAria': 'Fechar o reprodutor de música',
	'spotify.apply': 'Tocar',
	'spotify.urlAria': 'Link do Spotify',
	'spotify.urlPlaceholder': 'Cole um link do Spotify…',
	'spotify.urlError': 'Isso não parece um link do Spotify — tente um link de música, álbum ou playlist.',
	'spotify.ownHint': 'Cole qualquer link do Spotify (música, álbum ou playlist) para tocá-lo no lugar da playlist padrão.',
	'spotify.reset': 'Redefinir',
	'spotify.signIn':
		'As músicas completas exigem um login gratuito no Spotify; caso contrário, o Spotify reproduz prévias curtas. Ou envie suas próprias músicas na barra.',
	'spotify.login': 'Entrar no Spotify',

	'title.focus': 'Foco',
	'title.short': 'Pausa Curta',
	'title.long': 'Pausa Longa',
	'title.app': 'Cute Timer',
	'title.seo': 'Cute Timer — Cute Pomodoro Timer Online para Estudar',

	'notify.focusComplete': 'Foco concluído',
	'notify.snackMessage': 'Eba! Hora de uma pausa para o lanche ♡',
	'notify.napMessage': 'Eba! Hora de uma pausa para a soneca ♡',
	'notify.breakOver': 'Pausa encerrada',
	'notify.breakMessage': 'Segundo round? Você consegue! ♡',

	'shortcut.light': 'modo claro',
	'shortcut.dark': 'modo escuro',

	'page.skip': 'Pular para o timer',
	'page.h1': 'Cute Timer — Cute Pomodoro Timer Grátis Online para Estudar e Focar',
	'page.hintStart': 'iniciar',
	'page.hintReset': 'reiniciar',
	'page.hintMusic': 'música',
	'page.hintFullscreen': 'tela cheia',
	'page.aboutEyebrow': 'Sobre o Cute Timer',
	'page.sec1Title': 'O que é o Cute Timer?',
	'page.sec1Body':
		"Bem-vindo ao Cute Timer — um timer fofo grátis online que torna o foco algo acolhedor. Se você procurava um timer fofo para estudar que seja tão adorável quanto útil, você achou. Este site de timer fofo combina um temporizador pomodoro kawaii rosa com uma música lo-fi suave, um mascote tomate corado e um design pastel dos sonhos. Quer você queira um timer fofo o bastante para deixar aberto o dia todo, um timer fofo rosa para as suas sessões de trabalho, ou um temporizador pomodoro estético que transforma o trabalho profundo em um pequeno ritual, esta contagem regressiva de timer fofo faz tudo — direto no seu navegador, sem cadastro e sem downloads.",
	'page.sec2Title': 'Um Timer Fofo para Estudar Que Te Mantém em Fluxo',
	'page.sec2Body':
		"Estudantes e trabalhadores remotos buscam um timer fofo para estudar porque ele transforma a clássica técnica Pomodoro em algo que você realmente espera ansioso. Um temporizador pomodoro padrão divide seu trabalho em sprints focados separados por pausas curtas — normalmente 25 minutos de foco e depois uma pausa de cinco minutos. Após quatro rodadas, você ganha uma pausa mais longa para recarregar. O temporizador pomodoro fofo acompanha cada rodada concluída com pequenos pontinhos de coração, para que seu progresso fique visível de relance. Enquanto você trabalha, os beats lofi embutidos, o amigo tomate piscando e os sininhos suaves fazem companhia sem quebrar sua concentração. É o temporizador pomodoro estético que torna o trabalho profundo aconchegante em vez de exaustivo.",
	'page.sec3Title': 'Um Único Site de Timer Fofo, Muitos Presets Práticos',
	'page.sec3Body':
		"Nem toda tarefa merece um bloco de 25 minutos, então este app de timer fofo deixa você escolher a contagem perfeita para qualquer trabalho. Precisa de um timer fofo de 10 minutos para um alongamento rápido, uma arrumação ou um aquecimento antes de uma tarefa grande? Pronto. Prefere um timer fofo de 15 minutos para leitura focada, flashcards ou uma maratona de prova? Um toque. A maioria das pessoas usa um timer fofo de 30 minutos para sessões de trabalho profundo, e você pode definir um timer fofo de 30 minutos com pausas automáticas para manter o ritmo. Cada opção sincroniza com o seu relógio de timer fofo para rotinas de estudo, então o seu dia flui suavemente de uma tarefa para a próxima. É com apps de timer fofo assim que a gestão de tempo finalmente fica divertida.",
	'page.sec4Title': 'Mais que um App de Timer Fofo — Um Kit de Foco Completo',
	'page.sec4Body':
		"Diferente de um temporizador pomodoro online simples, este temporizador pomodoro grátis é um kit de foco completo. Adicione tarefas à lista de afazeres e o seu objetivo atual aparece logo abaixo da contagem regressiva, para você nunca perder de vista o que importa. Alterne entre foco, pausa curta e pausa longa quando quiser, ou deixe as pausas automáticas assumirem. Ative o toque, habilite as notificações do navegador e deixe o timer fofo rosa cuidar de você enquanto trabalha. Você também pode enviar sua própria música — corte uma faixa favorita com um <a href='https://mp3editoronline.com' class='text-[var(--tomato-deep)] dark:text-[var(--tomato)] underline decoration-2 underline-offset-4 transition-colors hover:text-ink'>editor de mp3 online</a> e use como trilha sonora pessoal para se concentrar. A estética de timer fofo permeia tudo — o anel pastel, os brilhos cintilantes e os corações flutuantes — tanto no modo claro quanto no escuro. Como ele vive no navegador, um timer fofo para estudar funciona em notebooks, tablets e celulares. É um site de timer fofo, um app de timer fofo e um app de temporizador pomodoro tudo em um.",
	'page.sec5Title': 'Um Temporizador Pomodoro Online Grátis Que Você Vai Querer Usar de Verdade',
	'page.sec5Body':
		"O melhor de tudo: este temporizador pomodoro grátis não custa absolutamente nada. Não tem cadastro, nem loja de apps — é só abrir a página e apertar iniciar. Se você procurava um temporizador pomodoro estético ou um timer pomodoro fofo que combine com a sua vibe, marque esta página e faça dela sua companhia diária de foco. Quer precise de um timer fofo de 10 minutos, um timer fofo de 15 minutos ou um timer fofo de 30 minutos para um projeto grande, sempre há um timer fofo pronto quando você estiver. Aperte iniciar, deixe o timer mais fofo da web fazer companhia e conclua suas tarefas — uma linda contagem regressiva de cada vez.",
	'page.faqEyebrow': 'FAQ Pomodoro',
	'page.faqTitle': 'FAQ do Temporizador Pomodoro',
	'page.faq0q': 'O que é um temporizador Pomodoro?',
	'page.faq0a':
		"Um temporizador Pomodoro é uma ferramenta que aplica a técnica Pomodoro, um método de gestão de tempo em que você trabalha em períodos curtos e focados — classicamente 25 minutos — separados por pausas curtas. O nome vem de Francesco Cirillo, que inventou a técnica no fim dos anos 1980 usando um timer de cozinha em formato de tomate (pomodoro significa \"tomate\" em italiano).",
	'page.faq1q': 'O Pomodoro é só 25 minutos?',
	'page.faq1a':
		"Não — 25 minutos é apenas o padrão clássico. A técnica funciona com qualquer duração de foco que se adeque à sua tarefa e capacidade de atenção, como 10, 15, 30, 40, 50 ou 60 minutos, desde que cada bloco de trabalho seja combinado com uma pausa proporcional. No Cute Timer você pode escolher os presets de 10, 15 ou 30 minutos ou definir uma contagem totalmente personalizada.",
	'page.faq2q': 'O Pomodoro funciona para TDAH?',
	'page.faq2a':
		"Muitas pessoas com TDAH acham a técnica Pomodoro genuinamente útil porque ela divide tarefas avassaladoras em pedaços pequenos e curtos, com um fim claro e uma recompensa embutida (a pausa). Intervalos mais curtos, como de 10 a 15 minutos, costumam ser mais fáceis de começar e manter. Não é um tratamento, mas como estrutura combina bem com medicação, rotinas e listas de tarefas.",
	'page.faq3q': 'Pomodoro 50/10 ou 25/5 é melhor?',
	'page.faq3a':
		"Nenhum é objetivamente melhor — depende da tarefa e da sua resistência de foco. O 25/5 é ideal para iniciantes, tarefas curtas e trocas rápidas de tarefa, enquanto o 50/10 combina com trabalho profundo e longo, como programar ou escrever, depois que você estiver aquecido. Experimente os dois: se você conseguir manter o foco pelos 50 minutos inteiros sem fadiga, mantenha o 50/10; caso contrário, comece com 25/5 e aumente seus blocos aos poucos.",
	'page.faq4q': 'O pomodoro 60/15 é bom?',
	'page.faq4a':
		"Sim, o 60/15 é um ritmo sólido para quem consegue sustentar sessões longas de foco, como trabalhadores de foco profundo experientes. Vale notar que a concentração intensa costuma começar a cair depois de cerca de 50 minutos, e é por isso que o 50/10 é a escolha de formato longo mais comum. Se 60 minutos de trabalho parecem produtivos e você tira uma pausa real de 15 minutos, o 60/15 funciona perfeitamente.",
	'page.faq5q': 'O Pomodoro 40/10 é bom?',
	'page.faq5a':
		"Absolutamente — o 40/10 é um ponto ideal popular. Ele dá um bloco de trabalho mais profundo do que os clássicos 25 minutos, mantendo as pausas curtas o bastante para preservar o ritmo. Muitos estudantes e desenvolvedores acham que o 40/10 equilibra produtividade e fadiga melhor do que o 25/5 ou o 50/10.",
	'page.faq6q': 'O Pomodoro é comprovado cientificamente?',
	'page.faq6a':
		"A técnica em si não foi validada por grandes estudos controlados, então ela não é \"comprovada\" no sentido científico estrito. No entanto, ela se apoia em pesquisas bem estabelecidas: pausas frequentes reduzem a fadiga mental, dividir tarefas grandes em partes menores reduz a barreira para começar, e planejar com antecedência reduz a procrastinação. É por isso que tantos especialistas em produtividade a recomendam.",
	'page.faq7q': 'Como funciona o temporizador pomodoro?',
	'page.faq7a':
		"Um temporizador Pomodoro roda um loop simples: escolha uma tarefa, inicie uma contagem de foco (geralmente 25 minutos), trabalhe sem interrupções até o alarme tocar e depois faça uma pausa curta (geralmente 5 minutos). Depois de quatro rodadas concluídas, você faz uma pausa mais longa de 15 a 30 minutos. A contagem regressiva cria um senso de urgência, e as pausas dão tempo ao seu cérebro para se redefinir antes do próximo sprint.",
	'page.faq8q': 'Como usar o temporizador pomodoro?',
	'page.faq8a':
		"Escolha uma tarefa, ajuste o timer de foco e trabalhe nessa única tarefa até o alarme tocar. Quando tocar, pare — mesmo no meio de um pensamento — e faça sua pausa curta. Registre cada rodada concluída e, depois de quatro rodadas, faça uma pausa mais longa. Feche abas e apps que distraem primeiro e anote qualquer pensamento solto para resolver durante a pausa.",
	'page.faq9q': 'Como usar apps de temporizador pomodoro com eficiência?',
	'page.faq9a':
		"Deixe o app vigiar o relógio por você: escolha uma duração de foco, ative as pausas automáticas e habilite toques ou notificações. Escolha sua tarefa em uma lista de afazeres antes de começar, trabalhe em uma coisa por rodada e resista à vontade de \"só terminar\" antes da pausa. Use a pausa para descansar de verdade — levante-se, alongue-se ou afaste-se da tela.",
	'page.faq10q': 'Quais são os erros comuns do Pomodoro?',
	'page.faq10a':
		"Os erros mais comuns são pular as pausas ou deixá-las curtas demais, trabalhar além do timer para terminar uma tarefa, deixar as notificações interromperem uma rodada, rolar o celular durante as pausas e enfrentar várias tarefas dentro de um único pomodoro. Escolher uma duração de foco que não combina com a tarefa também atrapalha. Corrigir esses hábitos é o que faz a técnica funcionar de verdade.",

	'page.linkAboutDesc': 'Nossa história, a missão e o tomate por trás de toda essa fofura.',
	'page.linkContactDesc': 'Dúvidas ou feedback? Diga olá ao time do Cute Timer.',
	'page.linkPrivacyDesc': 'Como mantemos seus dados seguros — spoiler: eles ficam no seu navegador.',
	'page.linkTermsDesc': 'As regras justas e amigáveis para usar o timer gratuito.',
	'page.linksTitle': 'Explore o Cute Timer',
	'page.linksAria': 'Links do site',
	'page.skipContent': 'Pular para o conteúdo',

	'footer.home': 'Início',
	'footer.about': 'Sobre nós',
	'footer.embed': 'Incorporar no Notion, WordPress e sites',
	'footer.privacy': 'Política de Privacidade',
	'footer.terms': 'Termos e Condições',
	'footer.contact': 'Fale conosco',
	'footer.github': 'GitHub',
	'footer.links': 'Links do site',
	'footer.linksAria': 'Links do rodapé',
	'footer.tagline': 'Um timer pomodoro fofo e gratuito para estudar e focar profundamente — feito com ♡.',
	'footer.rights': 'Todos os direitos reservados.',

	'meta.homeDesc':
		'Um timer fofo online gratuito — um timer pomodoro rosa estético para estudar com música lo-fi, um mascote adorável e contagens regressivas de 10, 15 e 30 minutos. Comece agora.',

	'about.eyebrow': 'Sobre o Cute Timer ♡',
	'about.title': 'Sobre nós',
	'about.metaTitle': 'Sobre nós — Cute Timer | Timer Pomodoro fofo para estudar',
	'about.metaDesc':
		'Conheça o Cute Timer, o timer pomodoro rosa estético e gratuito para estudar e manter o foco. Nossa história, nossa missão e o tomate por trás da fofura.',
	'contact.eyebrow': 'Diga olá ♡',
	'contact.title': 'Contato',
	'contact.metaTitle': 'Contato — Cute Timer | Timer Pomodoro fofo',
	'contact.metaDesc':
		'Fale com a equipe do Cute Timer. Perguntas, comentários ou apenas para dizer oi para Pommy o tomate — adoraríamos ouvir você.',
	'terms.eyebrow': 'Justo e amigável ♡',
	'terms.title': 'Termos e Condições',
	'terms.metaTitle': 'Termos e Condições — Cute Timer | Timer Pomodoro fofo',
	'terms.metaDesc':
		'Os termos e condições para usar o Cute Timer, o timer pomodoro fofo e gratuito para estudar. Regras simples e justas para uma ferramenta simples e gratuita.',
	'privacy.eyebrow': 'Sua privacidade importa ♡',
	'privacy.title': 'Política de Privacidade',
	'privacy.metaTitle': 'Política de Privacidade — Cute Timer | Timer Pomodoro fofo',
	'privacy.metaDesc':
		'Leia a política de privacidade do Cute Timer. Não coletamos dados pessoais — tudo o que você configura fica no armazenamento local do seu navegador. Simples, privado e gratuito.',

	/* Shared */
	'page.lastUpdated': 'Última atualização:',
	'page.lastUpdatedDate': '9 de agosto de 2026',

	/* About body */
	'about.intro':
		'O Cute Timer é um timer fofo gratuito online criado para estudantes, trabalhadores remotos e qualquer pessoa que queira foco profundo sem sentir que está sendo avaliada. Acreditamos que a produtividade não deve ser fria ou punitiva — ela deve se sentir como um pequeno ritual aconchegante que você realmente espera ansioso.',
	'about.sec1Title': 'Por que criamos',
	'about.sec1Body':
		'Existem muitos apps de temporizador pomodoro por aí, mas a maioria parece planilha com cronômetro. Queríamos um timer pomodoro fofo que unisse a técnica Pomodoro clássica a cores pastel suaves, música lo-fi tranquila, um mascote tomate corado e pequenos pontinhos de coração que celebram cada rodada concluída. Um timer que você fique feliz em deixar aberto o dia todo na sua mesa.',
	'about.sec2Title': 'Nossa missão',
	'about.sec2Body':
		'Nossa missão é simples: tornar o trabalho focado acolhedor. Se você precisa de um timer fofo de 10 minutos para uma arrumação rápida, um timer fofo de 15 minutos para flashcards ou um timer fofo de 30 minutos para trabalho profundo, queremos que cada sessão termine com uma pequena sensação de conquista — e uma pausa que você realmente faz.',
	'about.sec3Title': 'O pequeno tomate',
	'about.sec3Body':
		'Nosso mascote é um pequeno tomate corado chamado Pommy. O Pommy acena enquanto você foca, pisca durante as pausas e comemora quando sua rodada é concluída. É um lembrete gentil de que o pomodoro original era apenas um timer de cozinha em formato de tomate — e que o foco não precisa ser sério o tempo todo.',
	'about.sec4Title': 'Nossos valores',
	'about.sec4Body':
		'Grátis para sempre. Sem cadastro, sem contas. Tudo o que você configura — suas durações de timer, sua lista de tarefas, sua preferência musical — fica armazenado apenas no seu próprio navegador, para você manter o controle. Construímos de forma aberta, mantemos a interface simples e sempre colocamos o seu foco em primeiro lugar.',
	'about.thanksTitle': 'Obrigado, gente querida ♡',
	'about.thanksBody':
		'Todo dia alguém abre o Cute Timer, e alguns de vocês vão mais longe — sugerindo recursos úteis, compartilhando feedback e nos ajudando a tornar o foco um pouco mais acolhedor. Obrigado, de todos nós. Vocês fazem o dia deste pequeno tomate.',
	'about.thanksNamesLabel': 'Um agradecimento especial a quem ajuda a moldar o Cute Timer:',

	/* Privacy body */
	'privacy.introAfterDate':
		'Esta política de privacidade explica como o Cute Timer ("nós") lida com as informações quando você usa nosso site em',
	'privacy.sec1Title': 'A versão curta',
	'privacy.sec1Body':
		'Não coletamos, armazenamos ou compartilhamos nenhuma informação pessoal sua. Sem contas, sem perfis de rastreamento, sem dados vendidos a ninguém — nunca. O Cute Timer é um app do lado do cliente: tudo acontece no seu navegador.',
	'privacy.sec2Title': 'Somente armazenamento local',
	'privacy.sec2Body':
		'Para deixar o timer pessoal, armazenamos algumas configurações no armazenamento local do seu navegador: as durações de timer escolhidas, a preferência de pausas automáticas, as configurações de som e notificações, sua lista de tarefas, a faixa lo-fi que você gostou, o volume e suas preferências de tema e idioma. Esses dados nunca saem do seu dispositivo e nunca são enviados aos nossos servidores. Você pode limpá-los a qualquer momento limpando os dados do site no seu navegador.',
	'privacy.sec3Title': 'Análises e cookies',
	'privacy.sec3Body':
		'O Cute Timer não usa cookies de rastreamento, cookies de publicidade ou scripts de análise de terceiros. Não temos interesse em segui-lo pela internet.',
	'privacy.sec4Title': 'Serviços de terceiros',
	'privacy.sec4Body':
		'Nossas páginas carregam a fonte Baloo 2 do Google Fonts e, quando você toca música, transmitem dois arquivos de áudio lo-fi do nosso próprio servidor. Esses serviços podem processar seu endereço IP como parte do tráfego normal da internet. Não controlamos as práticas de privacidade deles e recomendamos que você revise as políticas deles.',
	'privacy.sec5Title': 'Notificações',
	'privacy.sec5Body':
		'Se você ativar as notificações do navegador, é o seu navegador que lida com a permissão e a entrega localmente. Nunca recebemos seus dados de notificação.',
	'privacy.sec6Title': 'Privacidade das crianças',
	'privacy.sec6Body':
		'Como não coletamos nenhum dado pessoal, o Cute Timer é seguro para todos, incluindo crianças. Se você acredita que seu filho compartilhou informações pessoais conosco por meio de uma mensagem de contato, entre em contato e vamos excluí-las prontamente.',
	'privacy.sec7Title': 'Mudanças nesta política',
	'privacy.sec7Body':
		'Podemos atualizar esta política de tempos em tempos. Quando isso acontecer, revisaremos a data de "última atualização" acima. Volte aqui para conferir a versão mais recente.',
	'privacy.sec8Title': 'Contato',
	'privacy.sec8Prefix': 'Perguntas sobre privacidade? Adoraríamos ouvir você em',

	/* Terms body */
	'terms.introAfterDate': 'Ao acessar ou usar',
	'terms.introSuffix':
		'("Cute Timer", "o Serviço"), você concorda com estes termos. Se não concorda, por favor não use o Serviço.',
	'terms.sec1Title': '1. Uso do Serviço',
	'terms.sec1Body':
		'O Cute Timer é uma ferramenta gratuita fornecida para seu uso pessoal e não comercial. Você pode usá-lo para executar timers, gerenciar uma lista de tarefas e ouvir nossas faixas lo-fi enquanto trabalha. Você concorda em não usar indevidamente o Serviço, tentar interrompê-lo ou usá-lo para qualquer finalidade ilegal.',
	'terms.sec2Title': '2. Sem contas, sem dados',
	'terms.sec2Body':
		'O Serviço roda inteiramente no seu navegador. Não criamos contas e não armazenamos sua lista de tarefas ou configurações nos nossos servidores. Seus dados vivem no armazenamento local do seu navegador, e você é responsável por fazer backup (ou simplesmente deixá-los ir) como preferir.',
	'terms.sec3Title': '3. Propriedade intelectual',
	'terms.sec3Body':
		'O nome Cute Timer, o logotipo, o mascote ("Pommy"), as artes e todo o conteúdo deste site são de nossa propriedade ou de seus respectivos donos. Você não pode copiar, modificar, distribuir ou revender qualquer parte do Serviço ou de seu design sem permissão.',
	'terms.sec4Title': '4. O Serviço é fornecido "no estado em que se encontra"',
	'terms.sec4Body':
		'O Cute Timer é fornecido gratuitamente e "no estado em que se encontra", sem garantias de qualquer tipo, expressas ou implícitas. Não garantimos que o Serviço será ininterrupto, livre de erros ou disponível o tempo todo. Você usa o Serviço por sua conta e risco.',
	'terms.sec5Title': '5. Limitação de responsabilidade',
	'terms.sec5Body':
		'Na máxima extensão permitida por lei, o Cute Timer e seus criadores não serão responsáveis por quaisquer danos indiretos, incidentais ou consequentes decorrentes do seu uso — ou da sua incapacidade de usar — o Serviço. Isso inclui prazos perdidos, produtividade perdida ou uma soneca inesperada que durou demais.',
	'terms.sec6Title': '6. Mudanças nestes termos',
	'terms.sec6Body':
		'Podemos atualizar estes termos de tempos em tempos. Continuar a usar o Serviço após a publicação das alterações significa que você aceita os termos atualizados.',
	'terms.sec7Title': '7. Contato',
	'terms.sec7Prefix': 'Tem uma pergunta sobre estes termos? Fale conosco em',

	/* Contact body */
	'contact.intro':
		'Perguntas, ideias de recursos ou só quer dizer ao Pommy o tomate que ele está indo muito bem? Adoraríamos ouvir você de verdade.',
	'contact.nameLabel': 'Seu nome',
	'contact.namePlaceholder': 'Pommy o Tomate',
	'contact.emailLabel': 'Seu e-mail',
	'contact.emailPlaceholder': 'voce@exemplo.com',
	'contact.messageLabel': 'Sua mensagem',
	'contact.messagePlaceholder': 'Conte-nos o que está na sua mente…',
	'contact.submit': 'Enviar mensagem ♡',
	'contact.sending': 'Enviando…',
	'contact.success': 'Enviado! Obrigado pela sua mensagem ♡',
	'contact.error': 'Algo deu errado. Tente novamente.',
	'contact.directTitle': 'Prefere enviar e-mail diretamente?',
	'contact.directPrefix': 'Você sempre pode nos escrever em',
	'contact.directSuffix': 'Lemos cada mensagem e respondemos assim que o Pommy nos deixa fazer uma pausa.',
	'contact.copyEmail': 'Copiar endereço de e-mail',
	'contact.copied': 'Copiado!',
	'contact.subjectFrom': 'Mensagem de',
	'contact.subjectFallback': 'um visitante simpático',
	'contact.bodyName': 'Nome',
	'contact.bodyEmail': 'E-mail',
};

export default pt;

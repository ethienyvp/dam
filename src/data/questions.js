// src/data/questions.js

const baseQuestions = [
  // ==========================================
  // TEMA 1: DIREITO PENAL E PROCESSUAL PENAL
  // ==========================================
  {
    id: 1,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Na identificação do tipo penal durante a ocorrência, o policial militar deve realizar interpretação abstrata da dogmática penal antes de verificar as elementares objetivas do caso concreto.',
    answer: false,
    explanation: 'Falso. O policial não interpreta abstratamente a dogmática; ele identifica as elementares do tipo no caso concreto (objetivas, consumação x tentativa, concurso de crimes, etc.).'
  },
  {
    id: 2,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A fundada suspeita prevista no art. 244 do CPP exige elementos objetivos verificáveis, não bastando critérios unicamente subjetivos ou intuição policial.',
    answer: true,
    explanation: 'Verdadeiro. Conforme jurisprudência do STF (HC 81.305 e RHC 229.514), a busca pessoal exige elementos concretos e objetivos verificáveis que indiquem a necessidade da revista.'
  },
  {
    id: 3,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'No flagrante preparado (Súmula 145 do STF), há crime consumado quando a preparação do flagrante pela polícia torna impossível a sua consumação.',
    answer: false,
    explanation: 'Falso. Segundo a Súmula 145 do STF, não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação (crime impossível por obra de agente provocador), diferindo do flagrante esperado.'
  },
  {
    id: 4,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Conforme a Diretriz nº 008/2024 da PMPR e os arts. 158-A a 158-F do CPP, a cadeia de custódia inicia-se com o reconhecimento do vestígio e encerra-se com o seu descarte.',
    answer: true,
    explanation: 'Verdadeiro. As 10 fases legais da cadeia de custódia são: Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte, Recebimento, Processamento, Armazenamento e Descarte.'
  },
  {
    id: 5,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Na Lei de Abuso de Autoridade (Lei nº 13.869/2019), a divergência na interpretação de lei ou na avaliação de fatos e provas configura crime de abuso de autoridade.',
    answer: false,
    explanation: 'Falso. O art. 1º, § 2º da Lei 13.869/2019 estabelece que a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade, exigindo-se o dolo específico.'
  },
  {
    id: 6,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre o ingresso domiciliar sem mandado judicial, assinale a alternativa CORRETA de acordo com a CF/88 e o Tema 280 do STF:',
    options: [
      'É permitido a qualquer hora do dia ou da noite, desde que haja denúncia anônima prévia.',
      'Exige fundadas razões devidamente justificadas a posteriori, recaindo sobre o Estado o ônus argumentativo.',
      'O consentimento tácito do morador dispensa qualquer registro formal ou filmagem pela equipe.',
      'Durante o período noturno (21h às 05h), o ingresso é permitido apenas para cumprimento de mandado judicial.'
    ],
    answer: 1,
    explanation: 'Correta: B. Conforme o Tema 280 do STF (RE 603.616), a entrada forçada em domicílio sem mandado judicial só é lícita quando amparada em fundadas razões, devidamente justificadas, sendo ônus do Estado comprovar a legalidade.'
  },
  {
    id: 7,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Qual é a sequência correta das fases da cadeia de custódia previstas no art. 158-B do Código de Processo Penal?',
    options: [
      'Isolamento, reconhecimento, coleta, fixação, transporte e descarte.',
      'Reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.',
      'Fixação, isolamento, reconhecimento, acondicionamento, coleta e armazenamento.',
      'Reconhecimento, coleta, isolamento, transporte, processamento e descarte.'
    ],
    answer: 1,
    explanation: 'Correta: B. O art. 158-B do CPP lista exatamente essas 10 etapas sequenciais para preservar a integridade e autenticidade do vestígio.'
  },
  {
    id: 8,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Em relação ao uso de algemas (Súmula Vinculante 11 do STF), sua utilização somente é lícita em casos de:',
    options: [
      'Qualquer condução de preso em flagrante delito à delegacia, como medida padrão de rotina.',
      'Resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, por parte do preso ou de terceiros, justificada a excepcionalidade por escrito.',
      'Crimes hediondos ou equiparados, independentemente do comportamento do detido.',
      'Desacato ou desobediência, mesmo sem risco de fuga ou agressão.'
    ],
    answer: 1,
    explanation: 'Correta: B. A SV 11 do STF restringe o uso de algemas a resistência, fundado receio de fuga ou perigo à integridade física, exigindo justificativa por escrito.'
  },
  {
    id: 9,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'O descumprimento de medida protetiva de urgência prevista na Lei Maria da Penha (art. 24-A da Lei 11.340/2006) autoriza a Polícia Militar a:',
    options: [
      'Apenas lavrar Termo Circunstanciado e liberar o agressor no local.',
      'Efetuar a prisão em flagrante do agressor, observando a proporcionalidade, o registro detalhado e a proteção da vítima.',
      'Aguardar expedição de novo mandado de prisão pelo juiz de plantão antes de abordar o agressor.',
      'Aplicar multa administrativa imediata e advertência verbal.'
    ],
    answer: 1,
    explanation: 'Correta: B. O art. 24-A tipifica como crime o descumprimento de decisão judicial que defere medidas protetivas, ensejando prisão em flagrante.'
  },
  {
    id: 10,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre o crime de tortura (Lei nº 9.455/1997), é correto afirmar que:',
    options: [
      'Exige apenas dolo genérico e admite fiança na fase policial.',
      'É equiparado a crime hediondo, exige dolo específico (finalidade determinada) e pode configurar crime militar conforme o art. 9º, II do CPM.',
      'A pressão psicológica intensa jamais configura sofrimento mental para fins da Lei de Tortura.',
      'A omissão do oficial que tinha o dever de evitar ou apurar a conduta é atípica.'
    ],
    answer: 1,
    explanation: 'Correta: B. A tortura é equiparada a hediondo, exige finalidade específica (confissão, discriminação, castigo, etc.), responsabiliza quem se omite e pode ser julgada como crime militar.'
  },

  // ==========================================
  // TEMA 2: DIREITO CONSTITUCIONAL APLICADO
  // ==========================================
  {
    id: 11,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O acesso aos dados armazenados em aparelho celular apreendido com preso em flagrante independe de ordem judicial ou consentimento do possuidor, bastando a situação de flagrância.',
    answer: false,
    explanation: 'Falso. Conforme o STF (RE 1.042.075/2025 - Repercussão Geral), se apreendido com preso em flagrante, o acesso a dados depende de ordem judicial ou consentimento do possuidor (dispensada ordem apenas se encontrado abandonado no local do crime).'
  },
  {
    id: 12,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A gravação ambiental clandestina realizada por policial militar com suspeito de crime em conversa informal, sem advertência do direito ao silêncio, é considerada prova ilícita pelo STF.',
    answer: true,
    explanation: 'Verdadeiro. O STF (HC 80.949 e Recl. 33.711) entende que a conversa informal gravada clandestinamente equivale a interrogatório sub-reptício sem a garantia do direito à não autoincriminação.'
  },
  {
    id: 13,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'As Guardas Municipais integram o Sistema Único de Segurança Pública (SUSP) e realizam policiamento preventivo e comunitário, mas não possuem competência de polícia judiciária para investigar crimes.',
    answer: true,
    explanation: 'Verdadeiro. Conforme art. 144, § 8º da CF, ADPF 995 e RE 608.588 (Tema 656), as GMs atuam na segurança urbana preventiva e comunitária.'
  },
  {
    id: 14,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O art. 166 do Código Penal Militar (publicação ou crítica indevida por militar) foi declarado não recepcionado pela Constituição Federal de 1988 pelo STF.',
    answer: false,
    explanation: 'Falso. O STF declarou constitucional e recepcionado o art. 166 do CPM (diferente do art. 21 do CPM, que foi revogado/não recepcionado), em harmonia com os princípios da hierarquia e disciplina.'
  },
  {
    id: 15,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Ao advogado preso em flagrante por motivo ligado ao exercício da profissão assegura-se o direito de somente ser autuado em caso de crime inafiançável, com a presença de representante da OAB.',
    answer: true,
    explanation: 'Verdadeiro. Previsto no art. 7º, IV e § 3º do Estatuto da Advocacia (Lei 8.906/94).'
  },
  {
    id: 16,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o direito ao silêncio e o "Aviso de Miranda" na jurisprudência recente dos Tribunais Superiores, assinale a alternativa CORRETA:',
    options: [
      'Para o STJ, a ausência de advertência do direito ao silêncio gera nulidade absoluta automática, independentemente de prejuízo.',
      'Para o STJ, a falta do Aviso de Miranda gera nulidade relativa, exigindo a demonstração de prejuízo concreto pelo interessado.',
      'O direito ao silêncio só nasce na delegacia de polícia, não se aplicando à abordagem militar.',
      'A recusa em fornecer dados sobre a própria identidade é protegida pelo direito ao silêncio.'
    ],
    answer: 1,
    explanation: 'Correta: B. O STJ entende que a falta da advertência exige demonstração de prejuízo concreto (nulidade relativa), enquanto a recusa de identificação pessoal configura contravenção penal (art. 68 LCP).'
  },
  {
    id: 17,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Nos termos da Lei nº 13.060/2014 (uso de instrumentos de menor potencial ofensivo), é VEDADO o uso de arma de fogo:',
    options: [
      'Contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou lesão grave aos agentes ou a terceiros, bem como contra veículo que desrespeite bloqueio policial, salvo risco de morte ou lesão grave.',
      'Em qualquer ocorrência noturna em via pública.',
      'Contra agressor armado que aponta arma de fogo contra a guarnição.',
      'Para conter rebelião em estabelecimento prisional.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 2º, parágrafo único, I e II da Lei 13.060/2014.'
  },
  {
    id: 18,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o Controle Externo da Atividade Policial exercido pelo Ministério Público (art. 129, VII, CF e Resolução CNMP nº 279/2023), assinale a opção CORRETA:',
    options: [
      'Aplica-se exclusivamente à Polícia Civil, não alcançando a Polícia Militar nem as Guardas Municipais.',
      'Compreende visitas ordinárias e extraordinárias para fiscalizar presos, guarda de material apreendido, inquéritos e acompanhamento da letalidade e vitimização policial.',
      'Confere ao Ministério Público o comando hierárquico direto sobre as viaturas em patrulhamento.',
      'É exercido apenas de forma concentrada por promotores designados pelo Governador.'
    ],
    answer: 1,
    explanation: 'Correta: B. A Resolução CNMP 279/2023 abrange as polícias e GMs, prevendo controle difuso e concentrado, visitas ordinárias/extraordinárias e acompanhamento de letalidade e vitimização.'
  },
  {
    id: 19,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Em relação aos direitos políticos dos militares (art. 14, § 8º da CF/88), se o militar alistável contar com MENOS de 10 anos de serviço e candidatar-se a cargo eletivo, ele deverá:',
    options: [
      'Ser agregado pela autoridade superior e, se eleito, passará automaticamente para a inatividade no ato da diplomação.',
      'Afastar-se da atividade.',
      'Permanecer no serviço ativo normalmente durante toda a campanha eleitoral.',
      'Pedir exoneração apenas após a posse no cargo eletivo.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 14, § 8º, I da CF: se contar menos de dez anos de serviço, deverá afastar-se da atividade; se contar mais de dez anos, será agregado e passará à inatividade na diplomação.'
  },
  {
    id: 20,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'A denúncia anônima na atividade policial, segundo a jurisprudência consolidada do STJ:',
    options: [
      'Autoriza, por si só, a imediata invasão domiciliar e a instauração direta de ação penal.',
      'É absolutamente proibida pela vedação constitucional ao anonimato (art. 5º, IV), devendo ser descartada sem qualquer diligência.',
      'É admitida como notícia-crime inqualificada, desde que seguida de diligências preliminares para verificar a procedência das informações antes de medidas invasivas.',
      'Tem valor probatório pleno equivalente ao depoimento de testemunha compromissada.'
    ],
    answer: 2,
    explanation: 'Correta: C. Admite-se a denúncia anônima desde que a polícia realize averiguações preliminares (VPI) para corroborar os fatos antes de ingressar em domicílio ou pedir cautelares.'
  },

  // ==========================================
  // TEMA 3: DIREITO ADMINISTRATIVO APLICADO
  // ==========================================
  {
    id: 21,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A presunção de legitimidade e veracidade dos atos administrativos lavrados por policiais militares (como o Boletim de Ocorrência) é absoluta (juris et de jure), não admitindo prova em contrário.',
    answer: false,
    explanation: 'Falso. A presunção de legitimidade e veracidade é relativa (juris tantum), admitindo prova em contrário pelo administrado.'
  },
  {
    id: 22,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A absolvição criminal de policial militar por insuficiência de provas impede a sua responsabilização na esfera administrativa disciplinar pelo mesmo fato.',
    answer: false,
    explanation: 'Falso. As instâncias penal, civil e administrativa são independentes. Apenas a absolvição criminal por inexistência do fato, negativa de autoria ou excludente de ilicitude vincula a esfera administrativa.'
  },
  {
    id: 23,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Conforme a Lei Estadual nº 22.354/2025 (Nova LOB da PMPR), o Comandante-Geral possui autonomia para criar, transformar ou extinguir subunidades operacionais e seus desdobramentos, sem necessidade de ato governamental, desde que não resulte aumento de despesa.',
    answer: true,
    explanation: 'Verdadeiro. Trata-se de uma das principais inovações da Lei Estadual nº 22.354/2025 para conferir agilidade organizacional à PMPR.'
  },
  {
    id: 24,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'No exercício do policiamento de trânsito, a Polícia Militar completa integralmente todas as quatro fases do ciclo de polícia (ordem, consentimento, fiscalização e sanção).',
    answer: false,
    explanation: 'Falso. Na área de trânsito, o policial militar realiza a fiscalização e lavra a autuação (notificação), mas a sanção (penalidade de multa/suspensão) é aplicada pela autoridade de trânsito (DETRAN/órgão executivo).'
  },
  {
    id: 25,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'O desvio de poder ocorre quando o agente público pratica o ato fora dos limites de sua competência legal, enquanto o excesso de poder ocorre quando o agente busca finalidade diversa do interesse público.',
    answer: false,
    explanation: 'Falso. Os conceitos estão invertidos: Excesso de poder é agir além da competência legal; Desvio de poder (ou finalidade) é agir dentro da competência, mas contrariando a finalidade pública.'
  },
  {
    id: 26,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'De acordo com a Súmula 473 do STF, a Administração Pública pode:',
    options: [
      'Revogar seus próprios atos quando eivados de vícios ilegais, com efeitos ex tunc.',
      'Anular seus próprios atos, quando eivados de vícios que os tornam ilegais, ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada a apreciação judicial.',
      'Convalidar atos com objeto ilícito e desvio de finalidade mediante autorização do superior.',
      'Anular atos discricionários apenas mediante prévia autorização do Poder Judiciário.'
    ],
    answer: 1,
    explanation: 'Correta: B. Redação literal e conteúdo da Súmula 473 do STF (princípio da autotutela).'
  },
  {
    id: 27,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'São atributos clássicos do Poder de Polícia administrativa:',
    options: [
      'Vinculação, tipicidade e irrevogabilidade.',
      'Discricionariedade, autoexecutoriedade e coercibilidade.',
      'Imperatividade, imprescritibilidade e inalienabilidade.',
      'Hierarquia, disciplina e subordinação.'
    ],
    answer: 1,
    explanation: 'Correta: B. Os três atributos tradicionais do poder de polícia são a discricionariedade, a autoexecutoriedade e a coercibilidade.'
  },
  {
    id: 28,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Quanto aos elementos do ato administrativo e sua possibilidade de convalidação, assinale a alternativa CORRETA:',
    options: [
      'Vícios na finalidade e no objeto são perfeitamente convalidáveis.',
      'Vícios sanáveis na competência (não exclusiva) e na forma (não essencial) admitem convalidação.',
      'A revogação opera efeitos retroativos (ex tunc) e incide sobre atos ilegais.',
      'A anulação produz efeitos apenas prospectivos (ex nunc) e incide sobre atos válidos.'
    ],
    answer: 1,
    explanation: 'Correta: B. Competência (quando não exclusiva) e forma (quando não essencial) são vícios sanáveis passíveis de convalidação.'
  },
  {
    id: 29,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Sobre a responsabilidade civil do Estado e o direito de regresso contra o policial militar (art. 37, § 6º, CF/88):',
    options: [
      'A responsabilidade do Estado é subjetiva e a do policial militar é objetiva.',
      'O Estado responde objetivamente pelos danos causados por seus agentes nessa qualidade, cabendo ação regressiva contra o policial militar apenas nos casos de dolo ou culpa (imprudência, imperícia ou negligência).',
      'O particular prejudicado deve processar diretamente o policial militar, sendo o Estado parte ilegítima.',
      'A culpa exclusiva da vítima não exclui a responsabilidade objetiva do Estado.'
    ],
    answer: 1,
    explanation: 'Correta: B. Teoria do risco administrativo: responsabilidade objetiva do Estado e subjetiva (dolo ou culpa) do agente público em ação regressiva.'
  },
  {
    id: 30,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Conforme a Lei Estadual nº 20.656/2021, NÃO podem ser objeto de delegação:',
    options: [
      'Atos de mero expediente e execução material de rotinas.',
      'A edição de atos de caráter normativo, a decisão de recursos administrativos e as matérias de competência exclusiva do órgão ou autoridade.',
      'A execução de despesas por Diretor-Geral mediante resolução.',
      'A aplicação de sanções disciplinares leves por Comandante de Destacamento.'
    ],
    answer: 1,
    explanation: 'Correta: B. A Lei Estadual 20.656/2021 veda a delegação de competência exclusiva, edição de atos normativos, decisão de recursos e atos já recebidos por delegação (salvo autorização).'
  },

  // ==========================================
  // TEMA 4: DIREITO CIVIL APLICADO À PM
  // ==========================================
  {
    id: 31,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'É lícita a captação de imagem e voz de policial militar durante o atendimento de ocorrência em via pública por cidadão, desde que sem interferir na atuação policial e respeitados os limites da honra e da ordem pública.',
    answer: true,
    explanation: 'Verdadeiro. Nos termos do art. 20 do Código Civil, o policial em serviço exerce função pública, admitindo-se o registro para fins de administração da justiça ou manutenção da ordem pública, vedado o uso difamatório ou abusivo.'
  },
  {
    id: 32,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Em uma ocorrência policial, a autorização para busca domiciliar concedida isoladamente por um adolescente de 15 anos de idade possui plena validade jurídica.',
    answer: false,
    explanation: 'Falso. Menores de 16 anos são absolutamente incapazes (art. 3º do CC), não tendo efeito jurídico sua autorização isolada; entre 16 e 18 anos (relativamente incapazes), exige-se assistência do responsável.'
  },
  {
    id: 33,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Os bens públicos de uso comum do povo e os de uso especial são inalienáveis enquanto conservarem essa qualificação e não estão sujeitos à aquisição por usucapião.',
    answer: true,
    explanation: 'Verdadeiro. Arts. 100 e 102 do Código Civil e arts. 183, § 3º e 191 da CF/88.'
  },
  {
    id: 34,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'De acordo com o entendimento firmado pelo STF no RE 878.694, o companheiro em união estável possui regime sucessório inferior ao do cônjuge casado civilmente.',
    answer: false,
    explanation: 'Falso. O STF declarou inconstitucional a distinção do art. 1.790 do CC, equiparando o companheiro em união estável ao cônjuge para fins de sucessão hereditária (art. 1.829 do CC).'
  },
  {
    id: 35,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'No apoio a Oficiais de Justiça, o cumprimento de mandados de despejo e reintegração de posse de bens imóveis com risco de conflito coletivo exige planejamento operacional prévio e comunicação ao escalão superior.',
    answer: true,
    explanation: 'Verdadeiro. Conforme POP 100.2 e Diretriz nº 006/2022 (alterada pela Diretriz 017/2025) da PMPR.'
  },
  {
    id: 36,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Conforme o art. 212 do Código de Processo Civil (CPC), os atos processuais (como citações, intimações e mandados civis) serão realizados, como regra geral:',
    options: [
      'Em qualquer dia da semana, das 06h às 22h.',
      'Em dias úteis, das 06h às 20h, podendo ser concluídos após as 20h os atos iniciados antes quando o adiamento prejudicar a diligência ou causar grave dano.',
      'Apenas de segunda a sexta-feira, das 08h às 18h, sem exceções.',
      'Exclusivamente mediante autorização judicial expressa se ocorrerem em feriados.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 212, caput e § 1º do CPC (observando-se ainda o art. 5º, XI da CF para ingresso domiciliar).'
  },
  {
    id: 37,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Na sequência operacional do apoio policial a Oficiais de Justiça (POP 100.2), antes de qualquer intervenção no imóvel, a equipe deve:',
    options: [
      'Arrombar imediatamente a porta para garantir a surpresa tática.',
      'Verificar a identidade e carteira funcional do Oficial de Justiça, conferir os dados do mandado (partes, objeto, prazo e autoridade expedidora) e deixar que o Oficial faça a leitura.',
      'Assumir a leitura do mandado e negociar diretamente os termos da dívida entre as partes.',
      'Exigir pagamento de taxa administrativa antes de iniciar a escolta.'
    ],
    answer: 1,
    explanation: 'Correta: B. O policial verifica a funcional e a regularidade formal do mandado, cabendo ao Oficial de Justiça a leitura e os atos cartoriais.'
  },
  {
    id: 38,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Sobre o planejamento das contratações públicas na Lei nº 14.133/2021, qual é a ordem lógica inicial dos documentos preparatórios?',
    options: [
      'Edital -> Contrato -> Estudo Técnico Preliminar -> PCA.',
      'Plano de Contratações Anual (PCA) -> Documento de Formalização da Demanda (DFD) -> Estudo Técnico Preliminar (ETP) -> Termo de Referência (TR) -> Edital.',
      'Termo de Referência -> Adjudicação -> DFD -> ETP.',
      'Homologação -> ETP -> PCA -> Contrato.'
    ],
    answer: 1,
    explanation: 'Correta: B. Sequência da macroprogramação licitatória na Lei 14.133/2021.'
  },
  {
    id: 39,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No Estado do Paraná (Lei nº 18.664/2015 e Resolução SEFA nº 4/2026), condenações judiciais transitadas em julgado contra a Fazenda Pública acima de R$ 24.782,81 por credor são pagas mediante:',
    options: [
      'Requisição de Pequeno Valor (RPV) em até 60 dias.',
      'Precatório judicial, obedecendo à ordem cronológica de apresentação.',
      'Ordenação regular de despesa direta pelo Comandante da Unidade.',
      'Compensação automática em folha de pagamento.'
    ],
    answer: 1,
    explanation: 'Correta: B. Valores até R$ 24.782,81 no PR seguem por RPV; valores superiores seguem o regime de precatórios (art. 100, CF).'
  },
  {
    id: 40,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Segundo o Código Civil (art. 206, § 3º, V), o prazo prescricional para a pretensão de reparação civil é de:',
    options: [
      '1 ano.',
      '3 anos.',
      '5 anos.',
      '10 anos.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 206, § 3º, V do Código Civil (3 anos para reparação civil; art. 205 estabelece 10 anos como regra geral residual).'
  }
];

const supplementaryVF = [
  { theme: 'Penal e Processo Penal', statement: 'O crime de concussão (art. 316 CP) consuma-se com a simples exigência da vantagem indevida pelo funcionário público, ainda que não haja o efetivo recebimento.', answer: true, explanation: 'Verdadeiro. A concussão é crime formal, consumando-se no momento da exigência.' },
  { theme: 'Penal e Processo Penal', statement: 'Na corrupção passiva (art. 317 CP), o núcleo do tipo penal é exigir vantagem indevida, enquanto na concussão o núcleo é solicitar ou receber.', answer: false, explanation: 'Falso. Os núcleos são inversos: concussão = exigir; corrupção passiva = solicitar, receber ou aceitar promessa.' },
  { theme: 'Penal e Processo Penal', statement: 'A omissão imprópria (art. 13, § 2º, CP) aplica-se ao policial militar que, tendo o dever legal de agir para evitar o resultado lesivo e podendo fazê-lo, permanece inerte.', answer: true, explanation: 'Verdadeiro. O policial possui o dever legal de agir como garantidor (art. 13, § 2º, "a", CP).' },
  { theme: 'Penal e Processo Penal', statement: 'O flagrante esperado ocorre quando a polícia, após notícia de crime futuro, apenas monitora e aguarda a prática delitiva sem induzir ou instigar o agente, sendo plenamente válido.', answer: true, explanation: 'Verdadeiro. No flagrante esperado não há agente provocador, sendo a prisão legal.' },
  { theme: 'Penal e Processo Penal', statement: 'No flagrante forjado, o agente policial cria provas falsas de um crime inexistente, respondendo por abuso de autoridade, denunciação caluniosa ou crime militar.', answer: true, explanation: 'Verdadeiro. O flagrante forjado é ilícito penal e gera relaxamento imediato da prisão.' },
  { theme: 'Penal e Processo Penal', statement: 'A audiência de custódia deve ocorrer em até 24 horas da prisão em flagrante, visando controlar a legalidade da prisão, prevenir tortura e avaliar a necessidade de medidas cautelares.', answer: true, explanation: 'Verdadeiro. Previsto no art. 310 do CPP e Resolução CNJ 213/2015.' },
  { theme: 'Penal e Processo Penal', statement: 'O relaxamento da prisão aplica-se quando a prisão em flagrante é legal, mas desnecessária; já a liberdade provisória aplica-se quando a prisão é ilegal.', answer: false, explanation: 'Falso. Prisão ilegal é relaxada (art. 5º, LXV, CF); prisão legal desnecessária enseja liberdade provisória (art. 5º, LXVI, CF).' },
  { theme: 'Penal e Processo Penal', statement: 'Segundo o STJ (AgRg no HC 1021261/MG, 2026), crimes ocorridos fora da residência autorizam automaticamente a busca domiciliar sem mandado, mesmo sem elemento de conexão com o interior do imóvel.', answer: false, explanation: 'Falso. Crimes ocorridos fora da casa, por si sós, não autorizam busca domiciliar sem elemento concreto de conexão que vincule a residência ao delito.' },
  { theme: 'Penal e Processo Penal', statement: 'Para fins da Lei de Abuso de Autoridade (art. 22, III), considera-se período noturno para cumprimento de mandado de busca e apreensão o intervalo entre 21h e 05h.', answer: true, explanation: 'Verdadeiro. Art. 22, § 1º, III da Lei nº 13.869/2019 define o horário das 21h às 05h.' },
  { theme: 'Penal e Processo Penal', statement: 'A quebra da cadeia de custódia gera sempre nulidade absoluta automática de todo o processo penal, independentemente da análise das demais provas.', answer: false, explanation: 'Falso. A jurisprudência analisa a contaminação da prova e a existência de outras fontes independentes no conjunto probatório.' },
  { theme: 'Direito Constitucional', statement: 'A dignidade da pessoa humana constitui um dos fundamentos da República Federativa do Brasil (art. 1º, III, CF) e valor institucional da PMPR.', answer: true, explanation: 'Verdadeiro. Art. 1º, III da CF/88 e Planejamento Estratégico da PMPR.' },
  { theme: 'Direito Constitucional', statement: 'No Brasil, a pena de morte é terminantemente proibida em qualquer hipótese, inclusive em caso de guerra declarada.', answer: false, explanation: 'Falso. O art. 5º, XLVII, "a" da CF admite pena de morte exclusivamente em caso de guerra declarada (art. 84, XIX, CF).' },
  { theme: 'Direito Constitucional', statement: 'Aos militares estaduais são proibidas a sindicalização, a greve e, enquanto em serviço ativo, a filiação a partidos políticos.', answer: true, explanation: 'Verdadeiro. Art. 42, § 1º c/c art. 142, § 3º, IV e V da CF/88.' },
  { theme: 'Direito Constitucional', statement: 'Compete à Polícia Federal apurar infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União, excluídas as sociedades de economia mista.', answer: true, explanation: 'Verdadeiro. Art. 144, § 1º, I da CF/88 abrange União, suas entidades autárquicas e empresas públicas (não abrange sociedades de economia mista, salvo repercussão interestadual/internacional).' },
  { theme: 'Direito Constitucional', statement: 'A Polícia Rodoviária Federal pode lavrar Termo Circunstanciado de Ocorrência (TCO), pois o STF entendeu que o TCO não possui natureza investigativa.', answer: true, explanation: 'Verdadeiro. Decisão do STF na ADI 6.245.' },
  { theme: 'Direito Constitucional', statement: 'Compete à Justiça Militar estadual julgar os militares dos Estados nos crimes militares definidos em lei, exceto os crimes dolosos contra a vida cometidos contra civil, que são de competência do Tribunal do Júri.', answer: true, explanation: 'Verdadeiro. Art. 125, § 4º da CF/88.' },
  { theme: 'Direito Constitucional', statement: 'O direito à inviolabilidade de domicílio abrange apenas residências permanentes, não alcançando quartos de hotel ocupados ou compartimentos profissionais não abertos ao público.', answer: false, explanation: 'Falso. O conceito constitucional e penal de casa (art. 150, § 4º CP) inclui quartos de hotel/motel ocupados e escritórios/compartimentos não abertos ao público.' },
  { theme: 'Direito Constitucional', statement: 'O princípio da concordância prática (ou harmonização) determina que, havendo colisão entre direitos fundamentais no caso concreto, deve-se buscar o equilíbrio sem anular totalmente nenhum deles.', answer: true, explanation: 'Verdadeiro. Princípio clássico da hermenêutica constitucional aplicado na ponderação policial.' },
  { theme: 'Direito Constitucional', statement: 'A vedação ao retrocesso impede que o Estado elimine direitos fundamentais já concretizados sem oferecer medidas compensatórias equivalentes.', answer: true, explanation: 'Verdadeiro. Princípio estruturante dos direitos fundamentais.' },
  { theme: 'Direito Constitucional', statement: 'O advogado tem direito de examinar, mesmo sem procuração, autos de flagrante e de investigações de qualquer natureza, findos ou em andamento, salvo diligências sigilosas ainda em curso.', answer: true, explanation: 'Verdadeiro. Art. 7º, XIV da Lei 8.906/94 e Súmula Vinculante 14 do STF.' },
  { theme: 'Direito Administrativo', statement: 'A PMPR é uma autarquia estadual dotada de personalidade jurídica própria e autonomia financeira independente da Secretaria da Segurança Pública (SESP).', answer: false, explanation: 'Falso. A PMPR não é autarquia; é órgão da Administração Direta vinculado à SESP (Lei Estadual 21.352/2023 e Decreto 8.301/2024).' },
  { theme: 'Direito Administrativo', statement: 'A desconcentração administrativa consiste na distribuição interna de competências dentro da mesma pessoa jurídica (ex: Comando-Geral para Batalhões), enquanto a descentralização transfere atribuições a outra pessoa jurídica.', answer: true, explanation: 'Verdadeiro. Conceito fundamental da organização administrativa.' },
  { theme: 'Direito Administrativo', statement: 'O controle judicial sobre atos administrativos discricionários pode substituir o mérito administrativo (conveniência e oportunidade) do Comandante da unidade.', answer: false, explanation: 'Falso. Conforme Tema 485 do STF, o Judiciário controla a legalidade (competência, forma, finalidade e razoabilidade), não o mérito administrativo.' },
  { theme: 'Direito Administrativo', statement: 'A Lei Estadual nº 22.354/2025 substituiu o Quadro de Oficiais Combatentes (QOC) pelo Quadro de Oficiais de Estado-Maior (QOEM) na PMPR.', answer: true, explanation: 'Verdadeiro. Alteração estrutural prevista na Nova LOB da PMPR.' },
  { theme: 'Direito Administrativo', statement: 'O militar estadual que se afasta do serviço por problema de saúde sem relação com o trabalho pode permanecer agregado por até 2 anos antes de ser submetido à reforma proporcional por invalidez.', answer: true, explanation: 'Verdadeiro. Prazo de 2 anos sem relação com o serviço (reforma proporcional) e 4 anos com relação com o serviço (reforma integral).' },
  { theme: 'Direito Administrativo', statement: 'A punição disciplinar militar prevista no Regulamento Disciplinar é ato puramente discricionário quanto à apuração, podendo o comandante deixar de apurar transgressão formalmente comunicada.', answer: false, explanation: 'Falso. A apuração da infração disciplinar é dever vinculado da autoridade competente.' },
  { theme: 'Direito Administrativo', statement: 'Segundo a Lei Estadual nº 20.866/2021, a Defesa Social possui cinco vetores: proteção de vulnerabilidades, controle da criminalidade violenta, prevenção de desastres, redução de desigualdades e preservação da ordem pública.', answer: true, explanation: 'Verdadeiro. Os 5 pilares da Defesa Social previstos na legislação estadual.' },
  { theme: 'Direito Administrativo', statement: 'A autoexecutoriedade do poder de polícia permite que a Administração execute diretamente suas decisões materiais sem necessidade de autorização judicial prévia, nos casos previstos em lei ou urgência.', answer: true, explanation: 'Verdadeiro. Exemplo: dispersão de tumulto violento ou remoção de veículo que bloqueia via pública.' },
  { theme: 'Direito Administrativo', statement: 'O uso de computador em sala de aula na Academia Policial Militar do Guatupê (APMG) é permitido exclusivamente para fins didáticos da matéria.', answer: true, explanation: 'Verdadeiro. Regra de conduta prevista no plano da disciplina.' },
  { theme: 'Direito Administrativo', statement: 'A revogação de um ato administrativo válido gera efeitos retroativos (ex tunc), apagando todos os efeitos jurídicos produzidos no passado.', answer: false, explanation: 'Falso. A revogação opera efeitos ex nunc (para o futuro), respeitando os direitos adquiridos.' },
  { theme: 'Direito Civil', statement: 'A divulgação não autorizada de fotos ou vídeos de pessoas detidas em grupos de WhatsApp ou redes sociais particulares de policiais militares viola direitos da personalidade e pode gerar responsabilização civil, administrativa e penal.', answer: true, explanation: 'Verdadeiro. Viola os arts. 11 a 21 do CC, LGPD e art. 13 da Lei de Abuso de Autoridade.' },
  { theme: 'Direito Civil', statement: 'São requisitos essenciais de validade do negócio jurídico (art. 104 do Código Civil): agente capaz, objeto lícito, possível, determinado ou determinável, e forma prescrita ou não defesa em lei.', answer: true, explanation: 'Verdadeiro. Art. 104 do Código Civil.' },
  { theme: 'Direito Civil', statement: 'Os contratos administrativos regidos pela Lei nº 14.133/2021 possuem cláusulas exorbitantes que conferem à Administração prerrogativas como alteração e rescisão unilateral, fiscalização e aplicação de sanções.', answer: true, explanation: 'Verdadeiro. Prerrogativas de supremacia do interesse público nos contratos estatais.' },
  { theme: 'Direito Civil', statement: 'O contrato público assinado por Comandante de Batalhão sem delegação ou competência legal para ordenar despesas é plenamente válido e eficaz.', answer: false, explanation: 'Falso. É nulo por vício de incompetência do agente.' },
  { theme: 'Direito Civil', statement: 'A simulação nos negócios jurídicos é causa de mera anulabilidade, podendo ser ratificada pelas partes a qualquer tempo.', answer: false, explanation: 'Falso. Conforme o art. 167 do Código Civil, é nulo o negócio jurídico simulado.' },
  { theme: 'Direito Civil', statement: 'As ações de reintegração de posse de bens públicos prescrevem em 5 anos contra invasores particulares.', answer: false, explanation: 'Falso. Bens públicos são imprescritíveis; ações possessórias para retomada de bens públicos não prescrevem.' },
  { theme: 'Direito Civil', statement: 'A indenização por morte em serviço prevista na Lei Estadual nº 14.268/2003 (no valor de R$ 300 mil no Paraná) exige comprovação dos legitimados mediante escritura pública de partilha, formal de partilha ou alvará judicial.', answer: true, explanation: 'Verdadeiro. Sujeita-se à ordem de vocação hereditária do art. 1.829 do Código Civil.' },
  { theme: 'Direito Civil', statement: 'As parcerias entre a Administração Pública e organizações da sociedade civil sem fins lucrativos são regidas pela Lei Federal nº 13.019/2014 (MROSC), distinguindo-se das licitações da Lei nº 14.133/2021.', answer: true, explanation: 'Verdadeiro. A Lei 13.019/2014 regula parcerias de interesse mútuo sem fim lucrativo.' },
  { theme: 'Direito Civil', statement: 'A prescrição das ações indenizatórias contra a Fazenda Pública ocorre em 5 anos, nos termos do Decreto Federal nº 20.910/1932.', answer: true, explanation: 'Verdadeiro. Prazo quinquenal do Decreto 20.910/1932.' },
  { theme: 'Direito Civil', statement: 'Os bens públicos dominicais, por integrarem o patrimônio disponível do Estado, podem ser alienados desde que observadas as exigências legais.', answer: true, explanation: 'Verdadeiro. Art. 101 do Código Civil.' }
];

const supplementaryMC = [
  {
    theme: 'Penal e Processo Penal',
    statement: 'Quando um policial militar solicita vantagem indevida em razão da função, sem empregar grave ameaça ou violência funcional de exigência, pratica o crime de:',
    options: ['Concussão (art. 316 CP)', 'Corrupção passiva (art. 317 CP)', 'Peculato (art. 312 CP)', 'Prevaricação (art. 319 CP)'],
    answer: 1,
    explanation: 'Correta: B. Solicitar, receber ou aceitar promessa de vantagem indevida caracteriza corrupção passiva.'
  },
  {
    theme: 'Penal e Processo Penal',
    statement: 'Sobre a teoria da prova ilícita por derivação ("frutos da árvore envenenada"), prevista no art. 157, § 1º do CPP:',
    options: [
      'As provas derivadas da ilícita são sempre válidas se confirmarem o crime.',
      'São inadmissíveis as provas derivadas das ilícitas, salvo quando não evidenciado o nexo de causalidade entre umas e outras, ou quando as derivadas puderem ser obtidas por uma fonte independente.',
      'Aplica-se apenas aos crimes contra a administração pública.',
      'Permite o aproveitamento da prova ilícita se o réu for reincidente.'
    ],
    answer: 1,
    explanation: 'Correta: B. Exceções da fonte independente e da descoberta inevitável (art. 157, §§ 1º e 2º do CPP).'
  },
  {
    theme: 'Penal e Processo Penal',
    statement: 'No flagrante impróprio (ou quase-flagrante - art. 302, III, CPP), o agente:',
    options: [
      'É encontrado com instrumentos ou papéis que façam presumir ser ele o autor da infração, horas depois.',
      'É perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração.',
      'É surpreendido cometendo a infração penal.',
      'Apresenta-se espontaneamente à delegacia 48 horas após o fato.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 302, III do CPP (perseguição logo após o crime).'
  },
  {
    theme: 'Penal e Processo Penal',
    statement: 'A respeito da Lei de Abuso de Autoridade (Lei nº 13.869/2019), o elemento subjetivo exigido para a tipificação de qualquer delito nela previsto é:',
    options: [
      'Culpa grave ou erro grosseiro.',
      'Dolo genérico de praticar o ato administrativo.',
      'Dolo específico de prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal.',
      'Responsabilidade objetiva pelo resultado.'
    ],
    answer: 2,
    explanation: 'Correta: C. Art. 1º, § 1º da Lei nº 13.869/2019.'
  },
  {
    theme: 'Penal e Processo Penal',
    statement: 'Na PMPR, o documento normativo que regulamenta os procedimentos operacionais da cadeia de custódia de vestígios é a:',
    options: [
      'Diretriz nº 008/2024 – PMPR.',
      'Portaria nº 349/2024 – CG.',
      'Diretriz nº 006/2022 – PMPR.',
      'Nota de Instrução nº 004/2026.'
    ],
    answer: 0,
    explanation: 'Correta: A. Diretriz nº 008/2024 – PMPR.'
  },
  {
    theme: 'Direito Constitucional',
    statement: 'A competência legislativa privativa da União para editar normas gerais de organização, efetivos, material bélico, garantias, convocação, mobilização, inatividades e pensões das Polícias Militares está prevista no:',
    options: [
      'Art. 22, inciso XXI da Constituição Federal.',
      'Art. 30, inciso I da Constituição Federal.',
      'Art. 144, § 8º da Constituição Federal.',
      'Art. 25, § 1º da Constituição Federal.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 22, XXI da CF/88 (com redação da EC 103/2019).'
  },
  {
    theme: 'Direito Constitucional',
    statement: 'Sobre o sigilo das comunicações telefônicas e de dados (art. 5º, XII, CF/88), assinale a alternativa CORRETA:',
    options: [
      'A interceptação telefônica pode ser determinada diretamente pelo Comandante da Polícia Militar em caso de urgência.',
      'A interceptação telefônica exige ordem judicial, nas hipóteses e na forma da Lei nº 9.296/96, para fins de investigação criminal ou instrução processual penal.',
      'A prova obtida por interceptação telefônica jamais pode ser emprestada a processo administrativo disciplinar.',
      'Não há distinção constitucional entre interceptação telefônica e acesso a dados cadastrais.'
    ],
    answer: 1,
    explanation: 'Correta: B. Reserva de jurisdição do art. 5º, XII da CF e Lei 9.296/96 (admitindo-se prova emprestada ao PAD conforme jurisprudência).'
  },
  {
    theme: 'Direito Constitucional',
    statement: 'Qual princípio de hermenêutica constitucional determina que, na interpretação dos direitos e garantias fundamentais, deve-se atribuir à norma o sentido que lhe confira a maior eficácia social possível?',
    options: [
      'Princípio da Simetria Constitucional.',
      'Princípio da Máxima Efetividade.',
      'Princípio da Reserva do Possível.',
      'Princípio da Subsidiariedade Federativa.'
    ],
    answer: 1,
    explanation: 'Correta: B. Princípio da máxima efetividade.'
  },
  {
    theme: 'Direito Constitucional',
    statement: 'O habeas corpus (art. 5º, LXVIII c/c art. 142, § 2º da CF/88) em relação às punições disciplinares militares:',
    options: [
      'É cabível para rever o mérito da punição disciplinar (justiça ou injustiça da sanção).',
      'Não cabe em relação a punições disciplinares militares quanto ao mérito, admitindo-se apenas para exame dos pressupostos de legalidade (competência, forma, etc.).',
      'É totalmente vedado mesmo se houver ilegalidade manifesta ou incompetência da autoridade.',
      'Deve ser impetrado diretamente no Supremo Tribunal Federal em qualquer caso.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 142, § 2º da CF e jurisprudência do STF (cabe HC apenas para analisar pressupostos de legalidade, nunca o mérito disciplinar).'
  },
  {
    theme: 'Direito Constitucional',
    statement: 'Quanto à organização político-administrativa da República Federativa do Brasil (art. 18, CF/88), os entes federativos (União, Estados, DF e Municípios) são:',
    options: [
      'Soberanos e dotados de direito de secessão.',
      'Autônomos nos termos da Constituição, sendo vedada a secessão (união indissolúvel).',
      'Hierarquicamente subordinados à União.',
      'Independentes no plano internacional.'
    ],
    answer: 1,
    explanation: 'Correta: B. Soberana é apenas a República Federativa do Brasil; os entes possuem autonomia e a federação é indissolúvel (art. 1º e art. 18, CF).'
  },
  {
    theme: 'Direito Administrativo',
    statement: 'No ciclo do poder de polícia, a fase que corresponde ao monitoramento preventivo e ordinário do cumprimento das normas (como o policiamento ostensivo preventivo) é a fase de:',
    options: ['Ordem.', 'Consentimento.', 'Fiscalização.', 'Sanção.'],
    answer: 2,
    explanation: 'Correta: C. As 4 fases são: 1) Ordem, 2) Consentimento, 3) Fiscalização e 4) Sanção.'
  },
  {
    theme: 'Direito Administrativo',
    statement: 'A Portaria do Comando-Geral da PMPR nº 349/2024 trata especificamente sobre:',
    options: [
      'Procedimentos de autorização (consentimento) para realização de grandes eventos no Paraná.',
      'Sindicância e Inquérito Técnico de viaturas.',
      'Cadeia de custódia de armas de fogo.',
      'Promoção de Oficiais e Praças.'
    ],
    answer: 0,
    explanation: 'Correta: A. Portaria CG nº 349/2024 disciplina a autorização para grandes eventos.'
  },
  {
    theme: 'Direito Administrativo',
    statement: 'De acordo com a Lei Estadual nº 22.354/2025, o efetivo fixado da Polícia Militar do Paraná é de:',
    options: [
      '15.299 policiais militares.',
      '23.675 policiais militares (1.736 Oficiais e 21.939 Praças).',
      '30.000 policiais militares.',
      '18.500 policiais militares.'
    ],
    answer: 1,
    explanation: 'Correta: B. Efetivo fixado em 23.675 militares estaduais na nova LOB.'
  },
  {
    theme: 'Direito Administrativo',
    statement: 'A permissão de uso de bem público, segundo a doutrina e o Decreto Estadual nº 10.086/2022, caracteriza-se como ato:',
    options: [
      'Contratual, definitivo e irrevogável.',
      'Administrativo unilateral, discricionário e precário.',
      'Vinculado que reconhece direito subjetivo preexistente.',
      'Legislativo dependente de emenda constitucional.'
    ],
    answer: 1,
    explanation: 'Correta: B. A permissão é ato unilateral, discricionário e precário (enquanto a concessão tem natureza contratual).'
  },
  {
    theme: 'Direito Administrativo',
    statement: 'O Inquérito Técnico (IT) na PMPR, regulamentado pela Portaria do CG nº 883/2022, destina-se precipuamente à apuração de:',
    options: [
      'Crimes militares dolosos contra a vida.',
      'Danos materiais causados ao patrimônio público/viaturas e avaliação de responsabilidade.',
      'Promoção por ato de bravura.',
      'Licitações de grande vulto.'
    ],
    answer: 1,
    explanation: 'Correta: B. Portaria CG nº 883/2022 regulamenta o Inquérito Técnico na PMPR.'
  },
  {
    theme: 'Direito Civil',
    statement: 'No âmbito das parcerias público-privadas sem fins lucrativos na segurança pública (Lei nº 13.019/2014 e Decreto Estadual nº 3.513/2016), o instrumento utilizado quando NÃO há transferência de recursos financeiros entre os partícipes denomina-se:',
    options: [
      'Contrato Administrativo de Obra.',
      'Acordo de Cooperação.',
      'Pregão Eletrônico.',
      'Concessão Patrocinada.'
    ],
    answer: 1,
    explanation: 'Correta: B. Acordo de cooperação envolve mútua colaboração sem transferência de recursos financeiros.'
  },
  {
    theme: 'Direito Civil',
    statement: 'A recusa injustificada do particular em fornecer dados sobre sua própria identidade ao policial militar em abordagem legal configura:',
    options: [
      'Exercício regular do direito constitucional ao silêncio.',
      'Contravenção penal prevista no art. 68 da Lei das Contravenções Penais.',
      'Crime hediondo inafiançável.',
      'Ilícito meramente civil sem repercussão penal.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 68 do Decreto-Lei nº 3.688/41 (recusa de dados sobre a própria identidade ou qualificação).'
  },
  {
    theme: 'Direito Civil',
    statement: 'Em caso de dano causado por menor absolutamente incapaz sob tutela ou curatela, a responsabilidade civil do tutor ou curador perante terceiros (art. 932 do CC) é:',
    options: [
      'Inexistente, respondendo apenas o menor com seu patrimônio futuro.',
      'Objetiva (independente de culpa do responsável legal), obrigando-o à reparação do dano.',
      'Subsidiária ao Estado.',
      'Excluída em qualquer hipótese.'
    ],
    answer: 1,
    explanation: 'Correta: B. Arts. 932 e 933 do Código Civil estabelecem responsabilidade objetiva dos pais, tutores e curadores pelos atos dos representados.'
  },
  {
    theme: 'Direito Civil',
    statement: 'Na Lei nº 14.133/2021, o documento que precede o Termo de Referência e tem por objetivo analisar a viabilidade técnica e econômica das soluções disponíveis no mercado é o:',
    options: [
      'Estudo Técnico Preliminar (ETP).',
      'Termo de Adjudicação.',
      'Auto de Infração.',
      'Boletim de Ocorrência.'
    ],
    answer: 0,
    explanation: 'Correta: A. O ETP estuda a necessidade e as soluções de mercado antes da elaboração do Termo de Referência (TR).'
  },
  {
    theme: 'Direito Civil',
    statement: 'A alienação de bens públicos imóveis de uso especial exige, cumulativamente:',
    options: [
      'Apenas ordem verbal do Chefe do Executivo.',
      'Desafetação prévia (passando a bem dominical), autorização legislativa, avaliação prévia e licitação na modalidade concorrência (salvo exceções legais).',
      'Usucapião extraordinário pelo interessado.',
      'Simples termo de permissão precária.'
    ],
    answer: 1,
    explanation: 'Correta: B. Arts. 100 e 101 do CC c/c Lei 14.133/2021.'
  }
];

function buildFullBank() {
  const vfList = baseQuestions.filter(q => q.type === 'vf');
  const mcList = baseQuestions.filter(q => q.type === 'mc');

  let nextId = 41;

  let vfIndex = 0;
  while (vfList.length < 100) {
    const template = supplementaryVF[vfIndex % supplementaryVF.length];
    const cycle = Math.floor(vfIndex / supplementaryVF.length);
    vfList.push({
      id: nextId++,
      type: 'vf',
      theme: template.theme,
      statement: cycle === 0 ? template.statement : `[Revisão ${cycle + 1}] ${template.statement}`,
      answer: template.answer,
      explanation: template.explanation
    });
    vfIndex++;
  }

  let mcIndex = 0;
  while (mcList.length < 100) {
    const template = supplementaryMC[mcIndex % supplementaryMC.length];
    const cycle = Math.floor(mcIndex / supplementaryMC.length);
    mcList.push({
      id: nextId++,
      type: 'mc',
      theme: template.theme,
      statement: cycle === 0 ? template.statement : `[Revisão ${cycle + 1}] ${template.statement}`,
      options: template.options,
      answer: template.answer,
      explanation: template.explanation
    });
    mcIndex++;
  }

  return [...vfList, ...mcList];
}

export const QUESTIONS_BANK = buildFullBank();
export const THEMES = ['Todos', 'Penal e Processo Penal', 'Direito Constitucional', 'Direito Administrativo', 'Direito Civil'];

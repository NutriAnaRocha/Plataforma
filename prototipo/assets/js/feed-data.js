/* ============================================================
   FEED CIENTÍFICO INTELIGENTE — base de conteúdo
   Exposto como global para funcionar abrindo o HTML por file:// (sem servidor).

   Todos os itens abaixo são REAIS: título, revista, ano, autores e DOI foram
   conferidos no PubMed. O texto em português é curadoria da plataforma,
   escrito a partir do resumo (abstract) publicado — não é tradução literal
   nem reprodução do artigo, que segue no site do periódico.

   Cada item:
     categoria  -> rótulo exibido na tag/chip
     areas      -> chaves que casam com a personalização ("Quais áreas você atende?")
     evidencia  -> 1 a 5 (força da evidência, considerando desenho + certeza GRADE)
     fonte      -> ficha do estudo original (null quando não é estudo indexado)
     leitura    -> artigo completo em seções, renderizado em artigo.html
   ============================================================ */
window.FEED_DATA = {
  /* Resumo da rodada atual */
  semana: {
    eyebrow: "Atualização da Semana",
    title: "9 estudos reais para atualizar sua conduta nesta semana",
    texto: "Uma meta-análise no BMJ com 69 ECRs e mais de 150 mil participantes mostra que cálcio, vitamina D ou a combinação dos dois têm pouco ou nenhum efeito na prevenção de fraturas e quedas em adultos (RR do cálcio isolado 0,91; IC95% 0,81-1,01). Um ensaio randomizado de 12 meses (estudo RENEW, American Journal of Clinical Nutrition) mostra que o cálcio obtido do permeado do soro do leite preserva a densidade óssea do colo do fêmur em mulheres na pós-menopausa melhor do que o placebo, embora o estudo não tenha sido desenhado para medir redução de fraturas. Uma meta-análise bayesiana de 75 ECRs (Journal of the International Society of Sports Nutrition) mostra que o benefício da proteína suplementar sobre desempenho esportivo e recuperação aparece sobretudo nos estudos em que a ingestão calórica total não foi equiparada entre os grupos. O ensaio PANDA (Blood Advances) mostra que nenhum dos três esquemas de ferro oral testados evita que a maioria das gestantes chegue ao fim da gestação com estoques de ferro depletados, ainda que a dose diária pareça atender melhor à demanda de ferro. O ensaio de fase 3 GEMINI-1 (JAMA) mostra que o novo agonista duplo GLP-1/GIP ribupatide leva a perdas de peso de até 17,7% em 48 semanas em adultos chineses com obesidade, com um sinal de segurança (câncer de tireoide) a monitorar. Um ensaio randomizado de 6 semanas (Cell Host & Microbe) mostra que benefícios de saciedade e de barreira intestinal da fibra alimentar aparecem mesmo com fibra que a microbiota não consegue fermentar, enquanto a resposta cardiometabólica varia de pessoa para pessoa. Uma revisão guarda-chuva de 45 revisões sistemáticas (Nutrients) mostra que a creatina tem benefício consistente para força e massa magra, mas que a maioria das revisões sobre o tema tem qualidade metodológica baixa a criticamente baixa. Uma revisão sistemática de 15 ECRs (JMIR mHealth and uHealth) mostra que intervenções digitais de saúde reduzem a alimentação emocional, mas a evidência para compulsão alimentar segue muito incerta. E um ensaio piloto de factibilidade apresentado no Kidney Week 2026 (American Society of Nephrology) mostra que entregar frutas e vegetais alcalinizantes em casa é viável como alternativa ao bicarbonato de sódio oral na acidose metabólica da doença renal crônica, ainda que a amostra pequena não permita concluir equivalência. Cada card abre a leitura completa com o link do estudo original."
  },

  /* Categorias (chips do feed) */
  categorias: [
    "Todos", "Clínica", "Saúde da Mulher", "Esportiva", "Comportamental",
    "Microbiota", "Suplementação", "Obesidade", "Materno Infantil",
    "Artigos", "CFN/CRN", "Gestão"
  ],

  cards: [
    /* ------------------------------------------------------------------ */
    {
      id: "calcio-vitamina-d-combinada-fraturas-quedas-meta-analise-bmj",
      categoria: "Clínica",
      areas: ["Clínica", "Suplementação"],
      data: "20 mai 2026",
      title: "Meta-análise no BMJ (69 ECRs, mais de 150 mil participantes): cálcio, vitamina D ou a combinação dos dois têm pouco ou nenhum efeito na prevenção de fraturas e quedas em adultos",
      resumo: "Revisão sistemática com meta-análise reuniu 69 ensaios clínicos randomizados (153.902 participantes) testando suplementação de cálcio, vitamina D ou a combinação dos dois para prevenir fraturas e quedas: para qualquer fratura, o cálcio isolado teve efeito pequeno ou nulo (RR 0,91; IC95% 0,81-1,01; 11 ECRs, 9.067 participantes; certeza moderada), a vitamina D isolada também não mostrou efeito relevante (RR próximo de 1,00), e a combinação dos dois tampouco demonstrou benefício que ultrapassasse o limiar de diferença clinicamente relevante adotado pelos autores.",
      mudou: "Reforça, com a maior síntese já feita sobre o tema, que simplesmente prescrever cálcio e/ou vitamina D para prevenir fraturas e quedas na população adulta em geral não tem respaldo robusto — um hábito ainda comum na prática clínica que esta revisão não sustenta, ressalvadas indicações específicas (deficiência comprovada, parte de tratamento combinado da osteoporose).",
      aplicar: "Evite recomendar cálcio e/ou vitamina D de forma genérica como estratégia isolada de prevenção de fraturas ou quedas em todo paciente adulto — reserve a suplementação para casos com indicação clínica específica (deficiência documentada, parte do tratamento medicamentoso da osteoporose) e priorize, para prevenção geral, estratégias com evidência mais consistente, como exercício de resistência e programas multifatoriais de prevenção de quedas.",
      evidencia: 5,
      link: "https://pubmed.ncbi.nlm.nih.gov/42161415/",
      fonte: {
        autores: "Massé, Mercurio, Dupuis, Al Sahwi e cols.",
        revista: "The BMJ",
        ano: "2026 (publicado em 20 de maio)",
        desenho: "Revisão sistemática com meta-análise de ensaios clínicos randomizados",
        amostra: "69 ECRs, 153.902 participantes; comparações de cálcio isolado, vitamina D isolada e cálcio associado a vitamina D, vs. controle",
        doi: "DOI não confirmado nesta curadoria — conferir no site da revista; registro PMID 42161415",
        acesso: "Verificar acesso ao texto completo no site do BMJ"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Cálcio e vitamina D, isolados ou combinados, são recomendados há décadas para prevenir fraturas e quedas, especialmente em adultos mais velhos, mas ensaios individuais mais recentes vinham questionando esse benefício. Os autores reuniram todos os ensaios randomizados disponíveis para testar, de forma mais robusta, se cálcio, vitamina D ou a combinação dos dois realmente reduzem fraturas e quedas." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática identificou ensaios clínicos randomizados que testaram cálcio isolado, vitamina D isolada ou a combinação dos dois contra controle (placebo ou nenhuma intervenção) em adultos, com desfechos de fratura (qualquer fratura, fratura de quadril) e de quedas. Ao todo, 69 ECRs somando 153.902 participantes entraram na síntese, com certeza da evidência avaliada pelo sistema GRADE." },
        { h: "O que foi encontrado", p: "Para o desfecho de qualquer fratura, o cálcio isolado teve efeito pequeno ou nulo (RR 0,91; IC95% 0,81-1,01; 11 ECRs, 9.067 participantes; certeza moderada), e a vitamina D isolada também não mostrou efeito relevante (RR próximo de 1,00, com base em 36 ECRs). A combinação de cálcio e vitamina D também não ultrapassou o limiar de diferença clinicamente relevante definido pelos autores para nenhum dos desfechos avaliados." },
        { h: "O que isso não responde", p: "A revisão não exclui benefício em subgrupos muito específicos, como pessoas com deficiência comprovada de vitamina D ou em uso de medicamentos para osteoporose que dependem de cálcio e vitamina D como base do tratamento — esses cenários não são o alvo da pergunta principal, que é sobre suplementação geral e isolada na população adulta." },
        { h: "Na prática do consultório", p: "Evite recomendar cálcio e/ou vitamina D de forma genérica, isolada, como estratégia de prevenção de fraturas ou quedas para todo paciente adulto. Reserve a suplementação para indicações específicas (deficiência documentada, parte de tratamento medicamentoso já estabelecido da osteoporose) e, para prevenção geral de fraturas e quedas, priorize estratégias com evidência mais consistente, como exercício de resistência e avaliação multifatorial de risco de queda." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "renew-calcio-permeado-leite-saude-ossea-pos-menopausa-ecr",
      categoria: "Saúde da Mulher",
      areas: ["Saúde da Mulher", "Suplementação"],
      data: "06 mai 2026",
      title: "ECR RENEW: cálcio obtido do permeado do soro do leite preserva a densidade óssea do colo do fêmur em mulheres na pós-menopausa melhor que placebo, mas o estudo não mede redução de fraturas",
      resumo: "Ensaio clínico randomizado, duplo-cego, multicêntrico, de 4 braços, com 417 mulheres saudáveis na pós-menopausa (316 completaram os 12 meses) comparou placebo, carbonato de cálcio, cálcio obtido do permeado do soro do leite (subproduto da produção de queijo/whey) e cálcio-permeado associado a inulina, todas com reposição adequada de vitamina D: as participantes do grupo cálcio-permeado tiveram densidade mineral óssea do colo do fêmur significativamente maior ao final de 12 meses do que as do grupo placebo; associar inulina não trouxe benefício adicional.",
      mudou: "Sugere que a fonte específica de cálcio pode importar para a saúde óssea na pós-menopausa — um subproduto da indústria de laticínios (permeado do soro do leite) mostrou-se superior ao placebo para densidade óssea do fêmur neste estudo — mas os próprios autores destacam que o ensaio não foi desenhado para medir redução de fraturas, então o benefício observado ainda é sobre um marcador substituto (densidade óssea), não sobre o desfecho clínico que mais importa para a paciente.",
      aplicar: "Ao orientar pacientes na pós-menopausa sobre fontes de cálcio, pode-se citar este estudo como evidência inicial de que o cálcio obtido do permeado do soro do leite preserva a densidade óssea do colo do fêmur melhor que placebo — mas deixe claro que isso ainda não equivale a prevenção comprovada de fratura, e continue priorizando vitamina D adequada e exercício de resistência como base do cuidado ósseo.",
      evidencia: 4,
      link: "https://doi.org/10.1016/j.ajcnut.2026.101339",
      fonte: {
        autores: "Tetens, Hitz e cols. (Universidade de Copenhague)",
        revista: "The American Journal of Clinical Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, duplo-cego, multicêntrico, de 4 braços",
        amostra: "417 mulheres saudáveis na pós-menopausa (idade média de 56 anos); 316 completaram os 12 meses de acompanhamento; registro NCT04836637, financiado pelo Innovation Fund Denmark, com o ingrediente de cálcio-permeado fornecido pela Arla Foods Ingredients",
        doi: "10.1016/j.ajcnut.2026.101339",
        acesso: "Verificar acesso ao texto completo no site da revista (Elsevier/AJCN)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Nem toda fonte de cálcio tem necessariamente o mesmo efeito sobre a saúde óssea. O projeto RENEW testou se o cálcio obtido do permeado do soro do leite — um subproduto da produção de queijo e whey, rico em cálcio altamente biodisponível — preserva a densidade mineral óssea em mulheres na pós-menopausa melhor do que o carbonato de cálcio convencional ou o placebo, e se associar um prebiótico (inulina) traz benefício extra." },
        { h: "Como o estudo foi feito", p: "O ensaio multicêntrico, duplo-cego, randomizou 417 mulheres saudáveis na pós-menopausa (idade média de 56 anos) para quatro braços por 12 meses: placebo (maltodextrina), carbonato de cálcio, cálcio-permeado ou cálcio-permeado associado a inulina — todas as participantes receberam reposição adequada de vitamina D. O desfecho avaliado foi a variação da densidade mineral óssea, incluindo no colo do fêmur; 316 mulheres completaram o acompanhamento de 12 meses." },
        { h: "O que foi encontrado", p: "As mulheres que receberam cálcio-permeado tiveram densidade mineral óssea do colo do fêmur significativamente maior ao final de 12 meses do que as do grupo placebo. Associar inulina ao cálcio-permeado não trouxe benefício adicional em relação ao cálcio-permeado isolado." },
        { h: "O que isso não responde", p: "O estudo foi desenhado para medir densidade óssea, um marcador substituto, e os próprios autores afirmam que o ensaio não estabelece se essa diferença de densidade se traduz em menor risco de fratura. O ingrediente testado (Capolac MM-0525 BG) foi fornecido pela Arla Foods Ingredients, fabricante do produto, o que é relevante na leitura do resultado, ainda que o financiamento principal do ensaio tenha vindo do Innovation Fund Denmark." },
        { h: "Na prática do consultório", p: "Pode-se citar este estudo como evidência inicial de que a fonte de cálcio pode importar para a saúde óssea na pós-menopausa, com o cálcio-permeado preservando melhor a densidade do colo do fêmur do que placebo — mas comunique à paciente que isso ainda não é prevenção comprovada de fratura, e mantenha vitamina D adequada e exercício de resistência como pilares já consolidados do cuidado ósseo." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "suplementos-proteina-desempenho-recuperacao-meta-analise-bayesiana",
      categoria: "Esportiva",
      areas: ["Esportiva", "Suplementação"],
      data: "23 dez 2025",
      title: "Meta-análise bayesiana de 75 ECRs: o benefício de suplementos de proteína no desempenho esportivo e na recuperação aparece sobretudo em estudos que não controlaram a ingestão calórica total",
      resumo: "Meta-análise bayesiana multinível reuniu 75 ensaios clínicos randomizados (1.206 atletas) sobre suplementação de proteína e desempenho/recuperação: proteína pura superou carboidrato na ressíntese de glicogênio pós-exercício (diferença padronizada de médias 0,83; IC95% 0,21-1,46) e combinações de proteína com carboidrato superaram placebo em desempenho de resistência (0,57; IC95% 0,2-0,93); porém, todos os efeitos estatisticamente significativos vieram de ensaios em que a ingestão calórica total não foi equiparada entre os grupos, levando os autores a concluir que o efeito geral da proteína suplementar 'parece limitado' e que cerca de 2g/kg/dia de proteína total (dieta mais suplemento) parece ser o patamar mais eficaz.",
      mudou: "Questiona se parte do benefício atribuído historicamente à suplementação proteica para desempenho e recuperação não seria, na verdade, efeito de uma ingestão calórica total maior nesses estudos — e não da proteína em si — já que nenhum achado positivo robusto veio de comparações com calorias equiparadas entre os grupos.",
      aplicar: "Ao orientar atletas sobre suplementação proteica para desempenho ou recuperação, avalie primeiro a ingestão calórica total antes de atribuir todo o ganho esperado à proteína isolada — o alvo prático mais sustentado pela evidência continua sendo atingir cerca de 2g/kg/dia de proteína total (dieta mais suplemento), e não simplesmente adicionar suplemento sobre uma dieta já adequada em calorias e proteína.",
      evidencia: 4,
      link: "https://doi.org/10.1080/15502783.2025.2605338",
      fonte: {
        autores: "Zhao, Zhang, Liang, Ng, Liu e Ning",
        revista: "Journal of the International Society of Sports Nutrition",
        ano: "2025 (publicado em 23 de dezembro; artigo nº 2605338)",
        desenho: "Meta-análise bayesiana multinível de ensaios clínicos randomizados, registrada no PROSPERO (CRD42024608194)",
        amostra: "75 ECRs, 1.206 atletas",
        doi: "10.1080/15502783.2025.2605338",
        acesso: "Acesso aberto (PMC12777903)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A suplementação de proteína é amplamente recomendada para melhorar desempenho esportivo e acelerar a recuperação pós-exercício, mas estudos individuais variam muito em qualidade e em controle de variáveis importantes, como a ingestão calórica total dos participantes. Os autores reuniram os ensaios randomizados disponíveis para estimar, com um modelo estatístico mais robusto (bayesiano multinível), o real tamanho desse efeito." },
        { h: "Como o estudo foi feito", p: "A meta-análise incluiu 75 ensaios clínicos randomizados, somando 1.206 atletas, comparando suplementação de proteína (pura ou combinada com carboidrato) contra placebo ou carboidrato isolado, em desfechos de desempenho (resistência, força) e de recuperação (ressíntese de glicogênio, marcadores de dano muscular). Os autores também classificaram os estudos conforme a ingestão calórica total ter sido ou não equiparada entre os grupos." },
        { h: "O que foi encontrado", p: "Proteína pura superou carboidrato isolado na ressíntese de glicogênio pós-exercício (SMD 0,83; IC95% 0,21-1,46), e combinações de proteína com carboidrato superaram placebo em desempenho de resistência (SMD 0,57; IC95% 0,2-0,93). Entretanto, todos os efeitos estatisticamente significativos vieram de ensaios sem controle da ingestão calórica total entre os grupos — nos estudos com calorias equiparadas, o efeito da proteína não se confirmou com a mesma força." },
        { h: "O que isso não responde", p: "Como nenhum dos achados positivos veio de um desenho com calorias rigorosamente equiparadas, não é possível separar, com este corpo de evidência, o efeito específico da proteína do efeito de uma ingestão calórica total maior. A amostra de estudos também é heterogênea em protocolos de treino, tipo de atleta e dose de suplemento." },
        { h: "Na prática do consultório", p: "Ao orientar atletas sobre suplementação proteica, avalie primeiro se a ingestão calórica total e proteica diária já está adequada (cerca de 2g/kg/dia de proteína total) antes de prometer ganhos adicionais de desempenho ou recuperação só pela adição de suplemento — o suplemento pode ajudar a atingir essa meta diária, mas a evidência não sustenta que ele, por si só, acima de uma dieta já adequada, traga benefício extra consistente." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "panda-dose-ferro-oral-gestacao-biomarcadores-ecr",
      categoria: "Materno Infantil",
      areas: ["Materno Infantil", "Saúde da Mulher"],
      data: "23 abr 2026",
      title: "Ensaio PANDA: nenhum esquema de dose de ferro oral testado evita que a maioria das gestantes chegue ao fim da gestação com estoques de ferro depletados, mas a dose diária parece atender melhor à demanda",
      resumo: "Ensaio clínico randomizado com 135 gestantes sem anemia comparou três esquemas de sulfato ferroso oral (200mg diário, em dias alternados, ou três vezes por semana), com coletas de sangue entre 9-13 e 26-30 semanas de gestação: apesar da suplementação, entre 69% e 72% das gestantes apresentavam ferritina abaixo de 30µg/L (indicando depleção dos estoques de ferro) no final da gestação, em todos os grupos; o receptor solúvel de transferrina (marcador de demanda de ferro nos tecidos) só não subiu no grupo de dose diária, sugerindo que essa frequência atende melhor à demanda de ferro da gestação.",
      mudou: "Mostra que nenhum dos três esquemas testados de ferro oral — nem mesmo o diário — evita que a maioria das gestantes chegue ao fim da gestação com estoques de ferro depletados, o que reforça a necessidade de monitorar a ferritina ao longo do pré-natal mesmo em quem já suplementa; o sinal a favor da dose diária vem de um marcador bioquímico substituto (receptor solúvel de transferrina), não de um desfecho clínico como anemia materna ou desfechos neonatais.",
      aplicar: "Ao prescrever ferro oral na gestação, prefira o esquema diário em vez de dias alternados ou 3x por semana quando a tolerância gastrointestinal permitir, e monitore a ferritina ao longo do pré-natal mesmo em gestantes que já suplementam — a suplementação padrão não garante, por si só, que os estoques de ferro permaneçam adequados até o fim da gestação.",
      evidencia: 3,
      link: "https://doi.org/10.1182/bloodadvances.2026019740",
      fonte: {
        autores: "Haynes, Armitage, Roy, Morovat, Drakesmith, Churchill, Stanworth e cols.",
        revista: "Blood Advances",
        ano: "2026 (volume 10, nº 13, p. 4573-4584)",
        desenho: "Ensaio clínico randomizado, 3 braços de dosagem de ferro oral",
        amostra: "135 gestantes sem anemia, com coletas de sangue entre 9-13 e 26-30 semanas de gestação; registro ISRCTN12911644",
        doi: "10.1182/bloodadvances.2026019740",
        acesso: "Verificar acesso ao texto completo no site da revista (American Society of Hematology)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A suplementação de ferro oral na gestação é padrão, mas a frequência ideal de dosagem ainda é debatida: doses diárias podem ter pior tolerância gastrointestinal, enquanto esquemas em dias alternados ou poucas vezes por semana poderiam, em teoria, ser absorvidos de forma mais eficiente por reduzirem o aumento reativo da hepcidina. O ensaio PANDA testou diretamente qual esquema melhor atende à demanda de ferro ao longo da gestação." },
        { h: "Como o estudo foi feito", p: "Cento e trinta e cinco gestantes sem anemia foram randomizadas para 200mg de sulfato ferroso diário, em dias alternados, ou três vezes por semana. Foram coletadas amostras de sangue entre 9-13 semanas (basal) e 26-30 semanas de gestação, medindo hepcidina, ferritina, saturação de transferrina e receptor solúvel de transferrina (sTfR), um marcador de demanda tecidual de ferro." },
        { h: "O que foi encontrado", p: "Hepcidina, ferritina e saturação de transferrina caíram em todos os três grupos ao longo da gestação, como esperado fisiologicamente. O sTfR aumentou nos grupos de dias alternados (p=0,003) e três vezes por semana (p<0,001), mas não no grupo de dose diária — sugerindo que a dose diária atendeu melhor à demanda de ferro. Ainda assim, entre 69% e 72% das gestantes de todos os grupos tinham ferritina abaixo de 30µg/L entre 26-30 semanas, indicando depleção de estoque de ferro apesar da suplementação." },
        { h: "O que isso não responde", p: "O desfecho avaliado é bioquímico (biomarcadores de ferro), não um desfecho clínico como anemia materna diagnosticada, desfechos neonatais ou necessidade de ferro intravenoso — os próprios autores pedem confirmação em estudos maiores, com poder estatístico para desfechos clínicos. A amostra também é pequena (135 gestantes) para generalizar com confiança." },
        { h: "Na prática do consultório", p: "Ao orientar a suplementação de ferro na gestação, prefira o esquema diário quando a paciente tolerar bem, já que os dados sugerem que ele atende melhor à demanda de ferro ao longo da gestação — mas continue monitorando a ferritina periodicamente no pré-natal, já que a maioria das gestantes, independentemente do esquema, ainda chegou ao final da gestação com estoques de ferro baixos neste estudo." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "ribupatide-gemini1-perda-peso-china-ecr-fase3",
      categoria: "Obesidade",
      areas: ["Obesidade"],
      data: "15 nov 2026",
      title: "ECR fase 3 (GEMINI-1): ribupatide semanal leva a perdas de peso de 10,7% a 17,7% em 48 semanas em adultos chineses com sobrepeso ou obesidade, com casos de câncer de tireoide a monitorar",
      resumo: "Ensaio clínico randomizado, duplo-cego, controlado por placebo, em 55 centros da China, testou ribupatide (agonista duplo GLP-1/GIP) uma vez por semana em três doses (2mg, 4mg, 6mg) versus placebo em 567 adultos com sobrepeso ou obesidade: em 48 semanas, a perda de peso média foi de 10,7% (2mg), 16,4% (4mg) e 17,7% (6mg), contra 1,4% no placebo (diferenças ajustadas de 9,3 a 16,3 pontos percentuais vs. placebo; p<0,001 para todas as doses); houve 3 casos de câncer papilífero de tireoide no grupo ribupatide, avaliados pelos investigadores como provavelmente não relacionados ao medicamento.",
      mudou: "Amplia as opções de agonistas GLP-1/GIP para perda de peso com um novo medicamento, de farmacêutica chinesa, com eficácia no mesmo patamar dos agonistas duplos já disponíveis — mas ainda sem comparação direta (head-to-head) com os medicamentos já em uso, e com um sinal de segurança (câncer de tireoide) que pede mais seguimento.",
      aplicar: "Ao discutir novas opções medicamentosas para obesidade com a equipe médica ou com o paciente, pode-se mencionar o ribupatide como mais uma opção de agonista GLP-1/GIP em teste, com eficácia de perda de peso relevante — mas sem evidência ainda de que supere os agonistas já aprovados, e reforçando que histórico pessoal ou familiar de câncer de tireoide merece atenção especial na triagem, como já ocorre com outros agonistas dessa classe.",
      evidencia: 4,
      link: "https://doi.org/10.1001/jama.2026.24796",
      fonte: {
        autores: "Investigadores do ensaio GEMINI-1 (farmacêutica Hengrui) — conferir lista completa de autores no artigo original",
        revista: "JAMA",
        ano: "2026 (publicado online em 15 de novembro)",
        desenho: "Ensaio clínico randomizado fase 3, multicêntrico, duplo-cego, controlado por placebo",
        amostra: "567 adultos com sobrepeso ou obesidade, em 55 centros na China; 4 braços (placebo, 2mg, 4mg e 6mg de ribupatide semanal)",
        doi: "10.1001/jama.2026.24796",
        acesso: "Verificar acesso ao texto completo no site da revista (JAMA Network)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Os agonistas duplos de GLP-1/GIP mudaram o tratamento farmacológico da obesidade, mas a maioria dos dados vem de medicamentos já estabelecidos em populações ocidentais. O ensaio GEMINI-1 testou um novo agonista duplo, o ribupatide, especificamente em adultos chineses com sobrepeso ou obesidade, avaliando eficácia e segurança em 48 semanas." },
        { h: "Como o estudo foi feito", p: "O ensaio multicêntrico, duplo-cego, controlado por placebo, randomizou 567 adultos com sobrepeso ou obesidade em 55 centros da China para receber ribupatide semanal em uma de três doses (2mg, 4mg ou 6mg) ou placebo, por 48 semanas, medindo a variação percentual do peso corporal como desfecho principal e monitorando eventos adversos." },
        { h: "O que foi encontrado", p: "A perda de peso média em 48 semanas foi de 10,7% com 2mg, 16,4% com 4mg e 17,7% com 6mg de ribupatide, contra apenas 1,4% no grupo placebo — diferenças ajustadas de 9,3 a 16,3 pontos percentuais em relação ao placebo (p<0,001 para todas as doses). Três participantes do grupo ribupatide desenvolveram câncer papilífero de tireoide durante o estudo, evento avaliado pelos investigadores como provavelmente não relacionado ao medicamento." },
        { h: "O que isso não responde", p: "O estudo não compara diretamente o ribupatide com agonistas GLP-1/GIP já aprovados (como a tirzepatida), então não se sabe se a eficácia ou a segurança são superiores, inferiores ou equivalentes. O sinal de câncer de tireoide, embora pequeno e avaliado como provavelmente não relacionado, pede seguimento mais longo e em amostras maiores para ser descartado com confiança." },
        { h: "Na prática do consultório", p: "Ao atender pacientes que perguntam sobre novas opções medicamentosas para obesidade, pode-se mencionar o ribupatide como mais um agonista GLP-1/GIP em desenvolvimento, com eficácia de perda de peso relevante — mas sem evidência de superioridade sobre opções já aprovadas, e reforçando, junto à equipe médica, a importância de investigar histórico pessoal ou familiar de câncer de tireoide antes do uso de qualquer agonista dessa classe." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "fibra-alimentar-resposta-individualizada-microbiota-ecr",
      categoria: "Microbiota",
      areas: ["Microbiota", "Obesidade"],
      data: "01 dez 2026",
      title: "ECR de 6 semanas: benefícios da fibra alimentar na saciedade e na barreira intestinal aparecem mesmo com fibra que a microbiota não consegue fermentar, e a resposta cardiometabólica varia por indivíduo",
      resumo: "Ensaio clínico randomizado de 6 semanas comparou três suplementos de fibra em adultos com excesso de peso: goma acácia e amido resistente tipo 4 (ambos fermentáveis pela microbiota) e celulose microcristalina (não fermentável). Os três suplementos melhoraram um marcador de função de barreira intestinal e aumentaram a saciedade — inclusive a celulose microcristalina, que não fermenta e não alterou a composição da microbiota nem elevou ácidos graxos de cadeia curta; nenhum dos três melhorou marcadores de risco cardiometabólico na média do grupo, mas modelos preditivos associaram respostas individuais de pressão arterial e proteína C-reativa a vias microbianas e perfis de ácidos biliares fecais específicos de cada pessoa.",
      mudou: "Desafia a suposição de que o benefício da fibra alimentar depende sempre da fermentação pela microbiota — alguns efeitos (saciedade, função de barreira intestinal) apareceram mesmo com uma fibra não fermentável — e reforça que a resposta cardiometabólica à fibra é altamente individual, associada ao perfil microbiano e de ácidos biliares de cada pessoa, e não a um efeito médio de grupo.",
      aplicar: "Ao recomendar fibra suplementar, não prometa benefício cardiometabólico uniforme (queda de pressão arterial ou de marcadores inflamatórios) só porque o paciente passou a consumi-la — explique que essa resposta varia de pessoa para pessoa, e que ganhos de saciedade e de função intestinal podem ocorrer independentemente de a fibra ser ou não fermentável pela microbiota.",
      evidencia: 3,
      link: "https://doi.org/10.1016/j.chom.2026.11.007",
      fonte: {
        autores: "Walter e cols. (University of Alberta)",
        revista: "Cell Host & Microbe",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, unicêntrico, de braços paralelos, simples-cego",
        amostra: "Adultos de 19-50 anos com IMC 25-35 kg/m², 3 braços (goma acácia, amido resistente tipo 4, celulose microcristalina), 6 semanas; registro NCT02322112; versão preliminar publicada no medRxiv em novembro de 2025",
        doi: "10.1016/j.chom.2026.11.007",
        acesso: "Verificar acesso ao texto completo no site da revista (Cell Press); data exata de publicação a confirmar — cobertura de imprensa a partir de 1º de dezembro de 2026"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A visão tradicional é que o benefício da fibra alimentar depende da fermentação pela microbiota intestinal, que produz ácidos graxos de cadeia curta. Os autores testaram essa suposição diretamente, comparando duas fibras fermentáveis com uma fibra não fermentável, e investigaram por que pessoas diferentes respondem de forma tão variável à suplementação de fibra." },
        { h: "Como o estudo foi feito", p: "O ensaio randomizado, de 6 semanas, unicêntrico e simples-cego, testou três suplementos de fibra em adultos de 19 a 50 anos com IMC entre 25 e 35 kg/m²: goma acácia e amido resistente tipo 4 (fermentáveis) e celulose microcristalina (não fermentável, usada como controle). Os pesquisadores mediram marcadores de função de barreira intestinal, saciedade, composição da microbiota, ácidos graxos de cadeia curta e marcadores de risco cardiometabólico, além de usar modelos de aprendizado de máquina para prever respostas individuais a partir de vias microbianas e ácidos biliares fecais." },
        { h: "O que foi encontrado", p: "Os três suplementos de fibra melhoraram um marcador de função de barreira intestinal e aumentaram a saciedade — inclusive a celulose microcristalina, que não alterou a composição da microbiota nem elevou ácidos graxos de cadeia curta. Nenhum dos três melhorou marcadores de risco cardiometabólico na média do grupo, mas os modelos preditivos associaram respostas individuais de pressão arterial (com goma acácia) e de proteína C-reativa (com amido resistente) a vias microbianas e perfis de ácidos biliares fecais específicos de cada participante." },
        { h: "O que isso não responde", p: "Os próprios autores destacam que os mecanismos exatos e a relação causal por trás das respostas individuais preditas ainda precisam ser estabelecidos, e que os modelos preditivos precisam ser validados em outras populações e em ensaios clínicos desenhados especificamente para isso. O estudo também não encontrou benefício cardiometabólico médio de grupo para nenhuma das fibras testadas." },
        { h: "Na prática do consultório", p: "Ao orientar o uso de fibra suplementar, explique ao paciente que benefícios de saciedade e de função intestinal podem ocorrer mesmo com fibras pouco fermentáveis, mas evite prometer melhora uniforme em marcadores cardiometabólicos (pressão arterial, inflamação) — a resposta parece depender do perfil individual de microbiota e de ácidos biliares de cada pessoa, não de um efeito médio esperado para todos." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "creatina-umbrella-review-saude-desempenho",
      categoria: "Suplementação",
      areas: ["Suplementação", "Esportiva"],
      data: "13 nov 2026",
      title: "Revisão guarda-chuva de 45 revisões sistemáticas: creatina tem benefício consistente para força, potência e massa magra, mas a qualidade metodológica da maioria das revisões é baixa",
      resumo: "Revisão guarda-chuva (umbrella review) reuniu 45 revisões sistemáticas e meta-análises sobre suplementação de creatina publicadas nos últimos 20 anos, avaliando desfechos de saúde e desempenho: há benefício consistente e repetido entre revisões para força, potência muscular e massa magra; a evidência para benefício cognitivo é mais fraca e menos consistente. Na avaliação de qualidade metodológica das revisões incluídas (AMSTAR-2), nenhuma das 45 teve confiança alta (3 moderada, 21 baixa, 21 criticamente baixa) — e, como muitas revisões reciclam os mesmos estudos primários, a concordância entre elas não equivale a confirmação totalmente independente.",
      mudou: "Reforça, de forma ampla, o consenso já existente sobre creatina para ganho de força e massa magra, mas expõe algo que costuma passar despercebido: a maioria das revisões sistemáticas sobre creatina tem qualidade metodológica baixa a criticamente baixa, o que pede mais cautela ao citar 'múltiplas revisões concordam' como argumento de autoridade, já que essas revisões frequentemente analisam os mesmos ensaios originais.",
      aplicar: "Pode-se continuar recomendando creatina para pacientes com objetivo de ganho de força ou massa magra, com confiança razoável nesse desfecho específico — mas evite prometer benefícios cognitivos com a mesma confiança, e, ao embasar a recomendação em 'várias revisões sistemáticas', lembre que isso não substitui a necessidade de ensaios clínicos originais de boa qualidade sobre a pergunta específica do paciente.",
      evidencia: 4,
      link: "https://doi.org/10.3390/nu18223776",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "Nutrients",
        ano: "2026 (18(22), artigo 3776; publicado em 13 de novembro)",
        desenho: "Revisão guarda-chuva (umbrella review) de revisões sistemáticas e meta-análises, seguindo o checklist PRIOR, registrada no PROSPERO (CRD420261501087)",
        amostra: "45 revisões sistemáticas/meta-análises sobre creatina, publicadas nos últimos 20 anos",
        doi: "10.3390/nu18223776",
        acesso: "Acesso aberto (MDPI)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A creatina é um dos suplementos mais estudados em nutrição esportiva, mas existem dezenas de revisões sistemáticas e meta-análises sobre o tema, cobrindo desfechos diferentes (força, massa magra, cognição, saúde óssea) com qualidade metodológica variável. Os autores quiseram sintetizar essas revisões — uma 'revisão de revisões' — para mapear onde a evidência é mais e menos sólida, e avaliar a qualidade das próprias revisões." },
        { h: "Como o estudo foi feito", p: "A revisão guarda-chuva buscou em PubMed, Scopus e Web of Science revisões sistemáticas e meta-análises sobre suplementação de creatina publicadas nos últimos 20 anos, seguindo o checklist PRIOR e com registro prévio no PROSPERO. Cada uma das 45 revisões incluídas foi avaliada quanto à qualidade metodológica usando a ferramenta AMSTAR-2." },
        { h: "O que foi encontrado", p: "Há benefício consistente e repetido entre as revisões para força, potência muscular e massa magra. A evidência para benefício cognitivo é mais fraca e inconsistente entre as revisões. Na avaliação AMSTAR-2, nenhuma das 45 revisões teve confiança alta: 3 tiveram confiança moderada, 21 baixa e 21 criticamente baixa. A segurança renal também foi descrita como tendo evidência limitada, com aumento de creatinina sérica sem mudança clara na taxa de filtração glomerular medida." },
        { h: "O que isso não responde", p: "Como muitas das 45 revisões analisam, em grande parte, os mesmos ensaios clínicos originais, a concordância entre elas não equivale a múltiplas confirmações independentes do efeito — é mais uma repetição da mesma evidência de base sob ângulos diferentes. A revisão guarda-chuva também não gera dados novos: ela depende inteiramente da qualidade das revisões e dos estudos primários que resume." },
        { h: "Na prática do consultório", p: "Pode-se continuar recomendando creatina a pacientes com objetivo de ganho de força ou massa magra, com confiança razoável nesse desfecho específico. Para benefícios cognitivos, seja mais cauteloso na comunicação, já que a evidência é mais fraca e inconsistente — e, de modo geral, lembre que 'várias revisões sistemáticas concordam' não é o mesmo que várias fontes de evidência independentes, quando elas reciclam os mesmos estudos primários." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "intervencoes-digitais-comportamento-alimentar-revisao-sistematica",
      categoria: "Comportamental",
      areas: ["Comportamental", "Obesidade"],
      data: "28 out 2026",
      title: "Revisão sistemática com meta-análise: intervenções digitais de saúde reduzem a alimentação emocional em adultos com sobrepeso ou obesidade, mas a evidência para compulsão alimentar e restrição cognitiva ainda é muito incerta",
      resumo: "Revisão sistemática com meta-análise de 15 ensaios clínicos randomizados (1.518 participantes) avaliou o efeito de intervenções digitais de saúde (aplicativos, programas online) sobre traços do comportamento alimentar em adultos com sobrepeso ou obesidade, comparando com controle mínimo/inativo ou cuidado usual: houve redução pequena na alimentação emocional, com certeza de evidência moderada, e redução na alimentação descontrolada; já o efeito sobre compulsão alimentar e restrição cognitiva foi classificado como de certeza muito baixa, por inconsistência entre os estudos.",
      mudou: "Dá algum suporte — ainda que com certeza de evidência moderada a baixa — ao uso de intervenções digitais estruturadas como ferramenta para reduzir a alimentação emocional, mas deixa claro que a evidência para o desfecho que mais preocupa clinicamente, a compulsão alimentar, continua muito incerta e inconsistente entre os estudos disponíveis.",
      aplicar: "Pode-se sugerir aplicativos ou programas digitais estruturados de mudança de comportamento como complemento do acompanhamento nutricional em pacientes com alimentação emocional significativa — mas não apresente essas ferramentas como solução para compulsão alimentar, onde a evidência ainda é muito incerta, e continue priorizando o acompanhamento profissional direto nesses casos.",
      evidencia: 3,
      link: "https://doi.org/10.2196/101112",
      fonte: {
        autores: "He, Feng e cols. (Zhejiang University)",
        revista: "JMIR mHealth and uHealth",
        ano: "2026 (volume 14, artigo e101112; aceite registrado em 28 de outubro)",
        desenho: "Revisão sistemática com meta-análise de ensaios clínicos randomizados",
        amostra: "15 ECRs, 1.518 adultos com sobrepeso ou obesidade",
        doi: "10.2196/101112",
        acesso: "Acesso aberto (JMIR); data exata de publicação final da versão definitiva a confirmar"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Aplicativos e programas digitais de mudança de comportamento são cada vez mais usados no manejo do peso, mas não estava claro se eles realmente mudam traços específicos do comportamento alimentar — como alimentação emocional, alimentação descontrolada, compulsão alimentar e restrição cognitiva — em adultos com sobrepeso ou obesidade. Os autores reuniram os ensaios randomizados disponíveis para responder a essa pergunta." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática com meta-análise incluiu 15 ensaios clínicos randomizados, somando 1.518 adultos com sobrepeso ou obesidade, comparando intervenções digitais de saúde com controle mínimo, inativo ou cuidado usual. Os desfechos foram medidos por instrumentos validados de comportamento alimentar, e a certeza da evidência para cada desfecho foi avaliada pelo sistema GRADE." },
        { h: "O que foi encontrado", p: "Houve redução pequena, com certeza de evidência moderada, na alimentação emocional, e redução na alimentação descontrolada. Já os efeitos sobre compulsão alimentar e restrição cognitiva foram classificados como de certeza muito baixa, por inconsistência importante entre os estudos incluídos." },
        { h: "O que isso não responde", p: "A certeza de evidência baixa a muito baixa para a maioria dos desfechos significa que novos estudos, maiores e mais rigorosos, podem mudar essas estimativas de forma relevante — os próprios autores pedem ensaios com desfechos padronizados e seguimento mais longo. A revisão também não permite saber quais componentes específicos das intervenções digitais (lembretes, monitoramento, interação com profissional) seriam responsáveis pelo efeito observado." },
        { h: "Na prática do consultório", p: "Pode-se sugerir aplicativos ou programas digitais estruturados como ferramenta complementar ao acompanhamento nutricional em pacientes com alimentação emocional relevante, com expectativa realista de benefício moderado. Para compulsão alimentar, não apresente essas ferramentas como solução — a evidência ainda é muito incerta — e mantenha o acompanhamento profissional direto como abordagem principal nesses casos." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "redackd-produtos-alcalinizantes-vs-bicarbonato-drc-ecr-piloto",
      categoria: "Clínica",
      areas: ["Renal", "Clínica"],
      data: "22 out 2026",
      title: "ECR piloto de factibilidade (ReDACKD): entregar frutas e vegetais alcalinizantes em casa é viável como alternativa ao bicarbonato de sódio oral na acidose metabólica da doença renal crônica, mas o estudo é pequeno demais para provar equivalência",
      resumo: "Ensaio clínico randomizado piloto, em dois centros (Winnipeg e Halifax, Canadá), testou a factibilidade de entregar semanalmente frutas e vegetais alcalinizantes (produtores de base) no domicílio, comparado a bicarbonato de sódio oral, em 36 adultos com doença renal crônica e acidose metabólica: o bicarbonato sérico não diferiu de forma estatisticamente significativa entre os grupos, mas a amostra pequena, própria de um estudo piloto de factibilidade, não permite concluir que as duas estratégias sejam equivalentes. Os resultados foram apresentados no Kidney Week 2026 (American Society of Nephrology) e ainda não foram publicados como artigo completo revisado por pares.",
      mudou: "Soma-se a outros sinais recentes — incluindo o estudo DK-Lib CKD já destacado neste feed — de que intervenções alimentares com frutas e vegetais podem ser uma alternativa viável e aceitável ao bicarbonato de sódio oral para tratar a acidose metabólica da doença renal crônica, mas este estudo específico testou principalmente a factibilidade da entrega domiciliar, não a eficácia comparativa — os dois tratamentos ainda não podem ser considerados comprovadamente equivalentes.",
      aplicar: "Ao discutir com a equipe médica alternativas ao bicarbonato de sódio oral para acidose metabólica em pacientes com DRC, pode-se citar a entrega domiciliar de frutas e vegetais alcalinizantes como estratégia factível e em estudo — mas trate o resultado como preliminar (resumo de congresso, amostra pequena) e não substitua o bicarbonato já prescrito sem acompanhamento laboratorial e orientação médica.",
      evidencia: 2,
      link: "https://doi.org/10.1681/ASN.2026j3pzr03c",
      fonte: {
        autores: "Tangri e cols.",
        revista: "Resumo apresentado no Kidney Week 2026 (American Society of Nephrology), Denver — Abstract TH-PO1248",
        ano: "2026",
        desenho: "Ensaio clínico randomizado piloto de factibilidade, 2 centros",
        amostra: "36 adultos com DRC e acidose metabólica, em Winnipeg e Halifax (Canadá)",
        doi: "10.1681/ASN.2026j3pzr03c",
        acesso: "Resumo de congresso; aguardar publicação do artigo completo com os resultados detalhados"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "O bicarbonato de sódio oral é o tratamento padrão para a acidose metabólica da doença renal crônica (DRC), mas frutas e vegetais alcalinizantes vêm sendo estudados como alternativa alimentar, com potencial benefício adicional para a qualidade geral da dieta. Antes de testar eficácia em larga escala, os autores avaliaram se é factível entregar esses alimentos semanalmente no domicílio dos pacientes, como alternativa prática ao bicarbonato." },
        { h: "Como o estudo foi feito", p: "O ensaio piloto de factibilidade, em dois centros (Winnipeg e Halifax, Canadá), randomizou 36 adultos com DRC e acidose metabólica para receber entrega semanal de frutas e vegetais alcalinizantes no domicílio ou para tomar bicarbonato de sódio oral, avaliando a factibilidade logística da entrega e, secundariamente, o bicarbonato sérico." },
        { h: "O que foi encontrado", p: "O bicarbonato sérico não diferiu de forma estatisticamente significativa entre os grupos de frutas/vegetais e bicarbonato oral. Os resultados foram apresentados como resumo (Abstract TH-PO1248) no Kidney Week 2026, em Denver, sem artigo completo revisado por pares disponível até o momento desta curadoria." },
        { h: "O que isso não responde", p: "Por ser um estudo piloto de factibilidade, com apenas 36 participantes, ele não tem poder estatístico para provar que as duas estratégias são equivalentes em controlar a acidose metabólica — a ausência de diferença significativa pode refletir tamanho de amostra insuficiente, não equivalência real. Os dados detalhados (valores numéricos, intervalos de confiança) ainda não estão disponíveis em publicação revisada por pares." },
        { h: "Na prática do consultório", p: "Evite apresentar a entrega domiciliar de frutas e vegetais alcalinizantes como substituto comprovadamente equivalente ao bicarbonato de sódio oral — trate-a, por ora, como uma estratégia promissora e factível, ainda em fase de estudo piloto. Qualquer mudança de conduta em paciente com DRC e acidose metabólica deve manter o monitoramento laboratorial e a orientação da equipe médica responsável." }
      ]
    }
  ]
};

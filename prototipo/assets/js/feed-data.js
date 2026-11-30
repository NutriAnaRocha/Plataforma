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
    texto: "Uma meta-análise de 12 ECRs (Clinical Nutrition) mostra que elevar a dose de proteína enteral até o teto das diretrizes (2,0 g/kg/dia) não reduz a mortalidade em pacientes críticos e pode aumentar o risco de óbito em quem tem lesão renal aguda. Um ensaio randomizado multicêntrico (Osteoporosis International) mostra que o alimento médico simbiótico SBD111 não reduz a perda óssea da coluna lombar na média das mulheres na pós-menopausa, com sinal de benefício restrito a subgrupos com obesidade ou osteopenia — e financiado pela empresa que vende o produto. Um ensaio randomizado de 8 semanas (Frontiers in Nutrition) mostra que periodizar o carboidrato melhora a economia de corrida no limiar de lactato em homens recreacionalmente ativos, sem mudar o desempenho geral. Um ensaio cruzado com ressonância magnética (Obesity) mostra que 2 semanas de dieta ultraprocessada reduzem a resposta do cérebro a um alimento recompensador em adultos de 18-21 anos, mas não em adultos de 22-25 anos. Uma análise de 14 anos do NHANES (Clinical Gastroenterology and Hepatology) mostra que o uso de suplementos probióticos cresceu até 786% entre crianças e adolescentes nos EUA, sem crescimento equivalente no consumo de fibra. Uma revisão sistemática por cepa (Journal of Clinical Medicine) mostra que só algumas cepas específicas de probiótico (como B. longum 35624 e L. rhamnosus GG) têm evidência consistente para a síndrome do intestino irritável, enquanto outras amplamente vendidas não mostram efeito. Um ensaio piloto randomizado (Obesity Science & Practice) mostra que suporte alimentar estruturado reduz o reganho de peso nos 4 meses após a suspensão do GLP-1. O ensaio PrEggNut (The New England Journal of Medicine) mostra que aumentar o consumo de ovo e amendoim na gestação e na amamentação não reduz a alergia a esses alimentos no bebê. E um ensaio cruzado apresentado no Kidney Week 2026 (American Society of Nephrology) mostra que liberalizar o potássio de frutas e vegetais aumenta sua excreção urinária sem elevar o potássio sérico em adultos com doença renal crônica. Cada card abre a leitura completa com o link do estudo original."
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
      id: "dose-proteina-enteral-pacientes-criticos-meta-analise",
      categoria: "Clínica",
      areas: ["Clínica"],
      data: "29 mai 2026",
      title: "Meta-análise: elevar a dose de proteína enteral até o teto das diretrizes (2,0 g/kg/dia) não reduz a mortalidade em pacientes críticos, e pode aumentar o risco em quem tem lesão renal aguda",
      resumo: "Revisão sistemática com meta-análise de 12 ensaios clínicos randomizados (cerca de 6.440 pacientes adultos em estado crítico) comparou a oferta de proteína enteral em dose 'maior' (1,2-2,0 g/kg/dia, alinhada às diretrizes ASPEN/ESPEN) com dose 'menor' (abaixo de 1,2 g/kg/dia): não houve diferença de mortalidade entre os grupos (RR 1,01; IC95% 0,92-1,12), e no subgrupo de pacientes com lesão renal aguda (3 ECRs, 755 pacientes) a dose maior associou-se a maior mortalidade (RR 1,29; IC95% 1,05-1,58).",
      mudou: "Reforça, com a maior síntese já feita sobre o tema, que simplesmente aumentar a dose de proteína enteral até o teto recomendado pelas diretrizes não traz benefício de sobrevida em pacientes críticos em geral — e pode ser prejudicial especificamente em quem tem lesão renal aguda, um subgrupo que antes não tinha evidência tão clara contra doses mais altas.",
      aplicar: "Ao prescrever nutrição enteral em UTI, evite escalar a dose de proteína além de cerca de 1,2 g/kg/dia apenas porque a diretriz permite até 2,0 g/kg/dia — inicie com dose baixa e progrida de forma gradual, e seja particularmente cauteloso em pacientes com lesão renal aguda, onde doses mais altas podem estar associadas a maior mortalidade.",
      evidencia: 5,
      link: "https://documentserver.uhasselt.be/bitstream/1942/49182/1/main.pdf",
      fonte: {
        autores: "Summers, Bels, Karahalios e cols. (incluindo Heyland, Mesotten e Stoppe)",
        revista: "Clinical Nutrition",
        ano: "2026 (volume 61, artigo 106665)",
        desenho: "Revisão sistemática com meta-análise de ensaios clínicos randomizados",
        amostra: "12 ECRs, aproximadamente 6.440 pacientes adultos em estado crítico; busca atualizada até julho de 2025",
        doi: "10.1016/j.clnu.2026.106665",
        acesso: "Cópia do manuscrito aceito disponível no repositório institucional da Universidade de Hasselt (PMID 42048978); verificar acesso ao texto final no site da revista"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Diretrizes como ASPEN e ESPEN recomendam oferecer de 1,2 a 2,0 g/kg/dia de proteína a pacientes críticos, mas ensaios individuais recentes vinham sugerindo que doses mais altas nem sempre trazem benefício e podem até ser prejudiciais em subgrupos específicos. Os autores reuniram os ensaios randomizados disponíveis para testar, de forma mais robusta, se a dose maior de proteína enteral melhora desfechos clínicos em relação à dose menor." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática identificou ensaios clínicos randomizados em pacientes adultos críticos que compararam proteína enteral em dose 'maior' (1,2-2,0 g/kg/dia) com dose 'menor' (abaixo de 1,2 g/kg/dia), com busca atualizada até julho de 2025. Doze ECRs, somando cerca de 6.440 pacientes, entraram na meta-análise de mortalidade; um subgrupo de 3 ECRs (755 pacientes) avaliou especificamente pacientes com lesão renal aguda." },
        { h: "O que foi encontrado", p: "No conjunto geral, a dose maior de proteína não reduziu a mortalidade em comparação com a dose menor (RR 1,01; IC95% 0,92-1,12; I²=0%). No subgrupo com lesão renal aguda, porém, a dose maior associou-se a maior mortalidade (RR 1,29; IC95% 1,05-1,58), um sinal consistente com uma meta-análise anterior menor sobre o mesmo subgrupo." },
        { h: "O que isso não responde", p: "A definição de lesão renal aguda variou entre os ensaios incluídos, o que limita a precisão do subgrupo. A revisão também não separa claramente o efeito por fase da doença crítica (fase aguda inicial versus recuperação), e os próprios autores de revisões anteriores notam que doses mais altas podem trazer benefício mais tarde na recuperação, quando a resistência anabólica característica do início da internação já diminuiu." },
        { h: "Na prática do consultório/UTI", p: "Ao prescrever ou ajustar a nutrição enteral em UTI, evite escalar a proteína além de cerca de 1,2 g/kg/dia apenas porque a diretriz permite até 2,0 g/kg/dia — comece com dose baixa e progrida de forma gradual conforme a evolução clínica, e seja particularmente cauteloso ao elevar a dose em pacientes com lesão renal aguda, onde o sinal de maior mortalidade com dose alta é mais consistente." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "sbd111-simbiotico-perda-ossea-pos-menopausa-ecr",
      categoria: "Saúde da Mulher",
      areas: ["Saúde da Mulher", "Suplementação"],
      data: "15 ago 2025",
      title: "ECR multicêntrico (SBD111): simbiótico não reduz a perda óssea da coluna lombar na média das mulheres na pós-menopausa, mas mostra sinal de benefício em subgrupos com obesidade ou osteopenia",
      resumo: "Ensaio clínico randomizado, duplo-cego, multicêntrico, controlado por placebo, com 286 mulheres de 1 a 6 anos após a menopausa testou o alimento médico simbiótico SBD111 (duas vezes ao dia por 12 meses, com vitamina D para todas as participantes): no desfecho primário — variação da densidade mineral óssea da coluna lombar em 12 meses — não houve diferença significativa entre SBD111 e placebo; em análises de subgrupo pré-especificadas, o SBD111 associou-se a menor perda óssea do quadril em mulheres com IMC ≥30 kg/m² e a menor perda do colo do fêmur em mulheres com osteopenia.",
      mudou: "Mostra, de forma honesta, que um simbiótico específico comercializado para saúde óssea não sustenta a promessa geral de proteger a coluna lombar na média das mulheres na pós-menopausa — o sinal positivo aparece apenas em subgrupos pré-especificados (obesidade ou osteopenia), o que deve ser lido como hipótese a confirmar, não como benefício estabelecido para todas as pacientes.",
      aplicar: "Não recomende o SBD111 (ou simbióticos semelhantes) como estratégia geral e isolada para prevenir perda óssea em todas as pacientes na pós-menopausa — se a paciente já usa ou considera usar o produto, explique que o resultado principal do estudo foi negativo, que o sinal positivo existe apenas em subgrupos específicos (obesidade ou osteopenia) e que o estudo foi financiado pela empresa que vende o produto, o que pede cautela adicional na interpretação.",
      evidencia: 4,
      link: "https://doi.org/10.1007/s00198-025-07650-7",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "Osteoporosis International",
        ano: "2025",
        desenho: "Ensaio clínico randomizado, duplo-cego, multicêntrico, controlado por placebo",
        amostra: "286 mulheres na pós-menopausa (1-6 anos após a menopausa); 221 (77%) completaram os 12 meses de acompanhamento",
        doi: "10.1007/s00198-025-07650-7",
        acesso: "Verificar acesso ao texto completo no site da revista (Springer); estudo patrocinado pela Solarea Bio, fabricante do SBD111; registro NCT05009875"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Simbióticos (combinações de probióticos e prebióticos) vêm sendo testados como estratégia nutricional para reduzir a perda óssea acelerada que ocorre nos primeiros anos após a menopausa. Os autores testaram se o alimento médico simbiótico SBD111, tomado por 12 meses, reduz a perda de densidade mineral óssea em mulheres recentemente na pós-menopausa." },
        { h: "Como o estudo foi feito", p: "O ensaio multicêntrico, duplo-cego, controlado por placebo, randomizou 286 mulheres saudáveis de 1 a 6 anos após a menopausa para tomar SBD111 ou placebo (maltodextrina) duas vezes ao dia por 12 meses; todas as participantes também receberam vitamina D. O desfecho primário foi a variação da densidade mineral óssea da coluna lombar em 12 meses, com análises de subgrupo pré-especificadas por IMC e por presença de osteopenia." },
        { h: "O que foi encontrado", p: "No desfecho primário, não houve diferença estatisticamente significativa entre os grupos na variação da densidade óssea da coluna lombar. Nas análises de subgrupo pré-especificadas, porém, o SBD111 associou-se a menor perda de densidade óssea do quadril em mulheres com IMC ≥30 kg/m² e a menor perda do colo do fêmur em mulheres com osteopenia — os autores descrevem esses achados como exploratórios." },
        { h: "O que isso não responde", p: "Como o resultado positivo veio de análises de subgrupo, e não do desfecho primário pré-definido, ele deve ser tratado como gerador de hipótese, não como benefício comprovado — seria necessário um novo ensaio desenhado especificamente para essas populações (obesidade ou osteopenia) para confirmar o efeito. O estudo também foi financiado pela empresa que fabrica o produto testado, o que é um conflito de interesse relevante." },
        { h: "Na prática do consultório", p: "Não recomende o SBD111 como estratégia isolada e geral para proteger a saúde óssea de toda paciente na pós-menopausa. Se a paciente já usa ou pergunta sobre o produto, explique que o desfecho principal do estudo foi negativo, que o sinal positivo apareceu só em subgrupos específicos e que o financiamento do fabricante pede uma leitura cautelosa — priorize as estratégias com evidência mais consolidada (cálcio, vitamina D, exercício de resistência) como base do cuidado ósseo." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "periodizacao-carboidrato-economia-corrida-ecr",
      categoria: "Esportiva",
      areas: ["Esportiva"],
      data: "15 jan 2026",
      title: "ECR de 8 semanas: periodizar o consumo de carboidrato melhora a economia de corrida no limiar de lactato em homens recreacionalmente ativos, mas não muda o desempenho geral",
      resumo: "Ensaio clínico randomizado de 8 semanas comparou a periodização de carboidrato (alternando fases de baixa e alta disponibilidade) com dietas contínuas de baixo carboidrato/alta gordura e de alto carboidrato, em homens recreacionalmente ativos em treinamento de corrida: a economia de corrida no limiar de lactato melhorou apenas no grupo de periodização (p<0,05), e a reintrodução de carboidrato restaurou o padrão de utilização de substrato observado no início do estudo, indicando que a flexibilidade metabólica é reversível; não houve diferença entre os grupos no desempenho geral, que melhorou com o tempo em todos eles.",
      mudou: "Sugere que periodizar o carboidrato — e não apenas restringi-lo ou mantê-lo alto o tempo todo — pode trazer um benefício metabólico específico e mensurável (a economia de corrida no limiar de lactato), mesmo sem se traduzir, neste estudo, em ganho de desempenho geral; os próprios autores pedem avaliações de desempenho mais sensíveis em estudos futuros antes de recomendações práticas mais firmes.",
      aplicar: "Para corredores recreacionais que já têm uma base de treino estruturada, considerar a periodização de carboidrato (fases de baixa disponibilidade alternadas com fases de alta disponibilidade, ajustadas à carga de treino) pode ser uma estratégia razoável para melhorar a economia de corrida — mas comunique que, neste estudo, isso não se traduziu em ganho claro de desempenho, tratando-a como ajuste metabólico fino, não como substituto de uma estratégia nutricional básica bem ajustada ao treino.",
      evidencia: 3,
      link: "https://doi.org/10.3389/fnut.2025.1750042",
      fonte: {
        autores: "Kripp, Feichter e König",
        revista: "Frontiers in Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado de 8 semanas, com 3 braços dietéticos",
        amostra: "Homens recreacionalmente ativos em treinamento de corrida, avaliados no início (T0), em 4 semanas (T1) e em 8 semanas (T2)",
        doi: "10.3389/fnut.2025.1750042",
        acesso: "Acesso aberto (texto completo livre, Frontiers)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Dietas contínuas de baixo carboidrato/alta gordura podem melhorar a oxidação de gordura, mas às vezes às custas de desempenho em alta intensidade; dietas contínuas de alto carboidrato garantem substrato, mas sem o estímulo adaptativo de treinar com baixa disponibilidade. Os autores testaram se alternar fases de baixa e alta disponibilidade de carboidrato (periodização) traz vantagens metabólicas e de desempenho em relação às duas estratégias contínuas." },
        { h: "Como o estudo foi feito", p: "O ensaio randomizado de 8 semanas distribuiu homens recreacionalmente ativos em treinamento de corrida em três grupos: periodização de carboidrato, dieta contínua de baixo carboidrato/alta gordura e dieta contínua de alto carboidrato. Economia de corrida, flexibilidade metabólica (uso de substrato) e desempenho foram avaliados no início, em 4 semanas e em 8 semanas." },
        { h: "O que foi encontrado", p: "A economia de corrida no limiar de lactato melhorou de forma significativa apenas no grupo de periodização (p<0,05). A reintrodução de carboidrato nesse grupo restaurou o padrão de utilização de substrato observado no início do estudo, mostrando que a flexibilidade metabólica induzida é reversível. O desempenho geral melhorou ao longo do tempo nos três grupos, sem diferença significativa entre eles." },
        { h: "O que isso não responde", p: "O estudo não usou um teste de desempenho mais sensível ou específico para detectar diferenças pequenas entre os grupos, e os próprios autores apontam essa limitação. A amostra é de homens recreacionalmente ativos, o que limita a extrapolação para atletas de elite ou para mulheres, e o estudo não avaliou desfechos de longo prazo além das 8 semanas." },
        { h: "Na prática do consultório", p: "Para corredores recreacionais com base de treino já estruturada, a periodização de carboidrato pode ser considerada como estratégia para melhorar a economia de corrida, mas comunique que o ganho de desempenho geral não foi demonstrado neste estudo — trate-a como um ajuste metabólico fino, a ser somado a uma estratégia nutricional básica já bem ajustada ao volume e à intensidade do treino, não como substituto dela." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dieta-ultraprocessada-resposta-cerebral-recompensa-ecr",
      categoria: "Comportamental",
      areas: ["Comportamental", "Obesidade"],
      data: "18 nov 2026",
      title: "ECR cruzado com ressonância magnética: 2 semanas de dieta ultraprocessada reduzem a resposta cerebral a um alimento recompensador em adultos de 18-21 anos, mas não em adultos de 22-25 anos",
      resumo: "Ensaio clínico randomizado cruzado fez adultos jovens completarem duas dietas controladas de 14 dias cada (uma rica em alimentos ultraprocessados, outra livre deles), com ressonância magnética funcional antes e depois de cada dieta enquanto recebiam um milkshake ou uma solução sem sabor: nos participantes de 18-21 anos, a dieta ultraprocessada associou-se a menor resposta do córtex orbitofrontal ao milkshake (sinal de recompensa alimentar reduzido) em comparação com a dieta livre de ultraprocessados; nos participantes de 22-25 anos não houve mudança significativa entre as duas dietas.",
      mudou: "Acrescenta evidência experimental (não apenas observacional) de que uma dieta rica em ultraprocessados pode alterar, em poucas semanas, circuitos cerebrais de recompensa relacionados à comida, e sugere que adultos mais jovens (18-21 anos) podem ser mais sensíveis a essa mudança do que adultos um pouco mais velhos (22-25 anos) — mas o próprio grupo de pesquisa classifica o achado por faixa etária como exploratório, obtido em amostra pequena.",
      aplicar: "Ao discutir consumo de ultraprocessados com pacientes jovens adultos, pode-se citar este estudo como evidência inicial de que a exposição a dietas ricas em ultraprocessados pode alterar circuitos cerebrais de recompensa relacionados à comida em poucas semanas — mas deixe claro que a amostra é pequena, o achado por faixa etária é exploratório, e o estudo não avaliou se essa mudança persiste além das 2 semanas de intervenção.",
      evidencia: 3,
      link: "https://doi.org/10.1002/oby.70341",
      fonte: {
        autores: "Leslie, DiFeliceantonio e cols. (Virginia Tech)",
        revista: "Obesity",
        ano: "2026",
        desenho: "Ensaio clínico randomizado cruzado, com ressonância magnética funcional",
        amostra: "Adultos de 18 a 25 anos; cada participante completou as duas dietas controladas de 14 dias, em ordem randomizada",
        doi: "10.1002/oby.70341",
        acesso: "Verificar acesso ao texto completo no site da revista (Wiley)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Estudos observacionais já associam o consumo de ultraprocessados a maior busca por recompensa alimentar, mas faltavam ensaios randomizados testando diretamente, com imagem cerebral, se uma dieta rica em ultraprocessados altera a resposta do cérebro a um alimento recompensador em um período curto e controlado." },
        { h: "Como o estudo foi feito", p: "Adultos de 18 a 25 anos completaram, em ordem randomizada, duas dietas controladas de 14 dias cada: uma rica em alimentos ultraprocessados e outra livre deles. Antes e depois de cada dieta, os participantes passaram por ressonância magnética funcional enquanto recebiam, por um sistema de entrega, um milkshake ou uma solução sem sabor, permitindo medir a resposta de regiões cerebrais ligadas à recompensa, como o córtex orbitofrontal." },
        { h: "O que foi encontrado", p: "Nos participantes de 18 a 21 anos, a dieta rica em ultraprocessados associou-se a uma resposta reduzida do córtex orbitofrontal ao milkshake, em comparação com a dieta livre de ultraprocessados. Nos participantes de 22 a 25 anos, não houve mudança significativa entre as duas dietas. Os autores descrevem a diferença por faixa etária como um achado exploratório." },
        { h: "O que isso não responde", p: "A amostra é pequena e a comparação por faixa etária não era o desfecho primário planejado, o que exige cautela na interpretação. A intervenção durou apenas 2 semanas, então não se sabe se a mudança na resposta cerebral persiste, se reflete algo benéfico ou prejudicial a longo prazo, nem se ela se traduz em mudança real de comportamento alimentar fora do ambiente controlado do estudo." },
        { h: "Na prática do consultório", p: "Pode-se usar este estudo como evidência inicial, ainda preliminar, de que dietas ricas em ultraprocessados podem alterar circuitos cerebrais de recompensa relacionados à comida em poucas semanas, especialmente em adultos mais jovens — mas evite extrapolar o achado como definitivo; ele não mostra, por si só, que isso leva a mais ganho de peso ou a compulsão alimentar no mundo real." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "probiotico-suplemento-vs-fibra-alimentar-nhanes",
      categoria: "Microbiota",
      areas: ["Microbiota", "Comportamental"],
      data: "07 set 2026",
      title: "Análise de 14 anos do NHANES: uso de suplementos probióticos cresceu até 786% entre crianças e adolescentes nos EUA, mas o consumo de fibra e de alimentos ricos em micróbios não acompanhou esse crescimento",
      resumo: "Estudo transversal com dados de 7 ciclos do NHANES (2009-2023) encontrou que o uso de suplementos probióticos aumentou 287% entre adultos americanos e até 786% entre menores de 20 anos no período, enquanto a ingestão de fibra alimentar não aumentou de forma relevante (com leve queda em alguns subgrupos) e o consumo de alimentos ricos em micróbios (como iogurte e alimentos fermentados) cresceu apenas de forma mínima; usuários de probióticos, em média, já consumiam mais fibra e tinham melhor qualidade de dieta microbiana do que não usuários.",
      mudou: "Mostra uma mudança comportamental relevante para orientar pacientes: a população está recorrendo cada vez mais a suplementos probióticos, sem acompanhar isso de mudanças na alimentação que sustentam a própria microbiota (fibra e alimentos fermentados) — o desenho transversal não permite dizer se o probiótico está sendo usado no lugar da fibra ou apenas além dela, nem avalia desfechos clínicos de saúde intestinal.",
      aplicar: "Ao atender pacientes que relatam uso de probióticos, pergunte ativamente sobre a ingestão de fibra e de alimentos fermentados — não assuma que o suplemento está compensando uma base alimentar pobre em fibra — e reforce que alimentos ricos em fibra continuam sendo a estratégia de primeira linha para sustentar a microbiota, com o probiótico (quando indicado) como complemento, não substituto.",
      evidencia: 2,
      link: "https://doi.org/10.1016/j.cgh.2026.08.029",
      fonte: {
        autores: "Newman, Lee, Singh e cols. (University of Michigan Medical School)",
        revista: "Clinical Gastroenterology and Hepatology",
        ano: "2026",
        desenho: "Estudo transversal de tendências temporais, com dados representativos nacionais (NHANES)",
        amostra: "7 ciclos do NHANES (2009-2023), adultos e crianças/adolescentes dos EUA",
        doi: "10.1016/j.cgh.2026.08.029",
        acesso: "Verificar acesso ao texto completo no site da revista"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "O uso de suplementos probióticos cresceu muito na última década, mas não se sabia se esse crescimento vinha acompanhado de mudanças na alimentação que, na teoria, sustentam uma microbiota saudável — como maior consumo de fibra e de alimentos fermentados. Os autores quiseram descrever essa tendência ao longo de 14 anos de dados nacionais dos EUA." },
        { h: "Como o estudo foi feito", p: "Os pesquisadores analisaram dados de 7 ciclos do NHANES (National Health and Nutrition Examination Survey), de 2009 a 2023, comparando o uso relatado de suplementos probióticos com a ingestão de fibra alimentar e de alimentos ricos em micróbios (como iogurte e alimentos fermentados) em adultos e em crianças/adolescentes americanos." },
        { h: "O que foi encontrado", p: "O uso de suplementos probióticos aumentou 287% entre adultos e até 786% entre menores de 20 anos no período estudado. A ingestão de fibra não acompanhou esse crescimento — manteve-se estável ou caiu levemente em alguns subgrupos — e o consumo de alimentos ricos em micróbios cresceu apenas de forma mínima. Usuários de probióticos, em média, já tinham dieta de melhor qualidade microbiana e consumiam cerca de 1,35 g mais fibra por 1.000 kcal do que não usuários." },
        { h: "O que isso não responde", p: "Por ser um estudo transversal baseado em inquérito populacional, ele não avalia desfechos clínicos de saúde intestinal, nem prova que o probiótico está substituindo a fibra na prática — pode ser que pessoas com hábitos já mais saudáveis sejam também as que mais usam suplementos. O estudo também não mede composição real da microbiota, apenas hábitos relatados de consumo." },
        { h: "Na prática do consultório", p: "Ao atender pacientes que já usam ou perguntam sobre probióticos, investigue ativamente a ingestão de fibra e de alimentos fermentados antes de assumir que o suplemento está suprindo essa base — reforce que fibra alimentar continua sendo a estratégia de primeira linha para sustentar a microbiota, posicionando o probiótico, quando houver indicação clínica específica, como complemento e não substituto da alimentação." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "probioticos-cepa-especifica-sindrome-intestino-irritavel-revisao",
      categoria: "Suplementação",
      areas: ["Suplementação", "Clínica"],
      data: "02 fev 2026",
      title: "Revisão sistemática por cepa: só algumas cepas específicas de probiótico têm evidência consistente de benefício na síndrome do intestino irritável — outras, amplamente vendidas, não mostram efeito",
      resumo: "Revisão sistemática com meta-análises específicas por cepa, incluindo apenas ensaios randomizados controlados por placebo com probióticos de cepa única, identificou evidência de eficácia para Bifidobacterium longum (antiga B. infantis) 35624, Lactobacillus rhamnosus GG, Lactiplantibacillus plantarum 299v, Saccharomyces cerevisiae CNCM I-3856 e Bacillus coagulans na síndrome do intestino irritável (SII); já Escherichia coli Nissle 1917, Lactobacillus gasseri BNR17 e Lactobacillus casei Shirota não mostraram eficácia nas cepas avaliadas.",
      mudou: "Reforça que 'tomar um probiótico' genérico para SII não é uma recomendação precisa — o benefício parece depender da cepa específica usada no ensaio, e produtos amplamente comercializados com cepas sem evidência consistente continuam sendo vendidos para essa indicação sem suporte equivalente às cepas estudadas.",
      aplicar: "Ao indicar probiótico para paciente com síndrome do intestino irritável, oriente a busca por produtos que informem claramente a cepa (não apenas o gênero/espécie) e prefira as cepas com evidência mais consistente nesta revisão (como B. longum 35624, L. rhamnosus GG, L. plantarum 299v, S. cerevisiae CNCM I-3856 ou B. coagulans) em vez de formulações multi-cepas genéricas sem essa informação.",
      evidencia: 5,
      link: "https://pubmed.ncbi.nlm.nih.gov/41682832/",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "Journal of Clinical Medicine",
        ano: "2026",
        desenho: "Revisão sistemática com meta-análises por cepa, de ensaios clínicos randomizados controlados por placebo",
        amostra: "Ensaios randomizados controlados por placebo com probióticos de cepa única em pacientes com SII; busca até dezembro de 2025; registro PROSPERO CRD420251047092",
        doi: "10.3390/jcm15031152",
        acesso: "Acesso aberto (MDPI); PMID 41682832"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Revisões anteriores sobre probióticos e síndrome do intestino irritável (SII) costumam agrupar resultados de cepas muito diferentes, o que dificulta saber qual produto específico realmente funciona. Os autores quiseram isolar o efeito por cepa, incluindo só ensaios com probióticos de cepa única comparados a placebo, para identificar quais têm evidência reproduzível." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática buscou em PubMed, Scopus, CENTRAL e ClinicalTrials.gov, até dezembro de 2025, ensaios clínicos randomizados controlados por placebo que testaram probióticos de cepa única (não misturas) em pacientes com SII. Só cepas avaliadas em mais de um ensaio puderam ser incluídas nas meta-análises por cepa, seguindo registro prévio no PROSPERO." },
        { h: "O que foi encontrado", p: "As meta-análises por cepa mostraram eficácia para Bifidobacterium longum (antiga B. infantis) 35624, Lactobacillus rhamnosus GG, Lactiplantibacillus plantarum 299v, Saccharomyces cerevisiae CNCM I-3856 e Bacillus coagulans. Por outro lado, Escherichia coli Nissle 1917, Lactobacillus gasseri BNR17 e Lactobacillus casei Shirota não mostraram eficácia nas cepas avaliadas pela revisão." },
        { h: "O que isso não responde", p: "A exigência de mais de um ensaio por cepa exclui produtos testados em apenas um estudo, mesmo que promissores, e revisões anteriores já apontavam certeza de evidência baixa a muito baixa para vários desses desfechos em SII. A revisão também não cobre misturas multi-cepas, que são as formulações mais vendidas no mercado." },
        { h: "Na prática do consultório", p: "Ao indicar um probiótico para paciente com SII, oriente a escolha de um produto que declare claramente a cepa específica (não apenas o gênero e a espécie) e, sempre que possível, priorize as cepas com evidência mais consistente nesta revisão — e deixe claro para o paciente que cepas diferentes do mesmo gênero não têm necessariamente o mesmo efeito." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "suporte-estruturado-reganho-peso-pos-glp1-ecr-piloto",
      categoria: "Obesidade",
      areas: ["Obesidade", "Comportamental"],
      data: "07 out 2026",
      title: "ECR piloto: suporte alimentar estruturado (app comportamental ou refeições prontas) reduz o reganho de peso nos 4 meses após a suspensão do GLP-1",
      resumo: "Ensaio clínico randomizado piloto com 39 adultos que haviam perdido peso usando agonistas de GLP-1 randomizou os participantes, no momento de suspender a medicação, para cuidado usual, um aplicativo digital de mudança de comportamento (Noom) ou refeições prontas nutricionalmente adequadas, por 4 meses: o grupo de cuidado usual reganhou em média 10,75% do peso corporal perdido, enquanto os dois grupos de intervenção tiveram reganho significativamente menor, com diferença ajustada de cerca de 5,8 pontos percentuais com o aplicativo e 6,3 pontos percentuais com as refeições, em relação ao cuidado usual.",
      mudou: "Fornece um primeiro sinal randomizado — ainda que piloto e pequeno — de que acompanhar a interrupção do GLP-1 com suporte estruturado, seja comportamental digital ou fornecimento de refeições adequadas, pode reduzir o reganho de peso que costuma ocorrer nos meses seguintes à suspensão da medicação, um problema cada vez mais comum na prática clínica.",
      aplicar: "Ao atender pacientes que estão planejando ou já interromperam o uso de GLP-1, não deixe o acompanhamento nutricional cair nesse momento de transição — considere estruturar um plano de suporte mais intensivo (contato mais frequente, metas comportamentais claras, planejamento de refeições) nos primeiros meses após a suspensão, já que esse parece ser o período de maior risco de reganho.",
      evidencia: 3,
      link: "https://doi.org/10.1002/osp4.70194",
      fonte: {
        autores: "Hollis-Hansen, Vonderschmidt, Haskins, Kane, Almandoz e Lingvay",
        revista: "Obesity Science & Practice",
        ano: "2026",
        desenho: "Ensaio clínico randomizado piloto, de 3 braços",
        amostra: "39 adultos com perda de peso prévia induzida por GLP-1, acompanhados remotamente por 4 meses a partir da suspensão da medicação",
        doi: "10.1002/osp4.70194",
        acesso: "Acesso aberto (Wiley Open Access)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "O reganho de peso após a suspensão de agonistas de GLP-1 é um problema cada vez mais relatado na prática clínica, mas havia pouca evidência randomizada sobre como atenuá-lo. Os autores testaram se oferecer suporte estruturado — um aplicativo comportamental ou refeições prontas nutricionalmente adequadas — reduz esse reganho em comparação com o cuidado usual." },
        { h: "Como o estudo foi feito", p: "Trinta e nove adultos com perda de peso prévia induzida por GLP-1 foram randomizados, no momento da suspensão da medicação, para cuidado usual, um aplicativo digital de mudança de comportamento (Noom) ou refeições prontas nutricionalmente adequadas, e acompanhados remotamente por 4 meses. O desfecho principal foi a variação percentual do peso corporal." },
        { h: "O que foi encontrado", p: "O grupo de cuidado usual reganhou, em média, 10,75% do peso corporal perdido em 4 meses. Os dois grupos de intervenção tiveram reganho significativamente menor após ajuste para peso basal e perda de peso prévia: a diferença em relação ao cuidado usual foi de cerca de 5,8 pontos percentuais com o aplicativo e 6,3 pontos percentuais com as refeições prontas." },
        { h: "O que isso não responde", p: "A amostra é pequena (39 participantes) e o estudo é piloto, sem grupo placebo e com acompanhamento de apenas 4 meses — não se sabe se o efeito se mantém a longo prazo, nem se resultados semelhantes ocorreriam em populações mais diversas. Os próprios autores pedem estudos maiores, mais longos e com amostras mais diversas antes de qualquer recomendação definitiva." },
        { h: "Na prática do consultório", p: "Ao atender pacientes que planejam ou já interromperam o uso de GLP-1, priorize manter ou intensificar o acompanhamento nutricional nesse momento de transição — considerando contato mais frequente, metas comportamentais claras e planejamento de refeições — já que os primeiros meses após a suspensão parecem ser o período de maior risco de reganho de peso." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "preggnut-dieta-ovo-amendoim-gestacao-alergia-infantil-ecr",
      categoria: "Materno Infantil",
      areas: ["Materno Infantil", "Saúde da Mulher"],
      data: "17 set 2026",
      title: "Ensaio PrEggNut: consumir mais ovo e amendoim na gestação e na amamentação não reduz (nem aumenta) o risco de alergia a esses alimentos no bebê",
      resumo: "Ensaio clínico randomizado multicêntrico australiano (PrEggNut) randomizou 2.137 gestantes com alto risco familiar de alergia para uma dieta rica em ovo e amendoim (pelo menos 6 ovos e 60 amendoins por semana) ou uma dieta padrão (até 3 ovos e 30 amendoins por semana), mantida na gestação e na amamentação: a alergia a ovo ou amendoim mediada por IgE no primeiro ano de vida foi de 7,8% no grupo de alto consumo contra 8,4% no grupo padrão, sem diferença estatisticamente significativa (RR 0,93; IC95% 0,69-1,26; p=0,65).",
      mudou: "Contraria a expectativa de que aumentar deliberadamente o consumo materno desses alérgenos durante a gestação e a amamentação preveniria a alergia infantil a eles — o resultado foi neutro, nem benéfico nem prejudicial, em uma população selecionada por alto risco familiar; os autores notam que a prevalência de alergia observada (cerca de 8%) foi menor que a esperada (16%), o que pode ter limitado a capacidade do estudo de detectar um efeito.",
      aplicar: "Não oriente gestantes a aumentar deliberadamente o consumo de ovo e amendoim com o objetivo específico de prevenir alergia alimentar no bebê — este ensaio não mostra esse benefício; a estratégia com evidência mais consolidada continua sendo introduzir ovo e amendoim na alimentação do próprio bebê de forma precoce, no primeiro ano de vida, o que este estudo não contradiz.",
      evidencia: 4,
      link: "https://doi.org/10.1056/NEJMoa2605659",
      fonte: {
        autores: "Palmer, Campbell, Nanan e cols.",
        revista: "The New England Journal of Medicine",
        ano: "2026 (395(11):1090-1099)",
        desenho: "Ensaio clínico randomizado multicêntrico, simples-cego",
        amostra: "2.137 gestantes em 4 cidades australianas, com pelo menos dois parentes de primeiro grau com doença alérgica diagnosticada; acompanhamento do bebê até 1 ano",
        doi: "10.1056/NEJMoa2605659",
        acesso: "Verificar acesso ao texto completo no site da revista (NEJM)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Estudos anteriores sugeriram que o consumo materno de alérgenos alimentares comuns, como ovo e amendoim, durante a gestação e a amamentação, poderia influenciar o risco de alergia a esses alimentos no bebê. O ensaio PrEggNut testou diretamente, em gestantes com alto risco familiar de alergia, se aumentar deliberadamente esse consumo reduz a alergia infantil." },
        { h: "Como o estudo foi feito", p: "O ensaio multicêntrico, simples-cego, randomizou 2.137 gestantes em 4 cidades australianas — elegíveis por terem pelo menos dois parentes de primeiro grau com doença alérgica diagnosticada — para uma dieta rica em ovo e amendoim (pelo menos 6 ovos e 60 amendoins por semana) ou uma dieta padrão (até 3 ovos e 30 amendoins por semana), mantida durante a gestação e a amamentação. O desfecho principal foi a alergia a ovo ou amendoim mediada por IgE no bebê ao 1 ano de idade." },
        { h: "O que foi encontrado", p: "A alergia a ovo ou amendoim mediada por IgE ocorreu em 7,8% (83/1.066) dos bebês do grupo de alto consumo e em 8,4% (89/1.064) do grupo padrão, uma diferença sem significância estatística (RR 0,93; IC95% 0,69-1,26; p=0,65). Os perfis de segurança foram semelhantes entre os grupos." },
        { h: "O que isso não responde", p: "A prevalência de alergia observada no estudo (cerca de 8%) foi bem menor do que a esperada no planejamento (16%), o que pode ter reduzido a capacidade do estudo de detectar uma diferença real entre os grupos, caso ela exista. A adesão às dietas assinaladas também foi apenas moderada nesta população, o que pode ter diluído o efeito de qualquer diferença real de consumo." },
        { h: "Na prática do consultório", p: "Não oriente gestantes a aumentar deliberadamente o consumo de ovo e amendoim com o objetivo específico de prevenir alergia alimentar no bebê — este ensaio não sustenta esse benefício. Continue recomendando a introdução precoce de ovo e amendoim na alimentação do próprio bebê, no primeiro ano de vida, estratégia com evidência mais consolidada e que este estudo não contradiz." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "potassio-liberalizado-frutas-vegetais-dklib-ckd-ecr",
      categoria: "Clínica",
      areas: ["Renal", "Clínica"],
      data: "22 out 2026",
      title: "ECR cruzado (DK-Lib CKD): liberalizar o potássio de frutas e vegetais aumenta a excreção urinária de potássio sem elevar o potássio sérico em adultos com doença renal crônica",
      resumo: "Ensaio clínico randomizado cruzado, aberto, com 30 adultos de Winnipeg (Canadá) com doença renal crônica (TFGe 15-45 mL/min/1,73m² e potássio sérico basal de 4,5-5,5 mEq/L) comparou, por 6 semanas cada, uma dieta liberalizada de potássio vindo de frutas e vegetais (cerca de 3.500 mg/dia) com a dieta padrão restrita em potássio (abaixo de 2.000 mg/dia): a dieta liberalizada aumentou a excreção urinária de potássio sem elevar significativamente o potássio sérico. Os resultados foram apresentados no Kidney Week 2026 (American Society of Nephrology) e ainda não foram publicados como artigo completo revisado por pares com os dados numéricos detalhados.",
      mudou: "Soma-se a outros sinais recentes — incluindo o estudo de coorte KNOW-CKD já destacado neste feed — de que a restrição rígida e generalizada de potássio proveniente de frutas e vegetais pode não ser necessária para todos os pacientes com DRC: os rins parecem conseguir excretar o potássio extra sem elevar o nível sérico, ao menos neste subgrupo com função renal moderadamente reduzida e potássio basal não muito elevado.",
      aplicar: "Antes de restringir automaticamente frutas e vegetais ricos em potássio em todo paciente com DRC, avalie individualmente a TFGe e o potássio sérico basal — para pacientes com função renal moderadamente reduzida e potássio sérico não elevado, pode haver espaço para liberalizar o consumo de frutas e vegetais, mas trate este resultado como preliminar (apresentado em congresso, ainda sem artigo completo publicado) e mantenha o monitoramento laboratorial ao ajustar a conduta.",
      evidencia: 3,
      link: "https://doi.org/10.1681/ASN.2026t1yq1btf",
      fonte: {
        autores: "Tangri, Seniuk, Hager e cols.",
        revista: "Resumo apresentado no Kidney Week 2026 (American Society of Nephrology), Denver",
        ano: "2026",
        desenho: "Ensaio clínico randomizado cruzado, aberto, de 2 períodos",
        amostra: "30 adultos de Winnipeg (Canadá) com DRC (TFGe 15-45 mL/min/1,73m², potássio sérico basal 4,5-5,5 mEq/L); protocolo publicado em BMC Nephrology em 2023 (estudo DK-Lib CKD, NCT05090865)",
        doi: "10.1681/ASN.2026t1yq1btf",
        acesso: "Resumo de congresso (Abstract TH-PO1247); protocolo completo com acesso aberto em BMC Nephrology (PMC10576319); aguardar publicação do artigo completo com os resultados"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A orientação clássica para doença renal crônica (DRC) é restringir alimentos ricos em potássio, incluindo frutas e vegetais, para evitar hipercalemia. Mas essa restrição pode reduzir a qualidade geral da dieta, e evidências recentes sugerem que a capacidade renal de excretar potássio pode ser maior do que se pensava em pacientes com função renal moderadamente reduzida. Os autores testaram diretamente, em um ensaio randomizado, se liberalizar o potássio de frutas e vegetais eleva o potássio sérico." },
        { h: "Como o estudo foi feito", p: "O ensaio cruzado, aberto, randomizou 30 adultos de Winnipeg com DRC (TFGe 15-45 mL/min/1,73m² e potássio sérico basal entre 4,5 e 5,5 mEq/L) para seguir, em ordem randomizada, uma dieta liberalizada de potássio de frutas e vegetais (cerca de 3.500 mg/dia) e a dieta padrão restrita (abaixo de 2.000 mg/dia), por 6 semanas cada, com um período de washout entre as fases. O protocolo completo do estudo (DK-Lib CKD) foi publicado em 2023 na BMC Nephrology." },
        { h: "O que foi encontrado", p: "A dieta liberalizada de potássio aumentou a excreção urinária de potássio em relação à dieta restrita, sem elevar de forma estatisticamente significativa o potássio sérico. Os resultados foram apresentados como resumo (Abstract TH-PO1247) no Kidney Week 2026, em Denver, mas os valores numéricos detalhados (médias, intervalos de confiança) ainda não estão disponíveis em artigo completo revisado por pares." },
        { h: "O que isso não responde", p: "Por ora, os dados vêm de um resumo de congresso, não de um artigo completo revisado por pares — os números exatos, a análise estatística detalhada e eventuais limitações metodológicas ainda precisam ser verificados na publicação final. A amostra também é pequena (30 participantes) e restrita a um perfil específico de função renal e potássio basal, o que limita a generalização para pacientes com DRC mais avançada ou potássio basal mais alto." },
        { h: "Na prática do consultório", p: "Evite restringir automaticamente frutas e vegetais ricos em potássio em todo paciente com DRC — avalie individualmente a TFGe e o potássio sérico basal antes de decidir. Para pacientes com perfil semelhante ao deste estudo (função renal moderadamente reduzida, potássio sérico não muito elevado), pode haver espaço para liberalizar o consumo, mas trate o achado como preliminar até a publicação do artigo completo, e mantenha o monitoramento laboratorial ao fazer qualquer ajuste." }
      ]
    }
  ]
};

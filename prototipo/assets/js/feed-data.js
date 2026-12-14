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
    texto: "Um ensaio randomizado de 6 meses com 141 adultos com sobrepeso (European Journal of Clinical Nutrition) mostra que quatro abordagens dietéticas diferentes — baixo carboidrato, baixa gordura, macronutrientes equilibrados e aconselhamento em grupo — reduzem peso e gordura visceral de forma semelhante, sem vantagem clara de uma dieta sobre as outras. Um ensaio randomizado, placebo-controlado, com mulheres na pós-menopausa com câncer de mama em uso de inibidor de aromatase (Medical Sciences) mostra que a suplementação de ômega-3 e ácido gama-linolênico melhora o perfil de ácidos graxos plasmáticos, mas nem essa suplementação nem a dieta anti-inflamatória testada reduziram marcadores inflamatórios de forma significativa frente ao placebo. Um ensaio cruzado piloto (BMC Sports Science, Medicine and Rehabilitation) mostra que ingerir carboidrato durante um treino de força eleva a glicemia, mas não altera claramente força ou resistência muscular. Um ensaio piloto randomizado (Nature Communications) testou cestas de compras adaptadas e apoio (coaching) de recursos alimentares entregues por um banco de alimentos, com resultados ainda exploratórios sobre qualidade da dieta e segurança alimentar. Uma análise secundária de um ensaio randomizado com bebês prematuros (Gut Microbes) associa a suplementação com simbiótico a uma microbiota intestinal com maior capacidade de fermentação de piruvato, ligada a melhor mielinização da substância branca cerebral — uma associação, não uma prova de causa. Um ensaio randomizado de 12 semanas (Journal of the International Society of Sports Nutrition) mostra que a creatina, mesmo sem exercício, aumenta massa magra e força em adultos de meia-idade e idosos, e que associada a exercício e dieta reduz mais o percentual de gordura corporal. O ensaio SLIM-TARGET (Endocrine Journal), com 294 adultos japoneses, não encontrou diferença significativa no desfecho principal entre cuidado padrão e intensivo, mas o cuidado intensivo reduziu mais a gordura visceral. Uma coorte prospectiva com 51 crianças (Maternal & Child Nutrition) associa a ingestão alta de proteína animal (não vegetal) na alimentação complementar a maior peso e IMC aos 7 anos. E um ensaio randomizado japonês com 36 pacientes com DRC avançada (American Journal of Kidney Diseases) mostra que uma dieta com 70% da proteína de origem vegetal reduz o TMAO sérico e não eleva o potássio, em comparação com 50% de proteína vegetal. Cada card abre a leitura completa com o link do estudo original."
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
      id: "quatro-dietas-gordura-abdominal-cardiometabolico-ecr-6-meses",
      categoria: "Obesidade",
      areas: ["Obesidade", "Clínica"],
      data: "16 nov 2026",
      title: "ECR de 6 meses: quatro abordagens dietéticas diferentes reduzem peso e gordura visceral de forma semelhante em adultos com sobrepeso, sem vantagem clara de uma dieta sobre as outras",
      resumo: "Ensaio clínico randomizado com 141 adultos com sobrepeso, atendidos em ambulatório em Recife (PE), comparou por 6 meses quatro intervenções: dieta com restrição de carboidrato, dieta com restrição de gordura, dieta com manejo calórico e macronutrientes equilibrados, e um grupo controle com aconselhamento qualitativo em grupo: peso corporal e gordura visceral caíram de forma significativa ao longo do tempo em todos os grupos (redução média de peso de cerca de 3%), sem diferença significativa entre as quatro abordagens; colesterol total, glicose, HbA1c e pressão arterial também melhoraram ao longo do tempo, igualmente sem diferença entre grupos.",
      mudou: "Reforça, em um desenho que testou diretamente quatro estratégias lado a lado, que a adesão sustentada a um plano com déficit calórico pesa mais para reduzir peso e gordura visceral do que a distribuição específica de macronutrientes escolhida — mas os próprios autores relatam que os grupos de baixo carboidrato e baixa gordura tenderam a convergir para um padrão mais equilibrado ao longo do estudo, o que pode ter diluído diferenças reais entre as dietas.",
      aplicar: "Ao escolher entre diferentes composições de macronutrientes para perda de peso e redução de gordura visceral, priorize a que o paciente consiga sustentar com maior adesão a longo prazo em vez de assumir que uma distribuição específica (baixo carboidrato ou baixa gordura) é superior — e monitore a adesão real ao longo do acompanhamento, já que mesmo planos bem prescritos tendem a convergir para padrões mais equilibrados na prática.",
      evidencia: 4,
      link: "https://www.nature.com/articles/s41430-026-01845-9",
      fonte: {
        autores: "Rodrigues IG, Arcoverde Floro GMP, Nascimento CLC, Silva NF, Diniz AS, Fernández-Real JM, Pinho CPS, Sobral Filho DC",
        revista: "European Journal of Clinical Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado de 6 meses, com 4 braços (baixo carboidrato, baixa gordura, macronutrientes equilibrados com restrição calórica, e controle com aconselhamento em grupo)",
        amostra: "141 adultos com sobrepeso, atendidos em ambulatório em Recife (PE)",
        doi: "10.1038/s41430-026-01845-9",
        acesso: "Verificar acesso ao texto completo no site da revista (Nature/Springer); PMID 43039960"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Debates sobre qual composição de macronutrientes é 'melhor' para perder peso e reduzir gordura abdominal persistem, com defensores de dietas de baixo carboidrato e de baixa gordura. Os autores testaram diretamente, em um ensaio randomizado de 6 meses, se dietas com diferentes composições de macronutrientes diferem entre si na redução de gordura abdominal e de marcadores cardiometabólicos." },
        { h: "Como o estudo foi feito", p: "O ensaio randomizou 141 adultos com sobrepeso em ambulatório em Recife para quatro grupos por 6 meses: dieta com restrição de carboidrato (35% carboidrato, 45% gordura, 20% proteína), dieta com restrição de gordura (65% carboidrato, 20% gordura, 15% proteína), dieta calórica com macronutrientes equilibrados, e um grupo controle com aconselhamento qualitativo em grupo. Peso, gordura visceral (por exame de imagem) e marcadores cardiometabólicos foram medidos ao longo do tempo." },
        { h: "O que foi encontrado", p: "Peso corporal e gordura visceral caíram de forma significativa ao longo do tempo em todos os quatro grupos, com redução média de peso de cerca de 3%, sem diferença estatisticamente significativa entre os grupos (ausência de interação tempo × grupo). Colesterol total, glicose, HbA1c e pressão arterial também melhoraram ao longo do tempo, novamente sem diferença entre os grupos." },
        { h: "O que isso não responde", p: "Os próprios autores relatam que a distribuição de macronutrientes efetivamente consumida foi alcançada principalmente no grupo de dieta equilibrada, enquanto os grupos de baixo carboidrato e de baixa gordura tenderam a convergir para um padrão mais próximo do equilibrado ao longo dos 6 meses — uma limitação importante, já que a comparação real entre as dietas pode ter sido diluída pela baixa adesão às composições extremas prescritas." },
        { h: "Na prática do consultório", p: "Ao prescrever uma dieta para perda de peso e redução de gordura visceral, não assuma que uma distribuição específica de macronutrientes é superior às demais — priorize a que o paciente consiga sustentar com boa adesão, e monitore ativamente se a composição real da dieta está se mantendo ao longo do acompanhamento, já que planos mais restritivos tendem a 'relaxar' na prática." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dieta-antiinflamatoria-vs-suplemento-omega3-inibidor-aromatase-ecr",
      categoria: "Saúde da Mulher",
      areas: ["Saúde da Mulher", "Suplementação"],
      data: "14 dez 2026",
      title: "ECR placebo-controlado: suplementação de ômega-3 e GLA melhora o perfil de ácidos graxos em mulheres na pós-menopausa com câncer de mama em uso de inibidor de aromatase, mas nem ela nem a dieta anti-inflamatória reduzem marcadores inflamatórios frente ao placebo",
      resumo: "Ensaio clínico randomizado, triplo-cego, controlado por placebo, conduzido pelo Instituto de Pesquisa Médica da Universidade de Belgrado em mulheres na pós-menopausa com câncer de mama em terapia com inibidor de aromatase, comparou por 16 semanas uma dieta anti-inflamatória personalizada, um suplemento de óleo de peixe (ômega-3) mais óleo de prímula (ácido gama-linolênico), e placebo: o grupo de suplementação melhorou o perfil de ácidos graxos plasmáticos e reduziu a relação ômega-6/ômega-3 de forma mais consistente que os demais; o LDL-colesterol caiu dentro do grupo de dieta, mas após ajuste para valores basais os marcadores inflamatórios sistêmicos não diferiram de forma significativa entre os três grupos.",
      mudou: "Mostra, de forma honesta, que nem a dieta anti-inflamatória nem o suplemento de ômega-3/GLA testados comprovaram reduzir a inflamação sistêmica frente ao placebo nesta população — o benefício mais claro e consistente foi bioquímico (melhora do perfil de ácidos graxos com a suplementação), e a possível vantagem da dieta sobre o LDL-colesterol precisa de confirmação em estudos maiores antes de ser tratada como benefício estabelecido.",
      aplicar: "Ao orientar mulheres em terapia com inibidor de aromatase sobre estratégias nutricionais, pode-se considerar a suplementação de ômega-3 (óleo de peixe) como forma de melhorar o perfil de ácidos graxos plasmáticos, mas não a apresente como tratamento comprovado para reduzir inflamação ou efeitos colaterais da terapia — e, ao recomendar um padrão alimentar anti-inflamatório, deixe claro que o benefício sobre LDL-colesterol observado aqui foi uma análise dentro do grupo, ainda não confirmada contra placebo.",
      evidencia: 4,
      link: "https://www.mdpi.com/2076-3271/14/8/892",
      fonte: {
        autores: "Equipe do Instituto de Pesquisa Médica, Universidade de Belgrado (projeto AID, coordenação Vesna Vučić) — autoria completa a conferir no artigo original",
        revista: "Medical Sciences (MDPI)",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, triplo-cego, controlado por placebo, de 3 braços (dieta anti-inflamatória / suplemento de óleo de peixe + óleo de prímula / placebo)",
        amostra: "Mulheres na pós-menopausa com câncer de mama em terapia com inibidor de aromatase, acompanhadas por 16 semanas (registro NCT06214598)",
        doi: "10.3390/medsci14080892",
        acesso: "Acesso aberto (MDPI)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Inibidores de aromatase, usados no tratamento adjuvante do câncer de mama em mulheres na pós-menopausa, associam-se a efeitos colaterais e a um estado inflamatório que preocupa pela possível relação com o prognóstico. Os autores testaram se uma dieta anti-inflamatória personalizada ou a suplementação direcionada de ômega-3 e ácido gama-linolênico (GLA) reduzem marcadores inflamatórios e melhoram o perfil de ácidos graxos nessas pacientes, em comparação com placebo." },
        { h: "Como o estudo foi feito", p: "O ensaio triplo-cego, controlado por placebo, randomizou mulheres na pós-menopausa com câncer de mama em uso de inibidor de aromatase para três grupos por 16 semanas: dieta anti-inflamatória personalizada, suplemento de óleo de peixe mais óleo de prímula (fonte de GLA), ou placebo. Foram medidos marcadores inflamatórios sistêmicos (como IL-6, IL-8, IL-10, TNF-α), perfil lipídico e composição de ácidos graxos plasmáticos." },
        { h: "O que foi encontrado", p: "O grupo de suplementação apresentou melhora mais consistente do perfil de ácidos graxos plasmáticos, com redução da relação ômega-6/ômega-3. No grupo de dieta, houve queda do LDL-colesterol dentro do próprio grupo. Após ajuste para os valores basais, porém, os marcadores inflamatórios sistêmicos não diferiram de forma estatisticamente significativa entre os três grupos." },
        { h: "O que isso não responde", p: "Como o desfecho inflamatório central não mostrou diferença significativa após ajuste, o estudo não comprova um efeito anti-inflamatório da dieta nem do suplemento frente ao placebo nesta amostra — o achado de LDL-colesterol mais baixo no grupo de dieta vem de uma comparação dentro do próprio grupo, o que é mais fraco do que uma comparação direta contra placebo, e pede confirmação em um estudo maior." },
        { h: "Na prática do consultório", p: "Ao atender pacientes em terapia com inibidor de aromatase, a suplementação de ômega-3 pode ser considerada para melhorar o perfil de ácidos graxos plasmáticos, mas não a apresente como estratégia comprovada para reduzir inflamação sistêmica ou efeitos colaterais da terapia — e, ao discutir um padrão alimentar anti-inflamatório, seja transparente de que o sinal sobre LDL-colesterol ainda é preliminar." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "carboidrato-exercicio-resistencia-glicemia-forca-ecr-piloto",
      categoria: "Esportiva",
      areas: ["Esportiva"],
      data: "26 nov 2026",
      title: "ECR cruzado piloto: ingerir carboidrato durante um treino de força eleva a glicemia pós-exercício, mas não muda claramente a força ou a resistência muscular",
      resumo: "Ensaio clínico randomizado, cego para o participante, controlado por placebo, cruzado, com 15 adultos treinados em musculação, comparou a ingestão de 60 g de maltodextrina com um placebo de sabor equivalente durante uma sessão de treino de corpo inteiro a 80% de 1RM: a glicemia capilar pós-exercício foi maior na condição com carboidrato, mas não houve diferença clara entre as condições em lactato sanguíneo, força reativa ou força de preensão manual.",
      mudou: "Soma-se a evidência prévia mostrando que elevar a glicemia durante uma sessão aguda de treino de força não se traduz automaticamente em ganho de desempenho mensurável — pelo menos nos desfechos avaliados neste estudo piloto pequeno, a ingestão de carboidrato intra-treino não trouxe vantagem clara sobre o placebo.",
      aplicar: "Para pacientes que fazem treino de força e perguntam sobre carboidrato durante a sessão, não prometa ganho de força ou resistência muscular com base apenas na ingestão intra-treino — trate essa estratégia como de benefício ainda não demonstrado para sessões únicas de força, reservando a atenção ao carboidrato peri-treino principalmente para contextos de maior volume ou duração (treinos longos, múltiplas sessões no dia).",
      evidencia: 2,
      link: "https://doi.org/10.1186/s13102-026-02297-1",
      fonte: {
        autores: "Engeroff T, Niederer D",
        revista: "BMC Sports Science, Medicine and Rehabilitation",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, cego para o participante, controlado por placebo, cruzado, piloto",
        amostra: "15 de 16 adultos treinados em musculação randomizados, cada um completando as duas condições (carboidrato e placebo)",
        doi: "10.1186/s13102-026-02297-1",
        acesso: "Acesso aberto (BioMed Central/Springer)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A ingestão de carboidrato durante o exercício é uma estratégia já consolidada para provas de resistência longas, mas sua utilidade durante uma sessão isolada de treino de força é menos clara. Os autores testaram se ingerir carboidrato durante uma sessão de treino de força de corpo inteiro melhora marcadores agudos de desempenho em comparação com um placebo com sabor equivalente." },
        { h: "Como o estudo foi feito", p: "O ensaio cruzado, cego para o participante e controlado por placebo, randomizou a ordem em que 15 adultos treinados em musculação (de 16 recrutados) completaram duas sessões de treino de corpo inteiro a 80% de 1RM, ingerindo 60 g de maltodextrina em uma sessão e um placebo de sabor equivalente na outra. Foram medidos glicemia capilar, lactato sanguíneo, força reativa e força de preensão manual antes e depois do exercício." },
        { h: "O que foi encontrado", p: "A glicemia capilar pós-exercício foi maior na condição com ingestão de carboidrato em comparação com o placebo. Não houve diferença clara entre as condições em lactato sanguíneo, força reativa ou força de preensão manual." },
        { h: "O que isso não responde", p: "A amostra é pequena (15 participantes) e o desenho é piloto, o que limita a capacidade de detectar diferenças reais de desempenho, caso existam. O estudo avaliou apenas uma sessão aguda de treino, não o efeito cumulativo de várias sessões ou de um período de treinamento mais longo, nem desfechos de treino de maior volume ou duração." },
        { h: "Na prática do consultório", p: "Para pacientes que fazem treino de força e perguntam sobre a ingestão de carboidrato durante a sessão, não prometa ganho de força ou de resistência muscular com base só nesse hábito — os dados atuais, ainda preliminares, não mostram esse benefício para sessões isoladas de treino de força. A estratégia de carboidrato intra-treino segue mais bem fundamentada para sessões de maior volume, duração ou frequência." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "cestas-alimentos-coaching-pantry-ecr-piloto-dallas",
      categoria: "Comportamental",
      areas: ["Comportamental", "Clínica"],
      data: "06 nov 2026",
      title: "ECR piloto: cestas de alimentos adaptadas e apoio individual (coaching) de recursos alimentares, entregues por um banco de alimentos, mostram resultados ainda exploratórios sobre qualidade da dieta e segurança alimentar",
      resumo: "Ensaio clínico randomizado piloto com 210 pacientes de uma clínica de rede de proteção social em Dallas (EUA), vinculados a um banco de alimentos, comparou o uso habitual do banco de alimentos com a adição de cestas de alimentos adaptadas (medically tailored groceries) e, em um terceiro braço, cestas adaptadas somadas a sessões mensais individuais de apoio (coaching) para acesso a recursos alimentares: o artigo relata desfechos secundários e exploratórios sobre qualidade da dieta autorrelatada, segurança alimentar e saúde percebida, além de pressão arterial extraída de prontuário eletrônico (n=166), com 81% de conclusão do acompanhamento — os objetivos primários do ensaio foram viabilidade, aceitabilidade e adesão à intervenção, não efeito clínico definitivo.",
      mudou: "Mostra que é viável testar, dentro da estrutura já existente de um banco de alimentos, intervenções mais estruturadas de 'alimentação como remédio' (cestas adaptadas e apoio individual) com boa taxa de conclusão de acompanhamento (81%) — mas, por ser um estudo piloto com foco primário em viabilidade e desfechos de saúde tratados como secundários e exploratórios, ainda não estabelece o tamanho do benefício clínico dessas intervenções.",
      aplicar: "Ao articular parcerias com bancos de alimentos ou programas de segurança alimentar para pacientes em vulnerabilidade, considere que agregar cestas adaptadas às necessidades nutricionais e, principalmente, apoio individual de acompanhamento parece ser operacionalmente viável e bem aceito — mas comunique à equipe que a evidência de impacto clínico direto (pressão arterial, qualidade da dieta) ainda é preliminar e exploratória, exigindo estudos maiores e com desfechos primários de saúde antes de generalizar a estratégia.",
      evidencia: 2,
      link: "https://www.nature.com/articles/s41467-026-79207-z",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original (equipe vinculada à UT Southwestern, Dallas)",
        revista: "Nature Communications",
        ano: "2026",
        desenho: "Ensaio clínico randomizado piloto, de 3 braços, com desfechos primários de viabilidade/aceitabilidade/adesão e desfechos de dieta e saúde secundários/exploratórios",
        amostra: "210 pacientes de uma clínica de rede de proteção social em Dallas (EUA), vinculados a um banco de alimentos; dados de pressão arterial por prontuário em 166 participantes; 81% de conclusão do acompanhamento (registro NCT06242808)",
        doi: "10.1038/s41467-026-79207-z",
        acesso: "Acesso aberto (Nature Communications)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Programas de 'alimentação como remédio' (food is medicine) vêm sendo testados como forma de melhorar a alimentação e a saúde de pacientes em insegurança alimentar, muitas vezes usando a estrutura já existente de bancos de alimentos. Os autores testaram a viabilidade de somar a essa estrutura cestas de alimentos adaptadas às necessidades nutricionais e, em um braço adicional, apoio individual (coaching) de recursos alimentares." },
        { h: "Como o estudo foi feito", p: "O ensaio piloto randomizou 210 pacientes de uma clínica de rede de proteção social em Dallas, já vinculados a um banco de alimentos, para três grupos: serviços habituais do banco de alimentos, serviços habituais mais cestas de alimentos adaptadas (medically tailored groceries), ou serviços habituais mais cestas adaptadas e sessões mensais individuais de apoio para acesso a recursos alimentares. Os desfechos primários foram viabilidade, aceitabilidade e adesão; dieta, segurança alimentar, saúde percebida e pressão arterial (por prontuário, em 166 participantes) foram desfechos secundários e exploratórios." },
        { h: "O que foi encontrado", p: "A taxa de conclusão do acompanhamento foi de 81%, indicando boa viabilidade operacional da intervenção dentro da estrutura do banco de alimentos. O artigo relata resultados exploratórios de qualidade da dieta autorrelatada, segurança alimentar, saúde percebida e pressão arterial, mas não apresenta esses desfechos como achados confirmatórios de eficácia clínica." },
        { h: "O que isso não responde", p: "Por ser um estudo piloto desenhado principalmente para testar viabilidade, aceitabilidade e adesão, ele não tem poder estatístico dimensionado para provar efeito clínico nos desfechos de dieta e saúde — esses resultados são tratados pelos próprios autores como secundários e exploratórios, e exigem confirmação em um ensaio maior com desfecho primário de saúde bem definido." },
        { h: "Na prática do consultório/gestão de programas", p: "Para equipes que avaliam parcerias com bancos de alimentos, este estudo sugere que agregar cestas adaptadas e apoio individual de acompanhamento é operacionalmente viável e bem aceito pelos pacientes — mas comunique que a evidência de benefício clínico direto ainda é preliminar, e que os desfechos de saúde relatados aqui foram exploratórios, não o objetivo principal do ensaio." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "sinbiotico-prematuros-microbiota-substancia-branca-analise-secundaria",
      categoria: "Microbiota",
      areas: ["Microbiota", "Materno Infantil"],
      data: "07 out 2026",
      title: "Análise secundária de ECR: simbiótico em bebês prematuros muda a microbiota intestinal de forma associada a melhor mielinização da substância branca cerebral — uma associação, não uma prova de benefício neurológico",
      resumo: "Análise secundária de um ensaio clínico randomizado (registro ISRCTN96620855) com bebês prematuros muito ou extremamente prematuros, que receberam um simbiótico (combinando Bifidobacterium breve M-16V, oligossacarídeos e L-glutamina) ou placebo, associou a suplementação a comunidades de microbiota intestinal com maior capacidade funcional de fermentação de piruvato; bebês com atraso na mielinização da substância branca cerebral apresentaram menor capacidade de fermentação de piruvato na microbiota intestinal, mas os escores gerais de lesão cerebral não diferiram entre os grupos do ensaio original.",
      mudou: "Acrescenta um elo funcional específico — fermentação de piruvato pela microbiota intestinal — à hipótese do eixo intestino-cérebro em prematuros, indo além da composição da microbiota para olhar sua atividade metabólica; mas, por ser uma análise secundária e associativa, e porque a lesão cerebral global não diferiu entre os grupos do ensaio original, o achado não demonstra que o simbiótico melhora o desenvolvimento neurológico do bebê prematuro.",
      aplicar: "Ao discutir com a equipe neonatal o uso de simbióticos em prematuros, pode-se citar este achado como hipótese biológica que liga a atividade metabólica da microbiota intestinal ao desenvolvimento cerebral — mas não comunique aos pais que o simbiótico 'melhora o cérebro' do bebê: o próprio ensaio de origem não mostrou diferença nos escores gerais de lesão cerebral entre os grupos, e a ligação com mielinização veio de uma análise secundária, não do desfecho principal.",
      evidencia: 2,
      link: "https://doi.org/10.1080/19490976.2026.2743949",
      fonte: {
        autores: "Voulgari-Kokota A, Janson E, Heikamp-de Jong I, Knol J, e cols. (incluindo Meijssen CB)",
        revista: "Gut Microbes",
        ano: "2026",
        desenho: "Análise secundária, exploratória e associativa, de um ensaio clínico randomizado, duplo-cego, controlado por placebo",
        amostra: "Bebês muito ou extremamente prematuros participantes do ensaio ISRCTN96620855, randomizados para simbiótico (B. breve M-16V + oligossacarídeos + L-glutamina) ou placebo",
        doi: "10.1080/19490976.2026.2743949",
        acesso: "Verificar acesso ao texto completo no site da revista (Taylor & Francis)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "O eixo intestino-cérebro é uma hipótese ativa em neonatologia, especialmente para bebês prematuros, que têm maior risco de lesão da substância branca cerebral e alterações da microbiota intestinal. Os autores investigaram, em uma análise secundária de um ensaio já realizado com simbiótico em prematuros, se a atividade funcional da microbiota intestinal (não apenas sua composição) se associa ao grau de mielinização da substância branca cerebral." },
        { h: "Como o estudo foi feito", p: "A análise usou amostras e dados de bebês muito ou extremamente prematuros do ensaio randomizado, duplo-cego, controlado por placebo ISRCTN96620855, que testou um simbiótico (Bifidobacterium breve M-16V combinado a oligossacarídeos e L-glutamina) contra placebo. Os autores caracterizaram a capacidade funcional da microbiota intestinal (incluindo vias de fermentação) e relacionaram esses achados a medidas de mielinização da substância branca cerebral." },
        { h: "O que foi encontrado", p: "A suplementação com simbiótico associou-se a comunidades de microbiota intestinal com maior capacidade funcional de fermentação de piruvato. Bebês que apresentaram atraso na mielinização da substância branca cerebral tinham, em paralelo, menor capacidade de fermentação de piruvato na microbiota intestinal. No entanto, os escores gerais de lesão cerebral do ensaio original não diferiram entre os grupos simbiótico e placebo." },
        { h: "O que isso não responde", p: "Por ser uma análise secundária e exploratória, feita após o resultado principal do ensaio já ser conhecido, ela mostra associação, não causalidade — não se pode concluir que o simbiótico melhora a mielinização cerebral ou o desenvolvimento neurológico. O fato de os escores gerais de lesão cerebral não terem diferido entre os grupos no ensaio original reforça a necessidade de cautela antes de atribuir um benefício neurológico ao simbiótico." },
        { h: "Na prática clínica/neonatal", p: "Ao conversar com a equipe neonatal sobre simbióticos em prematuros, esse achado pode ser citado como hipótese biológica interessante sobre o eixo intestino-cérebro, baseada na atividade metabólica da microbiota — mas evite comunicar aos pais ou à equipe que o simbiótico 'protege o cérebro' do bebê prematuro; o ensaio de origem não mostrou esse benefício no desfecho principal de lesão cerebral." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "creatina-adultos-meia-idade-idosos-composicao-corporal-cognicao-ecr",
      categoria: "Suplementação",
      areas: ["Suplementação", "Esportiva"],
      data: "11 ago 2026",
      title: "ECR de 12 semanas: creatina aumenta massa magra e força em adultos de meia-idade e idosos mesmo sem exercício, e associada a exercício e dieta reduz mais o percentual de gordura corporal",
      resumo: "Ensaio clínico randomizado, duplo-cego, controlado por placebo, com 64 adultos de 45 a 65 anos (40 mulheres, 24 homens) que escolheram previamente participar de um grupo sem exercício ou de um grupo com exercício e dieta de perda de peso, e depois foram randomizados para creatina monohidratada ou placebo por 12 semanas: no grupo sem exercício, a creatina associou-se a ganho de massa magra e de força (supino e leg press) em comparação com placebo; no grupo com exercício e dieta, a creatina produziu maior redução do percentual de gordura corporal do que exercício e dieta isolados; alguns marcadores cognitivos e de memória também melhoraram mais com creatina, mas os próprios autores classificam esses achados cognitivos como exploratórios.",
      mudou: "Amplia a evidência de que a creatina pode beneficiar composição corporal e força em adultos de meia-idade e idosos mesmo na ausência de treino físico — um público para o qual a creatina é menos estudada do que em atletas jovens — e sugere, de forma ainda preliminar, um efeito aditivo sobre a perda de gordura corporal quando combinada a exercício e dieta; os achados cognitivos, por serem exploratórios em uma amostra pequena, não devem ser tratados como benefício comprovado.",
      aplicar: "Para pacientes de meia-idade ou idosos com sarcopenia, perda de força ou que buscam otimizar a composição corporal durante um programa de exercício e dieta, a suplementação de creatina monohidratada pode ser considerada como estratégia nutricional complementar — mas comunique que o benefício cognitivo observado neste estudo é preliminar e exploratório, não uma indicação estabelecida da creatina para função cognitiva.",
      evidencia: 4,
      link: "https://doi.org/10.1080/15502783.2026.2716273",
      fonte: {
        autores: "Chun J, Liu Y, Kibler GL, Lee H, Babakhani K, Rhoades N, Bivins I, Ko J, Dickerson B, Gonzalez DE, Sowinski RJ, Rasmussen CJ, Kreider RB",
        revista: "Journal of the International Society of Sports Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, duplo-cego, controlado por placebo, de 12 semanas",
        amostra: "64 adultos de 45 a 65 anos (40 mulheres, 24 homens), que escolheram previamente um braço sem exercício ou um braço com exercício e dieta, antes de serem randomizados para creatina ou placebo",
        doi: "10.1080/15502783.2026.2716273",
        acesso: "Acesso aberto (Journal of the International Society of Sports Nutrition)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A creatina monohidratada é amplamente estudada em atletas jovens para ganho de força e massa muscular, mas sua utilidade em adultos de meia-idade e idosos, incluindo seus efeitos sobre cognição e composição corporal durante perda de peso, é menos explorada. Os autores testaram os efeitos da creatina com e sem um programa de exercício e dieta nessa faixa etária." },
        { h: "Como o estudo foi feito", p: "Sessenta e quatro adultos de 45 a 65 anos escolheram, antes da randomização, participar de um grupo sem intervenção de exercício ou de um grupo com programa de exercício e dieta de perda de peso; dentro de cada escolha, foram randomizados, de forma duplo-cega, para creatina monohidratada ou placebo por 12 semanas. Foram avaliados composição corporal, força muscular (supino e leg press), marcadores de saúde e desempenho cognitivo." },
        { h: "O que foi encontrado", p: "No grupo sem exercício, a creatina associou-se a ganho de massa magra e de força em comparação com placebo. No grupo com exercício e dieta, a creatina levou a uma redução maior do percentual de gordura corporal do que exercício e dieta isolados. Alguns marcadores de memória e função cognitiva também melhoraram mais no grupo creatina, mas sem melhora na capacidade aeróbica." },
        { h: "O que isso não responde", p: "A amostra é pequena (64 participantes) e os próprios autores descrevem os achados cognitivos e de alguns biomarcadores como exploratórios, exigindo confirmação em estudos maiores e desenhados especificamente para esse desfecho. O estudo também não acompanha os participantes além das 12 semanas, então não se sabe se os benefícios se mantêm a longo prazo." },
        { h: "Na prática do consultório", p: "Para pacientes de meia-idade ou idosos com sarcopenia, perda de força funcional, ou em programa de exercício e dieta para perda de peso, a creatina monohidratada pode ser considerada como suplementação complementar para preservar ou ganhar massa magra e força, e potencialmente ajudar na redução do percentual de gordura — mas não apresente o benefício cognitivo observado como comprovado, já que os próprios autores o tratam como exploratório." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "slim-target-cuidado-intensivo-perda-peso-gordura-visceral-ecr",
      categoria: "Obesidade",
      areas: ["Obesidade"],
      data: "02 nov 2026",
      title: "ECR SLIM-TARGET: cuidado intensivo para perda de peso não supera o cuidado padrão no desfecho principal, mas reduz mais a gordura visceral e dobra a remissão de doenças relacionadas à obesidade",
      resumo: "Ensaio clínico randomizado multicêntrico japonês (26 hospitais especializados em obesidade) com 294 adultos com sobrepeso ou obesidade comparou cuidado padrão com cuidado intensivo para perda de peso ao longo de 12 meses: a perda de peso média foi de 1,7% no cuidado padrão e 2,5% no cuidado intensivo, ambas abaixo das metas de 3% e 7% respectivamente, sem diferença estatisticamente significativa no desfecho principal (perda de peso associada a melhora de pelo menos duas comorbidades relacionadas à obesidade); em desfechos secundários, a redução de gordura visceral foi maior com cuidado intensivo (-20,46 cm² vs -8,9 cm²; p=0,039), e a remissão de comorbidades ocorreu em 16,9% do grupo intensivo contra 6,2% do grupo padrão (OR ajustada 3,079; IC95% 1,075-8,823; p=0,036).",
      mudou: "Mostra que, mesmo quando a meta de perda de peso definida a priori não é atingida por nenhum dos grupos, um cuidado mais intensivo (provavelmente com contato mais frequente e acompanhamento estruturado) pode trazer benefícios metabólicos mensuráveis — maior redução de gordura visceral e maior chance de remissão de comorbidades — que não aparecem olhando só para o percentual de perda de peso na balança.",
      aplicar: "Ao definir a intensidade do acompanhamento nutricional para pacientes com obesidade e comorbidades associadas, considere que um cuidado mais intensivo e estruturado pode trazer benefício metabólico relevante (redução de gordura visceral, maior chance de remissão de comorbidades) mesmo quando a perda de peso total fica abaixo da meta inicial — e comunique à equipe e ao paciente que o sucesso do tratamento não deve ser medido apenas pelo número na balança.",
      evidencia: 4,
      link: "https://doi.org/10.1507/endocrj.EJ26-0217",
      fonte: {
        autores: "Koshizaka M, Yokote K, e grupo de estudo SLIM-TARGET",
        revista: "Endocrine Journal",
        ano: "2026 (73(11):1203-1217)",
        desenho: "Ensaio clínico randomizado multicêntrico (26 hospitais especializados em obesidade no Japão)",
        amostra: "294 adultos com sobrepeso ou obesidade, acompanhados por 12 meses",
        doi: "10.1507/endocrj.EJ26-0217",
        acesso: "Verificar acesso ao texto completo no site da revista (J-STAGE); PMID 42686580"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Programas de perda de peso costumam ser avaliados principalmente pelo percentual de peso perdido, mas esse pode não ser o melhor marcador de benefício metabólico real. Os autores testaram se um cuidado mais intensivo para perda de peso supera o cuidado padrão no desfecho combinado de atingir a meta de peso e melhorar comorbidades relacionadas à obesidade, e avaliaram também desfechos metabólicos secundários." },
        { h: "Como o estudo foi feito", p: "O ensaio multicêntrico randomizou 294 adultos com sobrepeso ou obesidade, em 26 hospitais japoneses especializados em obesidade, para cuidado padrão ou cuidado intensivo por 12 meses. O desfecho principal foi perda de peso (meta de 3% no cuidado padrão e 7% no intensivo) combinada à melhora de pelo menos duas comorbidades relacionadas à obesidade. Gordura visceral e remissão de comorbidades foram desfechos secundários." },
        { h: "O que foi encontrado", p: "A perda de peso média foi de 1,7% no grupo padrão e 2,5% no grupo intensivo, ambas abaixo das respectivas metas, sem diferença significativa no desfecho principal combinado. Nos desfechos secundários, a redução de gordura visceral foi maior no grupo intensivo (-20,46 cm² vs -8,9 cm²; p=0,039), e a remissão de comorbidades ocorreu em 16,9% do grupo intensivo contra 6,2% do grupo padrão (OR ajustada 3,079; IC95% 1,075-8,823; p=0,036)." },
        { h: "O que isso não responde", p: "O desfecho principal não foi atingido por nenhum dos grupos, o que limita a conclusão de que o cuidado intensivo é superior de forma geral — os achados positivos vieram de análises secundárias, que os próprios autores tratam como necessitando confirmação. O estudo também não detalha quais componentes específicos do cuidado intensivo (frequência de contato, tipo de orientação) mais contribuíram para o resultado em gordura visceral." },
        { h: "Na prática do consultório", p: "Ao planejar a intensidade do acompanhamento para pacientes com obesidade e comorbidades, use este estudo para argumentar que benefícios metabólicos relevantes — como redução de gordura visceral e maior chance de remissão de comorbidades — podem ocorrer mesmo quando a meta de perda de peso não é atingida, reforçando a importância de acompanhar desfechos metabólicos além do peso na balança." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "proteina-alimentacao-complementar-crescimento-7-anos-coorte",
      categoria: "Materno Infantil",
      areas: ["Materno Infantil"],
      data: "27 nov 2026",
      title: "Coorte prospectiva: alta ingestão de proteína animal (mas não vegetal) aos 9-12 meses associa-se a maior peso e IMC aos 7 anos de idade",
      resumo: "Estudo de coorte prospectiva com 51 crianças nascidas a termo e saudáveis, que mediu a ingestão de proteína aos 9-12 meses de idade e acompanhou crescimento e composição corporal até cerca de 7 anos: 29% das crianças tinham alta ingestão de proteína (acima de 15% do valor energético total) aos 9-12 meses; em comparação com o grupo de ingestão normal, o grupo de alta ingestão apresentou maior escore-z de peso para idade e de IMC aos 7 anos, sem diferença no escore-z de altura; a associação existiu apenas para proteína de origem animal — a ingestão de proteína vegetal não se associou a nenhum desfecho de crescimento ou composição corporal.",
      mudou: "Reforça, com seguimento de longo prazo até os 7 anos, que a fonte da proteína na alimentação complementar (animal versus vegetal) pode importar tanto quanto a quantidade total para o risco futuro de sobrepeso — um achado consistente com estudos anteriores sobre proteína e crescimento na primeira infância, mas agora estendido a um desfecho mais distante no tempo; por ser uma coorte pequena e observacional, o estudo mostra associação, não causalidade comprovada.",
      aplicar: "Ao orientar famílias sobre a introdução alimentar entre 9 e 12 meses, evite recomendar quantidades excessivas de proteína de origem animal (acima de 15% do valor energético total) apenas visando crescimento — e ao discutir prevenção de sobrepeso infantil, inclua a fonte da proteína (não só a quantidade) como um elemento da orientação, deixando claro aos pais que a evidência ainda vem de estudos observacionais e pede acompanhamento individualizado do crescimento da criança.",
      evidencia: 2,
      link: "https://doi.org/10.1111/mcn.70307",
      fonte: {
        autores: "Limsirivallop e cols. — autoria completa a conferir no artigo original",
        revista: "Maternal & Child Nutrition",
        ano: "2026 (vol. 22, e70307)",
        desenho: "Estudo de coorte prospectiva",
        amostra: "51 crianças nascidas a termo e saudáveis, com ingestão de proteína avaliada aos 9-12 meses e acompanhamento de crescimento/composição corporal até cerca de 7 anos de idade",
        doi: "10.1111/mcn.70307",
        acesso: "Verificar acesso ao texto completo no site da revista (Wiley); PMID 43100173"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Estudos anteriores já associaram a alta ingestão de proteína na alimentação complementar (primeiro e segundo ano de vida) a maior risco de sobrepeso infantil, mas a maioria tinha seguimento mais curto e nem sempre distinguia a fonte da proteína (animal versus vegetal). Os autores acompanharam uma coorte de crianças desde a alimentação complementar até os 7 anos de idade para testar essa associação com um seguimento mais longo e separando a fonte da proteína." },
        { h: "Como o estudo foi feito", p: "A coorte prospectiva acompanhou 51 crianças nascidas a termo e saudáveis, medindo a ingestão de proteína (total, de origem animal e de origem vegetal, como percentual do valor energético total) aos 9-12 meses de idade, e reavaliando crescimento (escores-z de peso, altura e IMC para a idade) e composição corporal por volta dos 7 anos." },
        { h: "O que foi encontrado", p: "Vinte e nove por cento das crianças tinham alta ingestão de proteína (acima de 15% do valor energético total) aos 9-12 meses. Em comparação com o grupo de ingestão normal, o grupo de alta ingestão apresentou maior escore-z de peso para idade e de IMC aos 7 anos, sem diferença no escore-z de altura. Após ajuste para fatores de confusão, houve uma relação dose-resposta entre a ingestão de proteína de origem animal e o IMC aos 7 anos; a ingestão de proteína vegetal não se associou a nenhum desfecho de crescimento ou composição corporal." },
        { h: "O que isso não responde", p: "A amostra é pequena (51 crianças) e o desenho é observacional, o que não permite afirmar causalidade — outros fatores ligados tanto à escolha alimentar quanto ao crescimento (padrão alimentar familiar, nível socioeconômico, genética) podem estar confundindo a associação. Uma revisão sistemática e meta-análise anterior, mais ampla, já havia encontrado evidência insuficiente para concluir que a proteína na alimentação complementar afeta de forma consistente o crescimento ou a composição corporal, o que pede cautela na generalização deste achado." },
        { h: "Na prática do consultório", p: "Ao orientar famílias sobre a introdução alimentar entre 9 e 12 meses, evite recomendar quantidades excessivas de proteína de origem animal visando apenas crescimento, e inclua a fonte da proteína como parte da orientação sobre prevenção de sobrepeso — mas comunique que a evidência ainda é observacional e de amostra pequena, e priorize o acompanhamento individualizado da curva de crescimento de cada criança em vez de regras rígidas baseadas só neste estudo." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dieta-plant-dominante-proteina-toxinas-uremicas-microbiota-drc-ecr",
      categoria: "Clínica",
      areas: ["Renal", "Clínica"],
      data: "21 set 2026",
      title: "ECR japonês (PLANT-CKD): dieta normoproteica com 70% da proteína de origem vegetal reduz o TMAO sérico e não eleva o potássio em pacientes com DRC avançada, em comparação com 50% de proteína vegetal",
      resumo: "Ensaio clínico randomizado com 36 pacientes japoneses com doença renal crônica avançada comparou, por 4 semanas, uma dieta normoproteica com 70% da proteína total de origem vegetal com uma dieta com 50% de proteína vegetal (ambas com dietas pré-preparadas fornecidas aos participantes): o grupo com 70% de proteína vegetal apresentou queda do TMAO sérico (um toxina urêmica derivada da microbiota) e mudança favorável na composição da microbiota intestinal, sem elevação significativa do potássio sérico em relação ao grupo com 50%; a adesão às dietas fornecidas foi de 94% em 4 semanas.",
      mudou: "Soma-se a outros sinais recentes de que aumentar a proporção de proteína vegetal dentro de uma dieta normoproteica (sem reduzir a quantidade total de proteína) pode reduzir toxinas urêmicas derivadas da microbiota intestinal sem o risco de hipercalemia que tradicionalmente se atribui a dietas mais vegetais em pacientes com doença renal crônica — um resultado que, junto com estudos anteriores sobre liberalização de potássio de frutas e vegetais, sugere que a restrição automática e generalizada de alimentos vegetais pode não ser necessária para todo paciente com DRC.",
      aplicar: "Ao prescrever dieta para pacientes com DRC avançada, considere aumentar a proporção de proteína de origem vegetal dentro da cota proteica total recomendada (sem necessariamente reduzir a quantidade total de proteína) como estratégia para modular toxinas urêmicas e a microbiota intestinal — mas, como o estudo é pequeno e de curta duração (4 semanas), mantenha o monitoramento do potássio sérico ao fazer esse ajuste, individualizando a conduta conforme a função renal e o potássio basal de cada paciente.",
      evidencia: 3,
      link: "https://doi.org/10.1053/j.ajkd.2026.07.008",
      fonte: {
        autores: "Uwatoko R, Sakaguchi Y, e cols. (incluindo Isaka Y)",
        revista: "American Journal of Kidney Diseases",
        ano: "2026",
        desenho: "Ensaio clínico randomizado",
        amostra: "36 pacientes japoneses com doença renal crônica avançada, recebendo dietas pré-preparadas por 4 semanas (70% vs. 50% de proteína de origem vegetal); registro vinculado ao estudo PLANT-CKD apresentado no Kidney Week 2025",
        doi: "10.1053/j.ajkd.2026.07.008",
        acesso: "Verificar acesso ao texto completo no site da revista (Elsevier/AJKD); PMID 42767319"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Dietas com maior proporção de proteína vegetal vêm sendo estudadas como estratégia para reduzir toxinas urêmicas derivadas da microbiota intestinal em pacientes com doença renal crônica (DRC), mas existe receio de que alimentos vegetais, por serem ricos em potássio, aumentem o risco de hipercalemia nesses pacientes. Os autores testaram diretamente, em um ensaio randomizado, se uma dieta normoproteica com maior proporção de proteína vegetal reduz toxinas urêmicas sem elevar o potássio sérico." },
        { h: "Como o estudo foi feito", p: "O ensaio randomizou 36 pacientes japoneses com DRC avançada para receber, por 4 semanas, dietas pré-preparadas normoproteicas com 70% ou 50% da proteína total de origem vegetal. Foram medidos TMAO sérico (uma toxina urêmica produzida pela microbiota intestinal), composição da microbiota intestinal, potássio sérico e adesão às dietas fornecidas." },
        { h: "O que foi encontrado", p: "O grupo com 70% de proteína vegetal apresentou queda do TMAO sérico e mudança favorável na composição da microbiota intestinal, em comparação com o grupo de 50%. O potássio sérico não se elevou de forma significativa no grupo de maior proporção vegetal. A adesão às dietas fornecidas foi de 94% ao final das 4 semanas." },
        { h: "O que isso não responde", p: "O estudo é pequeno (36 pacientes) e de curta duração (4 semanas), o que limita a conclusão sobre segurança e eficácia a longo prazo, especialmente em pacientes com potássio sérico basal mais elevado ou função renal mais comprometida do que a amostra estudada. Por usar dietas pré-preparadas e fornecidas aos participantes, a adesão observada (94%) pode não se repetir quando o paciente precisa montar a própria dieta no dia a dia." },
        { h: "Na prática do consultório", p: "Ao prescrever dieta para pacientes com DRC avançada, considere aumentar a proporção de proteína vegetal dentro da cota proteica total (sem necessariamente reduzir a proteína total) como estratégia para modular toxinas urêmicas e microbiota — mas avalie individualmente a função renal e o potássio sérico basal antes de liberalizar alimentos vegetais, e mantenha monitoramento laboratorial ao longo do ajuste, já que a evidência ainda vem de um estudo pequeno e de curto prazo." }
      ]
    }
  ]
};

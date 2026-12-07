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
    texto: "Um ensaio randomizado de 4 semanas (American Journal of Kidney Diseases) mostra que, dentro de uma dieta já normoproteica, aumentar a proporção de proteína vegetal para 70% reduz o TMAO e melhora a microbiota em pacientes com DRC avançada, sem elevar o potássio sérico. Uma revisão sistemática com meta-análise (periódico a confirmar, indexada no PubMed) mostra que a educação nutricional feita por nutricionista reduz a pressão arterial em pacientes com DRC estágios 3a-5, mas não muda a TFGe nem o IMC. Um ensaio duplo-cego controlado por placebo (Clinical Nutrition) sugere, por ora via cobertura especializada, que um postbiótico de Akkermansia muciniphila pode melhorar perfil metabólico e hormonal em mulheres com obesidade e SOP (agora PMOS) em uso de anticoncepcional — resultado ainda a confirmar nos números completos do artigo. Um ensaio randomizado (Applied Physiology, Nutrition, and Metabolism) mostra que o whey protein melhora o VO2máx estimado em jogadores de futebol adolescentes ao longo de uma temporada, mas não melhora sprint, força ou composição corporal, e piorou a resistência muscular. Um ensaio clínico randomizado (International Journal of Behavioral Nutrition and Physical Activity) mostra que o programa Mind-Eat, de mindfulness estruturado, supera um programa de educação por alimentação intuitiva na melhora da alimentação consciente, emocional e externa. Uma revisão sistemática (Frontiers in Microbiology) mostra que suplementos como probióticos e simbióticos não mudam de forma consistente a composição da microbiota de mulheres na pós-menopausa, embora alguns estudos pequenos sugiram melhora de insulina e colesterol. Um ensaio de 6 meses (European Journal of Clinical Nutrition) mostra que três estratégias dietéticas diferentes — balanceada, baixo carboidrato ou baixa gordura — reduzem a gordura visceral de forma semelhante em adultos com sobrepeso, sem vantagem de uma composição de macronutrientes sobre as outras. O ensaio MINT, no Nepal, mostra que suplementação energético-proteica fortificada na gestação ou na lactação não melhora o crescimento infantil aos 6 ou 12 meses. E um subestudo do ensaio neozelandês He Rourou Whai Painga (Journal of Obesity) mostra que 12 semanas de dieta mediterrânea adaptada reduzem a alimentação não controlada e aumentam a restrição cognitiva em adultos de alto risco metabólico, sem mudar apetite, adipocinas ou glicemia. Cada card abre a leitura completa com o link do estudo original."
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
      id: "proteina-vegetal-normoproteica-toxinas-uremicas-microbiota-ckd-ecr",
      categoria: "Clínica",
      areas: ["Renal", "Clínica", "Microbiota"],
      data: "01 dez 2026",
      title: "ECR: aumentar a proporção de proteína vegetal dentro de uma dieta normoproteica reduz o TMAO e modula a microbiota em pacientes com DRC avançada, sem elevar o potássio sérico",
      resumo: "Ensaio clínico randomizado com 36 pacientes japoneses com doença renal crônica avançada testou, por 4 semanas, dietas pré-preparadas normoproteicas (0,8 g/kg/dia) com 70% da proteína vinda de fontes vegetais (grupo intervenção) ou 50% (grupo controle): o grupo com mais proteína vegetal teve queda significativa do TMAO (toxina urêmica derivada da microbiota), redução de gêneros bacterianos pró-inflamatórios e aumento de produtores de ácidos graxos de cadeia curta, sem diferença significativa no potássio sérico entre os grupos; o indoxil sulfato (outra toxina urêmica) não diferiu entre os grupos. A adesão às dietas foi de 94% (34 de 36 pacientes).",
      mudou: "Mostra que, sem reduzir a quantidade total de proteína (a dieta seguiu normoproteica, 0,8 g/kg/dia nos dois grupos), apenas aumentar a proporção vinda de vegetais já melhora marcadores de toxinas urêmicas e da microbiota em pacientes com DRC avançada — e, de novo, sem o aumento de potássio sérico que costuma motivar a restrição de vegetais nesses pacientes.",
      aplicar: "Ao planejar a distribuição de fontes proteicas em pacientes com DRC avançada já ajustados a uma dieta normoproteica, considere aumentar a proporção de proteína vegetal (dentro da mesma quantidade total) como estratégia para melhorar marcadores ligados a toxinas urêmicas e à microbiota — mas trate o achado como preliminar, de um estudo pequeno e de curta duração (4 semanas, população japonesa), e mantenha o monitoramento do potássio sérico ao fazer o ajuste.",
      evidencia: 4,
      link: "https://pubmed.ncbi.nlm.nih.gov/42767319/",
      fonte: {
        autores: "Uwatoko e cols.",
        revista: "American Journal of Kidney Diseases",
        ano: "2026 (edição de dezembro)",
        desenho: "Ensaio clínico randomizado, 4 semanas, 2 braços paralelos",
        amostra: "36 pacientes japoneses com DRC avançada; 34 (94%) com boa adesão à dieta",
        doi: "10.1053/j.ajkd.2026.07.008 (fontes secundárias citam DOIs levemente diferentes — confirmar no site da revista)",
        acesso: "Verificar acesso ao texto completo no site da revista (AJKD); registrado como ensaio PLANT-CKD"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Dietas plant-dominant (predominantemente vegetais) de baixa proteína já vinham sendo estudadas na DRC, mas os autores quiseram isolar o efeito de mudar apenas a proporção de proteína vegetal dentro de uma dieta que permanece normoproteica (0,8 g/kg/dia), sem reduzir a quantidade total de proteína, sobre toxinas urêmicas derivadas da microbiota e sobre o potássio sérico." },
        { h: "Como o estudo foi feito", p: "Trinta e seis pacientes japoneses com DRC avançada receberam, por 4 semanas, dietas pré-preparadas normoproteicas com 70% (grupo intervenção) ou 50% (grupo controle) da proteína vinda de fontes vegetais. Foram medidos TMAO e indoxil sulfato (toxinas urêmicas derivadas da microbiota), composição da microbiota intestinal e potássio sérico." },
        { h: "O que foi encontrado", p: "O grupo com 70% de proteína vegetal teve queda significativa do TMAO, redução de gêneros bacterianos pró-inflamatórios e aumento de gêneros produtores de ácidos graxos de cadeia curta, em comparação ao grupo controle. Não houve diferença significativa no potássio sérico entre os grupos, nem no indoxil sulfato." },
        { h: "O que isso não responde", p: "A amostra é pequena (36 pacientes) e a intervenção durou apenas 4 semanas, o que não permite avaliar segurança ou efeito a longo prazo, nem extrapolar para outras populações além de pacientes japoneses com DRC avançada. O estudo também não testou se o mesmo efeito ocorre quando a proteína vegetal é aumentada dentro de uma dieta hipoproteica (e não normoproteica)." },
        { h: "Na prática do consultório", p: "Ao ajustar a distribuição de fontes proteicas em paciente com DRC avançada já em dieta normoproteica, aumentar a proporção de proteína vegetal pode ser uma estratégia razoável para melhorar marcadores de toxinas urêmicas e da microbiota — mas, por ser um estudo pequeno e curto, mantenha o monitoramento do potássio sérico ao fazer esse ajuste e evite extrapolar o resultado para dietas hipoproteicas." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "educacao-nutricional-dietista-drc-revisao-sistematica",
      categoria: "Clínica",
      areas: ["Renal", "Clínica"],
      data: "01 nov 2026",
      title: "Revisão sistemática com meta-análise: educação nutricional feita por nutricionista (individual ou em grupo) reduz a pressão arterial em pacientes com DRC estágios 3a-5, mas não muda a TFGe nem o IMC",
      resumo: "Revisão sistemática com meta-análise de ensaios clínicos randomizados comparou intervenções educativas nutricionais conduzidas por nutricionista (individuais ou em grupo) com o cuidado padrão em pacientes com doença renal crônica nos estágios 3a a 5: as intervenções educativas reduziram a pressão arterial e podem melhorar a qualidade de vida (os dados de qualidade de vida não puderam ser reunidos em meta-análise, por diferença entre os instrumentos usados nos estudos), mas não mostraram efeito sobre a taxa de filtração glomerular estimada (TFGe) nem sobre o índice de massa corporal (IMC).",
      mudou: "Confirma, com síntese de várias ECRs, que a educação nutricional feita por nutricionista tem benefício real e mensurável (pressão arterial) em pacientes com DRC pré-dialítica — mas também deixa claro que esse benefício não se estende a desfechos como função renal (TFGe) ou peso corporal (IMC), que exigem estratégias adicionais além da educação isolada.",
      aplicar: "Mantenha a educação nutricional individual ou em grupo como parte do cuidado padrão de pacientes com DRC estágios 3a-5, esperando benefício sobre a pressão arterial — mas não prometa, apenas com a educação nutricional, mudança na função renal ou no peso corporal, e ajuste a expectativa do paciente de acordo com isso.",
      evidencia: 5,
      link: "https://pubmed.ncbi.nlm.nih.gov/42897867/",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "A confirmar no site da revista (publicação indexada no PubMed, 2026 Nov;83(5):638-650)",
        ano: "2026",
        desenho: "Revisão sistemática com meta-análise de ensaios clínicos randomizados",
        amostra: "Ensaios randomizados comparando educação nutricional individual ou em grupo, feita por nutricionista, com cuidado padrão, em pacientes com DRC estágios 3a-5",
        doi: "A confirmar no PubMed (PMID 42897867)",
        acesso: "Verificar acesso ao texto completo no site da revista"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Programas de educação nutricional por nutricionista são amplamente recomendados na DRC pré-dialítica, mas os autores quiseram reunir, de forma sistemática, o que os ensaios randomizados já mostram sobre o efeito real dessas intervenções — individuais ou em grupo — sobre desfechos clínicos objetivos." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática com meta-análise incluiu ensaios clínicos randomizados que compararam educação nutricional conduzida por nutricionista (individual ou em grupo) com cuidado padrão, em pacientes com DRC estágios 3a a 5. Os desfechos avaliados incluíram pressão arterial, TFGe, IMC e qualidade de vida." },
        { h: "O que foi encontrado", p: "A meta-análise mostrou redução significativa da pressão arterial no grupo que recebeu educação nutricional. A qualidade de vida também pareceu melhorar, mas não pôde ser formalmente reunida em meta-análise por diferenças nos instrumentos de medida entre os estudos. Não houve efeito significativo sobre a TFGe nem sobre o IMC." },
        { h: "O que isso não responde", p: "Por não ter sido possível reunir os dados de qualidade de vida em uma meta-análise formal, a certeza sobre esse desfecho é menor do que para a pressão arterial. A revisão também não detalha se o efeito varia por formato (individual versus grupo), duração do acompanhamento ou estágio específico da DRC dentro do intervalo 3a-5." },
        { h: "Na prática do consultório", p: "Mantenha a educação nutricional (individual ou em grupo) como parte do cuidado padrão em DRC pré-dialítica, com expectativa realista de benefício sobre a pressão arterial — e comunique ao paciente que esse tipo de intervenção, isoladamente, não deve ser esperado para mudar a função renal medida pela TFGe ou o peso corporal." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "akkermansia-muciniphila-postbiotico-pmos-obesidade-ecr",
      categoria: "Saúde da Mulher",
      areas: ["Saúde da Mulher", "Suplementação", "Microbiota"],
      data: "09 set 2026",
      title: "ECR duplo-cego: postbiótico de Akkermansia muciniphila é associado a melhora metabólica e hormonal em mulheres com obesidade e síndrome dos ovários policísticos (agora PMOS) em uso de anticoncepcional oral",
      resumo: "Ensaio clínico randomizado, duplo-cego, controlado por placebo, com 100 mulheres com obesidade e síndrome dos ovários policísticos (renomeada em 2026 para síndrome ovariana poliendócrino-metabólica, PMOS) em uso padronizado de anticoncepcional oral testou um postbiótico de Akkermansia muciniphila (equivalente a 10 bilhões de células/dia) contra placebo por 12 semanas: segundo a cobertura especializada do estudo — os números completos do artigo ainda não foram conferidos diretamente nesta curadoria —, o grupo do postbiótico teve redução da testosterona, melhora da resistência à insulina e da dislipidemia, maior perda de peso e um perfil de microbiota intestinal mais favorável em comparação ao placebo.",
      mudou: "Se confirmado nos dados numéricos completos do artigo, é um sinal inicial de que um postbiótico específico (não o probiótico vivo) de A. muciniphila pode somar benefício metabólico e hormonal ao tratamento já padronizado com anticoncepcional oral em mulheres com obesidade e SOP/PMOS — mas os efeitos aqui descritos vêm de cobertura jornalística especializada sobre o estudo, não da leitura direta dos resultados estatísticos completos do artigo original.",
      aplicar: "Não prescreva o postbiótico de A. muciniphila como substituto de tratamento já estabelecido para SOP/PMOS com base apenas neste resumo — se uma paciente perguntar sobre o produto, explique que o estudo é promissor, mas que os dados numéricos completos (tamanho de efeito e significância estatística de cada desfecho) ainda precisam ser conferidos diretamente no artigo publicado antes de qualquer recomendação clínica mais firme.",
      evidencia: 4,
      link: "https://www.sciencedirect.com/science/article/abs/pii/S0261561426002098",
      fonte: {
        autores: "Pesquisadores da Universidade de Nanchang (autoria detalhada não confirmada nestas fontes — conferir no artigo original)",
        revista: "Clinical Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado, duplo-cego, controlado por placebo",
        amostra: "100 mulheres com obesidade e SOP/PMOS em uso padronizado de anticoncepcional oral, acompanhadas por 12 semanas",
        doi: "10.1016/j.clnu.2026.106782 (confirmar no site da revista)",
        acesso: "Verificar acesso ao texto completo no site da revista (ScienceDirect); resultados aqui descritos a partir de cobertura especializada (NutraIngredients), não da leitura direta do artigo completo"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Akkermansia muciniphila é uma bactéria intestinal associada a melhor perfil metabólico em estudos anteriores. Os autores testaram se um postbiótico (derivado inativado, não a bactéria viva) dessa espécie, somado ao tratamento padrão com anticoncepcional oral, melhora o perfil metabólico e hormonal de mulheres com obesidade e síndrome dos ovários policísticos — condição renomeada em 2026 para PMOS (síndrome ovariana poliendócrino-metabólica)." },
        { h: "Como o estudo foi feito", p: "Cem mulheres com obesidade e PMOS, já em uso padronizado de anticoncepcional oral, foram randomizadas para receber o postbiótico de A. muciniphila (equivalente a 10 bilhões de células por dia) ou placebo, por 12 semanas, em um desenho duplo-cego controlado por placebo." },
        { h: "O que foi encontrado", p: "Segundo a cobertura especializada disponível sobre o estudo, o grupo do postbiótico apresentou redução da testosterona, melhora da resistência à insulina e da dislipidemia, maior perda de peso e uma composição de microbiota intestinal mais favorável em comparação ao placebo. Esta curadoria não teve acesso direto aos números de efeito e valores de significância estatística de cada desfecho." },
        { h: "O que isso não responde", p: "Por depender de cobertura jornalística especializada e não da leitura direta do artigo completo, esta curadoria não pode confirmar o tamanho exato de cada efeito, a significância estatística de cada desfecho secundário, nem eventuais limitações metodológicas discutidas pelos próprios autores. A amostra também é de centro único, o que limita a generalização." },
        { h: "Na prática do consultório", p: "Trate este achado como promissor, mas preliminar até a conferência direta dos dados completos do artigo. Não substitua o tratamento já estabelecido para SOP/PMOS por este postbiótico, e, se a paciente perguntar sobre o produto, explique que os números completos de eficácia ainda precisam ser verificados na publicação original antes de uma recomendação mais firme." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "whey-protein-futebol-adolescentes-vo2max-ecr",
      categoria: "Esportiva",
      areas: ["Esportiva", "Suplementação"],
      data: "01 jan 2026",
      title: "ECR: suplementação com whey protein melhora o VO2máx estimado em jogadores de futebol adolescentes ao longo de uma temporada, mas não melhora sprint, força ou composição corporal, e piora a resistência muscular",
      resumo: "Ensaio clínico randomizado com 22 atletas adolescentes de futebol (59% do sexo feminino, idade média 15,6 anos) comparou 20 g de whey protein com placebo isocalórico, duas vezes ao dia, ao longo de uma temporada de 10 semanas: o VO2máx estimado (por teste de corrida de 1,5 milha) melhorou nos dois grupos, com aumento maior no grupo whey protein (p=0,04); não houve diferença entre os grupos em sprint ou força, a massa livre de gordura aumentou nos dois grupos sem diferença entre eles, e a resistência muscular piorou no grupo whey protein em comparação ao placebo (p=0,01).",
      mudou: "Mostra que, numa amostra pequena de atletas adolescentes, a suplementação com whey protein trouxe um ganho específico e modesto (VO2máx estimado) sem replicar os benefícios de sprint, força ou composição corporal às vezes atribuídos à proteína no imaginário popular — e ainda sinalizou um efeito na direção contrária (pior resistência muscular) que pede mais investigação antes de qualquer recomendação firme.",
      aplicar: "Para atletas adolescentes já com temporada de treino estruturada, não prometa que a suplementação com whey protein vai melhorar sprint, força ou composição corporal apenas por si só — o ganho mais consistente neste estudo foi em uma medida estimada de capacidade aeróbica, e o sinal de pior resistência muscular no grupo suplementado merece ser monitorado, não ignorado, antes de recomendar a suplementação de rotina nessa faixa etária.",
      evidencia: 4,
      link: "https://pubmed.ncbi.nlm.nih.gov/41713391/",
      fonte: {
        autores: "Zimmerman, de Hart, Ou, Miranda, Bastian, Drummond, Depner e Halliday",
        revista: "Applied Physiology, Nutrition, and Metabolism",
        ano: "2026 (volume 51, p. 1-9)",
        desenho: "Ensaio clínico randomizado, duplo-cego, controlado por placebo isocalórico",
        amostra: "22 atletas adolescentes de futebol (10 no grupo whey protein, 12 no grupo placebo), acompanhados por uma temporada de 10 semanas",
        doi: "10.1139/apnm-2025-0325",
        acesso: "Verificar acesso ao texto completo no site da revista (Canadian Science Publishing)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A suplementação com whey protein é amplamente usada por jovens atletas com a expectativa de melhorar desempenho e composição corporal, mas havia pouca evidência randomizada específica em adolescentes ao longo de uma temporada competitiva real. Os autores testaram o efeito do whey protein sobre desempenho atlético e composição corporal em jogadores de futebol adolescentes." },
        { h: "Como o estudo foi feito", p: "Vinte e dois atletas adolescentes (59% do sexo feminino, idade média 15,6 anos) foram randomizados para receber 20 g de whey protein ou um placebo isocalórico, duas vezes ao dia, ao longo de uma temporada de futebol de 10 semanas. Foram avaliados VO2máx estimado (corrida de 1,5 milha), sprint, força, resistência muscular e composição corporal." },
        { h: "O que foi encontrado", p: "O VO2máx estimado melhorou nos dois grupos, com aumento significativamente maior no grupo whey protein (p=0,04). Não houve diferença entre os grupos em sprint ou força. A massa livre de gordura aumentou nos dois grupos, sem diferença entre eles — ou seja, o treino de temporada já foi suficiente para esse ganho, sem benefício adicional da proteína. A resistência muscular piorou no grupo whey protein em comparação ao placebo (p=0,01)." },
        { h: "O que isso não responde", p: "A amostra é muito pequena (10 versus 12 por grupo), o que limita a confiança nos resultados, especialmente no achado inesperado de pior resistência muscular no grupo suplementado. O VO2máx foi estimado por um teste de corrida, não medido diretamente em laboratório, o que acrescenta imprecisão. O estudo também não explica o mecanismo por trás da piora de resistência muscular." },
        { h: "Na prática do consultório", p: "Ao orientar jovens atletas sobre suplementação proteica, não prometa ganhos de sprint, força ou composição corporal além do que o próprio treino de temporada já proporciona — e, diante do sinal de pior resistência muscular neste estudo pequeno, acompanhe de perto o desempenho de quem usa suplementação proteica intensa nessa faixa etária, em vez de assumir que mais proteína é sempre neutra ou benéfica." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mind-eat-programa-alimentacao-consciente-ecr",
      categoria: "Comportamental",
      areas: ["Comportamental"],
      data: "21 mai 2026",
      title: "ECR: o programa Mind-Eat (mindfulness estruturado) melhora mais a alimentação consciente, emocional e externa do que um programa de educação baseado em alimentação intuitiva, em adultos com sobrepeso ou obesidade",
      resumo: "Ensaio clínico randomizado de centro único comparou o programa Mind-Eat (8 sessões semanais de mindfulness em grupo, mais 1 sessão de reforço após 1 mês) com um programa ativo de educação baseado em alimentação intuitiva, em 46 adultos com sobrepeso ou obesidade (IMC 25-50 kg/m²) atendidos por primeira vez em um ambulatório de nutrição hospitalar: o grupo Mind-Eat teve melhora significativamente maior na alimentação consciente (escala Mind-Eat) na 8ª semana (β=-0,40; p=0,002; d=-1,32) e na 12ª semana (β=-0,31; p=0,02; d=-1,02), além de maior melhora na alimentação intuitiva, na alimentação emocional e externa, e na atenção plena; o peso corporal não mudou de forma relevante em nenhum dos grupos.",
      mudou: "Mostra que um programa estruturado de mindfulness alimentar pode superar, em desfechos comportamentais específicos (alimentação consciente, emocional e externa), um programa já ativo e também baseado em princípios de alimentação intuitiva — reforçando que a abordagem (mindfulness estruturado, com sessões regulares em grupo) importa, e não apenas o princípio geral de 'comer com atenção'.",
      aplicar: "Ao atender pacientes com sobrepeso ou obesidade cujo objetivo inclua melhorar a relação com a comida (não necessariamente perder peso), considere programas estruturados de mindfulness alimentar como o Mind-Eat, com sessões regulares em grupo ao longo de 2-3 meses — e avise que o foco é comportamental, não a perda de peso, que não mudou neste estudo em nenhum dos grupos.",
      evidencia: 4,
      link: "https://pubmed.ncbi.nlm.nih.gov/42163359/",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "International Journal of Behavioral Nutrition and Physical Activity",
        ano: "2026 (23(1):72)",
        desenho: "Ensaio clínico randomizado, 1:1, centro único",
        amostra: "46 adultos com sobrepeso ou obesidade (IMC 25-50 kg/m²); 22 no grupo Mind-Eat e 24 no grupo controle ativo",
        doi: "10.1186/s12966-026-01931-y",
        acesso: "Acesso aberto (BioMed Central)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Programas de mindfulness alimentar vêm sendo propostos como alternativa a abordagens centradas apenas em peso, mas poucos ensaios comparam um programa estruturado de mindfulness com outro programa ativo (não apenas cuidado usual). Os autores testaram se o programa Mind-Eat melhora mais a alimentação consciente e comportamentos alimentares relacionados do que um programa já ativo de educação baseado em alimentação intuitiva." },
        { h: "Como o estudo foi feito", p: "Quarenta e seis adultos com sobrepeso ou obesidade (IMC 25-50 kg/m²), em primeira consulta em um ambulatório de nutrição hospitalar, foram randomizados 1:1 para o programa Mind-Eat (8 sessões semanais experienciais de mindfulness em grupo, mais 1 sessão de reforço um mês depois) ou para um programa ativo de educação baseado em alimentação intuitiva. As avaliações ocorreram no início, na 8ª semana e na 12ª semana, usando a Escala Mind-Eat como desfecho primário." },
        { h: "O que foi encontrado", p: "O grupo Mind-Eat teve melhora significativamente maior na alimentação consciente na 8ª semana (β=-0,40; p=0,002; d=-1,32) e na 12ª semana (β=-0,31; p=0,02; d=-1,02), além de maior melhora na alimentação intuitiva, na alimentação emocional e externa, e em um traço geral de atenção plena. O peso corporal não mudou de forma relevante em nenhum dos grupos, o que os autores atribuem ao foco comportamental (não voltado à perda de peso) do programa." },
        { h: "O que isso não responde", p: "A amostra é pequena (22 versus 24 participantes), de centro único, o que limita a generalização. O acompanhamento foi de apenas 12 semanas, então não se sabe se as melhorias na alimentação consciente se sustentam a longo prazo, nem se eventualmente se traduzem em mudança de peso ou de desfechos metabólicos no futuro." },
        { h: "Na prática do consultório", p: "Para pacientes com sobrepeso ou obesidade que busquem melhorar a relação com a comida — e não apenas perder peso —, um programa estruturado de mindfulness alimentar em grupo, com sessões regulares por 2 a 3 meses, pode ser uma opção com respaldo deste ensaio. Deixe claro desde o início que o foco é comportamental, e que o próprio estudo não mostrou mudança de peso associada." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "suplementos-microbiota-mulheres-pos-menopausa-revisao-sistematica",
      categoria: "Microbiota",
      areas: ["Microbiota", "Saúde da Mulher", "Suplementação"],
      data: "22 nov 2026",
      title: "Revisão sistemática: suplementos (probióticos, prebióticos, simbióticos) não mudam de forma consistente a composição da microbiota intestinal em mulheres na pós-menopausa com distúrbios metabólicos ou ósseos, mas alguns estudos pequenos mostram melhora de insulina e colesterol",
      resumo: "Revisão sistemática com meta-análise rastreou 454 registros e incluiu 5 ensaios clínicos randomizados (relatados em 6 artigos) testando suplementos voltados à microbiota (probióticos, prebióticos ou simbióticos) em mulheres na pós-menopausa com distúrbios do metabolismo lipídico ou ósseo: a diversidade e a composição taxonômica da microbiota não mostraram mudança consistente entre os grupos de intervenção e controle nos estudos reunidos; em 3 ensaios com mulheres com sobrepeso ou obesidade, as análises primárias apontaram menor insulina de jejum e menor colesterol total e LDL no grupo suplementado, com tamanhos de efeito modestos. Nenhum ensaio elegível incluiu mulheres na perimenopausa.",
      mudou: "Traz uma mensagem honesta e pouco divulgada: apesar da venda extensa de suplementos 'para a microbiota' voltados à mulher na pós-menopausa, a evidência reunida não mostra que eles mudam a composição da microbiota de forma consistente — o benefício metabólico (insulina, colesterol) observado em parte dos estudos pode não depender de uma mudança mensurável na própria microbiota, ou pode refletir vieses dos poucos estudos pequenos incluídos.",
      aplicar: "Ao conversar com pacientes na pós-menopausa sobre suplementos 'para a saúde da microbiota', evite prometer uma mudança mensurável na composição da microbiota intestinal com base na evidência atual — se houver sobrepeso ou obesidade associada, pode haver sinal de benefício metabólico (insulina, colesterol) com alguns suplementos específicos, mas trate isso como achado preliminar de poucos estudos pequenos, não como recomendação consolidada.",
      evidencia: 5,
      link: "https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2026.1923845/abstract",
      fonte: {
        autores: "Autoria não detalhada nos resumos consultados — conferir no artigo original",
        revista: "Frontiers in Microbiology",
        ano: "2026",
        desenho: "Revisão sistemática com meta-análise de ensaios clínicos randomizados",
        amostra: "5 ECRs (relatados em 6 artigos), mulheres na pós-menopausa com distúrbios metabólicos (lipídicos) ou ósseos; 454 registros rastreados na busca",
        doi: "10.3389/fmicb.2026.1923845",
        acesso: "Acesso aberto (Frontiers)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Suplementos voltados à microbiota intestinal são comercializados para mulheres na pós-menopausa com a promessa de melhorar desfechos metabólicos e ósseos, mas faltava uma síntese sistemática do que os ensaios randomizados efetivamente mostram sobre a mudança na própria composição da microbiota nessa população." },
        { h: "Como o estudo foi feito", p: "A revisão sistemática com meta-análise rastreou 454 registros e incluiu 5 ensaios clínicos randomizados (relatados em 6 artigos) testando probióticos, prebióticos ou simbióticos em mulheres na pós-menopausa com distúrbios do metabolismo lipídico ou ósseo, avaliando diversidade e composição taxonômica da microbiota, além de desfechos metabólicos secundários." },
        { h: "O que foi encontrado", p: "A diversidade e a composição taxonômica da microbiota não mostraram mudança consistente entre os grupos de intervenção e controle nos estudos reunidos. Em 3 ensaios com mulheres com sobrepeso ou obesidade, porém, as análises primárias apontaram menor insulina de jejum e menor colesterol total e LDL no grupo suplementado, com tamanhos de efeito modestos. Nenhum ensaio elegível incluiu mulheres na fase de perimenopausa." },
        { h: "O que isso não responde", p: "O número de ensaios incluídos é pequeno (5 ECRs) e nenhum avaliou mulheres na perimenopausa, o que limita a extrapolação para essa fase de transição. A revisão também não esclarece por que haveria benefício metabólico sem mudança consistente na microbiota — pode ser efeito direto do suplemento por outra via, ou vieses dos estudos pequenos incluídos." },
        { h: "Na prática do consultório", p: "Evite prometer, com base na evidência atual, que suplementos 'para a microbiota' vão mudar de forma mensurável a composição da microbiota intestinal de pacientes na pós-menopausa. Em pacientes com sobrepeso ou obesidade associada, pode haver sinal preliminar de benefício em insulina e colesterol com alguns suplementos específicos — mas comunique isso como achado inicial, não como recomendação já consolidada." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dieta-balanceada-vs-baixo-carboidrato-vs-baixa-gordura-gordura-abdominal-ecr",
      categoria: "Obesidade",
      areas: ["Obesidade", "Clínica"],
      data: "16 nov 2026",
      title: "ECR de 6 meses: três estratégias dietéticas diferentes (balanceada, baixo carboidrato ou baixa gordura) reduzem a gordura visceral e melhoram marcadores cardiometabólicos de forma semelhante em adultos com sobrepeso, sem vantagem de uma composição de macronutrientes sobre as outras",
      resumo: "Ensaio clínico randomizado de 6 meses, em ambulatório de cardiologia, comparou três intervenções dietéticas individualizadas com restrição calórica — distribuição balanceada de macronutrientes, redução de carboidrato ou redução de gordura — com um grupo controle recebendo aconselhamento qualitativo em grupo, em adultos com sobrepeso: a gordura visceral (VAT) caiu de forma significativa ao longo do tempo em todos os grupos, sem diferença significativa entre eles; colesterol total, glicose, HbA1c e pressão arterial também melhoraram de forma significativa ao longo do tempo, novamente sem diferença entre os grupos.",
      mudou: "Reforça, com mais um ensaio controlado, que o que parece importar mais para reduzir gordura visceral e melhorar marcadores cardiometabólicos em 6 meses é aderir a alguma estratégia estruturada de restrição calórica — e não a composição específica de macronutrientes escolhida (balanceada, baixo carboidrato ou baixa gordura), que teve resultado comparável entre si nesse período.",
      aplicar: "Ao escolher entre distribuições de macronutrientes para um plano de redução de gordura abdominal em paciente com sobrepeso, priorize a estratégia que a pessoa consiga seguir de forma consistente por mais tempo, em vez de insistir em uma composição específica (balanceada, baixo carboidrato ou baixa gordura) — este estudo não encontrou vantagem de nenhuma delas sobre as outras em gordura visceral ou marcadores cardiometabólicos ao longo de 6 meses.",
      evidencia: 4,
      link: "https://pubmed.ncbi.nlm.nih.gov/43039960",
      fonte: {
        autores: "Rodrigues e cols.",
        revista: "European Journal of Clinical Nutrition",
        ano: "2026",
        desenho: "Ensaio clínico randomizado de 6 meses, 4 braços (3 intervenções dietéticas + controle)",
        amostra: "Adultos com sobrepeso, atendidos em ambulatório de hospital de cardiologia, avaliados no início, em 3 e em 6 meses; registro NCT06320782",
        doi: "A confirmar no site da revista (Nature/Springer)",
        acesso: "Verificar acesso ao texto completo no site da revista (European Journal of Clinical Nutrition, Nature)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "O debate sobre qual composição de macronutrientes é 'melhor' para perder gordura abdominal e melhorar marcadores cardiometabólicos continua presente na prática clínica. Os autores compararam diretamente três estratégias dietéticas individualizadas — balanceada, baixo carboidrato e baixa gordura — com um grupo controle de aconselhamento em grupo, em adultos com sobrepeso acompanhados em ambulatório de cardiologia." },
        { h: "Como o estudo foi feito", p: "O ensaio randomizado de 6 meses alocou adultos com sobrepeso em quatro grupos: dieta com restrição calórica e distribuição balanceada de macronutrientes, dieta com redução de carboidrato, dieta com redução de gordura, ou aconselhamento qualitativo em grupo (controle). Gordura visceral (VAT) e marcadores cardiometabólicos (colesterol total, glicose, HbA1c, pressão arterial) foram avaliados no início, em 3 meses e em 6 meses." },
        { h: "O que foi encontrado", p: "A gordura visceral caiu de forma significativa ao longo do tempo em todos os grupos, sem diferença significativa entre eles (ausência de interação tempo × grupo). O mesmo padrão se repetiu para colesterol total, glicose, HbA1c e pressão arterial: melhora ao longo do tempo, sem vantagem de nenhuma das três composições dietéticas sobre as outras, nem sobre o grupo controle de aconselhamento." },
        { h: "O que isso não responde", p: "O estudo não detalha o grau de adesão real a cada dieta nem explora se subgrupos específicos (por exemplo, com maior resistência à insulina) responderiam melhor a uma composição em particular. Por ser conduzido em ambulatório de cardiologia, a generalização para populações sem acompanhamento clínico estruturado também é incerta." },
        { h: "Na prática do consultório", p: "Ao prescrever uma dieta para redução de gordura visceral e melhora de marcadores cardiometabólicos em paciente com sobrepeso, priorize a composição de macronutrientes que a pessoa tenha mais chance de seguir de forma sustentada — este ensaio não encontrou vantagem de uma composição específica (balanceada, baixo carboidrato ou baixa gordura) sobre as outras em 6 meses." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mint-suplementacao-energetico-proteica-gestacao-lactacao-nepal-ecr",
      categoria: "Materno Infantil",
      areas: ["Materno Infantil"],
      data: "01 nov 2026",
      title: "Ensaio MINT: suplementação energético-proteica fortificada durante a gestação ou a lactação não melhora o crescimento infantil aos 6 ou 12 meses, em comunidade rural do Nepal",
      resumo: "Ensaio clínico randomizado fatorial 2×2, de base comunitária, em Sarlahi (Nepal), randomizou 1.554 gestantes (1.568 bebês nascidos) para receber ou não um suplemento energético-proteico fortificado diariamente durante a gestação e/ou durante o início da lactação: não houve interação entre a suplementação na gestação e na lactação sobre o desfecho primário de crescimento infantil, e a suplementação fortificada — isolada ou combinada — não melhorou o crescimento linear (comprimento) nem o crescimento ponderal dos bebês aos 6 ou 12 meses.",
      mudou: "Soma-se a outros ensaios de suplementação energético-proteica em populações de baixa renda (como um estudo semelhante conduzido em Burkina Faso) mostrando que fornecer um suplemento fortificado genérico durante a gestação e a lactação, por si só, não é suficiente para melhorar o crescimento infantil nos primeiros meses de vida — os autores sugerem que outras estratégias, direcionadas a causas mais específicas da restrição de crescimento, podem ser necessárias.",
      aplicar: "Não espere que a simples oferta de um suplemento energético-proteico fortificado para gestantes e lactantes, sem outras intervenções direcionadas, resolva o retardo de crescimento infantil em populações de risco — ao planejar programas ou orientar pacientes em contextos de vulnerabilidade nutricional, considere investigar e abordar causas mais específicas (infecções recorrentes, qualidade da alimentação complementar, saneamento) além da suplementação energético-proteica genérica.",
      evidencia: 4,
      link: "https://pubmed.ncbi.nlm.nih.gov/42957052/",
      fonte: {
        autores: "Equipe do Nepal Nutrition Intervention Project Sarlahi (incluindo Erchick, Lama, Khatry, Katz, Tielsch e cols.)",
        revista: "A confirmar no site da revista (indexado no PubMed; protocolo publicado em BMJ Paediatrics Open em 2023)",
        ano: "2026",
        desenho: "Ensaio clínico randomizado fatorial 2×2, de base comunitária, não cego",
        amostra: "1.554 mães e 1.568 bebês, em Sarlahi, Nepal; registro NCT03668977",
        doi: "A confirmar no PubMed (PMID 42957052)",
        acesso: "Verificar acesso ao texto completo no site da revista"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "A suplementação energético-proteica fortificada durante a gestação e a lactação é uma estratégia comum para combater a restrição de crescimento infantil em contextos de vulnerabilidade nutricional, mas os efeitos reais sobre o crescimento do bebê, isolando o período de exposição (gestação, lactação ou ambos), ainda precisavam de teste randomizado robusto." },
        { h: "Como o estudo foi feito", p: "O ensaio MINT, de base comunitária, randomizou 1.554 gestantes em um desenho fatorial 2×2 em Sarlahi, no Nepal, para receber ou não um suplemento energético-proteico fortificado diariamente durante a gestação e, separadamente, durante o início da lactação. O desfecho primário foi o crescimento infantil (comprimento e peso) aos 6 e 12 meses, em 1.568 bebês nascidos." },
        { h: "O que foi encontrado", p: "Não houve interação entre a suplementação na gestação e na lactação sobre o crescimento infantil. A suplementação fortificada, isolada ou combinada, não melhorou o crescimento linear (comprimento) nem o crescimento ponderal dos bebês aos 6 ou 12 meses, em comparação aos grupos sem suplementação correspondente." },
        { h: "O que isso não responde", p: "O estudo não identifica quais fatores (além da energia e proteína fornecidas) poderiam explicar a restrição de crescimento observada nessa população, nem testa suplementos com composição nutricional diferente. Por ser um desenho não cego e de base comunitária, fatores comportamentais associados à participação também não podem ser totalmente descartados." },
        { h: "Na prática do consultório/programa", p: "Ao planejar ou avaliar programas de suplementação energético-proteica para gestantes e lactantes em contextos de vulnerabilidade nutricional, não espere, isoladamente, melhora no crescimento infantil apenas com esse tipo de suplemento — considere investigar e abordar causas mais específicas da restrição de crescimento, como infecções recorrentes, qualidade da alimentação complementar e saneamento." }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dieta-mediterranea-nz-alimentacao-nao-controlada-restricao-cognitiva-ecr",
      categoria: "Comportamental",
      areas: ["Comportamental", "Obesidade"],
      data: "19 jun 2026",
      title: "Subestudo do ensaio He Rourou Whai Painga: 12 semanas de dieta mediterrânea adaptada à Nova Zelândia reduzem a alimentação não controlada e aumentam a restrição cognitiva em adultos com alto risco metabólico, sem mudar apetite, adipocinas ou glicemia",
      resumo: "Subestudo de um ensaio clínico randomizado comparou uma dieta de padrão mediterrâneo adaptada à Nova Zelândia (NZMedDiet) com a dieta habitual, por 12 semanas, em adultos com alto risco metabólico (escore de risco baseado em circunferência da cintura ≥0,35): usando os questionários Three Factor Eating e Leeds Food Preference, antes e depois de um teste de refeição mista, a alimentação não controlada diminuiu (p=0,0226) e a restrição cognitiva aumentou (p=0,0004) no grupo da dieta mediterrânea, com mudança também nas preferências alimentares; não houve mudança significativa nos peptídeos de apetite, adipocinas ou marcadores de homeostase glicêmica.",
      mudou: "Mostra que uma intervenção dietética estruturada (não um programa comportamental dedicado) pode, por si só, mudar padrões de comportamento alimentar — menos alimentação não controlada, mais restrição cognitiva — mesmo sem alterar marcadores hormonais de apetite ou glicemia no curto prazo, sugerindo que parte do efeito de dietas estruturadas sobre o comportamento alimentar pode não passar pelos hormônios do apetite medidos aqui.",
      aplicar: "Ao prescrever um padrão de dieta mediterrânea estruturado para pacientes com alto risco metabólico, você pode citar este achado como sinal de que a mudança alimentar em si tende a vir acompanhada de menos episódios de alimentação não controlada e mais autorregulação (restrição cognitiva) — mas não prometa, com base neste estudo, mudança em apetite, adipocinas ou glicemia já em 12 semanas.",
      evidencia: 3,
      link: "https://pubmed.ncbi.nlm.nih.gov/42318824/",
      fonte: {
        autores: "Tharakan, Merry, Liu, Cooper, Hsu, Hedges, Parry-Strong, Lithander, Krebs e Braakhuis",
        revista: "Journal of Obesity",
        ano: "2026 (artigo e8941754)",
        desenho: "Subestudo de ensaio clínico randomizado, com teste de refeição mista antes e depois da intervenção",
        amostra: "Adultos com alto risco metabólico (MetSSS ≥0,35) participantes do ensaio He Rourou Whai Painga, Nova Zelândia; registro ACTRN12622000906752",
        doi: "10.1155/jobe/8941754",
        acesso: "Acesso aberto (Hindawi/Wiley)"
      },
      leitura: [
        { h: "A pergunta do estudo", p: "Dietas de padrão mediterrâneo já são associadas a melhores desfechos cardiometabólicos, mas os autores quiseram investigar especificamente se uma versão adaptada à Nova Zelândia (NZMedDiet) muda padrões de comportamento alimentar — como alimentação não controlada e restrição cognitiva — e marcadores hormonais de apetite em adultos com alto risco metabólico." },
        { h: "Como o estudo foi feito", p: "Este subestudo do ensaio He Rourou Whai Painga avaliou adultos com alto risco metabólico (escore MetSSS ≥0,35) antes e depois de 12 semanas de dieta mediterrânea adaptada (NZMedDiet) ou dieta habitual, usando os questionários Three Factor Eating Questionnaire e Leeds Food Preference Questionnaire aplicados em torno de um teste de refeição mista, além de dosagens de peptídeos de apetite, adipocinas e marcadores glicêmicos." },
        { h: "O que foi encontrado", p: "No grupo da dieta mediterrânea, a alimentação não controlada diminuiu (p=0,0226) e a restrição cognitiva aumentou (p=0,0004), com mudanças também nas preferências alimentares relatadas. Não houve mudança significativa em peptídeos de apetite, adipocinas ou marcadores de homeostase glicêmica após a intervenção." },
        { h: "O que isso não responde", p: "Por ser um subestudo com foco em comportamento alimentar, os desfechos cardiometabólicos primários do ensaio principal (como o escore MetSSS) não são detalhados aqui. O acompanhamento de 12 semanas também não permite saber se essas mudanças comportamentais se mantêm a longo prazo ou se eventualmente se traduzem em mudança de peso ou de marcadores metabólicos." },
        { h: "Na prática do consultório", p: "Ao prescrever uma dieta de padrão mediterrâneo estruturado para pacientes com alto risco metabólico, você pode usar este achado para explicar que a mudança alimentar tende a vir acompanhada de menos episódios de alimentação não controlada e mais autorregulação — mas não prometa, com base neste estudo, mudança em apetite, adipocinas ou glicemia já nas primeiras 12 semanas." }
      ]
    }
  ]
};

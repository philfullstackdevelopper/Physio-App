import type { LocalPage } from "./index";

// Pages en portugais.
export const pt: LocalPage[] = [
  {
    checked: "2026-12-25",
    hreflang: "pt-PT",
    slug: "software-exercicios-fisioterapia",
    country: "Portugal",
    code: "PT",
    metaTitle: "Software de exercícios de fisioterapia em casa",
    description:
      "Programas de exercícios em casa com vídeo, registo da dor e mensagens. O EasyPhysio é gratuito para o fisioterapeuta.",
    title: "Exercícios que o paciente faz em casa, acompanhados por si",
    answer:
      "O EasyPhysio é um software de exercícios em casa para fisioterapeutas. Prepara as sessões, e o paciente segue exercícios filmados, assinala o que fez, indica a dor e pode enviar-lhe mensagens. Para o fisioterapeuta é gratuito.",
    sections: [
      {
        heading: "O que faz",
        bullets: [
          "Atribui a cada paciente uma patologia, as sessões e os exercícios.",
          "Pode ajustar uma sessão para um só paciente sem alterar a sessão de base.",
          "O paciente segue os exercícios filmados e assinala o que fez.",
          "No fim indica se teve dor, quanta e em que exercício.",
          "Vê a adesão do paciente e responde às mensagens.",
          "Pode criar os seus exercícios e filmá-los com o telemóvel.",
        ],
      },
      {
        heading: "O que não faz",
        paragraphs: [
          "Não faz videochamadas, não gere agenda nem ficha clínica, não emite faturas, não trata participações de seguros ou subsistemas e não faz diagnósticos. Não é um dispositivo médico. Se procura um programa de gestão para a clínica, precisa de outra ferramenta.",
          "A biblioteca tem hoje cerca de 100 exercícios à escolha. Se precisa de milhares, este não é o produto certo.",
          "A aplicação está disponível em português, francês, inglês, alemão e neerlandês.",
        ],
      },
      {
        heading: "Quanto custa",
        table: {
          columns: ["Quem", "Quanto"],
          rows: [
            ["Fisioterapeuta", "Gratuito"],
            ["Paciente, durante a fase piloto", "Gratuito, sem cartão"],
            ["Paciente, depois", "Subscrição mensal em euros"],
          ],
        },
        paragraphs: [
          "Os pacientes não pagam nada até {pilot}. Depois, o acesso custa entre {low} € e {high} € por mês, conforme a fidelização escolhida, com um período experimental gratuito de {trial} dias na primeira subscrição.",
          "À parte, pode cobrar o seu programa: escolhe o preço, de 0 a 500 € por mês (o valor sugerido é {kine} €), cobrado apenas nos meses em que atualiza o programa do paciente. Com 0 €, o paciente não paga nada pela sua parte, mas o Código Deontológico não admite a prestação gratuita generalizada ou habitual (Regulamento n.º 457/2023, artigo 21.º): confirme com a Ordem antes de escolher 0 €. Os pagamentos passam pela Stripe, disponível para fisioterapeutas em Portugal.",
          "Antes de cobrar, leia os guias sobre [IVA e faturação](/pt/iva-fisioterapeuta-fatura) e [registo na ERS](/pt/registo-ers-fisioterapeuta).",
        ],
      },
      {
        heading: "Dados de saúde",
        paragraphs: [
          "Os dados de saúde dos pacientes são alojados em França, por um fornecedor com certificação HDS para o alojamento de dados de saúde. É uma certificação francesa: por si só, não demonstra o cumprimento das obrigações portuguesas.",
          "Ainda não publicamos um contrato de subcontratação de dados pronto a assinar. Antes de convidar um paciente real, escreva para contact@easyphysio.fr. Sobre as suas obrigações, leia o guia [RGPD e dados de saúde](/pt/rgpd-fisioterapeuta-dados-de-saude).",
        ],
      },
      {
        heading: "Para começar",
        paragraphs: [
          "Pode ver a [demonstração sem criar conta](/demo). Encontra os pormenores nas páginas [funcionalidades](/fonctionnalites) e [preços](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "É mesmo gratuito para o fisioterapeuta?",
        a: "Sim. Não há mensalidade para o fisioterapeuta nem limite de pacientes. Os pacientes não pagam até {pilot} e depois pagam o seu acesso mensal.",
      },
      {
        q: "Serve para fazer consultas por vídeo?",
        a: "Não. O EasyPhysio serve para programas de exercícios, acompanhamento e mensagens. Para videochamadas precisa de outra ferramenta.",
      },
      {
        q: "É um programa de gestão de clínica?",
        a: "Não. A agenda, a ficha clínica, as faturas e os seguros continuam no seu programa de gestão.",
      },
    ],
    sources: [{ label: "EasyPhysio: demonstração sem conta", url: "https://easyphysio.fr/demo" }],
  },
  {
    checked: "2026-12-25",
    slug: "fisioterapia-sem-prescricao-medica",
    country: "Portugal",
    metaTitle: "Fisioterapia sem prescrição médica: é possível?",
    description:
      "O que diz o Código Deontológico sobre o acesso direto ao fisioterapeuta e quando a ADSE continua a pedir prescrição médica.",
    title: "Posso fazer fisioterapia sem prescrição médica?",
    answer:
      "Sim. O Código Deontológico dos fisioterapeutas prevê que o fisioterapeuta receba pacientes por iniciativa destes, sem encaminhamento. Mas quem quer reembolso, por exemplo da ADSE em regime livre, continua a precisar de prescrição médica.",
    sections: [
      {
        heading: "O que muda conforme o pagamento",
        table: {
          columns: ["Situação", "Prescrição médica", "Fonte"],
          rows: [
            ["O paciente procura o fisioterapeuta por iniciativa própria", "Não é exigida para o atender", "Código Deontológico, Regulamento n.º 457/2023"],
            ["Reembolso ADSE em regime livre", "Necessária", "ADSE"],
            ["Seguro de saúde", "Depende da apólice: confirme com a seguradora", "Contrato de seguro"],
          ],
        },
      },
      {
        heading: "O que o fisioterapeuta deve fazer",
        bullets: [
          "Estar inscrito na Ordem dos Fisioterapeutas: o exercício da profissão depende da inscrição como membro efetivo.",
          "Encaminhar o paciente a tempo quando a situação sai da sua área de intervenção ou competência, como pede o Código Deontológico.",
          "Dizer ao paciente, antes de começar, se o reembolso que espera exige prescrição.",
        ],
      },
      {
        heading: "Regras da ADSE no regime livre",
        bullets: [
          "Cada prescrição vale no máximo para um mês de tratamento, com acompanhamento médico em intervalos não superiores a um mês.",
          "A ADSE comparticipa até 5 tratamentos diferentes por dia.",
          "Os tratamentos são registados um a um, com as respetivas datas.",
          "Antes de entregar os documentos ao paciente, confirme junto da ADSE o prazo para pedir o reembolso.",
        ],
      },
      {
        heading: "Na União Europeia",
        paragraphs: [
          "A Diretiva Delegada (UE) 2026/2055, de 15 de setembro de 2026, cria um quadro de formação comum para os fisioterapeutas. Os Estados-Membros têm até 26 de maio de 2028 para a transpor. É uma regra sobre reconhecimento de qualificações: não altera por si as condições de reembolso da ADSE ou dos seguros.",
        ],
      },
      {
        heading: "E os exercícios em casa?",
        paragraphs: [
          "Depois da avaliação, o programa de exercícios pode ser acompanhado numa aplicação. O [EasyPhysio](/pt/software-exercicios-fisioterapia) serve para isso: não avalia o paciente, não prescreve e não substitui a consulta. Se cobrar o programa, veja primeiro o [IVA e a fatura](/pt/iva-fisioterapeuta-fatura).",
        ],
      },
    ],
    faq: [
      {
        q: "No SNS posso ir diretamente ao fisioterapeuta?",
        a: "Não confirmámos numa fonte oficial um acesso direto generalizado no SNS. Pergunte no seu centro de saúde qual é o circuito.",
      },
      {
        q: "Sem prescrição, há reembolso?",
        a: "Pela ADSE em regime livre, não. Num seguro privado depende do contrato: confirme antes da primeira sessão.",
      },
    ],
    sources: [
      {
        label: "Diário da República: Regulamento n.º 457/2023, Código Deontológico dos Fisioterapeutas (consultado a 25/12/2026)",
        url: "https://diariodarepublica.pt/dr/detalhe/regulamento/457-2023-211911954",
      },
      {
        label: "Regulamento n.º 19/2023, inscrição na Ordem (texto consultado na vLex a 25/12/2026; parece alterado pelo Regulamento 734/2026, a confirmar)",
        url: "https://diariodarepublica.pt/dr/detalhe/regulamento/19-2023-205929072",
      },
      {
        label: "ADSE: 5 regras para o reembolso da fisioterapia (consultado a 25/12/2026)",
        url: "https://www.adse.pt/noticias/recomendacoes/fisioterapia-5-regras-essenciais-para-evitar-problemas-no-reembolso/",
      },
      {
        label: "EUR-Lex: Diretiva Delegada (UE) 2026/2055 (consultada a 25/12/2026)",
        url: "https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32026L2055",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "iva-fisioterapeuta-fatura",
    country: "Portugal",
    metaTitle: "Fisioterapeuta paga IVA? Isenção e menção na fatura",
    description:
      "Quando a fisioterapia está isenta pelo artigo 9.º do CIVA, quando não está, e o que escrever na fatura ou fatura-recibo.",
    title: "O fisioterapeuta cobra IVA?",
    answer:
      "Em regra, não: a fisioterapia com finalidade terapêutica, prestada por fisioterapeuta legalmente habilitado, está isenta de IVA pelo artigo 9.º, n.º 1, do Código do IVA. A fatura é emitida sem IVA, com a menção «IVA - Isento art.º 9.º».",
    sections: [
      {
        heading: "Isento ou não",
        table: {
          columns: ["Serviço", "IVA", "Fonte"],
          rows: [
            ["Fisioterapia para prevenir, diagnosticar ou tratar um problema de saúde, por profissional habilitado", "Isento (art. 9.º)", "Ofício-circulado n.º 25073"],
            ["Serviço em ginásio ou instalação desportiva para melhorar o desempenho físico, ligado à atividade desportiva ou incluído numa mensalidade de bem-estar", "Não isento", "Ofício-circulado n.º 25073, ponto 14"],
            ["Serviço sem finalidade terapêutica", "Não isento pelo art. 9.º", "Ofício-circulado n.º 25073"],
          ],
        },
        paragraphs: [
          "O ofício-circulado de 17 de junho de 2025 indica a fisioterapia entre as profissões paramédicas. A isenção exige as duas condições: habilitação legal e finalidade terapêutica. O local e a forma jurídica não mudam a resposta.",
          "Fora da isenção do artigo 9.º, pode ainda aplicar-se o regime especial de isenção do artigo 53.º para pequenos volumes de negócios. A menção na fatura é então diferente: «IVA – regime de isenção».",
        ],
      },
      {
        heading: "Que documento emitir",
        bullets: [
          "Fatura-recibo quando a data do serviço coincide com a do pagamento.",
          "Fatura, e depois recibo, quando as datas não coincidem.",
          "Em regra, a fatura é emitida até ao 5.º dia útil seguinte ao serviço. Se houver pagamento antes, emite-se na data do pagamento.",
          "Na comunicação à e-Fatura, o código do motivo de isenção do artigo 9.º é o M07.",
          "Os serviços isentos devem ser faturados de forma individualizada, separados do que é tributado.",
        ],
      },
      {
        heading: "Programas de exercícios à distância",
        paragraphs: [
          "O ofício não trata especificamente dos programas de exercícios à distância pagos por mês. Se cobrar um, confirme o enquadramento com o seu contabilista ou peça uma informação vinculativa à Autoridade Tributária.",
          "No [EasyPhysio](/pt/software-exercicios-fisioterapia), o acesso à aplicação e o seu programa são dois pagamentos separados. A nota de honorários que a aplicação gera segue regras francesas: não é uma fatura portuguesa. Emita a sua fatura no Portal das Finanças ou num programa de faturação.",
        ],
      },
    ],
    faq: [
      {
        q: "O que escrevo na fatura isenta?",
        a: "«IVA - Isento art.º 9.º», sem liquidar imposto.",
      },
      {
        q: "Um fisioterapeuta num ginásio está sempre isento?",
        a: "Não. Se o serviço serve para melhorar o desempenho físico e está ligado à atividade desportiva ou incluído numa mensalidade, a Autoridade Tributária considera-o tributado.",
      },
    ],
    sources: [
      {
        label: "Portal das Finanças: Código do IVA, artigo 9.º (consultado a 25/12/2026)",
        url: "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva9.aspx",
      },
      {
        label: "Autoridade Tributária: Ofício-circulado n.º 25073, de 17/06/2025 (consultado a 25/12/2026)",
        url: "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio_circulado_25073_2025.pdf",
      },
      {
        label: "Portal das Finanças: fatura e recibo (consultado a 25/12/2026)",
        url: "https://info.portaldasfinancas.gov.pt/pt/apoio_ao_contribuinte/Cidadaos/Atividade_profissional/Fatura_e_recibo/Paginas/default.aspx",
      },
      {
        label: "Portal das Finanças: tabela de códigos de motivo de isenção (consultada a 25/12/2026)",
        url: "https://info.portaldasfinancas.gov.pt/pt/apoio_ao_contribuinte/Negocios/Faturacao/Regras_mecanismos_comunicacao/e_Fatura/e_Fatura_Comunicacao_elementos_docs_faturacao_2022_seguintes/Documents/Tabela_Codigos_Motivo_Isencao.pdf",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "registo-ers-fisioterapeuta",
    country: "Portugal",
    metaTitle: "Registo na ERS para fisioterapeutas: quem e quanto",
    description:
      "Quem tem de se registar na ERS antes de atender, incluindo domicílios e telemedicina, e quanto custa a taxa de registo.",
    title: "Um fisioterapeuta tem de se registar na ERS?",
    answer:
      "Sim, se for o responsável pela prestação de cuidados, por exemplo se emitir faturas próprias aos utentes ou tiver acordos ou convenções. O registo é feito antes de começar a atender, também para domicílios e cuidados à distância.",
    sections: [
      {
        heading: "Quem e o quê",
        bullets: [
          "O manual da ERS descreve um registo obrigatório, que é condição para abrir e funcionar em Portugal continental.",
          "A obrigação recai sobre quem se apresenta como responsável: emite faturas ou recibos próprios aos utentes ou celebra acordos.",
          "Desde o Decreto-Lei n.º 126/2014, também se registam as unidades móveis, incluindo cuidados no domicílio, e as unidades de telemedicina, ou seja, cuidados prestados à distância por comunicação eletrónica.",
          "Os profissionais só podem ser registados com cédula profissional.",
          "A data de início da atividade não pode ser posterior à primeira fatura emitida a um utente.",
          "Não se registar é uma contraordenação punível com coima. O registo faz-se online.",
        ],
      },
      {
        heading: "Quanto custa",
        table: {
          columns: ["Encargo", "Valor geral", "Fisioterapeuta liberal sem colaboradores, em estabelecimento próprio e a tempo parcial"],
          rows: [
            ["Taxa de registo (uma vez)", "900 € + 25 € por profissional, entre 1 000 € e 50 000 €", "200 €"],
            ["Contribuição regulatória (anual)", "450 € + 12,50 € por profissional em média, entre 500 € e 25 000 €", "25 €"],
          ],
        },
        paragraphs: [
          "Os valores vêm da Portaria n.º 150/2015. A taxa de registo é única, qualquer que seja o número de estabelecimentos. A redução exige as três condições em conjunto.",
          "Para um fisioterapeuta sozinho que não cumpra essas condições, aplica-se o mínimo: 1 000 € de registo e 500 € por ano.",
        ],
      },
      {
        heading: "Programas de exercícios à distância",
        paragraphs: [
          "Se acompanha pacientes à distância e cobra por isso em nome próprio, coloque à ERS, por escrito, a questão do registo de telemedicina antes de começar. Não encontrámos um texto que trate especificamente dos programas de exercícios por aplicação.",
          "O [EasyPhysio](/pt/software-exercicios-fisioterapia) é apenas a ferramenta: o registo e as obrigações de prestador de cuidados são seus. Se anunciar os seus serviços, veja as regras de [publicidade em saúde](/pt/publicidade-saude-fisioterapeuta).",
        ],
      },
    ],
    faq: [
      {
        q: "Trabalho a recibos verdes para uma clínica. Tenho de me registar?",
        a: "Depende de quem se apresenta como responsável perante o utente. Se as faturas aos utentes são da clínica, o responsável é a clínica; se emite faturas em nome próprio aos utentes, a obrigação é sua. Em caso de dúvida, pergunte à ERS.",
      },
      {
        q: "Só faço domicílios. Também me registo?",
        a: "Sim. Os cuidados no domicílio contam como unidade móvel. O registo pede a área de intervenção (distrito, concelho, freguesia), a declaração de responsabilidade técnica e o horário.",
      },
    ],
    sources: [
      {
        label: "ERS: Manual do Procedimento de Registo 2025 (consultado a 25/12/2026)",
        url: "https://www.ers.pt/media/2kskt534/manual-do-procedimento-de-registo-2025.pdf",
      },
      {
        label: "Diário da República: Portaria n.º 150/2015, de 26 de maio (valores conferidos no manual da ERS a 25/12/2026)",
        url: "https://diariodarepublica.pt/dr/detalhe/portaria/150-2015-67289945",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "rgpd-fisioterapeuta-dados-de-saude",
    country: "Portugal",
    metaTitle: "RGPD na fisioterapia: dados de saúde dos pacientes",
    description:
      "Consentimento, sigilo, acessos e contrato com o fornecedor de software: o que dizem a CNPD, o RGPD e a Lei n.º 58/2019.",
    title: "RGPD: como tratar os dados de saúde dos seus pacientes",
    answer:
      "Para prestar cuidados, o tratamento de dados de saúde não depende, na grande maioria dos casos, do consentimento do paciente: assenta na lei ou no contrato, com dever de sigilo. O consentimento pedido para outros fins, como marketing, tem de ser separado.",
    sections: [
      {
        heading: "O que precisa de ter",
        table: {
          columns: ["Obrigação", "Onde está"],
          rows: [
            ["Fundamento para tratar dados de saúde na prestação de cuidados, por quem está sujeito a sigilo", "RGPD, art. 9.º, n.º 2, al. h), e n.º 3"],
            ["Informação ao paciente sobre o que se faz com os dados", "RGPD, art. 13.º"],
            ["Contrato com cada fornecedor que trata dados por sua conta", "RGPD, art. 28.º"],
            ["Registo das atividades de tratamento", "RGPD, art. 30.º"],
            ["Notificação à CNPD de violações de dados que impliquem riscos", "RGPD, art. 33.º"],
          ],
        },
      },
      {
        heading: "O que acrescenta a lei portuguesa",
        paragraphs: ["O artigo 29.º da Lei n.º 58/2019 trata do acesso a dados de saúde e genéticos:"],
        bullets: [
          "O acesso faz-se segundo o princípio da necessidade de conhecer a informação.",
          "Nos cuidados de saúde, o tratamento cabe a um profissional obrigado a sigilo ou a outra pessoa sujeita a confidencialidade, com segurança adequada.",
          "O acesso é exclusivamente eletrónico, salvo impossibilidade técnica ou indicação expressa em contrário do titular.",
          "O pessoal e os prestadores de serviços do responsável pelo tratamento ficam obrigados a sigilo.",
          "O titular dos dados deve ser notificado de qualquer acesso aos seus dados, cabendo ao responsável assegurar o mecanismo de rastreabilidade e notificação.",
        ],
      },
      {
        heading: "Antes de usar uma aplicação",
        paragraphs: [
          "Pergunte ao fornecedor onde ficam os dados, quem lhes acede, que contrato de subcontratação assina e como regista os acessos. Verifique também como o paciente exporta ou apaga os dados.",
          "No [EasyPhysio](/pt/software-exercicios-fisioterapia), os dados de saúde são alojados em França por um fornecedor com certificação HDS, que é uma certificação francesa. O paciente pode exportar os seus dados e apagar a conta. Ainda não publicamos um contrato de subcontratação pronto nem afirmamos cumprir o artigo 29.º: escreva para contact@easyphysio.fr antes de convidar um paciente real.",
        ],
      },
    ],
    faq: [
      {
        q: "Preciso de um consentimento assinado para tratar o paciente?",
        a: "Para os dados necessários aos cuidados, na grande maioria dos casos não, segundo a CNPD. Continua a ter de informar o paciente. O consentimento clínico para o tratamento em si é outra questão.",
      },
      {
        q: "Posso enviar novidades por e-mail aos pacientes?",
        a: "É uma finalidade diferente dos cuidados. Quando assenta no consentimento, este tem de ser específico, livre e tão fácil de retirar como de dar.",
      },
    ],
    sources: [
      {
        label: "CNPD: consentimento (consultado a 25/12/2026)",
        url: "https://www.cnpd.pt/organizacoes/areas-tematicas/consentimento/",
      },
      {
        label: "Diário da República: Lei n.º 58/2019, de 8 de agosto (consultada a 25/12/2026)",
        url: "https://files.diariodarepublica.pt/1s/2019/08/15100/0000300040.pdf",
      },
      {
        label: "EUR-Lex: Regulamento (UE) 2016/679, RGPD (consultado a 25/12/2026)",
        url: "https://eur-lex.europa.eu/legal-content/PT/TXT/HTML/?uri=CELEX:32016R0679",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "publicidade-saude-fisioterapeuta",
    country: "Portugal",
    metaTitle: "Publicidade em saúde: regras para fisioterapeutas",
    description:
      "O que a ERS exige em anúncios, sites e redes sociais: identificação, preços, ofertas «grátis» e tamanho mínimo de letra.",
    title: "Publicidade de fisioterapia: o que a ERS exige",
    answer:
      "Qualquer publicidade em saúde tem de identificar quem presta o serviço, com o nome ou a firma e o NIF. Para quem está registado, o número de registo na ERS pode substituir o NIF. As regras estão no Decreto-Lei n.º 238/2015 e no Regulamento da ERS n.º 1058/2016, e valem também para sites e redes sociais.",
    sections: [
      {
        heading: "O que tem de aparecer",
        table: {
          columns: ["Caso", "Tem de indicar"],
          rows: [
            ["Qualquer anúncio", "Nome ou firma e NIF (ou o número de registo na ERS)"],
            ["Refere um profissional de saúde", "Número de cédula, entidade que a emitiu e qualificações"],
            ["Mostra preços", "Os atos incluídos e o preço total em euros, com impostos"],
            ["Diz «grátis», «sem encargos», «com desconto» ou «promoção»", "Que atos ou serviços estão abrangidos"],
            ["É uma campanha por tempo limitado", "As datas"],
            ["Faz uma afirmação técnica ou científica", "A fonte"],
          ],
        },
        paragraphs: [
          "O anúncio deve ter sempre um contacto para esclarecimentos e ser em português; outra língua só quando se dirige a estrangeiros. Os atos que dependem de avaliação, diagnóstico ou prescrição prévia têm de o dizer expressamente. Havendo licença de funcionamento, indica-se também o respetivo número.",
        ],
      },
      {
        heading: "Onde se aplica",
        bullets: [
          "Em qualquer suporte: site, redes sociais, boletins, cartões de visita, SMS, cartazes.",
          "As regras abrangem quem beneficia da publicidade e quem participa na sua conceção ou difusão.",
          "Letra mínima de 9 pontos em texto escrito, internet e e-mail, e de 30 pontos em cartazes no interior.",
          "As infrações são punidas nos termos do artigo 8.º do Decreto-Lei n.º 238/2015.",
        ],
      },
      {
        heading: "Ao propor exercícios em casa",
        paragraphs: [
          "Se anuncia um acompanhamento à distância, aplique as mesmas regras: quem é, o que está incluído, o preço total e, se disser «grátis», o que é grátis e até quando. Antes, confirme o [registo na ERS](/pt/registo-ers-fisioterapeuta).",
          "No [EasyPhysio](/pt/software-exercicios-fisioterapia), o software é gratuito para si, mas isso não torna o seu serviço gratuito para o paciente. Não o anuncie assim sem dizer exatamente o que o paciente paga.",
        ],
      },
    ],
    faq: [
      {
        q: "Uma publicação no Instagram conta como publicidade?",
        a: "Se divulga os seus serviços de saúde, as regras aplicam-se a qualquer suporte, redes sociais incluídas.",
      },
      {
        q: "Basta o número de registo na ERS em vez do NIF?",
        a: "Sim. Quando a entidade está registada, o número de registo da entidade ou do estabelecimento pode substituir o NIF.",
      },
    ],
    sources: [
      {
        label: "ERS: perguntas frequentes sobre publicidade em saúde (consultadas a 25/12/2026)",
        url: "https://www.ers.pt/pt/prestadores/perguntas-frequentes/faqs/perguntas-frequentes-sobre-publicidade-em-saude/",
      },
      {
        label: "ERS: manual de boas práticas de publicidade em saúde (consultado a 25/12/2026)",
        url: "https://www.ers.pt/media/e50by3ag/manual-boas-praticas-publicidade-saude.pdf",
      },
      {
        label: "Regulamento ERS n.º 1058/2016, cópia publicada pela Ordem dos Médicos Dentistas (consultada a 25/12/2026)",
        url: "https://www.omd.pt/content/uploads/2017/12/regulamento-ers-1058-2016.pdf",
      },
    ],
  },
];

import { useState, useRef } from 'react';
import {
  Monitor, Code, Database, Layers, GraduationCap, Briefcase, Star, Menu, X, Quote, Calendar, ArrowRight,
  Workflow, Bot, ServerCog, ShieldCheck, ScanText, Boxes, Network, FileSpreadsheet, MessageSquare, QrCode, Landmark, Clock,
  type LucideIcon,
} from 'lucide-react';

// Imagens dos projetos: GIFs antigos em gif/ e prints novos em prints/ (png, jpg, webp ou gif).
// O nome do arquivo (sem extensão) é a chave usada em `image` de cada projeto.
const imageModules = import.meta.glob<{ default: string }>(
  ['../gif/*.gif', '../prints/*.{png,jpg,jpeg,webp,gif}'],
  { eager: true }
);
const images: Record<string, string> = Object.fromEntries(
  Object.entries(imageModules).map(([path, mod]) => [path.replace(/^.*\/(.+)\.\w+$/, '$1'), mod.default])
);

const formacaoAcademica = [
  { title: 'Sistemas de Informação', details: 'FACNET Anhanguera - Graduação', dates: '2019 - 2022' },
];

type Experiencia = { title: string; details: string; dates: string; description?: string };

const experiencias: Experiencia[] = [
  {
    title: 'Analista de RPA',
    details: 'Brasília Segurança S/A - Brasília - Presencial',
    dates: 'Jun de 2026 - atualmente',
    description:
      'Automações e integrações corporativas com Python, PowerShell e SQL Server, conectando o ERP TOTVS RM a sistemas internos e externos (SOAP, REST, OAuth, mTLS).',
  },
  { title: 'Analista de Suporte & Desenvolvimento', details: 'NeuroSaber - Londrina - Remoto', dates: 'Mar de 2025 - Fev de 2026' },
  { title: 'Auxiliar de TI', details: 'Aser Security - Remoto', dates: 'Mar de 2023 - Mar de 2025' },
  { title: 'Service Desk', details: 'DATAPREV - Remoto', dates: 'Jun de 2021 - Dez de 2022' },
  { title: 'Estagiário de Desenvolvimento Web', details: 'Universidade de Brasília - Remoto', dates: 'Set de 2021 - Dez de 2022' },
  { title: 'Estagiário de Desenvolvimento Front-End', details: 'Banco do Brasil - Brasília', dates: 'Nov de 2019 - Mar de 2020' },
  { title: 'Estagiário de T.I', details: 'Clínica OrthoLife - Brasília', dates: 'Set de 2019 - Nov de 2019' },
];

type Categoria = 'integracao' | 'ia' | 'web';

type Projeto = {
  title: string;
  category: Categoria;
  /** chave do arquivo em gif/ ou prints/ (sem extensão) */
  image?: string;
  /** ícone usado na capa enquanto não houver print */
  icon: LucideIcon;
  stack: string[];
  description: string;
  github?: string;
  demo?: string;
  destaque?: boolean;
};

const categorias: { id: 'all' | Categoria; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'integracao', label: 'Integrações & RPA' },
  { id: 'ia', label: 'IA & Dados' },
  { id: 'web', label: 'Web & Mobile' },
];

const projects: Projeto[] = [
  {
    title: 'SoftExpert × TOTVS RM',
    category: 'integracao',
    image: 'softexpert-rm',
    icon: Workflow,
    stack: ['Python', 'SOAP/WSDL', 'REST', 'SQL Server'],
    description:
      'Automação de compras: cria fornecedores e Ordens de Compra no RM a partir de aprovações na SoftExpert, via WebServices oficiais (wsDataServer/wsProcess). Controle de duplicidade, baixa e cancelamento de títulos a pagar.',
    github: 'https://github.com/thiagomms/integracao-soft-rm',
    destaque: true,
  },
  {
    title: 'Almoxarifado de Uniformes',
    category: 'web',
    image: 'almoxarifado',
    icon: Boxes,
    stack: ['FastAPI', 'SQL Server', 'TOTVS RM', 'PDF'],
    description:
      'Sistema web que substituiu controles em papel: solicitações, aprovação conforme saldo do RM em tempo real, assinatura pelo celular e recibo PDF (NR-06) por e-mail. Em produção, com auditoria e acesso por alçada.',
    destaque: true,
  },
  {
    title: 'DocAI – OCR e Visão Computacional',
    category: 'ia',
    image: 'docai',
    icon: ScanText,
    stack: ['Python', 'OpenCV', 'Tesseract', 'API'],
    description:
      'Serviço local que corrige imagens, classifica 23 tipos de documentos e extrai os dados. Integrado ao Portal Uniformes, com API por chave e HTTPS, mantendo o CPF no ambiente local (LGPD).',
    github: 'https://github.com/thiagomms/organizador-termos-ocr',
    destaque: true,
  },
  {
    title: 'Gestão de Acessos (AD)',
    category: 'integracao',
    image: 'gestao-acessos-ad',
    icon: ShieldCheck,
    stack: ['PowerShell', 'Windows Forms', 'Active Directory'],
    description:
      'Portal para criação de usuários, reset de senhas e permissões, com fila de solicitações, auditoria e delegação segura, sem precisar de Domain Admin.',
    github: 'https://github.com/thiagomms/RPA-Active-Directory',
    destaque: true,
  },
  {
    title: 'TOTVS RM × Ahgora PontoWeb',
    category: 'integracao',
    image: 'rm-ahgora',
    icon: Clock,
    stack: ['Python', 'TOTVS RM', 'REST'],
    description: 'Integração via API para cadastro de colaboradores, troca de localização e abonos de troca de plantão.',
    github: 'https://github.com/thiagomms/api-totvs-rm',
  },
  {
    title: 'Assistente RH (RAG)',
    category: 'ia',
    image: 'assistente-rh',
    icon: Bot,
    stack: ['Python', 'LLM', 'RAG'],
    description:
      'Chatbot que analisa currículos com IA: o RH pergunta "quem tem mais experiência em logística?" e recebe a resposta sem ler cada PDF.',
    github: 'https://github.com/thiagomms/Assistente-RH',
  },
  {
    title: 'LLM Fatura',
    category: 'ia',
    image: 'llm-fatura',
    icon: FileSpreadsheet,
    stack: ['NestJS', 'LLM', 'PostgreSQL'],
    description: 'API REST que lê faturas de energia em PDF com LLM, grava em PostgreSQL e expõe consultas e dashboard.',
    github: 'https://github.com/thiagomms/LLM-TEST-FATURA',
  },
  {
    title: 'Integração Santander (Sandbox)',
    category: 'integracao',
    image: 'santander',
    icon: Landmark,
    stack: ['JavaScript', 'OAuth', 'mTLS'],
    description: 'Painel de extratos bancários consumindo a API Santander em ambiente sandbox.',
    github: 'https://github.com/thiagomms/integracao-sandbox-santander',
  },
  {
    title: 'Bot n8n Facebook',
    category: 'ia',
    image: 'bot-n8n',
    icon: MessageSquare,
    stack: ['n8n', 'IA', 'Webhooks'],
    description: 'Fluxo n8n que responde comentários do Facebook com IA, com a lógica do fluxo documentada.',
    github: 'https://github.com/thiagomms/BOT-N8N-Facebook',
  },
  {
    title: 'QR Code Obra',
    category: 'web',
    image: 'qrcode-obra',
    icon: QrCode,
    stack: ['Python', 'Flask'],
    description: 'Consulta de dados de colaboradores pelo QR Code fixado no capacete. Brasília Segurança & Artec Construtora.',
    github: 'https://github.com/thiagomms/QRcode-obra',
  },
  {
    title: 'E-Commerce React',
    category: 'web',
    image: 'ecomerce-gif',
    icon: Layers,
    stack: ['React', 'Fake Store API'],
    description: 'Projeto de e-commerce com React.js e API Fake Store.',
    github: 'https://github.com/thiagomms/ecommerce-react',
    demo: 'https://ecommerce-thiagomms-demo.netlify.app/',
  },
  {
    title: 'FullStack CRUD',
    category: 'web',
    image: 'fullstack-crud-gif2',
    icon: Database,
    stack: ['Node.js', 'React', 'MySQL'],
    description: 'CRUD full stack com Node, React.js e MySQL.',
    github: 'https://github.com/thiagomms/crud-FullStack-react',
  },
  {
    title: 'Controle Financeiro',
    category: 'web',
    image: 'controle-financeiro-gif3',
    icon: Layers,
    stack: ['React'],
    description: 'Controle financeiro com totais e módulos de inclusão, exclusão e leitura.',
    github: 'https://github.com/thiagomms/controle-financeiro',
  },
  {
    title: 'Vue Burger',
    category: 'web',
    image: 'vue-burguer',
    icon: Layers,
    stack: ['Vue.js', 'Node.js'],
    description: 'Montagem de pedidos de hambúrguer com Vue.js e Node.js.',
    github: 'https://github.com/thiagomms/projeto-burger',
  },
  {
    title: 'PagConta – Calculadora Android',
    category: 'web',
    image: 'gif7',
    icon: Monitor,
    stack: ['Android Studio', 'Java'],
    description: 'App Android que calcula o valor da conta, o troco e a taxa de serviço. Feito em Java no Android Studio.',
    github: 'https://github.com/thiagomms/auladevmobile',
  },
];

const skillGroups: { title: string; icon: LucideIcon; color: string; items: string[] }[] = [
  { title: 'Linguagens & Back-end', icon: Code, color: 'text-cyan-400', items: ['Python', 'FastAPI', 'PowerShell', 'T-SQL', 'Node.js', 'TypeScript', 'React'] },
  { title: 'Integrações', icon: Network, color: 'text-sky-400', items: ['TOTVS RM', 'SOAP / XML / WSDL', 'REST', 'OAuth', 'mTLS', 'Webhooks', 'Postman'] },
  { title: 'Automação & IA', icon: Bot, color: 'text-emerald-400', items: ['RPA', 'n8n', 'RAG', 'LLM', 'OpenCV', 'Tesseract OCR'] },
  { title: 'Dados', icon: Database, color: 'text-pink-400', items: ['SQL Server', 'MySQL', 'PostgreSQL', 'Supabase', 'Power BI'] },
  { title: 'Infraestrutura', icon: ServerCog, color: 'text-amber-400', items: ['Active Directory', 'Windows Server', 'Linux', 'VM / RDP', 'Git'] },
];

function ProjectCard({ project }: { project: Projeto }) {
  const src = project.image ? images[project.image] : undefined;
  const isGif = !!src && /\.gif(\?|$)/i.test(src);
  const [hovered, setHovered] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const Icon = project.icon;

  // GIF: mostra o primeiro frame parado e só anima no hover
  const drawFirstFrame = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    setPreviewReady(true);
  };

  return (
    <div
      className="group relative flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-800 border border-gray-700 hover:border-gray-600 transition-all duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden relative bg-gray-700/80">
        {src && isGif && (
          <>
            <img src={src} alt="" className="hidden" onLoad={(e) => drawFirstFrame(e.currentTarget)} />
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 w-full h-full object-cover ${previewReady && !hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
            {!previewReady && !hovered && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm">Carregando preview…</div>
            )}
            {hovered && (
              <img
                src={src}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                decoding="async"
              />
            )}
          </>
        )}
        {src && !isGif && (
          <img
            src={src}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover object-left-top group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
        )}
        {!src && (
          // Capa provisória até o print ser adicionado em prints/
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-gray-800 via-gray-900 to-sky-950 p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-sky-400/10 border border-sky-400/30 flex items-center justify-center">
              <Icon className="w-8 h-8 text-sky-400" />
            </div>
            <span className="text-gray-300 text-sm font-medium">{project.stack.join(' · ')}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        {project.destaque && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-sky-500/90 text-white text-xs font-semibold">Projeto corporativo</span>
        )}
      </div>
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <h3 className="text-white font-bold text-base sm:text-lg mb-1">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.map((s) => (
            <span key={s} className="px-2 py-0.5 rounded bg-gray-700/70 text-gray-300 text-xs">{s}</span>
          ))}
        </div>
        {(project.github || project.demo) && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 text-sm font-medium transition-colors"
              >
                GitHub
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 text-sm font-medium transition-colors"
              >
                Demo
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<'all' | Categoria>('all');
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timelineTab, setTimelineTab] = useState<'formacao' | 'experiencias'>('experiencias');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: Network,
      title: 'Integração de Sistemas',
      description: 'Conecto o ERP TOTVS RM a outras plataformas pelos WebServices oficiais (SOAP e REST), com OAuth, mTLS e controle de duplicidade, sem gravar direto no banco.',
      color: 'from-cyan-400 to-blue-400'
    },
    {
      icon: Workflow,
      title: 'Automação & RPA',
      description: 'Transformo processos manuais em fluxos automatizados e rastreáveis com Python, PowerShell e n8n.',
      color: 'from-green-400 to-emerald-400'
    },
    {
      icon: Monitor,
      title: 'Aplicações Internas',
      description: 'Sistemas web com FastAPI e SQL Server que tiram processos do papel: aprovação por alçada, assinatura digital, auditoria e PDFs automáticos.',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      icon: Bot,
      title: 'IA Aplicada',
      description: 'RAG para consultas à base de conhecimento, OCR e visão computacional para classificar documentos e extrair dados, respeitando a LGPD.',
      color: 'from-pink-400 to-rose-400'
    }
  ];

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab);

  const testimonials = [
    {
      name: 'Thiago Reis',
      role: 'Líder - Supervisor de trabalho',
      image: '/depoiments/thiago%20reis.jpg',
      linkedin: 'https://www.linkedin.com/in/thiagoafrika',
      rating: 5,
      text: 'O Thiago Mateus foi um dos profissionais mais completos com quem já tive a oportunidade de trabalhar. Sempre buscou soluções inovadoras para otimizar as demandas e SLAs do dia a dia, demonstrando proatividade e pensamento estratégico. Tive o enorme prazer de liderá-lo e pude perceber o quanto ele é o tipo de profissional que toda equipe de TI precisa: comprometido, prestativo, gentil e altamente comunicativo. Foi realmente uma honra trabalhar com ele.'
    },
    {
      name: 'Lucas Rodrigues',
      role: 'Coordenador NOC - Supervisor de trabalho',
      image: '/depoiments/lucas.jfif',
      linkedin: 'https://www.linkedin.com/in/lucas-rodrigues-lins',
      rating: 5,
      text: 'Um excelente profissional, possuí alto desempenho e uma alta gama de aprendizagem, um trabalhador bem versátil e que se encaixa em qualquer ambiente de trabalho, possuí um excelente domínio na área de MySQL, React, PHP, Angular e VUE.js. Posso afirmar que possuí uma ótima compreensão em inglês e um bom domínio nas atividades em que são passadas diariamente e entrega as atividades finalizadas bem antes do prazo estipulado.Trabalhei anos com este cara, ele sabe se virar quer onde esteja, ele sempre dá um jeito de resolver qualquer âmbito diante a seu favor.'
    },
    {
      name: 'Erick Adriano',
      role: 'Analista de Redes',
      image: '/depoiments/erick.jfif',
      rating: 4,
      text: 'Trabalhei pouco tempo com este rapaz, mas o pouco que eu sei dele, em qualquer maré que ele entra, ele consegue sair dela. Tenho uma boa impressão, realizou serviços com toda a qualidade possível e atenção e suporte 24 horas por dia.'
    },
    {
      name: 'JP Du',
      role: 'Colega de trabalho',
      image: '/depoiments/jp%20du.jfif',
      rating: 5,
      text: 'Excelente profissional, sempre entrega projetos no prazo e com qualidade excepcional. Sua capacidade de resolver problemas complexos é impressionante.'
    },
    {
      name: 'Du',
      role: 'Colega de trabalho',
      image: '/depoiments/du.jfif',
      rating: 5,
      text: 'Um desenvolvedor full-stack completo. Domina tanto frontend quanto backend com maestria. Recomendo fortemente para qualquer projeto desafiador.'
    }    
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-md z-50 border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold text-white">Thiago Mateus</h1>

            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              {['Home', 'Sobre', 'Resumo', 'Portfolio', 'Serviços', 'Depoimentos', 'Contatos'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section.toLowerCase())}
                  className={`transition-colors text-sm lg:text-base ${
                    activeSection === section.toLowerCase()
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-700/50">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Sobre', 'Resumo', 'Portfolio', 'Serviços', 'Depoimentos', 'Contatos'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section.toLowerCase())}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeSection === section.toLowerCase()
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-[85vh] flex items-center justify-center pt-24 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8 order-2 md:order-1">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                Thiago Mateus | <span className="block sm:inline">Developer</span>
              </h2>
              <p className="text-gray-300 text-base sm:text-lg mb-4">
                Analista de TI e desenvolvedor. Integro sistemas corporativos, automatizo processos e construo aplicações internas com Python, SQL Server e IA.
              </p>
              <div className="space-y-2 text-sm sm:text-base text-gray-300">
                <p><span className="text-gray-500">●</span> <span className="font-medium">Cidade:</span> Brasília, DF</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => scrollToSection('contatos')}
                className="px-6 sm:px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
              >
                Contatos
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="px-6 sm:px-8 py-3 border border-gray-600 hover:border-gray-500 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
              >
                Trabalhos
              </button>
            </div>
          </div>

          <div className="flex justify-center order-1 md:order-2">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-blue-500 overflow-hidden border-4 border-blue-600">
                <img
                  src="/perfil.png"
                  alt="Profile"
                  className="w-full h-full object-cover opacity-90"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute top-6 sm:top-10 -right-6 sm:-right-10 w-16 h-16 sm:w-20 sm:h-20 bg-gray-700 border-4 border-gray-600 rounded-full flex items-center justify-center">
                <Code className="w-7 h-7 sm:w-10 sm:h-10 text-red-400" />
              </div>
              <div className="absolute bottom-16 sm:bottom-20 -left-6 sm:-left-10 w-16 h-16 sm:w-20 sm:h-20 bg-gray-700 border-4 border-gray-600 rounded-full flex items-center justify-center">
                <Database className="w-7 h-7 sm:w-10 sm:h-10 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-10 items-start">
            {/* Card esquerda: Sobre / Minha Carreira + placeholder 3D + texto */}
            <div className="bg-gray-800 border border-gray-700/50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">Sobre</h2>
              <p className="text-gray-400 text-sm sm:text-base mb-6">Minha Carreira</p>
              <div className="mb-6 rounded-xl overflow-hidden bg-gray-900/80 border border-gray-700/50 aspect-video min-h-[180px]">
                <img
                  src={images['about'] ?? ''}
                  alt="Sobre mim - código e visualização 3D"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div> 
            </div>

            {/* Coluna direita: texto + tags de skills */}
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Sobre mim</h2>
              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                <p>
                  Formado em <strong className="text-white">Sistemas de Informação</strong>, atuo como <strong className="text-white">Analista de RPA</strong> desenvolvendo automações, integrações entre sistemas e aplicações internas para o ambiente corporativo, com <strong className="text-white">Python</strong>, <strong className="text-white">PowerShell</strong>, <strong className="text-white">SQL Server</strong>, APIs REST e SOAP (XML/WSDL), <strong className="text-white">ERP TOTVS RM</strong> e soluções com IA, como RAG e visão computacional.
                </p>
                <p>
                  Hoje meu foco é integrar sistemas corporativos com segurança. Conecto o TOTVS RM a outras plataformas pelos WebServices oficiais, sem gravar direto no banco, e construo aplicações que tiram processos do papel, como um almoxarifado com aprovação, assinatura digital e recibo automático.
                </p>
                <p>
                  Também desenvolvi aplicações web com React, Node.js e Supabase, dashboards em Power BI e automações com n8n. Gosto de transformar processos manuais em soluções automatizadas e rastreáveis, que gerem eficiência e valor para o negócio.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Python', 'SQL Server', 'TOTVS RM', 'Integração de sistemas', 'RPA', 'n8n', 'React'].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full border border-gray-600 bg-gray-800/80 text-white text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 text-center">Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${group.color}`} />
                    <h3 className="text-lg sm:text-xl font-bold text-white">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="px-3 py-1.5 rounded-lg bg-gray-700/60 border border-gray-600/50 text-gray-200 text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="resumo" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-5xl w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 text-center">Resumo</h2>

          {/* Abas: Formação acadêmica | Experiências (destaque visual) */}
          <div className="flex justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
            <button
              onClick={() => setTimelineTab('formacao')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-lg transition-colors text-sm sm:text-base ${
                timelineTab === 'formacao'
                  ? 'text-sky-400 bg-sky-400/10 border border-sky-400/30'
                  : 'text-gray-500 hover:text-gray-300 border border-gray-700'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
              Formação acadêmica
            </button>
            <button
              onClick={() => setTimelineTab('experiencias')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-lg transition-colors text-sm sm:text-base ${
                timelineTab === 'experiencias'
                  ? 'text-sky-400 bg-sky-400/10 border border-sky-400/30'
                  : 'text-gray-500 hover:text-gray-300 border border-gray-700'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              Experiências
            </button>
          </div>

          {/* Timeline: linha central + coluna esquerda (formação) + coluna direita (experiências) */}
          <div className="relative grid grid-cols-[1fr_auto_1fr] gap-x-0 gap-y-6 sm:gap-y-8 max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-sky-400/80 -translate-x-1/2 pointer-events-none" />

            {Array.from({ length: Math.max(formacaoAcademica.length, experiencias.length) }, (_, i) => i).map((i) => (
              <div key={i} className="contents">
                {/* Linha esquerda: card formação (só nas 2 primeiras linhas) */}
                <div className="flex justify-end pr-4 sm:pr-6 min-h-[80px]">
                  {i < formacaoAcademica.length ? (
                    <div className="w-full max-w-sm bg-gray-800/90 border border-gray-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-5">
                      <h3 className="text-white font-bold text-base sm:text-lg mb-1">{formacaoAcademica[i].title}</h3>
                      <p className="text-gray-400 text-sm mb-2">{formacaoAcademica[i].details}</p>
                      <div className="flex items-center gap-2 text-gray-500 text-xs sm:text-sm">
                        <Calendar className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        {formacaoAcademica[i].dates}
                      </div>
                    </div>
                  ) : null}
                </div>
                {/* Centro: bolinha na linha */}
                <div className="flex flex-col items-center relative z-10">
                  <div className="w-4 h-4 rounded-full bg-sky-400 border-4 border-gray-900 flex-shrink-0 mt-6 sm:mt-7" />
                </div>
                {/* Linha direita: card experiência */}
                <div className="flex justify-start pl-4 sm:pl-6 min-h-[80px]">
                  {experiencias[i] ? (
                    <div className="w-full max-w-sm bg-gray-800/90 border border-gray-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-5">
                      <h3 className="text-white font-bold text-base sm:text-lg mb-1">{experiencias[i].title}</h3>
                      <p className="text-gray-400 text-sm mb-2">{experiencias[i].details}</p>
                      <div className="flex items-center gap-2 text-gray-500 text-xs sm:text-sm">
                        <Calendar className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        {experiencias[i].dates}
                      </div>
                      {experiencias[i].description && (
                        <p className="text-gray-300 text-xs sm:text-sm mt-3 leading-relaxed">{experiencias[i].description}</p>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 text-center">Portfólio</h2>
          <p className="text-gray-400 text-sm sm:text-base mb-6 sm:mb-8 text-center">
            Projetos corporativos e projetos pessoais no GitHub
          </p>

          <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-4 mb-6 sm:mb-8 overflow-x-auto pb-2">
            {categorias.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-6 py-2 rounded-lg transition-colors whitespace-nowrap text-sm sm:text-base ${
                  activeTab === tab.id
                    ? 'text-white font-medium bg-gray-800'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="serviços" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 text-center">Serviços</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl hover:border-gray-600 transition-all duration-300 group"
                >
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${service.color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="depoimentos" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Depoimentos</h2>
            <p className="text-gray-400 text-sm sm:text-base">Meus colegas de serviços</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover:border-gray-600 transition-all duration-300"
              >
                {testimonial.linkedin && (
                  <a
                    href={testimonial.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                  >
                    <i className="fab fa-linkedin text-base" />
                    Ver perfil
                  </a>
                )}
                <div className="flex items-start gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-600"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">{testimonial.name}</h3>
                        <p className="text-sm text-gray-400">{testimonial.role}</p>
                      </div>
                      <div className="flex gap-1 ml-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 sm:w-5 sm:h-5 ${
                              i < testimonial.rating
                                ? 'fill-green-400 text-green-400'
                                : 'fill-gray-600 text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-gray-700 opacity-50" />
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base pl-6">
                    {testimonial.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contatos" className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 text-center">Contatos</h2>

          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
            <a
              href="https://github.com/thiagomms"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center hover:scale-110 transition-all"
            >
              <i className="fab fa-github contact-icon text-gray-300" />
            </a>
            <a
              href="https://www.linkedin.com/in/thiagomms/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center hover:scale-110 transition-all"
            >
              <i className="fab fa-linkedin contact-icon text-gray-300" />
            </a>
            <a
              href="mailto:thiago.mateus0707@gmail.com"
              className="flex items-center justify-center hover:scale-110 transition-all"
            >
              <i className="fas fa-envelope contact-icon text-gray-300" />
            </a>
            <a
              href="#"
              className="flex items-center justify-center hover:scale-110 transition-all"
            >
              <i className="fas fa-paper-plane contact-icon text-gray-300" />
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=5561992283666&text=Ol%C3%A1%20Thiago%2C"
              className="flex items-center justify-center hover:scale-110 transition-all"
            >
              <i className="fab fa-whatsapp contact-icon text-gray-300" />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 border-t border-gray-800 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-gray-500">
          <p className="text-sm sm:text-base">2K26 Portfolio.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

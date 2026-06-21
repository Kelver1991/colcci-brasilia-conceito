const projects = [
  {
    title: "Concept ERP",
    type: "sistema",
    year: "2026",
    description:
      "Base de sistema de gestão com foco em organização, cadastros e fluxo operacional para empresas.",
    tags: ["ERP", "Next.js", "Gestão"],
    href: "concept-erp/",
  },
  {
    title: "Fila de Projetos Piscinas",
    type: "sistema",
    year: "2026",
    description:
      "Ferramenta para controlar solicitações, aprovações, usuários e acompanhamento de projetos.",
    tags: ["JavaScript", "Supabase", "Operação"],
    href: "fila-projetos-piscinas/",
  },
  {
    title: "Sales Pipeline Manager",
    type: "sistema",
    year: "2026",
    description:
      "Estrutura para gestão de funil comercial, documentação técnica e organização de dados de vendas.",
    tags: ["Pipeline", "API", "Vendas"],
    href: "sales-pipeline-manager/",
  },
  {
    title: "Portfólio Pessoal",
    type: "web",
    year: "2026",
    description:
      "Página pessoal responsiva para apresentar projetos, habilidades, método de trabalho e contato.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "#inicio",
  },
  {
    title: "Reels Edição",
    type: "automacao",
    year: "2026",
    description:
      "Organização de arquivos e materiais para apoiar rotinas de conteúdo, edição e publicação.",
    tags: ["Arquivos", "Conteúdo", "Rotina"],
    href: "reels-edicao/",
  },
  {
    title: "Organização iPhone",
    type: "automacao",
    year: "2026",
    description:
      "Scripts e relatórios para revisar arquivos, duplicados, prints e extensões exportadas do iPhone.",
    tags: ["PowerShell", "CSV", "Diagnóstico"],
    href: "corrigir_extensoes_iphone.ps1",
  },
];

const projectGrid = document.querySelector("#projectGrid");
const filterButtons = document.querySelectorAll(".filter");
const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");

function renderProjects(type = "todos") {
  const visibleProjects =
    type === "todos" ? projects : projects.filter((project) => project.type === type);

  projectGrid.innerHTML = visibleProjects
    .map(
      (project) => `
        <article class="project-card">
          <div>
            <div class="project-card__meta">
              <span>${project.type}</span>
              <span>${project.year}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-card__tags">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
          <a href="${project.href}">Abrir projeto</a>
        </article>
      `,
    )
    .join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProjects(button.dataset.filter);
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Contato pelo portfólio - ${name}`);
  const body = encodeURIComponent(
    `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
  );

  formFeedback.textContent =
    "Mensagem preparada. Se o seu navegador permitir, o app de e-mail será aberto agora.";
  window.location.href = `mailto:seuemail@exemplo.com?subject=${subject}&body=${body}`;
  contactForm.reset();
});

renderProjects();

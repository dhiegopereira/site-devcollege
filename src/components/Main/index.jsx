"use client"
import { MainContent } from './styles';
import Link from 'next/link';

const courses = [
  { title: 'Desenvolvedor Full Stack', image: '/images/fullstack.png' },
  { title: 'Analista de Ciberseguranca', image: '/images/cybersecurity.png' },
  { title: 'DevOps', image: '/images/devops.png' },
  { title: 'Marketing Digital', image: '/images/mkd.png' },
];

export default function MainComponent() {

  return (
    <>
      <MainContent>
        <section id="courses" className="courses">
          <div>
            <h2>Cursos Disponíveis</h2>
            <div className="course-list">
              {courses.map((course, index) => (
                <a key={index} href="#">
                  <div className="course-card">
                    <p>{course.title}</p>
                    <div style={{ backgroundImage: `url(${course.image})`, width: 150 }}></div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="advantages" className="advantages">
          <div>
            <h2>Nossas Vantagens</h2>

            <div>
              <p>
                Conteúdo atualizado e
                estruturado para você
              </p>
              <p>
                Professores de mercado
                para ensinar na prática
              </p>
              <p>
                Conexões com outras
                pessoas (Network)
              </p>
            </div>

            <h2>Esses problemas são seus?</h2>

            <div>
              <div></div>
              <div>
                <p>Está difícil encontrar uma carreira que pague bem</p>
                <p>Não posso trabalhar de casa ou de qualquer lugar</p>
                <p>Não sei como trabalhar em empresas de grande porte</p>
                <p>Quero ganhar um salário inicial de R$ 3 mil por mês</p>
                <p>Quero estar no mercado digital mas não sei por onde</p>
                <p>Me formei na faculdade, fiz vários cursos e ainda estou desempregado(a)</p>
              </div>
            </div>
          </div>
        </section>
        <section id="teaching-method" className="teaching-method">
          <div>
            <h2>Método de Ensino</h2>

            <div>
              <div>
                <hr />
                <div></div>
                <div></div>
                <div></div>
              </div>
              <div>
                <div>
                  <h3>Técnica</h3>
                  <p>
                    Ensinamos conhecimentos básicos,
                    técnicas e habilidades fundamentais.
                  </p>
                </div>
                <div>
                  <h3>Trabalho</h3>
                  <p>
                    Durante a caminhada, você vai aprender
                    como as empresas trabalham e como elas
                    funcionam. O que fazer e o que não fazer.
                  </p>
                </div>
                <div>
                  <h3>Problemas</h3>
                  <p>
                    Ensinamos você a aprender por meio de
                    situações e problemas reais.
                  </p>
                </div>
              </div>
            </div>

            <h2>Combinando com nossos 3 propósitos principais</h2>

            <div>
              <div>
                <h2>Foco</h2>
                <p>
                  A tecnologia é um universo infinito, logo
                  ter foco é essencial. Nós vamos direto ao
                  ponto no que realmente importa para
                  você dominar as ferramentas, não apenas
                  conhecê-las.

                </p>
              </div>
              <div>
                <h2>Prática</h2>
                <p>
                  Tecnologia é uma disciplina prática. São as
                  horas de código que vão te preparar e dar
                  a experiência necessária para tomar as
                  melhores decisões no mundo real.
                </p>
              </div>
              <div>
                <h2>Comunicação</h2>
                <p>
                  A conexão entre outras pessoas impulsiona
                  seu repertório técnico, suas habilidades
                  comportamentais e sua rede de contatos.
                  Além de ajudar a assimilar e fixar todo
                  aprendizado
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="how-it-works">
          <div>

            <h2>Como Funciona</h2>

            <h2>
              Na DevCollege Academy
              ensinamos para:
            </h2>

            <div>
              <p>
                Pessoas sem experiência nenhuma em programação,
                marketing e outras habilidades digitais.

              </p>
              <p>
                Estudantes universitários que desejam sair da teoria
                e aprender verdadeiramente a prática.
              </p>
              <p>
                Profissionais das áreas de T.I que desejam
                se especializar.
              </p>
              <p>
                Empresas que desejam capacitar suas equipes ou
                formar profissionais do zero.

              </p>
              <p>
                Profissionais que desejam fazer uma transição de
                carreira para uma área completamente diferente.

              </p>
            </div>
            <Link target='_blank' href="http://aulas.devcollegeacademy.com.br">
              <button>Quero ser Dev!</button>
            </Link>
          </div>
        </section>
      </MainContent >
    </>
  )
}
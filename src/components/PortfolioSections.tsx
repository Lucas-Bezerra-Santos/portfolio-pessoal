import { motion } from 'framer-motion'
import { memo } from 'react'
import styles from '../App.module.css'
import { content, type Language } from '../content/portfolioCopy'
import { ArchitectureMap } from './ArchitectureMap'

type PortfolioSectionsProps = {
  language: Language
  reducedMotion: boolean
}

export const PortfolioSections = memo(function PortfolioSections({
  language,
  reducedMotion,
}: PortfolioSectionsProps) {
  const t = content[language]
  return (
    <main id="main">
      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <div className={styles.heroIntro}>
            <img
              className={styles.heroPortrait}
              src="/lucas-bezerra.png"
              alt={t.portraitAlt}
              width="112"
              height="112"
              fetchPriority="high"
            />
            <motion.p
              className={styles.heroRole}
              initial={reducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
            >
              {t.role}
            </motion.p>
          </div>
          <motion.h1
            className={styles.heroTitle}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12 }}
          >
            {t.headline}
            <br />
            <span>{t.headlineAccent}</span>
          </motion.h1>
          <motion.p
            className={styles.heroText}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.32 }}
          >
            {t.subhead}
          </motion.p>
          <motion.div
            className={styles.heroActions}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            <a href="#cases" className={styles.primaryButton}>
              {t.ctaCases}
              <span aria-hidden="true">↘</span>
            </a>
            <a href="mailto:lucassantoscrfbezerra@gmail.com" className={styles.secondaryButton}>
              {t.ctaEmail}
              <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
          <span className={styles.location}>{t.location}</span>
        </div>
        <ArchitectureMap language={language} reducedMotion={reducedMotion} />
        <div className={styles.heroBottom}>
          <span className={styles.heroScroll}>
            {language === 'pt' ? 'Role para explorar' : 'Scroll to explore'} <b>↓</b>
          </span>
          <span className={styles.heroIndex}>01 / 04</span>
        </div>
      </section>

      <section
        className={styles.metrics}
        aria-label={language === 'pt' ? 'Escopo de dois trabalhos' : 'Scope of two projects'}
      >
        <div className={styles.metricGroup}>
          <h2 className={styles.metricGroupTitle}>{t.platformGroup}</h2>
          <div className={styles.metric}>
            <strong>
              5M<span>+</span>
            </strong>
            <span>{t.ecosystem}</span>
          </div>
          <div className={styles.metric}>
            <strong>04</strong>
            <span>{t.apps}</span>
          </div>
        </div>
        <div className={styles.metricGroup}>
          <h2 className={styles.metricGroupTitle}>{t.workflowGroup}</h2>
          <div className={styles.metric}>
            <strong>
              60<span>+</span>
            </strong>
            <span>{t.issues}</span>
          </div>
          <div className={styles.metric}>
            <strong>
              20<span>+</span>
            </strong>
            <span>{t.shipped}</span>
          </div>
        </div>
        <p className={styles.impactLine}>{t.impactLine}</p>
      </section>

      <section className={styles.work} id="cases">
        <div className={styles.sectionIntro}>
          <span className={styles.sectionKicker}>{t.sectionCases}</span>
          <span className={styles.sectionIndex}>A / B</span>
        </div>
        <article className={styles.progressionCase}>
          <div className={styles.progressionHeader}>
            <div>
              <p className={styles.caseType}>
                {language === 'pt'
                  ? 'Engenharia de produto · SDD · Agentes de IA'
                  : 'Product engineering · SDD · AI agents'}
              </p>
              <h2>{t.progressionTitle}</h2>
              <p>{t.progressionIntro}</p>
            </div>
            <div className={styles.issueTotal}>
              <strong>
                60<span>+</span>
              </strong>
              <span>{t.issues}</span>
            </div>
          </div>
          <section
            className={styles.issueFlow}
            aria-label={
              language === 'pt'
                ? 'Fluxo de especificação, dependências e implementação'
                : 'Specification, dependencies, and implementation flow'
            }
          >
            <div className={styles.issueFlowHeading}>
              <span>{language === 'pt' ? 'PLANO DE ENTREGA' : 'DELIVERY PLAN'}</span>
              <span>{language === 'pt' ? 'ESCOPO DELIMITADO' : 'SCOPED WORK'}</span>
            </div>
            <div className={styles.issueLanes}>
              <div className={styles.issueLane}>
                <span className={styles.laneNumber}>A</span>
                <div className={styles.issueBlock}>
                  <b>{language === 'pt' ? 'Progressão por turma' : 'Class progression'}</b>
                  <small>{language === 'pt' ? 'Regras e critérios' : 'Rules and criteria'}</small>
                </div>
                <span className={styles.dependency}>⇢</span>
                <div className={styles.issueBlock}>
                  <b>{language === 'pt' ? 'Validar escopo' : 'Validate scope'}</b>
                  <small>
                    {language === 'pt' ? 'Especificação pronta' : 'Specification ready'}
                  </small>
                </div>
                <span className={styles.dependency}>⇢</span>
                <div className={`${styles.issueBlock} ${styles.issueBlockDone}`}>
                  <b>{language === 'pt' ? 'Implementar' : 'Implement'}</b>
                  <small>Agent-ready</small>
                </div>
              </div>
              <div className={styles.issueLane}>
                <span className={styles.laneNumber}>B</span>
                <div className={styles.issueBlock}>
                  <b>{language === 'pt' ? 'Dependências' : 'Dependencies'}</b>
                  <small>{language === 'pt' ? 'Bloqueios visíveis' : 'Visible blockers'}</small>
                </div>
                <span className={styles.dependency}>⇢</span>
                <div className={`${styles.issueBlock} ${styles.issueBlockActive}`}>
                  <b>{language === 'pt' ? 'Revisão técnica' : 'Technical review'}</b>
                  <small>{language === 'pt' ? 'Lucas + time' : 'Lucas + team'}</small>
                </div>
                <span className={styles.dependency}>⇢</span>
                <div className={styles.issueBlock}>
                  <b>{language === 'pt' ? 'Entrega ao cliente' : 'Customer delivery'}</b>
                  <small>{language === 'pt' ? 'Valor incremental' : 'Incremental value'}</small>
                </div>
              </div>
            </div>
            <div className={styles.flowFoot}>
              <span>
                <i className={styles.legendMint} />
                {language === 'pt' ? 'Executada por Lucas' : 'Implemented by Lucas'}
              </span>
              <span>
                <i className={styles.legendLime} />
                {language === 'pt' ? 'Coordenada e revisada' : 'Coordinated and reviewed'}
              </span>
            </div>
            <p className={styles.diagramNote}>{t.diagramNote}</p>
          </section>
          <div className={styles.caseNarrative}>
            <div>
              <h3>{t.context}</h3>
              <p>{t.contextProgression}</p>
            </div>
            <div>
              <h3>{t.approach}</h3>
              <p>{t.approachProgression}</p>
            </div>
            <div>
              <h3>{t.outcome}</h3>
              <p>{t.outcomeProgression}</p>
            </div>
          </div>
        </article>

        <article className={styles.legacyCase}>
          <div className={styles.legacyVisual}>
            <div className={styles.legacyVisualHead}>
              <span>{language === 'pt' ? 'ARQUITETURA MODULAR' : 'MODULAR ARCHITECTURE'}</span>
              <span>MCF / 4 DOMAINS</span>
            </div>
            <div className={styles.moduleStack}>
              {t.domainNames.map((name, index) => (
                <motion.div
                  key={name}
                  className={styles.moduleNode}
                  initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.42, delay: index * 0.1 }}
                >
                  <span className={styles.moduleIndex}>0{index + 1}</span>
                  <strong>{name}</strong>
                  <span className={styles.moduleBoundary}>
                    {language === 'pt' ? 'domínio independente' : 'independent domain'}
                  </span>
                  <span className={styles.moduleLink}>↗</span>
                </motion.div>
              ))}
            </div>
            <div className={styles.foundation}>
              <span />
              <b>{language === 'pt' ? 'ECOSSISTEMA MODULAR' : 'MODULAR ECOSYSTEM'}</b>
              <span />
            </div>
          </div>
          <div className={styles.legacyCopy}>
            <p className={styles.caseType}>
              {language === 'pt'
                ? 'Modernização de plataforma · Microfrontends'
                : 'Platform modernization · Microfrontends'}
            </p>
            <h2>{t.legacyTitle}</h2>
            <p className={styles.legacyLead}>{t.legacyIntro}</p>
            <div className={styles.legacyDetails}>
              <div>
                <h3>{t.approach}</h3>
                <p>{t.legacyApproach}</p>
              </div>
              <div>
                <h3>{t.outcome}</h3>
                <p>{t.legacyOutcome}</p>
              </div>
            </div>
            <span className={styles.privateNote}>
              {language === 'pt'
                ? 'Projeto privado · Resultados descritos qualitativamente'
                : 'Private project · Qualitative outcomes only'}
            </span>
          </div>
        </article>
      </section>

      <section className={styles.aiSection}>
        <div className={styles.aiHeadline}>
          <p className={styles.sectionKicker}>{t.aiEyebrow}</p>
          <h2>{t.aiTitle}</h2>
          <p>{t.aiBody}</p>
        </div>
        <p className={styles.sddLine}>
          <span>SDD</span>
          {t.sddText}
        </p>
      </section>

      <section className={styles.expertise}>
        <div className={styles.expertiseHead}>
          <span className={styles.sectionKicker}>
            {language === 'pt' ? 'Como contribuo' : 'How I contribute'}
          </span>
          <span className={styles.expertiseIndex}>{t.expertiseIndex}</span>
        </div>
        <div className={styles.expertiseList}>
          {t.strengths.map(([title, description], index) => (
            <div className={styles.expertiseRow} key={title}>
              <span className={styles.expIndex}>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.about} id="about">
        <div className={styles.aboutLeft}>
          <span className={styles.sectionKicker}>{t.navAbout}</span>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <strong className={styles.education}>{t.education}</strong>
        </div>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <span className={styles.timelineDate}>
              2021 — {language === 'pt' ? 'atual' : 'present'}
            </span>
            <div>
              <h3>Arco Educação</h3>
              <strong>{t.arcoRole}</strong>
              <p>{t.arcoDesc}</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <span className={styles.timelineDate}>2020 — 2021</span>
            <div>
              <h3>G4Flex</h3>
              <strong>{t.g4Role}</strong>
              <p>{t.g4Desc}</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <span className={styles.timelineDate}>2020</span>
            <div>
              <h3>IFCE · FamilyFoods</h3>
              <strong>{t.familyRole}</strong>
              <p>{t.familyDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactMark}>
          LB<span>.</span>
        </div>
        <p className={styles.sectionKicker}>{t.navContact}</p>
        <h2>{t.contactTitle}</h2>
        <p className={styles.contactBody}>{t.contactBody}</p>
        <a className={styles.contactLink} href={`mailto:${t.emailAddress}`}>
          {t.email}
          <span>↗</span>
        </a>
        <div className={styles.socials}>
          <a
            href="https://www.linkedin.com/in/lucas-bezerra-dos-santos/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="https://github.com/Lucas-Bezerra-Santos" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </section>
    </main>
  )
})

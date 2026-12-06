import React from 'react'
import { createRoot } from 'react-dom/client'
import { content } from './data/content'
import { churchProjects } from './data/churchProjects'
import { Projects } from './components/Projects'
import { ContactSection } from './components/ContactSection'
import './index.css'

const copy = {
  ru: {
    title: 'Сайты и веб-панели для церквей | Моисей Василенко',
    heading: 'Сайты и инструменты для церквей',
    description: 'Делаю сайты, веб-панели и Telegram-ботов для церквей и христианских организаций. Помогаю публиковать новости, проводить занятия и управлять презентациями со второго экрана.',
    contact: 'Обсудить задачу',
    projects: 'Церковные проекты',
    otherProjects: 'Другие работы',
    otherIntro: 'Сайты, панели и боты для школ, бизнеса и спортивных организаций.',
    open: 'Открыть проект',
    services: [
      ['Сайты и веб-панели', 'Новости, расписание, фото и материалы. Редактирование через браузер с черновиками и предпросмотром.'],
      ['Презентации и обучение', 'Пульт ведущего, вывод на проектор и веб-приложения для учебных материалов и уроков.'],
      ['Telegram-боты', 'Сбор уведомлений и заявок, подготовка публикаций, интеграция с сайтом и веб-панелью.'],
    ],
  },
  en: {
    title: 'Websites and tools for churches | Moses Vasilenko',
    heading: 'Websites and tools for churches',
    description: 'I build websites, admin panels and Telegram bots for churches and Christian organizations. I can help you publish updates, run classes and control presentations on a second screen.',
    contact: 'Discuss your project',
    projects: 'Church projects',
    otherProjects: 'Other work',
    otherIntro: 'Websites, dashboards and bots for schools, businesses and sporting organizations.',
    open: 'Open project',
    services: [
      ['Websites and admin panels', 'Manage news, schedules, photos and resources in the browser, with drafts and previews.'],
      ['Presentations and learning', 'Presentation controls, projector displays and web apps for lessons and study materials.'],
      ['Telegram bots', 'Collect requests, send alerts and prepare updates through a bot connected to your website.'],
    ],
  },
}

const lang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru'
const data = content[lang]
const t = copy[lang]
document.documentElement.lang = lang
document.title = t.title

function ChurchSite() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="font-semibold">{data.personal.name}</span>
          <nav aria-label={lang === 'ru' ? 'Язык' : 'Language'} className="flex gap-4 text-sm">
            <a href="?lang=ru" lang="ru" aria-current={lang === 'ru' ? 'page' : undefined} className="hover:underline">Русский</a>
            <a href="?lang=en" lang="en" aria-current={lang === 'en' ? 'page' : undefined} className="hover:underline">English</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="border-b border-zinc-800 bg-linear-to-br from-emerald-950/70 to-zinc-950">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">{t.heading}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">{t.description}</p>
            <a href="#contact" className="mt-7 inline-block rounded-xl bg-emerald-200 px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-100">{t.contact}</a>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {t.services.map(([title, description]) => (
                <div className="rounded-2xl border border-emerald-900 bg-zinc-950/45 p-5" key={title}>
                  <h2 className="font-bold text-emerald-100">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-zinc-800">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{t.projects}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {churchProjects[lang].map(project => (
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5" key={project.id}>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.businessDesc}</p>
                  {project.live && (
                    <a href={project.live} className="mt-4 inline-block text-sm font-semibold text-emerald-200 underline underline-offset-4">{t.open}</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <Projects data={data} mode="business" lang={lang} title={t.otherProjects} intro={t.otherIntro} />
        <ContactSection data={data} lang={lang} />
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<ChurchSite />)

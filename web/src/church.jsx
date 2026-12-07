import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, Mail, MessageSquare, Send } from 'lucide-react'
import { content } from './data/content'
import { churchProjects, otherProjectDescriptions } from './data/churchProjects'
import { Projects } from './components/Projects'
import './index.css'

const copy = {
  ru: {
    title: 'Сайты и программы для церквей | Моисей Василенко',
    heading: 'Сайты и программы для церквей',
    description: 'Помогаю командам евангельских церквей обновлять расписание, выводить песни на проектор и принимать записи на встречи. Дорабатываю и то, чем вы уже пользуетесь.',
    contact: 'Обсудить задачу',
    examples: 'Посмотреть работы',
    projectorImageAlt: 'На экране проектора открыт первый стих книги Бытие.',
    projectorCaption: 'Библия на проекторе, экран в зале',
    servicesTitle: 'Что я делаю',
    churchWork: 'Церковные проекты',
    otherWork: 'Другие работы',
    contactTitle: 'Расскажите о вашей задаче',
    contactIntro: 'Напишите, чем сейчас пользуется ваша команда и что хотелось бы упростить. Если сайт уже есть, пришлите ссылку.',
    language: 'Язык',
    services: [
      ['Сайт и панель управления', 'Церковная команда сама меняет расписание, публикует новости, фотографии и записи проповедей.'],
      ['Экран для богослужения', 'Оператор выбирает стихи из Библии и тексты песен на своём компьютере. В зале видно только то, что он вывел на проектор.'],
      ['Telegram-бот', 'Принимает записи на встречи и занятия, напоминает о них и передаёт заявки ответственному.'],
    ],
  },
  en: {
    title: 'Websites and software for churches | Moses Vasilenko',
    heading: 'Websites and software for churches',
    description: 'I help evangelical church teams update schedules, put lyrics on the projector and take sign-ups for events. I can also improve the tools you already use.',
    contact: 'Discuss your project',
    examples: 'See my work',
    projectorImageAlt: 'The projector screen shows Genesis 1:1 in Russian.',
    projectorCaption: 'Bible Projector, audience view',
    servicesTitle: 'What I build',
    churchWork: 'Church projects',
    otherWork: 'Other work',
    contactTitle: 'Tell me about your project',
    contactIntro: 'Tell me what your team uses today and what you want to make easier. If you already have a website, send me the link.',
    language: 'Language',
    services: [
      ['Website and admin panel', 'Your team can update the schedule and post news, photos and sermon recordings themselves.'],
      ['Worship projection', 'An operator selects Bible verses and song lyrics on their laptop. The congregation sees only what the operator sends to the projector.'],
      ['Telegram bot', 'Collect sign-ups for meetings and classes, send reminders and pass requests to the person responsible.'],
    ],
  },
}

const lang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru'
const data = content[lang]
const t = copy[lang]
const otherProjects = data.projects.map(project => ({
  ...project,
  businessDesc: otherProjectDescriptions[lang][project.id] ?? project.businessDesc,
  live: project.id === 'classes' ? undefined : project.live,
}))
document.documentElement.lang = lang
document.title = t.title
document.querySelector('meta[name="description"]').content = t.description

function ChurchSite() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-zinc-800 selection:text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-emerald-300 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-emerald-300">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img src="/ichthys.svg" width="34" height="22" alt="" />
            <span className="text-sm font-semibold">{data.personal.name}</span>
          </div>
          <nav aria-label={t.language} className="flex items-center gap-1 font-mono text-xs">
            <a href="?lang=ru" lang="ru" aria-label="Русский" aria-current={lang === 'ru' ? 'page' : undefined} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline aria-[current=page]:text-white aria-[current=page]:underline">RU</a>
            <a href="?lang=en" lang="en" aria-label="English" aria-current={lang === 'en' ? 'page' : undefined} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline aria-[current=page]:text-white aria-[current=page]:underline">EN</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="border-b border-zinc-900" aria-labelledby="church-heading">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:items-center sm:px-6 sm:py-14">
            <div>
              <h1 id="church-heading" className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">{t.heading}</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">{t.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href="#contact" className="inline-flex min-h-11 items-center rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white">{t.contact}</a>
                <a href="#church-projects" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline">
                  {t.examples}
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure>
              <img
                src="/church-media/bible-projector.webp"
                width="960"
                height="541"
                alt={t.projectorImageAlt}
                className="h-auto w-full rounded-2xl border border-zinc-800"
              />
              <figcaption className="mt-2 text-sm text-zinc-400">{t.projectorCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="border-b border-zinc-900" aria-labelledby="services-heading">
          <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6">
            <h2 id="services-heading" className="text-2xl font-bold tracking-tight text-white">{t.servicesTitle}</h2>
            <dl className="mt-5 divide-y divide-zinc-800 border-y border-zinc-800">
              {t.services.map(([title, description]) => (
                <div className="grid gap-1.5 py-4 sm:grid-cols-[minmax(12rem,1fr)_2fr] sm:gap-6" key={title}>
                  <dt className="font-semibold text-zinc-100">{title}</dt>
                  <dd className="max-w-2xl text-sm leading-relaxed text-zinc-300">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Projects id="church-projects" data={{ projects: churchProjects[lang] }} mode="business" lang={lang} title={t.churchWork} compact filterable={false} />
        <Projects data={{ projects: otherProjects }} mode="business" lang={lang} title={t.otherWork} compact />

        <section id="contact" className="scroll-mt-20" aria-labelledby="contact-heading">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
            <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{t.contactTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">{t.contactIntro}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={data.personal.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white">
                <Send className="size-4" aria-hidden="true" />
                Telegram
              </a>
              <a href={data.personal.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-zinc-500">
                <MessageSquare className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={`mailto:${data.personal.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-zinc-500">
                <Mail className="size-4" aria-hidden="true" />
                {lang === 'ru' ? 'Почта' : 'Email'}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<ChurchSite />)

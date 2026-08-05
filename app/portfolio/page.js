import React from 'react'

const projects = [
  {
    id: 1,
    title: 'Analytics Dashboard',
    description: 'Interactive dashboard showing KPIs, charts and filters.',
    tech: ['React', 'D3', 'Node']
  },
  {
    id: 2,
    title: 'Data ETL Pipeline',
    description: 'Robust ETL for ingesting, transforming and storing data.',
    tech: ['Python', 'Airflow', 'Postgres']
  },
  {
    id: 3,
    title: 'Realtime Alerts',
    description: 'Low-latency alerting system for critical events.',
    tech: ['Kafka', 'Go', 'Redis']
  }
]

export default function PortfolioPage() {
  return (
    <main style={{padding: 24, fontFamily: 'Inter, Arial, sans-serif'}}>
      <h1 style={{marginBottom: 8}}>Portfolio</h1>
      <p style={{color: '#555', marginTop: 0, marginBottom: 20}}>Selected projects and experiments.</p>

      <section style={{display: 'grid', gap: 16}}>
        {projects.map(p => (
          <article key={p.id} style={{border: '1px solid #e6e6e6', borderRadius: 8, padding: 16}}>
            <h2 style={{margin: '0 0 8px 0'}}>{p.title}</h2>
            <p style={{margin: '0 0 12px 0', color: '#333'}}>{p.description}</p>
            <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
              {p.tech.map(t => (
                <span key={t} style={{background: '#f3f4f6', padding: '4px 8px', borderRadius: 999, fontSize: 12}}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

import { ArrowUpRight, BarChart3, BriefcaseBusiness, Check, Code2, Gem, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react'
import type { Project } from '../data/projects'
import { asset } from '../data/profile'

export function ProjectCover({ project }: { project: Project }) {
  if (project.image) return <div className="project-cover cover-image"><img src={asset(project.image)} alt={project.title} loading="lazy" /></div>

  return (
    <div className={'project-cover cover-' + project.cover} aria-hidden="true">
      <div className="cover-grid" />
      {project.cover === 'sales' && <>
        <div className="cover-caption"><BarChart3 size={16}/> <span>Sales tracker</span></div>
        <div className="dash-art">
          <div className="dash-side"><b>P</b>{[1,2,3,4].map(n => <i key={n}/>)}</div>
          <div className="dash-body">
            <div className="art-header"><span>Sales overview</span><i/></div>
            <div className="dash-metrics">{['Sales','Events','Products'].map((x,i)=><div key={x}><small>{x}</small><strong>{['—','—','—'][i]}</strong><span/></div>)}</div>
            <div className="dash-chart"><div className="dash-chart-label">Event sales <BarChart3 size={11}/></div><div className="bars">{[22,45,32,63,38,77,59,86,66,95].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div>
            <div className="dash-table"><i/><i/><i/></div>
          </div>
        </div>
        <div className="cover-orb" />
      </>}
      {project.cover === 'shop' && <>
        <div className="cover-caption"><ShoppingBag size={16}/><span>Artist Alley shop</span></div>
        <div className="shop-art">
          <div className="shop-top"><img src={asset('images/projects/pawsisters-logo.png')} alt="" /><b>PawSisters</b><span>Shop　 •　 About</span></div>
          <img className="shop-banner" src={asset('images/projects/pawsisters-banner.png')} alt="" loading="lazy"/>
          <div className="shop-footer"><span>Illustration &amp; merch</span><ArrowUpRight size={14}/></div>
        </div>
      </>}
      {project.cover === 'jobs' && <>
        <div className="cover-caption"><BriefcaseBusiness size={16}/><span>Application tracking</span></div>
        <div className="jobs-art">
          <div className="art-header"><span>JobTracker</span><span className="art-pill">Pipeline</span></div>
          <div className="kanban">
            {['Applied','Interview','Follow-up'].map((label,i)=><div className="kanban-column" key={label}><div><span className={'kanban-dot dot-'+i}/>{label}</div>{Array.from({length:3-i},(_,j)=><div className="kanban-ticket" key={j}><b/><i/><span/></div>)}</div>)}
          </div>
        </div>
      </>}
      {project.cover === 'fashion' && <>
        <div className="cover-caption"><ShoppingBag size={16}/><span>Fashion e-commerce</span></div>
        <div className="fashion-art">
          <div className="fashion-top"><b>FREAKY<br/>FASHION</b><span>Collection</span><ShoppingBag size={16}/></div>
          <div className="fashion-images">{[1,2,3].map(n=><div key={n}><img src={asset('images/projects/fashion-'+n+'.webp')} alt="" loading="lazy" /><i/></div>)}</div>
        </div>
      </>}
      {project.cover === 'jewelry' && <>
        <div className="cover-caption"><Gem size={16}/><span>Jewelry storefront</span></div>
        <div className="jewelry-art"><div className="jewelry-circle circle-a"/><div className="jewelry-circle circle-b"/><div className="jewelry-circle circle-c"/><div className="jewelry-center"><Gem size={36} strokeWidth={1}/><span>EliteJewelry</span><div className="jewelry-line"/></div></div>
      </>}
      {project.cover === 'chat' && <>
        <div className="cover-caption"><MessageCircle size={16}/><span>Conversational AI</span></div>
        <div className="chat-art"><div className="chat-top"><div className="chat-avatar"><Sparkles size={16}/></div><div><b>PawSisters</b><small>Support bot</small></div><span className="chat-online"/></div>
          <div className="chat-bubble bot">Hi! How can I help?</div><div className="chat-bubble user">I have a question.</div><div className="chat-bubble bot">Of course! <span className="chat-dots">•••</span></div><div className="chat-input"><span>Write a message</span><div><ArrowUpRight size={13}/></div></div>
        </div>
      </>}
      {project.cover === 'default' && <div className="default-art"><Code2 size={54}/><span>{project.title}</span><Check size={18}/></div>}
    </div>
  )
}

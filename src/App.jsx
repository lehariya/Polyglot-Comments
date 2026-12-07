import React, {useEffect, useState} from 'react';
import {Globe2, MessageCircle, Search, Bell, LogOut, Send, ThumbsUp, ThumbsDown, Languages, Pencil, Trash2, MapPin, AtSign, X, Flag, UserRound} from 'lucide-react';
import {api, getToken} from './api';

const LANGS = [{v:'en',n:'English'},{v:'hi',n:'Hindi'},{v:'ur',n:'Urdu'},{v:'es',n:'Spanish'},{v:'fr',n:'French'},{v:'de',n:'German'},{v:'ar',n:'Arabic'},{v:'zh',n:'Chinese'},{v:'pt',n:'Portuguese'},{v:'ja',n:'Japanese'}];
const langName = code => LANGS.find(x=>x.v===code)?.n || code;
const initials = name => (name||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();

function Auth({onAuth}) {
 const [mode,setMode]=useState('login'), [form,setForm]=useState({username:'',email:'',password:'',display_name:''}), [err,setErr]=useState(''), [busy,setBusy]=useState(false);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setErr('');setBusy(true);try{
  if(mode==='register') await api('/auth/register',{method:'POST',body:JSON.stringify(form)});
  const data=await api('/auth/login',{method:'POST',body:JSON.stringify({username:form.username,password:form.password})});
  localStorage.setItem('polyglot_token',data.access_token);onAuth(data.user);
 }catch(e){setErr(e.message)}finally{setBusy(false)}}
 return <div className="auth-wrap"><div className="auth-card"><div className="brand-mark"><Globe2/></div><h1>Polyglot</h1><p className="muted">Every voice. Every language. One conversation.</p><div className="tabs"><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Log in</button><button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Create account</button></div>
 <form onSubmit={submit}>{mode==='register'&&<><label>Display name<input name="display_name" placeholder="Your name" value={form.display_name} onChange={change}/></label><label>Email<input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={change} required/></label></>}
 <label>Username<input name="username" placeholder="your_username" value={form.username} onChange={change} required/></label><label>Password<input name="password" type="password" placeholder="At least 8 characters" value={form.password} onChange={change} required minLength="8"/></label>
 {err&&<div className="error">{err}</div>}<button className="primary full" disabled={busy}>{busy?'Please wait…':mode==='login'?'Log in':'Create account'}</button></form>
 <p className="demo">Demo: maya / DemoPass123! · arjun / DemoPass123! · sara / DemoPass123!</p></div></div>
}

function Avatar({user,size='md'}) {
 return user?.avatar_url ? <img className={`avatar ${size}`} src={user.avatar_url} alt="" onError={e=>{e.currentTarget.style.display='none'}}/> : <div className={`avatar initials ${size}`}>{initials(user?.display_name||user?.username)}</div>;
}

function CommentCard({item,me,onRefresh,onNotice,depth=0}) {
 const [reply,setReply]=useState(false),[replyText,setReplyText]=useState(''),[edit,setEdit]=useState(false),[editText,setEditText]=useState(item.body),[translation,setTranslation]=useState(''),[busy,setBusy]=useState(false);
 const mine=item.author.id===me.id;
 async function reaction(kind){try{await api(`/comments/${item.id}/reaction`,{method:'POST',body:JSON.stringify({kind})});onRefresh()}catch(e){onNotice(e.message)}}
 async function translate(){setBusy(true);try{const d=await api('/translate',{method:'POST',body:JSON.stringify({text:item.body,source:item.language,target:me.preferred_language})});setTranslation(d.translated_text)}catch(e){onNotice(e.message)}finally{setBusy(false)}}
 async function sendReply(e){e.preventDefault();try{await api('/comments',{method:'POST',body:JSON.stringify({body:replyText,parent_id:item.id,language:me.preferred_language})});setReplyText('');setReply(false);onRefresh()}catch(e){onNotice(e.message)}}
 async function saveEdit(){try{await api(`/comments/${item.id}`,{method:'PATCH',body:JSON.stringify({body:editText})});setEdit(false);onRefresh()}catch(e){onNotice(e.message)}}
 async function remove(){if(confirm('Delete this comment and its replies?'))try{await api(`/comments/${item.id}`,{method:'DELETE'});onRefresh()}catch(e){onNotice(e.message)}}
 async function report(){const reason=prompt('Why are you reporting this comment?');if(reason)try{await api(`/comments/${item.id}/report`,{method:'POST',body:JSON.stringify({reason})});onNotice('Report submitted. Thank you.')}catch(e){onNotice(e.message)}}
 const date=new Date(item.created_at);
 return <article className={`comment ${depth?'reply-card':''}`}><div className="comment-top"><Avatar user={item.author}/><div className="author-info"><strong>{item.author.display_name}</strong><span>@{item.author.username} {item.author.location&&<>· <MapPin size={12}/>{item.author.location}</>}</span></div><time title={date.toLocaleString()}>{date.toLocaleDateString()} · {date.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time></div>
 {edit?<div className="edit-area"><textarea value={editText} onChange={e=>setEditText(e.target.value)}/><div className="inline-actions"><button className="primary small" onClick={saveEdit}>Save</button><button className="ghost small" onClick={()=>setEdit(false)}>Cancel</button></div></div>:<p className="comment-body">{item.body} {item.edited&&<em>(edited)</em>}</p>}
 <div className="comment-meta"><span className="language-tag">{langName(item.language)}</span><button onClick={translate} disabled={busy}><Languages size={14}/>{busy?'Translating…':'Translate'}</button>{translation&&<button onClick={()=>setTranslation('')}>Hide translation</button>}</div>
 {translation&&<div className="translation"><span>Translated to {langName(me.preferred_language)}</span><p>{translation}</p></div>}
 <div className="comment-actions"><button className={item.my_reaction==='like'?'selected':''} onClick={()=>reaction('like')}><ThumbsUp size={15}/>{item.likes}</button><button className={item.my_reaction==='dislike'?'selected':''} onClick={()=>reaction('dislike')}><ThumbsDown size={15}/>{item.dislikes}</button><button onClick={()=>setReply(!reply)}><MessageCircle size={15}/>Reply</button>{mine&&<button onClick={()=>{setEditText(item.body);setEdit(true)}}><Pencil size={14}/>Edit</button>}{mine&&<button onClick={remove}><Trash2 size={14}/></button>}<button onClick={report} title="Report"><Flag size={14}/></button></div>
 {reply&&<form className="reply-form" onSubmit={sendReply}><textarea value={replyText} onChange={e=>setReplyText(e.target.value)} placeholder="Write a thoughtful reply… Use @username to mention someone" required maxLength="3000"/><button className="primary small"><Send size={14}/>Reply</button></form>}
 {item.replies?.length>0&&<div className="replies">{item.replies.map(r=><CommentCard key={r.id} item={r} me={me} onRefresh={onRefresh} onNotice={onNotice} depth={depth+1}/>)}</div>}
 </article>
}

export default function App(){
 const [me,setMe]=useState(null),[comments,setComments]=useState([]),[body,setBody]=useState(''),[language,setLanguage]=useState('en'),[filter,setFilter]=useState(''),[search,setSearch]=useState(''),[notice,setNotice]=useState(''),[notifications,setNotifications]=useState([]),[profile,setProfile]=useState(false),[profileForm,setProfileForm]=useState({});
 function notify(msg){setNotice(msg);setTimeout(()=>setNotice(''),4500)}
 async function refresh(){try{const d=await api(`/comments?language=${encodeURIComponent(filter)}&q=${encodeURIComponent(search)}`);setComments(d.comments)}catch(e){notify(e.message)}}
 async function loadNotices(){try{setNotifications((await api('/notifications')).notifications)}catch{}}
 useEffect(()=>{if(getToken())api('/me').then(d=>setMe(d.user)).catch(()=>localStorage.removeItem('polyglot_token'))},[]);
 useEffect(()=>{if(me){refresh();loadNotices()}},[me,filter]);
 useEffect(()=>{if(me){const t=setTimeout(refresh,250);return()=>clearTimeout(t)}},[search]);
 async function post(e){e.preventDefault();try{await api('/comments',{method:'POST',body:JSON.stringify({body,language})});setBody('');refresh()}catch(e){notify(e.message)}}
 async function saveProfile(e){e.preventDefault();try{const d=await api('/me',{method:'PATCH',body:JSON.stringify(profileForm)});setMe(d.user);setProfile(false);notify('Profile updated')}catch(e){notify(e.message)}}
 if(!me)return <Auth onAuth={setMe}/>;
 return <div className="app"><header className="topbar"><div className="brand"><div className="brand-mark small-mark"><Globe2/></div><span>polyglot<span className="brand-dot">.</span></span></div><div className="top-right"><button className="icon-btn" title="Notifications" onClick={()=>{loadNotices();notify(notifications.length?`${notifications.length} mention notification(s)`:'No mention notifications yet')}}><Bell/><span className="notif-dot"/></button><button className="profile-chip" onClick={()=>{setProfileForm({display_name:me.display_name,avatar_url:me.avatar_url,location:me.location,preferred_language:me.preferred_language});setProfile(true)}}><Avatar user={me} size="sm"/><span>{me.display_name}</span></button><button className="icon-btn" title="Log out" onClick={()=>{localStorage.removeItem('polyglot_token');setMe(null)}}><LogOut/></button></div></header>
 <main className="layout"><section className="welcome"><div><div className="eyebrow"><Globe2 size={14}/> GLOBAL CONVERSATION SPACE</div><h1>Ideas have no<br/><span>language barrier.</span></h1><p>Join the conversation in your language. Understand every perspective with instant translation.</p></div><div className="welcome-art"><div className="orbit orbit1">あ</div><div className="orbit orbit2">ع</div><div className="orbit orbit3">文</div><Globe2 size={82}/></div></section>
 <div className="content-grid"><section className="feed"><div className="section-heading"><div><h2>Community discussion</h2><p>Be curious. Be kind. Be understood.</p></div><span className="count-pill">{comments.length} conversations</span></div>
 <form className="composer" onSubmit={post}><div className="composer-head"><Avatar user={me}/><div><strong>Share your perspective</strong><small>Posting as @{me.username}</small></div></div><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="What would you like to discuss? Write in any language…" required maxLength="3000"/><div className="composer-foot"><label className="select-label">Posting language <select value={language} onChange={e=>setLanguage(e.target.value)}>{LANGS.map(l=><option key={l.v} value={l.v}>{l.n}</option>)}</select></label><span className="char-count">{body.length}/3000</span><button className="primary" disabled={!body.trim()}><Send size={15}/>Post comment</button></div></form>
 <div className="filters"><div className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search conversations…"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All languages</option>{LANGS.map(l=><option key={l.v} value={l.v}>{l.n}</option>)}</select></div>
 {comments.length===0?<div className="empty"><MessageCircle size={30}/><h3>No conversations found</h3><p>Start the discussion or try another search.</p></div>:comments.map(c=><CommentCard key={c.id} item={c} me={me} onRefresh={refresh} onNotice={notify}/>)}
 </section><aside className="sidebar"><div className="side-card profile-card"><div className="side-title">YOUR PROFILE <button onClick={()=>{setProfileForm({display_name:me.display_name,avatar_url:me.avatar_url,location:me.location,preferred_language:me.preferred_language});setProfile(true)}}><Pencil size={14}/></button></div><Avatar user={me} size="lg"/><h3>{me.display_name}</h3><p>@{me.username}</p><div className="profile-location"><MapPin size={14}/>{me.location||'Add your location'}</div><div className="preferred"><span>Preferred language</span><strong>{langName(me.preferred_language)}</strong></div></div>
 <div className="side-card"><div className="side-title">MENTION NOTIFICATIONS <Bell size={15}/></div>{notifications.length===0?<p className="side-muted">When someone mentions you with @username, it will appear here.</p>:notifications.slice(0,5).map(n=><div className="notice-item" key={n.id}><Avatar user={n.actor} size="xs"/><span><b>@{n.actor.username}</b> mentioned you: {n.comment_preview}</span></div>)}</div>
 <div className="side-card tips"><div className="side-title"><AtSign size={15}/> QUICK TIPS</div><p>• Mention people with <b>@username</b></p><p>• Translate any comment into your preferred language</p><p>• Reply to keep conversations threaded</p><p>• Update your preferred language in your profile</p></div>
 <div className="side-footer">Made for conversations without borders.<br/>Polyglot Comments · Portfolio Edition</div></aside></div></main>
 {notice&&<div className="toast" onClick={()=>setNotice('')}>{notice}<X size={15}/></div>}
 {profile&&<div className="modal-backdrop"><form className="modal" onSubmit={saveProfile}><button type="button" className="modal-close" onClick={()=>setProfile(false)}><X/></button><h2>Edit profile</h2><p className="muted">Help people know who they're talking to.</p>{[['display_name','Display name'],['avatar_url','Profile picture URL'],['location','Location']].map(([k,l])=><label key={k}>{l}<input value={profileForm[k]||''} onChange={e=>setProfileForm({...profileForm,[k]:e.target.value})} placeholder={l}/></label>)}<label>Preferred language<select value={profileForm.preferred_language||'en'} onChange={e=>setProfileForm({...profileForm,preferred_language:e.target.value})}>{LANGS.map(l=><option key={l.v} value={l.v}>{l.n}</option>)}</select></label><button className="primary full">Save changes</button></form></div>}
 </div>
}

const $=s=>document.querySelector(s);
const api=async(url,options={})=>{const r=await fetch('/api'+url,{credentials:'same-origin',headers:{'Content-Type':'application/json',...(options.headers||{})},...options});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');return d;};
const data=form=>Object.fromEntries(new FormData(form).entries());
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500);};
function show(user){$('#loginPanel').classList.add('hidden');$('#dashboard').classList.remove('hidden');$('#identity').textContent='Signed in: '+user.name;}
async function load(){
 const [stats,movies,shows,bookings,users,theatres]=await Promise.all([api('/admin/stats'),api('/admin/movies'),api('/admin/shows'),api('/admin/bookings'),api('/admin/users'),api('/admin/theatres')]);
 $('#stats').innerHTML=[['Active movies',stats.movies],['Confirmed bookings',stats.bookings],['Demo revenue','₹'+Number(stats.revenue).toFixed(2)],['Registered users',stats.users]].map(x=>'<div class="stat"><small>'+esc(x[0])+'</small><strong>'+esc(x[1])+'</strong></div>').join('');
 $('#movieList').innerHTML=movies.map(m=>'<div class="compact-item"><span><b>'+esc(m.title)+'</b><br><small>'+esc(m.genre)+' · '+(m.is_active?'Active':'Archived')+'</small></span><button class="btn outline" data-archive="'+m.id+'" '+(!m.is_active?'disabled':'')+'>Archive</button></div>').join('');
 $('#movieSelect').innerHTML=movies.filter(m=>m.is_active).map(m=>'<option value="'+m.id+'">'+esc(m.title)+'</option>').join('');
 $('#theatreSelect').innerHTML=theatres.map(t=>'<option value="'+t.id+'">'+esc(t.name)+' — '+esc(t.city)+'</option>').join('');
 $('#showList').innerHTML=shows.slice(0,10).map(s=>'<div class="compact-item"><span><b>'+esc(s.movie_title)+'</b><br><small>'+esc(s.theatre_name)+' · '+esc(s.show_date)+' '+esc(String(s.show_time).slice(0,5))+'</small></span><b>₹'+esc(s.ticket_price)+'</b></div>').join('');
 $('#bookings').innerHTML=bookings.map(b=>'<tr><td>'+esc(b.booking_code)+'</td><td>'+esc(b.customer_name)+'</td><td>'+esc(b.movie_title)+'</td><td>'+esc(b.show_date)+' '+esc(String(b.show_time).slice(0,5))+'</td><td>'+esc(b.seat_numbers)+'</td><td>₹'+esc(b.total_amount)+'</td><td>'+esc(b.status)+'</td></tr>').join('')||'<tr><td colspan="7">No reservations yet.</td></tr>';
 $('#users').innerHTML=users.map(u=>'<tr><td>'+esc(u.name)+'</td><td>'+esc(u.email)+'</td><td>'+esc(u.role)+'</td><td>'+esc(u.created_at)+'</td></tr>').join('')||'<tr><td colspan="4">No accounts yet.</td></tr>';
}
$('#loginForm').onsubmit=async e=>{e.preventDefault();$('#loginError').textContent='';try{const user=(await api('/login',{method:'POST',body:JSON.stringify(data(e.target))})).user;if(user.role!=='admin'){await api('/logout',{method:'POST'});throw Error('This account is not an administrator. Promote it in MySQL Workbench first.');}show(user);await load();}catch(err){$('#loginError').textContent=err.message;}};
$('#movieForm').onsubmit=async e=>{e.preventDefault();try{await api('/admin/movies',{method:'POST',body:JSON.stringify(data(e.target))});e.target.reset();toast('Movie added.');await load();}catch(err){toast(err.message);}};
$('#showForm').onsubmit=async e=>{e.preventDefault();try{await api('/admin/shows',{method:'POST',body:JSON.stringify(data(e.target))});toast('Screening created.');await load();}catch(err){toast(err.message);}};
$('#movieList').addEventListener('click',async e=>{const id=e.target.dataset.archive;if(!id)return;if(!confirm('Archive this movie from the public catalogue?'))return;try{await api('/admin/movies/'+id,{method:'DELETE'});toast('Movie archived.');await load();}catch(err){toast(err.message);}});
$('#refresh').onclick=()=>load().catch(e=>toast(e.message));
$('#logout').onclick=async()=>{try{await api('/logout',{method:'POST'});}finally{location.href='/';}};
(async()=>{try{const {user}=await api('/me');if(user?.role==='admin'){show(user);await load();}}catch(e){console.warn(e);}})();
const players = [
  {id:'kieunhien', name:'Kiều Nhiên', color:'#d9a75d', initials:'KN'},
  {id:'havu', name:'Hạ Vũ', color:'#a76a61', initials:'HV'},
  {id:'lamtich', name:'Lâm Tích', color:'#8ea9a0', initials:'LT'},
  {id:'bachsa', name:'Bạch Sa', color:'#ad91b5', initials:'BS'},
  {id:'ninan', name:'Ninh An', color:'#c38b63', initials:'NA'},
  {id:'thamdo', name:'Thẩm Độ', color:'#8da0bd', initials:'TĐ'}
];
const demoAccounts = [
  {id:'gm', label:'GM / Quản trò', pin:'130409'},
  {id:'kieunhien', label:'Kiều Nhiên', pin:'1101'},
  {id:'havu', label:'Hạ Vũ', pin:'1102'},
  {id:'lamtich', label:'Lâm Tích', pin:'1103'},
  {id:'bachsa', label:'Bạch Sa', pin:'1104'},
  {id:'ninan', label:'Ninh An', pin:'1105'},
  {id:'thamdo', label:'Thẩm Độ', pin:'1106'}
];

const card = (id, round, kind, title, body, extra={}) => ({id, round, kind, title, body, ...extra});
const cards = [
  card('V1-01',1,'public','Biên bản khám nông thi thể','Thi thể nằm co trên nền lửa nông sau bàn thờ, toàn thân phủ muội đen. Kiểm tra bước đầu: trong phổi không có muội than. Vùng môi, vòm họng và thực quản có vết bỏng hóa chất đậm (xút). Do hàm nạn nhân đang co cứng vì bỏng và lớp muội bám dày, lúc này mới khám nông được vùng mặt và vòm họng (chưa kiểm tra được sâu trong hàm hay cổ tay dưới lớp muội).'),
  card('V1-02',1,'public','Lễ phục nhà họ Hạc','Bộ lễ phục nghi lễ quen thuộc của quản đốc Hạc thị, cháy sém phần bề mặt do tiếp xúc lửa nông. Vải áo vẫn còn nguyên mảng lớn, thấm mùi khói ẩm lẫn mùi xút hăng cay bám rát cổ họng.'),
  card('V1-03',1,'public','Nhẫn lễ bằng bạc','Chiếc nhẫn bạc trơn dùng trong nghi lễ Trả Tro, nằm trên ngón tay thi thể. Mặt nhẫn không có dấu ấn cá nhân hay khảm đá.'),
  card('V1-04',1,'public','Đôi hài nghi lễ','Đôi hài vải đen dùng khi hành lễ của quản đốc Hạc thị, được đặt gọn ngay cạnh thi thể trên sàn đá — bề mặt còn sạch, hầu như chưa bị ngọn lửa bén tới.'),
  card('V1-05',1,'public','Khu lửa nông sau bàn thờ','Hố lửa nghi lễ sau bàn thờ vẫn còn ấm hơi than, tro phủ mỏng và có mùi khói gỗ trộn lẫn mùi hóa chất hăng nồng. Bề mặt xung quanh có dấu vết bị cời vội để đặt thi thể lên trên.'),
  card('V1-06',1,'public','Cửa chính Miếu Tro','Cánh cửa gỗ dày của gian chính bị cài chốt khóa từ phía trong. Cả nhóm phải hợp sức húc bật chốt mới vào được bên trong vào lúc 22:00.'),
  card('V1-07',1,'public','Mẫu A — Tro khu lễ','Mẫu tro lấy ngay quanh khu lửa nghi lễ trong miếu. Thoạt nhìn giống tro nhang và giấy cúng thông thường, nhưng có sắc xám lợn cợn bất thường và thoảng mùi cay nhẹ khi đưa gần.',{kind:'prop',sample:'MẪU A'}),
  card('V1-08',1,'public','Mẫu B — Tro công nghiệp chuẩn','Mẫu tro tiêu chuẩn thu từ khu lò xử lý than nhà máy Hạc thị: giàu muối, lẫn nhiều vỏ trấu và có hàm lượng xút cao. (Không sử dụng khái niệm “tro cốt thật”.)',{kind:'prop',sample:'MẪU B'}),

  card('V2-01',2,'public','Dây chuông & cụm ròng rọc','Cơ cấu chuông Miếu Tro vận hành bằng quả nặng thả chậm. Tại cụm ròng rọc khuất mưa ở mặt sau tháp chuông, sợi dây điều khiển bị cắt đứt bằng dụng cụ nhỏ ngay sau tiếng thứ 12 — khiến tiếng chuông thứ 13 khựng bặt.'),
  card('V2-02',2,'public','Lời khai người coi lễ già','Ông lão ngồi canh nhịp ở tầng chuông dưới khai: “Chuông đang đổ đều bỗng khựng phăng sau tiếng thứ mười hai. Từ chỗ tôi ngồi không thể nhìn thấy cụm ròng rọc mặt sau, trời mưa tối quá nên cũng không thấy ai lướt qua sân.”'),
  card('V2-03',2,'public','Vết nhựa thông trên dây','Quanh mép vết cắt trên dây chuông dính một vệt nhựa thông khô. Đây là vật liệu khá phổ biến ở trấn Mộc Tro — người ta thường dùng nó để bảo quản giấy cũ, chế tác xưởng đèn hoặc bọc tay cầm dụng cụ kỹ thuật.'),
  card('V2-04',2,'public','Sổ mượn chìa khóa khu lò','Trích trang ghi chép đêm nay từ gian trực:\n• Ninh An: mượn 20:50, trả 21:20 — lý do: vào gian mẫu tro lấy mẫu hóa chất.\n• Hạ Vũ: mượn 21:32, chưa ghi giờ trả — lý do: mở cổng kiểm tra lối phía tây.'),
  card('V2-05',2,'public','Ghi chú khu lò & gian mẫu tro','Gian mẫu tro tuy nằm trong khuôn viên khu lò nhưng tách biệt hoàn toàn với gian sau Miếu Tro bởi bức tường dày. Giữa trời mưa lớn và tiếng tụng kinh đêm lễ, người đứng trong gian mẫu tro không thể nghe thấy âm thanh từ gian sau miếu.'),
  card('V2-06',2,'public','Cổng lối phía tây','Cánh cổng nhỏ mở trên tường bao phía tây, dẫn ra đường bảo trì cũ men ngoài sân miếu. Chốt cổng có dấu hiệu vừa bị mở gấp trong mưa tối nay.'),

  card('SỚ-3B',3,'prop','Tờ Sớ Niêm Hòm Phụ','SỚ NIÊM HÒM PHỤ\n\nChưa tròn đêm Vọng đã lui hai,\nLò khai trước họa mấy thu phai.\nNgười nằm suối cũ, sâu khôn hỏi,\nSáu số chôn chung đến tận mai.\n\nBa vế ba cặp, đủ sáu số; thiếu chục lấy Vô đứng trước.\n— Thủ kho cũ, đêm khép hòm.',{note:'Dán cạnh ổ khóa 6 vòng 130409.'}),
  card('3B-1',3,'public','Trích lục sổ hộ sinh cũ','Trạm y tế Mộc Tro xác nhận sản phụ họ Hạc sinh song thai nam:\n• Con thứ nhất: Hạc Văn Thịnh.\n• Con thứ hai: Hạc Văn Thanh (ra đời sau đúng một khắc).\n\nGhi chú lề: Gia đình họ Hạc giữ bản chính và yêu cầu không chép tên người con thứ vào danh sách công khai của xóm.'),
  card('3B-2',3,'public','Bệnh án nha khoa & chấn thương cũ','• Hạc Văn Thịnh: bọc răng vàng ở răng hàm phải; cổ tay trái bình thường, không có tiền sử gãy; gót chân trái có vết chai bỏng cũ.\n• Hạc Văn Thanh: gắn dây bạc nha khoa ở răng hàm trái; cổ tay trái từng gãy kín thời trẻ, bó lá lệch nên khớp hơi biến dạng và để lại sẹo lồi nhẹ.'),
  card('3B-3',3,'public','Tờ gạch tên hộ khẩu','Tên Hạc Văn Thanh bị gạch khỏi sổ hộ khẩu theo đơn gia đình với lý do “đã rời khỏi trấn” — hoàn toàn không có giấy chứng tử.\n\nGhi chú kiểm kê viết tay ở góc giấy: Hai năm sau ngày bị gạch tên, sổ kho vẫn ghi nhận có người giao cơm và thuốc vào căn phòng khóa kín phía sau nhà kho Hạc thị.'),
  card('3B-4',3,'public','Mẩu dặn của thủ kho cũ','“Nếu một ngày có kẻ nằm xuống mà ai cũng vội cúi đầu gọi tên người nhà họ Hạc — đừng tin vào bộ áo hay chiếc nhẫn. Cứ cạy lại hàm răng trong cùng và lau sạch cổ tay trái của người nằm đó.”'),
  card('V3-01',3,'public','Kết quả khám lại xác trong miếu','Sau khi cạy hàm đã co cứng vì xút và lau sạch lớp muội đen ở cổ tay:\n• Không có bọc răng vàng ở răng hàm phải — thay vào đó là dây bạc nha khoa gắn ở răng hàm trái.\n• Dọc cổ tay trái lộ rõ một sẹo lồi và phần khớp biến dạng nhẹ do vết gãy cũ không liền thẳng.',{trigger:'Chỉ phát khi nhóm đọc xong 3B và đòi khám lại xác.'}),
  card('V3-02',3,'gm','Mẩu giấy từ cổ tay áo lễ phục','(Nét chữ run, viết vội, cháy xém mất một góc bên phải)\n\n“Đèn giữ tên.”',{trigger:'GM rút ra sau khi nhóm chốt xác là Hạc Văn Thanh.',back:'GM GIỮ RIÊNG • LỚP LÓT ÁO'}),
  card('V3-03',3,'public','Biến đổi của chiếc đèn đen','Khoảnh khắc chiếc đèn đen chạm xuống sát tập hồ sơ gạch tên Hạc Văn Thanh, một luồng khí lạnh buốt tê tay lập tức tỏa ra từ thân đèn. Mặt kính phủ mờ một lớp sương lạnh dù không khí trong miếu vẫn còn hơi ấm của lửa than.',{trigger:'Phát khi Kiều Nhiên đặt chiếc đèn đen cạnh hồ sơ Thanh.'}),

  card('ĐÈN-01',4,'gm','Mảnh sổ cuối cùng của Hạ Miên','TRANG SỔ CÂN TRO — HẠ MIÊN\n\nGhi chép đối chiếu lượng tro đầu vào và lượng tro xả ra: phát hiện thất thoát lớn tro công nghiệp chưa qua xử lý tại nhà máy Hạc thị.\n\nNgười ký duyệt và trực tiếp phụ trách lò đêm biến cố: Hạc Văn Thịnh — Quản đốc Hạc thị.',{trigger:'Giấu trong đáy kép trám sáp của chiếc đèn đen.',back:'ĐÁY KÉP ĐÈN ĐEN'}),
  card('V4-01',4,'public','Thi thể thứ hai trong đường tro','Nằm co quắp gần cuối khoang đường tro dưới nền miếu: Hạc Văn Thịnh — hàm phải có bọc răng vàng, cổ tay trái nguyên vẹn không gãy, gót chân trái mang vết chai bỏng cũ. Nguyên nhân chết: ngộ độc khí CO từ khói than khu lửa nông + bồ hóng ẩm + thiếu oxy. Thời điểm tắt thở ước tính khoảng 21:48 (chừng 8 phút sau khi nguồn thông khí bị bịt kín).'),
  card('V4-02',4,'public','Dấu chân trần & vệt kéo hẹp','Dọc cửa sắt dưới bàn thờ vào trong hầm có dấu chân trần hằn vết chai bỏng cũ ở gót trái (khớp với đôi hài để lại cạnh xác Thanh). Trên nền bụi không có dấu kéo xác người, chỉ có một vệt kéo hẹp dài do quai túi sổ quệt bụi.'),
  card('V4-03',4,'public','Mảnh đá đen nhẫn ấn riêng','Rơi giữa đoạn hẹp trong lòng đường tro: một mảnh đá đen vỡ từ chiếc nhẫn ấn cá nhân của quản đốc Hạc Văn Thịnh — hoàn toàn tách biệt với chiếc nhẫn lễ bằng bạc đeo trên tay Hạc Văn Thanh.'),
  card('V4-04',4,'public','Quyển sổ cháy dở mép','Nằm ngay cạnh xác Hạc Văn Thịnh. Các trang giấy thấm ẩm dầu đèn và mồ hôi nên khi bị đem ra đốt (ước chừng khoảng 21:15 đêm nay) chỉ kịp cháy xém mép. Trang mở ra có bảng ghi chép tỷ lệ hóa chất công nghiệp — người có chuyên môn hóa chất có thể kiểm chứng kỹ nội dung này.'),
  card('V4-05',4,'public','Khe thông gió & vết cào trong khoang','Sát trần khoang giữa có một khe thông gió nối thẳng xuống từ khu lửa nông phía sau bàn thờ — kéo khói than và khí độc tràn xuống hầm khi cửa xả bị bít. Mặt đất và vách quanh cửa xả chi chít vết cào tuyệt vọng của người bị nhốt.'),
  card('V4-06',4,'public','Hiện trạng cửa xả sườn núi','Tại miệng cửa xả dưới chân dốc sau tháp chuông: tay kéo phía trong đã bị tháo mất từ trước (không phải dấu bẻ gãy vội trong đêm nay); trong khi đó chốt hãm phía ngoài đang bị gài đóng chặt.'),
  card('V4-07',4,'public','Mẫu C — Bụi đường tro','Mẫu bụi thu ngay trong lòng khoang đường tro: đậm đặc cặn muội than và bồ hóng ẩm do khói từ khu lửa nông tràn xuống quyện lại.',{kind:'prop',sample:'MẪU C'}),
  card('V4-08',4,'public','Mẫu D — Bùn tro ẩm cửa xả','Mẫu bùn thu ngay mặt ngoài cửa xả sườn núi: đất sét ẩm sườn dốc lẫn cặn tro xả lâu ngày.',{kind:'prop',sample:'MẪU D'}),
  card('V4-09',4,'public','Vết bùn tro ẩm trên gấu áo Hạ Vũ','Trên gấu áo Hạ Vũ dính một vệt bùn tro ẩm có dạng tương tự Mẫu D tại cửa xả sườn núi.\n\nLưu ý khách quan của hiện trường: Vết bùn này chỉ chứng minh người mặc chiếc áo từng đứng ở cửa xả sườn núi — nó không tự xác định được thời điểm nào trong đêm.'),
  card('KÍN-BS',4,'secret','Ký ức khoảnh khắc chuông 12','“Khi chuông dừng ở tiếng thứ mười hai, Hạ Vũ không đứng cùng nhóm. Cô xuất hiện lại sau khi tiếng vọng cuối cùng tắt.”\n\n(Bạn có toàn quyền quyết định lúc chia sẻ thông tin này.)',{assignedTo:'bachsa',trigger:'Trao kín cho Bạch Sa ngay khi mở đầu Vòng 4.'}),
  card('KÍN-NA',4,'secret','Xác nhận hóa chất trên sổ cháy dở','“Con số và tên hợp chất trên trang sổ cháy dở của Hạc Thịnh ghi đúng loại xút công nghiệp đậm đặc đã dùng giết nạn nhân trong miếu — trùng khớp nồng độ Mẫu B.”',{assignedTo:'ninan',trigger:'Chỉ trao cho Ninh An khi cô kiểm tra V4-04.'}),

  card('V5-01',5,'gm','Lời đáp cuối của chiếc đèn đen','Tên.',{trigger:'GM đặt ngửa ra giữa bàn sau câu hỏi cuối cùng của Kiều Nhiên.',back:'VÒNG 5 • BÌNH MINH'})
];

const roundNames = {0:'Tổng quan',1:'Vòng 1 · Tro còn ấm',2:'Vòng 2 · Chuông thiếu một tiếng',3:'Hòm phụ 3B & Vòng 3',4:'Vòng 4 · Đường tro',5:'Vòng 5 · Lời đáp cuối'};
const kindNames = {public:'CÔNG KHAI',secret:'THẺ KÍN',gm:'GM GIỮ',prop:'ĐẠO CỤ'};
const kindColors = {public:'var(--public)',secret:'var(--secret)',gm:'var(--gm)',prop:'var(--prop)'};
const stateKey = 'tro-tan-tra-mang-state-v1';
const defaultState = {opened:{}, round:0, filter:'all', viewer:'kieunhien', gmMode:true, playerNames:{}, notes:[], formA:{}, formB:'', pnl:{}, session:null, roomCode:'TRO-130409'};
let state = loadState();
let supabaseClient = null;
let syncChannel = null;
let applyingRemote = false;
let realtimeGen = 0;

// Luôn tạo bản sao mới, để không sửa nhầm các object lồng nhau (opened, notes…) của defaultState.
function freshState(){return JSON.parse(JSON.stringify(defaultState))}
function loadState(){try{return {...freshState(),...JSON.parse(localStorage.getItem(stateKey)||'{}')}}catch{return freshState()}}
function setSync(text, cls=''){const el=document.getElementById('syncState');if(el){el.textContent=text;el.className=`sync-state ${cls}`}}
function sharedState(){const {session,gmMode,viewer,filter,...shared}=state;return shared}
async function pushRemote(){
  if(!supabaseClient||applyingRemote)return;
  setSync('Đang đồng bộ…','busy');
  const {error}=await supabaseClient.from('room_states').upsert({room_code:state.roomCode||'TRO-130409',state:sharedState(),updated_at:new Date().toISOString()},{onConflict:'room_code'});
  if(error)setSync('Lỗi đồng bộ','');else setSync('Đã đồng bộ','online');
}
// Chỉ ghi máy này, không đẩy lên phòng (dùng cho trạng thái riêng: phiên, chế độ GM).
function saveLocal(){localStorage.setItem(stateKey,JSON.stringify(state))}
function saveState(){localStorage.setItem(stateKey,JSON.stringify(state)); const el=document.getElementById('saveState'); if(el){el.textContent='Đã lưu '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}); setTimeout(()=>el.textContent='Đã lưu cục bộ',1800)} if(!applyingRemote)pushRemote()}
async function initRealtime(){
  if(!window.supabase||!window.SUPABASE_URL||!window.SUPABASE_ANON_KEY){setSync('Chưa nối mạng','');return}
  const gen=++realtimeGen; const room=state.roomCode||'TRO-130409';
  try{
    if(syncChannel&&supabaseClient){const old=syncChannel;syncChannel=null;await supabaseClient.removeChannel(old)}
    if(gen!==realtimeGen)return;
    supabaseClient=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
    const {data,error}=await supabaseClient.from('room_states').select('state').eq('room_code',room).maybeSingle();
    if(gen!==realtimeGen)return; // Đã có lần kết nối mới hơn (ví dụ vừa đăng nhập phòng khác).
    if(error)throw error;
    if(data?.state){const session=state.session;const viewer=state.viewer;const gmMode=state.gmMode;state={...state,...data.state,session,viewer,gmMode,roomCode:room};localStorage.setItem(stateKey,JSON.stringify(state));render()}
    else if(state.session?.id==='gm')await pushRemote();
    syncChannel=supabaseClient.channel(`room-state-${room}`).on('postgres_changes',{event:'*',schema:'public',table:'room_states',filter:`room_code=eq.${room}`},payload=>{
      if(!payload.new?.state||room!==state.roomCode)return; applyingRemote=true; const session=state.session;const viewer=state.viewer;const gmMode=state.gmMode;state={...state,...payload.new.state,session,viewer,gmMode,roomCode:room};localStorage.setItem(stateKey,JSON.stringify(state));render();applyingRemote=false;
    }).subscribe(status=>{if(status==='SUBSCRIBED')setSync('Đã nối mạng','online');else if(status==='CHANNEL_ERROR')setSync('Lỗi kênh mạng','')});
  }catch(err){console.warn('Supabase sync unavailable',err);setSync('Lỗi cấu hình','')}
}
function getPlayers(){return players.map(p=>({...p,name:state.playerNames[p.id]||p.name}))}
function getCard(id){return cards.find(c=>c.id===id)}
// Quyền GM dựa trên phiên đăng nhập, không chỉ dựa vào công tắc giao diện.
function isGM(){return state.session?.role==='gm'}
function gmView(){return isGM()&&state.gmMode}
// Người chơi luôn xem bằng chính nhân vật của mình; chỉ GM được đổi góc nhìn để xem thử.
function currentViewer(){return state.session?.role==='player'?state.session.id:state.viewer}
function isVisible(c){if(gmView())return true;if(c.kind==='gm')return false;if(c.kind==='secret'&&c.assignedTo!==currentViewer())return false;return true}
function isOpen(c){return !!state.opened[c.id]}
function currentName(){return getPlayers().find(p=>p.id===state.viewer)?.name||'người chơi'}

function renderSidebar(){
  document.querySelectorAll('.round').forEach(b=>b.classList.toggle('active',Number(b.dataset.round)===state.round));
  const list=document.getElementById('playerList'); list.innerHTML=getPlayers().map(p=>`<div class="player-row" data-viewer="${p.id}"><span class="avatar" style="background:${p.color}">${p.initials}</span><span>${escapeHtml(p.name)}</span><span class="online"></span></div>`).join('');
  list.querySelectorAll('[data-viewer]').forEach(el=>el.addEventListener('click',()=>{if(!isGM())return; state.viewer=el.dataset.viewer; if(!state.gmMode)render();}));
  document.getElementById('gmMode').checked=gmView();
  document.querySelector('.switch-row').style.display=isGM()?'':'none';
}

function applySession(){
  const screen=document.getElementById('authScreen');
  if(state.session){
    screen.style.display='none';
    document.getElementById('roomCode').textContent=state.roomCode||'TRO-130409';
    const label=state.session.id==='gm'?'GM / Quản trò':getPlayers().find(p=>p.id===state.session.id)?.name||state.session.id;
    document.getElementById('sessionLabel').textContent=`Đang vào: ${label}`;
    document.getElementById('drawerWho').textContent=label;
  } else {
    screen.style.display='grid';
    document.getElementById('sessionLabel').textContent='';
    document.getElementById('drawerWho').textContent='';
    setDrawer(false);setView('cards');
  }
}

// ---- Điều hướng điện thoại dọc: thanh dưới + ngăn "Thêm" ----
const mobileMQ=window.matchMedia('(max-width: 760px)');
function setView(view){
  document.body.dataset.view=view;
  document.querySelectorAll('#bottomNav [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
}
function setDrawer(open){
  document.body.classList.toggle('drawer-open',open);
  document.getElementById('moreBtn').setAttribute('aria-expanded',String(open));
}
// Trên điện thoại, các nút Đăng xuất / Xuất / In chuyển vào ngăn "Thêm"; trên máy tính ở thanh trên.
function placeTopActions(){
  const target=mobileMQ.matches?document.getElementById('drawerActions'):document.querySelector('.top-actions');
  ['logoutBtn','exportBtn','printBtn'].forEach(id=>target.append(document.getElementById(id)));
}
function initMobileNav(){
  document.querySelectorAll('#bottomNav [data-view]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.view==='more'){setDrawer(!document.body.classList.contains('drawer-open'));return}
    setDrawer(false);setView(b.dataset.view);window.scrollTo(0,0);
  }));
  document.getElementById('drawerClose').onclick=()=>setDrawer(false);
  document.getElementById('drawerBackdrop').onclick=()=>setDrawer(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)});
  mobileMQ.addEventListener('change',()=>{placeTopActions();if(!mobileMQ.matches)setDrawer(false)});
  placeTopActions();setView('cards');
}

function renderNotes(){
  const box=document.getElementById('notesList');if(!box)return;
  const notes=state.notes||[];
  box.innerHTML=notes.length?notes.slice().reverse().map(n=>`<article class="note-item"><div class="note-time">${escapeHtml(n.time||'')}</div>${n.title?`<h4>${escapeHtml(n.title)}</h4>`:''}${n.body?`<p>${escapeHtml(n.body)}</p>`:''}</article>`).join(''):'<div class="empty">Chưa có ghi chú nào.</div>';
}

function initAuth(){
  const select=document.getElementById('authAccount');
  select.innerHTML=demoAccounts.map(a=>`<option value="${a.id}">${a.label}</option>`).join('');
  document.getElementById('authRoom').value=state.roomCode||'TRO-130409';
  document.getElementById('loginBtn').onclick=()=>{
    const room=document.getElementById('authRoom').value.trim().toUpperCase()||'TRO-130409';
    const account=demoAccounts.find(a=>a.id===select.value); const pin=document.getElementById('authPin').value.trim();
    if(!account||pin!==account.pin){document.getElementById('pinHelp').hidden=false;document.getElementById('pinHelp').textContent='PIN chưa đúng. Hỏi GM để lấy PIN của bạn.';return}
    document.getElementById('pinHelp').hidden=true;document.getElementById('authPin').value='';
    // Vào phòng khác thì bỏ dữ liệu của phòng cũ để không mang sang phòng mới.
    if(room!==state.roomCode)state={...freshState(),filter:state.filter,viewer:state.viewer};
    state.roomCode=room;state.session={id:account.id,role:account.id==='gm'?'gm':'player'};state.viewer=account.id==='gm'?state.viewer:account.id;state.gmMode=account.id==='gm';
    // Chỉ lưu trên máy; initRealtime lấy trạng thái phòng từ server trước, không đẩy đè lên.
    saveLocal();applySession();render();initRealtime();
  };
}

function visibleFilteredCards(){
  const q=(document.getElementById('searchInput')?.value||'').trim().toLowerCase();
  return cards.filter(c=>{
    if(state.round && c.round!==state.round)return false;
    if(state.filter!=='all'&&c.kind!==state.filter)return false;
    if(!isVisible(c))return false;
    return !q||[c.id,c.title,c.body,c.sample||''].join(' ').toLowerCase().includes(q);
  });
}

function renderCards(){
  const grid=document.getElementById('cardsGrid'); const list=visibleFilteredCards();
  if(!list.length){grid.innerHTML='<div class="empty">Không có thẻ nào khớp bộ lọc hiện tại.</div>';return}
  grid.innerHTML=list.map(c=>{
    const open=isOpen(c); const locked=!open && !gmView();
    const preview=open||gmView()?c.body:'Thẻ đang đóng — GM chưa mở hoặc chưa trao kín.';
    const assigned=c.assignedTo?getPlayers().find(p=>p.id===c.assignedTo)?.name:'';
    return `<article class="card ${locked?'locked':''}" style="--card-color:${kindColors[c.kind]}">
      <div class="card-top"><span class="card-code">${c.id}</span><span class="badge">${kindNames[c.kind]}</span></div>
      <h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(preview)}</p>
      <div class="card-footer"><span>${assigned?`Trao: ${escapeHtml(assigned)}`:(c.sample||c.trigger||roundNames[c.round])}</span><button class="open-btn" data-card="${c.id}">${open?'Xem thẻ':'Mở thẻ'}</button></div>
    </article>`;
  }).join('');
  grid.querySelectorAll('[data-card]').forEach(b=>b.addEventListener('click',()=>openCard(b.dataset.card)));
}

function renderStats(){
  const opened=cards.filter(c=>isOpen(c)).length; const pub=cards.filter(c=>c.kind==='public'&&isOpen(c)).length; const secret=cards.filter(c=>c.kind==='secret'&&isOpen(c)).length;
  document.getElementById('openedCount').textContent=opened; document.getElementById('publicCount').textContent=pub; document.getElementById('secretCount').textContent=secret; document.getElementById('currentRoundLabel').textContent=roundNames[state.round];
  document.getElementById('viewTitle').textContent=state.round?roundNames[state.round]:'Tất cả manh mối';
  document.getElementById('viewSubtitle').textContent=state.round?`Đang điều phối ${cards.filter(c=>c.round===state.round).length} thẻ của tiến trình này.`:'Mở thẻ công khai theo tiến trình; thẻ kín chỉ hiện khi GM trao.';
}

function openCard(id){
  const c=getCard(id); if(!c||!isVisible(c))return; const gm=gmView();
  if(!isOpen(c)&&gm){state.opened[id]=true;saveState();render();}
  const open=isOpen(c); const revealed=gm||open; const assigned=c.assignedTo?getPlayers().find(p=>p.id===c.assignedTo)?.name:'';
  document.getElementById('dialogContent').innerHTML=`<div class="modal-inner"><button class="close" data-close="cardDialog">×</button><div class="section-kicker">${c.id} · ${kindNames[c.kind]}</div><h3>${escapeHtml(c.title)}</h3><div class="detail-meta"><span>${roundNames[c.round]}</span>${assigned?`<span>Trao cho ${escapeHtml(assigned)}</span>`:''}${c.sample?`<span>${c.sample}</span>`:''}</div><div class="detail-body">${revealed?escapeHtml(c.body):'Thẻ này đang đóng. GM hãy mở thẻ hoặc trao đúng người chơi.'}</div>${gm&&c.trigger?`<div class="detail-note">${escapeHtml(c.trigger)}</div>`:''}<div class="dialog-actions">${gm&&!open?`<button class="primary" id="revealInDialog">Mở thẻ</button>`:''}<button class="ghost" data-close="cardDialog">Đóng</button></div></div>`;
  document.getElementById('cardDialog').showModal();
  document.querySelectorAll('[data-close]').forEach(x=>x.onclick=()=>document.getElementById(x.dataset.close).close());
  document.getElementById('revealInDialog')?.addEventListener('click',()=>{state.opened[id]=true;saveState();document.getElementById('cardDialog').close();render();openCard(id)});
}

function renderForms(active='a'){
  document.querySelectorAll('.form-tab').forEach(b=>b.classList.toggle('active',b.dataset.form===active)); const area=document.getElementById('formArea');
  if(active==='a'){
    const qs=['Người chết trong Miếu Tro là ai? Vì sao hắn chết trước khi bị thiêu?','Hạc Văn Thịnh chết ở đâu và bằng cơ chế nào?','Ai đã gài chốt hãm cửa xả ngoài? Chiếc chuông bị phá ra sao để tạo khoảng lặng?','Vai trò thật của Thẩm Độ trong đêm biến cố 13 năm trước là gì?','Lễ Trả Tro thật sự là gì? Bóng trong chiếc đèn đen là ai — và điều người đó thật sự muốn nhất là gì?'];
    area.innerHTML=`<div class="form-panel"><div class="form-head"><h3>Phiếu A — Khôi phục vụ án</h3><span class="muted">Cả nhóm thống nhất · 4 phút</span></div>${qs.map((q,i)=>`<div class="question"><label>${i+1}. ${q}</label><textarea data-a="${i}" rows="2">${escapeHtml(state.formA[i]||'')}</textarea></div>`).join('')}<label class="choice"><input type="checkbox" id="callHami" ${state.formA.callHami?'checked':''}/> Chốt bắt buộc: gọi tên thật “Hạ Miên”</label><button class="primary save-form" id="saveFormA">Lưu Phiếu A</button></div>`;
    document.getElementById('saveFormA').onclick=()=>{document.querySelectorAll('[data-a]').forEach(x=>state.formA[x.dataset.a]=x.value);state.formA.callHami=document.getElementById('callHami').checked;saveState();toast('Đã lưu Phiếu A');};
  } else if(active==='b'){
    area.innerHTML=`<div class="form-panel"><div class="form-head"><h3>Phiếu B — Quyết định của những người ở lại</h3><span class="muted">Cả bàn chọn 1 hướng · 3 phút</span></div><div class="choice-row">${['GIAO NỘP: Công khai tội của Hạc Văn Thịnh và đưa Hạ Vũ ra trước pháp luật; bốn mắt xích che đậy năm xưa có thể vẫn tiếp tục im lặng.','CHE GIẤU: Công khai tội của Hạc Văn Thịnh, trả lại tên thật cho nạn nhân cũ, nhưng giữ kín hành động của Hạ Vũ trong bóng đêm.','PHÁN XÉT: Trải phẳng toàn bộ hồ sơ ra trước công luận — Hạc Văn Thịnh, Hạ Vũ, Lâm Tích, Bạch Sa, Ninh An và Thẩm Độ đều phải đối diện phần trách nhiệm của chính mình.'].map((x,i)=>`<label class="choice"><input type="radio" name="choiceB" value="${i+1}" ${state.formB==i+1?'checked':''}/> ${i+1} — ${x}</label>`).join('')}</div><button class="primary save-form" id="saveFormB">Lưu quyết định</button></div>`;
    document.getElementById('saveFormB').onclick=()=>{state.formB=document.querySelector('input[name=choiceB]:checked')?.value||'';saveState();toast('Đã lưu Phiếu B');};
  } else {
    area.innerHTML=`<div class="form-panel"><div class="form-head"><h3>Phiếu năng lực</h3><span class="muted">6 người × 5 vòng</span></div><div class="pnl-select">${getPlayers().map(p=>`<button data-pnl="${p.id}" class="${(state.pnl.player||'kieunhien')===p.id?'active':''}">${escapeHtml(p.name)}</button>`).join('')}</div><div id="pnlBox"></div></div>`;
    area.querySelectorAll('[data-pnl]').forEach(b=>b.onclick=()=>{state.pnl.player=b.dataset.pnl;saveState();renderForms('pnl')}); renderPnlBox();
  }
}
function renderPnlBox(){const box=document.getElementById('pnlBox');if(!box)return;const pid=state.pnl.player||'kieunhien';const val=state.pnl[pid]||{};box.innerHTML=`<div class="pnl-box"><label>Vòng hiện tại<textarea id="pnlRound" placeholder="Vòng 1 / Vòng 2…">${escapeHtml(val.round||'')}</textarea></label><label>Mục tiêu / Cặp / Mẫu tro<textarea id="pnlGoal" placeholder="Ghi mục tiêu kín…">${escapeHtml(val.goal||'')}</textarea></label><label>Câu hỏi cụ thể<textarea id="pnlQuestion" placeholder="Câu hỏi muốn đem về bàn…">${escapeHtml(val.question||'')}</textarea></label><label>GM trả kết quả kín<textarea id="pnlAnswer" placeholder="GM điền sau khi trả kết quả…">${escapeHtml(val.answer||'')}</textarea></label></div><button class="primary save-form" id="savePnl">Lưu Phiếu năng lực</button>`;document.getElementById('savePnl').onclick=()=>{state.pnl[pid]={round:document.getElementById('pnlRound').value,goal:document.getElementById('pnlGoal').value,question:document.getElementById('pnlQuestion').value,answer:document.getElementById('pnlAnswer').value};saveState();toast('Đã lưu PNL');}}

function render(){renderSidebar();renderStats();renderCards();renderNotes();renderForms(window.activeForm||'a');}
function escapeHtml(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function toast(msg){const old=document.querySelector('.toast');old?.remove();const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2200)}

document.querySelectorAll('.round').forEach(b=>b.addEventListener('click',()=>{state.round=Number(b.dataset.round);saveState();render()}));
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{state.filter=b.dataset.filter;document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderCards()}));
document.querySelectorAll('.form-tab').forEach(b=>b.addEventListener('click',()=>{window.activeForm=b.dataset.form;renderForms(window.activeForm)}));
document.getElementById('searchInput').addEventListener('input',renderCards);
document.getElementById('gmMode').addEventListener('change',e=>{if(!isGM()){e.target.checked=false;return}state.gmMode=e.target.checked;saveLocal();render()});
document.getElementById('editPlayers').onclick=()=>{const box=document.getElementById('playerEditor');box.innerHTML=getPlayers().map(p=>`<div class="player-edit-row"><span class="avatar" style="background:${p.color}">${p.initials}</span><input data-edit-player="${p.id}" value="${escapeHtml(p.name)}" /></div>`).join('');document.getElementById('playersDialog').showModal()};
document.getElementById('savePlayers').onclick=()=>{document.querySelectorAll('[data-edit-player]').forEach(x=>state.playerNames[x.dataset.editPlayer]=x.value.trim()||players.find(p=>p.id===x.dataset.editPlayer).name);saveState();document.getElementById('playersDialog').close();render()};
document.getElementById('newNoteBtn').onclick=()=>document.getElementById('noteDialog').showModal();
document.getElementById('addNoteBtn').onclick=()=>document.getElementById('noteDialog').showModal();
document.getElementById('saveNote').onclick=()=>{const title=document.getElementById('noteTitle').value.trim();const body=document.getElementById('noteBody').value.trim();if(title||body){state.notes.push({title,body,time:new Date().toLocaleString('vi-VN')});saveState();renderNotes();toast('Đã lưu ghi chú');}document.getElementById('noteDialog').close();document.getElementById('noteTitle').value='';document.getElementById('noteBody').value=''};
document.querySelectorAll('[data-close]').forEach(x=>x.onclick=()=>document.getElementById(x.dataset.close).close());
document.getElementById('copyRoom').onclick=()=>navigator.clipboard?.writeText(document.getElementById('roomCode').textContent).then(()=>toast('Đã sao chép mã phòng'));
document.getElementById('logoutBtn').onclick=()=>{state.session=null;saveLocal();applySession();render();};
document.getElementById('printBtn').onclick=()=>window.print();
document.getElementById('exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tro-tan-tra-mang-trang-thai.json';a.click();URL.revokeObjectURL(a.href)};
initMobileNav();initAuth();applySession();render();initRealtime();

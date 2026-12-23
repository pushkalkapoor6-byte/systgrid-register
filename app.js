/* ======================= PROTOTYPE DATA — all invented ======================= */
const MGMT = ['pushkal','harshill','ripunjay'];
const ALL  = ['pushkal','harshill','ripunjay','ij','ravi'];
const PLUS_RAVI = MGMT.concat('ravi');
const PLUS_IJ   = MGMT.concat('ij');

const ROLES = {
  pushkal:  {name:'Pushkal',  sees:'Sees every screen, with the reasoning', why:'full', steps:24,
             line:'Reviewing the whole design, through every lens.'},
  harshill: {name:'Harshill', sees:'Super admin — sees everything',         why:'light', steps:8,
             line:'What reaches you, and what you sign off. You do not have to come looking.'},
  ripunjay: {name:'Ripunjay', sees:'Super admin — sees everything',         why:'light', steps:10,
             line:'Technical approval, real quantities, access and security.'},
  ij:       {name:'Inderjeet (IJ)', sees:'Sees his own screens only',       why:'none', steps:10,
             line:'Three new habits: confirm the quantity, log the access, update the number.'},
  ravi:     {name:'Ravi',     sees:'Sees his own screens only',             why:'none', steps:12,
             line:'Every lead in, scope confirmed, renewal date filled. Acting Operator for now.'}
};

const P = (c,l)=>({c:c,l:l});

const SCREENS = {

todo: {n:1, title:'My to-do list', group:'Home', roles:ALL, seen:'Everyone',
  purpose:'Your tasks, built by the system from what it noticed. Nothing here was typed in by hand. Anything left undone for 3 days goes up a level.',
  byRole:{
    pushkal:[
      {sev:'sev', t:'Follow up — Northline Textiles', pills:[P('p-red','2 days late')], s:'Ravi · lead has had no contact for 4 days',
        d:{sub:'Lead follow-up',fields:[['Client','Northline Textiles'],['Owner','Ravi'],['Raised by','System — follow-up timer'],['Age','2 days past due']],acts:['Open the lead','Nudge Ravi']}},
      {sev:'sev', t:'Confirm the quantity actually provisioned', pills:[P('p-red','2 days late')], s:'IJ · Meridian Pharma · register says 6, Zoho bills 8',
        d:{sub:'Quantity drift',fields:[['Client','Meridian Pharma'],['Quantity contracted','6',1],['Quantity actual','needs confirming',1],['Effect','Next invoice is held until this is confirmed']],acts:['Open service line','Ask IJ']}},
      {sev:'warn', t:'Approve quote above the threshold', pills:[P('p-amber','waiting on Harshill')], s:'Vertex Foods · ₹[threshold] exceeded',
        d:{sub:'Approval gate',fields:[['Client','Vertex Foods'],['Value','₹[above threshold]'],['Approver','Harshill'],['Raised by','Ravi']],acts:['Open the quote']}},
      {sev:'warn', t:'Technical approval — design', pills:[P('p-amber','waiting on Ripunjay')], s:'Stellar Logistics · design must be approved before pricing',
        d:{sub:'Approval gate',fields:[['Client','Stellar Logistics'],['Stage','Design, before quote'],['Approver','Ripunjay']],acts:['Open the design']}}
    ],
    harshill:[
      {sev:'warn', t:'Approve quote above the threshold', pills:[P('p-amber','yours')], s:'Vertex Foods · ₹[threshold] exceeded',
        d:{sub:'Approval gate',fields:[['Client','Vertex Foods'],['Value','₹[above threshold]'],['Raised by','Ravi']],acts:['Approve','Send back']}},
      {sev:'warn', t:'Sign off the exit — Harbour Freight', pills:[P('p-amber','yours')], s:'Whole-client exit. Billing stop waits on your sign-off.',
        d:{sub:'Exit sign-off',fields:[['Client','Harbour Freight'],['Credentials still live','1 of 7'],['Billing','Continues until the stop completes']],acts:['Open the exit']}},
      {sev:'ok', t:'Renewals due in the next 60 days', pills:[P('p-brand','3 clients')], s:'Northline Textiles, Meridian Pharma, Tarkel Industrial',
        d:{sub:'Renewals',fields:[['Due in 7 days','Tarkel Industrial'],['Due in 30 days','Meridian Pharma'],['Due in 60 days','Northline Textiles']],acts:['Open renewals']}}
    ],
    ripunjay:[
      {sev:'warn', t:'Technical approval — design', pills:[P('p-amber','yours')], s:'Stellar Logistics · approve before it is priced',
        d:{sub:'Approval gate',fields:[['Client','Stellar Logistics'],['Stage','Design, before quote'],['Drafted by','Projects']],acts:['Approve','Send back']}},
      {sev:'sev', t:'Access still live on an exiting client', pills:[P('p-red','blocks archiving')], s:'Harbour Freight · 1 credential not revoked',
        d:{sub:'Access log',fields:[['Client','Harbour Freight'],['System','Backup console'],['Granted','14 Aug 2026'],['Rule','The client cannot be archived until every access shows revoked']],acts:['Open access log']}},
      {sev:'warn', t:'osTicket — go live or keep the trial open?', pills:[P('p-amber','decision')], s:'Support screen is wired to osTicket; the switch is yours',
        d:{sub:'Decision',fields:[['Question','Go live on osTicket, or keep running the trial?'],['Affects','Ticket screen entitlement checks']],acts:['Open tickets']}}
    ],
    ij:[
      {sev:'sev', t:'Confirm the quantity you actually provisioned', pills:[P('p-red','2 days late')], s:'Meridian Pharma · register says 6',
        d:{sub:'Your confirmation',fields:[['Client','Meridian Pharma'],['Quantity contracted','6',1],['Quantity actual','you confirm this',1],['Why it matters','The next invoice is held until the real number is in']],acts:['Confirm 6','Enter a different number']}},
      {sev:'warn', t:'Log the access you handed over', pills:[P('p-amber','today')], s:'Vertex Foods · VPN account given to their IT',
        d:{sub:'Access log',fields:[['Client','Vertex Foods'],['System','VPN'],['Given to','Client IT — R. Iyer'],['Record','That the access exists. Never the password.']],acts:['Log it']}},
      {sev:'ok', t:'Nothing else outstanding', pills:[P('p-green','clear')], s:'New tasks appear here on their own',
        d:{sub:'All clear',fields:[['Open tasks','0'],['Rule','Tasks appear because the system noticed something, not because someone remembered']],acts:[]}}
    ],
    ravi:[
      {sev:'sev', t:'Follow up — Northline Textiles', pills:[P('p-red','2 days late')], s:'No contact for 4 days. Timer started when you entered the lead.',
        d:{sub:'Lead follow-up',fields:[['Client','Northline Textiles'],['Contact','S. Bose'],['Added','2 days ago'],['Next step','Book the site visit or mark it dormant — with the reason']],acts:['Open the lead','Mark dormant']}},
      {sev:'warn', t:'Fill the renewal date — Tarkel Industrial', pills:[P('p-amber','required')], s:'Contract entered without it. Renewal alerts cannot run.',
        d:{sub:'Contract entry',fields:[['Client','Tarkel Industrial'],['Renewal date','missing',1,1],['Rule','If the date is not known, mark it unknown. Never guess.']],acts:['Open the contract']}},
      {sev:'warn', t:'Get the scope confirmed — Vertex Foods', pills:[P('p-amber','before design')], s:'Design cannot start until the client confirms by email',
        d:{sub:'Requirement',fields:[['Client','Vertex Foods'],['Sent','3 days ago'],['Gate','Design starts only after written confirmation']],acts:['Open the requirement','Chase it']}}
    ]
  },
  tail:'Tasks appear here because the system noticed something — a timer ran out, a number stopped matching, an approval is waiting. Nobody has to remember to write them down.'
},

notice: {n:2, title:'Notice board', group:'Home', roles:ALL, seen:'Everyone',
  purpose:'The office-screen view. No login, nothing to click — today at a glance.',
  tiles:[
    {hero:1,k:'Unbilled active services',v:'0',n:'Services running that nothing is billing for. This number should always read zero.'},
    {k:'Overdue tasks',v:'4',n:'Across everyone',cls:'alert'},
    {k:'Awaiting approval',v:'3',n:'Above threshold or off-contract',cls:'warnv'},
    {k:'Renewals due',v:'3',n:'In the next 60 days'},
    {k:'Held invoices',v:'2',n:'Drafts waiting on a finding'},
    {k:'Unverifiable lines',v:'1',n:'Missing Zoho IDs — not the same as clean',cls:'alert'}
  ],
  people:[
    {t:'Ravi', s:'3 open · 1 overdue', pills:[P('p-red','1 overdue')]},
    {t:'Inderjeet (IJ)', s:'2 open · 1 overdue', pills:[P('p-red','1 overdue')]},
    {t:'Harshill', s:'3 open · 0 overdue', pills:[P('p-green','on time')]},
    {t:'Ripunjay', s:'3 open · 1 overdue', pills:[P('p-red','1 overdue')]}
  ],
  tail:'Unverifiable is never counted as clean. A line with no Zoho IDs has not been checked — it has only been looked at.'
},

leads: {n:3, title:'Leads', group:'Win', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'Every enquiry Harshill hands over. Nothing is ever deleted — a lead that goes nowhere becomes dormant, with the reason.',
  actions:[{l:'+ Add a new lead',go:'newlead',primary:1},{l:'Dormant leads (12)'}],
  rows:[
    {sev:'ok', t:'Vertex Foods', pills:[P('p-brand','lead')], s:'R. Iyer · from Harshill · added today · follow up tomorrow',
      d:{sub:'Lead',fields:[['Contact','R. Iyer'],['Phone','+91 98200 00000',1],['Source','Harshill'],['Added','Today'],['Follow-up','Tomorrow, set automatically'],['Status','Lead']],acts:['Book the site visit','Mark dormant']}},
    {sev:'sev', t:'Northline Textiles', pills:[P('p-red','follow-up overdue')], s:'S. Bose · from referral · added 2 days ago',
      d:{sub:'Lead',fields:[['Contact','S. Bose'],['Phone','+91 98300 00000',1],['Source','Referral'],['Added','2 days ago'],['Follow-up','Overdue by 2 days'],['Status','Lead']],acts:['Call now','Book the site visit','Mark dormant']}},
    {sev:'ok', t:'Stellar Logistics', pills:[P('p-green','prospect')], s:'Priya Nair · from Harshill · site visit done',
      d:{sub:'Prospect',fields:[['Contact','Priya Nair'],['Source','Harshill'],['Site visit','Done — 12 Dec 2026'],['Status','Prospect — requirement written']],acts:['Open the requirement']}},
    {sev:'', t:'Calder Works', pills:[P('p-grey','dormant')], s:'Went quiet after the quote · reason recorded',
      d:{sub:'Dormant',fields:[['Reason','No response after three chases'],['Kept because','Nothing is deleted. A dormant lead can be revived.']],acts:['Revive this lead']}}
  ],
  tail:'Lead → prospect → client. A lead that does not convert is marked dormant with a reason, and stays on the dormant list.'
},

newlead: {n:4, title:'New lead', group:'Win', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'Enter a lead in under a minute, on a phone, standing up. Blank fields are fine — you can finish it later.',
  form:[
    {id:'company', l:'Company', ph:'Vertex Foods', req:1},
    {id:'contact', l:'Contact person', ph:'R. Iyer'},
    {id:'phone',   l:'Phone, with country code', ph:'+91 98200 00000', hint:'This becomes the WhatsApp identity'},
    {id:'service', l:'Service type', type:'select', opts:['FMS — on site','FMS — remote','Cloud','Project']},
    {id:'source',  l:'Where it came from', type:'select', opts:['Harshill','Referral','Website','Walk-in','Other']},
    {id:'notes',   l:'Notes', type:'textarea', ph:'Anything worth remembering', wide:1}
  ],
  formTitle:'Enter the lead',
  formMeta:{title:'company', sub:['contact','source'], subTail:['added just now','follow up tomorrow'],
            kind:'Lead', pill:'lead', msg:'saved. The follow-up is already on your to-do list.',
            addTo:'leads', acts:['Book the site visit','Mark dormant']},
  gate:{h:'The follow-up timer starts by itself',p:'You do not set a reminder. The moment this is saved, the clock starts and a task appears on your to-do list.',chain:[]},
  tail:'The phone number becomes the WhatsApp identity, so the country code matters. Everything else can be blank.'
},

client: {n:5, title:'Client record', group:'Win', roles:ALL, seen:'Everyone',
  purpose:'One client, everything in one place — who they are, what is signed, and what is actually running.',
  actions:[{l:'+ Add a service line',go:'activate',primary:1},{l:'Log an access',go:'access'}],
  fields:[['Client','Meridian Pharma'],['Contact','A. Deshmukh'],['Contract','Signed — 14 Mar 2026'],
          ['Renewal date','14 Mar 2027',0,1],['Payment terms','15 days'],['Zoho contact ID','ZC-44812',1]],
  rows:[
    {sev:'ok', t:'Managed firewall', pills:[P('p-green','matched')], s:'Contracted 1 · actual 1 · billed monthly',
      d:{sub:'Service line',fields:[['Quantity contracted','1',1],['Quantity actual','1',1],['Bill-from','01 Apr 2026'],['Zoho item ID','ZI-9901',1]],acts:['Open service line']}},
    {sev:'warn', t:'Cloud desktops', pills:[P('p-amber','quantity drift')], s:'Contracted 6 · actual needs confirming · next invoice held',
      d:{sub:'Service line',fields:[['Quantity contracted','6',1],['Quantity actual','not confirmed',1],['Effect','The next draft invoice is held until IJ confirms'],['Zoho item ID','ZI-9902',1]],acts:['Ask IJ to confirm']}},
    {sev:'ok', t:'Backup — 2 TB', pills:[P('p-green','matched')], s:'Contracted 1 · actual 1 · billed monthly',
      d:{sub:'Service line',fields:[['Quantity contracted','1',1],['Quantity actual','1',1],['Bill-from','01 Apr 2026'],['Zoho item ID','ZI-9903',1]],acts:['Open service line']}}
  ],
  tail:'Where the contracted number and the real number stop matching, you see it here first — and the invoice waits.'
},

req: {n:6, title:'Requirement', group:'Win', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'The written scope after the site visit. The client confirms it by email before any design work starts.',
  fields:[['Client','Vertex Foods'],['Written after','Site visit, 16 Dec 2026'],['Written by','Projects'],['Sent to client','17 Dec 2026'],['Client confirmation','Waiting — 3 days',0,1]],
  blocks:[{t:'longfield',k:'What is included',v:'Firewall supply and configuration, 12 access points, switch stack, and commissioning over one weekend.'},
          {t:'longfield',k:'What is NOT included',v:'Cabling and containment, electrical work, any licence renewals after the first year, and support outside business hours.'}],
  gate:{h:'Design cannot start until the client confirms',p:'This is the gate that stops work being done against a scope nobody agreed to. The confirmation can arrive by email or WhatsApp — it just has to be in writing.',chain:[]},
  tail:'The "not included" field is the one that prevents the argument six weeks later.'
},

quote: {n:7, title:'Quote', group:'Win', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'Built from the approved design. Above the threshold it goes to Harshill before the client ever sees it.',
  fields:[['Client','Vertex Foods'],['Built from','Design v2, approved by Ripunjay'],['One-off value','₹[one-off]',1],['Monthly value','₹[monthly]',1],
          ['Value for approval','one-off + 12 × monthly, excl. GST',1],['Hardware supplied by','Systgrid Solutions'],['Margin','not calculable',1],['Valid for','15 days']],
  gate:{h:'Above ₹[threshold] — Harshill approves first',p:'The person who builds the quote never approves it. Below the threshold it goes straight out.',
        chain:[['Built by','Ravi'],['Approved by','Harshill'],['Then','Sent to client']]},
  tail:'Margin reads "not calculable" on purpose. The check is built but switched off until real cost figures exist — a made-up percentage would be worse than nothing.'
},

contract: {n:8, title:'Contract entry', group:'Start', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'Drafted from the accepted quote. The renewal date is required — without it, nothing can remind anybody.',
  fields:[['Client','Tarkel Industrial'],['Billing company','Systgrid Solutions'],['Start date','01 Jan 2027'],
          ['Renewal date','missing',1,1],['Payment terms','15 days'],['Signed','Verbal — no signed copy yet',0,1]],
  blocks:[{t:'pills',k:'Signed status',items:[P('p-green','Yes — copy on file'),P('p-red','No'),P('p-amber','Verbal')]}],
  formTitle:'Enter a contract',
  form:[
    {id:'client', l:'Client', ph:'Tarkel Industrial', req:1},
    {id:'entity', l:'Billing company', type:'select', opts:['SystGrid Solutions','Other group company']},
    {id:'start',  l:'Start date', type:'date'},
    {id:'renew',  l:'Renewal date', type:'date', req:1, hint:'Required. If nobody knows it, choose unknown below rather than guessing.'},
    {id:'known',  l:'Renewal date known?', type:'select', opts:['Yes','Not known — mark unknown']},
    {id:'terms',  l:'Payment terms', type:'select', opts:['15 days','30 days','On receipt','Other']},
    {id:'signed', l:'Signed', type:'select', opts:['Yes — copy on file','Verbal','No']}
  ],
  formMeta:{title:'client', sub:['terms','signed'], kind:'Contract', pill:'contract',
            msg:'entered. Renewal alerts run from the date you set.', acts:['Open the contract']},
  tail:'Verbal counts, and it is flagged rather than hidden. A contract with no signed copy still bills — it just shows up on every list until the copy arrives.'
},

activate: {n:9, title:'Service activation', group:'Start', roles:ALL, seen:'Everyone',
  purpose:'Nothing runs unless it exists here with a date to bill from. This is the screen that stops work being given away.',
  fields:[['Client','Meridian Pharma'],['Service','Cloud desktops'],['Quantity contracted','6',1],['Quantity actual','6 — confirmed by IJ',1],
          ['Rate','₹[rate] per seat / month',1],['Billing cycle','Monthly, in advance'],['Bill-from date','01 Apr 2026',0,1],
          ['Zoho contact ID','ZC-44812',1],['Zoho item ID','ZI-9902',1],['Zoho recurring ID','ZR-2214',1]],
  blocks:[{t:'pills',k:'Where a line starts',items:[P('p-amber','Needs review'),P('p-green','Clean'),P('p-red','Unverifiable — no Zoho IDs')]}],
  formTitle:'Add a service line',
  form:[
    {id:'client',  l:'Client', ph:'Meridian Pharma', req:1},
    {id:'service', l:'Service', ph:'Cloud desktops', req:1},
    {id:'qc',      l:'Quantity contracted', ph:'6', mono:1},
    {id:'qa',      l:'Quantity actual', ph:'6', mono:1, hint:'What is really running. IJ confirms this.'},
    {id:'rate',    l:'Rate', ph:'₹[rate] per seat / month', mono:1},
    {id:'cycle',   l:'Billing cycle', type:'select', opts:['Monthly, in advance','Monthly, in arrears','Quarterly','One-off']},
    {id:'billfrom',l:'Bill-from date', type:'date', req:1, hint:'Required. Nothing runs without one.'},
    {id:'zoho',    l:'Zoho recurring ID', ph:'ZR-0000', mono:1, hint:'Without this the line is marked Unverifiable.'}
  ],
  formMeta:{title:'service', sub:['client','cycle'], kind:'Service line', pill:'needs review',
            msg:'added. It starts as Needs review until the quantity is confirmed.',
            after:[['Status','Needs review']], acts:['Ask IJ to confirm']},
  gate:{h:'Within ₹[threshold] the Operator approves. Above it, Harshill.',p:'Two quantity fields, not one. Contracted is what was sold; actual is what IJ confirms is running. When they differ, the next draft invoice is held.',
        chain:[['Entered by','Operator'],['Quantity confirmed by','IJ'],['Approved by','Operator or Harshill']]},
  tail:'A line with no Zoho IDs is marked unverifiable. It is never shown as clean, because nothing has actually been checked against anything.'
},

access: {n:10, title:'Access log', group:'Serve', roles:PLUS_IJ, seen:'Everyone except Ravi',
  purpose:'Every access recorded the moment it is handed over — and revoked the moment it ends.',
  table:{head:['Who','System','Type','Granted','Revoked'],rows:[
    ['Client IT — R. Iyer','VPN','Account','18 Dec 2026','—'],
    ['Systgrid — IJ','Hypervisor','Admin','02 Apr 2026','—'],
    ['Partner — Nexfield','Switch stack','Temporary','11 Nov 2026','20 Nov 2026'],
    ['Systgrid — engineer on site','Backup console','Admin','14 Aug 2026','— still live']
  ]},
  formTitle:'Log an access you have just given',
  form:[
    {id:'who',    l:'Who holds it', ph:'Client IT — R. Iyer', req:1},
    {id:'system', l:'System', ph:'VPN', req:1},
    {id:'kind',   l:'Type', type:'select', opts:['Account','Admin','Temporary','Service account']},
    {id:'granted',l:'Date given', type:'date'},
    {id:'by',     l:'Given by', ph:'Your name'}
  ],
  formMeta:{title:'who', sub:['system','kind'], kind:'Access', pill:'access logged',
            msg:'logged. The password itself is never stored anywhere in the register.',
            after:[['Revoked','— still live']], acts:['Revoke this access']},
  gate:{h:'The password is never written here',p:'The log records that an access exists, who holds it and when it was given. The secret itself never goes into the register, in any field.',chain:[]},
  tail:'A client cannot be archived while any row still reads "not revoked". That is what makes an exit finish properly.'
},

ticket: {n:11, title:'Tickets', group:'Serve', roles:PLUS_IJ, seen:'Everyone except Ravi',
  purpose:'Support requests, with an entitlement check before work starts.',
  rows:[
    {sev:'warn', t:'Harbour Freight — mail flow stopped', pills:[P('p-violet','support paused')], s:'Contract lapsed · billing continues · exception can be logged',
      d:{sub:'Entitlement check',fields:[['Contract','Lapsed 30 Nov 2026'],['Invoices','One overdue'],['Support','Paused'],['Billing','Continues — a lapsed contract does not stop the invoice']],acts:['Log an exception and proceed','Open renewals']}},
    {sev:'sev', t:'Meridian Pharma — site offline', pills:[P('p-red','escalated')], s:'Level 2 · 40 minutes open · escalated by rule, not by asking',
      d:{sub:'Open ticket',fields:[['Raised','09:12'],['Level','2'],['Escalated','By rule after 30 minutes'],['Entitlement','Active and paid']],acts:['Take it','Escalate to level 3']}},
    {sev:'ok', t:'Vertex Foods — printer setup', pills:[P('p-green','active and paid')], s:'Routine · within contract',
      d:{sub:'Open ticket',fields:[['Raised','Yesterday'],['Entitlement','Active and paid'],['Level','1']],acts:['Take it','Close it']}}
  ],
  actions:[{l:'Log work done without a ticket',quick:'offticket'}],
  formTitle:'Raise a ticket',
  form:[
    {id:'client',  l:'Client', ph:'Meridian Pharma', req:1},
    {id:'issue',   l:'What is wrong', type:'textarea', ph:'Site offline since 09:12', wide:1, req:1},
    {id:'channel', l:'How it came in', type:'select', opts:['Phone','WhatsApp','Email','Walk-in']},
    {id:'raisedby',l:'Raised by', ph:'A. Deshmukh'}
  ],
  formMeta:{title:'client', sub:['channel'], kind:'Ticket', pill:'new ticket',
            msg:'raised. Entitlement was checked when you saved.',
            after:[['Entitlement','Checked on save'],['Level','1']], acts:['Take it','Escalate']},
  gate:{h:'Work done without a ticket — log it in one tap',p:'A phone call fixed in five minutes still happened. One button records it afterwards, so the volume is honest.',chain:[]},
  tail:'Support paused, billing continues. The two are separate decisions and the screen never confuses them.'
},

qty: {n:12, title:'Quantity change', group:'Serve', roles:PLUS_IJ, seen:'Everyone except Ravi',
  purpose:'The number changed. Record it here, in the same action, and the billing follows.',
  fields:[['Client','Meridian Pharma'],['Service','Cloud desktops'],['Contracted','6',1],['Was','6',1],['Now','8',1],['Effective','18 Dec 2026'],['Changed by','IJ']],
  blocks:[{t:'steps',title:'If it is outside the contract, one of three routes',items:[
    ['One-off','Quote it, do it, invoice it once. The contract does not change.'],
    ['Permanent addition','Client confirms in writing. The line is updated, and it bills from the date agreed.'],
    ['Material change','A signed addendum, when the value or the terms move far enough.']
  ]}],
  formTitle:'Record a quantity change',
  form:[
    {id:'client', l:'Client', ph:'Meridian Pharma', req:1},
    {id:'service',l:'Service', ph:'Cloud desktops', req:1},
    {id:'was',    l:'Was', ph:'6', mono:1},
    {id:'now',    l:'Now', ph:'8', mono:1, req:1},
    {id:'eff',    l:'Effective from', type:'date'},
    {id:'route',  l:'If it is outside the contract', type:'select',
     opts:['In scope — no route needed','One-off','Permanent addition','Material change — addendum']}
  ],
  formMeta:{title:'service', sub:['client','route'], kind:'Quantity change', pill:'holds draft',
            msg:'recorded. The next draft invoice is held until it is reviewed.',
            acts:['Open the service line']},
  gate:{h:'This holds the next draft invoice',p:'Until the change is reviewed, the draft waits. What Zoho already bills keeps going out — only the difference waits.',chain:[]},
  tail:'Changing the number and recording the change are the same action. There is no way to do one without the other.'
},

recon: {n:13, title:'Reconciliation', group:'Bill', roles:MGMT, seen:'Management only — not IJ, not Ravi',
  purpose:'Runs every day, three days ahead of billing. It compares the register with Zoho Books and holds anything that does not line up.',
  tiles:[
    {hero:1,k:'Unbilled active services',v:'0',n:'The headline number. Anything above zero is revenue running out of the door.'},
    {k:'Services checked',v:'38',n:'In this run'},
    {k:'Clean — drafted',v:'35',n:'Drafts waiting in Zoho'},
    {k:'Held',v:'2',n:'A finding is holding the draft',cls:'warnv'},
    {k:'Unverifiable',v:'1',n:'No Zoho IDs — not checked, not clean',cls:'alert'}
  ],
  rows:[
    {sev:'warn', t:'Meridian Pharma — cloud desktops', pills:[P('p-amber','held')], s:'Register 6 · Zoho 8 · quantity does not match',
      d:{sub:'Finding',fields:[['Matched on','Zoho recurring ID ZR-2214',1],['Register','6',1],['Zoho','8',1],['Action','Draft held until IJ confirms the real number']],acts:['Ask IJ to confirm']}},
    {sev:'sev', t:'Tarkel Industrial — managed switch', pills:[P('p-red','unverifiable')], s:'No Zoho IDs on the line — nothing to compare against',
      d:{sub:'Finding',fields:[['Zoho recurring ID','missing',1,1],['Status','Unverifiable — never reported as clean'],['Action','Add the IDs, then it can be checked']],acts:['Add Zoho IDs']}},
    {sev:'warn', t:'Harbour Freight — backup 2 TB', pills:[P('p-amber','held')], s:'Billing stop requested · draft held pending the four-person stop',
      d:{sub:'Finding',fields:[['Stop requested by','Harshill'],['Stage','Waiting on IJ — step 1 of 4'],['Billing','Continues until the stop completes']],acts:['Open client exit']}}
  ],
  gate:{h:'Read-only to start with',p:'The tool checks, drafts and flags. It does not write back to Zoho and it never sends an invoice. Zoho issues and mints the IRN.',chain:[]},
  tail:'Matching is always on Zoho IDs, never on the client name. Two records with the same name are not the same record.'
},

owner: {n:14, title:'Owner summary', group:'Bill', roles:MGMT, seen:'Management only — not IJ, not Ravi',
  purpose:'What Harshill gets, on WhatsApp. Three lines and one button — not a portal he has to log into.',
  blocks:[{t:'msg',lines:[
    'Systgrid · Friday 18 December',
    'Unbilled active services: 0',
    '35 clean and drafted · 2 held · 1 unverifiable',
    '3 things need you'
  ],btn:'Open the 3'}],
  tail:'If he reads nothing else, he reads the first number. Everything else is one tap away.'
},

approval: {n:15, title:'Approvals', group:'Bill', roles:MGMT, seen:'Management only — not IJ, not Ravi',
  purpose:'Everything waiting on a decision, because it is above the threshold or off-contract.',
  rows:[
    {sev:'warn', t:'Quote — Vertex Foods', pills:[P('p-amber','above threshold')], s:'Raised by Ravi · ₹[above threshold]',
      d:{sub:'Approval',fields:[['Value','₹[above threshold]'],['Raised by','Ravi'],['Approver','Harshill'],['Rule','The person who raised it cannot approve it']],acts:['Approve','Send back']}},
    {sev:'warn', t:'Service line — Stellar Logistics', pills:[P('p-amber','off contract')], s:'No contract behind the line yet',
      d:{sub:'Approval',fields:[['Reason','Off-contract line'],['Raised by','Operator'],['Approver','Harshill']],acts:['Approve','Send back']}},
    {sev:'warn', t:'Billing stop — Harbour Freight', pills:[P('p-amber','step 3 of 4')], s:'IJ and Ripunjay done · waiting on Harshill',
      d:{sub:'Four-person stop',fields:[['Requested by','Harshill'],['Note','Because Harshill requested it, Ripunjay signs in his place'],['Then','48-hour pause before anything stops']],acts:['Open client exit']}}
  ],
  gate:{h:'A requester never approves their own',p:'If the person who would normally approve is the one who asked, the approval moves to the other super admin. The chain never closes on one person.',chain:[]},
  tail:''
},

renewals: {n:16, title:'Renewals', group:'Bill', roles:PLUS_RAVI, seen:'Everyone except IJ',
  purpose:'Alerts at 60, 30 and 7 days. A contract that lapses keeps billing while support pauses — it never ends quietly.',
  rows:[
    {sev:'sev', t:'Tarkel Industrial', pills:[P('p-red','7 days')], s:'Renews 26 Dec 2026 · renewal date was added late',
      d:{sub:'Renewal',fields:[['Renews','26 Dec 2026'],['Alert','7-day'],['Owner','Ravi']],acts:['Start the renewal']}},
    {sev:'warn', t:'Meridian Pharma', pills:[P('p-amber','30 days')], s:'Renews 14 Mar 2027 · same terms expected',
      d:{sub:'Renewal',fields:[['Renews','14 Mar 2027'],['Alert','30-day'],['Expected','Same terms — Operator can handle it']],acts:['Start the renewal']}},
    {sev:'', t:'Harbour Freight', pills:[P('p-violet','lapsed · still billing')], s:'Lapsed 30 Nov · support paused · billing continues',
      d:{sub:'Lapsed',fields:[['Lapsed','30 Nov 2026'],['Support','Paused'],['Billing','Continues — the service is still running'],['Rule','Billing stops only through the exit, never by lapsing']],acts:['Open client exit','Chase the renewal']}},
    {sev:'ok', t:'Northline Textiles', pills:[P('p-brand','60 days')], s:'Renews 18 Feb 2027',
      d:{sub:'Renewal',fields:[['Renews','18 Feb 2027'],['Alert','60-day']],acts:['Start the renewal']}}
  ],
  tail:'A renewal on the same terms is the Operator\u2019s. A changed price or term, or one above the threshold, is Harshill\u2019s.'
},

exit: {n:17, title:'Client exit', group:'End', roles:MGMT, seen:'Management only — not IJ, not Ravi',
  purpose:'Harshill signs off. The checklist builds itself from the access log, and nothing can be archived while a credential is still live.',
  fields:[['Client','Harbour Freight'],['Sign-off','Harshill — done 17 Dec 2026'],['Credentials revoked','6 of 7',1,1],['Archiving','Blocked until every access is revoked']],
  blocks:[{t:'steps',title:'The billing stop — four people, in order',items:[
    ['IJ — confirms the server is off','With evidence. Step 1 of 4.'],
    ['Ravi — confirms the network is off','With evidence. Step 2 of 4.'],
    ['Harshill — approves the stop','Step 3 of 4. If Harshill requested the stop, Ripunjay approves instead.'],
    ['Ripunjay — told, and may object','Step 4 of 4. An objection pauses everything.']
  ]}],
  gate:{h:'Then a 48-hour pause, and it can still be reversed',p:'Only after the pause does the recurring invoice actually stop in Zoho. The person who asked for the stop is never the one who approves it.',
        chain:[['1','IJ'],['2','Ravi'],['3','Harshill'],['4','Ripunjay — may object'],['then','48 hours']]},
  tail:'Nothing is deleted. When every service has ended and every access is revoked, the client becomes dormant.'
}

};
/* ======================= WALKTHROUGHS ======================= */
const TOURS = {
pushkal:[
 {s:'todo',t:'Start here',b:'This is the tool as your team would meet it. You see every screen; everyone else sees only their own part.',w:'Your own idea from the 23 September call. The to-do list is built by the system — a list people have to remember to fill in dies in week two.'},
 {s:'todo',t:'Nobody writes these tasks',b:'A timer ran out, a number stopped matching, an approval is waiting. Anything left for 3 days goes up a level on its own.',w:'The team is busy and unstructured. Anything that depends on someone remembering to do admin will not survive contact with a normal week.'},
 {s:'notice',t:'The number that matters',b:'Unbilled active services. Services running that nothing is billing for. It should always read zero.',w:'This is the whole reason for the register. Every other number on the page is detail.'},
 {s:'notice',t:'Unverifiable is not clean',b:'A line with no Zoho IDs has not been checked against anything. It gets its own count, never folded into "clean".',w:'The dangerous report is the one that says everything is fine because it skipped what it could not read.'},
 {s:'leads',t:'Nothing is deleted',b:'A lead that goes nowhere becomes dormant, with the reason, and stays on the dormant list.',w:'Deleted records are how you lose the thread six months later when the same company calls back.'},
 {s:'newlead',t:'A minute, on a phone',b:'Blank fields are fine. The phone number with its country code becomes the WhatsApp identity.',w:'If capture takes longer than the conversation, leads stay in someone\u2019s head.'},
 {s:'req',t:'What is NOT included',b:'Its own field, written at the same time as the scope.',w:'This is the field that prevents the argument six weeks later about what was promised.'},
 {s:'req',t:'Confirm before design',b:'No design work starts until the client confirms in writing. Email or WhatsApp — it just has to be written down.',w:'Design time is the most expensive thing given away free against a scope nobody agreed to.'},
 {s:'quote',t:'The threshold gate',b:'Above ₹[threshold] it goes to Harshill before the client sees it. Below, it goes straight out.',w:'Gates only where money is. Put one everywhere and people route around all of them.'},
 {s:'quote',t:'Margin says "not calculable"',b:'The check is built. It stays switched off until real cost figures exist.',w:'A made-up percentage is worse than an honest blank, because somebody will eventually price against it.'},
 {s:'contract',t:'Renewal date is required',b:'Without it, no alert can ever fire. If it is genuinely not known, it is marked unknown — never guessed.',w:'Every missed renewal traces back to a date nobody wrote down.'},
 {s:'contract',t:'Verbal counts, and it shows',b:'Signed is yes, no, or verbal. Verbal bills like any other — it just stays visible until the copy arrives.',w:'Hiding it would mean either blocking real work or pretending the paperwork exists.'},
 {s:'activate',t:'Two quantity fields',b:'Contracted is what was sold. Actual is what IJ confirms is running. They are never the same field.',w:'One field means somebody quietly overwrites the truth with the sales number, or the other way round.'},
 {s:'activate',t:'A date to bill from',b:'Nothing runs unless it exists here with a bill-from date.',w:'This single required field is what stops services being given away by accident.'},
 {s:'activate',t:'Held, not guessed',b:'When the two numbers differ, the next draft invoice is held until someone confirms the real one.',w:'The alternative is billing a number nobody stands behind and arguing about it after it has gone out.'},
 {s:'access',t:'Never the password',b:'The log records that an access exists, who holds it and when it was given. The secret itself never enters the register.',w:'A register full of credentials becomes the thing you most need to protect. Keep it boring.'},
 {s:'ticket',t:'Check entitlement first',b:'Contract active and paid? If not, support pauses — and an exception can still be logged.',w:'The check has to be in front of the work, not in a report afterwards.'},
 {s:'ticket',t:'Support paused, billing continues',b:'Two separate decisions. The screen never lets them blur.',w:'Letting support lapse quietly has cost real revenue. Pausing help is a lever; stopping the invoice is a decision.'},
 {s:'qty',t:'One action, not two',b:'Changing the number and recording the change are the same thing. There is no way to do one without the other.',w:'Every quantity drift you have now came from the two being separate steps.'},
 {s:'recon',t:'Three days ahead',b:'It runs daily and looks three days forward, so a finding has time to be fixed before the invoice goes.',w:'Catching it after the invoice means a credit note and a conversation.'},
 {s:'recon',t:'Match on IDs, never names',b:'Zoho recurring IDs only. Two records with the same name are not the same record.',w:'Name matching works until a client is entered twice, and then it fails silently.'},
 {s:'owner',t:'Three lines and a button',b:'What Harshill gets, on WhatsApp. Not a portal he has to log into.',w:'He will not log in. A summary he does not read is the same as no summary.'},
 {s:'approval',t:'A requester never approves their own',b:'If the usual approver is the one who asked, it moves to the other super admin.',w:'The chain must never be able to close on one person, however senior.'},
 {s:'exit',t:'Four people, then 48 hours',b:'IJ, Ravi, Harshill, then Ripunjay — then a pause in which it can still be reversed. Archiving is blocked until every credential is revoked.',w:'Stopping billing is the single most expensive action in the tool. It should be hard, slow and reversible.'}
],
harshill:[
 {s:'owner',t:'This is what you get',b:'Three lines on WhatsApp, and one button. You do not have to come looking.',w:'Built around how you actually work.'},
 {s:'notice',t:'If you read one number',b:'Unbilled active services. Anything above zero is revenue running out of the door.'},
 {s:'approval',t:'What reaches you',b:'Only things above the threshold or off contract. Everything below it the team handles.',w:'Fewer gates, in the places where money moves.'},
 {s:'approval',t:'You cannot approve your own',b:'If you asked for it, it goes to Ripunjay instead. The chain never closes on one person.'},
 {s:'renewals',t:'60, 30 and 7 days',b:'And a contract that lapses keeps billing while support pauses. It never ends quietly.'},
 {s:'recon',t:'What runs without you',b:'Every day, three days ahead of billing. You see the result, not the work.'},
 {s:'exit',t:'Your sign-off',b:'A whole-client exit does not move until you sign it.'},
 {s:'exit',t:'Then four people and a pause',b:'IJ, Ravi, you, then Ripunjay, then 48 hours in which it can still be reversed.',w:'The most expensive action in the tool, made slow on purpose.'}
],
ripunjay:[
 {s:'todo',t:'What lands with you',b:'Design approvals, access that is still live, and anything technical the system flags.'},
 {s:'quote',t:'Design before pricing',b:'You approve the design before anyone builds a quote from it.',w:'Pricing a design that has not been checked is how a project loses money quietly.'},
 {s:'activate',t:'Actual, not contracted',b:'Two separate fields. What is really provisioned is the one you and IJ own.'},
 {s:'access',t:'Logged at the moment it is granted',b:'Not at the end of the week. Who holds it, which system, what type, when.'},
 {s:'access',t:'Never the password',b:'The register records that the access exists. The secret stays out of it entirely.',w:'Otherwise the register becomes the thing most worth stealing.'},
 {s:'access',t:'It blocks archiving',b:'A client cannot be closed while any access is still live.'},
 {s:'ticket',t:'osTicket — your call',b:'The support screen is wired to osTicket. Going live, or keeping the trial open, is your decision.'},
 {s:'ticket',t:'Escalation by rule',b:'Tickets move up on a timer, not because someone decided to chase.'},
 {s:'recon',t:'What the check finds',b:'Quantity drift, missing IDs, stopped services still billing. Findings hold the draft.'},
 {s:'exit',t:'You are told, and you may object',b:'IJ confirms the server is off, Ravi confirms the network. Harshill approves. You are notified and can object, and an objection pauses everything.'}
],
ij:[
 {s:'todo',t:'Your list',b:'Only your things. Nothing to search for and nothing to file.'},
 {s:'todo',t:'Tasks find you',b:'You never have to remember to write one. If it needs you, it appears here.'},
 {s:'activate',t:'Habit one — confirm the quantity',b:'When a service goes live, confirm the number you actually provisioned.'},
 {s:'activate',t:'Contracted is not yours',b:'Contracted is what was sold. Actual is yours. They are different fields and that is deliberate.'},
 {s:'qty',t:'Habit two — update the number',b:'When you add or remove something, change it here. Billing follows on its own.'},
 {s:'qty',t:'One action',b:'Changing the number and recording it are the same step. Nothing extra to fill in afterwards.'},
 {s:'access',t:'Habit three — log the access',b:'The moment you hand over an account, log it. It takes one line.'},
 {s:'access',t:'Never the password',b:'Only that the access exists and who has it. Never the password itself, in any field.'},
 {s:'ticket',t:'Before you work a ticket',b:'The screen tells you whether the client is active and paid. If support is paused, you will see it.'},
 {s:'notice',t:'That is all of it',b:'Three habits. Everything else on your screens is the system telling you something.'}
],
ravi:[
 {s:'todo',t:'Your list',b:'Follow-ups, missing dates, scopes waiting on a client. Built for you — nothing to set up.'},
 {s:'leads',t:'Every enquiry comes here',b:'Whatever Harshill hands over goes in, the same day.'},
 {s:'leads',t:'Nothing is deleted',b:'A lead that goes quiet becomes dormant, with the reason. It can always be revived.'},
 {s:'newlead',t:'Under a minute',b:'Blank fields are fine. Enter it while you are still standing there.'},
 {s:'newlead',t:'The timer starts itself',b:'You do not set a reminder. Save it, and the follow-up appears on your list.'},
 {s:'req',t:'Write what is NOT included',b:'Its own field. This is the one that saves the argument later.'},
 {s:'req',t:'Get it confirmed first',b:'Design does not start until the client confirms in writing. Chase it — that is the job.'},
 {s:'quote',t:'Above the threshold',b:'Harshill approves before the client sees it. Below, it goes straight out.'},
 {s:'contract',t:'The renewal date is required',b:'Without it, no alert can fire. If nobody knows it, mark it unknown — never guess.'},
 {s:'contract',t:'Verbal is a real answer',b:'Yes, no, or verbal. Verbal still bills; it just stays flagged until the copy arrives.'},
 {s:'renewals',t:'Renewals are yours for now',b:'You are acting Operator, so the 60, 30 and 7 day alerts come to you.'},
 {s:'renewals',t:'Lapsed does not mean stopped',b:'A lapsed contract keeps billing while support pauses. Billing stops only through the exit.'}
]
};

/* ======================= ENGINE ======================= */
const $ = s => document.querySelector(s);
const el = (t,c,h)=>{const n=document.createElement(t); if(c)n.className=c; if(h!=null)n.innerHTML=h; return n;};
const esc = s => String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const GROUPS = ['Home','Win','Start','Serve','Bill','End'];
const ORDER = Object.keys(SCREENS);

let role = 'pushkal', current = 'todo', tour = null, tourIx = 0, phone = false;
let added = {}, flash = '';

const allowed = id => SCREENS[id].roles.includes(role);
const rowsOf = id => {
  const s=SCREENS[id];
  const base = s.byRole ? (s.byRole[role]||[]) : (s.rows||[]);
  return (added[id]||[]).concat(base);
};

function buildRail(){
  const rail = $('#rail'); rail.innerHTML='';
  GROUPS.forEach(g=>{
    const ids = ORDER.filter(id=>SCREENS[id].group===g && allowed(id));
    if(!ids.length) return;
    const box = el('div','railgroup'); box.appendChild(el('h4',null,esc(g)));
    ids.forEach(id=>{
      const s=SCREENS[id], rows=rowsOf(id), urgent=rows.some(r=>r.sev==='sev');
      const b = el('button','navitem');
      b.type='button'; b.dataset.id=id;
      b.setAttribute('aria-current', id===current ? 'true':'false');
      b.innerHTML = '<span class="lbl">'+esc(s.title)+'</span>' +
        (urgent?'<span class="dot" title="Needs attention"></span>':'') +
        (rows.length?'<span class="ct">'+rows.length+'</span>':'');
      b.onclick = ()=>go(id);
      box.appendChild(b);
    });
    rail.appendChild(box);
  });
  const f = el('div','railfoot','<b style="color:var(--rail-active)">Prototype</b><br>Invented data. Thresholds show as \u20B9[threshold] until the real figures are agreed.');
  rail.appendChild(f);
}

function pills(arr){ return (arr||[]).map(p=>'<span class="pill '+p.c+'">'+esc(p.l)+'</span>').join(''); }

function fieldGrid(fs){
  const g = el('div','fields');
  fs.forEach(f=>{
    const d = el('div','field');
    d.innerHTML = '<div class="k">'+esc(f[0])+(f[3]?' <span class="req">REQUIRED</span>':'')+'</div>'+
                  '<div class="v'+(f[2]?' mono':'')+'">'+esc(f[1])+'</div>';
    g.appendChild(d);
  });
  return g;
}

function gateBox(gt){
  const d = el('div','gate');
  let chain='';
  if(gt.chain && gt.chain.length) chain = '<div class="chain">'+gt.chain.map(c=>'<span class="link"><b>'+esc(c[0])+'</b> · '+esc(c[1])+'</span>').join('')+'</div>';
  d.innerHTML = '<h4>'+esc(gt.h)+'</h4><p>'+esc(gt.p)+'</p>'+chain;
  return d;
}

function rowList(rows){
  const box = el('div','rows');
  rows.forEach((r,i)=>{
    const b = el('button','row '+(r.sev||''));
    b.type='button';
    b.innerHTML = '<span class="stripe"></span><span class="main"><span class="t">'+esc(r.t)+pills(r.pills)+
                  '</span><span class="s">'+esc(r.s||'')+'</span></span><span class="chev">›</span>';
    b.onclick = ()=>openDrawer(r);
    box.appendChild(b);
  });
  return box;
}

function render(){
  const s = SCREENS[current], w = $('#wrap');
  w.innerHTML='';

  // phone nav
  const pn = el('div','phonenav');
  const sel = el('select'); sel.setAttribute('aria-label','Choose a screen');
  ORDER.filter(allowed).forEach(id=>{
    const o=el('option',null,esc(SCREENS[id].group+' · '+SCREENS[id].title)); o.value=id;
    if(id===current) o.selected=true; sel.appendChild(o);
  });
  sel.onchange = e=>go(e.target.value);
  pn.appendChild(sel); w.appendChild(pn);

  $('#bandIn').innerHTML =
    '<div class="eyebrow">'+esc(s.group)+' &middot; Screen '+s.n+' of 17</div>'+
    '<h1>'+esc(s.title)+'</h1>'+
    '<p>'+esc(s.purpose)+'</p>'+
    '<div class="seen">'+esc(s.seen)+'</div>';

  if(flash){ w.appendChild(el('div','saved','\u2713 '+esc(flash))); flash=''; }

  if(s.actions){
    const bar = el('div','actbar');
    s.actions.forEach(a=>{
      const b = el('button','btn '+(a.primary?'primary':''), esc(a.l));
      b.onclick = ()=>{
        if(a.go) return go(a.go);
        if(a.quick==='offticket'){
          (added.ticket = added.ticket||[]).unshift({sev:'ok',t:'Work done without a ticket',
            pills:[P('p-green','logged')],s:'Logged afterwards by '+ROLES[role].name+' \u00b7 just now',
            d:{sub:'Off-ticket work',fields:[['Logged by',ROLES[role].name],['When','Just now'],
               ['Why this exists','A five-minute phone fix still happened. Logging it keeps the volume honest.'],
               ['Used for','Trend only — never for discipline']],acts:['Add a note']}});
          flash='Logged. One tap, nothing else to fill in.'; render();
        }
      };
      bar.appendChild(b);
    });
    w.appendChild(bar);
  }

  if(s.form){
    const bl = el('div','block');
    if(s.formTitle) bl.appendChild(el('h3',null,esc(s.formTitle)));
    const f = el('form','form');
    f.onsubmit = e=>{ e.preventDefault(); saveForm(f); };
    s.form.forEach(q=>{
      const wrapEl = el('div', q.wide?'fw':'');
      const lab = el('label');
      lab.innerHTML = '<span class="lb">'+esc(q.l)+(q.req?'':' <span class="opt">OPTIONAL</span>')+'</span>';
      let input;
      if(q.type==='select'){
        input = el('select');
        q.opts.forEach(o=>{ const op=el('option',null,esc(o)); op.value=o; input.appendChild(op); });
      } else if(q.type==='textarea'){
        input = el('textarea'); input.placeholder = q.ph||'';
      } else {
        input = el('input'); input.type='text'; input.placeholder = q.ph||'';
      }
      input.id = 'f_'+q.id; input.name = q.id;
      lab.appendChild(input);
      if(q.hint) lab.appendChild(el('div','hint','<span style="color:var(--fg-3);font-size:13px;display:block;margin-top:6px">'+esc(q.hint)+'</span>'));
      wrapEl.appendChild(lab); f.appendChild(wrapEl);
    });
    const ff = el('div','formfoot');
    ff.innerHTML = '<span class="hint">Only the company name is needed. Everything else can wait.</span>';
    const save = el('button','btn primary','Save lead'); save.type='submit';
    const cancel = el('button','btn ghost','Cancel'); cancel.type='button'; cancel.onclick=()=>go('leads');
    ff.appendChild(cancel); ff.appendChild(save);
    f.appendChild(ff);
    bl.appendChild(f); w.appendChild(bl);
  }

  if(s.tiles){
    const bl=el('div','block'); const g=el('div','tiles');
    s.tiles.forEach(t=>{
      const d=el('div','tile '+(t.hero?'hero ':'')+(t.cls||''));
      d.innerHTML='<div class="k">'+esc(t.k)+'</div><div class="v">'+esc(t.v)+'</div><div class="n">'+esc(t.n||'')+'</div>';
      g.appendChild(d);
    });
    bl.appendChild(g); w.appendChild(bl);
  }

  if(s.fields){ const bl=el('div','block'); bl.appendChild(el('h3',null,'Record')); bl.appendChild(fieldGrid(s.fields)); w.appendChild(bl); }

  (s.blocks||[]).forEach(b=>{
    const bl=el('div','block');
    if(b.t==='longfield'){
      bl.appendChild(el('h3',null,esc(b.k)));
      const c=el('div','card'); c.style.padding='14px 16px'; c.textContent=b.v; bl.appendChild(c);
    } else if(b.t==='pills'){
      bl.appendChild(el('h3',null,esc(b.k)));
      bl.appendChild(el('div','legendbar',pills(b.items)));
    } else if(b.t==='steps'){
      bl.appendChild(el('h3',null,esc(b.title)));
      const L=el('div','steplist');
      b.items.forEach(it=>{
        const r=el('div','steprow');
        r.innerHTML='<span class="num"></span><span class="b"><b>'+esc(it[0])+'</b><span>'+esc(it[1])+'</span></span>';
        L.appendChild(r);
      });
      bl.appendChild(L);
    } else if(b.t==='msg'){
      const c=el('div','card'); c.style.padding='16px 18px'; c.style.maxWidth='460px';
      c.innerHTML = b.lines.map((l,i)=>'<div style="font-size:'+(i===0?'13px;color:var(--fg-3);margin-bottom:6px':'17px;font-weight:600;margin-bottom:4px')+'">'+esc(l)+'</div>').join('')+
                    '<button class="btn primary" style="margin-top:12px">'+esc(b.btn)+'</button>';
      bl.appendChild(c);
    }
    w.appendChild(bl);
  });

  if(s.table){
    const bl=el('div','block'); bl.appendChild(el('h3',null,'Log'));
    const sc=el('div','scrollx'); const t=el('table','grid');
    t.innerHTML='<thead><tr>'+s.table.head.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
      s.table.rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(i>2?' class="mono"':'')+'>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody>';
    sc.appendChild(t); bl.appendChild(sc); w.appendChild(bl);
  }

  const rows = rowsOf(current);
  if(rows.length){
    const bl=el('div','block');
    bl.appendChild(el('h3',null, current==='notice' ? 'By person' : 'Open items — tap any line'));
    bl.appendChild(rowList(rows)); w.appendChild(bl);
  }
  if(s.people){ const bl=el('div','block'); bl.appendChild(el('h3',null,'By person')); bl.appendChild(rowList(s.people)); w.appendChild(bl); }

  if(s.gate){ const bl=el('div','block'); bl.appendChild(gateBox(s.gate)); w.appendChild(bl); }
  if(s.tail) w.appendChild(el('p','note',esc(s.tail)));

  w.appendChild(el('p','foot-note','Prototype — every client, person and figure here is invented. Thresholds show as ₹[threshold] until the real numbers are agreed.'));
  buildRail();
  $('#work').scrollTop = 0;
}

function go(id){ if(!allowed(id)) return; current=id; render(); }

function saveForm(f){
  const s = SCREENS[current], cfg = s.formMeta || {};
  const vals = {};
  s.form.forEach(q=>{ const n=f.querySelector('#f_'+q.id); vals[q.id] = n ? String(n.value).trim() : ''; });
  const label = q => (s.form.find(x=>x.id===q)||{}).l || q;
  const title = vals[cfg.title] || cfg.fallback || 'New entry';
  const sub = (cfg.sub||[]).map(k=>vals[k]).filter(Boolean).concat(cfg.subTail||[]).join(' \u00b7 ');
  const dest = cfg.addTo || current;
  (added[dest] = added[dest] || []).unshift({
    sev:'ok', t:title, pills:[P('p-green','just added')].concat(cfg.pill?[P('p-brand',cfg.pill)]:[]),
    s:sub,
    d:{sub:cfg.kind||'New entry',
       fields:s.form.map(q=>[q.l, vals[q.id] || '\u2014', q.mono?1:0, q.req?1:0])
              .concat(cfg.after||[])
              .concat([['Recorded by', ROLES[role].name+' \u00b7 just now']]),
       acts:cfg.acts||['Open it']}
  });
  flash = cfg.msg ? title+' \u2014 '+cfg.msg : title+' saved.';
  go(dest);
}

/* ---------- drawer ---------- */
function openDrawer(r){
  const d = r.d; if(!d){ return; }
  const ov = $('#overlay'); ov.innerHTML='';
  const scrim = el('button','scrim'); scrim.setAttribute('aria-label','Close'); scrim.onclick=closeDrawer;
  const dr = el('aside','drawer'); dr.setAttribute('role','dialog'); dr.setAttribute('aria-label',r.t);
  const hd = el('header'); hd.innerHTML='<div><h2>'+esc(r.t)+'</h2><div class="sub">'+esc(d.sub||'')+'</div></div>';
  const x = el('button','x','×'); x.setAttribute('aria-label','Close'); x.onclick=closeDrawer; hd.appendChild(x);
  const bd = el('div','body');
  if(r.pills) bd.appendChild(el('div','legendbar',pills(r.pills)));
  if(d.fields) bd.appendChild(fieldGrid(d.fields));
  if(d.note) bd.appendChild(el('p','note',esc(d.note)));
  dr.appendChild(hd); dr.appendChild(bd);
  if(d.acts && d.acts.length){
    const a = el('div','acts');
    d.acts.forEach((t,i)=>{ const b=el('button','btn '+(i===0?'primary':''),esc(t)); b.onclick=closeDrawer; a.appendChild(b); });
    dr.appendChild(a);
  }
  ov.appendChild(scrim); ov.appendChild(dr);
  dr.querySelector('.x').focus();
}
function closeDrawer(){ $('#overlay').innerHTML=''; }

/* ---------- role switch ---------- */
function openSwitch(){
  const ov = $('#overlay'); ov.innerHTML='';
  const scrim = el('button','scrim'); scrim.setAttribute('aria-label','Close'); scrim.onclick=closeDrawer;
  const dr = el('aside','drawer'); dr.setAttribute('role','dialog'); dr.setAttribute('aria-label','Choose a person');
  const hd = el('header'); hd.innerHTML='<div><h2>Who are you?</h2><div class="sub">The tool shows only that person\u2019s screens</div></div>';
  const x = el('button','x','×'); x.setAttribute('aria-label','Close'); x.onclick=closeDrawer; hd.appendChild(x);
  const bd = el('div','body');
  Object.keys(ROLES).forEach(k=>{
    const R=ROLES[k];
    const b = el('button','row'+(k===role?' ok':''));
    b.type='button'; b.style.border='1px solid var(--line)'; b.style.borderRadius='8px'; b.style.marginBottom='9px'; b.style.width='100%';
    b.innerHTML='<span class="stripe"></span><span class="main"><span class="t">'+esc(R.name)+
      (k===role?'<span class="pill p-green">you</span>':'')+'</span><span class="s">'+esc(R.sees)+' · '+R.steps+'-step walkthrough</span></span><span class="chev">›</span>';
    b.onclick=()=>{ setRole(k); closeDrawer(); };
    bd.appendChild(b);
  });
  dr.appendChild(hd); dr.appendChild(bd);
  ov.appendChild(scrim); ov.appendChild(dr);
}

const HOME_FOR = {pushkal:'todo', harshill:'owner', ripunjay:'todo', ij:'todo', ravi:'todo'};
function setRole(k){
  role = k; tour=null; current = HOME_FOR[k] || 'todo';
  $('#whoName').textContent = ROLES[k].name;
  $('#whoSees').textContent = ROLES[k].sees;
  $('#whoAv').textContent = ROLES[k].name.charAt(0);
  if(!allowed(current)) current = ORDER.find(allowed);
  render(); drawCoach(); syncTourBtn();
}

/* ---------- walkthrough ---------- */
function startTour(){ tour = TOURS[role]; tourIx = 0; applyStep(); syncTourBtn(); }
function applyStep(){
  if(!tour) return;
  const st = tour[tourIx];
  if(st.s && allowed(st.s)) { current = st.s; render(); }
  drawCoach();
  const nav = document.querySelector('.navitem[data-id="'+st.s+'"]');
  document.querySelectorAll('.navitem').forEach(n=>n.classList.remove('glow'));
  if(nav) nav.classList.add('glow');
}
function endTour(){ tour=null; drawCoach(); document.querySelectorAll('.navitem').forEach(n=>n.classList.remove('glow')); syncTourBtn(); }
function syncTourBtn(){ const b=$('#tourBtn'); if(!b) return; b.textContent = tour ? 'Close walkthrough' : ('Walk me through it \u00b7 '+ROLES[role].steps+' steps'); b.setAttribute('aria-pressed', String(!!tour)); }
function drawCoach(){
  const old = $('#coach'); if(old) old.remove();
  if(!tour) return;
  const st = tour[tourIx], R = ROLES[role];
  const c = el('aside','coach'); c.id='coach'; c.setAttribute('role','region'); c.setAttribute('aria-label','Walkthrough');
  const showWhy = st.w && R.why!=='none';
  c.innerHTML =
    '<div class="bar"><i style="width:'+Math.round(((tourIx+1)/tour.length)*100)+'%"></i></div>'+
    '<div class="in"><div class="meta">Step '+(tourIx+1)+' of '+tour.length+' · '+esc(R.name)+'</div>'+
    '<h3>'+esc(st.t)+'</h3><p>'+esc(st.b)+'</p>'+
    (showWhy?'<div class="note why"><b>Why</b>'+esc(st.w)+'</div>':'')+'</div>'+
    '<div class="foot"><button class="btn small" id="cBack">Back</button>'+
    '<button class="btn small primary" id="cNext">'+(tourIx===tour.length-1?'Finish':'Next')+'</button>'+
    '<span class="sp"></span><button class="btn small" id="cClose">Close</button></div>';
  document.body.appendChild(c);
  $('#cBack').onclick = ()=>{ if(tourIx>0){ tourIx--; applyStep(); } };
  $('#cNext').onclick = ()=>{ if(tourIx<tour.length-1){ tourIx++; applyStep(); } else endTour(); };
  $('#cClose').onclick = endTour;
  $('#cBack').disabled = tourIx===0;
}

/* ---------- wiring ---------- */
$('#switchBtn').onclick = openSwitch;
$('#tourBtn').onclick   = ()=> tour ? endTour() : startTour();
$('#phoneBtn').onclick  = e =>{ phone=!phone; $('#app').classList.toggle('phone',phone); e.currentTarget.setAttribute('aria-pressed',String(phone)); };
let theme = null; /* null = follow system */
function applyTheme(){
  const r = document.documentElement;
  if(theme) r.setAttribute('data-theme', theme); else r.removeAttribute('data-theme');
  const dark = theme ? theme==='dark'
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const b = $('#themeBtn');
  b.textContent = dark ? '\u2600' : '\u263D';
  b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  b.title = theme ? ('Theme: '+theme) : 'Theme: following your device';
}
$('#themeBtn').onclick = ()=>{
  const dark = theme ? theme==='dark'
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  theme = dark ? 'light' : 'dark';
  try{ localStorage.setItem('sg-theme', theme); }catch(e){}
  applyTheme();
};
try{ const saved = localStorage.getItem('sg-theme'); if(saved==='dark'||saved==='light') theme = saved; }catch(e){}
applyTheme();
if(window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{ if(!theme) applyTheme(); });

document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeDrawer(); } });

setRole('pushkal');

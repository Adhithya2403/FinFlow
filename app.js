// All globals (React, ReactDOM, Recharts) are guaranteed available here
// because this script tag comes AFTER them in <body>.

// ── Globals ────────────────────────────────────────────────────────────────────
var React    = window.React;
var ReactDOM = window.ReactDOM;
var RC       = window.Recharts;

// ── Sanity check ───────────────────────────────────────────────────────────────
if (!React)    { document.getElementById('root').innerText = 'ERROR: React failed to load. Check your internet connection.'; throw new Error('React not loaded'); }
if (!ReactDOM) { document.getElementById('root').innerText = 'ERROR: ReactDOM failed to load.'; throw new Error('ReactDOM not loaded'); }
if (!RC)       { document.getElementById('root').innerText = 'ERROR: Recharts failed to load.'; throw new Error('Recharts not loaded'); }

// ── Recharts components ────────────────────────────────────────────────────────
var AreaChart          = RC.AreaChart;
var Area               = RC.Area;
var BarChart           = RC.BarChart;
var Bar                = RC.Bar;
var PieChart           = RC.PieChart;
var Pie                = RC.Pie;
var Cell               = RC.Cell;
var XAxis              = RC.XAxis;
var YAxis              = RC.YAxis;
var CartesianGrid      = RC.CartesianGrid;
var Tooltip            = RC.Tooltip;
var ResponsiveContainer = RC.ResponsiveContainer;

// ── React hooks ────────────────────────────────────────────────────────────────
var useState  = React.useState;
var useMemo   = React.useMemo;
var useEffect = React.useEffect;
var h         = React.createElement;

// ── Safe localStorage ──────────────────────────────────────────────────────────
var storage = {
  get: function(key) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch(e) { return null; }
  },
  set: function(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {}
  }
};

// ── Data ───────────────────────────────────────────────────────────────────────
var CATEGORIES = {
  Food:          { color: '#f0b860', emoji: '🍜' },
  Transport:     { color: '#5b8ef0', emoji: '🚌' },
  Shopping:      { color: '#a78bfa', emoji: '🛍️' },
  Housing:       { color: '#2dd4bf', emoji: '🏠' },
  Entertainment: { color: '#f06060', emoji: '🎬' },
  Health:        { color: '#3ecf8e', emoji: '💊' },
  Salary:        { color: '#3ecf8e', emoji: '💼' },
  Freelance:     { color: '#5b8ef0', emoji: '💻' },
  Investment:    { color: '#a78bfa', emoji: '📈' },
  Other:         { color: '#8892aa', emoji: '📦' }
};

var INIT_TRANSACTIONS = [
  { id:1,  date:'2026-03-28', desc:'Swiggy Order',       category:'Food',          type:'expense', amount:450   },
  { id:2,  date:'2026-03-27', desc:'Monthly Salary',     category:'Salary',        type:'income',  amount:75000 },
  { id:3,  date:'2026-03-26', desc:'Uber Cab',           category:'Transport',     type:'expense', amount:280   },
  { id:4,  date:'2026-03-25', desc:'Amazon Shopping',    category:'Shopping',      type:'expense', amount:2340  },
  { id:5,  date:'2026-03-24', desc:'Freelance Project',  category:'Freelance',     type:'income',  amount:15000 },
  { id:6,  date:'2026-03-23', desc:'Gym Membership',     category:'Health',        type:'expense', amount:1200  },
  { id:7,  date:'2026-03-22', desc:'Netflix + Spotify',  category:'Entertainment', type:'expense', amount:699   },
  { id:8,  date:'2026-03-21', desc:'Rent Payment',       category:'Housing',       type:'expense', amount:22000 },
  { id:9,  date:'2026-03-20', desc:'Zomato Order',       category:'Food',          type:'expense', amount:380   },
  { id:10, date:'2026-03-19', desc:'Dividend Received',  category:'Investment',    type:'income',  amount:3200  },
  { id:11, date:'2026-03-18', desc:'Bus Pass',           category:'Transport',     type:'expense', amount:500   },
  { id:12, date:'2026-03-17', desc:'Pharmacy',           category:'Health',        type:'expense', amount:920   },
  { id:13, date:'2026-03-15', desc:'Online Course',      category:'Entertainment', type:'expense', amount:1499  },
  { id:14, date:'2026-03-14', desc:'Bonus Received',     category:'Salary',        type:'income',  amount:10000 },
  { id:15, date:'2026-03-12', desc:'Grocery Store',      category:'Food',          type:'expense', amount:1800  },
  { id:16, date:'2026-03-10', desc:'Freelance Design',   category:'Freelance',     type:'income',  amount:8000  },
  { id:17, date:'2026-03-08', desc:'Movie Tickets',      category:'Entertainment', type:'expense', amount:450   },
  { id:18, date:'2026-03-05', desc:'Electricity Bill',   category:'Housing',       type:'expense', amount:1650  },
  { id:19, date:'2026-03-03', desc:'Investment Return',  category:'Investment',    type:'income',  amount:5500  },
  { id:20, date:'2026-03-01', desc:'Coffee Shop',        category:'Food',          type:'expense', amount:240   },
  { id:21, date:'2026-02-28', desc:'Monthly Salary',     category:'Salary',        type:'income',  amount:75000 },
  { id:22, date:'2026-02-25', desc:'Flipkart Order',     category:'Shopping',      type:'expense', amount:3100  },
  { id:23, date:'2026-02-20', desc:'Rent Payment',       category:'Housing',       type:'expense', amount:22000 },
  { id:24, date:'2026-02-15', desc:'Freelance Project',  category:'Freelance',     type:'income',  amount:12000 },
  { id:25, date:'2026-02-10', desc:'Medical Checkup',    category:'Health',        type:'expense', amount:1500  },
  { id:26, date:'2026-01-28', desc:'Monthly Salary',     category:'Salary',        type:'income',  amount:75000 },
  { id:27, date:'2026-01-20', desc:'Rent Payment',       category:'Housing',       type:'expense', amount:22000 },
  { id:28, date:'2026-01-15', desc:'Shopping Haul',      category:'Shopping',      type:'expense', amount:4200  }
];

var TREND_DATA = [
  { month:'Oct', income:82000,  expense:34000, balance:48000  },
  { month:'Nov', income:88000,  expense:41000, balance:47000  },
  { month:'Dec', income:95000,  expense:52000, balance:43000  },
  { month:'Jan', income:75000,  expense:26200, balance:48800  },
  { month:'Feb', income:87000,  expense:28600, balance:58400  },
  { month:'Mar', income:113200, expense:31958, balance:81242  }
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function fmt(n)     { return '\u20B9' + Number(n).toLocaleString('en-IN'); }
function fmtDate(d) { return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'2-digit' }); }
function getCat(name) { return CATEGORIES[name] || { color:'#8892aa', emoji:'' }; }

// ── Custom Tooltip ─────────────────────────────────────────────────────────────
function CustomTooltip(props) {
  if (!props.active || !props.payload || !props.payload.length) return null;
  return h('div', { style: { background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:8, padding:'10px 14px', fontSize:12 } },
    h('div', { style: { color:'var(--text3)', marginBottom:6, fontWeight:600 } }, props.label),
    props.payload.map(function(p, i) {
      return h('div', { key:i, style: { display:'flex', alignItems:'center', gap:8, marginBottom:3 } },
        h('span', { style: { width:8, height:8, borderRadius:2, background:p.color, display:'inline-block' } }),
        h('span', { style: { color:'var(--text2)' } }, p.name + ':'),
        h('span', { style: { color:'var(--text)', fontFamily:'monospace', fontWeight:600 } }, fmt(p.value))
      );
    })
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────────
function TransactionModal(props) {
  var txn     = props.txn;
  var onSave  = props.onSave;
  var onClose = props.onClose;

  var initForm = txn
    ? Object.assign({}, txn)
    : { date: new Date().toISOString().split('T')[0], desc:'', category:'Food', type:'expense', amount:'' };

  var formState = useState(initForm);
  var form      = formState[0];
  var setForm   = formState[1];

  function update(k, v) { setForm(function(f) { var n = Object.assign({}, f); n[k] = v; return n; }); }
  function handle() {
    if (!form.desc || !form.amount) return;
    onSave(Object.assign({}, form, { amount: parseFloat(form.amount), id: txn ? txn.id : Date.now() }));
  }

  return h('div', {
    className: 'modal-overlay',
    onClick: function(e) { if (e.target === e.currentTarget) onClose(); }
  },
    h('div', { className:'modal' },
      h('div', { className:'modal-header' },
        h('span', { className:'modal-title' }, txn ? 'Edit Transaction' : 'Add Transaction'),
        h('button', { className:'modal-close', onClick:onClose }, '\u00D7')
      ),
      h('div', { className:'modal-body' },
        h('div', { className:'form-row' },
          h('label', { className:'form-label' }, 'Description'),
          h('input', { className:'form-input', value:form.desc, placeholder:'e.g. Swiggy Order',
            onChange: function(e) { update('desc', e.target.value); } })
        ),
        h('div', { className:'form-grid' },
          h('div', { className:'form-row' },
            h('label', { className:'form-label' }, 'Amount (\u20B9)'),
            h('input', { className:'form-input', type:'number', value:form.amount, placeholder:'0.00',
              onChange: function(e) { update('amount', e.target.value); } })
          ),
          h('div', { className:'form-row' },
            h('label', { className:'form-label' }, 'Date'),
            h('input', { className:'form-input', type:'date', value:form.date,
              onChange: function(e) { update('date', e.target.value); } })
          )
        ),
        h('div', { className:'form-grid' },
          h('div', { className:'form-row' },
            h('label', { className:'form-label' }, 'Category'),
            h('select', { className:'form-select', value:form.category,
              onChange: function(e) { update('category', e.target.value); } },
              Object.keys(CATEGORIES).map(function(c) { return h('option', { key:c, value:c }, c); })
            )
          ),
          h('div', { className:'form-row' },
            h('label', { className:'form-label' }, 'Type'),
            h('select', { className:'form-select', value:form.type,
              onChange: function(e) { update('type', e.target.value); } },
              h('option', { value:'expense' }, 'Expense'),
              h('option', { value:'income'  }, 'Income')
            )
          )
        )
      ),
      h('div', { className:'modal-footer' },
        h('button', { className:'btn btn-ghost',   onClick:onClose }, 'Cancel'),
        h('button', { className:'btn btn-primary', onClick:handle  }, txn ? 'Save Changes' : 'Add Transaction')
      )
    )
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
function App() {
  var txnState        = useState(function() { return storage.get('finflow_txns') || INIT_TRANSACTIONS; });
  var transactions    = txnState[0]; var setTransactions = txnState[1];
  var roleState       = useState('admin');
  var role            = roleState[0]; var setRole = roleState[1];
  var tabState        = useState('overview');
  var activeTab       = tabState[0]; var setActiveTab = tabState[1];
  var searchState     = useState('');
  var search          = searchState[0]; var setSearch = searchState[1];
  var ftypeState      = useState('all');
  var filterType      = ftypeState[0]; var setFilterType = ftypeState[1];
  var fcatState       = useState('all');
  var filterCat       = fcatState[0]; var setFilterCat = fcatState[1];
  var sortColState    = useState('date');
  var sortCol         = sortColState[0]; var setSortCol = sortColState[1];
  var sortDirState    = useState('desc');
  var sortDir         = sortDirState[0]; var setSortDir = sortDirState[1];
  var modalState      = useState(null);
  var modal           = modalState[0]; var setModal = modalState[1];
  var lightState      = useState(false);
  var lightMode       = lightState[0]; var setLightMode = lightState[1];
  var sidebarState    = useState(false);
  var sidebarOpen     = sidebarState[0]; var setSidebarOpen = sidebarState[1];
  var pageState       = useState(1);
  var page            = pageState[0]; var setPage = pageState[1];
  var PER_PAGE = 10;

  useEffect(function() { storage.set('finflow_txns', transactions); }, [transactions]);
  useEffect(function() { document.body.classList.toggle('light', lightMode); }, [lightMode]);

  var income = useMemo(function() {
    return transactions.filter(function(t) { return t.type === 'income'; }).reduce(function(s,t) { return s+t.amount; }, 0);
  }, [transactions]);
  var expense = useMemo(function() {
    return transactions.filter(function(t) { return t.type === 'expense'; }).reduce(function(s,t) { return s+t.amount; }, 0);
  }, [transactions]);
  var balance = income - expense;

  var catSpend = useMemo(function() {
    var map = {};
    transactions.filter(function(t) { return t.type === 'expense'; }).forEach(function(t) {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.keys(map).map(function(name) { return { name:name, value:map[name] }; })
      .sort(function(a,b) { return b.value - a.value; });
  }, [transactions]);

  var topCat = catSpend[0];

  function sumTxn(prefix, type) {
    return transactions.filter(function(t) { return t.date.startsWith(prefix) && t.type === type; })
      .reduce(function(s,t) { return s+t.amount; }, 0);
  }
  var marchIncome  = sumTxn('2026-03','income');
  var febIncome    = sumTxn('2026-02','income');
  var marchExpense = sumTxn('2026-03','expense');
  var febExpense   = sumTxn('2026-02','expense');

  var filtered = useMemo(function() {
    var list = transactions.slice();
    if (search)               list = list.filter(function(t) { return t.desc.toLowerCase().indexOf(search.toLowerCase())>=0 || t.category.toLowerCase().indexOf(search.toLowerCase())>=0; });
    if (filterType !== 'all') list = list.filter(function(t) { return t.type === filterType; });
    if (filterCat  !== 'all') list = list.filter(function(t) { return t.category === filterCat; });
    list.sort(function(a,b) {
      var av = sortCol === 'amount' ? parseFloat(a[sortCol]) : a[sortCol];
      var bv = sortCol === 'amount' ? parseFloat(b[sortCol]) : b[sortCol];
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });
    return list;
  }, [transactions, search, filterType, filterCat, sortCol, sortDir]);

  var totalPages = Math.ceil(filtered.length / PER_PAGE);
  var paginated  = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  function doSort(col) {
    if (sortCol === col) setSortDir(function(d) { return d==='asc'?'desc':'asc'; });
    else { setSortCol(col); setSortDir('desc'); }
  }
  function sortIcon(col) { return sortCol===col ? (sortDir==='asc' ? ' \u2191' : ' \u2193') : ' \u2195'; }

  function addTxn(txn)    { setTransactions(function(t) { return [txn].concat(t); }); setModal(null); }
  function editTxn(txn)   { setTransactions(function(t) { return t.map(function(x) { return x.id===txn.id ? txn : x; }); }); setModal(null); }
  function deleteTxn(id)  { setTransactions(function(t) { return t.filter(function(x) { return x.id!==id; }); }); }

  function exportCSV() {
    var rows = [['Date','Description','Category','Type','Amount']].concat(
      filtered.map(function(t) { return [t.date, t.desc, t.category, t.type, t.amount]; })
    );
    var csv = rows.map(function(r) { return r.join(','); }).join('\n');
    var a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    a.download = 'finflow.csv'; a.click();
  }
  function exportJSON() {
    var a = document.createElement('a');
    a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(filtered, null, 2));
    a.download = 'finflow.json'; a.click();
  }

  // ── Sidebar ────────────────────────────────────────────────────────────────
  var sidebar = h('aside', { className: 'sidebar' + (sidebarOpen ? ' open' : '') },
    h('div', { className:'logo' },
      h('div', { className:'logo-icon' }, 'F'),
      h('div', { className:'logo-text' }, 'Fin', h('span', null, 'Flow'))
    ),
    h('nav', { className:'nav' },
      h('div', { className:'nav-section' },
        h('div', { className:'nav-label' }, 'Main'),
        [['overview','📊','Overview'],['transactions','💳','Transactions'],['insights','💡','Insights']].map(function(item) {
          return h('div', {
            key: item[0],
            className: 'nav-item' + (activeTab===item[0]?' active':''),
            onClick: function() { setActiveTab(item[0]); setSidebarOpen(false); }
          }, h('span', { className:'icon' }, item[1]), item[2]);
        })
      ),
      h('div', { className:'nav-section' },
        h('div', { className:'nav-label' }, 'Data'),
        h('div', { className:'nav-item', onClick:exportCSV  }, h('span', { className:'icon' }, '📥'), 'Export CSV'),
        h('div', { className:'nav-item', onClick:exportJSON }, h('span', { className:'icon' }, '📦'), 'Export JSON')
      )
    ),
    h('div', { className:'role-switcher' },
      h('div', { className:'role-label' }, 'Current Role'),
      h('select', { className:'role-select', value:role, onChange: function(e) { setRole(e.target.value); } },
        h('option', { value:'admin'  }, 'Admin'),
        h('option', { value:'viewer' }, 'Viewer')
      ),
      h('div', { className:'role-badge ' + role },
        h('span', { className:'role-dot' }),
        role==='admin' ? '🔑 Full Access' : '👁️ View Only'
      )
    )
  );

  // ── Topbar ─────────────────────────────────────────────────────────────────
  var topbar = h('header', { className:'topbar' },
    h('div', { style:{ display:'flex', alignItems:'center', gap:10 } },
      h('button', { className:'menu-btn', style:{ display:'flex' },
        onClick: function() { setSidebarOpen(function(o) { return !o; }); } }, '☰'),
      h('div', { className:'topbar-left' },
        h('div', { className:'topbar-title' },
          activeTab==='overview' ? 'Dashboard' : activeTab==='transactions' ? 'Transactions' : 'Insights'
        ),
        h('div', { className:'topbar-sub' }, 'April 2026 \u00B7 ' + transactions.length + ' records')
      )
    ),
    h('div', { className:'topbar-right' },
      h('span', { className:'topbar-date' }, new Date().toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' })),
      h('button', { className:'theme-btn', onClick: function() { setLightMode(function(m) { return !m; }); } },
        lightMode ? '🌙' : '☀️'
      )
    )
  );

  // ── Tab bar ────────────────────────────────────────────────────────────────
  var tabBar = h('div', { className:'tab-bar' },
    [['overview','📊 Overview'],['transactions','💳 Transactions'],['insights','💡 Insights']].map(function(item) {
      return h('div', {
        key: item[0],
        className: 'tab' + (activeTab===item[0]?' active':''),
        onClick: function() { setActiveTab(item[0]); }
      }, item[1]);
    })
  );

  // ── Overview ───────────────────────────────────────────────────────────────
  var overviewTab = h(React.Fragment, null,
    h('div', { className:'cards-grid' },
      [
        { label:'Total Balance',  value:balance, accent:'var(--accent)', icon:'💰', change:'+\u20B9'+(balance-48000).toLocaleString('en-IN')+' vs last month', dir:'up'   },
        { label:'Total Income',   value:income,  accent:'var(--green)',  icon:'📈', change:'+'+Math.round((marchIncome/febIncome-1)*100)+'% vs Feb',            dir:'up'   },
        { label:'Total Expenses', value:expense, accent:'var(--red)',    icon:'📉', change:'+'+Math.round((marchExpense/febExpense-1)*100)+'% vs Feb',          dir:'down' }
      ].map(function(c,i) {
        return h('div', { key:i, className:'card' },
          h('div', { className:'card-accent', style:{ background:c.accent } }),
          h('div', { className:'card-icon' }, c.icon),
          h('div', { className:'card-label' }, c.label),
          h('div', { className:'card-value' }, fmt(c.value)),
          h('div', { className:'card-change ' + c.dir }, (c.dir==='up'?'▲':'▼') + ' ' + c.change)
        );
      })
    ),

    h('div', { className:'charts-row' },
      // Area chart
      h('div', { className:'chart-card' },
        h('div', { className:'chart-title' }, 'Balance Trend'),
        h('div', { className:'chart-sub'   }, '6-month income vs expense overview'),
        h(ResponsiveContainer, { width:'100%', height:220 },
          h(AreaChart, { data:TREND_DATA, margin:{ top:4, right:4, bottom:0, left:10 } },
            h('defs', null,
              h('linearGradient', { id:'gIncome', x1:'0', y1:'0', x2:'0', y2:'1' },
                h('stop', { offset:'5%',  stopColor:'#3ecf8e', stopOpacity:0.3 }),
                h('stop', { offset:'95%', stopColor:'#3ecf8e', stopOpacity:0   })
              ),
              h('linearGradient', { id:'gExpense', x1:'0', y1:'0', x2:'0', y2:'1' },
                h('stop', { offset:'5%',  stopColor:'#f06060', stopOpacity:0.3 }),
                h('stop', { offset:'95%', stopColor:'#f06060', stopOpacity:0   })
              )
            ),
            h(CartesianGrid, { stroke:'var(--border)', strokeDasharray:'3 3', vertical:false }),
            h(XAxis, { dataKey:'month', tick:{ fill:'var(--text3)', fontSize:11 }, axisLine:false, tickLine:false }),
            h(YAxis, { tick:{ fill:'var(--text3)', fontSize:10 }, axisLine:false, tickLine:false,
              tickFormatter: function(v) { return '\u20B9'+v/1000+'k'; } }),
            h(Tooltip, { content: React.createElement(CustomTooltip, null) }),
            h(Area, { type:'monotone', dataKey:'income',  stroke:'#3ecf8e', strokeWidth:2, fill:'url(#gIncome)',  name:'Income'  }),
            h(Area, { type:'monotone', dataKey:'expense', stroke:'#f06060', strokeWidth:2, fill:'url(#gExpense)', name:'Expense' })
          )
        )
      ),
      // Donut
      h('div', { className:'chart-card' },
        h('div', { className:'chart-title' }, 'Spending Breakdown'),
        h('div', { className:'chart-sub'   }, 'By category this period'),
        h(ResponsiveContainer, { width:'100%', height:160 },
          h(PieChart, null,
            h(Pie, { data:catSpend, cx:'50%', cy:'50%', innerRadius:48, outerRadius:72, paddingAngle:3, dataKey:'value' },
              catSpend.map(function(entry,i) {
                return h(Cell, { key:i, fill:getCat(entry.name).color, strokeWidth:0 });
              })
            ),
            h(Tooltip, { formatter: function(v) { return fmt(v); },
              contentStyle:{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:8 } })
          )
        ),
        h('ul', { className:'legend-list', style:{ marginTop:8 } },
          catSpend.slice(0,4).map(function(e,i) {
            return h('li', { key:i, className:'legend-item' },
              h('span', { className:'legend-color', style:{ background:getCat(e.name).color } }),
              h('span', { className:'legend-name' }, getCat(e.name).emoji + ' ' + e.name),
              h('span', { className:'legend-pct'  }, Math.round(e.value/expense*100) + '%')
            );
          })
        )
      )
    ),

    // Bar chart
    h('div', { className:'chart-card', style:{ marginBottom:24 } },
      h('div', { className:'chart-title' }, 'Monthly Comparison'),
      h('div', { className:'chart-sub'   }, 'Income vs Expenses by month'),
      h(ResponsiveContainer, { width:'100%', height:180 },
        h(BarChart, { data:TREND_DATA, margin:{ top:4, right:4, bottom:0, left:10 }, barGap:4 },
          h(CartesianGrid, { stroke:'var(--border)', strokeDasharray:'3 3', vertical:false }),
          h(XAxis, { dataKey:'month', tick:{ fill:'var(--text3)', fontSize:11 }, axisLine:false, tickLine:false }),
          h(YAxis, { tick:{ fill:'var(--text3)', fontSize:10 }, axisLine:false, tickLine:false,
            tickFormatter: function(v) { return '\u20B9'+v/1000+'k'; } }),
          h(Tooltip, { content: React.createElement(CustomTooltip, null) }),
          h(Bar, { dataKey:'income',  fill:'#3ecf8e', radius:[4,4,0,0], name:'Income',  maxBarSize:32 }),
          h(Bar, { dataKey:'expense', fill:'#f06060', radius:[4,4,0,0], name:'Expense', maxBarSize:32 })
        )
      )
    )
  );

  // ── Transactions ───────────────────────────────────────────────────────────
  var transactionsTab = h('div', { className:'txn-card' },
    h('div', { className:'txn-header' },
      h('div', { className:'txn-filters' },
        h('input', { className:'search-input', placeholder:'🔍  Search\u2026', value:search,
          onChange: function(e) { setSearch(e.target.value); setPage(1); } }),
        h('select', { className:'filter-select', value:filterType,
          onChange: function(e) { setFilterType(e.target.value); setPage(1); } },
          h('option', { value:'all'     }, 'All Types'),
          h('option', { value:'income'  }, 'Income'),
          h('option', { value:'expense' }, 'Expense')
        ),
        h('select', { className:'filter-select', value:filterCat,
          onChange: function(e) { setFilterCat(e.target.value); setPage(1); } },
          h('option', { value:'all' }, 'All Categories'),
          Object.keys(CATEGORIES).map(function(c) { return h('option', { key:c, value:c }, c); })
        )
      ),
      role==='admin' && h('button', { className:'btn btn-primary',
        onClick: function() { setModal({ mode:'add' }); } }, '+ Add')
    ),

    paginated.length === 0
      ? h('div', { className:'empty-state' }, h('div', { className:'icon' }, '🔍'), h('p', null, 'No transactions match your filters.'))
      : h('div', { style:{ overflowX:'auto' } },
          h('table', { className:'txn-table' },
            h('thead', null,
              h('tr', null,
                h('th', { onClick: function() { doSort('date');     } }, 'Date'     + sortIcon('date')),
                h('th', null, 'Description'),
                h('th', { onClick: function() { doSort('category'); } }, 'Category' + sortIcon('category')),
                h('th', null, 'Type'),
                h('th', { onClick: function() { doSort('amount');   } }, 'Amount'   + sortIcon('amount')),
                role==='admin' && h('th', null, 'Actions')
              )
            ),
            h('tbody', null,
              paginated.map(function(t) {
                return h('tr', { key:t.id },
                  h('td', { className:'txn-date' }, fmtDate(t.date)),
                  h('td', { style:{ fontWeight:500 } }, t.desc),
                  h('td', null,
                    h('span', { className:'txn-category' },
                      h('span', { className:'cat-dot', style:{ background:getCat(t.category).color } }),
                      getCat(t.category).emoji + ' ' + t.category
                    )
                  ),
                  h('td', null, h('span', { className:'type-badge ' + t.type }, t.type)),
                  h('td', { className:'txn-amount ' + t.type }, (t.type==='income'?'+':'-') + fmt(t.amount)),
                  role==='admin' && h('td', null,
                    h('div', { style:{ display:'flex', gap:6 } },
                      h('button', { className:'btn btn-ghost',
                        style:{ padding:'4px 10px', fontSize:12 },
                        onClick: function() { setModal({ mode:'edit', txn:t }); } }, 'Edit'),
                      h('button', { className:'btn btn-danger',
                        style:{ padding:'4px 10px', fontSize:12 },
                        onClick: function() { deleteTxn(t.id); } }, 'Del')
                    )
                  )
                );
              })
            )
          )
        ),

    h('div', { className:'pagination' },
      h('span', null, 'Showing ' + Math.min((page-1)*PER_PAGE+1, filtered.length) + '\u2013' + Math.min(page*PER_PAGE, filtered.length) + ' of ' + filtered.length),
      h('div', { className:'page-btns' },
        h('button', { className:'page-btn', disabled:page===1,
          onClick: function() { setPage(function(p) { return p-1; }); } }, '\u2039'),
        Array.from({ length: Math.min(totalPages,5) }, function(_,i) { return i+1; }).map(function(p) {
          return h('button', { key:p, className:'page-btn'+(p===page?' active':''),
            onClick: function() { setPage(p); } }, p);
        }),
        h('button', { className:'page-btn', disabled:page===totalPages||totalPages===0,
          onClick: function() { setPage(function(p) { return p+1; }); } }, '\u203A')
      )
    )
  );

  // ── Insights ───────────────────────────────────────────────────────────────
  var insightsTab = h(React.Fragment, null,
    h('div', { className:'insights-row' },
      [
        { icon:'🍜', color:'rgba(240,184,96,0.15)', label:'Top Spending Category',
          value: topCat ? topCat.name+' \u2014 '+fmt(topCat.value) : 'N/A',
          desc:  topCat ? Math.round(topCat.value/expense*100)+'% of total expenses' : '' },
        { icon:'📅', color:'rgba(91,142,240,0.15)', label:'March vs Feb Income',
          value: marchIncome>febIncome ? '\u25B2 +'+Math.round((marchIncome/febIncome-1)*100)+'%' : '\u25BC '+Math.round((marchIncome/febIncome-1)*100)+'%',
          desc: 'Mar: '+fmt(marchIncome)+' \u00B7 Feb: '+fmt(febIncome) },
        { icon:'💸', color:'rgba(240,96,96,0.15)', label:'Savings Rate (Mar)',
          value: Math.round((marchIncome-marchExpense)/marchIncome*100)+'%',
          desc: 'Saved '+fmt(marchIncome-marchExpense)+' this month' }
      ].map(function(ins,i) {
        return h('div', { key:i, className:'insight-card' },
          h('div', { className:'insight-icon', style:{ background:ins.color } }, ins.icon),
          h('div', { className:'insight-text' },
            h('div', { className:'insight-label' }, ins.label),
            h('div', { className:'insight-value' }, ins.value),
            h('div', { className:'insight-desc'  }, ins.desc)
          )
        );
      })
    ),

    h('div', { className:'chart-card', style:{ marginBottom:24 } },
      h('div', { className:'chart-title' }, 'Expense Breakdown by Category'),
      h('div', { className:'chart-sub'   }, 'All-time spending distribution'),
      h(ResponsiveContainer, { width:'100%', height:220 },
        h(BarChart, { data:catSpend, layout:'vertical', margin:{ top:4, right:40, bottom:0, left:80 } },
          h(CartesianGrid, { stroke:'var(--border)', strokeDasharray:'3 3', horizontal:false }),
          h(XAxis, { type:'number', tick:{ fill:'var(--text3)', fontSize:10 }, axisLine:false, tickLine:false,
            tickFormatter: function(v) { return '\u20B9'+v/1000+'k'; } }),
          h(YAxis, { type:'category', dataKey:'name', tick:{ fill:'var(--text2)', fontSize:12 }, axisLine:false, tickLine:false }),
          h(Tooltip, { formatter: function(v) { return fmt(v); },
            contentStyle:{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:8 } }),
          h(Bar, { dataKey:'value', radius:[0,4,4,0], maxBarSize:20 },
            catSpend.map(function(e,i) { return h(Cell, { key:i, fill:getCat(e.name).color }); })
          )
        )
      )
    ),

    h('div', { className:'chart-card' },
      h('div', { className:'chart-title' }, 'Net Balance Trend'),
      h('div', { className:'chart-sub'   }, 'Running balance over 6 months'),
      h(ResponsiveContainer, { width:'100%', height:180 },
        h(AreaChart, { data:TREND_DATA, margin:{ top:4, right:4, bottom:0, left:10 } },
          h('defs', null,
            h('linearGradient', { id:'gBal', x1:'0', y1:'0', x2:'0', y2:'1' },
              h('stop', { offset:'5%',  stopColor:'#5b8ef0', stopOpacity:0.35 }),
              h('stop', { offset:'95%', stopColor:'#5b8ef0', stopOpacity:0    })
            )
          ),
          h(CartesianGrid, { stroke:'var(--border)', strokeDasharray:'3 3', vertical:false }),
          h(XAxis, { dataKey:'month', tick:{ fill:'var(--text3)', fontSize:11 }, axisLine:false, tickLine:false }),
          h(YAxis, { tick:{ fill:'var(--text3)', fontSize:10 }, axisLine:false, tickLine:false,
            tickFormatter: function(v) { return '\u20B9'+v/1000+'k'; } }),
          h(Tooltip, { content: React.createElement(CustomTooltip, null) }),
          h(Area, { type:'monotone', dataKey:'balance', stroke:'var(--accent)', strokeWidth:2.5, fill:'url(#gBal)', name:'Balance' })
        )
      )
    )
  );

  // ── Root ───────────────────────────────────────────────────────────────────
  return h('div', { className:'app' },
    sidebar,
    h('div', { className:'main' },
      topbar,
      tabBar,
      h('div', { className:'content' },
        activeTab==='overview'     ? overviewTab      : null,
        activeTab==='transactions' ? transactionsTab  : null,
        activeTab==='insights'     ? insightsTab      : null
      )
    ),
    modal ? h(TransactionModal, {
      txn:     modal.txn,
      onSave:  modal.mode==='add' ? addTxn : editTxn,
      onClose: function() { setModal(null); }
    }) : null,
    sidebarOpen ? h('div', {
      style: { position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:49 },
      onClick: function() { setSidebarOpen(false); }
    }) : null
  );
}

// ── Mount ──────────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));

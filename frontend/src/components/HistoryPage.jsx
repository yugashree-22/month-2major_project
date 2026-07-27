import { useState, useMemo } from 'react';
import { ArrowLeft, Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import '../index.css';

// Generate mock data
const generateMockData = () => {
  const data = [];
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const score = Math.floor(Math.random() * (95 - 60) + 60);
    const duration = (Math.random() * (9 - 5) + 5).toFixed(1);
    const stress = Math.floor(Math.random() * 11);
    const screenTime = Math.floor(Math.random() * (180 - 30) + 30);
    const exercise = Math.floor(Math.random() * (90 - 0) + 0);
    
    let result = 'Good';
    if (score < 70) result = 'Poor';
    else if (score < 80) result = 'Average';

    data.push({
      id: i,
      fullDate: d,
      date: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      duration: parseFloat(duration),
      score: score,
      stress: stress,
      bedtime: `22:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      wakeupTime: `06:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      screenTime: screenTime,
      exercise: exercise,
      result: result
    });
  }
  return data;
};

const MOCK_DATA = generateMockData();
const COLORS = ['#10B981', '#F59E0B', '#EF4444']; // Green, Orange, Red

function HistoryPage() {
  const navigate = useNavigate();
  const [data] = useState(MOCK_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [timeRange, setTimeRange] = useState('7'); // '7', '31', '365'
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  // Filter Data
  const filteredData = useMemo(() => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(timeRange));
    
    let filtered = data.filter(item => {
      const isWithinRange = item.fullDate >= cutoffDate;
      const matchesSearch = item.date.includes(searchTerm) || item.result.toLowerCase().includes(searchTerm.toLowerCase());
      return isWithinRange && matchesSearch;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [data, searchTerm, timeRange, sortConfig]);

  // Chart Data preparation
  const chartData = [...filteredData].sort((a, b) => a.fullDate - b.fullDate); // Always chronological for charts
  
  const distributionData = [
    { name: 'Good', value: filteredData.filter(d => d.result === 'Good').length },
    { name: 'Average', value: filteredData.filter(d => d.result === 'Average').length },
    { name: 'Poor', value: filteredData.filter(d => d.result === 'Poor').length }
  ];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return null;
    return sortConfig.direction === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />;
  };

  return (
    <div className="app-wrapper fade-in" style={{ padding: '80px 20px', minHeight: '100vh', width: '100%' }}>
      <button className="icon-btn" style={{ position: 'fixed', top: 20, left: 20, background: 'var(--glass-bg)', zIndex: 100 }} onClick={() => navigate(-1)}>
        <ArrowLeft size={24} />
      </button>

      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>Sleep History</h1>
          <p style={{ color: 'var(--text-muted)' }}>Analyze and track your sleep performance over time.</p>
        </div>

        {/* Controls */}
        <div className="glass-card" style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--input-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '8px 16px', flex: '1 1 300px' }}>
            <Search size={20} color="var(--text-muted)" style={{ marginRight: '10px' }} />
            <input 
              type="text" 
              placeholder="Search by date or result (e.g. Good)" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', width: '100%', outline: 'none' }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={20} color="var(--text-muted)" />
            <select className="form-control custom-select" value={timeRange} onChange={(e) => setTimeRange(e.target.value)} style={{ width: '200px', margin: 0 }}>
              <option value="7">Last 7 Days</option>
              <option value="14">Last 14 Days</option>
              <option value="31">Last 31 Days</option>
              <option value="365">1 Year</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="glass-card" style={{ overflowX: 'auto', marginBottom: '40px', maxHeight: '500px', overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'var(--nav-bg)', backdropFilter: 'blur(10px)' }}>
              <tr style={{ color: 'var(--text-muted)' }}>
                {['Date', 'Day', 'Month', 'Duration', 'Score', 'Stress', 'Bedtime', 'Wake-up', 'Screen Time', 'Exercise', 'Result'].map(col => {
                  const keyMap = { 'Date': 'date', 'Day': 'day', 'Month': 'month', 'Duration': 'duration', 'Score': 'score', 'Stress': 'stress', 'Bedtime': 'bedtime', 'Wake-up': 'wakeupTime', 'Screen Time': 'screenTime', 'Exercise': 'exercise', 'Result': 'result' };
                  return (
                    <th key={col} onClick={() => handleSort(keyMap[col])} style={{ padding: '16px', cursor: 'pointer', userSelect: 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {col} <SortIcon column={keyMap[col]} />
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '16px' }}>{row.date}</td>
                  <td style={{ padding: '16px' }}>{row.day}</td>
                  <td style={{ padding: '16px' }}>{row.month}</td>
                  <td style={{ padding: '16px' }}>{row.duration}h</td>
                  <td style={{ padding: '16px', fontWeight: 'bold' }}>{row.score}</td>
                  <td style={{ padding: '16px' }}>{row.stress}/10</td>
                  <td style={{ padding: '16px' }}>{row.bedtime}</td>
                  <td style={{ padding: '16px' }}>{row.wakeupTime}</td>
                  <td style={{ padding: '16px' }}>{row.screenTime}m</td>
                  <td style={{ padding: '16px' }}>{row.exercise}m</td>
                  <td style={{ padding: '16px' }}>
                    <span className={`badge ${row.result === 'Good' ? 'badge-green' : row.result === 'Average' ? 'badge-orange' : 'badge-red'}`}>
                      {row.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length === 0 && <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No data found for this filter.</div>}
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Analytics Dashboard</h2>
        
        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '24px' }}>
          
          {/* Sleep Score Trend (Line Chart) */}
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>Sleep Score Trend</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="var(--text-muted)" domain={[50, 100]} />
                  <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sleep Duration Trend (Area Chart) */}
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>Sleep Duration Trend</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--success)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="var(--text-muted)" domain={[4, 10]} />
                  <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="duration" stroke="var(--success)" fillOpacity={1} fill="url(#colorDuration)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weekly/Monthly Progress (Bar Chart) */}
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>Sleep Duration & Exercise</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="duration" fill="var(--secondary)" name="Sleep (hrs)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="exercise" fill="var(--primary)" name="Exercise (mins)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sleep Quality Distribution (Pie Chart) */}
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>Sleep Quality Distribution</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distributionData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={5} dataKey="value">
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Stress vs Sleep (Scatter Chart) */}
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>Stress Level vs Sleep Score</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="stress" name="Stress Level" type="number" domain={[0, 10]} stroke="var(--text-muted)" />
                  <YAxis dataKey="score" name="Sleep Score" type="number" domain={[50, 100]} stroke="var(--text-muted)" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Scatter name="Stress vs Score" data={chartData} fill="var(--danger)" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default HistoryPage;

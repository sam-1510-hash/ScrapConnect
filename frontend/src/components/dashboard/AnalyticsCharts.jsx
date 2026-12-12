import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#0f6e4a', '#8fd6b9', '#f59e0b', '#3b82f6', '#ec4899'];

export default function AnalyticsCharts({ lots }) {
  // 1. Calculate Weight per Day (Last 7 days)
  const getWeightData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dataMap = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

    lots.forEach((lot) => {
      if (lot.status === 'recycled' || lot.status === 'collected') {
        const date = new Date(lot.createdAt);
        const dayName = days[date.getDay()];
        dataMap[dayName] += Number(lot.actualWeight || lot.estimatedWeight || 0);
      }
    });

    return Object.keys(dataMap).map((key) => ({
      name: key,
      weight: Number(dataMap[key].toFixed(1)),
    }));
  };

  // 2. Calculate Material Breakdown
  const getMaterialData = () => {
    const materialMap = {};
    lots.forEach((lot) => {
      const mat = lot.material.charAt(0).toUpperCase() + lot.material.slice(1);
      const weight = Number(lot.actualWeight || lot.estimatedWeight || 0);
      materialMap[mat] = (materialMap[mat] || 0) + weight;
    });

    return Object.keys(materialMap).map((key) => ({
      name: key,
      value: Number(materialMap[key].toFixed(1)),
    }));
  };

  const barData = getWeightData();
  const pieData = getMaterialData();

  return (
    <div className="analytics-grid">
      {/* Bar Chart */}
      <div className="chart-card">
        <h3>Weekly Pickup Volume</h3>
        <p className="chart-sub">Total kg collected this week</p>
        <div style={{ width: '100%', height: 250, marginTop: 20 }}>
          <ResponsiveContainer>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2f0e8" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b8b7c', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b8b7c', fontSize: 12 }} />
              <Tooltip
                cursor={{ fill: '#eef7f2' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 24px rgba(15,110,74,0.15)' }}
              />
              <Bar dataKey="weight" fill="#0f6e4a" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="chart-card">
        <h3>Material Breakdown</h3>
        <p className="chart-sub">By weight collected</p>
        <div style={{ width: '100%', height: 250, marginTop: 20 }}>
          {pieData.length > 0 ? (
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 24px rgba(15,110,74,0.15)' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b8b7c' }}>
               No data yet
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
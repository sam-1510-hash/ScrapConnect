export default function GreenImpactCard({ totalCo2, totalTrees }) {
  return (
    <div className="green-impact-card">
      <div className="impact-header">
        <i className="fas fa-leaf"></i>
        <h3>Your Green Impact</h3>
      </div>
      <p className="impact-sub">
        By recycling with ScrapConnect, you've prevented harmful emissions.
      </p>
      
      <div className="impact-stats">
        <div className="impact-stat-item">
          <div className="impact-icon co2">
            <i className="fas fa-cloud"></i>
          </div>
          <div>
            <h4>{totalCo2.toFixed(1)} kg</h4>
            <span>CO₂ Saved</span>
          </div>
        </div>
        
        <div className="impact-stat-item">
          <div className="impact-icon tree">
            <i className="fas fa-tree"></i>
          </div>
          <div>
            <h4>{totalTrees.toFixed(1)}</h4>
            <span>Trees Equivalent</span>
          </div>
        </div>
      </div>
    </div>
  );
}
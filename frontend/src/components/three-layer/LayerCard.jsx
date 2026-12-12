export default function LayerCard({
  layerNumber,
  icon,
  title,
  tag,
  description,
  features,
  delay = 0,
}) {
  return (
    <div className="layer" style={{ animationDelay: `${delay}s` }}>
      <div className="layer-badge">
        <i className="fas fa-circle"></i> Layer {layerNumber}
      </div>
      <div className="layer-icon">
        <i className={icon}></i>
      </div>
      <div className="layer-content">
        <h3>
          {title}
          <span className="layer-tag">{tag}</span>
        </h3>
        <p>{description}</p>
        <div className="layer-features">
          {features.map((f, i) => (
            <span key={i}>
              <i className={f.icon}></i> {f.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
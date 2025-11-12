import CorrelationView from '../TableView/CorrelationView';

export default function TableView() {
  return (
    <div className="view-container dark-gradient">
      <div className="view-content">
        <h1 className="view-title">View 3: Correlation Table</h1>
        <div className="content-section">
          <div className="content-card">
            <CorrelationView />
          </div>
        </div>
      </div>
    </div>
  );
}
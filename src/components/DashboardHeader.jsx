import './DashboardHeader.css';

export default function DashboardHeader({ activeChild, onSwitchChild }) {
  const children = [
    { id: 'adam', initial: 'A', name: 'Adam' },
    { id: 'sarah', initial: 'S', name: 'Sarah' },
  ];

  return (
    <header className="dashboard-header chunky-card animate-fade-in-up" id="dashboard-header">
      <div className="dashboard-header__info">
        <h1 className="dashboard-header__title text-headline-md">
          Papan Pemuka: {children.find(c => c.id === activeChild)?.name || 'Adam'}
        </h1>
        <p className="dashboard-header__subtitle text-body-md">
          Lihat kemajuan pembelajaran {children.find(c => c.id === activeChild)?.name || 'Adam'} minggu ini.
        </p>
      </div>

      <div className="dashboard-header__switcher" id="child-switcher">
        {children.map((child) => (
          <button
            key={child.id}
            className={`dashboard-header__child-btn ${activeChild === child.id ? 'dashboard-header__child-btn--active' : ''}`}
            onClick={() => onSwitchChild(child.id)}
            id={`child-btn-${child.id}`}
            aria-label={`Tukar ke ${child.name}`}
          >
            <span className="text-body-md" style={{ fontWeight: 700 }}>{child.initial}</span>
          </button>
        ))}
        <button className="dashboard-header__child-btn dashboard-header__add-btn" id="btn-add-child" aria-label="Tambah anak">
          <span className="material-symbols-outlined filled">add</span>
        </button>
      </div>
    </header>
  );
}

import './ProfileModal.css';

const ACTIVE_USER = {
  name: 'Adam',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0CdVtW8YX30zE6CZLK6pkfmi6tzNRz39_ym3TFDJxnNpS4Qnq_SzYuWyvqOANuwNO-gh1ftL6dhBYPUUnugElUEfPpSswlbISe4f2JmnVmxUXgTi2OoWg-ziDWU-3gMLYhfWUvK2bkqI3OIqgxT1QBVUhKJJPDTMe72vXFfFTHOUF0u_vGEi5_h8LFmySE7jeIPcvizycBbgqG7w9GRlPTWY85W__8Z67yz1gvpYZnWAmWRWKu2z4',
  level: 18,
  stars: 142
};

const OTHER_PROFILES = [
  {
    name: 'Ibu',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_O1C_D6i1s6F8kH8lW80U6Wv3U0-JtQ6w41H31x4Q6U3z0v_U0t4Q-Jt6x0F6Q0W3s-Jt3x6F0Q4H8_W8lW6H8F_W0t3U0_D6i1v_U0t4Q-Jt6x0F6Q0W3s-Jt3x6F0Q4H8_W8lW6H8F_W0t3U0',
    type: 'parent'
  }
];

export default function ProfileModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div className="profile-modal chunky-card animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="profile-modal__header">
          <h2 className="text-headline-sm" style={{ color: 'var(--color-on-surface)' }}>Akaun</h2>
          <button className="profile-modal__close" onClick={onClose}>
            <span className="material-symbols-outlined filled">close</span>
          </button>
        </div>

        <div className="profile-modal__active-user">
          <img src={ACTIVE_USER.avatar} alt={ACTIVE_USER.name} className="profile-modal__avatar-lg" />
          <h3 className="text-headline-md" style={{ color: 'var(--color-primary)', marginTop: '12px' }}>
            {ACTIVE_USER.name}
          </h3>
          <div className="profile-modal__stats">
            <span className="text-label-md">Tahap {ACTIVE_USER.level}</span>
            <span className="text-label-md" style={{ color: 'var(--color-secondary)' }}>
              ⭐ {ACTIVE_USER.stars} Bintang
            </span>
          </div>
          <button className="chunky-btn chunky-btn--small text-body-md" style={{ marginTop: '16px', backgroundColor: 'var(--color-surface-variant)', color: 'var(--color-on-surface-variant)' }}>
            Edit Profil
          </button>
        </div>

        <div className="profile-modal__divider"></div>

        <div className="profile-modal__list">
          <h4 className="text-label-lg" style={{ color: 'var(--color-outline)', marginBottom: '12px' }}>Tukar Profil</h4>
          {OTHER_PROFILES.map((profile, i) => (
            <button key={i} className="profile-modal__item">
              <div className="profile-modal__item-avatar">
                <span className="material-symbols-outlined filled">account_circle</span>
              </div>
              <span className="text-body-lg" style={{ flex: 1, textAlign: 'left' }}>{profile.name}</span>
              <span className="text-label-sm" style={{ backgroundColor: 'var(--color-primary-fixed)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: '12px' }}>
                Ibu Bapa
              </span>
            </button>
          ))}
          <button className="profile-modal__item profile-modal__add-btn">
            <div className="profile-modal__item-avatar" style={{ backgroundColor: 'transparent', border: '2px dashed var(--color-outline)' }}>
              <span className="material-symbols-outlined filled" style={{ color: 'var(--color-outline)' }}>add</span>
            </div>
            <span className="text-body-lg" style={{ color: 'var(--color-outline)' }}>Tambah Profil</span>
          </button>
        </div>

        <div className="profile-modal__divider"></div>

        <button className="profile-modal__logout">
          <span className="material-symbols-outlined filled">logout</span>
          Log Keluar
        </button>
      </div>
    </div>
  );
}

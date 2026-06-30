import { 
  DashboardOutlined, 
  LockOutlined, 
  KeyOutlined, 
  SafetyOutlined, 
  DiffOutlined, 
  SettingOutlined,
  CloseOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardOutlined /> },
    { id: 'aes', label: 'AES Encryption', icon: <LockOutlined /> },
    { id: 'des', label: 'DES Encryption', icon: <KeyOutlined /> },
    { id: 'rsa', label: 'RSA Encryption', icon: <SafetyOutlined /> },
    { id: 'comparison', label: 'Comparison', icon: <DiffOutlined /> },
    { id: 'settings', label: 'Settings', icon: <SettingOutlined /> }
  ];

  const handleNav = (id) => {
    setActiveTab(id);
    setSidebarOpen(false); // Close mobile sidebar on nav
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(2, 12, 27, 0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 998,
            transition: 'opacity 0.3s ease'
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className="glass-panel cyber-sidebar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: 'var(--sidebar-width)',
          zIndex: 999,
          borderRadius: 0,
          borderWidth: '0 1px 0 0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        // Inline overrides for media-query fallback (we can also do this in standard CSS, but this keeps the JS responsive)
        ref={(el) => {
          if (el) {
            // Apply responsive visibility
            if (window.innerWidth > 992) {
              el.style.transform = 'translateX(0)';
            }
          }
        }}
      >
        {/* Upper Sidebar Info */}
        <div>
          {/* Logo Section */}
          <div 
            style={{
              padding: '24px 20px',
              borderBottom: '1px solid var(--bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer'
              }}
              onClick={() => handleNav('landing')}
            >
              <ThunderboltOutlined style={{ color: 'var(--accent)', fontSize: '20px' }} className="cyber-pulse" />
              <span 
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: '18px',
                  letterSpacing: '1px',
                  color: '#FFFFFF'
                }}
              >
                SECURE<span className="glow-text">CRYPT</span>
              </span>
            </div>
            {/* Mobile Close Button */}
            <button 
              className="hamburger-btn"
              style={{ display: 'none' }}
              ref={(el) => {
                if (el) el.style.display = window.innerWidth <= 992 ? 'block' : 'none';
              }}
              onClick={() => setSidebarOpen(false)}
            >
              <CloseOutlined />
            </button>
          </div>

          {/* Navigation Links */}
          <nav style={{ padding: '20px 10px' }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {menuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNav(item.id)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: isActive ? 'rgba(var(--accent-rgb), 0.08)' : 'transparent',
                        border: '1px solid',
                        borderColor: isActive ? 'rgba(var(--accent-rgb), 0.2)' : 'transparent',
                        borderRadius: '6px',
                        color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: isActive ? 600 : 400,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        textAlign: 'left',
                        boxShadow: isActive ? 'inset 0 0 8px rgba(var(--accent-rgb), 0.05)' : 'none'
                      }}
                      className={isActive ? 'cyber-pulse' : ''}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.color = '#FFFFFF';
                          e.currentTarget.style.background = 'rgba(23, 42, 69, 0.4)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.color = 'var(--text-secondary)';
                          e.currentTarget.style.background = 'transparent';
                        }
                      }}
                    >
                      <span style={{ fontSize: '16px', display: 'flex', alignItems: 'center' }}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Lower Sidebar Status */}
        <div 
          style={{
            padding: '20px',
            borderTop: '1px solid var(--bg-tertiary)',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-muted)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span 
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--success)',
                display: 'inline-block'
              }}
              className="cyber-pulse"
            />
            <span>SECURE SYSTEM ACTIVE</span>
          </div>
          <div>V1.0.0 // PROTOCOL: AES-256</div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

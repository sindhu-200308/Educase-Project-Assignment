


import './AccountSettings.css';

function AccountSettings() {
  return (
    <div className="account-page">
      <header className="account-header">
        <h1>Account Settings</h1>
      </header>

      <div className="account-card">
        <div className="account-row">
          <div className="avatar-wrap">
            <img
              className="avatar"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces"
              alt="Marry Doe"
            />
            <span className="avatar-edit">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"
                  stroke="#fff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <div className="account-info">
            <h2>Marry Doe</h2>
            <p>Marry@gmail.com</p>
          </div>
        </div>

        <p className="account-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default AccountSettings;

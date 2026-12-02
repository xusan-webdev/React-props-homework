export default function UserCard({ fullName, role, avatarUrl, isOnline }) {
  return (
    <div className="user-card">
      {avatarUrl ? (
        <img className="user-avatar" src={avatarUrl} alt={fullName} />
      ) : (
        <div className="user-avatar-letter">{fullName[0]}</div>
      )}
      <div>
        <p className="user-name">{fullName}</p>
        <p className="user-role">{role}</p>
        <p className={isOnline ? "status-online" : "status-offline"}>
          {isOnline ? "🟢 Online" : "⚪️ Offline"}
        </p>
      </div>
    </div>
  );
}

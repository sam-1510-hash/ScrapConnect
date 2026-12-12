export default function RoleTabs({ activeRole, onRoleChange, roles }) {
  return (
    <div className="role-tabs">
      {roles.map((role) => (
        <button
          key={role.value}
          type="button"
          className={`role-tab ${activeRole === role.value ? 'active' : ''}`}
          onClick={() => onRoleChange(role.value)}
        >
          <i className={role.icon}></i> {role.label}
        </button>
      ))}
    </div>
  );
}
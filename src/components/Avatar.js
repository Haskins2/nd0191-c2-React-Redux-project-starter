export default function Avatar({ user, size = 40 }) {
  if (!user) return null;
  return (
    <img className="avatar" src={user.avatarURL} alt={user.name} width={size} height={size} />
  );
}

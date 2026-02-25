export default function ProfilePage() {
  return (
    <div className="panel max-w-2xl">
      <h2 className="text-xl font-semibold">Profile</h2>
      <div className="grid gap-3 mt-4">
        <input className="input" placeholder="Full Name" defaultValue="Loan User" />
        <input className="input" placeholder="Email" defaultValue="user@mail.com" />
        <input className="input" placeholder="Phone" defaultValue="9999999999" />
        <button className="btn-primary">Save Profile</button>
      </div>
    </div>
  );
}

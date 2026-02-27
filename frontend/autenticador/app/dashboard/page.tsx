import UsersTable from "../components/UsersTable";
import LogoutButton from "../components/LogoutButton";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Usuarios</h1>
        <LogoutButton />
      </header>

      <UsersTable />
    </div>
  );
}

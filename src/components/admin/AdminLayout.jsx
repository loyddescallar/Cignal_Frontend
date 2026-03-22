import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

export default function AdminLayout({
  title,
  subtitle,
  rightContent,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex flex-col lg:flex-row">
        <AdminSidebar />

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <AdminTopbar
            title={title}
            subtitle={subtitle}
            rightContent={rightContent}
          />

          <div className="mt-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

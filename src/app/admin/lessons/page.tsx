import AdminLayout from "@/components/admin/AdminLayout";
import LessonManager from "@/components/admin/LessonManager";

export default function Page() {
  return (
    <AdminLayout>
      <LessonManager />
    </AdminLayout>
  );
}
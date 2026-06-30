import AdminLayout from "@/components/admin/AdminLayout";
import CrudManager from "@/components/admin/CrudManager";

const skillCategories = [
  "Programming Language",
  "Frontend",
  "Backend",
  "Database",
  "Data Analytics",
  "UI/UX Design",
  "DevOps",
  "Cloud",
  "Tools",
  "Other",
];

export default function Page() {
  return (
    <AdminLayout>
      <CrudManager
        title="Skills"
        api="/api/skills"
        uploadFolder="skills"
        fields={[
          { name: "name", label: "Skill Name" },
          {
            name: "category",
            label: "Category",
            type: "select",
            options: skillCategories,
          },
          {
            name: "icon",
            label: "Skill Icon",
            type: "file",
          },
          {
            name: "level",
            label: "Level",
            type: "number",
          },
        ]}
      />
    </AdminLayout>
  );
}
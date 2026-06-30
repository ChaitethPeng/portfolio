import AdminLayout from "@/components/admin/AdminLayout";
import CrudManager from "@/components/admin/CrudManager";

export default function Page() {
  return (
    <AdminLayout>
      <CrudManager
        title="Projects"
        api="/api/projects"
        uploadFolder="projects"
        fields={[
          { name: "title", label: "Project Title" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "techStack", label: "Tech Stack" },
          { name: "image", label: "Cover Image", type: "file" },
          { name: "images", label: "Project Gallery Images", type: "multi-file" },
          { name: "github", label: "Github Link" },
          { name: "demo", label: "Demo Link" },
        ]}
      />
    </AdminLayout>
  );
}
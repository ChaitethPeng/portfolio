import AdminLayout from "@/components/admin/AdminLayout";
import CrudManager from "@/components/admin/CrudManager";

const eventTypes = [
  "Competition",
  "Seminars and workshops",
  "Exhibition",
  "Social and personal events",
  "Teaching",
  "Anniversaries",
  "Fundraisers",
  "Sport",
  "Entertainment and cultural events",
  "Others",
];

export default function Page() {
  return (
    <AdminLayout>
      <CrudManager
        title="Activities"
        api="/api/activities"
        uploadFolder="activities"
        fields={[
          {
            name: "eventType",
            label: "Event Type",
            type: "select",
            options: eventTypes,
          },
          {
            name: "name",
            label: "Event Name",
          },
          {
            name: "description",
            label: "Description",
            type: "textarea",
          },
          {
            name: "eventDate",
            label: "Date",
            type: "date",
          },
          {
            name: "address",
            label: "Address",
          },
          {
            name: "coverImage",
            label: "Cover Image",
            type: "file",
          },
          {
            name: "albumImages",
            label: "Album Images",
            type: "multi-file",
          },
        ]}
      />
    </AdminLayout>
  );
}
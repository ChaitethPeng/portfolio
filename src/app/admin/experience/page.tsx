import AdminLayout from "@/components/admin/AdminLayout";
import CrudManager from "@/components/admin/CrudManager";
export default function Page(){return <AdminLayout><CrudManager title="Work Experience" api="/api/experience" fields={[{name:"company",label:"Company / Organization"},{name:"position",label:"Position"},{name:"description",label:"Description",type:"textarea"},{name:"startDate",label:"Start Date"},{name:"endDate",label:"End Date"},{name:"current",label:"Current Work",type:"checkbox"}]}/></AdminLayout>}

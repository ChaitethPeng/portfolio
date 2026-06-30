import AdminLayout from "@/components/admin/AdminLayout";
import CrudManager from "@/components/admin/CrudManager";
export default function Page(){return <AdminLayout><CrudManager title="Study" api="/api/study" uploadFolder="study" fields={[{name:"school",label:"School / Institution"},{name:"degree",label:"Degree / Course"},{name:"description",label:"Description",type:"textarea"},{name:"startYear",label:"Start Year"},{name:"endYear",label:"End Year"},{name:"logo",label:"Logo",type:"file"},{name:"link",label:"Website Link"}]}/></AdminLayout>}

import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import AddLocationForm from "../../components/locations/AddLocationForm";

export default function AddLocations() {
  return (
    <>
      <PageMeta
        title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadCrumb pageTitle="locations Management" />
      <div className="space-y-6">
        <ComponentCard
            title="Upload locations"
        >
          <AddLocationForm/>
        </ComponentCard>
      </div>
    </>
  );
}

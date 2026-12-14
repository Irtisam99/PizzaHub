import VendorMenuItemForm from "@/components/dashboard/vendor-menu-item-form";

export default async function EditVendorMenuItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VendorMenuItemForm itemId={id} />;
}

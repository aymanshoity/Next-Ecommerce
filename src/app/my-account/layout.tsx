// import Header from "@/components/ecommerce_layouts/headers/header";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
    {/* <Header /> */}
    <div className="min-h-screen flex flex-col justify-center items-center">{children}</div>
    </>
  );
}

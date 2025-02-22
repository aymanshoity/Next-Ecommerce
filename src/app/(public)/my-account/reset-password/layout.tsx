export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <div className="max-w-7xl flex flex-col gap-12 items-start mx-auto">{children}</div>
    <div className="min-h-screen flex flex-col justify-center items-center">{children}</div>
  );
}

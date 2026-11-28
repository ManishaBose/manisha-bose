export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      Blogs Sections
      <div>{children}</div>
    </div>
  );
}

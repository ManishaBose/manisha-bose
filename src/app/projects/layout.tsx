export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      Projects Sections
      <div>{children}</div>
    </div>
  );
}

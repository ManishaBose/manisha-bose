import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <div>404: Not Found</div>
      <div>Looks like the page you are looking for does not exist.</div>
      <Link href="/">Go back to home page</Link>
    </>
  );
}

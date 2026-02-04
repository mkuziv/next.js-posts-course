import Link from "next/link";

type Props = {
  result: Result;
};

export default function Item({ result }: Props) {
  const itemTextCol = (
    <div className="flex flex-col justify-center">
      <h2>
        <Link href={`https://en.wikipedia.org/?cuird=${result.pageid}`}>{result.title}</Link>
      </h2>
      <p>{result.snippet}</p>
    </div>
  )

  return (
    <article className="m-4 max-w-lg">
      {itemTextCol}
    </article>
  );
}

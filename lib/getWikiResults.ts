export default async function getWikiResults(searchTerm: string) {
  const url = "https://en.wikipedia.org/w/api.php?";
  const searchParams = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: `${searchTerm}`,
    format: "json",
    origin: "*",
  });

  // const response = await fetch('https://en.wikipedia.org/w/api.php?' + searchParams)
  const response = await fetch(url + searchParams);
  if (!response.ok) {
    return undefined;
  }

  // const response = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${searchTerm}&limit=1&namespace=0&format=jsonfm`);
  return response.json();
}

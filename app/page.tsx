import { getHomePageContent } from "@/lib/homepage-cache";

export default async function Home() {
  const content = await getHomePageContent();

  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>{content.title}</h1>
      <p className="description">
      </p>
      <div className="card">
        <h2>{content.greeting}</h2>
        <p>{content.subtitle}</p>
        <br></br>
        <p>{content.start}</p>
        <p>{content.add}</p>
        <p>{content.stats}</p>
    </div>

    <div style={{ height: "40px" }} />
    </section>
  );
}

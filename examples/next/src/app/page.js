import Image from "next/image";

export default function Home() {
  return (
    <div className="container">
      <main>
        <Image src="/globe.svg" alt="glob icon" width={100} height={20} />
        <p>Hello, Shilp CSS!</p>
        <ul>
          <li>item 1</li>
          <li>item 2</li>
          <li>item 3</li>
        </ul>
        <button>My Button</button>
      </main>
    </div>
  );
}

import { useState } from "react";
import type { Route } from "./+types/home";
import { BackButton, CardBox, type PracticeType } from "~/shared";
import { Search, Todo } from "~/features";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [activePractice, setActivePractice] = useState<PracticeType | null>(
    null,
  );

  const renderPractice = () => {
    switch (activePractice) {
      case "todo":
        return <Todo />;
      case "search":
        return <Search />;
      case "game":
        return <div>game</div>;
      default:
        return null;
    }
  };

  if (activePractice) {
    return (
      <div className="p-8">
        <BackButton onClick={() => setActivePractice(null)} />
        {renderPractice()}
      </div>
    );
  }

  return (
    <div>
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <CardBox
          title="Todo App"
          description="CRUD operations practice"
          onClick={() => setActivePractice("todo")}
        />

        <CardBox
          title="Search Filter"
          description="Filtering and debouncing practice"
          onClick={() => setActivePractice("search")}
        />

        <CardBox
          title="Simple Game"
          description="State logic & condition handling"
          onClick={() => setActivePractice("game")}
        />
      </div>
    </div>
  );
}

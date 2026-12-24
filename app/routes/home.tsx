import type { Route } from "./+types/home";
import HomePage from "~/pages/home";


export function meta({matches}: Route.MetaArgs) {
  
  return [
    { title: "Edurasa" },
    { 
      name: "description", 
      content: "Welcome to React Router!" 
    },
  ];
}

export default function Home({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps){
  
    
    
  return <HomePage />;
}

import { About } from './components/About';
import { BrowseStacks } from './components/BrowseStacks';
import { Community } from './components/Community';
import { WelcomeCards } from './components/WelcomeCards';

export default function Home({ searchParams }: PageProps<'/'>) {
  return (
    <>
      <WelcomeCards />
      <BrowseStacks searchParams={searchParams} />
      <Community />
      <About />
    </>
  );
}

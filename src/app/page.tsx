import { ReelIndex } from '@/components/ReelIndex';
import { Showcase } from '@/components/Showcase';

export default function Home() {
  return (
    <>
      {/* the brackets part to reveal the page, without costing any scroll */}
      <div className="opener" aria-hidden="true"><b>(</b><b>)</b></div>
      <Showcase />
      <ReelIndex />
    </>
  );
}

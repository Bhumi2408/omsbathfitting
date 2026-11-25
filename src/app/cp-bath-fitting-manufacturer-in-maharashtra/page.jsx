import RegionalBathPage, { regionalBathMetadata } from "../components/RegionalBathPage";
import { maharashtra } from "../data/regionalBathPages";

export const metadata = regionalBathMetadata(maharashtra);

export default function Page() {
  return <RegionalBathPage page={maharashtra} />;
}
